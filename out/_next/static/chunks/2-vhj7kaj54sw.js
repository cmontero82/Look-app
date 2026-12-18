(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,122,a=>{"use strict";var b=a.i(43476),c=a.i(75056),d=a.i(98903),e=a.i(38408),f=a.i(71645),g=a.i(90072),h=a.i(31690);let i=`
  varying vec2 vUv;
  uniform float uSquash;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.x *= uSquash;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,j=`
  varying vec2 vUv;
  uniform sampler2D uA;
  uniform sampler2D uB;
  uniform float uMix;
  uniform vec3 uTinte;
  uniform float uExpo;
  uniform float uContraste;
  uniform vec2 uDir;
  void main() {
    vec4 a = texture2D(uA, vUv);
    vec4 b = texture2D(uB, vUv);
    vec4 c = mix(a, b, uMix);
    if (c.a < 0.01) discard;
    vec3 col = c.rgb;
    // relleno direccional suave (luz principal) + oclusi\xf3n hacia los bordes inferiores
    float rel = 0.92 + 0.12 * dot(normalize(vec2(vUv.x - 0.5, vUv.y - 0.5)), uDir);
    col *= uTinte * uExpo * rel;
    col = (col - 0.5) * uContraste + 0.5;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    #include <colorspace_fragment>
  }
`;function k({vistas:a,aspecto:c,azimut:e,iluminacion:l,autoGiro:m,onAzimut:n}){let o=(0,f.useMemo)(()=>a.slice().sort((a,b)=>a.azimut-b.azimut).map(a=>{let b=a.imagen instanceof HTMLCanvasElement?new g.Nk(a.imagen):new g.Sk(a.imagen);return b.colorSpace=g.nj,b.anisotropy=4,b.needsUpdate=!0,{az:a.azimut,t:b}}),[a]);(0,f.useEffect)(()=>()=>o.forEach(a=>a.t.dispose()),[o]);let p=(0,f.useMemo)(()=>({uA:{value:null},uB:{value:null},uMix:{value:0},uSquash:{value:1},uTinte:{value:new g.cE(1,1,1)},uExpo:{value:1},uContraste:{value:1},uDir:{value:new g.wq(0,1)}}),[]),q=(0,f.useRef)(null),r=(0,f.useRef)(e);return r.current=e,(0,d.f)((a,b)=>{m&&n(r.current+24*b);let c=o.length,d=q.current?.uniforms;if(0===c||!d)return;let e=(r.current%360+360)%360,f=c-1;for(let a=0;a<c;a++)o[a].az<=e&&(f=a);let g=o[f],i=o[(f+1)%c],j=(i.az-g.az+360)%360||360,k=(e-g.az+360)%360/j;d.uA.value=g.t,d.uB.value=i.t,d.uMix.value=k*k*(3-2*k),d.uSquash.value=1-.08*Math.sin(Math.PI*k);let p=h.f[l];d.uTinte.value.set(...p.tinte),d.uExpo.value=p.exposicion,d.uContraste.value=p.contraste,d.uDir.value.set(...p.direccion)}),(0,b.jsxs)("mesh",{children:[(0,b.jsx)("planeGeometry",{args:[2*c,2]}),(0,b.jsx)("shaderMaterial",{ref:q,vertexShader:i,fragmentShader:j,uniforms:p,transparent:!0,depthWrite:!1})]})}function l({zoom:a}){let{camera:b}=(0,e.f)();return(0,d.f)(()=>{b.position.z=g.rB.lerp(b.position.z,2.6/a,.15)}),null}a.s(["default",0,function(a){let d=(0,f.useRef)(null),e=(0,f.useRef)(null),g=(0,f.useRef)(new Map),i=h.f[a.iluminacion];return(0,b.jsxs)("div",{className:"relative h-full w-full touch-none select-none",style:{background:i.fondo},onPointerDown:b=>{if(b.target.setPointerCapture(b.pointerId),g.current.set(b.pointerId,{x:b.clientX,y:b.clientY}),1===g.current.size&&(d.current={x:b.clientX,az:a.azimut}),2===g.current.size){let[b,c]=[...g.current.values()];e.current={d:Math.hypot(b.x-c.x,b.y-c.y),z:a.zoom},d.current=null}},onPointerMove:b=>{if(g.current.has(b.pointerId))if(g.current.set(b.pointerId,{x:b.clientX,y:b.clientY}),e.current&&2===g.current.size){let[b,c]=[...g.current.values()];a.onZoom(e.current.z*(Math.hypot(b.x-c.x,b.y-c.y)/e.current.d))}else d.current&&a.onAzimut(d.current.az-(b.clientX-d.current.x)*.5)},onPointerUp:a=>{g.current.delete(a.pointerId),g.current.size<2&&(e.current=null),0===g.current.size&&(d.current=null)},onWheel:b=>a.onZoom(a.zoom*(b.deltaY>0?.92:1.08)),children:[(0,b.jsxs)(c.f,{dpr:[1,2],camera:{position:[0,0,2.6],fov:45},gl:{antialias:!0,alpha:!0,preserveDrawingBuffer:!0},children:[(0,b.jsx)(l,{zoom:a.zoom}),(0,b.jsx)(k,{vistas:a.vistas,aspecto:a.aspecto,azimut:a.azimut,iluminacion:a.iluminacion,autoGiro:a.autoGiro,onAzimut:a.onAzimut})]}),(0,b.jsx)("div",{className:"pointer-events-none absolute bottom-[4%] left-1/2 h-4 w-1/4 -translate-x-1/2 rounded-full bg-black/10 blur-md"})]})}])},99749,function(a){a.n(a.i(122))}]);