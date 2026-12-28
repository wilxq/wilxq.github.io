"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[567],{3567:(e,t,a)=>{a.r(t),a.d(t,{mount:()=>l});var i=a(5269),n=a(9625);let o=`
varying vec3 vEye, vNormal;
void main(){
  vec3 n=normalize(vNormal), eye=normalize(vEye);
  vec3 r=reflect(-eye,n);
  float h=r.y+.22*r.x+.16*sin(4.*r.z+2.*r.x);
  float rim=pow(1.-max(dot(eye,n),0.),3.);
  float light=.045+.34*smoothstep(-.1,.84,h);
  light+=.75*exp(-pow(abs(h-.49)*4.7,2.));
  light+=.62*exp(-pow(abs(h+.48)*7.,2.));
  light+=.35*exp(-pow(abs(h+.79)*24.,2.));
  light*=1.-.86*smoothstep(.22,.26,r.x)*(1.-smoothstep(.42,.64,r.x));
  light+=.82*exp(-pow(abs(r.x+.66)*19.,2.));
  light+=.85*pow(max(0.,dot(r,normalize(vec3(.5,.4,.8)))),24.);
  vec3 color=mix(vec3(.78,.83,.94),vec3(1.,.99,.97),smoothstep(.08,.86,light))*light;
  gl_FragColor=vec4(color+rim*vec3(.46,.51,.6),1.);
}`,r=`
uniform float clockTime, scrollPhase;
varying vec3 vEye, vNormal;
void main(){
  vec3 p=position;
  float t=clockTime;
  vec3 a=vec3(2.4,1.3,-1.7);
  float wave=dot(p,a)+t;
  float amp=.073+.09*scrollPhase;
  p+=normal*amp*sin(wave);
  vec3 slope=a*amp*cos(wave);
  vec3 n=normalize(normal-slope+normal*dot(slope,normal));
  vec4 view=modelViewMatrix*vec4(p,1.);
  vNormal=normalMatrix*n;
  vEye=-view.xyz;
  gl_Position=projectionMatrix*view;
}`;function l(e,t){let a,l,s,c,m,h,v,d,p,u=document.createElement("canvas"),g=u.getContext("webgl2",{alpha:!0,antialias:!0});if(!g)return void e.classList.add("still");let f=new n.JeP({canvas:u,context:g,alpha:!0,antialias:!0}),x=new i.Z58,w=new i.ubm(35,1,.1,30);w.position.z=6.65;let M=matchMedia("(max-width:760px)").matches,y=new i.UPV(.93,.365,M?160:300,M?32:60,2,3),b={clockTime:{value:0},scrollPhase:{value:0}},E=new i.BKk({vertexShader:r,fragmentShader:o,uniforms:b}),k=new i.eaF(y,E);x.add(k),e.append(u),u.addEventListener("webglcontextlost",()=>u.classList.remove("ready"));let L=t.classList.contains("intro"),P=L?(a=t.querySelector("h1"),s=(l=document.createElement("canvas")).getContext("2d"),m={ink:{value:c=new i.GOR(l)},reveal:{value:0},alpha:{value:1}},h=new i.BKk({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D ink;
      uniform float reveal, alpha;
      void main(){
        float progress=smoothstep(0.,.56,reveal-coord.x*.44);
        vec2 uv=coord+vec2(0.,(1.-progress)*.11);
        vec4 glyph=texture2D(ink,uv);
        gl_FragColor=vec4(glyph.rgb,glyph.a*progress*alpha);
      }`}),v=new i.eaF(new i.bdM(1,1),h),d=1,p=1,{mesh:v,refresh:function(){let e=getComputedStyle(a),i=a.textContent.trim();s.font=e.fontWeight+" 340px "+e.fontFamily,s.letterSpacing="-2px";let n=s.measureText(i).width;l.width=Math.ceil(n+100),l.height=480,s.font=e.fontWeight+" 340px "+e.fontFamily,s.letterSpacing="-2px",s.fillStyle="#f5f5f6",s.shadowColor="rgba(0,0,0,.72)",s.shadowBlur=22,s.fillText(i,50,350),c.needsUpdate=!0;let o=t.querySelector(".intro-frame"),r=Math.min(.96*o.clientWidth,1.95*o.clientHeight);d=r*l.width/n,p=r*l.height/n},position:function(e,t,a,i,n,o){let r=Math.max(.74,1.03+.85*i-.32*n+.08*Math.sin(.6*t)),l=2*(w.position.z-r)*Math.tan(w.fov*Math.PI/360)/e;v.position.set(-i*l*22,n*l*15,r),v.scale.set(d*l,p*l,1),m.reveal.value=o?1:Math.min(1,1.7*t),m.alpha.value=Math.max(0,1-2.7*a)},dispose(){v.geometry.dispose(),h.dispose(),c.dispose()}}):null;P&&x.add(P.mesh);let C=matchMedia("(prefers-reduced-motion: reduce)"),S=!1,z=0,F=0,_=0,T=0,N=0,W=0,H=0,I=1,q=1;function A(e){if(z=0,!S||document.hidden)return;let a=C.matches||document.documentElement.hasAttribute("data-paused");if(a||(z=requestAnimationFrame(A)),!a&&e-F<(M?32:16))return;a||(_+=Math.min(.055,(e-F)/1e3)),F=e,T+=(W-T)*.065,N+=(H-N)*.065;let i=t.getBoundingClientRect(),n=C.matches?0:Math.min(1,Math.max(0,L?(80-i.top)/(.87*innerHeight):i.top/innerHeight));b.clockTime.value=.77*_,b.scrollPhase.value=n,k.rotation.set(.24+.28*Math.sin(.28*_)+.5*N+1.6*n,-.23+.38*Math.sin(.21*_)+.6*T+2.85*n,.45+.115*_+.9*n),P?(k.position.set(.69*T,-(.38*N),0),k.scale.setScalar(1+n*n*2.8),P.position(I,_,n,T,N,a)):k.scale.setScalar(1.04),f.render(x,w),u.classList.add("ready")}function B(){z||(z=requestAnimationFrame(A))}function R(){let t=Math.max(1,e.clientWidth);I=Math.max(1,e.clientHeight),q=L?Math.min(.55*t,.96*I,1e3):I,L&&t<760&&(q=Math.min(1.12*t,I)),w.aspect=t/I,w.fov=2*Math.atan(Math.tan(35*Math.PI/360)*I/q)*180/Math.PI,w.updateProjectionMatrix();let a=Math.min(devicePixelRatio,2200/Math.max(t,I),2);f.setSize(t*a,I*a,!1),P?.refresh(),B()}function j(e){C.matches||"mouse"!==e.pointerType||(W=e.clientX/innerWidth-.5,H=e.clientY/innerHeight-.5)}let O=new IntersectionObserver(([e])=>{S=e.isIntersecting,B()});O.observe(e);let V=new ResizeObserver(R);return V.observe(e),R(),P&&document.fonts.ready.then(()=>{u.isConnected&&R()}),t.addEventListener("pointermove",j),document.addEventListener("visibilitychange",B),document.addEventListener("motionchange",B),C.addEventListener("change",B),()=>{cancelAnimationFrame(z),O.disconnect(),V.disconnect(),t.removeEventListener("pointermove",j),document.removeEventListener("visibilitychange",B),document.removeEventListener("motionchange",B),C.removeEventListener("change",B),P?.dispose(),y.dispose(),E.dispose(),f.dispose(),u.remove()}}}}]);