import{r as T,j as X}from"./index-SGNtMzLW.js";import{a1 as _,S as k,P as H,C as j,g as Y,r as q,A as G,G as O,a5 as I,a6 as J,a7 as K,o as V,az as Q,c4 as U,aA as Z}from"./space3d-DEu2T3m1.js";const $=`
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){
  vec4 wp = modelMatrix * vec4(position,1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,ee=`
uniform float uTime; uniform vec3 uCore; uniform vec3 uRim;
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  float scan = 0.5 + 0.5 * sin(vW.y * 90.0 - uTime * 2.2);
  float band = smoothstep(0.0, 0.05, abs(fract(vW.y * 3.0 - uTime * 0.25) - 0.5));
  vec3 col = mix(uCore, uRim, f);
  float a = 0.10 + f * 0.85 + scan * 0.05;
  a *= 0.55 + 0.45 * band;
  gl_FragColor = vec4(col, a);
}`;function oe({src:f,core:w="#F5A83C",rim:h="#FFE6BC",onReady:l}){const x=T.useRef(null);return T.useEffect(()=>{const t=x.current;if(!t)return;let g=0,y=!1;const o=new _({antialias:!0,alpha:!0});o.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.domElement.style.cssText="display:block;width:100%;height:100%",t.appendChild(o.domElement);const E=new k,i=new H(32,1,.05,100);i.position.set(2.5,1.25,3.4),i.lookAt(0,0,0);const N=new j(w),M=new j(h),m=new Y({vertexShader:$,fragmentShader:ee,uniforms:{uTime:{value:0},uCore:{value:N},uRim:{value:M}},transparent:!0,blending:G,depthWrite:!1,side:q}),s=new O;E.add(s),new I().setMeshoptDecoder(J).load(f,e=>{if(y)return;const n=e.scene,P=new K().setFromObject(n),u=P.getSize(new V),D=P.getCenter(new V),R=2/Math.max(u.x,u.y,u.z);n.traverse(c=>{c.isMesh&&(c.material=m,c.add(new Q(new U(c.geometry,24),new Z({color:M,transparent:!0,opacity:.28,blending:G,depthWrite:!1}))))}),n.scale.setScalar(R),n.position.copy(D).multiplyScalar(-R),s.add(n),l==null||l()});let L=0,C=0,v=!1;const b=()=>{const e=Math.round(t.clientWidth)||600,n=Math.round(t.clientHeight)||400;e===L&&n===C||(L=e,C=n,o.setSize(e,n,!1),i.aspect=e/n,i.updateProjectionMatrix())};b();const z=new ResizeObserver(()=>{v||(v=!0,requestAnimationFrame(()=>{v=!1,b()}))});z.observe(t);let r=null,d=.4,p=.12,S=!0;const F=e=>{r={x:e.clientX,y:e.clientY},S=!1,t.setPointerCapture(e.pointerId)},W=e=>{r&&(d+=(e.clientX-r.x)*.008,p=Math.max(-.7,Math.min(.7,p+(e.clientY-r.y)*.005)),r={x:e.clientX,y:e.clientY})},a=()=>{r=null};t.addEventListener("pointerdown",F),t.addEventListener("pointermove",W),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",a);const B=performance.now(),A=()=>{g=requestAnimationFrame(A);const e=(performance.now()-B)/1e3;m.uniforms.uTime.value=e,S&&(d=.4+e*.22),s.rotation.y=d,s.rotation.x=p,s.position.y=Math.sin(e*.9)*.04,o.render(E,i)};return A(),()=>{y=!0,cancelAnimationFrame(g),z.disconnect(),t.removeEventListener("pointerdown",F),t.removeEventListener("pointermove",W),t.removeEventListener("pointerup",a),t.removeEventListener("pointercancel",a),t.removeEventListener("pointerleave",a),m.dispose(),o.dispose(),o.domElement.remove()}},[f,w,h]),X.jsx("div",{className:"ps-holo__gl",ref:x})}export{oe as default};
