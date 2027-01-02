import{r as F,D as Te,j as S,R as Ve}from"./index-SGNtMzLW.js";import{E as ge,aK as xe,G as ee,a as Ce,g as H,A as Me,o as V,C as be,Q as we,r as Pe,f as Re,q as Z,X as Oe,B as Ie,F as pe,a7 as Ge,aN as Be}from"./space3d-DEu2T3m1.js";import{U as Ye,c as ie,d as ye,y as De}from"./densite-D-sMbXAl.js";import{P as We,A as je}from"./Plateau-CBFVCmvX.js";import{V as Qe,C as T,S as $e,a as re,b as qe,P as Q,R as Se,c as Ee,d as Fe,e as He,p as Ke,f as Xe,h as ae,M as Je,g as Ae,O as q}from"./Partie-DYIbus_j.js";import"./Vol-DhxnP4Yh.js";import"./musiqueJeu-MBUnXqAf.js";import"./temps-BJjBsNEs.js";function Ze(){const n=[],a=[],c=(p,l,w=0)=>Array.from({length:6},(u,y)=>{const M=(y+.5)/6*Math.PI*2,e=p*(1+.09*Math.sin(y*2.4));return[Math.cos(M)*e,l+w*(y%2?1:-1),Math.sin(M)*e]}),m=(p,l,w)=>{for(let u=0;u<6;u++){const y=(u+1)%6;for(const M of[p[u],l[u],l[y],p[u],l[y],p[y]])n.push(...M),a.push(w)}},b=c(.115,0),d=c(.165,.1),f=c(.182,.55,.055),x=c(.18,.7),v=Array.from({length:6},()=>[.035,1,-.02]);m(b,d,0),m(d,f,0),m(f,x,1),m(x,v,1);const o=new Ie;return o.setAttribute("position",new pe(n,3)),o.setAttribute("morceau",new pe(a,1)),o.computeVertexNormals(),o}const oe=`
attribute vec3 teinte; attribute vec4 vie; attribute float rang;     // vie : heure, lumière, fêlé, graine
uniform float t, rangMis, mis, force; uniform vec3 trois; uniform float troisMis; attribute float numero;
varying vec3 vTeinte; varying float vLum, vFele;
float lueur() {
  float d = t - vie.x;
  float l = vie.y * smoothstep(0.0, 0.25, d) * (1.0 + 1.5 * exp(-3.2 * max(d, 0.0)));
  if (vie.z > 0.5) { float b = sin(t * (7.0 + 5.0 * vie.w) + vie.w * 40.0) * sin(t * 2.3 + vie.w * 17.0); l *= 0.55 + 0.45 * smoothstep(-0.75, -0.2, b); }
  l *= mix(1.0, rang == rangMis ? 1.35 : 0.30, mis);
  l *= mix(1.0, (numero == trois.x || numero == trois.y || numero == trois.z) ? 1.9 : 0.34, troisMis);
  return l * force;
}
`,et=oe+`
attribute float morceau;
uniform float survol;
varying vec3 vN, vV; varying float vY, vSurvol;
void main() {
  vec3 p = position, n = normal;
  if (vie.z > 0.5 && morceau > 0.5) {                      // la pointe a glissé
    float a = -0.30, c = cos(a), s = sin(a);
    p.y -= 0.55; p.xy = mat2(c, s, -s, c) * p.xy; n.xy = mat2(c, s, -s, c) * n.xy; p.y += 0.585; p.x += 0.075;
  }
  vTeinte = teinte; vFele = vie.z; vLum = lueur(); vY = position.y;
  vSurvol = numero == survol ? 1.0 : 0.0;
  p *= 1.0 + 0.18 * vSurvol + ((numero == trois.x || numero == trois.y || numero == trois.z) ? 0.30 * troisMis : 0.0);
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * mat3(instanceMatrix) * n); vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,tt=`
uniform vec3 ambiante; uniform float fil;
varying vec3 vTeinte, vN, vV; varying float vLum, vFele, vY, vSurvol;
void main() {
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  float f = abs(dot(N, normalize(vV)));
  float bord = pow(1.0 - f, 2.0);
  float jour = max(0.0, dot(N, normalize(vec3(-0.35, 0.8, 0.45))));
  vec3 verre = ambiante * mix(vec3(1.0), vTeinte, 0.55) * (0.25 + 0.75 * jour + 0.5 * bord);   // éteint : une pierre dans l'ombre
  float dedans = mix(0.45, 1.0, smoothstep(0.0, 0.9, vY)) * (0.50 + 0.55 * jour + 0.75 * bord);
  vec3 c = verre + vTeinte * vLum * dedans * 1.15 + vec3(1.0) * vLum * vLum * 0.30 * pow(f, 3.0);
  if (vFele > 0.5) c += vTeinte * vLum * 0.8 * smoothstep(0.07, 0.0, abs(vY - 0.55));             // la lumière fuit par la cassure
  c += (vTeinte + 0.4) * vSurvol * 0.55;
  if (fil > 0.0) c = vTeinte * (0.25 + 1.2 * bord) * fil;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,rt=oe+`
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0; vTeinte = teinte; vFele = vie.z; vLum = lueur();
  float h = length(instanceMatrix[1].xyz);
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.52, 0.0, 1.0);
  mv.xy += position.xy * h * vec2(1.9, 2.4); mv.z += 0.12;
  gl_Position = projectionMatrix * mv;
}`,de=`
varying vec2 vUv; varying vec3 vTeinte; varying float vLum, vFele;
uniform float voile;
void main() {
  float d = length(vUv), a = pow(max(0.0, 1.0 - d), 2.4) * vLum * voile;
  if (a < 0.002) discard;
  gl_FragColor = vec4(vTeinte * a, 1.0);
  #include <colorspace_fragment>
}`,at=oe+`
varying vec2 vUv; uniform vec3 depart;
void main() {
  vUv = uv * 2.0 - 1.0; vTeinte = teinte; vFele = vie.z;
  float k = clamp((t - vie.x + 0.62) / 0.62, 0.0, 1.0); k = k * k * (3.0 - 2.0 * k);
  vLum = step(0.001, k) * step(k, 0.999) * force * (0.6 + 0.8 * sin(3.1416 * k));
  vec3 but = (modelMatrix * instanceMatrix * vec4(0.0, 0.5, 0.0, 1.0)).xyz;
  vec3 p = mix(depart, but, k); p.y += sin(3.1416 * k) * (0.25 + 0.5 * vie.w); p.x += sin(3.1416 * k) * (vie.w - 0.5) * 0.9;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  mv.xy += position.xy * 0.17 * step(0.001, vLum);
  gl_Position = projectionMatrix * mv;
}`,ne=()=>new Re(1,1),se={transparent:!0,depthWrite:!1,blending:Me};function _e(n,a,{etincelles:s=!0}={}){const c=Math.max(1,n.length),m=new ee,b=new Float32Array(c*4),d=new Float32Array(c*3),f=new Float32Array(c),x=new Float32Array(c),v=new be,o=new ge,p=new we,l=new xe,w=n.map((e,h)=>(b.set([e.heure,e.lum,e.fele?1:0,e.graine],h*4),v.set(e.teinte),d.set([v.r,v.g,v.b],h*3),f[h]=e.rang,x[h]=h,p.setFromEuler(l.set((e.graine-.5)*.16,e.graine*6.28,(e.graine*7%1-.5)*.18)),o.compose(new V(...e.p),p,new V(e.taille,e.taille,e.taille)).clone())),u=(e,h,r)=>{e.setAttribute("vie",new Z(b,4)),e.setAttribute("teinte",new Z(d,3)),e.setAttribute("rang",new Z(f,1)),e.setAttribute("numero",new Z(x,1));const t=new Oe(e,h,c);return t.count=n.length,t.frustumCulled=!1,t.renderOrder=r,w.forEach((i,_)=>t.setMatrixAt(_,i)),m.add(t),t},y=u(Ze(),new H({uniforms:a,vertexShader:et,fragmentShader:tt,side:Pe}),2),M=u(ne(),new H({uniforms:a,vertexShader:rt,fragmentShader:de,...se}),3);return s&&u(ne(),new H({uniforms:a,vertexShader:at,fragmentShader:de,...se}),4),{groupe:m,pierres:y,halos:M,libere:()=>m.children.forEach(e=>{e.geometry.dispose(),e.material.dispose(),e.dispose()})}}const Ne=()=>({t:{value:-1},rangMis:{value:-1},mis:{value:0},force:{value:1},survol:{value:-1},trois:{value:new V(-1,-1,-1)},troisMis:{value:0},ambiante:{value:new be(.03,.045,.07)},voile:{value:.5},fil:{value:0},depart:{value:new V(...T)}});function nt(n){const a=Ne();return{..._e(n,a),u:a}}const st=["#ffb23e","#ff7f90","#6fb8ff","#b795ff"];function it(n){const a=Ne(),s=_e(st.map((x,v)=>({p:[0,0,0],taille:1,teinte:x,lum:n[v]?1:.12,fele:!1,heure:-9,graine:v/4,rang:0})),a,{etincelles:!1}),c=new ge,m=new we,b=new xe,d=new V,f=new V;return s.pose=(x,v,o,p=.86)=>{for(let l=0;l<4;l++){const w=x*.32+l*Math.PI/2+(1-v)*1.6,u=.125+o*(.17+.05*Math.sin(x*.9+l*1.7))+(1-v)*(1.25+.18*l),y=.035*Math.sin(x*.8)+o*.07*Math.sin(x*1.1+l*2.1)+(1-v)*(.25*Math.sin(x*.7+l*2)+.5*(l%2)-.1);d.set(T[0]+Math.cos(w)*u,T[1]-p*.5+y,T[2]+Math.sin(w)*u*.9),m.setFromEuler(b.set(Math.sin(w)*(.13+o*.2),w*1.3+l,-Math.cos(w)*(.13+o*.2))),c.compose(d,m,f.setScalar(p)),s.pierres.setMatrixAt(l,c),s.halos.setMatrixAt(l,c)}s.pierres.instanceMatrix.needsUpdate=s.halos.instanceMatrix.needsUpdate=!0},{...s,u:a}}const ot=`
varying vec2 vUv; uniform float t, force, graine;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float b(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
void main() {
  vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
  float n = b(vec2(vUv.x * 4.0 + graine, vUv.y * 2.6 - t * 2.1)) * 0.65 + b(vec2(vUv.x * 9.0 - graine, vUv.y * 5.5 - t * 3.7)) * 0.35;
  float haut = 0.35 + 0.65 * force;
  float y = p.y / haut;
  float d = abs(p.x + (n - 0.5) * 0.9 * y) / mix(0.66, 0.10, pow(clamp(y, 0.0, 1.0), 0.75));
  float a = smoothstep(1.0, 0.15, d) * smoothstep(1.02, 0.30, y + (n - 0.5) * 0.9) * smoothstep(0.0, 0.05, p.y);
  vec3 c = mix(vec3(1.0, 0.20, 0.03), vec3(1.0, 0.72, 0.30), smoothstep(0.25, 0.95, a));
  gl_FragColor = vec4(c * a * (0.25 + 1.45 * force), 1.0);
  #include <colorspace_fragment>
}`;function ct(){const n=new ee,a=Qe.map(([s,c,m],b)=>{const d=new Ce(ne(),new H({uniforms:{t:{value:0},force:{value:0},graine:{value:b*5.3}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ot,...se}));return d.position.set(s,c+.5,m),d.scale.set(.72,1.06,1),d.rotation.y=Math.atan2(-s,7.8),d.renderOrder=3,n.add(d),d});return{groupe:n,maj:(s,c)=>{for(const m of a)m.material.uniforms.t.value=s,m.material.uniforms.force.value=c,m.visible=c>.03},libere:()=>a.forEach(s=>{s.geometry.dispose(),s.material.dispose()})}}const Le=()=>new H({uniforms:{t:{value:0},force:{value:.5}},transparent:!0,depthWrite:!0,blending:Me,vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    varying vec3 vN, vV; varying float vH;
    void main() {
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec4 w = modelMatrix * vec4(transformed, 1.0), mv = viewMatrix * w;
      vN = normalize(normalMatrix * objectNormal); vV = normalize(-mv.xyz); vH = w.y;
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform float t, force; varying vec3 vN, vV; varying float vH;
    void main() {
      float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6);
      float passe = 0.80 + 0.20 * sin(vH * 9.0 - t * 1.6) * sin(vH * 2.3 + t * 0.7);
      gl_FragColor = vec4(vec3(0.30, 0.62, 1.0) * (0.07 + 0.95 * f) * passe * force, 1.0);
      #include <colorspace_fragment>
    }`}),ke={...Te["yavin-qg"],glb:re,sondes:{url:$e,gain:1.15,direct:.25,plafond:1},lights:[],smoke:[],wind:void 0,ecrans:void 0,flyby:void 0,nappe:void 0,brouillard:void 0,cinema:void 0,particles:[{name:"poussière des Archives",count:80,position:[.6,2.2,-1.8],scale:[5,4,6],size:1.5,speed:.12,color:"#ffe3b0",opacity:.45,noise:.9}]},lt={salle:Xe},ut=Object.fromEntries(Ve.map(n=>[n.id,n.teinte])),vt={intacte:{nuit:.45,feu:.8,cle:.95,coeur:.55,mur:1,jour:1},lacunaire:{nuit:2.5,feu:.12,cle:.3,coeur:.1,mur:.1,jour:0},defaite:{nuit:1.3,feu:.03,cle:.34,coeur:.05,mur:.12,jour:0}},U=2.2,C=n=>{const a=Math.max(0,Math.min(1,n));return a*a*(3-2*a)};function mt(n,a){const s=n.filter(o=>o.fele).length,c=(o,p)=>{const l=Math.abs(a[o].p[0]);return l>1.15&&l<p},m=a.map((o,p)=>p),b=m.filter(o=>c(o,9)),d=m.filter(o=>c(o,3.3)),f=d.length>=s?d:b;if(!s||f.length<s)return a;const x=Array.from({length:s},(o,p)=>f[Math.floor(p*f.length/s)]),v=a.map((o,p)=>p).filter(o=>!x.includes(o));return n.map(o=>a[o.fele?x.shift():v.shift()]??a.at(-1))}function St(n,a){for(const s of a?[re,ae(n).glb]:[re,ae(n).glb,Se,Ee,Fe,Ae])ye.preload(s);De(ke.sondes)}function Et({genre:n,perso:a,convoi:s,bilan:c,trouves:m,etat:b,calme:d,qualite:f,halo:x,onPret:v}){const o=n==="defaite",p=F.useRef(null),l=F.useRef({nuit:1e-4,feu:0,cle:0,coeur:0,mur_g:0,mur_d:0,jour:0}),w=F.useMemo(()=>({...ke,post:x?{bloom:{intensity:.55,threshold:.86},vignette:{darkness:.5}}:{}}),[x]),u=F.useMemo(()=>{const M=ae(a),e=T;return o?[{id:"heros",glb:M.glb,scale:M.scale,position:qe,vers:e,ombre:.42}]:[{id:"heros",glb:M.glb,scale:M.scale,position:Q.heros,vers:e,ombre:.42},{id:"rey",glb:Se,position:Q.rey,vers:e,ombre:.42},{id:"c3po",glb:Ee,position:Q.c3po,vers:e,ombre:s.c3po?.42:0},{id:"chewie",glb:Fe,position:Q.chewie,vers:e,ombre:s.chewie?.5:0}]},[]),y=F.useMemo(()=>{const M=He.flatMap((t,i)=>{const _=c.eclats.filter(E=>E.rang===i),z=mt(_,Ke(i,_.length));return _.slice(0,z.length).map((E,Y)=>({...E,...z[Y],teinte:ut[t],graine:(Y*.618+i*.37)%1}))}),e=t=>Math.hypot(t.p[0],(t.p[1]-T[1])*1.3)+t.graine*1.5,h=[...M].sort((t,i)=>e(t)-e(i)),r=Math.min(4.4,.6+h.length*.085);if(h.forEach((t,i)=>{t.heure=d||o?-9:U+.75+r*i/Math.max(1,h.length-1)}),n!=="intacte")for(const t of M)t.lum*=o?.55:t.fele?1.1:.72;return M},[]);return S.jsxs(S.Fragment,{children:[S.jsx(Ye,{hidden:!0}),S.jsxs(We,{def:w,plans:lt,plan:"salle",acteurs:u,regie:p,qualite:f,niveaux:l,particules:o?.3:.7,onPret:M=>v(y.map(e=>({...e,...M.ecran([e.p[0],e.p[1]+e.taille*.5,e.p[2]])}))),children:[S.jsx(ft,{genre:n,perdu:o,convoi:s,bilan:c,liste:y,trouves:m,etat:b,calme:d,qualite:f,niveaux:l,regie:p}),!o&&S.jsx(pt,{present:s.r2d2,etat:b}),S.jsx(dt,{qualite:f,niveaux:l})]})]})}function ft({genre:n,perdu:a,convoi:s,bilan:c,liste:m,trouves:b,etat:d,calme:f,qualite:x,niveaux:v,regie:o}){const p=F.useMemo(()=>nt(m),[]),l=F.useMemo(()=>it(a?b:[!0,!0,!0,!0]),[]),w=F.useMemo(()=>ct(),[]),u=F.useMemo(()=>{if(a)return null;const M=new ee,e=new Je(M,null);return e.disque.traverse(h=>{if(h.isMesh){const r=h.material.color.r>.4;h.material.metalness=.1,h.material.roughness=.42,h.material.color.setRGB(...r?[.86,.62,.27]:[.34,.22,.09])}}),e},[]);F.useMemo(()=>p.u.trois.value.fromArray([0,1,2].map(M=>m.findIndex(e=>{var h;return e.id===((h=c.revoir[M])==null?void 0:h.id)}))),[]);const y=F.useRef({h:f?40:0,tournes:!1,dernier:"",geste:3,vu:-1});return F.useLayoutEffect(()=>{var e,h;const M=o.current.acteurs;for(const r of["c3po","chewie"])!a&&!s[r]&&((e=M.get(r))==null||e.model.traverse(t=>{t.isMesh&&(t.material=Le(),t.castShadow=t.receiveShadow=!1,t.renderOrder=5)}));if(!a&&s.c3po&&((h=M.get("c3po"))==null||h.model.traverse(r=>{var i,_;if(!r.isMesh||r.material.metalness===void 0)return;const t=((_=(i=r.material).customProgramCacheKey)==null?void 0:_.call(i))==="sonde"?r.material:r.material=r.material.clone();t.metalness=.38,t.metalnessMap=null,t.color.setRGB(1.35,1.2,.95)})),u)try{const r=M.get("heros");r.maj(.016);const t={corps:{dos:[r.os.dos2??r.os.dos1],cou:[r.os.cou],echelle:1,_mat:i=>{r.racine.updateMatrixWorld(!0);const _=r.racine.matrixWorld.clone().invert().multiply(i.matrixWorld);return{m:_,pos:new V().setFromMatrixPosition(_)}}},racine:r.racine,modele:r.model,get lacet(){return r.cap}};u.ajuster(t),u.passage=1,u.groupe.visible=!0}catch(r){console.warn("[fin] médaille",r),u.groupe.visible=!1}},[]),F.useEffect(()=>()=>{p.libere(),l.libere(),w.libere(),u==null||u.dispose()},[]),ie(({clock:M},e)=>{var ve,me;const h=Math.min(e,.05),r=M.elapsedTime,t=d.current,i=y.current,_=v.current,z=vt[n];if(!t.ouvert)return;i.h+=h*(t.avance?5:1);const E=i.h,Y=m.length?Math.max(U+.8,m.reduce((N,W)=>Math.max(N,W.heure),0)):U+.8,ce=a?.12:C((E-.2)/(U-.2))**1.5;l.pose(r,ce,n==="lacunaire"?1:0,a?.62:.86);const te=E>U?Math.exp(-(E-U)*1.6):0;l.u.t.value=r,l.u.force.value=a?.5+.18*Math.sin(r*5.1)*Math.sin(r*1.7):(.35+.65*ce)*(n==="lacunaire"?.62:.85)+(f?0:1.6*te),l.u.fil.value=a?.55+.25*Math.sin(r*6.3)*Math.sin(r*2.1):0,l.u.voile.value=.55+(f?0:1.2*te);const P=p.u;P.t.value=E,P.survol.value=t.survol??-1;const le=t.rang>=0?1:0;le&&(P.rangMis.value=t.rang),P.mis.value+=(le-P.mis.value)*(1-Math.exp(-h*4)),P.troisMis.value+=((t.temps==="revoir"&&t.trois.length?1:0)-P.troisMis.value)*(1-Math.exp(-h*4));const ue=a?1:C((E-U-.6)/Math.max(1,Y-U)),D={nuit:z.nuit*C(E/1.2),feu:z.feu*C((E-.8)/1.2),cle:z.cle*C((E-.3)/1.6),coeur:z.coeur*(a?1:C(E/U))+(f?0:.55*te),mur_g:z.mur*ue,mur_d:z.mur*ue,jour:z.jour*C((E-Y-.2)/3.2)};a&&(D.coeur*=1+.6*Math.sin(r*5.1)*Math.sin(r*1.7)),i.pas=(i.pas??0)+h;const ze=[.25,.066,.033][x];if(i.pas>=ze||E<.3){if(i.pas=0,x&&!f){const N=1+.055*Math.sin(r*9.1)*Math.sin(r*4.3)+.035*Math.sin(r*17.3);D.feu*=N}for(const N in D)Math.abs(D[N]-_[N])>.002&&(_[N]=D[N])}w.maj(f?3:r,D.feu);const R=(ve=o.current)==null?void 0:ve.acteurs;if(!R)return;const j=R.get("heros"),k=R.get("rey"),O=R.get("c3po"),I=R.get("chewie");for(const[N,W]of R)!a&&(N==="c3po"||N==="chewie")&&!s[N]&&W.model.traverse(G=>{G.isMesh&&G.material.uniforms&&(G.material.uniforms.t.value=f?0:r,G.material.uniforms.force.value+=((t.compagnon===N?1:t.compagnon?.22:.42)*C(E-1)-G.material.uniforms.force.value)*.06)});if(a)i.dernier?r>i.geste&&(i.geste=r+9,j.geste("soupir")):(i.dernier="seul",j.regarde([0,2,-2.6],.8),i.geste=r+5);else{(t.temps!=="titre"||E>Y+.6)&&!i.debut&&(i.debut=f?-99:r);const W={heros:[.45,4],rey:[-.75,4],c3po:[-.9,4],chewie:[.6,5]},G={rey:0,heros:.35,c3po:.8,chewie:1.1};for(const[A,g]of R){const L=i.debut!==void 0&&r>i.debut+G[A],$=g.racine.position,K=L?[W[A][0]+$.x*.4,W[A][1]]:[T[0],T[2]],X=Math.atan2(K[0]-$.x,K[1]-$.z),B=Math.atan2(Math.sin(X-g.cap),Math.cos(X-g.cap)),Ue=f?B:Math.sign(B)*Math.min(Math.abs(B),h*Math.min(2.1,.35+Math.abs(B)*2.4));g.cap+=Ue;const J=Math.abs(B)>.12&&!f&&(A==="heros"||A==="rey"||A==="chewie");J!==!!g.enTour&&(g.enTour=J,g.joueClip(J?"walk":void 0,.3),J&&((me=g.action)==null||me.setEffectiveTimeScale(.62)))}const fe=`${t.temps}|${t.compagnon}|${i.debut!==void 0}`;if(fe!==i.dernier){i.dernier=fe,i.geste=r+.7;const A=[j,k,O,I].filter(Boolean);if(i.debut===void 0)A.forEach(g=>g.regarde(T));else if(t.temps==="convoi"){const g={c3po:O,chewie:I,r2d2:Q.r2d2}[t.compagnon];A.forEach(L=>L.regarde(L===g?q:g!=null&&g.tete?g:g?[g[0],.8,g[2]]:q,L===g?1:.9))}else t.temps==="revoir"?(A.forEach(g=>g.regarde(q)),n==="lacunaire"&&(k==null||k.regarde(j),j==null||j.regarde([-1.2,3.4,-6]))):t.temps==="titre"&&n==="intacte"?A.forEach(g=>g.regarde(q)):(j==null||j.regarde(k),k==null||k.regarde(j),O==null||O.regarde(q),I==null||I.regarde(j))}if(r>i.geste&&i.debut!==void 0&&r>i.debut+2.2){i.geste=r+4.5+Math.random()*3;const A=n==="intacte",g={c3po:s.c3po&&O,chewie:s.chewie&&I};if(t.temps==="convoi"){const L=g[t.compagnon];L===O&&L?L.geste("parler",{duree:3.4}):L?L.geste(A?"rire":"hocher",{duree:1.8}):(j==null||j.geste("soupir"),i.geste+=3)}else if(t.temps==="revoir")A?(j.geste("saluer",{duree:2.2,force:.9}),k.geste("hocher"),g.chewie&&I.geste("rire")):k.geste("hocher");else{const L=[[k,"parler",{mains:!1}],[j,"hocher"],[g.c3po,"parler"],[g.chewie,A?"rire":"hocher"],[j,A?"rire":"soupir"]].filter(([B])=>B),[$,K,X]=L[i.tour=((i.tour??-1)+1)%L.length];$.geste(K,X)}}}u!=null&&u.groupe.visible&&u.maj(h)}),S.jsxs(S.Fragment,{children:[S.jsx("primitive",{object:p.groupe,dispose:null}),S.jsx("primitive",{object:l.groupe,dispose:null}),S.jsx("primitive",{object:w.groupe,dispose:null}),u&&S.jsx(je,{objet:u.groupe,suivre:!1})]})}function pt({present:n,etat:a}){const{scene:s}=ye(Ae),c=F.useMemo(()=>{const b=s.clone(!0),d=new ee,f=new Ge().setFromObject(b),x=f.getCenter(new V);return b.position.sub(new V(x.x,f.min.y,x.z)),b.traverse(v=>{v.isMesh&&(v.material=n?v.material.clone():Le(),n?(v.material.emissive.setScalar(0),v.material.emissiveMap=null,v.material.color.setScalar(.8),v.castShadow=!0):v.renderOrder=5)}),d.add(b),d.position.set(...Q.r2d2),d.rotation.y=he+2.6,d},[s]),m=F.useRef({k:0,v:0});return ie(({clock:b},d)=>{const f=b.elapsedTime,x=Math.min(d,.05),v=a.current,o=v.compagnon==="r2d2",p=m.current,l=he+(v.temps==="titre"&&!v.tourne?2.6:o?0:.35);c.rotation.y+=(l-c.rotation.y)*(1-Math.exp(-x*3)),p.k+=((o&&n?1:0)-p.k)*(1-Math.exp(-x*4)),c.rotation.z=.05*p.k*Math.sin(f*9),n||c.traverse(w=>{var y;const u=(y=w.material)==null?void 0:y.uniforms;u&&(u.t.value=f,u.force.value+=((o?1:v.compagnon?.22:.42)-u.force.value)*.06)})}),S.jsx(je,{objet:c})}const he=0;function dt({qualite:n,niveaux:a}){const s=F.useRef(null),c=F.useMemo(()=>{const m=new Be;return m.position.set(-.2,.6,-.6),m},[]);return ie(()=>{s.current&&(s.current.intensity=3.4*(a.current.cle??0))}),S.jsxs(S.Fragment,{children:[S.jsx("primitive",{object:c}),S.jsx("spotLight",{ref:s,position:[2.9,3.9,4.2],target:c,angle:.5,penumbra:.7,decay:0,intensity:0,color:"#ffe2b8",castShadow:n>0,"shadow-mapSize":n>1?1024:512,"shadow-bias":-6e-4,"shadow-camera-near":1,"shadow-camera-far":12})]})}export{Et as default,St as prepare};
