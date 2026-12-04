import{_ as e,b as t,c as n,f as r,l as i,p as a,y as o}from"./index-DRtn3bsb.js";import{a as s,c,d as l,f as u,g as d,h as f,l as p,n as m,o as h,p as g,r as _,t as v,u as y}from"./three.module-1iBRO-E_.js";var b=t(o(),1),x={cellSize:.72,mobileCellSize:.82,mobileBreakpoint:768,dragZoom:1.18,lerp:.075,wheelSpeed:.0011,inertia:7,fov:34,mobileFov:34,lineAlpha:.35,lineWidth:1,fadeInner:.78,fadeOuter:1.5,fadeTop:[.35,.95],fadeBottom:[-.5,-1.05],spinMargin:.08,shellEdge:[1.1,1.6],cardRes:768,imageWidth:.62,titleSize:.075,smallSize:.031,desktopTitlePx:17,desktopSmallPx:10,padding:.055},S=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,C=`
  uniform vec2 uOffset;
  uniform vec2 uResolution;
  uniform float uZoom;
  uniform float uCellSize;
  uniform float uCount;
  uniform vec2 uAtlasGrid;      // Spalten, Zeilen
  uniform sampler2D uAtlas;
  uniform vec3 uBg;
  uniform vec3 uLine;
  uniform float uLineAlpha;
  uniform float uLinePx;        // Linienbreite in Kachel-UV
  uniform vec4 uImageRect;      // x0, y0, x1, y1 (Kachel-UV, y nach unten)
  uniform vec2 uHoverCell;
  uniform float uHover;         // 0–1: wie farbig die gehoverte Kachel ist
  uniform float uOpacity;
  uniform float uFadeInner;
  uniform float uFadeOuter;
  uniform vec2 uFadeTop;
  uniform vec2 uFadeBottom;
  uniform float uSpin;          // -1 links draußen · 0 im Bild · 1 rechts draußen
  uniform float uSpinAngle;
  uniform float uTube;          // Radius der Röhre (Bildschirmhöhe = 2)
  uniform vec2 uShellEdge;
  uniform float uColorAll;      // 1 = alle Bilder farbig
  varying vec2 vUv;

  void main() {
    vec2 screenUV = (vUv - 0.5) * 2.0;
    float aspect = uResolution.x / uResolution.y;

    // Röhre: jeder Bildpunkt ist ein Blickstrahl aus der Mitte. Er trifft die Innenwand unter dem Winkel yaw
    // (minus der aktuellen Drehung) und in der Höhe h. Abgewickelt ergibt das die Stelle im Raum.
    float x = screenUV.x * aspect;
    float yaw = atan(x, uTube) - uSpin * uSpinAngle;
    float h = screenUV.y * uTube / sqrt(x * x + uTube * uTube);
    vec2 local = vec2(yaw * uTube, h);   // in Bildschirmhöhen, x schon mit Seitenverhältnis
    float hit = step(abs(yaw), 3.0);

    vec2 world = local * uZoom + uOffset;

    vec2 cellPos = world / uCellSize;
    vec2 cellId = floor(cellPos);
    vec2 cellUV = fract(cellPos);
    // Kachel-UV mit y nach unten (wie im Canvas gezeichnet)
    vec2 cardUV = vec2(cellUV.x, 1.0 - cellUV.y);

    float index = mod(cellId.x + cellId.y * 3.0, uCount);
    vec2 slot = vec2(mod(index, uAtlasGrid.x), floor(index / uAtlasGrid.x));
    vec4 card = texture2D(uAtlas, (slot + cardUV) / uAtlasGrid);

    // Bild grau – nur die gehoverte Kachel bekommt ihre Farbe
    bool inImage = cardUV.x >= uImageRect.x && cardUV.x <= uImageRect.z &&
                   cardUV.y >= uImageRect.y && cardUV.y <= uImageRect.w;
    if (inImage) {
      float luma = dot(card.rgb, vec3(0.299, 0.587, 0.114));
      float hovered = step(length(cellId - uHoverCell), 0.1) * uHover;
      card.rgb = mix(vec3(luma), card.rgb, max(hovered, uColorAll));
    }

    vec3 color = mix(uBg, card.rgb, card.a);

    // Rasterlinien
    float gx = smoothstep(0.0, uLinePx, cellUV.x) * smoothstep(0.0, uLinePx, 1.0 - cellUV.x);
    float gy = smoothstep(0.0, uLinePx, cellUV.y) * smoothstep(0.0, uLinePx, 1.0 - cellUV.y);
    color = mix(color, uLine, (1.0 - gx * gy) * uLineAlpha);

    // Rand läuft weich ins Hell aus (am Bildschirm, nicht an der Fläche)
    float fade = 1.0 - smoothstep(uFadeInner, uFadeOuter, length(screenUV));
    fade *= 1.0 - smoothstep(uFadeTop.x, uFadeTop.y, screenUV.y);
    fade *= 1.0 - smoothstep(-uFadeBottom.x, -uFadeBottom.y, -screenUV.y);
    // gedreht: in der Ferne verschwindet der Raum im Hell
    fade *= hit * (1.0 - smoothstep(uShellEdge.x, uShellEdge.y, abs(local.x) / aspect));
    color = mix(uBg, color, fade * uOpacity);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function w(e,t,n,r,i,a){let o=t.videoWidth||t.naturalWidth||t.width,s=t.videoHeight||t.naturalHeight||t.height;if(!o||!s)return;let c=Math.max(i/o,a/s),l=i/c,u=a/c;e.drawImage(t,(o-l)/2,(s-u)/2,l,u,n,r,i,a)}function ee(e,t,n){if(e.measureText(t).width<=n)return t;let r=t;for(;r.length>1&&e.measureText(`${r}…`).width>n;)r=r.slice(0,-1);return`${r.trimEnd()}…`}var te=e=>new Promise(t=>{let n=new Image;n.decoding=`async`,n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e}),T=e=>new Promise(t=>{let n=document.createElement(`video`),r=e=>{clearTimeout(i),t(e)},i=setTimeout(()=>r(null),5e3);n.muted=!0,n.playsInline=!0,n.preload=`auto`,n.onloadeddata=()=>{n.currentTime=Math.min(.5,(n.duration||1)*.1)},n.onseeked=()=>r(n),n.onerror=()=>r(null),n.src=e});function E(e,{cards:t,colors:n,fonts:r,startIndex:i=0,color:a=!1,onSelect:o,config:b={}}){let E={...x,...b},D=t.length,O=new v({canvas:e,antialias:!0,alpha:!1});O.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),O.outputColorSpace=l;let k=new u,ne=new p(-1,1,1,-1,0,1),A=E.imageWidth,j=A*2/3,M=new d((1-A)/2,(1-j)/2,(1+A)/2,(1+j)/2),N=Math.ceil(Math.sqrt(D)),P=Math.ceil(D/N),F={uOffset:{value:new f},uResolution:{value:new f(1,1)},uZoom:{value:1},uCellSize:{value:E.cellSize},uCount:{value:D},uAtlasGrid:{value:new f(N,P)},uAtlas:{value:null},uBg:{value:new _(n.bg)},uLine:{value:new _(n.line)},uLineAlpha:{value:E.lineAlpha},uLinePx:{value:.002},uImageRect:{value:M},uHoverCell:{value:new f(1e6,1e6)},uHover:{value:0},uOpacity:{value:0},uFadeInner:{value:E.fadeInner},uFadeOuter:{value:E.fadeOuter},uFadeTop:{value:new f(...E.fadeTop)},uFadeBottom:{value:new f(...E.fadeBottom)},uSpin:{value:-1},uSpinAngle:{value:1.9},uTube:{value:2},uColorAll:{value:+!!a},uShellEdge:{value:new f(...E.shellEdge)}},re=new y(2,2),ie=new g({vertexShader:S,fragmentShader:C,uniforms:F});k.add(new c(re,ie));let ae=null,oe=null;async function se(e,i){let a=E.cardRes,o=document.createElement(`canvas`);o.width=N*a,o.height=P*a;let c=o.getContext(`2d`);ae??=Promise.all(t.map(e=>e.video?T(e.video):te(e.image)));let u=await ae;if(pe)return;let d=E.padding*a,f=r.smallPx||E.desktopSmallPx,p=r.titlePx||E.desktopTitlePx,g=(e?E.smallSize:f/i)*a,_=(e?E.titleSize:p/i)*a,v=d+_*.78,y=a-d;t.forEach((e,t)=>{let i=t%N*a,o=Math.floor(t/N)*a;c.save(),c.translate(i,o),c.fillStyle=n.line,c.textBaseline=`alphabetic`,c.font=`${r.displayWeight} ${g}px ${r.display}`,c.textAlign=`left`,c.fillText(e.number,d,v);let s=c.measureText(e.number).width,l=a-d*2-s-g*2,f=_;c.font=`italic 400 ${f}px ${r.serif}`;let p=c.measureText(e.title).width;p>l&&(f*=l/p,c.font=`italic 400 ${f}px ${r.serif}`),c.textAlign=`right`,c.fillText(e.title,a-d,v);let m=u[t],h=M.x*a,b=M.y*a,x=(M.z-M.x)*a,S=(M.w-M.y)*a;m&&w(c,m,h,b,x,S),c.font=`${r.displayWeight} ${g}px ${r.display}`,c.textAlign=`right`,c.fillText(e.year,a-d,y);let C=c.measureText(e.year).width;c.textAlign=`left`,c.fillText(ee(c,e.role,a-d*2-C-g*2),d,y),c.restore()});let b=new m(o);Object.assign(b,{flipY:!1,colorSpace:l,minFilter:h,magFilter:s,anisotropy:O.capabilities.getMaxAnisotropy()}),F.uAtlas.value?.dispose(),F.uAtlas.value=b}let I=1,L=1,ce=!1,R=2,z=E.cellSize;function le(){let t=e.getBoundingClientRect();I=Math.max(1,t.width),L=Math.max(1,t.height),O.setSize(I,L,!1),F.uResolution.value.set(I,L);let n=I<E.mobileBreakpoint;ce=n,z=n?E.mobileCellSize:E.cellSize;let r=I/L,i=(n?E.mobileFov:E.fov)*Math.PI/180;return R=r/Math.tan(i),F.uTube.value=R,F.uSpinAngle.value=i+E.shellEdge[1]*r/R+E.spinMargin,F.uCellSize.value=z,F.uFadeTop.value.set(...n?[5,6]:E.fadeTop),F.uFadeBottom.value.set(...n?[-5,-6]:E.fadeBottom),n===oe?null:(oe=n,se(n,z/2*L))}let B={x:0,y:0},V={x:0,y:0};B.x=V.x=(i+.5)*E.cellSize,B.y=V.y=.5*E.cellSize;let H=1,U=1,W={p:0},ue={p:-1},de={p:0},fe={p:1},pe=!1;function me(t,n){let r=e.getBoundingClientRect(),i=(t-r.left)/r.width*2-1,a=-((n-r.top)/r.height*2-1),o=I/L*i,s=Math.atan2(o,R)*R,c=a*R/Math.hypot(o,R);return{x:s*H+B.x,y:c*H+B.y}}let he=(e,t)=>{let n=me(e,t);return{x:Math.floor(n.x/z),y:Math.floor(n.y/z)}},G=!1,K=!1,ge=0,q={x:0,y:0},J={x:0,y:0},Y=null,X=0,Z=()=>W.p>=1&&fe.p>=1&&Math.abs(ue.p)<.001,_e=t=>{!Z()||t.button>0||(G=!0,K=!1,ge=performance.now(),q={x:t.clientX,y:t.clientY},J={x:0,y:0},e.setPointerCapture?.(t.pointerId),e.classList.add(`is-dragging`))},ve=e=>{if(e.pointerType===`mouse`&&(Y=he(e.clientX,e.clientY)),!G)return;let t=e.clientX-q.x,n=e.clientY-q.y;!K&&Math.hypot(e.clientX-q.x,e.clientY-q.y)>3&&(K=!0,U=E.dragZoom);let r=2*H/L;V.x-=t*r,V.y+=n*r,J={x:-t*r,y:n*r},q={x:e.clientX,y:e.clientY}},ye=e=>((e.x+e.y*3)%D+D)%D,Q=t=>{G&&(G=!1,U=1,e.classList.remove(`is-dragging`),K?(V.x+=J.x*E.inertia,V.y+=J.y*E.inertia):performance.now()-ge<400&&o?.(ye(he(t.clientX,t.clientY))))},be=()=>{Y=null},xe=e=>{if(e.preventDefault(),!Z())return;let t=e.deltaMode===1?32:e.deltaMode===2?L:1,n=e.deltaX*t,r=e.deltaY*t;e.shiftKey&&!n&&([n,r]=[r,0]),V.x+=n*E.wheelSpeed,V.y-=r*E.wheelSpeed},Se=0,$=null;function Ce(){B.x+=(V.x-B.x)*E.lerp,B.y+=(V.y-B.y)*E.lerp,H+=(U-H)*E.lerp;let t=H;F.uSpin.value=ue.p,F.uOffset.value.set(B.x+de.p*z,B.y),F.uZoom.value=t,F.uOpacity.value=W.p*fe.p;let n=z/(2*t)*L;F.uLinePx.value=E.lineWidth/Math.max(1,n),Y&&$&&Y.x===$.x&&Y.y===$.y||(X=0),$=Y;let r=Y&&Z()&&!G;X+=(+!!r-X)*.12,Y&&F.uHoverCell.value.set(Y.x,Y.y),F.uHover.value=X,e.style.cursor=Z()?G?`grabbing`:o&&Y?`pointer`:`grab`:``,F.uAtlas.value&&O.render(k,ne),Se=requestAnimationFrame(Ce)}let we=le();return window.addEventListener(`resize`,le),e.addEventListener(`pointerdown`,_e),window.addEventListener(`pointermove`,ve,{passive:!0}),window.addEventListener(`pointerup`,Q),window.addEventListener(`pointercancel`,Q),e.addEventListener(`pointerleave`,be),e.addEventListener(`wheel`,xe,{passive:!1}),Se=requestAnimationFrame(Ce),{intro:W,spin:ue,roll:de,isMobile:()=>ce,fade:fe,ready:we,destroy(){pe=!0,cancelAnimationFrame(Se),window.removeEventListener(`resize`,le),e.removeEventListener(`pointerdown`,_e),window.removeEventListener(`pointermove`,ve),window.removeEventListener(`pointerup`,Q),window.removeEventListener(`pointercancel`,Q),e.removeEventListener(`pointerleave`,be),e.removeEventListener(`wheel`,xe),F.uAtlas.value?.dispose(),re.dispose(),ie.dispose(),O.dispose()}}}var D=e(),O=e=>String(e).padStart(2,`0`),k=2500,ne=9;function A(e){if(!document.fonts?.load)return Promise.resolve();let t=Promise.all(e.map(e=>document.fonts.load(e).catch(()=>{})));return Promise.race([t,new Promise(e=>setTimeout(e,k))])}function j(e,t){return{number:`[${O(t+1)}]`,title:e.title,year:(e.launch??``).split(`
`)[0],role:(e.role??``).split(`
`).filter(Boolean).join(`, `)}}function M(e,t){let n=j(e,t);return[{image:e.thumb??e.image},...(e.media??[]).map(e=>e.type===`video`?{video:e.src}:{image:e.src})].slice(0,ne).map(e=>({...n,...e}))}function N(e,t=0){let n=e.isMobile()?r.mobileEnter:r.enter;return a.killTweensOf([e.intro,e.spin,e.roll]),a.set(e.spin,{p:-1}),a.set(e.roll,{p:r.enterRoll}),a.set(e.intro,{p:0}),a.timeline({delay:t}).to(e.spin,{p:0,duration:n,ease:`power2.out`},0).to(e.roll,{p:0,duration:n+r.settle,ease:`power2.out`},0).to(e.intro,{p:1,duration:n*.3,ease:`power1.out`},0)}function P(e){return a.killTweensOf([e.intro,e.spin,e.roll]),a.timeline().to(e.roll,{p:-r.leaveRoll,duration:r.roll+r.leave,ease:`power2.in`},0).to(e.spin,{p:1,duration:r.leave,ease:`power3.in`},r.roll).to(e.intro,{p:0,duration:r.leave*.4,ease:`power1.in`},r.roll+r.leave*.6)}function F({projects:e,startIndex:t=0,initialFocus:o=null,leaving:s=!1,hidden:c=!1,onLeft:l,onFailed:u}){let d=(0,b.useRef)(null),f=(0,b.useRef)(null),p=(0,b.useRef)(null),m=(0,b.useRef)(null),h=(0,b.useRef)(null),g=(0,b.useRef)(null),_=(0,b.useRef)(!1),v=(0,b.useRef)(o!==null),y=(0,b.useRef)([]),[x,S]=(0,b.useState)(null),[C,w]=(0,b.useState)(!1),ee=(0,b.useEffectEvent)(()=>l?.()),te=(0,b.useEffectEvent)(()=>u?.()),T=e=>(y.current.push(e),e);function k(e,t,n={}){let{fonts:r,colors:i}=g.current;try{return E(e,{cards:t,fonts:r,colors:i,...n})}catch{return te(),null}}let ne=(0,b.useEffectEvent)(e=>{_.current||s||(_.current=!0,S(e))}),F=(0,b.useEffectEvent)(()=>{let e=m.current,t=h.current;if(_.current||!e||!t||s)return;_.current=!0,w(!0),T(P(t));let n=r.roll+r.leave-r.overlap;T(N(e,n)),T(a.delayedCall(r.roll+r.leave,()=>{t.destroy(),h.current=null,S(null),w(!1)})),T(a.delayedCall(n+r.enter,()=>_.current=!1))});return(0,b.useEffect)(()=>{let s=d.current,c=n(s,`--fs-micro`,10);g.current={fonts:{display:i(s,`--font-display`,`sans-serif`),displayWeight:i(s,`--fw-regular`,`500`),serif:i(s,`--font-serif`,`serif`),smallPx:c,titlePx:c*r.titleScale},colors:{bg:i(s,`--color-bg`,`#ededed`),line:i(s,`--color-primary`,`#07524b`)}};let{fonts:l}=g.current,u=e.map((e,t)=>({...j(e,t),image:e.thumb??e.image})),p=!1,b=null;A([`italic 400 64px ${l.serif}`,`${l.displayWeight} 24px ${l.display}`]).then(()=>{p||(b=k(f.current,u,{startIndex:t,onSelect:ne}),b&&(m.current=b,v.current?(_.current=!0,S(o)):b.ready.then(()=>{p||T(N(b,r.enterDelay))})))});let x=y.current;return()=>{p=!0,x.forEach(e=>e.kill()),x.length=0;for(let e of[b,h.current])e&&(a.killTweensOf([e.intro,e.spin,e.roll,e.fade]),e.destroy());m.current=null,h.current=null}},[e]),(0,b.useEffect)(()=>{if(x===null||h.current)return;let t=m.current,n=k(p.current,M(e[x],x),{color:!0,onSelect:F});if(!t||!n){_.current=!1;return}h.current=n;let i=v.current;v.current=!1;let o=performance.now(),s=r.enterDelay;i||(w(!0),T(P(t)),s=r.roll+r.leave-r.overlap),n.ready.then(()=>{if(h.current!==n)return;let e=(performance.now()-o)/1e3;T(N(n,Math.max(0,s-e))),T(a.delayedCall(Math.max(0,s-e)+r.enter,()=>{_.current=!1,w(!1)}))})},[x]),(0,b.useEffect)(()=>{if(x===null)return;let e=e=>e.key===`Escape`&&F();return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[x]),(0,b.useEffect)(()=>{if(!s)return;let e=h.current??m.current;if(!e){ee();return}y.current.forEach(e=>e.kill());let t=e===m.current?h.current:m.current;t&&a.set(t.intro,{p:0});let n=P(e).call(ee,null,`+=${r.afterLeave}`);return()=>n.kill()},[s]),(0,b.useEffect)(()=>{let e=m.current;if(!e)return;let t=a.to(e.fade,{p:+!c,duration:r.detailFade,ease:`power2.inOut`});return()=>t.kill()},[c]),(0,D.jsxs)(`section`,{ref:d,className:`project-room`,"aria-label":`Projekte – Room`,children:[(0,D.jsx)(`canvas`,{ref:f,className:`project-room__canvas`}),x!==null&&(0,D.jsx)(`canvas`,{ref:p,className:`project-room__canvas project-room__canvas--focus${C?` is-blending`:``}`},x),(0,D.jsx)(`ul`,{className:`sr-only`,children:e.map((e,t)=>(0,D.jsx)(`li`,{children:`[${O(t+1)}] ${e.title}`},e.id??t))})]})}export{F as default};