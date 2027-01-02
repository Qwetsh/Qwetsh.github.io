import{V as F,C as w,g as V,A as $,N as A,a as B,f as O,m as j,L as K}from"./space3d-DEu2T3m1.js";const L='"Barlow Condensed", Oxanium, sans-serif';let k=null;const W=()=>k??(k=Promise.all(['700 64px "Barlow Condensed"','400 64px "Saira Stencil One"'].map(r=>document.fonts.load(r))).catch(()=>{})),D=["grave","brule","peint","craie","holo"];function T(r,l,{police:s,graisse:x,marge:C,espace:G}){const a=r.getContext("2d"),c=r.width,g=r.height,p=l.length;a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,c,g),a.globalCompositeOperation="lighter",a.textAlign="center",a.textBaseline="alphabetic",a.lineJoin="round","letterSpacing"in a&&(a.letterSpacing=`${G}px`);let i=g*.8/p;a.font=`${x} ${i}px ${s}`;const h=Math.max(1,...l.map(m=>a.measureText(m).width)),d=c*(1-2*C);h>d&&(a.font=`${x} ${i*=d/h}px ${s}`),l.forEach((m,P)=>{const n=g/2+(P-(p-1)/2)*i*1.08+i*.3;for(const[E,M]of[[.24,.14],[.16,.22],[.08,.5]])a.strokeStyle=`rgba(0,255,0,${M})`,a.lineWidth=i*E,a.strokeText(m,c/2,n);a.fillStyle="#f00",a.fillText(m,c/2,n)})}const _=`
  uniform sampler2D uA, uB; uniform float uK, uVu, uJuste, uFaux, uVise, uT, uUsure, uGraine; uniform vec3 uNu, uJour, uChaud, uFroid; uniform vec2 uPas; varying vec2 vU;
  float h( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) + uGraine ) * 43758.5453 ); }
  float n( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + vec2( 1, 1 ) ), f.x ), f.y ); }
  vec2 lit( vec2 d ) { return mix( texture2D( uA, vU + d ).rg, texture2D( uB, vU + d ).rg, uK ); }
  void main() {
    vec2 m = lit( vec2( 0.0 ) ), p = vU / uPas * 0.011;                                   // p : même grain quelle que soit la taille du plan
    float grain = n( p * 34.0 ) * 0.6 + n( p * 90.0 ) * 0.4, tache = n( p * 9.0 ), a = m.r; vec3 c = uNu * uJour;
    #if GENRE == 0 || GENRE == 1
      float o = clamp( ( 1.0 - lit( uPas * vec2( -0.4, 1.0 ) ).r ) * 0.52 + ( 1.0 - lit( uPas * vec2( -0.8, 2.0 ) ).r ) * 0.30 + ( 1.0 - lit( uPas * vec2( -1.1, 3.1 ) ).r ) * 0.18, 0.0, 1.0 ) * m.r;
      float levre = ( 1.0 - m.r ) * lit( uPas * vec2( 0.2, -0.9 ) * -1.0 ).r;
      c *= ( 0.80 + 0.40 * grain ) * ( 1.0 - uUsure * 0.55 * smoothstep( 0.55, 0.80, tache ) );
      #if GENRE == 0
        c *= 1.0 - 0.90 * o; c = mix( c, uJour * 0.92, levre ); a = max( a, levre * 0.85 );
      #else
        c *= 0.55 + 0.45 * grain; c *= 1.0 - 0.55 * o; float roussi = ( 1.0 - m.r ) * m.g * ( 0.5 + 0.8 * grain );
        c = mix( vec3( 0.045, 0.022, 0.010 ), c, m.r ); a = max( a, roussi * 0.62 ); c = mix( c, uJour * 0.55, levre * 0.55 ); a = max( a, levre * 0.4 );
      #endif
    #elif GENRE == 2
      a *= 1.0 - uUsure * smoothstep( 0.60, 0.74, grain * 0.55 + tache * 0.55 ); c *= 0.82 + 0.30 * grain;
    #elif GENRE == 3
      a *= smoothstep( 0.20, 0.62, grain + 0.25 * tache ) * 0.92; a = max( a, m.g * 0.10 * tache ); c *= 0.85 + 0.25 * grain;
    #else
      float ligne = 0.80 + 0.20 * sin( vU.y / uPas.y * 1.9 + uT * 5.0 ), frange = lit( uPas * vec2( 0.55, 0.0 ) ).r;
      float saute = 0.94 + 0.06 * sin( uT * 37.0 ) * step( 0.93, h( vec2( floor( uT * 9.0 ), 3.0 ) ) );
      c = uNu * ( 0.85 + 0.35 * m.r ) * ligne + vec3( 0.10, 0.0, 0.14 ) * frange * ( 1.0 - m.r ); a = clamp( m.r * 0.95 + m.g * 0.26 + frange * 0.18, 0.0, 1.0 ) * ligne * saute;
    #endif
    float creux = 1.0;
    #if GENRE == 0 || GENRE == 1
      creux = 1.0 - 0.72 * o;
    #endif
    c = mix( c, uChaud * creux * ( 0.80 + 0.35 * grain ), uJuste * m.r ); c = mix( c, uFroid * creux * ( 0.80 + 0.35 * grain ), uFaux * m.r );
    c = mix( c, uChaud * 0.55, uJuste * ( 1.0 - m.r ) * m.g * 0.8 ); a = max( a, uJuste * m.g * 0.42 );
    c += uJour * m.r * uVise * 0.22; a = max( a, uVise * m.g * 0.16 );
    gl_FragColor = vec4( c, a * uVu );
    #include <colorspace_fragment>
  }`;let q=0;function I({genre:r="grave",larg:l=1,haut:s=.25,nu:x="#9fb6cc",jour:C="#dfe9f5",chaud:G="#ffb04a",froid:a="#e0412a",usure:c=.6,police:g=L,graisse:p=700,marge:i=.05,espace:h=0,def:d=512,geometrie:m,ordre:P=3}={}){const n=2**Math.round(Math.log2(Math.min(1024,Math.max(64,d*s)))),E=Math.min(2048,Math.round(n*l/s)),M=()=>{const e=document.createElement("canvas");e.width=E,e.height=n;const t=new j(e);return t.anisotropy=8,t.minFilter=K,t.generateMipmaps=!1,t},o=[M(),M()],U=e=>(Array.isArray(e)?e:[e]).map(String),R={police:g,graisse:p,marge:i,espace:h};for(const e of o)T(e.image,[""],R);const u={uA:{value:o[0]},uB:{value:o[1]},uK:{value:0},uVu:{value:1},uJuste:{value:0},uFaux:{value:0},uVise:{value:0},uT:{value:0},uUsure:{value:c},uGraine:{value:q+=1.7},uNu:{value:new w(x)},uJour:{value:new w(C)},uChaud:{value:new w(G)},uFroid:{value:new w(a)},uPas:{value:new F(6/E,6/n).multiplyScalar(Math.max(.5,n/256))}},J=new V({transparent:!0,depthWrite:!1,blending:r==="holo"?$:A,defines:{GENRE:Math.max(0,D.indexOf(r))},uniforms:u,vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:_}),S=new B(m??new O(l,s),J);S.renderOrder=P;let y="",f=0;const b=(e,t,v)=>e+(t-e)*v;return{mesh:S,matiere:J,u,but:{vu:1,juste:0,faux:0,vise:0},get mot(){return y},ecrit(e,t=!1){const v=U(e).join(`
`);if(v===y)return;const N=y==="";y=v,f=1-f,T(o[f].image,U(e),R),o[f].needsUpdate=!0,(t||N)&&(u.uK.value=f)},couleurs({nu:e,jour:t}){e&&u.uNu.value.set(e),t&&u.uJour.value.set(t)},maj(e){u.uT.value=(u.uT.value+e)%600,u.uK.value+=Math.max(-e*4,Math.min(e*4,f-u.uK.value));for(const[t,v]of[["vu",8],["juste",9],["faux",13],["vise",14]]){const N=u[`u${t[0].toUpperCase()}${t.slice(1)}`];N.value=b(N.value,this.but[t],1-Math.exp(-v*e))}},textures:()=>o,libere(){S.geometry.dispose(),J.dispose();for(const e of o)e.dispose()}}}export{W as a,I as c};
