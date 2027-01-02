import{m as De,g as x,o as p,y as L,aa as ye,A as X,z as Le,bg as Ue,E as be,r as Z,bh as _e,aZ as Me,W as Se,H as Ce,S as D,f as je,a as w,bi as Fe,aH as Ie,M as Oe,O as Re,B as ze,i as A,V as qe,ba as J,bb as ee,am as te,D as Te,ac as F,Z as ae,L as oe,a1 as Ve,a2 as Ne,P as re,j as ke,a4 as le,a3 as Qe,G as C,u as We,a9 as ce,Q as $e,b1 as Be,I as B,q as _,bj as ue,a7 as ve,aD as V,a0 as Ge,n as He,w as Ke,x as Ye}from"./space3d-DEu2T3m1.js";const R={transparent:!0,depthWrite:!1,blending:X,toneMapped:!1};function Ft(){return new x({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{table:{value:null},ciel:{value:null},inv:{value:new be},oeil:{value:new p},plan:{value:new Ue},depuis:{value:new p},tan:{value:1},k:{value:0},lum:{value:.4},rouge:{value:0},flou:{value:0}},vertexShader:`
      uniform mat4 inv; uniform vec3 oeil; varying vec3 vDir; varying float vX;
      void main() { vX = position.x * 0.5 + 0.5; vec4 p = inv * vec4(position.xy, 1.0, 1.0); vDir = p.xyz / p.w - oeil; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`
      uniform sampler2D table, ciel; uniform vec3 oeil, depuis; uniform mat3 plan; uniform float tan, k, lum, rouge, flou; varying vec3 vDir; varying float vX;
      const float D = 4.7;
      void main() {
        vec3 c = vec3(0.0);
        if (k < 0.999) {
          vec3 o = plan * (oeil - depuis), d = plan * vDir;            // droite, haut, devant : le repère de la caméra du plan
          vec3 p = o + d * ((D - o.z) / d.z);
          vec2 uv = 0.5 + 0.5 * vec2(p.x * 9.0 / 16.0, p.y) / (D * tan);
          vec3 a = texture2D(table, uv, flou).rgb * lum;
          float g = dot(a, vec3(0.3, 0.5, 0.2));
          a = mix(a, vec3(1.0, 0.17, 0.10) * g, rouge);
          c += a * (1.0 - k);
        }
        if (k > 0.001) {
          vec3 d = normalize(vDir);
          vec3 b = texture2D(ciel, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5)).rgb;
          b = pow(b, vec3(1.35)) * 0.62;
          b = mix(b, vec3(1.0, 0.26, 0.18) * dot(b, vec3(0.4)), rouge * 0.75);
          c += b * k;
          c *= 1.0 - k * 0.62 * smoothstep(0.46, 0.0, vX);          // la place du texte
        }
        gl_FragColor = vec4(c, 1.0);
      }`})}function Xe(t){return new x({uniforms:{map:{value:null},pente:{value:null},soleil:{value:new p(0,0,1)},oeil:{value:new p},eclair:{value:new L(0,1,0,0)},air:{value:new p(...t.air)},nuages:{value:new p(...t.nuages||[1,1,1])},teinte:{value:new p(1,1,1)},derive:{value:0},relief:{value:.9},eau:{value:0},gris:{value:0},lum:{value:1}},vertexShader:`
      uniform vec3 oeil; varying vec3 vN, vVue; varying vec2 vUv;
      void main() { vUv = uv; vN = position; vVue = oeil - position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D map, pente; uniform vec3 soleil, air, nuages, teinte; uniform vec4 eclair; uniform float derive, relief, eau, gris, lum;
      varying vec3 vN, vVue; varying vec2 vUv;
      void main() {
        vec3 n = normalize(vN), V = normalize(vVue), L = soleil;
        vec3 T = normalize(vec3(n.z, 0.0, -n.x) + 1e-5), B = cross(n, T);
        vec2 p = texture2D(pente, vUv).rg * 2.0 - 1.0;
        vec3 N = normalize(n + relief * (p.x * T + p.y * B));
        vec3 sol = texture2D(map, vUv).rgb * teinte;
        float mu = dot(n, L), jour = smoothstep(-0.10, 0.24, mu);
        vec2 uc = vUv + vec2(derive, 0.0), vers = vec2(dot(L, T), dot(L, B)) * vec2(0.0032, 0.0055);
        float c = clamp((texture2D(map, uc).a - 0.1) / 0.9, 0.0, 1.0);
        float ombre = clamp((texture2D(map, uc + vers).a - 0.1) / 0.9, 0.0, 1.0);
        vec3 col = sol * max(dot(N, L), 0.0) * jour * (1.0 - 0.62 * ombre) * 2.9;
        float mer = eau * smoothstep(0.0, 0.10, sol.b - sol.r) * (1.0 - c);
        col += mer * pow(max(dot(reflect(-L, n), V), 0.0), 26.0) * 1.3 * jour;
        col = mix(col, nuages * pow(max(mu * 0.88 + 0.12, 0.0), 0.9) * jour * 1.85 * (0.80 + 0.85 * (c - ombre)), c * 0.82);
        float soir = exp(-pow((mu - 0.05) / 0.14, 2.0));
        col *= mix(vec3(1.0), air * 1.25, 0.42 * soir);
        float bord = 1.0 - max(dot(n, V), 0.0);
        col += air * (pow(bord, 3.0) * 0.95 + 0.035) * smoothstep(-0.28, 0.5, mu);
        col += sol * vec3(0.05, 0.08, 0.13) * 0.55;
        if (eclair.w > 0.0) { float e = acos(clamp(dot(n, eclair.xyz), -1.0, 1.0)) / 0.17; col += vec3(0.68, 0.86, 1.0) * eclair.w * exp(-e * e) * (0.15 + 1.2 * c); }
        float g = dot(col, vec3(0.3, 0.55, 0.15));
        col = mix(col, vec3(0.75, 0.80, 0.9) * g * 0.55, gris) * lum;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}const Ze=1.24;function Je(t){return new x({...R,side:ye,uniforms:{centre:{value:new p},r:{value:1},soleil:{value:new p(0,0,1)},air:{value:new p(...t.air)},force:{value:1},tour:{value:0}},vertexShader:"varying vec3 vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
      uniform vec3 centre, soleil, air; uniform float r, force, tour; varying vec3 vP;
      void main() {
        vec3 d = normalize(vP - cameraPosition), v = centre - cameraPosition;
        vec3 q = d * dot(v, d) - v;
        float h = max(length(q) / r - 1.0, 0.0), mu = dot(normalize(q), soleil);
        float a = (exp(-h * 34.0) * 0.85 + exp(-h * 11.0) * 0.30) * max(smoothstep(-0.45, 0.55, mu), tour) * smoothstep(0.24, 0.10, h);
        gl_FragColor = vec4(air * a * force, 1.0);
      }`})}function It(){return new x({...R,side:Z,uniforms:{map:{value:null},vie:{value:0},force:{value:1},rouge:{value:0},onde:{value:0},menace:{value:new p}},vertexShader:"varying vec2 vUv; varying vec3 vP; void main() { vUv = uv * 2.0 - 1.0; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
      uniform sampler2D map; uniform float vie, force, rouge, onde; uniform vec3 menace; varying vec2 vUv; varying vec3 vP;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float a = (1.0 - vie) * 3.2 * (1.25 - r);
        vec2 p = mat2(cos(a), -sin(a), sin(a), cos(a)) * vUv;
        vec3 c = texture2D(map, p * 0.5 + 0.5).rgb * smoothstep(vie * 1.3, vie * 1.3 - 0.3, r);
        c *= 1.0 - 0.62 * exp(-r * r * 26.0);                       // le coeur reste doux : un monde flotte devant
        float loin = distance(vP.xz, menace.xz), q = rouge * exp(-pow(loin / 1.15, 2.0));
        c = mix(c, vec3(1.45, 0.22, 0.13) * dot(c, vec3(0.36)), q);
        // l'onde de l'Etoile noire : un cercle rouge qui parcourt la galaxie
        float o = exp(-pow((loin - onde * 3.4) / (0.05 + 0.10 * onde), 2.0)) * step(0.001, onde) * (1.0 - onde);
        c += vec3(1.0, 0.14, 0.07) * o * (0.25 + 2.2 * c.b) * smoothstep(1.0, 0.8, r);
        gl_FragColor = vec4(c * force, 1.0);
      }`})}function Ot(){return new x({...R,uniforms:{vie:{value:0},force:{value:1},taille:{value:1},t:{value:0}},vertexShader:`
      uniform float taille, vie, t; attribute vec4 grain; varying vec3 vC; varying float vA;
      void main() {
        vec4 p = modelViewMatrix * vec4(position.x, position.y * vie, position.z, 1.0);
        vC = grain.rgb;
        vA = vie * smoothstep(0.12, 0.7, -p.z) * (0.75 + 0.25 * sin(t * 1.7 + position.x * 40.0));
        gl_Position = projectionMatrix * p;
        gl_PointSize = clamp(grain.a * taille / -p.z, 1.2, 16.0);
      }`,fragmentShader:"uniform float force; varying vec3 vC; varying float vA; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * vA * force * (smoothstep(0.5, 0.0, r) * 0.55 + smoothstep(0.16, 0.0, r)), 1.0); }"})}function Rt(){return new x({...R,side:Z,uniforms:{a:{value:new p},b:{value:new p},m:{value:new p},t:{value:0},plein:{value:0},force:{value:1},longueur:{value:1},teinte:{value:new p(1,.72,.3)}},vertexShader:`
      uniform vec3 a, b, m; varying float vT; varying float vS;
      vec3 lieu(float x) { return mix(mix(a, m, x), mix(m, b, x), x); }
      void main() {
        vT = position.x; vS = position.y;
        vec4 p = projectionMatrix * viewMatrix * vec4(lieu(vT), 1.0), q = projectionMatrix * viewMatrix * vec4(lieu(vT + 0.02), 1.0);
        vec2 d = normalize((q.xy / q.w - p.xy / p.w) * vec2(16.0, 9.0) + 1e-6);
        p.xy += vec2(-d.y / 16.0, d.x / 9.0) * position.y * 0.030 * p.w;
        gl_Position = p;
      }`,fragmentShader:`
      uniform float t, plein, force, longueur; uniform vec3 teinte; varying float vT, vS;
      void main() {
        float x = fract(vT * longueur * 9.0 - t * 1.1);
        float trait = smoothstep(0.0, 0.10, x) * smoothstep(0.62, 0.50, x);
        float a = trait * smoothstep(1.0, 0.35, abs(vS)) * smoothstep(0.02, 0.10, vT) * smoothstep(0.98, 0.90, vT) * step(vT, plein);
        gl_FragColor = vec4(teinte * a * force, 1.0);
      }`})}function Vt(){return new x({...R,depthTest:!1,uniforms:{t:{value:0},force:{value:0},teinte:{value:new p(1,.72,.3)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float t, force; uniform vec3 teinte; varying vec2 vUv;
      void main() {
        float r = length(vUv), a = atan(vUv.y, vUv.x);
        float arc = smoothstep(0.30, 0.36, abs(fract((a + t * 0.35) / 1.5707963) - 0.5));
        float fin = smoothstep(0.030, 0.008, abs(r - 0.90)) * arc + 0.30 * smoothstep(0.012, 0.002, abs(r - 0.965));
        gl_FragColor = vec4(teinte * fin * force, 1.0);
      }`})}function Nt(t){return new x({transparent:!0,toneMapped:!1,uniforms:{teinte:{value:new p(...t)},plein:{value:0},vie:{value:0},t:{value:0}},vertexShader:"varying vec3 vN, vV; varying float vY; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - p.xyz; vY = position.y; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
      uniform vec3 teinte; uniform float plein, vie, t; varying vec3 vN, vV; varying float vY;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float f = pow(1.0 - abs(dot(n, v)), 1.6), d = 0.5 + 0.5 * dot(n, normalize(vec3(-0.5, 0.75, 0.45)));
        float s = pow(max(dot(reflect(-v, n), normalize(vec3(-0.35, 0.8, 0.5))), 0.0), 14.0);
        float coeur = 0.5 + 0.5 * cos(vY * 5.0);
        vec3 clair = teinte * (0.22 + 0.85 * d * d) + mix(teinte, vec3(1.0), 0.65) * (0.35 * coeur + 0.75 * s) + teinte * f * 0.55;
        float bande = 0.72 + 0.28 * sin(vY * 70.0 + t * 5.0);
        vec3 fantome = mix(teinte, vec3(0.55, 0.85, 1.0), 0.25) * (0.42 + 1.1 * f + 0.8 * s) * bande;
        gl_FragColor = vec4(mix(fantome, clair, plein), mix(0.45 + 0.50 * f, 0.96, plein) * vie);
      }`})}function et(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),a=e.createRadialGradient(64,64,0,64,64,64);for(const[o,i]of[[0,1],[.12,.72],[.3,.26],[.6,.06],[1,0]])a.addColorStop(o,`rgba(255,255,255,${i})`);return e.fillStyle=a,e.fillRect(0,0,128,128),new De(t)}const N=(t,e,a={})=>new Le({map:t,color:e,transparent:!0,depthWrite:!1,blending:X,toneMapped:!1,...a}),T="/assets/ui/galaxie",G={url:`${T}/table.webp`,pos:[0,2.72,3.85],cible:[0,1.42,0],focale:28},tt=30.6,at=t=>Math.atan(10.125/t)*360/Math.PI,kt={pos:[0,1.4,-.12],rayon:2.05,bascule:.15},Ee={yavin:{place:[-.12,1.8,.5],r:.17,de:[-.1,.1],soleil:[-.72,.36,.55],air:[.38,.72,1],nuages:[.86,.9,.95],tour:2.4,penche:.2},tatooine:{place:[-1.33,1.6,.42],r:.175,de:[-.34,.06],soleil:[-.8,.46,.34],air:[1,.62,.32],nuages:[1,.86,.7],tour:.4,penche:-.15,eclat:{berceau:0,teinte:[1,.7,.26]}},bespin:{place:[1.46,2,-.62],r:.235,de:[.22,.05],soleil:[-.62,.3,.72],air:[1,.58,.42],nuages:[1,.9,.8],tour:1.2,penche:.32,eclat:{berceau:1,teinte:[1,.52,.58]}},hoth:{place:[-.98,2.1,-.78],r:.18,de:[-.24,.12],soleil:[-.78,.26,.5],air:[.52,.8,1],nuages:[.72,.8,.9],tour:3.6,penche:.42,eclat:{berceau:2,teinte:[.46,.74,1]}},dagobah:{place:[1.18,1.58,.52],r:.165,de:[.3,.1],soleil:[-.56,.52,.62],air:[.5,.74,.46],nuages:[.4,.47,.34],tour:5,penche:-.3},etoile:{place:[.3,2.27,-1.05],r:.262,de:[.04,.02],soleil:[-.74,.34,.5],air:[1,.16,.08],station:!0}},ot={place:[.55,2,-.4],r:.16,de:[0,.1],soleil:[-.7,.35,.6],air:[.6,.8,1],nuages:[1,1,1],tour:0,penche:.2},O=t=>Ee[t]||ot,Qt=[-.36,-.12,.12,.36].map(t=>[t,1.02,.98]),it={variable:"fragmentVador",teinte:[.74,.62,1]},Wt={x:.695,y:.5,part:.9},fe=(t,e)=>t.map((a,o)=>a-e[o]),H=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],me=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],pe=t=>{const e=Math.hypot(...t);return t.map(a=>a/e)};function de(t,e=0){const a=pe(fe(G.cible,G.pos)),o=pe(me(a,[0,1,0])),i=me(o,a),r=fe(t,G.pos),s=H(r,a),n=Math.tan(at(tt)*Math.PI/360);return{x:.5+H(r,o)/s/n/2*(9/16),y:.5-H(r,i)/s/n/2,r:e/s/n/2}}function $t(t,e,a){const o=de(O(e).place),[i,r]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[a];let s=null,n=1e9;for(const l of t){if(l===e)continue;const c=de(O(l).place),u=(c.x-o.x)*16,m=(c.y-o.y)*9,v=u*i+m*r,f=Math.abs(u*r-m*i);if(v<.4)continue;const d=v+2.2*f;d<n&&(n=d,s=l)}return s||r?s||e:st(t,e,i)}function st(t,e,a){const o=[...t].sort((i,r)=>O(i).place[0]-O(r).place[0]);return o[(o.indexOf(e)+a+o.length)%o.length]}const he=t=>String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),nt=(t,e)=>Object.keys(t.planets).filter(a=>a!=="etoile"||e.coordsRevealed===!0),Bt=(t,e)=>e.enVol?null:nt(t,e).find(a=>{var o;return e.planete&&e.planete!=="none"&&he((o=t.planets[a].name)==null?void 0:o.fr).startsWith(he(e.planete))})||"yavin";function Gt(t,e){var o;const a=[null,null,null,it.variable];for(const[i,r]of Object.entries(Ee))r.eclat&&(a[r.eclat.berceau]=(o=t.planets[i])==null?void 0:o.fragmentVar);return a.map(i=>({trouve:!!(i&&e[i])}))}const Ht=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};class k{constructor(e){this.paquet=e,this.complete=!1}ouvre(){return createImageBitmap(this.paquet,{premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(e=>(console.warn("[images] illisible",e),rt()))}}function Kt(t){return t.textureLoader.isImageBitmapLoader&&(t.textureLoader={isImageBitmapLoader:!0,load(e,a,o,i){fetch(e).then(r=>r.blob()).then(r=>a(new k(r))).catch(i)}}),{name:"IMAGES_PLIEES"}}const Q=new WeakMap;async function ge(t,e,a,o=null){var r;const i=e.data;if(o??(o=await i.ouvre()),i instanceof k){let s=Q.get(t);s||(s={perdu:!1,images:new Map,note:()=>{s.perdu=!0}},t.domElement.addEventListener("webglcontextlost",s.note),Q.set(t,s)),t.getContext().isContextLost()&&(s.perdu=!0),s.images.set(e,{pliee:i,textures:a})}else for(const s of a)s.dispose();e.data=o;for(const s of a)s.needsUpdate=!0,t.initTexture(s);(r=o.close)==null||r.call(o)}function Yt(t){const e=Q.get(t);return e?(Q.delete(t),t.domElement.removeEventListener("webglcontextlost",e.note),e.perdu||t.getContext().isContextLost()?e.images:null):null}function rt(){const t=document.createElement("canvas");t.width=t.height=1;const e=t.getContext("2d");return e.fillStyle="#808080",e.fillRect(0,0,1,1),t}async function lt(t,e,a,{versEcran:o=!1,composeur:i=null,discret:r=()=>!1}={}){t.shadowMap.type===_e&&(t.shadowMap.type=Me);const s=o?null:new Se(8,8,{type:Ce}),n=t.getRenderTarget(),l=i&&mt(i,t),c=!t.extensions.has("KHR_parallel_shader_compile");(r()||c)&&(await xe(t,e,a,s,r,c),l&&await xe(t,l,a,s,r,c)),t.setRenderTarget(s),t.compile(e,a),l&&t.compile(l,a),t.setRenderTarget(n),t.getContext().flush(),await se(t),await ie(t),await ut(t,e,r),s&&await Pe(t,e,a,s,r),s==null||s.dispose()}const W=()=>new Promise(t=>{const e=setTimeout(t,120);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(e),t()}))}),ct=2;async function xe(t,e,a,o,i,r=!1){var l,c;const s=new Set,n=[];e.traverse(u=>{if(!u.isMesh&&!u.isPoints&&!u.isLine&&!u.isSprite)return;const m=`${[u.material].flat().map(v=>v==null?void 0:v.uuid)}:${u.isInstancedMesh}:${u.isSkinnedMesh}`;s.has(m)||(s.add(m),n.push(u))});for(const u of n){if(!i()&&!r)return;const m=(l=t.info.programs)==null?void 0:l.length,v=t.getRenderTarget();t.setRenderTarget(o),t.compile({traverse:f=>f(u),traverseVisible(){}},a,e),t.setRenderTarget(v),((c=t.info.programs)==null?void 0:c.length)!==m&&(t.getContext().flush(),await se(t,ct-1),await ie(t),await(i()?W():new Promise(f=>setTimeout(f))))}}async function ut(t,e,a=()=>!1){var m;const o=new Set,i=new Map,r=v=>{!(v!=null&&v.isTexture)||!v.image||v.isRenderTargetTexture||(v.source.data instanceof k?i.has(v.source)?i.get(v.source).add(v):i.set(v.source,Object.assign(new Set([v]),{pliee:v.source.data})):o.add(v))};e.traverse(v=>{for(const f of[v.material??[]].flat()){Object.values(f).forEach(r);for(const d of Object.values(f.uniforms??{}))r(d==null?void 0:d.value)}});let s=performance.now();for(const v of o)t.initTexture(v),a()&&await W(),!(performance.now()-s<12)&&(await new Promise(f=>setTimeout(f)),s=performance.now());const n=[...i],l=v=>v[1].pliee.ouvre(),c=n.slice(0,K).map(l);let u=0;for(let v=0;v<n.length;v++){const[f,d]=n[v],h=await c.shift(),g=h.width*h.height*4;if(n[v+K]&&c.push(l(n[v+K])),f.data instanceof k)await ge(t,f,d,h);else{const y=[...d].filter(b=>!t.properties.get(b).__webglTexture);y.length?await ge(t,f,y,h):(m=h.close)==null||m.call(h)}(u+=g)>vt&&(u=0,await ft(t)),a()&&await W()}}const vt=48e6,K=2;function ft(t,e=400){var r;const a=t.getContext(),o=(r=a.fenceSync)==null?void 0:r.call(a,a.SYNC_GPU_COMMANDS_COMPLETE,0),i=performance.now();return o?(a.flush(),new Promise(s=>{const n=()=>{if(!a.isContextLost()&&a.getSyncParameter(o,a.SYNC_STATUS)!==a.SIGNALED&&performance.now()-i<e)return setTimeout(n,4);a.deleteSync(o),s()};setTimeout(n,4)})):null}async function ie(t){var a,o;let e=performance.now();for(const i of[...t.info.programs??[]])(((a=i.isReady)==null?void 0:a.call(i))??!0)&&((o=i.getUniforms)==null||o.call(i),!(performance.now()-e<12)&&(await new Promise(r=>setTimeout(r)),e=performance.now()))}async function Pe(t,e,a,o,i=()=>!1){const s=new Set,n=[],l=[],c=t.getContext();e.traverseVisible(f=>{var h,g,y;if(f.isLight&&l.push(f),!f.isMesh&&!f.isPoints&&!f.isLine&&!f.isSprite)return;let d=!1;for(const b of[f.material].flat()){const U=`${((y=(g=(h=t.properties)==null?void 0:h.get(b))==null?void 0:g.currentProgram)==null?void 0:y.id)??(b==null?void 0:b.uuid)}:${f.castShadow?b==null?void 0:b.side:"-"}`;s.has(U)||(s.add(U),d=!0)}d&&n.push(f)});const u=a.clone(!1);u.layers.set(31);const m=t.shadowMap.autoUpdate;let v=performance.now();for(const f of n){const d=f.frustumCulled,h=t.getRenderTarget();l.forEach(g=>g.layers.enable(31)),f.layers.enable(31),f.frustumCulled=!1,t.shadowMap.autoUpdate=!0,t.setRenderTarget(o);try{t.render(e,u),c.getError()}finally{t.setRenderTarget(h),t.shadowMap.autoUpdate=m,t.shadowMap.needsUpdate=!0,f.layers.disable(31),f.frustumCulled=d,l.forEach(g=>g.layers.disable(31))}i()&&await W(),!(performance.now()-v<12)&&(await new Promise(g=>setTimeout(g)),v=performance.now())}}async function Xt(t,{taille:e=256,panorama:a=null}={}){var l,c,u;const o=new Fe(t);if(!o._setSize||!o._allocateTargets)return o;o._setSize(a?a.image.width/4:e),o._allocateTargets().dispose(),a&&o.compileEquirectangularShader();const i=(c=(l=o._lodMeshes)==null?void 0:l[0])==null?void 0:c.geometry;if(!i)return o;const r=new D;!a&&o._backgroundBox===null&&(o._backgroundBox=new w(new Ie,new Oe({name:"PMREM.Background",side:ye,depthWrite:!1,depthTest:!1})));for(const m of[o._ggxMaterial,o._blurMaterial,o._equirectMaterial,(u=o._backgroundBox)==null?void 0:u.material])m&&r.add(new w(i,m));const s=new Se(8,8,{type:Ce}),n=t.getRenderTarget();return t.setRenderTarget(s),t.compile(r,new Re),t.setRenderTarget(n),t.getContext().flush(),await se(t),await ie(t),s.dispose(),o}function se(t,e=0){return new Promise(a=>{const o=()=>{(t.info.programs??[]).filter(i=>{var r;return!(((r=i.isReady)==null?void 0:r.call(i))??!0)}).length<=e?a():setTimeout(o,12)};o()})}function mt(t,e){var s;const a=new D,o=new je(1,1);o.deleteAttribute("normal");const i=new Set,r=n=>{n!=null&&n.isMaterial&&!i.has(n)&&(i.add(n),a.add(new w(o,n)))};for(const n of t.passes){if(n.isOutputPass||((s=n.constructor)==null?void 0:s.name)==="OutputPass"){const l=()=>{};n.render({toneMappingExposure:e.toneMappingExposure,outputColorSpace:e.outputColorSpace,toneMapping:e.toneMapping,setRenderTarget:l,clear:l,render:l},null,{texture:null})}for(const l of Object.values(n))Array.isArray(l)?l.forEach(r):(r(l),r(l==null?void 0:l.material))}return a}const $={transparent:!0,depthWrite:!1,blending:X,toneMapped:!1},I=()=>new ze().setAttribute("position",new A(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),pt=()=>new x({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{ciel:{value:null},inv:{value:new be},oeil:{value:new p},force:{value:1},teinte:{value:new p(1,1,1)}},vertexShader:"uniform mat4 inv; uniform vec3 oeil; varying vec3 vD; void main() { vec4 p = inv * vec4(position.xy, 1.0, 1.0); vD = p.xyz / p.w - oeil; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
    uniform sampler2D ciel; uniform float force; uniform vec3 teinte; varying vec3 vD;
    void main() {
      vec3 d = normalize(vD);
      vec3 c = texture2D(ciel, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5)).rgb;
      c = pow(c, vec3(1.5)) * 0.62 * teinte * force;
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(c, 1.0);
    }`}),dt=()=>new x({...$,uniforms:{force:{value:1},taille:{value:1}},vertexShader:`
    uniform float taille; attribute vec4 grain; varying vec3 vC;
    void main() { vC = grain.rgb; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position.z = gl_Position.w * 0.9999; gl_PointSize = grain.a * taille; }`,fragmentShader:"uniform float force; varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * force * (smoothstep(0.5, 0.0, r) * 0.35 + smoothstep(0.20, 0.0, r)), 1.0); }"}),ht=()=>new x({...$,side:Z,uniforms:{t:{value:0},force:{value:1},coeur:{value:new p(1,.86,.74)},teinte:{value:new p(1,.3,.16)}},vertexShader:"varying float vL; varying vec3 vN, vV; void main() { vL = position.z; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }",fragmentShader:`
    uniform float t, force; uniform vec3 coeur, teinte; varying float vL; varying vec3 vN, vV;
    void main() {
      float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
      float a = pow(1.0 - vL, 2.2) * f * (0.88 + 0.12 * sin(t * 61.0 + vL * 9.0));
      gl_FragColor = vec4(mix(teinte, coeur, pow(1.0 - vL, 5.0)) * a * force, 1.0);
    }`}),gt=()=>new x({...$,uniforms:{avance:{value:0},etire:{value:0},force:{value:0},large:{value:.0026}},vertexShader:`
    attribute vec4 lieu; attribute vec3 ton; uniform float avance, etire, large; varying vec2 vQ; varying vec3 vC; varying float vA;
    void main() {
      float L = 260.0, z = -L + mod(lieu.z * L + avance, L);
      vec3 a = vec3(cos(lieu.x) * lieu.y, sin(lieu.x) * lieu.y, min(z, -0.5)), b = vec3(a.xy, a.z - 0.02 - etire * (0.55 + 0.9 * lieu.w));
      vec4 pa = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(a, 1.0), pb = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(b, 1.0);
      vec2 r = vec2(1.7777778, 1.0), sa = pa.xy / pa.w * r, sb = pb.xy / pb.w * r, d = sa - sb;
      float l = length(d), e = large * (0.55 + lieu.w) * (1.0 + 1.6 * smoothstep(0.0, 60.0, etire) * smoothstep(120.0, 6.0, -a.z));
      vec2 u = l > 1e-5 ? d / l : vec2(1.0, 0.0), s = mix(sb, sa, position.x * 0.5 + 0.5) + u * position.x * e + vec2(-u.y, u.x) * position.y * e;
      vQ = position.xy; vC = ton; vA = smoothstep(L, L * 0.72, -z) * smoothstep(0.5, 7.0, -z);
      gl_Position = min(pa.w, pb.w) < 0.4 ? vec4(0.0, 0.0, 2.0, 1.0) : vec4(s / r, 0.0, 1.0);          // passée derrière nous
    }`,fragmentShader:`
    uniform float force, etire; varying vec2 vQ; varying vec3 vC; varying float vA;
    void main() {
      float f = pow(max(0.0, 1.0 - vQ.y * vQ.y), 2.0), q = smoothstep(0.0, 8.0, etire), h = mix(1.0 - smoothstep(0.2, 1.0, abs(vQ.x)), smoothstep(-1.0, 0.7, vQ.x) * smoothstep(1.0, 0.9, vQ.x), q);
      gl_FragColor = vec4(mix(vC, vec3(0.72, 0.87, 1.0), q * 0.7) * f * h * vA * force, 1.0);
    }`}),xt=()=>new x({...$,uniforms:{chemin:{value:new p},file:{value:new p},cote:{value:90},force:{value:1},large:{value:.0011}},vertexShader:`
    attribute vec4 lieu; uniform vec3 chemin, file; uniform float cote, large; varying vec2 vQ; varying float vA;
    void main() {
      vec3 a = mod(lieu.xyz * cote - chemin - cameraPosition, cote) - cote * 0.5, b = a + file * (0.7 + 0.6 * lieu.w);
      float l = length(a);
      vec4 pa = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(a, 1.0), pb = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(b, 1.0);
      vec2 r = vec2(1.7777778, 1.0), sa = pa.xy / pa.w * r, sb = pb.xy / pb.w * r, d = sa - sb;
      float e = large * (0.5 + 1.1 * lieu.w * lieu.w) * (1.0 + 5.0 / (1.0 + l * 0.35)), lg = length(d);
      vec2 u = lg > 1e-5 ? d / lg : vec2(1.0, 0.0), s = mix(sb, sa, position.x * 0.5 + 0.5) + u * position.x * e + vec2(-u.y, u.x) * position.y * e;
      vQ = position.xy; vA = smoothstep(cote * 0.5, cote * 0.30, l) * smoothstep(1.5, 5.0, l) * (0.30 + 0.70 * lieu.w) / (1.0 + lg * 5.0);
      gl_Position = min(pa.w, pb.w) < 0.4 ? vec4(0.0, 0.0, 2.0, 1.0) : vec4(s / r, (pa.z / pa.w), 1.0);
    }`,fragmentShader:"uniform float force; varying vec2 vQ; varying float vA; void main() { float f = max(0.0, 1.0 - vQ.y * vQ.y) * smoothstep(1.0, 0.55, abs(vQ.x)); gl_FragColor = vec4(vec3(0.86, 0.92, 1.0) * f * vA * force, 1.0); }"}),wt=t=>new x({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{bruit:{value:null},inv:t,t:{value:0},tour:{value:0},force:{value:0},clair:{value:1}},vertexShader:"uniform mat4 inv; varying vec3 vD; void main() { vec4 p = inv * vec4(position.xy, 1.0, 1.0); vD = p.xyz / p.w; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
    uniform sampler2D bruit; uniform float t, tour, force, clair; varying vec3 vD;
    float b(float a, float z, float ka, float kz, float v) { return textureLod(bruit, vec2(a * ka, z * kz - t * v), max(0.0, log2(256.0 * max(kz * z * z * 0.0022, 0.0006 * ka)) )).r; }
    void main() {
      vec3 d = normalize(vD);
      float r = length(d.xy) / max(0.001, -d.z), z = 1.0 / max(r, 0.004), a = atan(d.y, d.x) * 0.15915494 + tour + z * 0.006;
      float n = b(a, z, 2.0, 0.055, 0.42) * 0.62 + b(a, z, 5.0, 0.13, 0.80) * 0.46;
      float c = smoothstep(0.34, 0.78, n), s = b(a, z, 17.0, 0.040, 1.05), f = b(a, z, 41.0, 0.028, 1.5);
      vec3 q = mix(vec3(0.006, 0.030, 0.13), vec3(0.055, 0.27, 0.80), c);
      q += vec3(0.42, 0.74, 1.0) * pow(c, 2.4) * 0.55;
      q += vec3(0.60, 0.84, 1.0) * (smoothstep(0.60, 0.92, s) * 0.75 + smoothstep(0.66, 0.92, f) * 0.60) * (0.25 + c);
      float loin = 1.0 - exp(-z * 0.050);
      q = mix(q, vec3(0.20, 0.50, 1.0), loin * 0.85);
      q += vec3(0.62, 0.84, 1.0) * exp(-r * 7.0) * 0.55 + vec3(0.95, 0.98, 1.0) * exp(-r * r * 150.0) * 1.6;
      q = 1.0 - exp(-q * 1.5 * clair);
      gl_FragColor = vec4(pow(q, vec3(1.0 / 1.9)), force);
    }`});function yt(t=256){const e=new Float32Array(t*t);let a=1,o=0;for(let s=4;s<=64;s*=2,a*=.55){const n=new Float32Array(s*s).map(()=>Math.random()),l=s/t;o+=a;for(let c=0;c<t;c++)for(let u=0;u<t;u++){const m=u*l,v=c*l,f=Math.floor(m),d=Math.floor(v),h=m-f,g=v-d,y=h*h*(3-2*h),b=g*g*(3-2*g),U=(f+1)%s,ne=(d+1)%s;e[c*t+u]+=a*((n[d*s+f]*(1-y)+n[d*s+U]*y)*(1-b)+(n[ne*s+f]*(1-y)+n[ne*s+U]*y)*b)}}const i=new Uint8Array(e.length*4);for(let s=0;s<e.length;s++){const n=Math.min(1,Math.max(0,(e[s]/o-.5)*1.9+.5));i[s*4]=i[s*4+1]=i[s*4+2]=n*255,i[s*4+3]=255}const r=new Te(i,t,t);return r.wrapS=r.wrapT=F,r.generateMipmaps=!0,r.minFilter=ae,r.magFilter=oe,r.needsUpdate=!0,r}const bt=()=>new x({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:te,blendSrc:ee,blendDst:J,uniforms:{dehors:{value:null},lueurs:{value:null},alarme:{value:null},jour:{value:new p(1,1,1)},bord:{value:1},rouge:{value:0},cale:{value:new L(0,0,1,0)}},vertexShader:`
    uniform vec4 cale; varying vec2 vUv;
    void main() {
      vUv = position.xy * 0.5 + 0.5;
      float c = cos(cale.w), s = sin(cale.w); vec2 p = position.xy * vec2(16.0, 9.0) * cale.z;
      gl_Position = vec4(vec2(c * p.x - s * p.y, s * p.x + c * p.y) / vec2(16.0, 9.0) + cale.xy, 0.0, 1.0);
    }`,fragmentShader:`
    uniform sampler2D dehors, lueurs, alarme; uniform vec3 jour; uniform float bord, rouge; varying vec2 vUv;
    vec3 lin(vec3 c) { return c * c * (0.75 + 0.25 * c); }
    void main() {
      vec4 a = texture2D(dehors, vUv);
      vec3 c = lin(a.rgb) * jour + lin(texture2D(lueurs, vUv).rgb) * bord + lin(texture2D(alarme, vUv).rgb) * rouge;
      c = 1.0 - exp(-c * 1.25);
      gl_FragColor = vec4(pow(c, vec3(1.0 / 2.1)) * a.a, a.a);
    }`}),Mt=()=>new x({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},cadre:{value:new L(.5,.5,1,1)},brume:{value:new L(.9,.88,.8,0)},force:{value:1},net:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D map; uniform vec4 cadre, brume; uniform float force, net; varying vec2 vUv;
    void main() {
      vec2 u = cadre.xy + vUv / cadre.zw;
      vec4 c = texture2D(map, u, net);
      if (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) c.a = 0.0;
      gl_FragColor = vec4(mix(c.rgb, brume.rgb, brume.a), c.a * force);
    }`}),St=()=>new x({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},clair:{value:new p(1,.97,.88)},sombre:{value:new p(.5,.62,.62)},force:{value:1},t:{value:0},loin:{value:90},soleil:{value:new qe(-.6,.8)}},vertexShader:`
    uniform float t, loin; attribute vec4 lieu; attribute vec2 brin; varying vec2 vUv, vQ; varying float vA;
    void main() {
      float z = loin * (1.0 - fract(lieu.z + t * brin.y));
      float a = brin.x + t * 0.05 * (brin.y - 0.5), c = cos(a), s = sin(a);
      vQ = position.xy; vUv = vec2(c * vQ.x - s * vQ.y, s * vQ.x + c * vQ.y) * 0.5 + 0.5;
      vA = smoothstep(loin, loin * 0.72, z) * smoothstep(1.2, 9.0, z);
      gl_Position = projectionMatrix * vec4(lieu.xy + position.xy * lieu.w, -z, 1.0);
    }`,fragmentShader:`
    uniform sampler2D map; uniform vec3 clair, sombre; uniform float force; uniform vec2 soleil; varying vec2 vUv, vQ; varying float vA;
    void main() {
      vec4 c = texture2D(map, vUv);
      float j = clamp(0.5 + 0.55 * dot(vQ, soleil) + (c.r - 0.5) * 0.9, 0.0, 1.0);
      gl_FragColor = vec4(mix(sombre, clair, j), c.a * vA * force);
    }`}),Ct=()=>new x({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{teinte:{value:new L(1,1,1,0)},rond:{value:0},centre:{value:new qe}},vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform vec4 teinte; uniform float rond; uniform vec2 centre; varying vec2 vP; void main() { float r = length((vP - centre) * vec2(1.0, 0.5625)); gl_FragColor = vec4(teinte.rgb, clamp(teinte.a * mix(1.0, smoothstep(0.12, 1.05, r), rond), 0.0, 1.0)); }"});function zt(t=256){const a=new Float32Array(4096).map(()=>Math.random()),o=new Uint8Array(t*t*4),i=(n,l)=>{const c=Math.floor(n),u=Math.floor(l),m=n-c,v=l-u,f=m*m*(3-2*m),d=v*v*(3-2*v),h=(g,y)=>a[(u+y&63)*64+(c+g&63)];return(h(0,0)*(1-f)+h(1,0)*f)*(1-d)+(h(0,1)*(1-f)+h(1,1)*f)*d},r=(n,l,c)=>{let u=0,m=.5;for(let v=0;v<c;v++)u+=m*i(n,l),n=n*2.03+7,l=l*2.03+3,m*=.5;return u};for(let n=0;n<t;n++)for(let l=0;l<t;l++){const c=l/t*2-1,u=n/t*2-1,m=r(l/34,n/34,5),v=Math.hypot(c,u)+(r(l/50+20,n/50,3)-.44)*.7,f=Math.max(0,1-v),d=Math.min(1,Math.max(0,f*1.5+(m-.5)*1.15))*Math.min(1,Math.max(0,(1-Math.hypot(c,u))*5)),h=(n*t+l)*4;o[h]=o[h+1]=o[h+2]=Math.min(255,255*(.12+m*.85)),o[h+3]=235*d*d*(3-2*d)}const s=new Te(o,t,t);return s.generateMipmaps=!0,s.minFilter=ae,s.magFilter=oe,s.needsUpdate=!0,s}const qt=`
  #define PI 3.14159265
  uniform sampler2D tole; uniform vec3 centre, est, nord, face, soleil, axe, ton, regle; uniform float pixel, force, veille, fondu;
  varying vec3 vD;

  vec4 al(vec2 p) { vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
  vec3 ici(vec3 v) { return vec3(dot(v, face), dot(v, nord), dot(v, est)); }

  // Une couronne de plaques : la case où l'on est, sa place dedans, et ses tirages. Près des pôles, il y en a moins par tour.
  struct Case { vec2 f; vec4 h; float n; };
  Case range(vec2 l, float K) {
    float v = l.y * K / PI, i = floor(v), n = max(3.0, floor(2.0 * K * cos((i + 0.5) * PI / K) + 0.5)), u = l.x * n / (2.0 * PI) + 0.37 * i, j = floor(u);
    Case c; c.f = vec2(u - j, v - i); c.n = n; c.h = al(vec2(mod(j, n) + 7.0, i + K * 1.7));
    return c;
  }
  // Ce qu'une plaque porte. s : la part de l'image qu'elle montre ; vers : la direction du soleil sur le sol ; el : sa hauteur.
  vec3 tole3(Case c, float K, float s, float fp, vec2 vers, float el, inout float ombre) {
    float lod = log2(max(1.0, 1024.0 * s * fp * K / PI));
    vec2 uv = c.h.xy + c.f * s;
    vec4 a = textureLod(tole, uv, lod);
    float pas = clamp(0.020 / max(el, 0.02), 0.03, 0.16);                    // le soleil rase : l'ombre s'allonge
    float b = textureLod(tole, uv + vers * pas * s, lod).a - a.a;
    ombre *= 1.0 - 0.80 * smoothstep(0.04, 0.22, b) * smoothstep(5.5, 2.5, lod);
    return vec3((a.rg - 0.50196) * 2.0, a.b);
  }
  // Les fenêtres : des points alignés par étages, jamais plus petits qu'un pixel, mais alors plus faibles.
  float feux(vec2 l, float K, float fp, float combien, float gros) {
    Case c = range(l, K);
    float px = fp * K / PI, r = max(gros, 0.62 * px);
    vec2 q = c.f - vec2(0.5 + 0.7 * (c.h.y - 0.5), 0.5);
    return step(c.h.x, combien) * (0.35 + 1.3 * c.h.z * c.h.z) * exp(-dot(q, q) / (r * r)) * min(1.0, pow(gros / r, 1.15)) * smoothstep(0.55, 0.22, px);
  }

  void main() {
    vec3 d = normalize(vD), D = ici(d), O = -ici(centre), S = ici(soleil);
    float b = -dot(O, D);
    vec3 Q = O + D * b;
    float r = length(Q), e = max(fwidth(r), 1e-6), tour = 0.0;
    if (abs(r - 1.0) < 0.004) {                                                // le contour n'est pas lisse : tours et superstructures y dépassent
      vec3 q = Q / r; vec2 lq = vec2(atan(q.z, q.x), asin(clamp(q.y, -1.0, 1.0)));
      Case a = range(lq, 90.0), c = range(lq, 420.0);
      tour = 0.0016 * step(0.80, a.h.x) * a.h.y + 0.0009 * step(0.62, c.h.x) * c.h.y;
    }
    float plein = clamp(0.5 - (r - 1.0 - tour) / e, 0.0, 1.0);
    if (b < 0.0 || plein <= 0.0) discard;
    float m = sqrt(max(1.0 - r * r, 0.0)), t = b - m, fin = b + m;
    vec3 p = O + D * t, n = p;
    float fosse = 0.0, coupe = 0.0, jour = 1.0;                                // fosse : 1 le fond de la tranchée, 2 ses murs ; coupe : le cratère

    const float W = 0.0088, PROF = 0.017, CA = 0.9415, SA = 0.337, RHO = 0.470, CC = 1.2815;
    if (abs(p.y) < W) {
      float rf = 1.0 - PROF, q = rf * rf - r * r, tf = q > 0.0 ? b - sqrt(q) : 1e5, tm = abs(D.y) > 1e-5 ? (sign(D.y) * W - O.y) / D.y : 1e5;
      t = min(tf, tm); fosse = tf < tm ? 1.0 : 2.0;
      if (t > fin) discard;                                                    // le regard ressort : on voit les étoiles par l'entaille
      p = O + D * t; n = fosse < 1.5 ? normalize(vec3(p.x, 0.0, p.z)) : vec3(0.0, -sign(D.y), 0.0);
      float k = dot(p, S), ts = -k + sqrt(max(k * k - dot(p, p) + 1.0, 0.0)), y = abs(p.y + S.y * ts);
      jour = smoothstep(W * 1.12, W * 0.92, y);
    } else if (dot(p, axe) > CA) {
      vec3 c = axe * CC, oc = O - c;
      float k = -dot(oc, D), q = RHO * RHO - dot(oc, oc) + k * k;
      t = k + sqrt(max(q, 0.0)); coupe = 1.0;
      if (t > fin) discard;
      p = O + D * t; n = (c - p) / RHO;
      vec3 s = p - S * 2.0 * dot(p - c, S);                                    // par où sort le rai de soleil : par l'ouverture, ou dans la coque
      jour = smoothstep(0.994, 1.006, length(s));
    }

    float dist = max(t, 0.02), rase = max(-dot(n, D), 0.05), fp = dist * pixel / sqrt(rase), mu0 = dot(n, S);
    vec2 l; vec3 E, N; float centreC = 0.0;
    if (coupe > 0.5) {                                                         // dans le cratère, les couronnes tournent autour de son axe
      vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), axe)), v = cross(axe, u), w = p - axe * dot(p, axe);
      centreC = length(w) / SA;
      l = vec2(atan(dot(w, v), dot(w, u)), 1.5707 - centreC * 0.70);
      N = -normalize(w); N = normalize(N - n * dot(N, n)); E = cross(N, n);
    } else {
      l = vec2(atan(p.z, p.x), asin(clamp(p.y, -1.0, 1.0)));
      E = normalize(vec3(-p.z, 0.0, p.x)); N = fosse > 1.5 ? normalize(vec3(p.x, 0.0, p.z)) : cross(n, E) * -1.0;
      N *= sign(dot(N, vec3(0.0, 1.0, 0.0)) + 1e-4);
      if (fosse > 1.5) l.y = (1.0 - length(p.xz)) * 1.0 + 0.3;
    }
    vec2 vers = vec2(dot(S, E), dot(S, N)); vers /= max(length(vers), 1e-3);

    // La coque, de la plaque au boulon.
    float ombre = 1.0, el = max(mu0, 0.0);
    Case g0 = range(l, 11.0), g1 = range(l, 44.0), g2 = range(l, 170.0), g3 = range(l, 640.0);
    vec3 a1 = tole3(g1, 44.0, 0.46, fp, vers, el, ombre), a2 = tole3(g2, 170.0, 0.40, fp, vers, el, ombre), a3 = vec3(0.0, 0.0, 0.57);
    #if NIVEAU > 0
    a3 = tole3(g3, 640.0, 0.36, fp, vers, el, ombre);
    #endif
    vec2 pente = a1.xy * 0.85 + a2.xy * 1.0 + a3.xy * 0.9;
    float teinte = (0.80 + 0.12 * (g0.h.z - 0.5)) * (1.0 + 0.15 * (g1.h.w - 0.5)) * (1.0 - 0.13 * step(0.86, g1.h.z)) * (1.0 + (0.30 * (g2.h.w - 0.5) - 0.30 * step(0.90, g2.h.z)) * smoothstep(0.0022, 0.0006, fp)) * (0.30 + 1.22 * a1.z) * (0.42 + 1.02 * a2.z) * (0.62 + 0.66 * a3.z);
    vec2 j0 = min(g0.f, 1.0 - g0.f) * (PI / 11.0), j1 = min(g1.f, 1.0 - g1.f) * (PI / 44.0);
    float joint = min(j0.x, j0.y), petit = min(j1.x, j1.y);
    teinte *= 1.0 - 0.26 * smoothstep(0.0022 + fp, 0.0008, joint) * min(1.0, 0.0022 / fp) - 0.15 * smoothstep(0.0011 + fp, 0.0004, petit) * min(1.0, 0.0011 / fp);
    if (coupe < 0.5 && fosse < 0.5) {
      // les grandes saignées qui font le tour, et les lèvres claires de la tranchée et du cratère
      float y = abs(l.y), s = min(min(abs(y - 0.131), abs(y - 0.412)), min(abs(y - 0.790), abs(y - 1.130))), z = min(min(abs(y - 0.070), abs(y - 0.205)), min(abs(y - 0.310), abs(y - 0.585)));
      teinte *= (1.0 - 0.48 * smoothstep(0.0026 + fp, 0.0012, s) * min(1.0, 0.003 / fp)) * (1.0 - 0.34 * smoothstep(0.0011 + fp, 0.0005, z) * min(1.0, 0.0013 / fp));
      teinte *= 1.0 - 0.13 * smoothstep(0.028, 0.026, abs(y - 0.235)) - 0.10 * smoothstep(0.045, 0.043, abs(y - 0.68));
      teinte *= 1.0 + 0.34 * smoothstep(0.0052, 0.0042, y - W) + 0.30 * smoothstep(0.016, 0.014, acos(clamp(dot(p, axe), -1.0, 1.0)) - 0.3438);
    }
    if (coupe > 0.5) {
      float an = 0.0;
      for (int i = 1; i < 6; i++) an = max(an, smoothstep(0.012 + fp, 0.004, abs(centreC - 0.17 * float(i) - 0.04)));
      float ray = abs(fract(l.x / PI * 4.0 + 0.5) - 0.5) / 4.0 * PI * centreC * SA;
      teinte *= (1.0 - 0.45 * an) * (1.0 - 0.40 * smoothstep(0.0034 + fp, 0.0016, ray) * step(0.16, centreC)) * mix(0.62, 1.0, smoothstep(0.10, 0.24, centreC));
      teinte *= mix(0.15, 1.0, smoothstep(0.055, 0.070, centreC));
    }

    vec3 nn = normalize(n - (E * pente.x + N * pente.y) * 1.15);
    float mu = max(dot(nn, S), 0.0) * smoothstep(-0.015, 0.05, mu0) * jour * ombre;
    vec3 acier = vec3(0.168, 0.181, 0.200) * teinte;
    vec3 col = acier * (ton * pow(mu, regle.x) * regle.y + vec3(0.50, 0.68, 1.0) * veille * (0.45 + 0.55 * rase));
    if (coupe > 0.5) col += acier * vec3(1.0, 0.95, 0.88) * 0.085 * smoothstep(0.1, 0.9, dot(S, axe)) * (1.0 - jour);      // la paroi éclairée renvoie un peu de jour en face

    // Les fenêtres. Des quartiers habités, d'autres éteints ; dans la tranchée, des étages entiers.
    float nuit = 1.0 - smoothstep(0.006, 0.060, dot(col, vec3(0.34))), quartier = smoothstep(0.30, 0.95, 0.55 * g0.h.y + 0.45 * g1.h.y);
    float f = 1.15 * feux(l, 260.0, fp, 0.04 + 0.30 * quartier, 0.055) + 0.9 * feux(l + 0.013, 690.0, fp, 0.03 + 0.42 * quartier * quartier, 0.085);
    #if NIVEAU > 1
    if (coupe < 0.5) f += 0.75 * feux(l + 0.007, 1700.0, fp, 0.02 + 0.34 * quartier, 0.12);
    #endif
    col += mix(vec3(1.0, 0.80, 0.52), vec3(0.78, 0.90, 1.0), step(0.62, g1.h.z)) * f * nuit * (coupe > 0.5 ? 0.30 : 1.0) * regle.z;
    if (fosse > 0.5) {
      float rang = fosse > 1.5 ? (1.0 - length(p.xz)) / PROF : 0.5 + 0.5 * p.y / W, et = abs(fract(rang * 4.0) - 0.5) * 2.0;
      Case w = range(vec2(l.x, 0.0), 900.0), h = range(vec2(l.x, 0.0), 13.0);
      float lit = step(0.46, al(vec2(floor(l.x * 610.0), floor(rang * 4.0))).x) * smoothstep(0.75, 0.35, et) * min(1.0, 0.0016 / fp + 0.25);
      col += vec3(1.0, 0.88, 0.70) * lit * (fosse > 1.5 ? 0.42 : 0.16) + acier * vec3(0.9, 0.95, 1.0) * 0.05;
      col += vec3(0.62, 0.84, 1.0) * (0.75 + 0.8 * smoothstep(0.2, 0.7, rang)) * smoothstep(0.030, 0.026, abs(h.f.x - 0.5)) * step(0.62, h.h.x) * smoothstep(0.30, 0.24, abs(rang - 0.5)) * (fosse > 1.5 ? 1.0 : 0.35);      // les hangars ouverts
    }
    gl_FragColor = vec4(col * force * plein, plein) * fondu;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Tt=({qualite:t=2,inv:e})=>new x({defines:{NIVEAU:t},transparent:!0,depthTest:!1,depthWrite:!1,blending:te,blendSrc:ee,blendDst:J,uniforms:{tole:{value:null},inv:e,centre:{value:new p(0,0,-6)},pixel:{value:6e-4},force:{value:1},fondu:{value:1},veille:{value:.045},est:{value:new p(1,0,0)},nord:{value:new p(0,1,0)},face:{value:new p(0,0,1)},soleil:{value:new p(.83,.4,.36).normalize()},axe:{value:new p(1,0,0)},ton:{value:new p(1,.955,.89)},regle:{value:new p(.92,2.5,1.7)}},vertexShader:"uniform mat4 inv; varying vec3 vD; void main() { vec4 p = inv * vec4(position.xy, 1.0, 1.0); vD = p.xyz / p.w; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:qt}),E=Math.PI/180,Et=[new p(0,-.25,1),7,-11,33];class Pt{constructor(e){this.mat=Tt(e),this.u=this.mat.uniforms,this.o=new w(I(),this.mat),this.o.frustumCulled=!1,this.o.renderOrder=e.ordre??1,this.o.visible=!1,this.tourne(...Et)}tourne(e,a=0,o=28,i=33){const r=this.u,s=r.face.value.copy(e).normalize(),n=r.nord.value.set(0,1,0);n.addScaledVector(s,-n.dot(s)).normalize().applyAxisAngle(s,a*E),r.est.value.crossVectors(n,s),r.axe.value.set(Math.cos(i*E)*Math.cos(o*E),Math.sin(i*E),Math.cos(i*E)*Math.sin(o*E))}passe(e){this.u.centre.value.copy(e)}}const At=`
  uniform sampler2D carte, nuees; uniform vec3 centre, haut, avant, cote, soleil, air, teinte, rouille; uniform float tour, epais, voile, force; uniform vec4 ombre;
  varying vec3 vD;
  #define TUILE(p, k) (texture2D(nuees, (p) * (k) * 0.15915494).r - 0.5)
  mat2 R(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

  #ifdef GAZ
  // Les bandes d'une géante : la carte, tirée d'est en ouest par des remous de toutes les tailles.
  vec3 peau(vec2 m, vec2 uv) {
    vec2 w = vec2(TUILE(m * vec2(0.5, 1.0) + 0.7, 9.0) + 0.5 * TUILE(m * vec2(0.5, 1.0), 31.0), 0.8 * TUILE(m.yx * vec2(1.0, 0.5), 13.0) + 0.5 * TUILE(m * vec2(0.45, 1.0) + 2.1, 41.0));
    #if NIVEAU > 1
    w += 0.22 * TUILE(m * vec2(0.4, 1.0) + 1.3, 149.0);
    #endif
    vec3 c = texture2D(carte, uv * vec2(1.3, 3.0) + vec2(0.13, 0.02) + w * vec2(0.0070, 0.0050)).rgb;      // la carte, plus serrée : des bandes fines font une grande planète
    float f = 0.45 * TUILE(vec2(m.x * 0.16, m.y) + w * 0.02, 37.0) + 0.38 * TUILE(vec2(m.x * 0.22, m.y) + w * 0.008, 151.0);
    return mix(c, vec3(0.50, 0.215, 0.088), 0.34) * (1.0 + 0.75 * f);
  }
  #else
  // Le ciel d'un monde vivant : les masses d'air de la carte, déchirées par le détail.
  float couvert(vec2 m, float base) {
    vec2 g = m + 0.020 * TUILE(m, 5.0);
    float x = base + 0.25 * TUILE(R(0.6) * g, 11.0) + 0.17 * TUILE(R(2.1) * g, 47.0);
    #if NIVEAU > 0
    x += 0.115 * TUILE(R(4.0) * m, 193.0);
    #endif
    #if NIVEAU > 1
    x += 0.080 * TUILE(R(5.2) * m, 797.0);
    #endif
    return x;
  }
  #endif

  void main() {
    vec3 d = normalize(vD);
    float b = dot(centre, d);
    vec3 q = d * b - centre;                                     // le point du regard le plus proche du centre
    float r = length(q), h = r - 1.0, e = max(fwidth(h), 1e-6);
    float plein = clamp(0.5 - h / e, 0.0, 1.0);
    float s = sqrt(max(1.0 - r * r, 0.0));
    vec3 n = normalize(q - d * s), S = soleil;
    float x = dot(n, haut), y = dot(n, avant), z = clamp(dot(n, cote), -0.9995, 0.9995);
    float lon = atan(y, x) + tour;
    vec2 m = vec2(lon, 0.5 * log((1.0 + z) / (1.0 - z))), uv = vec2(lon * 0.15915494, 0.5 + asin(z) * 0.31830989);
    float mu = dot(n, S), dist = max(b - s, 0.0), cl = sqrt(1.0 - z * z);
    if (b < 0.0 || h > 9.0 * epais) discard;

    // Le jour : blanc au zénith, roux quand le soleil rase.
    vec3 soir = exp(-rouille * (1.0 / (max(mu, 0.0) + 0.09) - 0.9)) * smoothstep(-0.10, 0.10, mu);
    vec3 col = vec3(0.0);
    if (plein > 0.0) {
      #ifdef GAZ
      col = peau(m, uv) * teinte * soir * max(mu, 0.0) * (0.45 + 0.55 * s) * 2.7;
      col *= 1.0 - ombre.w * smoothstep(1.12, 0.90, acos(clamp(dot(n, ombre.xyz), -1.0, 1.0)) / 0.030);
      #else
      vec3 est = normalize(cross(cote, n)), nord = cross(n, est);
      vec2 vers = vec2(dot(S, est), dot(S, nord)) / cl;
      float pas = clamp(dist * 0.010, 0.0016, 0.012);              // les nuages ont du volume : on regarde un peu vers le soleil
      vec2 cote2 = vec2(TUILE(R(0.3) * m, 29.0) + 0.45 * TUILE(R(2.5) * m, 131.0), TUILE(R(1.9) * m, 31.0) + 0.45 * TUILE(R(0.9) * m, 137.0));
      vec4 c0 = vec4(texture2D(carte, uv + cote2 * vec2(0.0034, 0.0068) * cl).rgb, texture2D(carte, uv).a);      // des côtes découpées, si près qu'on soit
      vec2 uo = uv + vers * pas * vec2(0.15915494, 0.31830989 * cl);
      float a = couvert(m, c0.a), o = couvert(m + vers * pas, texture2D(carte, uo).a);
      float nua = smoothstep(0.41, 0.76, a), omb = smoothstep(0.42, 0.78, o);
      vec3 sol = c0.rgb * c0.rgb * (0.7 + 0.3 * c0.rgb);
      float mer = smoothstep(0.0, 0.03, sol.b - sol.r) * smoothstep(0.30, 0.12, sol.g);
      sol *= teinte * (1.0 + (1.0 - mer) * (0.9 * TUILE(R(1.1) * m, 71.0) + 0.7 * TUILE(R(3.0) * m, 311.0)));
      vec3 lum = soir * max(mu, 0.0);
      col = sol * (lum * (1.0 - 0.66 * omb) * 2.1 + vec3(0.02, 0.035, 0.05) * soir);
      col += mer * (1.0 - nua) * (0.10 * pow(max(dot(reflect(-S, n), -d), 0.0), 14.0) + 0.16 * pow(max(dot(reflect(-S, n), -d), 0.0), 90.0)) * vec3(1.0, 0.80, 0.50) * soir;      // l'éclat du soleil sur l'eau, large et doux
      float modele = clamp(0.62 + (a - o) * 2.3 + 0.36 * (a - 0.5), 0.22, 1.10);
      col = mix(col, vec3(0.93, 0.96, 1.0) * (lum * modele * 1.55 + soir * vec3(0.03, 0.045, 0.07)), nua);
      #endif
    }

    // L'air : épais à l'horizon, presque rien à l'aplomb. Le même calcul des deux côtés du bord.
    vec3 bord = normalize(mix(q, n, plein));
    float mb = dot(bord, S);
    vec3 jour = exp(-rouille * 1.25 * (1.0 / (max(mb, 0.0) + 0.10) - 0.8)) * smoothstep(-0.20, 0.16, mb);
    float masse = mix(17.0 * exp(-max(h, 0.0) / epais), 1.0 / (s + 0.058), plein);
    vec3 cache = exp(-voile * air * masse);
    vec3 diffus = jour * (1.0 - cache) * (0.95 + 1.1 * pow(max(dot(d, S), 0.0), 6.0));
    col = col * mix(vec3(1.0), cache, plein) * plein + diffus * mix(vec3(0.62, 0.80, 1.0), vec3(1.0), 0.35) * 0.85;
    float opaque = max(plein, clamp(dot(diffus, vec3(0.34)) * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(col * force, opaque);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Dt=({gaz:t=!1,qualite:e=2,inv:a})=>new x({defines:{NIVEAU:e,...t&&{GAZ:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:te,blendSrc:ee,blendDst:J,uniforms:{carte:{value:null},nuees:{value:null},inv:a,centre:{value:new p(0,0,-10)},haut:{value:new p(0,1,0)},avant:{value:new p(0,0,-1)},cote:{value:new p(1,0,0)},soleil:{value:new p(-.6,.5,.6).normalize()},tour:{value:0},force:{value:1},teinte:{value:new p(1,1,1)},air:{value:new p(.24,.7,1.35)},rouille:{value:new p(.035,.085,.2)},epais:{value:.0085},voile:{value:.062},ombre:{value:new L(0,0,1,0)}},vertexShader:"uniform mat4 inv; varying vec3 vD; void main() { vec4 p = inv * vec4(position.xy, 1.0, 1.0); vD = p.xyz / p.w; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:At}),P=new p,z=new p,Lt=new p(0,0,-1),we=new p(0,1,0);class Ut{constructor(e){this.mat=Dt(e),this.u=this.mat.uniforms,this.o=new w(I(),this.mat),this.o.frustumCulled=!1,this.o.renderOrder=e.ordre??0,this.o.visible=!1}place(e,a,o=Lt){const i=this.u;i.centre.value.copy(e).multiplyScalar(a),z.copy(e).negate(),P.copy(o).addScaledVector(z,-o.dot(z)),P.lengthSq()<1e-4&&P.copy(we).addScaledVector(z,-we.dot(z)),P.normalize(),i.haut.value.copy(z),i.avant.value.copy(P),i.cote.value.crossVectors(P,z)}passe(e){this.u.centre.value.copy(e)}}const Zt=t=>1/Math.sin(t),q=(t=0,e=0,a=0)=>new p(t,e,a),j=16/9,S="/assets/ui/vol",Ae="/assets/models/xwing.glb",_t="/assets/models/tie.glb",Y=t=>()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};async function M(t,{couleur:e=!1,large:a=0,mips:o=!0}={}){const i=await fetch(t);if(!i.ok)throw new Error(`${i.status} ${t}`);const r=await createImageBitmap(await i.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",...a&&{resizeWidth:a,resizeHeight:a/2,resizeQuality:"medium"}}),s=new He(r);return s.flipY=!1,s.colorSpace=e?Ke:Ye,s.generateMipmaps=o,s.minFilter=o?ae:oe,s.anisotropy=o?8:1,s.needsUpdate=!0,s.addEventListener("dispose",()=>{var n;return(n=r.close)==null?void 0:n.call(r)}),s}function Jt({mondes:t=[],poste:e=!0,jungle:a=!1,autres:o=[]}={}){const i=[Ae,`${T}/nebuleuse.webp`,...o,...t.flatMap(r=>[`${T}/${r}.webp`,`${T}/${r}-relief.webp`]),...e?["dehors","bord","alarme"].map(r=>`${S}/poste-${r}.webp`).concat(`${S}/controle.webp`):[],...a?[`${S}/jungle-loin.webp`,`${S}/jungle-pres.webp`]:[]];return Promise.all(i.map(r=>fetch(r,{priority:"low"}).then(s=>s.blob()).catch(()=>{})))}class ea{constructor(e,{qualite:a=2,perdu:o}={}){Object.assign(this,{hote:e,qualite:a,perdu:o}),this.coques=new Set,this.mort=!1,this.t=0,this.jetable=new Set,this.lent=0,this.echelle=[.72,.9,1][a];const i=this.rendu=new Ve({antialias:a>0,alpha:!0,powerPreference:"high-performance"});i.toneMapping=Ne,i.toneMappingExposure=1,i.setClearColor(0,0),i.autoClear=!1,i.shadowMap.enabled=a>0,i.shadowMap.type=Me,i.domElement.style.cssText="display:block;width:100%;height:100%",i.domElement.addEventListener("webglcontextlost",c=>{var u;c.preventDefault(),this.mort||(u=this.perdu)==null||u.call(this)}),e.appendChild(i.domElement),this.lueur=et(),this.ciel=new D,this.camCiel=new re(40,j,.05,4e3),this.mCiel=pt(),this.fond=new w(I(),this.mCiel),this.fond.frustumCulled=!1,this.fond.renderOrder=-10,this.ciel.add(this.fond);const r=[900,1500,2300][a],s=new Float32Array(r*3),n=new Float32Array(r*4),l=Y(20261230);for(let c=0;c<r;c++){const u=l()*2-1,m=l()*6.283185,v=Math.sqrt(1-u*u),f=q(v*Math.cos(m),v*Math.sin(m),u),d=l()**7,h=l(),g=.45+.75*l()**2;s.set([f.x,f.y,f.z],c*3),n.set([(h<.25?1:.78)*g,.88*g,(h<.25?.74:1)*g,2.1+5*d],c*4)}if(this.mEtoiles=dt(),this.etoiles=new ke(new ze().setAttribute("position",new A(s,3)).setAttribute("grain",new A(n,4)),this.mEtoiles),this.etoiles.frustumCulled=!1,this.etoiles.renderOrder=-9,this.ciel.add(this.etoiles),this.mondes={},this.nebuleuse=this.garde(M(`${T}/nebuleuse.webp`,{mips:!1})).then(c=>{c&&(c.wrapS=F,this.mCiel.uniforms.ciel.value=c)}).catch(()=>{}),this.scene=new D,this.camera=new re(40,j,.1,2e3),this.soleil=new le(16773340,3.4),this.renvoi=new le(8828576,.8),this.ambiante=new Qe(9416920,2106924,.35),this.scene.add(this.soleil,this.soleil.target,this.renvoi,this.renvoi.target,this.ambiante),a>0){const c=this.soleil.shadow;this.soleil.castShadow=!0,c.mapSize.set(1024,1024),c.bias=-6e-4,c.normalBias=.02,c.radius=2,Object.assign(c.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:60})}this.nef=new C,this.nef.visible=!1,this.scene.add(this.nef),this.feux=[],this.air=new D,this.ecran=new D,this.camEcran=new We,this.mVoile=Ct(),this.voile=this.plaque(this.mVoile,50),this.voile.visible=!1,this.taille(),this.surTaille=()=>{clearTimeout(this.att),this.att=setTimeout(()=>this.taille(),120)},addEventListener("resize",this.surTaille)}plaque(e,a){const o=new w(this.geoEcran??(this.geoEcran=I()),e);return o.frustumCulled=!1,o.renderOrder=a,this.ecran.add(o),o}taille(){if(this.mort)return;const e=this.hote.getBoundingClientRect(),a=Math.min(devicePixelRatio||1,2),o=Math.max(640,Math.min(1920,Math.round((e.width||1366)*a))*this.echelle);this.rendu.setSize(Math.round(o),Math.round(o/j),!1),this.mEtoiles.uniforms.taille.value=Math.max(.75,o/1500)}garde(e){return e.then(a=>{var o;return this.mort?((o=a.dispose)==null||o.call(a),null):(this.jetable.add(a),a)})}monde(e,{image:a=e,r:o=1,seg:i=[64,96,128][this.qualite],...r}={}){const s={...O(a),...r},n=Xe(s),l=Je(s),c=new C;n.uniforms.relief.value=r.relief??.85,n.uniforms.eau.value=r.eau??0,r.teinte&&n.uniforms.teinte.value.set(...r.teinte);const u=new w(new ce(1,i,Math.round(i*.66)),n),m=new w(new ce(Ze,64,40),l);u.rotation.set(0,s.tour||0,s.penche||0,"ZYX"),m.renderOrder=3,c.add(u,m),c.scale.setScalar(o),this.ciel.add(c);const v=this.mondes[e]={g:c,corps:u,air:m,mat:n,mAir:l,r:o,L:q(-.7,.4,.5).normalize(),q:new $e};return v.pret=Promise.all([this.garde(M(`${T}/${a}.webp`,{couleur:!0,large:this.qualite?0:1024})),this.garde(M(`${T}/${a}-relief.webp`))]).then(([f,d])=>{!f||!d||(f.wrapS=d.wrapS=F,n.uniforms.map.value=f,n.uniforms.pente.value=d)}),v}planete({carte:e,gaz:a=!1,ordre:o=0,teinte:i}={}){const r=new Ut({gaz:a,qualite:this.qualite,inv:this.mCiel.uniforms.inv,ordre:o});return i&&r.u.teinte.value.set(...i),this.ciel.add(r.o),this.nuees??(this.nuees=this.garde(M(`${S}/nuees.webp`))),r.pret=Promise.all([this.garde(M(e,{couleur:a,large:this.qualite?0:1024})),this.nuees]).then(([s,n])=>{!s||!n||(s.wrapS=n.wrapS=n.wrapT=F,a&&(s.wrapT=Be),r.u.carte.value=s,r.u.nuees.value=n)}),r}poussiere({n:e=[170,300,460][this.qualite],cote:a=90}={}){const o=new B,i=new Float32Array(e*4),r=Y(4242);o.setAttribute("position",new A(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);for(let l=0;l<e;l++)i.set([r(),r(),r(),r()],l*4);o.setAttribute("lieu",new _(i,4));const s=xt(),n=new w(o,s);return s.uniforms.cote.value=a,n.frustumCulled=!1,n.visible=!1,n.renderOrder=5,this.air.add(n),{o:n,u:s.uniforms}}noire({ordre:e=1}={}){const a=this.astre0=new Pt({qualite:this.qualite,inv:this.mCiel.uniforms.inv,ordre:e});return this.ciel.add(a.o),a.pret=this.garde(M(`${S}/blindage.webp`)).then(o=>{o&&(o.wrapS=o.wrapT=F,a.u.tole.value=o)}),a}async patrouille(e=3){this.ties=new C,this.ties.visible=!1,this.scene.add(this.ties);const a=await ue(_t);if(this.mort)return;const o=new ve().setFromObject(a),i=o.getSize(q()),r=o.getCenter(q()),s=new C,n=new Map,l=a.clone();l.position.sub(r),s.add(l),s.scale.setScalar(9.2/Math.max(i.x,i.y,i.z)),s.traverse(c=>{var u;if(c.isMesh){if(!n.has(c.material)){const m=c.material.clone();m.metalness=.15,m.roughness=.6,(u=m.emissive)==null||u.set(790808),n.set(c.material,m)}c.material=n.get(c.material),c.frustumCulled=!1}}),this.gris=[...n.values()];for(let c=0;c<e;c++){const u=new C,m=s.clone();this.coques.add(m),u.add(m);for(const v of[-.42,.42]){const f=new V(N(this.lueur,16730682,{depthTest:!0}));f.position.set(v,-.1,1.9),f.scale.setScalar(1.5),f.renderOrder=8,u.add(f)}this.ties.add(u)}}astre(e=16773334,a=1){const o=new C,i=(r,s,n=s,l=1)=>{const c=new V(N(this.lueur,r,{opacity:l,depthTest:!0}));return c.scale.set(s*a,n*a,1),c.renderOrder=4,o.add(c),c};return o.pieces=[i(16777215,1),i(e,3.4,3.4,.75),i(e,9,9,.28),i(e,20,.35,.32)],this.ciel.add(o),o}async chasseur(){const e=(await ue(Ae)).clone();if(this.mort)return;const a=new ve().setFromObject(e),o=a.getSize(q()),i=a.getCenter(q()),r=12.4/Math.max(o.x,o.y,o.z),s=new C;e.position.sub(i),s.add(e),s.scale.setScalar(r),s.rotation.y=Math.PI,e.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!0,n.material.map&&(n.material.map.anisotropy=8))}),this.coque=s,this.coques.add(s),this.nef.add(s)}feuxDeTuyere(e,a=1,o=.36){const i=new Ge(.16,1,1,18,1,!0).rotateX(Math.PI/2).translate(0,0,.5);this.mFlamme=ht();for(const[r,s,n]of e){const l=new w(i,this.mFlamme),c=new V(N(this.lueur,16742997)),u=new V(N(this.lueur,16770774));l.position.set(r,s,n),l.scale.set(o,o,3.2*a),c.position.set(r,s,n+.12*a),u.position.copy(c.position);for(const m of[l,c,u])m.renderOrder=8,m.frustumCulled=!1,this.nef.add(m);this.feux.push({cone:l,halo:c,coeur:u,axe:a,r:o,k:1})}this.pousse(1)}pousse(e,a=-1,o=0){this.feux.forEach((i,r)=>{const s=(r===a?o:1)*e,n=.94+.06*Math.sin(this.t*47+r*2.1);i.cone.scale.z=Math.max(.001,3.4*s*n)*i.axe,i.halo.scale.setScalar(Math.max(.001,i.r*7.5*Math.sqrt(s)*n)),i.halo.material.opacity=Math.min(1,.62*s),i.coeur.scale.setScalar(Math.max(.001,i.r*3*Math.sqrt(s))),i.coeur.material.opacity=Math.min(1,.95*s)})}poste(){this.mPoste=bt(),this.plaquePoste=this.plaque(this.mPoste,30),this.plaquePoste.visible=!1;const e=this.mPoste.uniforms;return Promise.all([["dehors","dehors"],["lueurs","bord"],["alarme","alarme"]].map(([a,o])=>this.garde(M(`${S}/poste-${o}.webp`,{mips:!1})).then(i=>{e[a].value=i})))}hyperespace(){const e=[260,420,620][this.qualite],a=new B,o=new Float32Array(e*4),i=new Float32Array(e*3),r=Y(77);a.setAttribute("position",new A(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]);for(let l=0;l<e;l++){const c=r(),u=.5+.7*r();o.set([r()*6.283,2.6+62*r()**.8,r(),r()**3],l*4),i.set([(c<.2?1:.8)*u,.9*u,(c<.2?.78:1)*u],l*3)}a.setAttribute("lieu",new _(o,4)),a.setAttribute("ton",new _(i,3));const s=new w(a,gt()),n=new w(I(),wt(this.mCiel.uniforms.inv));s.renderOrder=-7,n.renderOrder=-8;for(const l of[s,n])l.frustumCulled=!1,l.visible=!1,this.ciel.add(l);return this.jetable.add(n.material.uniforms.bruit.value=yt()),{traits:s,u:s.material.uniforms,tunnel:n,w:n.material.uniforms}}calque(e,a){const o=Mt(),i=this.plaque(o,a);return i.visible=!1,{o:i,u:o.uniforms,pret:this.garde(M(e[0]==="/"?e:`${S}/${e}.webp`)).then(r=>{o.uniforms.map.value=r})}}nuages({n:e=[16,24,34][this.qualite],large:a=34,haut:o=20,taille:i=[15,30],loin:r=90,dans:s=this.air}={}){const n=St(),l=new B,c=new Float32Array(e*4),u=new Float32Array(e*2);l.setAttribute("position",new A(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),l.setIndex([0,1,2,0,2,3]);for(let v=0;v<e;v++){const f=Math.random()*6.283,d=Math.sqrt(Math.random());c.set([Math.cos(f)*d*a,Math.sin(f)*d*o,v/e,i[0]+(i[1]-i[0])*Math.random()],v*4),u.set([Math.random()*6.283,.9+.2*Math.random()],v*2)}l.setAttribute("lieu",new _(c,4)),l.setAttribute("brin",new _(u,2)),n.uniforms.map.value=this.bouffee??(this.bouffee=zt()),n.uniforms.loin.value=r;const m=new w(l,n);return m.frustumCulled=!1,m.visible=!1,s.add(m),{o:m,u:n.uniforms}}vers(e,a,o,i=this.camCiel,r=q()){const s=Math.tan(i.fov*Math.PI/360)*o;return r.set((e/960-1)*s*j,(1-a/540)*s,-o).applyQuaternion(i.quaternion).add(i.position)}rayon(e,a,o=this.camCiel){return a*Math.sin(Math.atan(e*Math.tan(o.fov*Math.PI/360)))}async prepare(){const e=[],a=[[this.ciel,this.camCiel],[this.scene,this.camera],[this.air,this.camera],[this.ecran,this.camEcran]];this.fondEcran&&a.push([this.fondEcran,this.camEcran]);for(const[o]of a)o.traverse(i=>{i.visible||(e.push(i),i.visible=!0)});for(const[o,i]of a){if(this.mort)return;await lt(this.rendu,o,i,{versEcran:!0})}for(const o of this.jetable){if(this.mort)return;o.isTexture&&o.image&&(this.rendu.initTexture(o),await new Promise(i=>setTimeout(i,0)))}this.rendu.setScissorTest(!0),this.rendu.setScissor(0,0,1,1);for(const[o,i]of a){if(this.mort)return;await Pe(this.rendu,o,i,null)}if(!this.mort){this.rendu.setScissorTest(!1),this.rendu.clear();for(const o of e)o.visible=!1}}montre(e){this.fait=e,this.avant=performance.now();const a=()=>{if(this.mort)return;this.raf=requestAnimationFrame(a);const o=performance.now();if(document.hidden||this.repos){this.avant=o;return}const i=Math.min(.1,(o-this.avant)/1e3);this.avant=o,this.t+=i,this.lent=i>.024?this.lent+1:Math.max(0,this.lent-.5),this.lent>40&&this.echelle>.5&&(this.echelle*=.82,this.lent=0,this.taille()),this.fait(this.t,i),this.mort||this.image()};a()}image(){var i,r,s;const{rendu:e,camCiel:a,camera:o}=this;a.aspect=o.aspect=j,a.updateProjectionMatrix(),a.updateMatrixWorld(),o.updateProjectionMatrix(),o.updateMatrixWorld(),this.mCiel.uniforms.oeil.value.copy(a.position),this.mCiel.uniforms.inv.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse);for(const n of Object.values(this.mondes)){if(!n.g.visible)continue;n.g.updateMatrixWorld();const l=n.mat.uniforms;n.q.copy(n.g.quaternion).multiply(n.corps.quaternion).invert(),l.oeil.value.copy(a.position).sub(n.g.position).divideScalar(n.g.scale.x).applyQuaternion(n.q),l.soleil.value.copy(n.L).applyQuaternion(n.q),n.mAir.uniforms.centre.value.copy(n.g.position),n.mAir.uniforms.r.value=n.g.scale.x,n.mAir.uniforms.soleil.value.copy(n.L)}this.astre0&&(this.astre0.u.pixel.value=2*Math.tan(a.fov*Math.PI/360)/e.domElement.height),this.mFlamme&&(this.mFlamme.uniforms.t.value=this.t),this.soleil.castShadow&&this.soleil.target.position.copy(this.nef.position),e.clear(),this.ciel.visible&&(e.render(this.ciel,a),e.clearDepth()),(i=this.fondEcran)!=null&&i.visible&&e.render(this.fondEcran,this.camEcran),this.scene.visible&&(this.nef.visible||(r=this.ties)!=null&&r.visible||(s=this.acteurs)!=null&&s.visible)&&e.render(this.scene,o),this.air.visible&&e.render(this.air,o),e.render(this.ecran,this.camEcran)}jour(e,a=3.4,o=16773340){this.soleil.position.copy(this.nef.position).addScaledVector(e,25),this.soleil.intensity=a,this.soleil.color.set(o),this.soleil.target.updateMatrixWorld()}part(){var a,o;if(this.mort)return;this.mort=!0,cancelAnimationFrame(this.raf),clearTimeout(this.att),removeEventListener("resize",this.surTaille);for(const i of this.jetable)i.dispose();(a=this.bouffee)==null||a.dispose(),this.lueur.dispose(),(o=this.gris)==null||o.forEach(i=>i.dispose());const e=new Set;for(const i of[this.ciel,this.scene,this.air,this.ecran,this.fondEcran].filter(Boolean))i.traverse(r=>{if(!this.partage(r))for(const s of[r.geometry,...[r.material??[]].flat()])s&&!e.has(s)&&(e.add(s),s.dispose())});this.rendu.dispose(),this.rendu.forceContextLoss(),this.rendu.domElement.remove()}partage(e){for(let a=e;a;a=a.parent)if(this.coques.has(a))return!0;return!1}}export{It as A,Qt as B,Ze as C,Xe as D,Je as E,Vt as F,kt as G,Rt as H,Nt as I,tt as J,Ee as M,Pt as N,k as P,it as Q,_t as T,ea as V,lt as a,Xt as b,Pe as c,Gt as d,ge as e,Yt as f,rt as g,O as h,Kt as i,st as j,de as k,T as l,N as m,Wt as n,Bt as o,Jt as p,Ht as q,$t as r,W as s,Zt as t,at as u,nt as v,G as w,et as x,Ft as y,Ot as z};
