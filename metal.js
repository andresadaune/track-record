window.lean=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4
function metal(canvas, detail=false){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!gl)return null
 const vs=`#version 300 es
 in vec3 vertex,normal,center,axis;
 in float radius;
 uniform vec2 fit;uniform int light;
 out vec3 N,P; flat out int layer;
 void main(){
 layer=radius<0.?-2:gl_InstanceID/192; vec3 n=normalize(axis);
 if(light==-4 && gl_InstanceID>=244 && gl_InstanceID<250)layer=-2;
 vec3 a=normalize(cross(n,abs(n.y)<.98?vec3(0,1,0):vec3(1,0,0)));
 mat3 basis=mat3(a,cross(n,a),n);
 P=center+basis*${detail?"vec3(vertex.xy*radius,vertex.z*(light<=-3?max(radius*.62,length(axis)*172.):max(radius, min(3.,length(axis)*124.))))":"vertex*abs(radius)"}; N=basis*normal;
 gl_Position=vec4(P.xy*fit*vec2(1.,-1.),-P.z*.09,1.);
 }`
 const fs=`#version 300 es
 precision highp float;
 precision highp int;
 in vec3 N,P; flat in int layer; uniform int light;
 out vec4 color;
 uniform vec3 tint;
 float panel(float x,float a,float b,float blur){return smoothstep(a-blur,a+blur,x)*(1.-smoothstep(b-blur,b+blur,x));}
 void main(){
 vec3 n=normalize(N),v=normalize(vec3(-P.xy*.035,1.)),r=reflect(-v,n);
 float y=r.y+.14*r.x+.10*sin(r.z*4.);
 vec3 sky=mix(vec3(.036,.044,.061),vec3(.34,.43,.57),smoothstep(.0,.85,-y));
 sky+=vec3(1.05)*panel(y,-.72,-.34,.12);
 sky+=vec3(.84,.9,1.)*panel(y,-.09,-.045,.019);
 sky+=vec3(.61,.67,.75)*panel(y,.29,.7,.13);
 sky+=vec3(1.)*panel(r.x,.66,.85,.045);
 sky+=vec3(1.)*panel(r.x,-.97,-.91,.02);
 sky+=vec3(.195,.12,.068)*panel(y,.08,.28,.16);
 sky+=tint*.14*smoothstep(.71,1.,y);
 float f=.82+.18*pow(1.-clamp(dot(n,v),0.,1.),5.);
 float ao=smoothstep(-3.,2.,P.z)*.58+.42;
 if(layer==-2||light>=0&&layer==light)sky=sky*vec3(1.,.735,.19)+vec3(.085,.044,.008);
 color=vec4(pow(sky*f*ao,vec3(.65)),1.);
 }`
 const prog=gl.createProgram()
 for(const [kind,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(prog,s)
 }
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST)
 const V=[],idx=[],steps=window.lean?(detail?18:32):(detail?28:52)
 const rings=[[0,-.077,0,-1],[.96,-.046,.065,-1],[.99,-.036,.63,-.78],[1,-.018,1,0],[1,.018,1,0],[.99,.036,.63,.78],[.96,.046,.065,1],[0,.077,0,1]]
 rings.forEach(([r,z,s,n],i)=>{for(let j=0;j<=steps;j++){
  const a=j*2*Math.PI/steps,x=Math.cos(a),y=Math.sin(a),k=i*(steps+1)+j
  V.push(r*x,r*y,z,s*x,s*y,n)
  if(i&&j)idx.push(k-steps-2,k-1,k,k,k-steps-1,k-steps-2)
 }})
 function attr(name,size,stride,offset,d){
  let a=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,stride*4,offset*4);gl.vertexAttribDivisor(a,d)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW)
 attr('vertex',3,6,0,0);attr('normal',3,6,3,0)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());attr('center',3,7,0,1);attr('axis',3,7,3,1);attr('radius',1,7,6,1)
 const fit=gl.getUniformLocation(prog,'fit'),tint=gl.getUniformLocation(prog,'tint')
 const highlight=gl.getUniformLocation(prog,"light")
 let compact
 return (data,w,h,S,light=-1)=>{
 if(light<=-3){
  // Submit only the discs the hiring artwork displays.
  const length=Math.ceil(data.length/21)*7
  if(compact?.length!==length)compact=new Float32Array(length)
  for(let i=0,j=0;i<data.length;i+=21)for(let k=0;k<7;k++)compact[j++]=data[i+k]
  data=compact
 }
 gl.uniform1i(highlight,light)
 gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 gl.uniform2f(fit,2*S/w,2*S/h);gl.uniform3f(tint,...palette.map(x=>x/255))
 gl.bufferData(gl.ARRAY_BUFFER,data instanceof Float32Array?data:new Float32Array(data),gl.DYNAMIC_DRAW);gl.drawElementsInstanced(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0,data.length/7)
 }
}
