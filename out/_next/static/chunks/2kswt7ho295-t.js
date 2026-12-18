(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,96756,a=>{"use strict";var b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G={get url(){return a.F("node_modules/onnxruntime-web/dist/ort.bundle.min.mjs")},env:{DEV:!1,PROD:!0,MODE:"production",BASE_URL:"/looks-app/",SSR:!1}},H=Object.defineProperty,I=Object.getOwnPropertyDescriptor,J=Object.getOwnPropertyNames,K=Object.prototype.hasOwnProperty,L=a.z,M=(a,b)=>()=>(a&&(b=a(a=0)),b),N=(a,b)=>{for(var c in b)H(a,c,{get:b[c],enumerable:!0})},O=a=>((a,b,c)=>{if(b&&"object"==typeof b||"function"==typeof b)for(let d of J(b))K.call(a,d)||void 0===d||H(a,d,{get:()=>b[d],enumerable:!(c=I(b,d))||c.enumerable});return a})(H({},"__esModule",{value:!0}),a),P=M(()=>{b=new Map,c=[],d=(a,d,e)=>{if(d&&"function"==typeof d.init&&"function"==typeof d.createInferenceSessionHandler){let f=b.get(a);if(void 0===f)b.set(a,{backend:d,priority:e});else{if(f.priority>e)return;if(f.priority===e&&f.backend!==d)throw Error(`cannot register backend "${a}" using priority ${e}`)}if(e>=0){let d=c.indexOf(a);-1!==d&&c.splice(d,1);for(let d=0;d<c.length;d++)if(b.get(c[d]).priority<=e)return void c.splice(d,0,a);c.push(a)}return}throw TypeError("not a valid backend")},e=async a=>{let c=b.get(a);if(!c)return"backend not found.";if(c.initialized)return c.backend;if(c.aborted)return c.error;{let b=!!c.initPromise;try{return b||(c.initPromise=c.backend.init(a)),await c.initPromise,c.initialized=!0,c.backend}catch(a){return b||(c.error=`${a}`,c.aborted=!0),c.error}finally{delete c.initPromise}}},f=async a=>{let b=a.executionProviders||[],d=b.map(a=>"string"==typeof a?a:a.name),f=0===d.length?c:d,g,h=[],i=new Set;for(let a of f){let b=await e(a);"string"==typeof b?h.push({name:a,err:b}):(g||(g=b),g===b&&i.add(a))}if(!g)throw Error(`no available backend found. ERR: ${h.map(a=>`[${a.name}] ${a.err}`).join(", ")}`);for(let{name:a,err:b}of h)d.includes(a)&&console.warn(`removing requested execution provider "${a}" from session options because it is not available: ${b}`);let j=b.filter(a=>i.has("string"==typeof a?a:a.name));return[g,new Proxy(a,{get:(a,b)=>"executionProviders"===b?j:Reflect.get(a,b)})]}}),Q=M(()=>{P()}),R=M(()=>{g="1.21.0"}),S=M(()=>{R(),h="warning",Object.defineProperty(i={wasm:{},webgl:{},webgpu:{},versions:{common:g},set logLevel(a){if(void 0!==a){if("string"!=typeof a||-1===["verbose","info","warning","error","fatal"].indexOf(a))throw Error(`Unsupported logging level: ${a}`);h=a}},get logLevel(){return h}},"logLevel",{enumerable:!0})}),T=M(()=>{S(),j=i}),U=M(()=>{k=(a,b)=>{let c="u">typeof document?document.createElement("canvas"):new OffscreenCanvas(1,1);c.width=a.dims[3],c.height=a.dims[2];let d=c.getContext("2d");if(null!=d){let e,f;b?.tensorLayout!==void 0&&"NHWC"===b.tensorLayout?(e=a.dims[2],f=a.dims[3]):(e=a.dims[3],f=a.dims[2]);let g=b?.format!==void 0?b.format:"RGB",h=b?.norm,i,j;void 0===h||void 0===h.mean?i=[255,255,255,255]:"number"==typeof h.mean?i=[h.mean,h.mean,h.mean,h.mean]:(i=[h.mean[0],h.mean[1],h.mean[2],0],void 0!==h.mean[3]&&(i[3]=h.mean[3])),void 0===h||void 0===h.bias?j=[0,0,0,0]:"number"==typeof h.bias?j=[h.bias,h.bias,h.bias,h.bias]:(j=[h.bias[0],h.bias[1],h.bias[2],0],void 0!==h.bias[3]&&(j[3]=h.bias[3]));let k=f*e,l=0,m=k,n=2*k,o=-1;"RGBA"===g?(l=0,m=k,n=2*k,o=3*k):"RGB"===g?(l=0,m=k,n=2*k):"RBG"===g&&(l=0,n=k,m=2*k);for(let b=0;b<f;b++)for(let c=0;c<e;c++)d.fillStyle="rgba("+(a.data[l++]-j[0])*i[0]+","+(a.data[m++]-j[1])*i[1]+","+(a.data[n++]-j[2])*i[2]+","+(-1===o?255:(a.data[o++]-j[3])*i[3])+")",d.fillRect(c,b,1,1);if("toDataURL"in c)return c.toDataURL();throw Error("toDataURL is not supported")}throw Error("Can not access image data")},l=(a,b)=>{let c="u">typeof document?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),d;if(null!=c){let e,f,g;b?.tensorLayout!==void 0&&"NHWC"===b.tensorLayout?(e=a.dims[2],f=a.dims[1],g=a.dims[3]):(e=a.dims[3],f=a.dims[2],g=a.dims[1]);let h=void 0!==b&&void 0!==b.format?b.format:"RGB",i=b?.norm,j,k;void 0===i||void 0===i.mean?j=[255,255,255,255]:"number"==typeof i.mean?j=[i.mean,i.mean,i.mean,i.mean]:(j=[i.mean[0],i.mean[1],i.mean[2],255],void 0!==i.mean[3]&&(j[3]=i.mean[3])),void 0===i||void 0===i.bias?k=[0,0,0,0]:"number"==typeof i.bias?k=[i.bias,i.bias,i.bias,i.bias]:(k=[i.bias[0],i.bias[1],i.bias[2],0],void 0!==i.bias[3]&&(k[3]=i.bias[3]));let l=f*e;if(void 0!==b&&(void 0!==b.format&&4===g&&"RGBA"!==b.format||3===g&&"RGB"!==b.format&&"BGR"!==b.format))throw Error("Tensor format doesn't match input tensor dims");let m=0,n=1,o=2,p=3,q=0,r=l,s=2*l,t=-1;"RGBA"===h?(q=0,r=l,s=2*l,t=3*l):"RGB"===h?(q=0,r=l,s=2*l):"RBG"===h&&(q=0,s=l,r=2*l),d=c.createImageData(e,f);for(let b=0;b<f*e;m+=4,n+=4,o+=4,p+=4,b++)d.data[m]=(a.data[q++]-k[0])*j[0],d.data[n]=(a.data[r++]-k[1])*j[1],d.data[o]=(a.data[s++]-k[2])*j[2],d.data[p]=-1===t?255:(a.data[t++]-k[3])*j[3]}else throw Error("Can not access image data");return d}}),V=M(()=>{Y(),m=(a,b)=>{if(void 0===a)throw Error("Image buffer must be defined");if(void 0===b.height||void 0===b.width)throw Error("Image height and width must be defined");if("NHWC"===b.tensorLayout)throw Error("NHWC Tensor layout is not supported yet");let{height:c,width:d}=b,e=b.norm??{mean:255,bias:0},f,g;f="number"==typeof e.mean?[e.mean,e.mean,e.mean,e.mean]:[e.mean[0],e.mean[1],e.mean[2],e.mean[3]??255],g="number"==typeof e.bias?[e.bias,e.bias,e.bias,e.bias]:[e.bias[0],e.bias[1],e.bias[2],e.bias[3]??0];let h=void 0!==b.format?b.format:"RGBA",i=void 0!==b.tensorFormat&&void 0!==b.tensorFormat?b.tensorFormat:"RGB",j=c*d,k=new Float32Array("RGBA"===i?4*j:3*j),l=4,m=0,n=1,o=2,p=3,q=0,r=j,s=2*j,t=-1;"RGB"===h&&(l=3,m=0,n=1,o=2,p=-1),"RGBA"===i?t=3*j:"RBG"===i?(q=0,s=j,r=2*j):"BGR"===i&&(s=0,r=j,q=2*j);for(let b=0;b<j;b++,m+=l,o+=l,n+=l,p+=l)k[q++]=(a[m]+g[0])/f[0],k[r++]=(a[n]+g[1])/f[1],k[s++]=(a[o]+g[2])/f[2],-1!==t&&-1!==p&&(k[t++]=(a[p]+g[3])/f[3]);return"RGBA"===i?new y("float32",k,[1,4,c,d]):new y("float32",k,[1,3,c,d])},n=async(a,b)=>{let c="u">typeof HTMLImageElement&&a instanceof HTMLImageElement,d="u">typeof ImageData&&a instanceof ImageData,e="u">typeof ImageBitmap&&a instanceof ImageBitmap,f="string"==typeof a,g,h=b??{},i=()=>{if("u">typeof document)return document.createElement("canvas");if("u">typeof OffscreenCanvas)return new OffscreenCanvas(1,1);throw Error("Canvas is not supported")},j=a=>"u">typeof HTMLCanvasElement&&a instanceof HTMLCanvasElement||a instanceof OffscreenCanvas?a.getContext("2d"):null;if(c){let c=i();c.width=a.width,c.height=a.height;let d=j(c);if(null!=d){let c=a.height,e=a.width;if(void 0!==b&&void 0!==b.resizedHeight&&void 0!==b.resizedWidth&&(c=b.resizedHeight,e=b.resizedWidth),void 0!==b){if(h=b,void 0!==b.tensorFormat)throw Error("Image input config format must be RGBA for HTMLImageElement");h.tensorFormat="RGBA",h.height=c,h.width=e}else h.tensorFormat="RGBA",h.height=c,h.width=e;d.drawImage(a,0,0),g=d.getImageData(0,0,e,c).data}else throw Error("Can not access image data")}else if(d){let c,d;if(void 0!==b&&void 0!==b.resizedWidth&&void 0!==b.resizedHeight?(c=b.resizedHeight,d=b.resizedWidth):(c=a.height,d=a.width),void 0!==b&&(h=b),h.format="RGBA",h.height=c,h.width=d,void 0!==b){let b=i();b.width=d,b.height=c;let e=j(b);if(null!=e)e.putImageData(a,0,0),g=e.getImageData(0,0,d,c).data;else throw Error("Can not access image data")}else g=a.data}else if(e){if(void 0===b)throw Error("Please provide image config with format for Imagebitmap");let c=i();c.width=a.width,c.height=a.height;let d=j(c);if(null!=d){let b=a.height,c=a.width;return d.drawImage(a,0,0,c,b),g=d.getImageData(0,0,c,b).data,h.height=b,h.width=c,m(g,h)}throw Error("Can not access image data")}else{if(f)return new Promise((b,c)=>{let d=i(),e=j(d);if(!a||!e)return c();let f=new Image;f.crossOrigin="Anonymous",f.src=a,f.onload=()=>{d.width=f.width,d.height=f.height,e.drawImage(f,0,0,d.width,d.height);let a=e.getImageData(0,0,d.width,d.height);h.height=d.height,h.width=d.width,b(m(a.data,h))}});throw Error("Input data provided is not supported - aborted tensor creation")}if(void 0!==g)return m(g,h);throw Error("Input data provided is not supported - aborted tensor creation")},o=(a,b)=>{let{width:c,height:d,download:e,dispose:f}=b;return new y({location:"texture",type:"float32",texture:a,dims:[1,d,c,4],download:e,dispose:f})},p=(a,b)=>{let{dataType:c,dims:d,download:e,dispose:f}=b;return new y({location:"gpu-buffer",type:c??"float32",gpuBuffer:a,dims:d,download:e,dispose:f})},q=(a,b)=>{let{dataType:c,dims:d,download:e,dispose:f}=b;return new y({location:"ml-tensor",type:c??"float32",mlTensor:a,dims:d,download:e,dispose:f})},r=(a,b,c)=>new y({location:"cpu-pinned",type:a,data:b,dims:c??[b.length]})}),W=M(()=>{s=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),t=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),u=!1,v=()=>{if(!u){u=!0;let a="u">typeof BigInt64Array&&BigInt64Array.from,b="u">typeof BigUint64Array&&BigUint64Array.from,c=globalThis.Float16Array,d="u">typeof c&&c.from;a&&(s.set("int64",BigInt64Array),t.set(BigInt64Array,"int64")),b&&(s.set("uint64",BigUint64Array),t.set(BigUint64Array,"uint64")),d?(s.set("float16",c),t.set(c,"float16")):s.set("float16",Uint16Array)}}}),X=M(()=>{Y(),w=a=>{let b=1;for(let c=0;c<a.length;c++){let d=a[c];if("number"!=typeof d||!Number.isSafeInteger(d))throw TypeError(`dims[${c}] must be an integer, got: ${d}`);if(d<0)throw RangeError(`dims[${c}] must be a non-negative integer, got: ${d}`);b*=d}return b},x=(a,b)=>{switch(a.location){case"cpu":return new y(a.type,a.data,b);case"cpu-pinned":return new y({location:"cpu-pinned",data:a.data,type:a.type,dims:b});case"texture":return new y({location:"texture",texture:a.texture,type:a.type,dims:b});case"gpu-buffer":return new y({location:"gpu-buffer",gpuBuffer:a.gpuBuffer,type:a.type,dims:b});case"ml-tensor":return new y({location:"ml-tensor",mlTensor:a.mlTensor,type:a.type,dims:b});default:throw Error(`tensorReshape: tensor location ${a.location} is not supported`)}}}),Y=M(()=>{U(),V(),W(),X(),y=class{constructor(a,b,c){let d,e;if(v(),"object"==typeof a&&"location"in a)switch(this.dataLocation=a.location,d=a.type,e=a.dims,a.location){case"cpu-pinned":{let b=s.get(d);if(!b)throw TypeError(`unsupported type "${d}" to create tensor from pinned buffer`);if(!(a.data instanceof b))throw TypeError(`buffer should be of type ${b.name}`);this.cpuData=a.data;break}case"texture":if("float32"!==d)throw TypeError(`unsupported type "${d}" to create tensor from texture`);this.gpuTextureData=a.texture,this.downloader=a.download,this.disposer=a.dispose;break;case"gpu-buffer":if("float32"!==d&&"float16"!==d&&"int32"!==d&&"int64"!==d&&"uint32"!==d&&"uint8"!==d&&"bool"!==d&&"uint4"!==d&&"int4"!==d)throw TypeError(`unsupported type "${d}" to create tensor from gpu buffer`);this.gpuBufferData=a.gpuBuffer,this.downloader=a.download,this.disposer=a.dispose;break;case"ml-tensor":if("float32"!==d&&"float16"!==d&&"int32"!==d&&"int64"!==d&&"uint32"!==d&&"uint64"!==d&&"int8"!==d&&"uint8"!==d&&"bool"!==d&&"uint4"!==d&&"int4"!==d)throw TypeError(`unsupported type "${d}" to create tensor from MLTensor`);this.mlTensorData=a.mlTensor,this.downloader=a.download,this.disposer=a.dispose;break;default:throw Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let f,g;if("string"==typeof a)if(d=a,g=c,"string"===a){if(!Array.isArray(b))throw TypeError("A string tensor's data must be a string array.");f=b}else{let c=s.get(a);if(void 0===c)throw TypeError(`Unsupported tensor type: ${a}.`);if(Array.isArray(b)){if("float16"===a&&c===Uint16Array||"uint4"===a||"int4"===a)throw TypeError(`Creating a ${a} tensor from number array is not supported. Please use ${c.name} as data.`);f="uint64"===a||"int64"===a?c.from(b,BigInt):c.from(b)}else if(b instanceof c)f=b;else if(b instanceof Uint8ClampedArray)if("uint8"===a)f=Uint8Array.from(b);else throw TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if("float16"===a&&b instanceof Uint16Array&&c!==Uint16Array)f=new globalThis.Float16Array(b.buffer,b.byteOffset,b.length);else throw TypeError(`A ${d} tensor's data must be type of ${c}`)}else if(g=b,Array.isArray(a)){if(0===a.length)throw TypeError("Tensor type cannot be inferred from an empty array.");let b=typeof a[0];if("string"===b)d="string",f=a;else if("boolean"===b)d="bool",f=Uint8Array.from(a);else throw TypeError(`Invalid element type of data array: ${b}.`)}else if(a instanceof Uint8ClampedArray)d="uint8",f=Uint8Array.from(a);else{let b=t.get(a.constructor);if(void 0===b)throw TypeError(`Unsupported type for tensor data: ${a.constructor}.`);d=b,f=a}if(void 0===g)g=[f.length];else if(!Array.isArray(g))throw TypeError("A tensor's dims must be a number array");e=g,this.cpuData=f,this.dataLocation="cpu"}let f=w(e);if(this.cpuData&&f!==this.cpuData.length&&("uint4"!==d&&"int4"!==d||Math.ceil(f/2)!==this.cpuData.length))throw Error(`Tensor's size(${f}) does not match data length(${this.cpuData.length}).`);this.type=d,this.dims=e,this.size=f}static async fromImage(a,b){return n(a,b)}static fromTexture(a,b){return o(a,b)}static fromGpuBuffer(a,b){return p(a,b)}static fromMLTensor(a,b){return q(a,b)}static fromPinnedBuffer(a,b,c){return r(a,b,c)}toDataURL(a){return k(this,a)}toImageData(a){return l(this,a)}get data(){if(this.ensureValid(),!this.cpuData)throw Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(a){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":if(!this.downloader)throw Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let b=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=b,a&&this.disposer&&(this.disposer(),this.disposer=void 0),b}finally{this.isDownloading=!1}default:throw Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if("none"===this.dataLocation)throw Error("The tensor is disposed.")}reshape(a){if(this.ensureValid(),this.downloader||this.disposer)throw Error("Cannot reshape a tensor that owns GPU resource.");return x(this,a)}}}),Z=M(()=>{Y(),z=y}),$=M(()=>{S(),A=(a,b)=>{(typeof i.trace>"u"?i.wasm.trace:i.trace)&&console.timeStamp(`${a}::ORT::${b}`)},B=(a,b)=>{let c=Error().stack?.split(/\r\n|\r|\n/g)||[],d=!1;for(let e=0;e<c.length;e++){if(d&&!c[e].includes("TRACE_FUNC")){let d=`FUNC_${a}::${c[e].trim().split(" ")[1]}`;b&&(d+=`::${b}`),A("CPU",d);return}c[e].includes("TRACE_FUNC")&&(d=!0)}},C=a=>{(typeof i.trace>"u"?i.wasm.trace:i.trace)&&B("BEGIN",a)},D=a=>{(typeof i.trace>"u"?i.wasm.trace:i.trace)&&B("END",a)}}),_=M(()=>{P(),Z(),$(),E=class a{constructor(a){this.handler=a}async run(a,b,c){C();let d={},e={};if("object"!=typeof a||null===a||a instanceof z||Array.isArray(a))throw TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let f=!0;if("object"==typeof b){if(null===b)throw TypeError("Unexpected argument[1]: cannot be null.");if(b instanceof z)throw TypeError("'fetches' cannot be a Tensor");if(Array.isArray(b)){if(0===b.length)throw TypeError("'fetches' cannot be an empty array.");for(let a of(f=!1,b)){if("string"!=typeof a)throw TypeError("'fetches' must be a string array or an object.");if(-1===this.outputNames.indexOf(a))throw RangeError(`'fetches' contains invalid output name: ${a}.`);d[a]=null}if("object"==typeof c&&null!==c)e=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else{let a=!1,g=Object.getOwnPropertyNames(b);for(let c of this.outputNames)if(-1!==g.indexOf(c)){let e=b[c];(null===e||e instanceof z)&&(a=!0,f=!1,d[c]=e)}if(a){if("object"==typeof c&&null!==c)e=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else e=b}}else if("u">typeof b)throw TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let b of this.inputNames)if(typeof a[b]>"u")throw Error(`input '${b}' is missing in 'feeds'.`);if(f)for(let a of this.outputNames)d[a]=null;let g=await this.handler.run(a,d,e),h={};for(let a in g)if(Object.hasOwnProperty.call(g,a)){let b=g[a];b instanceof z?h[a]=b:h[a]=new z(b.type,b.data,b.dims)}return D(),h}async release(){return this.handler.dispose()}static async create(b,c,d,e){C();let g,h={};if("string"==typeof b){if(g=b,"object"==typeof c&&null!==c)h=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else if(b instanceof Uint8Array){if(g=b,"object"==typeof c&&null!==c)h=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else if(b instanceof ArrayBuffer||"u">typeof SharedArrayBuffer&&b instanceof SharedArrayBuffer){let a=0,f=b.byteLength;if("object"==typeof c&&null!==c)h=c;else if("number"==typeof c){if(!Number.isSafeInteger(a=c))throw RangeError("'byteOffset' must be an integer.");if(a<0||a>=b.byteLength)throw RangeError(`'byteOffset' is out of range [0, ${b.byteLength}).`);if(f=b.byteLength-a,"number"==typeof d){if(!Number.isSafeInteger(f=d))throw RangeError("'byteLength' must be an integer.");if(f<=0||a+f>b.byteLength)throw RangeError(`'byteLength' is out of range (0, ${b.byteLength-a}].`);if("object"==typeof e&&null!==e)h=e;else if("u">typeof e)throw TypeError("'options' must be an object.")}else if("u">typeof d)throw TypeError("'byteLength' must be a number.")}else if("u">typeof c)throw TypeError("'options' must be an object.");g=new Uint8Array(b,a,f)}else throw TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[i,j]=await f(h),k=await i.createInferenceSessionHandler(g,j);return D(),new a(k)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),aa=M(()=>{_(),F=E}),ab=M(()=>{}),ac=M(()=>{}),ad=M(()=>{}),ae=M(()=>{}),af={};N(af,{InferenceSession:()=>F,TRACE:()=>A,TRACE_FUNC_BEGIN:()=>C,TRACE_FUNC_END:()=>D,Tensor:()=>z,env:()=>j,registerBackend:()=>d});var ag=M(()=>{Q(),T(),aa(),Z(),ab(),ac(),$(),ad(),ae()}),ah=M(()=>{}),ai={};N(ai,{default:()=>ak});var aj,ak,al=M(()=>{gT(),fd(),fc(),(aj=globalThis.self?.name==="ort-wasm-proxy-worker")&&(self.onmessage=a=>{let{type:b,in:c}=a.data;try{switch(b){case"init-wasm":aD(c.wasm).then(()=>{gn(c).then(()=>{postMessage({type:b})},a=>{postMessage({type:b,err:a})})},a=>{postMessage({type:b,err:a})});break;case"init-ep":{let{epName:a,env:d}=c;go(d,a).then(()=>{postMessage({type:b})},a=>{postMessage({type:b,err:a})});break}case"copy-from":{let{buffer:a}=c,d=gq(a);postMessage({type:b,out:d});break}case"create":{let{model:a,options:d}=c;gr(a,d).then(a=>{postMessage({type:b,out:a})},a=>{postMessage({type:b,err:a})});break}case"release":gs(c),postMessage({type:b});break;case"run":{let{sessionId:a,inputIndices:d,inputs:e,outputIndices:f,options:g}=c;gu(a,d,e,f,Array(f.length).fill(null),g).then(a=>{a.some(a=>"cpu"!==a[3])?postMessage({type:b,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:b,out:a},gw([...e,...a]))},a=>{postMessage({type:b,err:a})});break}case"end-profiling":gv(c),postMessage({type:b})}}catch(a){postMessage({type:b,err:a})}}),ak=aj?null:a=>new Worker(a??ar,{type:"module",name:"ort-wasm-proxy-worker"})}),am={};N(am,{default:()=>ap});var an,ao,ap,aq,ar,as,at,au,av,aw,ax,ay,az,aA,aB,aC,aD,aE,aF,aG,aH,aI,aJ,aK,aL,aM,aN,aO,aP,aQ,aR,aS,aT,aU,aV,aW,aX,aY,aZ,a$,a_,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,ba,bb,bc,bd,be,bf,bg,bh,bi,bj,bk,bl,bm,bn,bo,bp,bq,br,bs,bt,bu,bv,bw,bx,by,bz,bA,bB,bC,bD,bE,bF,bG,bH,bI,bJ,bK,bL,bM,bN,bO,bP,bQ,bR,bS,bT,bU,bV,bW,bX,bY,bZ,b$,b_,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,ca,cb,cc,cd,ce,cf,cg,ch,ci,cj,ck,cl,cm,cn,co,cp,cq,cr,cs,ct,cu,cv,cw,cx,cy,cz,cA,cB,cC,cD,cE,cF,cG,cH,cI,cJ,cK,cL,cM,cN,cO,cP,cQ,cR,cS,cT,cU,cV,cW,cX,cY,cZ,c$,c_,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,da,db,dc,dd,de,df,dg,dh,di,dj,dk,dl,dm,dn,dp,dq,dr,ds,dt,du,dv,dw,dx,dy,dz,dA,dB,dC,dD,dE,dF,dG,dH,dI,dJ,dK,dL,dM,dN,dO,dP,dQ,dR,dS,dT,dU,dV,dW,dX,dY,dZ,d$,d_,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,ea,eb,ec,ed,ee,ef,eg,eh,ei,ej,ek,el,em,en,eo,ep,eq,er,es,et,eu,ev,ew,ex,ey,ez,eA,eB,eC,eD,eE,eF,eG,eH,eI,eJ,eK,eL,eM,eN,eO,eP,eQ,eR,eS,eT,eU,eV,eW,eX,eY,eZ,e$,e_,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,fa,fb=M(()=>{an=G.url,ap=ao=async function(b={}){var c,d,e=new Promise((a,b)=>{c=a,d=b}),f="object"==typeof window,g="u">typeof WorkerGlobalScope,h=g&&self.name?.startsWith("em-pthread");b.mountExternalData=(a,c)=>{a.startsWith("./")&&(a=a.substring(2)),(b.Bd||(b.Bd=new Map)).set(a,c)},b.unmountExternalData=()=>{delete b.Bd};var i=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let j=()=>{let a=(a,b,c)=>(...d)=>{let e=bO,f=b?.();d=a(...d);let g=b?.();return f!==g&&(a=g,c(f),b=c=null),bO!=e?new Promise((a,b)=>{bU={resolve:a,reject:b}}):d},c=a=>async(...c)=>{try{if(b.Cd)throw Error("Session already started");let d=b.Cd={be:c[0],errors:[]},e=await a(...c);if(b.Cd!==d)throw Error("Session mismatch");b.Dd?.flush();let f=d.errors;if(0<f.length){let a=await Promise.all(f);if(a=a.filter(a=>a),0<a.length)throw Error(a.join(`
`))}return e}finally{b.Cd=null}};b._OrtCreateSession=a(b._OrtCreateSession,()=>b._OrtCreateSession,a=>b._OrtCreateSession=a),b._OrtRun=c(a(b._OrtRun,()=>b._OrtRun,a=>b._OrtRun=a)),b._OrtRunWithBinding=c(a(b._OrtRunWithBinding,()=>b._OrtRunWithBinding,a=>b._OrtRunWithBinding=a)),b._OrtBindInput=a(b._OrtBindInput,()=>b._OrtBindInput,a=>b._OrtBindInput=a),j=void 0};b.jsepInit=(a,c)=>{if(j?.(),"webgpu"===a){[b.Dd,b.Rd,b.Vd,b.Hd,b.Ud,b.hc,b.Wd,b.Zd,b.Sd,b.Td,b.Xd]=c;let a=b.Dd;b.jsepRegisterBuffer=(b,c,d,e)=>a.registerBuffer(b,c,d,e),b.jsepGetBuffer=b=>a.getBuffer(b),b.jsepCreateDownloader=(b,c,d)=>a.createDownloader(b,c,d),b.jsepOnCreateSession=b=>{a.onCreateSession(b)},b.jsepOnReleaseSession=b=>{a.onReleaseSession(b)},b.jsepOnRunStart=b=>a.onRunStart(b),b.$d=(b,c)=>{a.upload(b,c)}}else if("webnn"===a){[b.Dd,b.Yd,b.Id,b.jsepEnsureTensor,b.Jd,b.jsepDownloadTensor]=c,b.jsepReleaseTensorId=b.Id,b.jsepUploadTensor=b.Jd;let a=b.Dd;b.jsepOnRunStart=b=>a.onRunStart(b),b.jsepOnRunEnd=a.onRunEnd.bind(a),b.jsepRegisterMLContext=(b,c)=>{a.registerMLContext(b,c)},b.jsepOnReleaseSession=b=>{a.onReleaseSession(b)},b.jsepCreateMLTensorDownloader=(b,c)=>a.createMLTensorDownloader(b,c),b.jsepRegisterMLTensor=(b,c,d,e)=>a.registerMLTensor(b,c,d,e),b.jsepCreateMLContext=b=>a.createMLContext(b),b.jsepRegisterMLConstant=(c,d,e,f,g)=>a.registerMLConstant(c,d,e,f,g,b.Bd),b.jsepRegisterGraphInput=a.registerGraphInput.bind(a),b.jsepIsGraphInput=a.isGraphInput.bind(a),b.jsepCreateTemporaryTensor=a.createTemporaryTensor.bind(a)}};var k,l,m=Object.assign({},b),n=(a,b)=>{throw b},o="";(f||g)&&(g?o=self.location.href:"u">typeof document&&document.currentScript&&(o=document.currentScript.src),an&&(o=an),o=o.startsWith("blob:")?"":o.slice(0,o.replace(/[?#].*/,"").lastIndexOf("/")+1),g&&(l=a=>{var b=new XMLHttpRequest;return b.open("GET",a,!1),b.responseType="arraybuffer",b.send(null),new Uint8Array(b.response)}),k=async a=>{if(J(a))return new Promise((b,c)=>{var d=new XMLHttpRequest;d.open("GET",a,!0),d.responseType="arraybuffer",d.onload=()=>{200==d.status||0==d.status&&d.response?b(d.response):c(d.status)},d.onerror=c,d.send(null)});var b=await fetch(a,{credentials:"same-origin"});if(b.ok)return b.arrayBuffer();throw Error(b.status+" : "+b.url)});var p=console.log.bind(console),q=console.error.bind(console),r=p,s=q;Object.assign(b,m),m=null;var t,u,v,w,x,y,z,A,B,C,D,E,F,H=b.wasmBinary,I=!1,J=a=>a.startsWith("file://");function K(){return t.buffer!=w.buffer&&U(),w}function L(){return t.buffer!=w.buffer&&U(),x}function M(){return t.buffer!=w.buffer&&U(),y}function N(){return t.buffer!=w.buffer&&U(),z}function O(){return t.buffer!=w.buffer&&U(),A}function P(){return t.buffer!=w.buffer&&U(),B}function Q(){return t.buffer!=w.buffer&&U(),C}function R(){return t.buffer!=w.buffer&&U(),F}if(h){let a=function(c){try{var d=c.data,e=d.yd;if("load"===e){let c=[];for(let e of(self.onmessage=a=>c.push(a),self.startWorker=()=>{for(let b of(postMessage({yd:"loaded"}),c))a(b);self.onmessage=a},d.Od))b[e]&&!b[e].proxy||(b[e]=(...a)=>{postMessage({yd:"callHandler",Nd:e,args:a})},"print"==e&&(r=b[e]),"printErr"==e&&(s=b[e]));t=d.he,U(),S(d.ie)}else if("run"===e){av(d.xd),c1(d.xd,0,0,1,0,0),as(),bA(d.xd),T||(cZ(),T=!0);try{aw(d.de,d.Fd)}catch(a){if("unwind"!=a)throw a}}else"setimmediate"!==d.target&&("checkMailbox"===e?T&&bB():e&&(s(`worker: received unknown command ${e}`),s(d)))}catch(a){throw c2(),a}};var S,T=!1;s=function(...a){console.error(a=a.join(" "))},self.alert=function(...a){postMessage({yd:"alert",text:a.join(" "),fe:c$()})},self.onunhandledrejection=a=>{throw a.reason||a},self.onmessage=a}function U(){var a=t.buffer;b.HEAP8=w=new Int8Array(a),b.HEAP16=y=new Int16Array(a),b.HEAPU8=x=new Uint8Array(a),b.HEAPU16=z=new Uint16Array(a),b.HEAP32=A=new Int32Array(a),b.HEAPU32=B=new Uint32Array(a),b.HEAPF32=C=new Float32Array(a),b.HEAPF64=F=new Float64Array(a),b.HEAP64=D=new BigInt64Array(a),b.HEAPU64=E=new BigUint64Array(a)}function V(){h?startWorker(b):cW.Bb()}h||(t=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),U());var W,X=0,Y=null;function Z(){if(0==--X&&Y){var a=Y;Y=null,a()}}function $(a){throw s(a="Aborted("+a+")"),I=!0,a=new WebAssembly.RuntimeError(a+". Build with -sASSERTIONS for more info."),d(a),a}function _(){return{a:{Ta:ac,Va:ab,W:ay,la:aA,b:aE,u:aF,R:aG,Za:aH,d:aI,pb:aK,g:aC,T:aO,Ga:aP,lb:aS,nb:aT,Ha:aU,Ea:aV,wb:aW,Da:aX,pa:aY,mb:aZ,jb:a$,Fa:a_,kb:a0,Ma:a3,za:ba,eb:bc,cb:bk,ya:bl,V:bm,N:bn,db:bo,ma:bw,fb:bx,zb:by,hb:bC,qb:bE,ab:bF,Aa:bG,yb:bA,Ja:bH,S:bK,Wa:bL,$:bX,G:bZ,E:b0,m:bf,H:b2,B:b4,X:b5,J:b6,v:b7,O:b8,D:b9,t:ca,A:cb,z:cc,w:cd,r:ce,tb:cf,ub:cj,vb:ck,rb:cl,sb:cm,bb:cp,Oa:cq,La:cs,y:cv,ja:cw,Ba:cx,Ka:cr,qa:cy,Ia:cz,ib:cA,U:co,fa:cB,Sa:cC,gb:cD,Qa:cH,Pa:cI,Ab:cM,Ca:cN,ob:al,aa:cO,oa:cP,xb:cQ,na:cS,$a:er,ia:eE,sa:eJ,ga:ep,da:ex,ua:eH,p:en,e:d7,c:d5,ea:ev,f:d8,n:ea,k:ej,Y:ec,ka:ek,j:eo,wa:eu,Ra:eM,ca:eC,Ua:eL,P:ew,K:ee,_:eB,Q:eq,Z:eF,x:ed,l:d6,va:eA,i:d4,h:eb,ra:eK,ta:eI,o:d9,q:ef,s:eh,I:ei,C:em,L:el,xa:et,_a:es,F:eD,Ya:ey,ba:eG,M:eg,Xa:ez,ha:cT,a:t,Na:aj}}}var aa={1319426:()=>"u">typeof wasmOffsetConverter,1319483:(a,c,d,e,f)=>{if(void 0===b||!b.Bd)return 1;if((a=aN(Number(a>>>0))).startsWith("./")&&(a=a.substring(2)),!(a=b.Bd.get(a)))return 2;if(c=Number(c>>>0),d=Number(d>>>0),e=Number(e>>>0),c+d>a.byteLength)return 3;try{let g=a.subarray(c,c+d);switch(f){case 0:L().set(g,e>>>0);break;case 1:b.$d(e,g);break;default:return 4}return 0}catch{return 4}},1320198:(a,c,d)=>{b.Jd(a,L().subarray(c>>>0,c+d>>>0))},1320261:()=>b.Yd(),1320302:a=>{b.Id(a)},1320338:()=>{b.Sd()},1320369:()=>{b.Td()},1320398:()=>{b.Xd()},1320423:a=>b.Rd(a),1320456:a=>b.Vd(a),1320488:(a,c,d)=>{b.Hd(Number(a),Number(c),Number(d),!0)},1320551:(a,c,d)=>{b.Hd(Number(a),Number(c),Number(d))},1320608:a=>{b.hc("Abs",a,void 0)},1320659:a=>{b.hc("Neg",a,void 0)},1320710:a=>{b.hc("Floor",a,void 0)},1320763:a=>{b.hc("Ceil",a,void 0)},1320815:a=>{b.hc("Reciprocal",a,void 0)},1320873:a=>{b.hc("Sqrt",a,void 0)},1320925:a=>{b.hc("Exp",a,void 0)},1320976:a=>{b.hc("Erf",a,void 0)},1321027:a=>{b.hc("Sigmoid",a,void 0)},1321082:(a,c,d)=>{b.hc("HardSigmoid",a,{alpha:c,beta:d})},1321161:a=>{b.hc("Log",a,void 0)},1321212:a=>{b.hc("Sin",a,void 0)},1321263:a=>{b.hc("Cos",a,void 0)},1321314:a=>{b.hc("Tan",a,void 0)},1321365:a=>{b.hc("Asin",a,void 0)},1321417:a=>{b.hc("Acos",a,void 0)},1321469:a=>{b.hc("Atan",a,void 0)},1321521:a=>{b.hc("Sinh",a,void 0)},1321573:a=>{b.hc("Cosh",a,void 0)},1321625:a=>{b.hc("Asinh",a,void 0)},1321678:a=>{b.hc("Acosh",a,void 0)},1321731:a=>{b.hc("Atanh",a,void 0)},1321784:a=>{b.hc("Tanh",a,void 0)},1321836:a=>{b.hc("Not",a,void 0)},1321887:(a,c,d)=>{b.hc("Clip",a,{min:c,max:d})},1321956:a=>{b.hc("Clip",a,void 0)},1322008:(a,c)=>{b.hc("Elu",a,{alpha:c})},1322066:a=>{b.hc("Gelu",a,void 0)},1322118:a=>{b.hc("Relu",a,void 0)},1322170:(a,c)=>{b.hc("LeakyRelu",a,{alpha:c})},1322234:(a,c)=>{b.hc("ThresholdedRelu",a,{alpha:c})},1322304:(a,c)=>{b.hc("Cast",a,{to:c})},1322362:a=>{b.hc("Add",a,void 0)},1322413:a=>{b.hc("Sub",a,void 0)},1322464:a=>{b.hc("Mul",a,void 0)},1322515:a=>{b.hc("Div",a,void 0)},1322566:a=>{b.hc("Pow",a,void 0)},1322617:a=>{b.hc("Equal",a,void 0)},1322670:a=>{b.hc("Greater",a,void 0)},1322725:a=>{b.hc("GreaterOrEqual",a,void 0)},1322787:a=>{b.hc("Less",a,void 0)},1322839:a=>{b.hc("LessOrEqual",a,void 0)},1322898:(a,c,d,e,f)=>{b.hc("ReduceMean",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323073:(a,c,d,e,f)=>{b.hc("ReduceMax",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323247:(a,c,d,e,f)=>{b.hc("ReduceMin",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323421:(a,c,d,e,f)=>{b.hc("ReduceProd",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323596:(a,c,d,e,f)=>{b.hc("ReduceSum",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323770:(a,c,d,e,f)=>{b.hc("ReduceL1",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1323943:(a,c,d,e,f)=>{b.hc("ReduceL2",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1324116:(a,c,d,e,f)=>{b.hc("ReduceLogSum",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1324293:(a,c,d,e,f)=>{b.hc("ReduceSumSquare",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1324473:(a,c,d,e,f)=>{b.hc("ReduceLogSumExp",a,{keepDims:!!c,noopWithEmptyAxes:!!d,axes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1324653:a=>{b.hc("Where",a,void 0)},1324706:(a,c,d)=>{b.hc("Transpose",a,{perm:c?Array.from(O().subarray(Number(c)>>>0,Number(d)>>>0)):[]})},1324830:(a,c,d,e)=>{b.hc("DepthToSpace",a,{blocksize:c,mode:aN(d),format:e?"NHWC":"NCHW"})},1324963:(a,c,d,e)=>{b.hc("DepthToSpace",a,{blocksize:c,mode:aN(d),format:e?"NHWC":"NCHW"})},1325096:(a,c,d,e,f,g,h,i,j,k,l,m,n,o,p)=>{b.hc("ConvTranspose",a,{format:j?"NHWC":"NCHW",autoPad:c,dilations:[d],group:e,kernelShape:[f],pads:[g,h],strides:[i],wIsConst:()=>!!K()[k>>>0],outputPadding:l?Array.from(O().subarray(Number(l)>>>0,Number(m)>>>0)):[],outputShape:n?Array.from(O().subarray(Number(n)>>>0,Number(o)>>>0)):[],activation:aN(p)})},1325529:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("ConvTranspose",a,{format:i?"NHWC":"NCHW",autoPad:c,dilations:Array.from(O().subarray(Number(d)>>>0,2+(Number(d)>>>0)>>>0)),group:e,kernelShape:Array.from(O().subarray(Number(f)>>>0,2+(Number(f)>>>0)>>>0)),pads:Array.from(O().subarray(Number(g)>>>0,4+(Number(g)>>>0)>>>0)),strides:Array.from(O().subarray(Number(h)>>>0,2+(Number(h)>>>0)>>>0)),wIsConst:()=>!!K()[j>>>0],outputPadding:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],outputShape:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[],activation:aN(o)})},1326190:(a,c,d,e,f,g,h,i,j,k,l,m,n,o,p)=>{b.hc("ConvTranspose",a,{format:j?"NHWC":"NCHW",autoPad:c,dilations:[d],group:e,kernelShape:[f],pads:[g,h],strides:[i],wIsConst:()=>!!K()[k>>>0],outputPadding:l?Array.from(O().subarray(Number(l)>>>0,Number(m)>>>0)):[],outputShape:n?Array.from(O().subarray(Number(n)>>>0,Number(o)>>>0)):[],activation:aN(p)})},1326623:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("ConvTranspose",a,{format:i?"NHWC":"NCHW",autoPad:c,dilations:Array.from(O().subarray(Number(d)>>>0,2+(Number(d)>>>0)>>>0)),group:e,kernelShape:Array.from(O().subarray(Number(f)>>>0,2+(Number(f)>>>0)>>>0)),pads:Array.from(O().subarray(Number(g)>>>0,4+(Number(g)>>>0)>>>0)),strides:Array.from(O().subarray(Number(h)>>>0,2+(Number(h)>>>0)>>>0)),wIsConst:()=>!!K()[j>>>0],outputPadding:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],outputShape:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[],activation:aN(o)})},1327284:(a,c)=>{b.hc("GlobalAveragePool",a,{format:c?"NHWC":"NCHW"})},1327375:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("AveragePool",a,{format:o?"NHWC":"NCHW",auto_pad:c,ceil_mode:d,count_include_pad:e,storage_order:f,dilations:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[],kernel_shape:i?Array.from(O().subarray(Number(i)>>>0,Number(j)>>>0)):[],pads:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],strides:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[]})},1327854:(a,c)=>{b.hc("GlobalAveragePool",a,{format:c?"NHWC":"NCHW"})},1327945:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("AveragePool",a,{format:o?"NHWC":"NCHW",auto_pad:c,ceil_mode:d,count_include_pad:e,storage_order:f,dilations:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[],kernel_shape:i?Array.from(O().subarray(Number(i)>>>0,Number(j)>>>0)):[],pads:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],strides:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[]})},1328424:(a,c)=>{b.hc("GlobalMaxPool",a,{format:c?"NHWC":"NCHW"})},1328511:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("MaxPool",a,{format:o?"NHWC":"NCHW",auto_pad:c,ceil_mode:d,count_include_pad:e,storage_order:f,dilations:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[],kernel_shape:i?Array.from(O().subarray(Number(i)>>>0,Number(j)>>>0)):[],pads:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],strides:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[]})},1328986:(a,c)=>{b.hc("GlobalMaxPool",a,{format:c?"NHWC":"NCHW"})},1329073:(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>{b.hc("MaxPool",a,{format:o?"NHWC":"NCHW",auto_pad:c,ceil_mode:d,count_include_pad:e,storage_order:f,dilations:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[],kernel_shape:i?Array.from(O().subarray(Number(i)>>>0,Number(j)>>>0)):[],pads:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],strides:m?Array.from(O().subarray(Number(m)>>>0,Number(n)>>>0)):[]})},1329548:(a,c,d,e,f)=>{b.hc("Gemm",a,{alpha:c,beta:d,transA:e,transB:f})},1329652:a=>{b.hc("MatMul",a,void 0)},1329706:(a,c,d,e)=>{b.hc("ArgMax",a,{keepDims:!!c,selectLastIndex:!!d,axis:e})},1329814:(a,c,d,e)=>{b.hc("ArgMin",a,{keepDims:!!c,selectLastIndex:!!d,axis:e})},1329922:(a,c)=>{b.hc("Softmax",a,{axis:c})},1329985:(a,c)=>{b.hc("Concat",a,{axis:c})},1330045:(a,c,d,e,f)=>{b.hc("Split",a,{axis:c,numOutputs:d,splitSizes:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1330201:a=>{b.hc("Expand",a,void 0)},1330255:(a,c)=>{b.hc("Gather",a,{axis:Number(c)})},1330326:(a,c)=>{b.hc("GatherElements",a,{axis:Number(c)})},1330405:(a,c)=>{b.hc("GatherND",a,{batch_dims:Number(c)})},1330484:(a,c,d,e,f,g,h,i,j,k,l)=>{b.hc("Resize",a,{antialias:c,axes:d?Array.from(O().subarray(Number(d)>>>0,Number(e)>>>0)):[],coordinateTransformMode:aN(f),cubicCoeffA:g,excludeOutside:h,extrapolationValue:i,keepAspectRatioPolicy:aN(j),mode:aN(k),nearestMode:aN(l)})},1330846:(a,c,d,e,f,g,h)=>{b.hc("Slice",a,{starts:c?Array.from(O().subarray(Number(c)>>>0,Number(d)>>>0)):[],ends:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[],axes:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[]})},1331110:a=>{b.hc("Tile",a,void 0)},1331162:(a,c,d)=>{b.hc("InstanceNormalization",a,{epsilon:c,format:d?"NHWC":"NCHW"})},1331276:(a,c,d)=>{b.hc("InstanceNormalization",a,{epsilon:c,format:d?"NHWC":"NCHW"})},1331390:a=>{b.hc("Range",a,void 0)},1331443:(a,c)=>{b.hc("Einsum",a,{equation:aN(c)})},1331524:(a,c,d,e,f)=>{b.hc("Pad",a,{mode:c,value:d,pads:e?Array.from(O().subarray(Number(e)>>>0,Number(f)>>>0)):[]})},1331667:(a,c,d,e,f,g)=>{b.hc("BatchNormalization",a,{epsilon:c,momentum:d,spatial:!!f,trainingMode:!!e,format:g?"NHWC":"NCHW"})},1331836:(a,c,d,e,f,g)=>{b.hc("BatchNormalization",a,{epsilon:c,momentum:d,spatial:!!f,trainingMode:!!e,format:g?"NHWC":"NCHW"})},1332005:(a,c,d)=>{b.hc("CumSum",a,{exclusive:Number(c),reverse:Number(d)})},1332102:(a,c,d)=>{b.hc("DequantizeLinear",a,{axis:c,blockSize:d})},1332192:(a,c,d,e,f)=>{b.hc("GridSample",a,{align_corners:c,mode:aN(d),padding_mode:aN(e),format:f?"NHWC":"NCHW"})},1332362:(a,c,d,e,f)=>{b.hc("GridSample",a,{align_corners:c,mode:aN(d),padding_mode:aN(e),format:f?"NHWC":"NCHW"})},1332532:(a,c)=>{b.hc("ScatterND",a,{reduction:aN(c)})},1332617:(a,c,d,e,f,g,h,i,j)=>{b.hc("Attention",a,{numHeads:c,isUnidirectional:d,maskFilterValue:e,scale:f,doRotary:g,qkvHiddenSizes:h?Array.from(O().subarray(Number(i)>>>0,Number(i)+h>>>0)):[],pastPresentShareBuffer:!!j})},1332889:a=>{b.hc("BiasAdd",a,void 0)},1332944:a=>{b.hc("BiasSplitGelu",a,void 0)},1333005:a=>{b.hc("FastGelu",a,void 0)},1333061:(a,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q)=>{b.hc("Conv",a,{format:m?"NHWC":"NCHW",auto_pad:c,dilations:d?Array.from(O().subarray(Number(d)>>>0,Number(e)>>>0)):[],group:f,kernel_shape:g?Array.from(O().subarray(Number(g)>>>0,Number(h)>>>0)):[],pads:i?Array.from(O().subarray(Number(i)>>>0,Number(j)>>>0)):[],strides:k?Array.from(O().subarray(Number(k)>>>0,Number(l)>>>0)):[],w_is_const:()=>!!K()[Number(n)>>>0],activation:aN(o),activation_params:p?Array.from(Q().subarray(Number(p)>>>0,Number(q)>>>0)):[]})},1333645:a=>{b.hc("Gelu",a,void 0)},1333697:(a,c,d,e,f,g,h,i,j)=>{b.hc("GroupQueryAttention",a,{numHeads:c,kvNumHeads:d,scale:e,softcap:f,doRotary:g,rotaryInterleaved:h,smoothSoftmax:i,localWindowSize:j})},1333914:(a,c,d,e)=>{b.hc("LayerNormalization",a,{axis:c,epsilon:d,simplified:!!e})},1334025:(a,c,d,e)=>{b.hc("LayerNormalization",a,{axis:c,epsilon:d,simplified:!!e})},1334136:(a,c,d,e,f,g)=>{b.hc("MatMulNBits",a,{k:c,n:d,accuracyLevel:e,bits:f,blockSize:g})},1334263:(a,c,d,e,f,g)=>{b.hc("MultiHeadAttention",a,{numHeads:c,isUnidirectional:d,maskFilterValue:e,scale:f,doRotary:g})},1334422:(a,c)=>{b.hc("QuickGelu",a,{alpha:c})},1334486:(a,c,d,e,f)=>{b.hc("RotaryEmbedding",a,{interleaved:!!c,numHeads:d,rotaryEmbeddingDim:e,scale:f})},1334625:(a,c,d)=>{b.hc("SkipLayerNormalization",a,{epsilon:c,simplified:!!d})},1334727:(a,c,d)=>{b.hc("SkipLayerNormalization",a,{epsilon:c,simplified:!!d})},1334829:(a,c,d,e)=>{b.hc("GatherBlockQuantized",a,{gatherAxis:c,quantizeAxis:d,blockSize:e})},1334950:a=>{b.Wd(a)},1334984:(a,c)=>b.Zd(Number(a),Number(c),b.Cd.be,b.Cd.errors)};function ab(a,c,d){return bW(async()=>{await b.Ud(Number(a),Number(c),Number(d))})}function ac(){return"u">typeof wasmOffsetConverter}class ad{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var ae=a=>{a.terminate(),a.onmessage=()=>{}},af=[],ag=a=>{0==am.length&&(au(),at(am[0]));var b=am.pop();if(!b)return 6;ao.push(b),aq[a.xd]=b,b.xd=a.xd;var c={yd:"run",de:a.ce,Fd:a.Fd,xd:a.xd};return b.postMessage(c,a.Ld),0},ah=0,ai=(a,b,...c)=>{for(var d=2*c.length,e=dd(),f=dc(8*d),g=f>>>3,h=0;h<c.length;h++){var i=c[h];"bigint"==typeof i?(D[g+2*h]=1n,D[g+2*h+1]=i):(D[g+2*h]=0n,R()[g+2*h+1>>>0]=i)}return a=c3(a,0,d,f,b),db(e),a};function aj(a){if(h)return ai(0,1,a);if(v=a,!(0<ah)){for(var b of ao)ae(b);for(b of am)ae(b);am=[],ao=[],aq={},I=!0}n(0,new ad(a))}function ak(a){if(h)return ai(1,0,a);al(a)}var al=a=>{if(v=a,h)throw ak(a),"unwind";aj(a)},am=[],ao=[],ap=[],aq={},ar=a=>{var b=a.xd;delete aq[b],am.push(a),ao.splice(ao.indexOf(a),1),a.xd=0,c4(b)};function as(){ap.forEach(a=>a())}var at=a=>new Promise(c=>{a.onmessage=d=>{var e=(d=d.data).yd;if(d.Ed&&d.Ed!=c$()){var f=aq[d.Ed];f?f.postMessage(d,d.Ld):s(`Internal error! Worker sent a message "${e}" to target pthread ${d.Ed}, but that thread no longer exists!`)}else"checkMailbox"===e?bB():"spawnThread"===e?ag(d):"cleanupThread"===e?ar(aq[d.ee]):"loaded"===e?(a.loaded=!0,c(a)):"alert"===e?alert(`Thread ${d.fe}: ${d.text}`):"setimmediate"===d.target?a.postMessage(d):"callHandler"===e?b[d.Nd](...d.args):e&&s(`worker sent an unknown command ${e}`)},a.onerror=a=>{throw s(`worker sent an error! ${a.filename}:${a.lineno}: ${a.message}`),a};var d,e=[];for(d of[])b.propertyIsEnumerable(d)&&e.push(d);a.postMessage({yd:"load",Od:e,he:t,ie:u})});function au(){var b=new Worker(G.url.startsWith("file:")?new a.U(a.r(66857)):new URL(G.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});am.push(b)}var av=a=>{U();var b=P()[a+52>>>2>>>0];a=P()[a+56>>>2>>>0],da(b,b-a),db(b)},aw=(a,b)=>{ah=0,a=dk(a,b),0<ah?v=a:c5(a)},ax=[];function ay(a){var b=new aB(a>>>=0);if(0==K()[b.wd+12>>>0]){var c=1;K()[b.wd+12>>>0]=c}return c=0,K()[b.wd+13>>>0]=c,ax.push(b),df(a),dh(a)}var az=0,aA=()=>{c8(0,0);var a=ax.pop();de(a.Gd),az=0};class aB{constructor(a){this.Gd=a,this.wd=a-24}}function aC(a){throw az||=a>>>0}var aD=a=>{var b=az;if(!b)return c9(0),0;var c=new aB(b);P()[c.wd+16>>>2>>>0]=b;var d=P()[c.wd+4>>>2>>>0];if(!d)return c9(0),b;for(var e of a){if(0===e||e===d)break;if(dg(e,d,c.wd+16))return c9(e),b}return c9(d),b};function aE(){return aD([])}function aF(a){return aD([a>>>0])}function aG(a,b){return aD([a>>>0,b>>>0])}var aH=()=>{var a=ax.pop();a||$("no exception to throw");var b=a.Gd;if(0==K()[a.wd+13>>>0]){ax.push(a);var c=1;K()[a.wd+13>>>0]=c,c=0,K()[a.wd+12>>>0]=c}throw az=b};function aI(a,b,c){var d=new aB(a>>>=0);throw b>>>=0,c>>>=0,P()[d.wd+16>>>2>>>0]=0,P()[d.wd+4>>>2>>>0]=b,P()[d.wd+8>>>2>>>0]=c,az=a}function aJ(a,b,c,d){return h?ai(2,1,a,b,c,d):aK(a,b,c,d)}function aK(a,b,c,d){if(a>>>=0,c>>>=0,d>>>=0,void 0===i)return 6;var e=[];return h&&0===e.length?aJ(a,b>>>=0,c,d):(a={ce:c,xd:a,Fd:d,Ld:e},h?(a.yd="spawnThread",postMessage(a,e),0):ag(a))}var aL="u">typeof TextDecoder?new TextDecoder:void 0,aM=(a,b=0,c=0/0)=>{var d=(b>>>=0)+c;for(c=b;a[c]&&!(c>=d);)++c;if(16<c-b&&a.buffer&&aL)return aL.decode(a.buffer instanceof ArrayBuffer?a.subarray(b,c):a.slice(b,c));for(d="";b<c;){var e=a[b++];if(128&e){var f=63&a[b++];if((224&e)==192)d+=String.fromCharCode((31&e)<<6|f);else{var g=63&a[b++];65536>(e=(240&e)==224?(15&e)<<12|f<<6|g:(7&e)<<18|f<<12|g<<6|63&a[b++])?d+=String.fromCharCode(e):(e-=65536,d+=String.fromCharCode(55296|e>>10,56320|1023&e))}}else d+=String.fromCharCode(e)}return d},aN=(a,b)=>(a>>>=0)?aM(L(),a,b):"";function aO(a,b,c){return h?ai(3,1,a,b,c):0}function aP(a,b){if(h)return ai(4,1,a,b)}var aQ=a=>{for(var b=0,c=0;c<a.length;++c){var d=a.charCodeAt(c);127>=d?b++:2047>=d?b+=2:55296<=d&&57343>=d?(b+=4,++c):b+=3}return b},aR=(a,b,c)=>{var d=L();if(b>>>=0,0<c){var e=b;c=b+c-1;for(var f=0;f<a.length;++f){var g=a.charCodeAt(f);if(55296<=g&&57343>=g&&(g=65536+((1023&g)<<10)|1023&a.charCodeAt(++f)),127>=g){if(b>=c)break;d[b++>>>0]=g}else{if(2047>=g){if(b+1>=c)break;d[b++>>>0]=192|g>>6}else{if(65535>=g){if(b+2>=c)break;d[b++>>>0]=224|g>>12}else{if(b+3>=c)break;d[b++>>>0]=240|g>>18,d[b++>>>0]=128|g>>12&63}d[b++>>>0]=128|g>>6&63}d[b++>>>0]=128|63&g}}d[b>>>0]=0,a=b-e}else a=0;return a};function aS(a,b){if(h)return ai(5,1,a,b)}function aT(a,b,c){if(h)return ai(6,1,a,b,c)}function aU(a,b,c){return h?ai(7,1,a,b,c):0}function aV(a,b){if(h)return ai(8,1,a,b)}function aW(a,b,c){if(h)return ai(9,1,a,b,c)}function aX(a,b,c,d){if(h)return ai(10,1,a,b,c,d)}function aY(a,b,c,d){if(h)return ai(11,1,a,b,c,d)}function aZ(a,b,c,d){if(h)return ai(12,1,a,b,c,d)}function a$(a){if(h)return ai(13,1,a)}function a_(a,b){if(h)return ai(14,1,a,b)}function a0(a,b,c){if(h)return ai(15,1,a,b,c)}var a1,a2,a3=()=>$(""),a4=a=>{for(var b="";L()[a>>>0];)b+=a1[L()[a++>>>0]];return b},a5={},a6={},a7={};function a8(a,b,c={}){return function(a,b,c={}){var d=b.name;if(!a)throw new a2(`type "${d}" must have a positive integer typeid pointer`);if(a6.hasOwnProperty(a)){if(c.Pd)return;throw new a2(`Cannot register type '${d}' twice`)}a6[a]=b,delete a7[a],a5.hasOwnProperty(a)&&(b=a5[a],delete a5[a],b.forEach(a=>a()))}(a,b,c)}var a9=(a,b,c)=>{switch(b){case 1:return c?a=>K()[a>>>0]:a=>L()[a>>>0];case 2:return c?a=>M()[a>>>1>>>0]:a=>N()[a>>>1>>>0];case 4:return c?a=>O()[a>>>2>>>0]:a=>P()[a>>>2>>>0];case 8:return c?a=>D[a>>>3]:a=>E[a>>>3];default:throw TypeError(`invalid integer width (${b}): ${a}`)}};function ba(a,b,c){c>>>=0,a8(a>>>=0,{name:b=a4(b>>>0),fromWireType:a=>a,toWireType:function(a,b){if("bigint"!=typeof b&&"number"!=typeof b)throw b=null===b?"null":"object"==(a=typeof b)||"array"===a||"function"===a?b.toString():""+b,TypeError(`Cannot convert "${b}" to ${this.name}`);return"number"==typeof b&&(b=BigInt(b)),b},zd:bb,readValueFromPointer:a9(b,c,-1==b.indexOf("u")),Ad:null})}var bb=8;function bc(a,b,c,d){a8(a>>>=0,{name:b=a4(b>>>0),fromWireType:function(a){return!!a},toWireType:function(a,b){return b?c:d},zd:bb,readValueFromPointer:function(a){return this.fromWireType(L()[a>>>0])},Ad:null})}var bd=[],be=[];function bf(a){9<(a>>>=0)&&0==--be[a+1]&&(be[a]=void 0,bd.push(a))}var bg=a=>{if(!a)throw new a2("Cannot use deleted val. handle = "+a);return be[a]},bh=a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let b=bd.pop()||be.length;return be[b]=a,be[b+1]=1,b}};function bi(a){return this.fromWireType(P()[a>>>2>>>0])}var bj={name:"emscripten::val",fromWireType:a=>{var b=bg(a);return bf(a),b},toWireType:(a,b)=>bh(b),zd:8,readValueFromPointer:bi,Ad:null};function bk(a){return a8(a>>>0,bj)}function bl(a,b,c){c>>>=0,a8(a>>>=0,{name:b=a4(b>>>0),fromWireType:a=>a,toWireType:(a,b)=>b,zd:bb,readValueFromPointer:((a,b)=>{switch(b){case 4:return function(a){return this.fromWireType(Q()[a>>>2>>>0])};case 8:return function(a){return this.fromWireType(R()[a>>>3>>>0])};default:throw TypeError(`invalid float width (${b}): ${a}`)}})(b,c),Ad:null})}function bm(a,b,c,d,e){if(a>>>=0,c>>>=0,b=a4(b>>>0),-1===e&&(e=0xffffffff),e=a=>a,0===d){var f=32-8*c;e=a=>a<<f>>>f}var g=b.includes("unsigned")?function(a,b){return b>>>0}:function(a,b){return b};a8(a,{name:b,fromWireType:e,toWireType:g,zd:bb,readValueFromPointer:a9(b,c,0!==d),Ad:null})}function bn(a,b,c){function d(a){var b=P()[a>>>2>>>0];return a=P()[a+4>>>2>>>0],new e(K().buffer,a,b)}var e=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][b];a8(a>>>=0,{name:c=a4(c>>>0),fromWireType:d,zd:bb,readValueFromPointer:d},{Pd:!0})}function bo(a,b){a8(a>>>=0,{name:b=a4(b>>>0),fromWireType:function(a){for(var b,c=P()[a>>>2>>>0],d=a+4,e=d,f=0;f<=c;++f){var g=d+f;f!=c&&0!=L()[g>>>0]||(e=aN(e,g-e),void 0===b?b=e:(b+="\0",b+=e),e=g+1)}return c_(a),b},toWireType:function(a,b){b instanceof ArrayBuffer&&(b=new Uint8Array(b));var c="string"==typeof b;if(!(c||b instanceof Uint8Array||b instanceof Uint8ClampedArray||b instanceof Int8Array))throw new a2("Cannot pass non-string to std::string");var d=c?aQ(b):b.length,e=c0(4+d+1),f=e+4;if(P()[e>>>2>>>0]=d,c)aR(b,f,d+1);else if(c)for(c=0;c<d;++c){var g=b.charCodeAt(c);if(255<g)throw c_(e),new a2("String has UTF-16 code units that do not fit in 8 bits");L()[f+c>>>0]=g}else for(c=0;c<d;++c)L()[f+c>>>0]=b[c];return null!==a&&a.push(c_,e),e},zd:bb,readValueFromPointer:bi,Ad(a){c_(a)}})}var bp="u">typeof TextDecoder?new TextDecoder("utf-16le"):void 0,bq=(a,b)=>{for(var c=a>>1,d=c+b/2;!(c>=d)&&N()[c>>>0];)++c;if(32<(c<<=1)-a&&bp)return bp.decode(L().slice(a,c));for(c="",d=0;!(d>=b/2);++d){var e=M()[a+2*d>>>1>>>0];if(0==e)break;c+=String.fromCharCode(e)}return c},br=(a,b,c)=>{if(2>(c??=0x7fffffff))return 0;var d=b;c=(c-=2)<2*a.length?c/2:a.length;for(var e=0;e<c;++e){var f=a.charCodeAt(e);M()[b>>>1>>>0]=f,b+=2}return M()[b>>>1>>>0]=0,b-d},bs=a=>2*a.length,bt=(a,b)=>{for(var c=0,d="";!(c>=b/4);){var e=O()[a+4*c>>>2>>>0];if(0==e)break;++c,65536<=e?(e-=65536,d+=String.fromCharCode(55296|e>>10,56320|1023&e)):d+=String.fromCharCode(e)}return d},bu=(a,b,c)=>{if(b>>>=0,4>(c??=0x7fffffff))return 0;var d=b;c=d+c-4;for(var e=0;e<a.length;++e){var f=a.charCodeAt(e);if(55296<=f&&57343>=f&&(f=65536+((1023&f)<<10)|1023&a.charCodeAt(++e)),O()[b>>>2>>>0]=f,(b+=4)+4>c)break}return O()[b>>>2>>>0]=0,b-d},bv=a=>{for(var b=0,c=0;c<a.length;++c){var d=a.charCodeAt(c);55296<=d&&57343>=d&&++c,b+=4}return b};function bw(a,b,c){if(a>>>=0,b>>>=0,c=a4(c>>>=0),2===b)var d=bq,e=br,f=bs,g=a=>N()[a>>>1>>>0];else 4===b&&(d=bt,e=bu,f=bv,g=a=>P()[a>>>2>>>0]);a8(a,{name:c,fromWireType:a=>{for(var c,e=P()[a>>>2>>>0],f=a+4,h=0;h<=e;++h){var i=a+4+h*b;h!=e&&0!=g(i)||(f=d(f,i-f),void 0===c?c=f:(c+="\0",c+=f),f=i+b)}return c_(a),c},toWireType:(a,d)=>{if("string"!=typeof d)throw new a2(`Cannot pass non-string to C++ string type ${c}`);var g=f(d),h=c0(4+g+b);return P()[h>>>2>>>0]=g/b,e(d,h+4,g+b),null!==a&&a.push(c_,h),h},zd:bb,readValueFromPointer:bi,Ad(a){c_(a)}})}function bx(a,b){a8(a>>>=0,{Qd:!0,name:b=a4(b>>>0),zd:0,fromWireType:()=>{},toWireType:()=>{}})}function by(a){c1(a>>>0,!g,1,!f,131072,!1),as()}var bz=a=>{if(!I)try{if(a(),!(0<ah))try{h?c5(v):al(v)}catch(a){a instanceof ad||"unwind"==a||n(0,a)}}catch(a){a instanceof ad||"unwind"==a||n(0,a)}};function bA(a){a>>>=0,"function"==typeof Atomics.ge&&(Atomics.ge(O(),a>>>2,a).value.then(bB),a+=128,Atomics.store(O(),a>>>2,1))}var bB=()=>{var a=c$();a&&(bA(a),bz(c7))};function bC(a,b){(a>>>=0)==b>>>0?setTimeout(bB):h?postMessage({Ed:a,yd:"checkMailbox"}):(a=aq[a])&&a.postMessage({yd:"checkMailbox"})}var bD=[];function bE(a,b,c,d,e){for(b>>>=0,bD.length=d/=2,c=e>>>0>>>3,e=0;e<d;e++)bD[e]=D[c+2*e]?D[c+2*e+1]:R()[c+2*e+1>>>0];return(b?aa[b]:cX[a])(...bD)}var bF=()=>{ah=0};function bG(a){a>>>=0,h?postMessage({yd:"cleanupThread",ee:a}):ar(aq[a])}function bH(a){}var bI=(a,b)=>{var c=a6[a];if(void 0===c)throw c=a4(a=cY(a)),c_(a),new a2(`${b} has unknown type ${c}`);return c},bJ=(a,b,c)=>{var d=[];return a=a.toWireType(d,c),d.length&&(P()[b>>>2>>>0]=bh(d)),a};function bK(a,b,c){return b>>>=0,c>>>=0,a=bg(a>>>0),bJ(b=bI(b,"emval::as"),c,a)}function bL(a,b){return b>>>=0,a=bg(a>>>0),(b=bI(b,"emval::as")).toWireType(null,a)}var bM=a=>{try{a()}catch(a){$(a)}},bN=0,bO=null,bP=0,bQ=[],bR={},bS={},bT=0,bU=null,bV=[];function bW(a){return function(a){if(!I){if(0===bN){var b,c,d,e=!1,f=!1;a((a=0)=>{if(!I&&(bP=a,e=!0,f)){bN=2,bM(()=>d2(bO)),"u">typeof MainLoop&&MainLoop.Md&&MainLoop.resume(),a=!1;try{var b,c=(b=cW[bS[b=O()[bO+8>>>2>>>0]]],--ah,b())}catch(b){c=b,a=!0}var d=!1;if(!bO){var g=bU;g&&(bU=null,(a?g.reject:g.resolve)(c),d=!0)}if(a&&!d)throw c}}),f=!0,e||(bN=1,c=(b=c0(65548))+12,P()[b>>>2>>>0]=c,P()[b+4>>>2>>>0]=c+65536,void 0===(d=bR[c=bQ[0]])&&(d=bT++,bR[c]=d,bS[d]=c),c=d,O()[b+8>>>2>>>0]=c,bO=b,"u">typeof MainLoop&&MainLoop.Md&&MainLoop.pause(),bM(()=>d0(bO)))}else 2===bN?(bN=0,bM(d3),c_(bO),bO=null,bV.forEach(bz)):$(`invalid state: ${bN}`);return bP}}(b=>{a().then(b)})}function bX(a){return a>>>=0,bW(async()=>bh(await bg(a)))}var bY=[];function bZ(a,b,c,d){return c>>>=0,d>>>=0,(a=bY[a>>>0])(null,b=bg(b>>>0),c,d)}var b$={},b_=a=>{var b=b$[a];return void 0===b?a4(a):b};function b0(a,b,c,d,e){return c>>>=0,d>>>=0,e>>>=0,(a=bY[a>>>0])(b=bg(b>>>0),b[c=b_(c)],d,e)}var b1=()=>"object"==typeof globalThis?globalThis:Function("return this")();function b2(a){return 0==(a>>>=0)?bh(b1()):(a=b_(a),bh(b1()[a]))}var b3=(a,b)=>Object.defineProperty(b,"name",{value:a});function b4(a,b,c){var d,e,f=(b=((a,b)=>{for(var c=Array(a),d=0;d<a;++d)c[d]=bI(P()[b+4*d>>>2>>>0],"parameter "+d);return c})(a,b>>>0)).shift();a--;var g=`return function (obj, func, destructorsRef, args) {
`,h=0,i=[];0===c&&i.push("obj");for(var j=["retType"],k=[f],l=0;l<a;++l)i.push("arg"+l),j.push("argType"+l),k.push(b[l]),g+=`  var arg${l} = argType${l}.readValueFromPointer(args${h?"+"+h:""});
`,h+=b[l].zd;return g+=`  var rv = ${1===c?"new func":"func.call"}(${i.join(", ")});
`,f.Qd||(j.push("emval_returnValue"),k.push(bJ),g+=`  return emval_returnValue(retType, destructorsRef, rv);
`),j.push(g+`};
`),a=(function(a){var b=Function;if(!(b instanceof Function))throw TypeError(`new_ called with constructor type ${typeof b} which is not a function`);var c=b3(b.name||"unknownFunctionName",function(){});return c.prototype=b.prototype,c=new c,(a=b.apply(c,a))instanceof Object?a:c})(j)(...k),d=b3(c=`methodCaller<(${b.map(a=>a.name).join(", ")}) => ${f.name}>`,a),e=bY.length,bY.push(d),e}function b5(a){return bh(b[a=b_(a>>>0)])}function b6(a,b){return b>>>=0,bh((a=bg(a>>>0))[b=bg(b)])}function b7(a){9<(a>>>=0)&&(be[a+1]+=1)}function b8(){return bh([])}function b9(a){a=bg(a>>>0);for(var b=Array(a.length),c=0;c<a.length;c++)b[c]=a[c];return bh(b)}function ca(a){return bh(b_(a>>>0))}function cb(){return bh({})}function cc(a){for(var b=bg(a>>>=0);b.length;){var c=b.pop();b.pop()(c)}bf(a)}function cd(a,b,c){b>>>=0,c>>>=0,a=bg(a>>>0),b=bg(b),c=bg(c),a[b]=c}function ce(a,b){return b>>>=0,bh(a=(a=bI(a>>>0,"_emval_take_value")).readValueFromPointer(b))}function cf(a,b){a=-0x20000000000000>a||0x20000000000000<a?0/0:Number(a),b>>>=0,a=new Date(1e3*a),O()[b>>>2>>>0]=a.getUTCSeconds(),O()[b+4>>>2>>>0]=a.getUTCMinutes(),O()[b+8>>>2>>>0]=a.getUTCHours(),O()[b+12>>>2>>>0]=a.getUTCDate(),O()[b+16>>>2>>>0]=a.getUTCMonth(),O()[b+20>>>2>>>0]=a.getUTCFullYear()-1900,O()[b+24>>>2>>>0]=a.getUTCDay(),a=(a.getTime()-Date.UTC(a.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,O()[b+28>>>2>>>0]=a}var cg=a=>a%4==0&&(a%100!=0||a%400==0),ch=[0,31,60,91,121,152,182,213,244,274,305,335],ci=[0,31,59,90,120,151,181,212,243,273,304,334];function cj(a,b){a=-0x20000000000000>a||0x20000000000000<a?0/0:Number(a),b>>>=0,a=new Date(1e3*a),O()[b>>>2>>>0]=a.getSeconds(),O()[b+4>>>2>>>0]=a.getMinutes(),O()[b+8>>>2>>>0]=a.getHours(),O()[b+12>>>2>>>0]=a.getDate(),O()[b+16>>>2>>>0]=a.getMonth(),O()[b+20>>>2>>>0]=a.getFullYear()-1900,O()[b+24>>>2>>>0]=a.getDay();var c=(cg(a.getFullYear())?ch:ci)[a.getMonth()]+a.getDate()-1|0;O()[b+28>>>2>>>0]=c,O()[b+36>>>2>>>0]=-60*a.getTimezoneOffset(),c=new Date(a.getFullYear(),6,1).getTimezoneOffset();var d=new Date(a.getFullYear(),0,1).getTimezoneOffset();a=0|(c!=d&&a.getTimezoneOffset()==Math.min(d,c)),O()[b+32>>>2>>>0]=a}function ck(a){a>>>=0;var b=new Date(O()[a+20>>>2>>>0]+1900,O()[a+16>>>2>>>0],O()[a+12>>>2>>>0],O()[a+8>>>2>>>0],O()[a+4>>>2>>>0],O()[a>>>2>>>0],0),c=O()[a+32>>>2>>>0],d=b.getTimezoneOffset(),e=new Date(b.getFullYear(),6,1).getTimezoneOffset(),f=new Date(b.getFullYear(),0,1).getTimezoneOffset(),g=Math.min(f,e);return 0>c?O()[a+32>>>2>>>0]=+(e!=f&&g==d):0<c!=(g==d)&&(e=Math.max(f,e),b.setTime(b.getTime()+6e4*((0<c?g:e)-d))),O()[a+24>>>2>>>0]=b.getDay(),c=(cg(b.getFullYear())?ch:ci)[b.getMonth()]+b.getDate()-1|0,O()[a+28>>>2>>>0]=c,O()[a>>>2>>>0]=b.getSeconds(),O()[a+4>>>2>>>0]=b.getMinutes(),O()[a+8>>>2>>>0]=b.getHours(),O()[a+12>>>2>>>0]=b.getDate(),O()[a+16>>>2>>>0]=b.getMonth(),O()[a+20>>>2>>>0]=b.getYear(),BigInt(isNaN(a=b.getTime())?-1:a/1e3)}function cl(a,b,c,d,e,f,g){return h?ai(16,1,a,b,c,d,e,f,g):-52}function cm(a,b,c,d,e,f){if(h)return ai(17,1,a,b,c,d,e,f)}var cn={},co=()=>performance.timeOrigin+performance.now();function cp(a,b){if(h)return ai(18,1,a,b);if(cn[a]&&(clearTimeout(cn[a].id),delete cn[a]),!b)return 0;var c=setTimeout(()=>{delete cn[a],bz(()=>c6(a,performance.timeOrigin+performance.now()))},b);return cn[a]={id:c,ke:b},0}function cq(a,b,c,d){a>>>=0,b>>>=0,c>>>=0,d>>>=0;var e=new Date().getFullYear(),f=new Date(e,0,1).getTimezoneOffset(),g=Math.max(f,e=new Date(e,6,1).getTimezoneOffset());P()[a>>>2>>>0]=60*g,O()[b>>>2>>>0]=+(f!=e),a=(b=a=>{var b=Math.abs(a);return`UTC${0<=a?"-":"+"}${String(Math.floor(b/60)).padStart(2,"0")}${String(b%60).padStart(2,"0")}`})(f),b=b(e),e<f?(aR(a,c,17),aR(b,d,17)):(aR(a,d,17),aR(b,c,17))}var cr=()=>Date.now();function cs(a,b,c){return 0<=a&&3>=a?(a=0===a?Date.now():performance.timeOrigin+performance.now(),D[c>>>0>>>3]=BigInt(Math.round(1e6*a)),0):28}var ct=[],cu=(a,b)=>{ct.length=0;for(var c;c=L()[a++>>>0];){var d=105!=c;b+=(d&=112!=c)&&b%8?4:0,ct.push(112==c?P()[b>>>2>>>0]:106==c?D[b>>>3]:105==c?O()[b>>>2>>>0]:R()[b>>>3>>>0]),b+=d?8:4}return ct};function cv(a,b,c){return a>>>=0,b=cu(b>>>0,c>>>0),aa[a](...b)}function cw(a,b,c){return a>>>=0,b=cu(b>>>0,c>>>0),aa[a](...b)}var cx=()=>{};function cy(a,b){return s(aN(a>>>0,b>>>0))}var cz=()=>{throw ah+=1,"unwind"};function cA(){return 0xffff0000}var cB=()=>navigator.hardwareConcurrency;function cC(){return $("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function cD(a){a>>>=0;var b=L().length;if(a<=b||0xffff0000<a)return!1;for(var c=1;4>=c;c*=2){var d=b*(1+.2/c);d=Math.min(d,a+0x6000000);a:{d=(Math.min(0xffff0000,65536*Math.ceil(Math.max(a,d)/65536))-t.buffer.byteLength+65535)/65536|0;try{t.grow(d),U();var e=1;break a}catch{}e=void 0}if(e)return!0}return!1}var cE=()=>($("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),cF={},cG=a=>{a.forEach(a=>{var b=cE();b&&(cF[b]=a)})};function cH(){var a=Error().stack.toString().split(`
`);return"Error"==a[0]&&a.shift(),cG(a),cF.Kd=cE(),cF.ae=a,cF.Kd}function cI(a,b,c){if(a>>>=0,b>>>=0,cF.Kd==a)var d=cF.ae;else"Error"==(d=Error().stack.toString().split(`
`))[0]&&d.shift(),cG(d);for(var e=3;d[e]&&cE()!=a;)++e;for(a=0;a<c&&d[a+e];++a)O()[b+4*a>>>2>>>0]=cE();return a}var cJ,cK={},cL=()=>{if(!cJ){var a,b={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:("object"==typeof navigator&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(a in cK)void 0===cK[a]?delete b[a]:b[a]=cK[a];var c=[];for(a in b)c.push(`${a}=${b[a]}`);cJ=c}return cJ};function cM(a,b){if(h)return ai(19,1,a,b);a>>>=0,b>>>=0;var c=0;return cL().forEach((d,e)=>{var f=b+c;for(e=P()[a+4*e>>>2>>>0]=f,f=0;f<d.length;++f)K()[e++>>>0]=d.charCodeAt(f);K()[e>>>0]=0,c+=d.length+1}),0}function cN(a,b){if(h)return ai(20,1,a,b);a>>>=0,b>>>=0;var c=cL();P()[a>>>2>>>0]=c.length;var d=0;return c.forEach(a=>d+=a.length+1),P()[b>>>2>>>0]=d,0}function cO(a){return h?ai(21,1,a):52}function cP(a,b,c,d){return h?ai(22,1,a,b,c,d):52}function cQ(a,b,c,d){return h?ai(23,1,a,b,c,d):70}var cR=[null,[],[]];function cS(a,b,c,d){if(h)return ai(24,1,a,b,c,d);b>>>=0,c>>>=0,d>>>=0;for(var e=0,f=0;f<c;f++){var g=P()[b>>>2>>>0],i=P()[b+4>>>2>>>0];b+=8;for(var j=0;j<i;j++){var k=L()[g+j>>>0],l=cR[a];0===k||10===k?((1===a?r:s)(aM(l)),l.length=0):l.push(k)}e+=i}return P()[d>>>2>>>0]=e,0}function cT(a){return a>>>0}h||function(){for(var a=b.numThreads-1;a--;)au();af.unshift(()=>{var a;X++,a=()=>Z(),h?a():Promise.all(am.map(at)).then(a)})}();for(var cU=Array(256),cV=0;256>cV;++cV)cU[cV]=String.fromCharCode(cV);a1=cU,a2=b.BindingError=class extends Error{constructor(a){super(a),this.name="BindingError"}},b.InternalError=class extends Error{constructor(a){super(a),this.name="InternalError"}},be.push(0,1,void 0,1,null,1,!0,1,!1,1),b.count_emval_handles=()=>be.length/2-5-bd.length;var cW,cX=[aj,ak,aJ,aO,aP,aS,aT,aU,aV,aW,aX,aY,aZ,a$,a_,a0,cl,cm,cp,cM,cN,cO,cP,cQ,cS];!async function(){function c(a,b){var c,d,e;return cW=a.exports,c=cW=function(){var a={};for(let[b,c]of Object.entries(cW))a[b]="function"==typeof c?(...a)=>{bQ.push(b);try{return c(...a)}finally{I||(bQ.pop(),bO&&1===bN&&0===bQ.length&&(bN=0,ah+=1,bM(d1),"u">typeof Fibers&&Fibers.le()))}}:c;return a}(),d=a=>b=>a(b)>>>0,e=a=>()=>a()>>>0,(c=Object.assign({},c)).Cb=d(c.Cb),c.fc=e(c.fc),c.ic=d(c.ic),c.vc=d(c.vc),c.wc=e(c.wc),c.Ac=d(c.Ac),cW=c,ap.push(cW.jc),u=b,Z(),cW}X++;var e=_();if(b.instantiateWasm)return new Promise(a=>{b.instantiateWasm(e,(b,d)=>{c(b,d),a(b.exports)})});if(h)return new Promise(a=>{S=b=>{a(c(new WebAssembly.Instance(b,_()),b))}});W??=b.locateFile?b.locateFile?b.locateFile("ort-wasm-simd-threaded.jsep.wasm",o):o+"ort-wasm-simd-threaded.jsep.wasm":new a.U(a.r(36444)).href;try{var f=await async function(a){if(!H&&"function"==typeof WebAssembly.instantiateStreaming&&!J(W))try{var b=fetch(W,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(b,a)}catch(a){s(`wasm streaming compile failed: ${a}`),s("falling back to ArrayBuffer instantiation")}return async function(a,b){try{var c=await async function(a){if(!H)try{var b=await k(a);return new Uint8Array(b)}catch{}if(a==W&&H)a=new Uint8Array(H);else{if(!l)throw"both async and sync fetching of the wasm failed";a=l(a)}return a}(a);return await WebAssembly.instantiate(c,b)}catch(a){s(`failed to asynchronously prepare wasm: ${a}`),$(a)}}(W,a)}(e);return c(f.instance,f.module)}catch(a){return d(a),Promise.reject(a)}}();var cY=a=>(cY=cW.Cb)(a),cZ=()=>(cZ=cW.Db)();b._OrtInit=(a,c)=>(b._OrtInit=cW.Eb)(a,c),b._OrtGetLastError=(a,c)=>(b._OrtGetLastError=cW.Fb)(a,c),b._OrtCreateSessionOptions=(a,c,d,e,f,g,h,i,j,k)=>(b._OrtCreateSessionOptions=cW.Gb)(a,c,d,e,f,g,h,i,j,k),b._OrtAppendExecutionProvider=(a,c)=>(b._OrtAppendExecutionProvider=cW.Hb)(a,c),b._OrtAddFreeDimensionOverride=(a,c,d)=>(b._OrtAddFreeDimensionOverride=cW.Ib)(a,c,d),b._OrtAddSessionConfigEntry=(a,c,d)=>(b._OrtAddSessionConfigEntry=cW.Jb)(a,c,d),b._OrtReleaseSessionOptions=a=>(b._OrtReleaseSessionOptions=cW.Kb)(a),b._OrtCreateSession=(a,c,d)=>(b._OrtCreateSession=cW.Lb)(a,c,d),b._OrtReleaseSession=a=>(b._OrtReleaseSession=cW.Mb)(a),b._OrtGetInputOutputCount=(a,c,d)=>(b._OrtGetInputOutputCount=cW.Nb)(a,c,d),b._OrtGetInputName=(a,c)=>(b._OrtGetInputName=cW.Ob)(a,c),b._OrtGetOutputName=(a,c)=>(b._OrtGetOutputName=cW.Pb)(a,c),b._OrtFree=a=>(b._OrtFree=cW.Qb)(a),b._OrtCreateTensor=(a,c,d,e,f,g)=>(b._OrtCreateTensor=cW.Rb)(a,c,d,e,f,g),b._OrtGetTensorData=(a,c,d,e,f)=>(b._OrtGetTensorData=cW.Sb)(a,c,d,e,f),b._OrtReleaseTensor=a=>(b._OrtReleaseTensor=cW.Tb)(a),b._OrtCreateRunOptions=(a,c,d,e)=>(b._OrtCreateRunOptions=cW.Ub)(a,c,d,e),b._OrtAddRunConfigEntry=(a,c,d)=>(b._OrtAddRunConfigEntry=cW.Vb)(a,c,d),b._OrtReleaseRunOptions=a=>(b._OrtReleaseRunOptions=cW.Wb)(a),b._OrtCreateBinding=a=>(b._OrtCreateBinding=cW.Xb)(a),b._OrtBindInput=(a,c,d)=>(b._OrtBindInput=cW.Yb)(a,c,d),b._OrtBindOutput=(a,c,d,e)=>(b._OrtBindOutput=cW.Zb)(a,c,d,e),b._OrtClearBoundOutputs=a=>(b._OrtClearBoundOutputs=cW._b)(a),b._OrtReleaseBinding=a=>(b._OrtReleaseBinding=cW.$b)(a),b._OrtRunWithBinding=(a,c,d,e,f)=>(b._OrtRunWithBinding=cW.ac)(a,c,d,e,f),b._OrtRun=(a,c,d,e,f,g,h,i)=>(b._OrtRun=cW.bc)(a,c,d,e,f,g,h,i),b._OrtEndProfiling=a=>(b._OrtEndProfiling=cW.cc)(a),b._JsepOutput=(a,c,d)=>(b._JsepOutput=cW.dc)(a,c,d),b._JsepGetNodeName=a=>(b._JsepGetNodeName=cW.ec)(a);var c$=()=>(c$=cW.fc)(),c_=b._free=a=>(c_=b._free=cW.gc)(a),c0=b._malloc=a=>(c0=b._malloc=cW.ic)(a),c1=(a,b,c,d,e,f)=>(c1=cW.kc)(a,b,c,d,e,f),c2=()=>(c2=cW.lc)(),c3=(a,b,c,d,e)=>(c3=cW.mc)(a,b,c,d,e),c4=a=>(c4=cW.nc)(a),c5=a=>(c5=cW.oc)(a),c6=(a,b)=>(c6=cW.pc)(a,b),c7=()=>(c7=cW.qc)(),c8=(a,b)=>(c8=cW.rc)(a,b),c9=a=>(c9=cW.sc)(a),da=(a,b)=>(da=cW.tc)(a,b),db=a=>(db=cW.uc)(a),dc=a=>(dc=cW.vc)(a),dd=()=>(dd=cW.wc)(),de=a=>(de=cW.xc)(a),df=a=>(df=cW.yc)(a),dg=(a,b,c)=>(dg=cW.zc)(a,b,c),dh=a=>(dh=cW.Ac)(a),di=b.dynCall_iii=(a,c,d)=>(di=b.dynCall_iii=cW.Bc)(a,c,d),dj=b.dynCall_vi=(a,c)=>(dj=b.dynCall_vi=cW.Cc)(a,c),dk=b.dynCall_ii=(a,c)=>(dk=b.dynCall_ii=cW.Dc)(a,c),dl=b.dynCall_vii=(a,c,d)=>(dl=b.dynCall_vii=cW.Ec)(a,c,d),dm=b.dynCall_iiii=(a,c,d,e)=>(dm=b.dynCall_iiii=cW.Fc)(a,c,d,e),dn=b.dynCall_viii=(a,c,d,e)=>(dn=b.dynCall_viii=cW.Gc)(a,c,d,e),dp=b.dynCall_iiiii=(a,c,d,e,f)=>(dp=b.dynCall_iiiii=cW.Hc)(a,c,d,e,f),dq=b.dynCall_viiii=(a,c,d,e,f)=>(dq=b.dynCall_viiii=cW.Ic)(a,c,d,e,f),dr=b.dynCall_viiiiii=(a,c,d,e,f,g,h)=>(dr=b.dynCall_viiiiii=cW.Jc)(a,c,d,e,f,g,h),ds=b.dynCall_viiiiiii=(a,c,d,e,f,g,h,i)=>(ds=b.dynCall_viiiiiii=cW.Kc)(a,c,d,e,f,g,h,i),dt=b.dynCall_ji=(a,c)=>(dt=b.dynCall_ji=cW.Lc)(a,c),du=b.dynCall_v=a=>(du=b.dynCall_v=cW.Mc)(a),dv=b.dynCall_viiiii=(a,c,d,e,f,g)=>(dv=b.dynCall_viiiii=cW.Nc)(a,c,d,e,f,g),dw=b.dynCall_i=a=>(dw=b.dynCall_i=cW.Oc)(a),dx=b.dynCall_fii=(a,c,d)=>(dx=b.dynCall_fii=cW.Pc)(a,c,d),dy=b.dynCall_viiiiiiii=(a,c,d,e,f,g,h,i,j)=>(dy=b.dynCall_viiiiiiii=cW.Qc)(a,c,d,e,f,g,h,i,j),dz=b.dynCall_viiiiiiiiii=(a,c,d,e,f,g,h,i,j,k,l)=>(dz=b.dynCall_viiiiiiiiii=cW.Rc)(a,c,d,e,f,g,h,i,j,k,l),dA=b.dynCall_jiii=(a,c,d,e)=>(dA=b.dynCall_jiii=cW.Sc)(a,c,d,e),dB=b.dynCall_dii=(a,c,d)=>(dB=b.dynCall_dii=cW.Tc)(a,c,d),dC=b.dynCall_viiiiiiiii=(a,c,d,e,f,g,h,i,j,k)=>(dC=b.dynCall_viiiiiiiii=cW.Uc)(a,c,d,e,f,g,h,i,j,k),dD=b.dynCall_viiiiiiiiiii=(a,c,d,e,f,g,h,i,j,k,l,m)=>(dD=b.dynCall_viiiiiiiiiii=cW.Vc)(a,c,d,e,f,g,h,i,j,k,l,m),dE=b.dynCall_iiiiii=(a,c,d,e,f,g)=>(dE=b.dynCall_iiiiii=cW.Wc)(a,c,d,e,f,g),dF=b.dynCall_iij=(a,c,d)=>(dF=b.dynCall_iij=cW.Xc)(a,c,d),dG=b.dynCall_iiiiiiiiii=(a,c,d,e,f,g,h,i,j,k)=>(dG=b.dynCall_iiiiiiiiii=cW.Yc)(a,c,d,e,f,g,h,i,j,k),dH=b.dynCall_iiiiiiiiiii=(a,c,d,e,f,g,h,i,j,k,l)=>(dH=b.dynCall_iiiiiiiiiii=cW.Zc)(a,c,d,e,f,g,h,i,j,k,l),dI=b.dynCall_vij=(a,c,d)=>(dI=b.dynCall_vij=cW._c)(a,c,d),dJ=b.dynCall_iiif=(a,c,d,e)=>(dJ=b.dynCall_iiif=cW.$c)(a,c,d,e),dK=b.dynCall_iiij=(a,c,d,e)=>(dK=b.dynCall_iiij=cW.ad)(a,c,d,e),dL=b.dynCall_fiii=(a,c,d,e)=>(dL=b.dynCall_fiii=cW.bd)(a,c,d,e),dM=b.dynCall_viiiiiiiiiiiii=(a,c,d,e,f,g,h,i,j,k,l,m,n,o)=>(dM=b.dynCall_viiiiiiiiiiiii=cW.cd)(a,c,d,e,f,g,h,i,j,k,l,m,n,o),dN=b.dynCall_vjiii=(a,c,d,e,f)=>(dN=b.dynCall_vjiii=cW.dd)(a,c,d,e,f),dO=b.dynCall_vif=(a,c,d)=>(dO=b.dynCall_vif=cW.ed)(a,c,d),dP=b.dynCall_iiiiiii=(a,c,d,e,f,g,h)=>(dP=b.dynCall_iiiiiii=cW.fd)(a,c,d,e,f,g,h),dQ=b.dynCall_iiiij=(a,c,d,e,f)=>(dQ=b.dynCall_iiiij=cW.gd)(a,c,d,e,f),dR=b.dynCall_iiiiiiii=(a,c,d,e,f,g,h,i)=>(dR=b.dynCall_iiiiiiii=cW.hd)(a,c,d,e,f,g,h,i),dS=b.dynCall_viiiiiiiiiiii=(a,c,d,e,f,g,h,i,j,k,l,m,n)=>(dS=b.dynCall_viiiiiiiiiiii=cW.id)(a,c,d,e,f,g,h,i,j,k,l,m,n),dT=b.dynCall_diii=(a,c,d,e)=>(dT=b.dynCall_diii=cW.jd)(a,c,d,e),dU=b.dynCall_jiiii=(a,c,d,e,f)=>(dU=b.dynCall_jiiii=cW.kd)(a,c,d,e,f),dV=b.dynCall_viiij=(a,c,d,e,f)=>(dV=b.dynCall_viiij=cW.ld)(a,c,d,e,f),dW=b.dynCall_fiiii=(a,c,d,e,f)=>(dW=b.dynCall_fiiii=cW.md)(a,c,d,e,f),dX=b.dynCall_viiif=(a,c,d,e,f)=>(dX=b.dynCall_viiif=cW.nd)(a,c,d,e,f),dY=b.dynCall_diiii=(a,c,d,e,f)=>(dY=b.dynCall_diiii=cW.od)(a,c,d,e,f),dZ=b.dynCall_viiid=(a,c,d,e,f)=>(dZ=b.dynCall_viiid=cW.pd)(a,c,d,e,f),d$=b.dynCall_iiiijii=(a,c,d,e,f,g,h)=>(d$=b.dynCall_iiiijii=cW.qd)(a,c,d,e,f,g,h),d_=b.dynCall_iiiiiij=(a,c,d,e,f,g,h)=>(d_=b.dynCall_iiiiiij=cW.rd)(a,c,d,e,f,g,h),d0=a=>(d0=cW.sd)(a),d1=()=>(d1=cW.td)(),d2=a=>(d2=cW.ud)(a),d3=()=>(d3=cW.vd)();function d4(a,b,c){var d=dd();try{dl(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function d5(a,b,c){var d=dd();try{return di(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function d6(a,b){var c=dd();try{dj(a,b)}catch(a){if(db(c),a!==a+0)throw a;c8(1,0)}}function d7(a,b){var c=dd();try{return dk(a,b)}catch(a){if(db(c),a!==a+0)throw a;c8(1,0)}}function d8(a,b,c,d){var e=dd();try{return dm(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function d9(a,b,c,d,e){var f=dd();try{dq(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function ea(a,b,c,d,e){var f=dd();try{return dp(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eb(a,b,c,d){var e=dd();try{dn(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function ec(a,b,c,d,e,f,g){var h=dd();try{return dP(a,b,c,d,e,f,g)}catch(a){if(db(h),a!==a+0)throw a;c8(1,0)}}function ed(a){var b=dd();try{du(a)}catch(a){if(db(b),a!==a+0)throw a;c8(1,0)}}function ee(a,b,c){var d=dd();try{return dF(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function ef(a,b,c,d,e,f){var g=dd();try{dv(a,b,c,d,e,f)}catch(a){if(db(g),a!==a+0)throw a;c8(1,0)}}function eg(a,b,c){var d=dd();try{dI(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function eh(a,b,c,d,e,f,g){var h=dd();try{dr(a,b,c,d,e,f,g)}catch(a){if(db(h),a!==a+0)throw a;c8(1,0)}}function ei(a,b,c,d,e,f,g,h){var i=dd();try{ds(a,b,c,d,e,f,g,h)}catch(a){if(db(i),a!==a+0)throw a;c8(1,0)}}function ej(a,b,c,d,e,f){var g=dd();try{return dE(a,b,c,d,e,f)}catch(a){if(db(g),a!==a+0)throw a;c8(1,0)}}function ek(a,b,c,d,e,f,g,h){var i=dd();try{return dR(a,b,c,d,e,f,g,h)}catch(a){if(db(i),a!==a+0)throw a;c8(1,0)}}function el(a,b,c,d,e,f,g,h,i,j){var k=dd();try{dC(a,b,c,d,e,f,g,h,i,j)}catch(a){if(db(k),a!==a+0)throw a;c8(1,0)}}function em(a,b,c,d,e,f,g,h,i){var j=dd();try{dy(a,b,c,d,e,f,g,h,i)}catch(a){if(db(j),a!==a+0)throw a;c8(1,0)}}function en(a){var b=dd();try{return dw(a)}catch(a){if(db(b),a!==a+0)throw a;c8(1,0)}}function eo(a,b,c,d,e,f,g,h,i,j){var k=dd();try{return dG(a,b,c,d,e,f,g,h,i,j)}catch(a){if(db(k),a!==a+0)throw a;c8(1,0)}}function ep(a,b,c){var d=dd();try{return dx(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function eq(a,b,c,d){var e=dd();try{return dA(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;return c8(1,0),0n}}function er(a,b,c){var d=dd();try{return dB(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function es(a,b,c,d,e,f,g,h,i,j,k,l){var m=dd();try{dD(a,b,c,d,e,f,g,h,i,j,k,l)}catch(a){if(db(m),a!==a+0)throw a;c8(1,0)}}function et(a,b,c,d,e,f,g,h,i,j,k){var l=dd();try{dz(a,b,c,d,e,f,g,h,i,j,k)}catch(a){if(db(l),a!==a+0)throw a;c8(1,0)}}function eu(a,b,c,d,e,f,g,h,i,j,k){var l=dd();try{return dH(a,b,c,d,e,f,g,h,i,j,k)}catch(a){if(db(l),a!==a+0)throw a;c8(1,0)}}function ev(a,b,c,d){var e=dd();try{return dJ(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function ew(a,b,c,d){var e=dd();try{return dK(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function ex(a,b,c,d){var e=dd();try{return dL(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function ey(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var o=dd();try{dM(a,b,c,d,e,f,g,h,i,j,k,l,m,n)}catch(a){if(db(o),a!==a+0)throw a;c8(1,0)}}function ez(a,b,c,d,e){var f=dd();try{dN(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eA(a,b,c){var d=dd();try{dO(a,b,c)}catch(a){if(db(d),a!==a+0)throw a;c8(1,0)}}function eB(a,b){var c=dd();try{return dt(a,b)}catch(a){if(db(c),a!==a+0)throw a;return c8(1,0),0n}}function eC(a,b,c,d,e){var f=dd();try{return dQ(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eD(a,b,c,d,e,f,g,h,i,j,k,l,m){var n=dd();try{dS(a,b,c,d,e,f,g,h,i,j,k,l,m)}catch(a){if(db(n),a!==a+0)throw a;c8(1,0)}}function eE(a,b,c,d){var e=dd();try{return dT(a,b,c,d)}catch(a){if(db(e),a!==a+0)throw a;c8(1,0)}}function eF(a,b,c,d,e){var f=dd();try{return dU(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;return c8(1,0),0n}}function eG(a,b,c,d,e){var f=dd();try{dV(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eH(a,b,c,d,e){var f=dd();try{return dW(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eI(a,b,c,d,e){var f=dd();try{dX(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eJ(a,b,c,d,e){var f=dd();try{return dY(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eK(a,b,c,d,e){var f=dd();try{dZ(a,b,c,d,e)}catch(a){if(db(f),a!==a+0)throw a;c8(1,0)}}function eL(a,b,c,d,e,f,g){var h=dd();try{return d$(a,b,c,d,e,f,g)}catch(a){if(db(h),a!==a+0)throw a;c8(1,0)}}function eM(a,b,c,d,e,f,g){var h=dd();try{return d_(a,b,c,d,e,f,g)}catch(a){if(db(h),a!==a+0)throw a;c8(1,0)}}return b.stackSave=()=>dd(),b.stackRestore=a=>db(a),b.stackAlloc=a=>dc(a),b.setValue=function(a,b,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":K()[a>>>0]=b;break;case"i16":M()[a>>>1>>>0]=b;break;case"i32":O()[a>>>2>>>0]=b;break;case"i64":D[a>>>3]=BigInt(b);break;case"float":Q()[a>>>2>>>0]=b;break;case"double":R()[a>>>3>>>0]=b;break;case"*":P()[a>>>2>>>0]=b;break;default:$(`invalid type for setValue: ${c}`)}},b.getValue=function(a,b="i8"){switch(b.endsWith("*")&&(b="*"),b){case"i1":case"i8":return K()[a>>>0];case"i16":return M()[a>>>1>>>0];case"i32":return O()[a>>>2>>>0];case"i64":return D[a>>>3];case"float":return Q()[a>>>2>>>0];case"double":return R()[a>>>3>>>0];case"*":return P()[a>>>2>>>0];default:$(`invalid type for getValue: ${b}`)}},b.UTF8ToString=aN,b.stringToUTF8=aR,b.lengthBytesUTF8=aQ,function a(){if(0<X)Y=a;else if(h)c(b),V();else{for(;0<af.length;)af.shift()(b);0<X?Y=a:(b.calledRun=!0,I||(V(),c(b)))}}(),b.PTR_SIZE=4,e},globalThis.self?.name?.startsWith("em-pthread")&&ao()}),fc=M(()=>{ah(),aq=typeof location>"u"?void 0:location.origin,ar=G.url?.startsWith("file:")?new URL(new a.U(a.r(66857)).href,aq).href:G.url,as=()=>{if(ar&&!ar.startsWith("blob:"))return ar.substring(0,ar.lastIndexOf("/")+1)},at=(a,b)=>{try{let c=b??ar;return(c?new URL(a,c):new URL(a)).origin===aq}catch{return!1}},au=async a=>{let b=await (await fetch(a,{credentials:"same-origin"})).blob();return URL.createObjectURL(b)},av=(al(),O(ai)).default,aw=async()=>{if(!ar)throw Error("Failed to load proxy worker: cannot determine the script source URL.");if(at(ar))return[void 0,av()];let a=await au(ar);return[a,av(a)]},ax=(fb(),O(am)).default,ay=async(a,b,c)=>{if(!a&&!b&&ax&&ar&&at(ar))return[void 0,ax];{let d,e,f="ort-wasm-simd-threaded.jsep.mjs",g=a??((a,b)=>{let c=b??ar;try{return(c?new URL(a,c):new URL(a)).href}catch{return}})(f,b),h=c&&g&&!at(g,b),i=h?await au(g):g??(d=f,e=b,`${e??"./"}${d}`);return[h?i:void 0,await (async a=>(await import(a)).default)(i)]}}}),fd=M(()=>{fc(),aA=!1,aB=!1,aC=!1,aD=async a=>{if(aA)return Promise.resolve();if(aB)throw Error("multiple calls to 'initializeWebAssembly()' detected.");if(aC)throw Error("previous call to 'initializeWebAssembly()' failed.");aB=!0;let b=a.initTimeout,c=a.numThreads;if(!(()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}})())throw Error("WebAssembly SIMD is not supported in the current environment.");let d=(()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return"u">typeof MessageChannel&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}})();c>1&&!d&&("u">typeof self&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+c+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),a.numThreads=c=1);let e=a.wasmPaths,f="string"==typeof e?e:void 0,g=e?.mjs,h=g?.href??g,i=e?.wasm,j=i?.href??i,k=a.wasmBinary,[l,m]=await ay(h,f,c>1),n=!1,o=[];if(b>0&&o.push(new Promise(a=>{setTimeout(()=>{n=!0,a()},b)})),o.push(new Promise((a,b)=>{let d={numThreads:c};if(k)d.wasmBinary=k;else if(j||f)d.locateFile=a=>j??f+a;else if(h&&0!==h.indexOf("blob:"))d.locateFile=a=>new URL(a,h).href;else if(l){let a=as();a&&(d.locateFile=b=>a+b)}m(d).then(b=>{aB=!1,aA=!0,az=b,a(),l&&URL.revokeObjectURL(l)},a=>{aB=!1,aC=!0,b(a)})})),await Promise.race(o),n)throw Error(`WebAssembly backend initializing failed due to timeout: ${b}ms`)},aE=()=>{if(aA&&az)return az;throw Error("WebAssembly is not initialized yet.")}}),fe=M(()=>{fd(),aF=(a,b)=>{let c=aE(),d=c.lengthBytesUTF8(a)+1,e=c._malloc(d);return c.stringToUTF8(a,e,d),b.push(e),e},aG=(a,b,c,d)=>{if("object"==typeof a&&null!==a){if(c.has(a))throw Error("Circular reference in options");c.add(a)}Object.entries(a).forEach(([a,e])=>{let f=b?b+a:a;if("object"==typeof e)aG(e,f+".",c,d);else if("string"==typeof e||"number"==typeof e)d(f,e.toString());else if("boolean"==typeof e)d(f,e?"1":"0");else throw Error(`Can't handle extra config type: ${typeof e}`)})},aH=a=>{let b=aE(),c=b.stackSave();try{let c=b.PTR_SIZE,d=b.stackAlloc(2*c);b._OrtGetLastError(d,d+c);let e=Number(b.getValue(d,4===c?"i32":"i64")),f=b.getValue(d+c,"*"),g=f?b.UTF8ToString(f):"";throw Error(`${a} ERROR_CODE: ${e}, ERROR_MESSAGE: ${g}`)}finally{b.stackRestore(c)}}}),ff=M(()=>{fd(),fe(),aI=a=>{let b=aE(),c=0,d=[],e=a||{};try{if(a?.logSeverityLevel===void 0)e.logSeverityLevel=2;else if("number"!=typeof a.logSeverityLevel||!Number.isInteger(a.logSeverityLevel)||a.logSeverityLevel<0||a.logSeverityLevel>4)throw Error(`log serverity level is not valid: ${a.logSeverityLevel}`);if(a?.logVerbosityLevel===void 0)e.logVerbosityLevel=0;else if("number"!=typeof a.logVerbosityLevel||!Number.isInteger(a.logVerbosityLevel))throw Error(`log verbosity level is not valid: ${a.logVerbosityLevel}`);a?.terminate===void 0&&(e.terminate=!1);let f=0;return a?.tag!==void 0&&(f=aF(a.tag,d)),c=b._OrtCreateRunOptions(e.logSeverityLevel,e.logVerbosityLevel,!!e.terminate,f),0===c&&aH("Can't create run options."),a?.extra!==void 0&&aG(a.extra,"",new WeakSet,(a,e)=>{let f=aF(a,d),g=aF(e,d);0!==b._OrtAddRunConfigEntry(c,f,g)&&aH(`Can't set a run config entry: ${a} - ${e}.`)}),[c,d]}catch(a){throw 0!==c&&b._OrtReleaseRunOptions(c),d.forEach(a=>b._free(a)),a}}}),fg=M(()=>{fd(),fe(),aJ=a=>{var b;let c,d=aE(),e=0,f=[],g=a||{};(b=g).extra||(b.extra={}),b.extra.session||(b.extra.session={}),(c=b.extra.session).use_ort_model_bytes_directly||(c.use_ort_model_bytes_directly="1"),b.executionProviders&&b.executionProviders.some(a=>("string"==typeof a?a:a.name)==="webgpu")&&(b.enableMemPattern=!1);try{let a=(a=>{switch(a){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw Error(`unsupported graph optimization level: ${a}`)}})(g.graphOptimizationLevel??"all"),b=(a=>{switch(a){case"sequential":return 0;case"parallel":return 1;default:throw Error(`unsupported execution mode: ${a}`)}})(g.executionMode??"sequential"),c="string"==typeof g.logId?aF(g.logId,f):0,h=g.logSeverityLevel??2;if(!Number.isInteger(h)||h<0||h>4)throw Error(`log serverity level is not valid: ${h}`);let i=g.logVerbosityLevel??0;if(!Number.isInteger(i)||i<0||i>4)throw Error(`log verbosity level is not valid: ${i}`);let j="string"==typeof g.optimizedModelFilePath?aF(g.optimizedModelFilePath,f):0;if(e=d._OrtCreateSessionOptions(a,!!g.enableCpuMemArena,!!g.enableMemPattern,b,!!g.enableProfiling,0,c,h,i,j),0===e&&aH("Can't create session options."),g.executionProviders&&((a,b,c)=>{for(let d of b){let b="string"==typeof d?d:d.name;switch(b){case"webnn":if(b="WEBNN","string"!=typeof d){let b=d?.deviceType;if(b){let d=aF("deviceType",c),e=aF(b,c);0!==aE()._OrtAddSessionConfigEntry(a,d,e)&&aH(`Can't set a session config entry: 'deviceType' - ${b}.`)}}break;case"webgpu":if(b="JS","string"!=typeof d&&d?.preferredLayout){if("NCHW"!==d.preferredLayout&&"NHWC"!==d.preferredLayout)throw Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${d.preferredLayout}`);let b=aF("preferredLayout",c),e=aF(d.preferredLayout,c);0!==aE()._OrtAddSessionConfigEntry(a,b,e)&&aH(`Can't set a session config entry: 'preferredLayout' - ${d.preferredLayout}.`)}break;case"wasm":case"cpu":continue;default:throw Error(`not supported execution provider: ${b}`)}let e=aF(b,c);0!==aE()._OrtAppendExecutionProvider(a,e)&&aH(`Can't append execution provider: ${b}.`)}})(e,g.executionProviders,f),void 0!==g.enableGraphCapture){if("boolean"!=typeof g.enableGraphCapture)throw Error(`enableGraphCapture must be a boolean value: ${g.enableGraphCapture}`);let a=aF("enableGraphCapture",f),b=aF(g.enableGraphCapture.toString(),f);0!==d._OrtAddSessionConfigEntry(e,a,b)&&aH(`Can't set a session config entry: 'enableGraphCapture' - ${g.enableGraphCapture}.`)}if(g.freeDimensionOverrides)for(let[a,b]of Object.entries(g.freeDimensionOverrides)){if("string"!=typeof a)throw Error(`free dimension override name must be a string: ${a}`);if("number"!=typeof b||!Number.isInteger(b)||b<0)throw Error(`free dimension override value must be a non-negative integer: ${b}`);let c=aF(a,f);0!==d._OrtAddFreeDimensionOverride(e,c,b)&&aH(`Can't set a free dimension override: ${a} - ${b}.`)}return void 0!==g.extra&&aG(g.extra,"",new WeakSet,(a,b)=>{let c=aF(a,f),g=aF(b,f);0!==d._OrtAddSessionConfigEntry(e,c,g)&&aH(`Can't set a session config entry: ${a} - ${b}.`)}),[e,f]}catch(a){throw 0!==e&&0!==d._OrtReleaseSessionOptions(e)&&aH("Can't release session options."),f.forEach(a=>d._free(a)),a}}}),fh=M(()=>{aK=a=>{switch(a){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw Error(`unsupported data type: ${a}`)}},aL=a=>{switch(a){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw Error(`unsupported data type: ${a}`)}},aM=(a,b)=>{let c=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][a],d="number"==typeof b?b:b.reduce((a,b)=>a*b,1);return c>0?Math.ceil(d*c):void 0},aN=a=>{switch(a){case"float16":return"u">typeof Float16Array&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":case"bool":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw Error(`unsupported type: ${a}`)}},aO=a=>{switch(a){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw Error(`unsupported logging level: ${a}`)}},aP=a=>"float32"===a||"float16"===a||"int32"===a||"int64"===a||"uint32"===a||"uint8"===a||"bool"===a||"uint4"===a||"int4"===a,aQ=a=>"float32"===a||"float16"===a||"int32"===a||"int64"===a||"uint32"===a||"uint64"===a||"int8"===a||"uint8"===a||"bool"===a||"uint4"===a||"int4"===a,aR=a=>{switch(a){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw Error(`unsupported data location: ${a}`)}}}),fi=M(()=>{ah(),aS=async a=>{if("string"!=typeof a)return a instanceof Blob?new Uint8Array(await a.arrayBuffer()):a instanceof Uint8Array?a:new Uint8Array(a);{let b=await fetch(a);if(!b.ok)throw Error(`failed to load external data file: ${a}`);let c=b.headers.get("Content-Length"),d=c?parseInt(c,10):0;if(d<0x40000000)return new Uint8Array(await b.arrayBuffer());{if(!b.body)throw Error(`failed to load external data file: ${a}, no response body.`);let c=b.body.getReader(),e;try{e=new ArrayBuffer(d)}catch(a){if(a instanceof RangeError){let a=Math.ceil(d/65536);e=new WebAssembly.Memory({initial:a,maximum:a}).buffer}else throw a}let f=0;for(;;){let{done:a,value:b}=await c.read();if(a)break;let d=b.byteLength;new Uint8Array(e,f,d).set(b),f+=d}return new Uint8Array(e,0,d)}}}}),fj=M(()=>{fh(),aT=["V","I","W","E","F"],aW=(a,b)=>{aU=a,aV=b},aX=(...a)=>{aV&&((a,b)=>{var c,d;let e=aO(a);e>=aO(aU)&&(c=e,d="function"==typeof b?b():b,console.log(`[${aT[c]},${new Date().toISOString()}]${d}`))})(...a)}}),fk=M(()=>{fh(),aY=(a,b)=>new(aN(b))(a)}),fl=M(()=>{}),fm=M(()=>{fj(),fl(),aZ=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[0xc00000,10],[0x1000000,10],[0x1900000,15],[0x2000000,22],[0x2a30000,2],[0x3840000,6],[0x4000000,6],[0x8000000,6],[0xa000000,6]]),a$=[],a_=a=>16*Math.ceil(Number(a)/16),a0=1,a1=()=>a0++,a2=async(a,b,c,d)=>{let e=a_(c),f=a.device.createBuffer({size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let g=a.getCommandEncoder();a.endComputePass(),g.copyBufferToBuffer(b,0,f,0,e),a.flush(),await f.mapAsync(GPUMapMode.READ);let h=f.getMappedRange();if(!d)return new Uint8Array(h.slice(0,c));{let a=d();return a.set(new Uint8Array(h,0,c)),a}}finally{f.destroy()}},a3=class{constructor(a){for(let[b]of(this.backend=a,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map,aZ))a$.push(b),this.freeBuffers.set(b,[]),this.freeUniformBuffers.set(b,[]);this.sessionCount=0}upload(a,b){let c=b.buffer,d=b.byteOffset,e=b.byteLength,f=a_(e),g=this.storageCache.get(a);if(!g)throw Error("gpu data for uploading does not exist");if(Number(g.originalSize)!==e)throw Error(`inconsistent data size. gpu data size=${g.originalSize}, data size=${e}`);let h=this.backend.device.createBuffer({mappedAtCreation:!0,size:f,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});new Uint8Array(h.getMappedRange()).set(new Uint8Array(c,d,e)),h.unmap();let i=this.backend.device.createCommandEncoder();i.copyBufferToBuffer(h,0,g.gpuData.buffer,0,f),this.backend.device.queue.submit([i.finish()]),h.destroy(),aX("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${a})`)}memcpy(a,b){let c=this.storageCache.get(a);if(!c)throw Error("source gpu data for memcpy does not exist");let d=this.storageCache.get(b);if(!d)throw Error("destination gpu data for memcpy does not exist");if(c.originalSize!==d.originalSize)throw Error("inconsistent source and destination gpu data size");let e=a_(c.originalSize),f=this.backend.getCommandEncoder();this.backend.endComputePass(),f.copyBufferToBuffer(c.gpuData.buffer,0,d.gpuData.buffer,0,e)}registerExternalBuffer(a,b,c){let d;if(c){if(d=c[0],a===c[1])return aX("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${b}) => id=${d}, buffer is the same, skip.`),d;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else d=a1();return this.storageCache.set(d,{gpuData:{id:d,type:0,buffer:a},originalSize:b}),aX("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${b}) => id=${d}, registered.`),d}unregisterExternalBuffer(a){void 0!==a&&(this.storageCache.delete(a),aX("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${a}`))}create(a,b=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let c=(a=>{for(let b=0;b<a$.length;b++){let c=a$[b];if(a<=c)return c}return 16*Math.ceil(a/16)})(a),d,e=(b&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,f=(b&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(e||f){let a=(e?this.freeBuffers:this.freeUniformBuffers).get(c);d=a&&a.length>0?a.pop():this.backend.device.createBuffer({size:c,usage:b})}else d=this.backend.device.createBuffer({size:c,usage:b});let g={id:a1(),type:0,buffer:d};return this.storageCache.set(g.id,{gpuData:g,originalSize:Number(a)}),aX("verbose",()=>`[WebGPU] GpuDataManager.create(size=${a}) => id=${g.id}`),g}get(a){return this.storageCache.get(a)?.gpuData}release(a){let b="bigint"==typeof a?Number(a):a,c=this.storageCache.get(b);if(!c){if(0===this.storageCache.size)return 0;throw Error("releasing data does not exist")}return aX("verbose",()=>`[WebGPU] GpuDataManager.release(id=${b}), gpuDataId=${c.gpuData.id}`),this.storageCache.delete(b),this.buffersPending.push(c.gpuData.buffer),c.originalSize}async download(a,b){let c=this.storageCache.get(Number(a));if(!c)throw Error("data does not exist");await a2(this.backend,c.gpuData.buffer,c.originalSize,b)}refreshPendingBuffers(){if(0!==this.buffersPending.length)if("default"===this.backend.sessionStatus){for(let a of this.buffersPending){let b=aZ.get(a.size);if((a.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let c=this.freeBuffers.get(a.size)||[];void 0===b||c.length>=b?a.destroy():c.push(a)}else if((a.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let c=this.freeUniformBuffers.get(a.size)||[];void 0===b||c.length>=b?a.destroy():c.push(a)}else a.destroy()}this.buffersPending=[]}else{let a=this.capturedPendingBuffers.get(this.backend.currentSessionId);for(let b of(a||(a=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,a)),this.buffersPending))a.push(b);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.freeUniformBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.storageCache.forEach(a=>{a.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(a){let b=this.capturedPendingBuffers.get(a);b&&(b.forEach(a=>{a.destroy()}),this.capturedPendingBuffers.delete(a)),this.sessionCount-=1,0===this.sessionCount&&(aX("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(a=>{a.gpuData.buffer.destroy()}),this.storageCache=new Map)}},a4=(...a)=>new a3(...a)}),fn=M(()=>{a5=class{constructor(a){Object.assign(this,a)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(a=>`${this[a]}`).join(";")),this.key}},a6=a=>new a5(a)}),fo=M(()=>{a7=class{static calcMatMulShape(a,b){return a[1]!==b[0]?void 0:[a[0],b[1]]}},a8=class{static calcShape(a,b,c=!1){let d=a.length,e=b.length;if(0===d)return b;if(0===e)return a;let f=Math.max(a.length,b.length),g=Array(f);if(c){if(d<2||e<2)return;let c=a7.calcMatMulShape([a[d-2],a[d-1]],[b[e-2],b[e-1]]);if(void 0===c)return;[g[f-2],g[f-1]]=c}for(let h=c?3:1;h<=f;h++){let c=d-h<0?1:a[d-h],i=e-h<0?1:b[e-h];if(c!==i&&c>1&&i>1)return;let j=Math.max(c,i);if(c&&i)g[f-h]=Math.max(c,i);else{if(j>1)return;g[f-h]=0}}return g}static isValidBroadcast(a,b){let c=a.length,d=b.length;if(c>d)return!1;for(let e=1;e<=c;e++)if(1!==a[c-e]&&a[c-e]!==b[d-e])return!1;return!0}},a9=class a{static size(b){return a.getSizeFromDimensionRange(b,0,b.length)}static convertShape(a,b=4){let c=a.length;if(0===c)return[];let d=Array(c),e=c-1;for(;e>=0;){if(a[e]%b==0){d[e]=a[e]/b;break}if(b%a[e]!=0)throw Error("cannot convert shape");d[e]=1,b/=a[e],e--}for(e--;e>=0;e--)d[e]=a[e];return d}static sizeFromDimension(b,c){if(c<0||c>b.length)throw Error(`invalid dimension of ${c} for sizeFromDimension as Tensor has ${b.length} dimensions.`);return a.getSizeFromDimensionRange(b,c,b.length)}static sizeToDimension(b,c){if(c<0||c>b.length)throw Error(`invalid dimension of ${c} for sizeToDimension as Tensor has ${b.length} dimensions.`);return a.getSizeFromDimensionRange(b,0,c)}static getSizeFromDimensionRange(a,b,c){let d=1;for(let e=b;e<c;e++){if(a[e]<0)throw Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");d*=Number(a[e])}return d}static computeStrides(a){let b=a.length;if(0===b)return[];if(1===b)return[1];let c=Array(b);c[b-1]=1,c[b-2]=a[b-1];for(let d=b-3;d>=0;--d)c[d]=c[d+1]*a[d+1];return c}static normalizeAxis(a,b){if(a<-b&&a>=b)throw Error("unsupported axis for this operation.");return a<0?a+b:a}static normalizeAxes(a,b){return a.map(c=>this.normalizeAxis(c,b??a.length))}static sortBasedOnPerm(a,b){return b?b.map(b=>a[b]):a.slice().reverse()}static padShape(a,b){let c=a.length;return a.map((a,d)=>a+b[d]+b[d+c])}static areEqual(a,b){return a.length===b.length&&a.every((a,c)=>a===b[c])}},ba=class a{static adjustPoolAttributes(a,b,c,d,e,f){if(!a&&c.length!==b.length-2)throw Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(a)for(let a=0;a<b.length-2;a++)a>=c.length?c.push(b[a+2]):c[a]=b[a+2];for(let a=0;a<c.length;a++)if(a<d.length){if(d[a]<0)throw Error("strides should be greater than or equal to 1")}else d.push(1);for(let a=0;a<c.length;a++)if(a<e.length){if(e[a]<0)throw Error("dilations should be greater than or equal to 1")}else e.push(1);for(let a=0;a<2*c.length;a++)if(a<f.length){if(f[a]<0)throw Error("pad should be greater than or equal to 1")}else f.push(0);for(let a=0;a<c.length;a++){if(c[a]<=0)throw Error("kernel shapes need to be greater than 0");if(f[a]>=c[a]||f[a+c.length]>=c[a])throw Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(b,c,d,e,f,g,h){if(h){if(f.length!==2*(b.length-2))throw Error("length of pads should be twice the length of data dimensions");if(c.length!==b.length-2)throw Error("length of strides should be the length of data dimensions");if(e.length!==b.length-2)throw Error("length of kernel shapes should be the length of data dimensions");for(let i=0;i<b.length-2;i++)a.adjustPadAndReturnShape(b[i+(g?1:2)],c[i],d[i],e[i],f,i,i+b.length-2,h)}}static computePoolOutputShape(b,c,d,e,f,g,h){if(c.length<=0)throw Error("input shape must be of size greater than 0");let i=[c[0],c[1]];return a.computeShapeHelper(b,c,i,d,e,f,g,h),i}static computeConvOutputShape(b,c,d,e,f,g,h){if(b.length<=0||c.length<=0)throw Error("invalid input tensor dims or invalid filter tensor dims");let i=[b[0],c[0]];return a.computeShapeHelper(!1,b,i,d,e,f,g,h),i}static computeShapeHelper(b,c,d,e,f,g,h,i){if(b)for(let a=0;a<c.length-2;a++)d.push(1);else for(let b=0;b<c.length-2;b++)d.push(a.adjustPadAndReturnShape(c[b+2],e[b],f[b],g[b],h,b,b+c.length-2,i))}static adjustPadAndReturnShape(a,b,c,d,e,f,g,h){let i=c*(d-1)+1;if(!h||"NOTSET"===h)return Math.floor((a+e[f]+e[g]-i)/b+1);switch(h){case"VALID":return e[f]=0,e[g]=0,Math.floor((a-i)/b+1);case"SAME_LOWER":case"SAME_UPPER":if(1!==c)throw Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let c=((a+b-1)/b-1)*b+d-a;return e[f]=Math.floor("SAME_LOWER"===h?(c+1)/2:c/2),e[g]=c-e[f],Math.floor((a+c-d)/b+1)}default:throw Error("Unsupported AutoPad type")}}},bb=class{static getShapeOfGemmResult(a,b,c,d,e){let f,g,h;if(2!==a.length||2!==c.length)throw Error("shape need to be of size 2");b?(f=a[1],g=a[0]):(f=a[0],g=a[1]);let i=-1;if(d?(h=c[0],i=1):(h=c[1],i=0),c[i]!==g)throw Error("dimension mismatch");if(f<=0||h<=0||g<=0)throw Error("invalid shape specified");if(e&&!a8.isValidBroadcast(e,[f,h]))throw Error("gemm: invalid bias shape for broadcast");return[f,h,g]}},bc=-34028234663852886e22,bd=34028234663852886e22}),fp=M(()=>{fh(),fo(),be=64,bf=(a,b)=>{if(3===b)throw Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(a)){case 10:return b>1?`vec${b}<f16>`:"f16";case 1:return b>1?`vec${b}<f32>`:"f32";case 6:return b>1?`vec${b}<i32>`:"i32";case 12:return b>1?`vec${b}<u32>`:"u32";case 7:if(b>1)throw Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(b>1)throw Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(4!==b)throw Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw Error(`Unknown data type: ${a}`)}},bg=(a,b=1)=>{let c=bf(a,b);return"string"==typeof c?c:c[0]},bh=(a,b=1)=>{let c=bf(a,b);return"string"==typeof c?c:c[1]},bi=(...a)=>{let b=[];return a.forEach(a=>{0!==a.length&&b.push({type:12,data:a},{type:12,data:a9.computeStrides(a)})}),b},bj=a=>a%4==0?4:a%2==0?2:1,bk=(a="f32",b,c="0")=>b&&1!==b?`vec${b}<${a}>(${c})`:`${a}(${c})`,bl=(a,b,c)=>"f32"===a?c:1===b?`f32(${c})`:`vec${b}<f32>(${c})`,bm=(a,b)=>4===b?`(${a}.x + ${a}.y + ${a}.z + ${a}.w)`:2===b?`(${a}.x + ${a}.y)`:3===b?`(${a}.x + ${a}.y + ${a}.z)`:a,bn=(a,b,c,d)=>a.startsWith("uniforms.")&&c>4?"string"==typeof b?"f16"===d?`${a}[(${b}) / 8][(${b}) % 8 / 4][(${b}) % 8 % 4]`:`${a}[(${b}) / 4][(${b}) % 4]`:"f16"===d?`${a}[${Math.floor(b/8)}][${Math.floor(b%8/4)}][${b%8%4}]`:`${a}[${Math.floor(b/4)}][${b%4}]`:c>1?`${a}[${b}]`:a,bo=(a,b,c,d,e)=>{let f,g,h,i,j="number"==typeof c,k=j?c:c.length,l=[...Array(k).keys()],m=k<2?"u32":k<=4?`vec${k}<u32>`:`array<u32, ${k}>`,n=bf(b,e),o="string"==typeof n?n:n[1],p={indices:m,value:o,storage:"string"==typeof n?n:n[0],tensor:b},q=a=>"string"==typeof a?a:`${a}u`,r={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},s=j?"uniforms.":"",t=`${s}${a}_shape`,u=`${s}${a}_strides`,v="";for(let a=0;a<k-1;a++)v+=`
    let dim${a} = current / ${bn(u,a,k)};
    let rest${a} = current % ${bn(u,a,k)};
    indices[${a}] = dim${a};
    current = rest${a};
    `;v+=`indices[${k-1}] = current;`;let w=k<2?"":`
  fn o2i_${a}(offset: u32) -> ${p.indices} {
    var indices: ${p.indices};
    var current = offset;
    ${v}
    return indices;
  }`,x=[];if(k>=2)for(let a=k-1;a>=0;a--)x.push(`${bn(u,a,k)} * (indices[${a}])`);let y=k<2?"":`
  fn i2o_${a}(indices: ${p.indices}) -> u32 {
    return ${x.join("+")};
  }`,z=(...a)=>0===k?"0u":`${p.indices}(${a.map(q).join(",")})`,A=(a,b)=>k<2?`${a}`:`${bn(a,b,k)}`,B={},C=(b,c)=>(()=>{if(p.storage===p.value)return`${a}[${b}]=${c};`;if("vec2<u32>"===p.storage&&"i32"===p.value)return`${a}[${b}]=vec2<u32>(u32(${c}), select(0u, 0xFFFFFFFFu, ${c} < 0));`;if("vec2<u32>"===p.storage&&"u32"===p.value)return`${a}[${b}]=vec2<u32>(u32(${c}), 0u);`;if("u32"===p.storage&&"vec4<bool>"===p.value)return`${a}[${b}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${c}));`;throw Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),D=b=>(()=>{if(p.storage===p.value)return`${a}[${b}]`;if("vec2<u32>"===p.storage&&"i32"===p.value)return`i32(${a}[${b}].x)`;if("vec2<u32>"===p.storage&&"u32"===p.value)return`u32(${a}[${b}].x)`;if("u32"===p.storage&&"vec4<bool>"===p.value)return`vec4<bool>(bool(${a}[${b}] & 0xFFu), bool(${a}[${b}] & 0xFF00u), bool(${a}[${b}] & 0xFF0000u), bool(${a}[${b}] & 0xFF000000u))`;throw Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),E=k<2?"":`
  fn get_${a}ByIndices(indices: ${p.indices}) -> ${o} {
    return ${D(`i2o_${a}(indices)`)};
  }`,F=k<2?"":(f=l.map(a=>`d${a}: u32`).join(", "),g=l.map(a=>`d${a}`).join(", "),`
  fn get_${a}(${f}) -> ${o} {
    return get_${a}ByIndices(${z(g)});
  }`),G=k<2?"":`
  fn set_${a}ByIndices(indices: ${p.indices}, value: ${o}) {
    ${C(`i2o_${a}(indices)`,"value")}
  }`,H=k<2?"":(h=l.map(a=>`d${a}: u32`).join(", "),i=l.map(a=>`d${a}`).join(", "),`
  fn set_${a}(${h}, value: ${o}) {
    set_${a}ByIndices(${z(i)}, value);
  }`);return{impl:()=>{let a=[],b=!1;return r.offsetToIndices&&(a.push(w),b=!0),r.indicesToOffset&&(a.push(y),b=!0),r.broadcastedIndicesToOffset&&(Object.values(B).forEach(b=>a.push(b)),b=!0),r.set&&(a.push(H),b=!0),r.setByIndices&&(a.push(G),b=!0),r.get&&(a.push(F),b=!0),r.getByIndices&&(a.push(E),b=!0),!j&&b&&a.unshift(`const ${t} = ${p.indices}(${c.join(",")});`,`const ${u} = ${p.indices}(${a9.computeStrides(c).join(",")});`),a.join(`
`)},type:p,offsetToIndices:b=>(r.offsetToIndices=!0,k<2?b:`o2i_${a}(${b})`),indicesToOffset:b=>(r.indicesToOffset=!0,k<2?b:`i2o_${a}(${b})`),broadcastedIndicesToOffset:(b,c)=>{r.broadcastedIndicesToOffset=!0;let d=`${c.name}broadcastedIndicesTo${a}Offset`;if(d in B)return`${d}(${b})`;let e=[];for(let a=k-1;a>=0;a--){let b=c.indicesGet("outputIndices",a+c.rank-k);e.push(`${A(u,a)} * (${b} % ${A(t,a)})`)}return B[d]=`fn ${d}(outputIndices: ${c.type.indices}) -> u32 {
             return ${e.length>0?e.join("+"):"0u"};
           }`,`${d}(${b})`},indices:z,indicesGet:A,indicesSet:(a,b,c)=>k<2?`${a}=${c};`:`${bn(a,b,k)}=${c};`,set:(...b)=>{if(b.length!==k+1)throw Error(`indices length must be ${k}`);let c=b[k];if("string"!=typeof c)throw Error("value must be string");let d=b.slice(0,k).map(q).join(",");return 0===k?C("0u",c):1===k?C(d[0],c):(r.set=!0,r.setByIndices=!0,r.indicesToOffset=!0,`set_${a}(${d}, ${c})`)},setByOffset:C,setByIndices:(b,c)=>k<2?C(b,c):(r.setByIndices=!0,r.indicesToOffset=!0,`set_${a}ByIndices(${b}, ${c});`),get:(...b)=>{if(b.length!==k)throw Error(`indices length must be ${k}`);let c=b.map(q).join(",");return 0===k?D("0u"):1===k?D(c[0]):(r.get=!0,r.getByIndices=!0,r.indicesToOffset=!0,`get_${a}(${c})`)},getByOffset:D,getByIndices:b=>k<2?D(b):(r.getByIndices=!0,r.indicesToOffset=!0,`get_${a}ByIndices(${b})`),usage:d,name:a,strides:u,shape:t,rank:k}},bp=(a,b,c,d=1)=>bo(a,b,c,"input",d),bq=(a,b,c,d=1)=>bo(a,b,c,"output",d),br=(a,b,c)=>bo(a,b,c,"atomicOutput",1),bs=(a,b,c,d=1)=>bo(a,b,c,"internal",d),bt=class{constructor(a,b){this.normalizedDispatchGroup=a,this.limits=b,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(a){return`if (global_idx >= ${"number"==typeof a?`${a}u`:a}) { return; }`}mainStart(a=be){let b="number"==typeof a?a:a[0],c="number"==typeof a?1:a[1],d="number"==typeof a?1:a[2];if(b>this.limits.maxComputeWorkgroupSizeX||c>this.limits.maxComputeWorkgroupSizeY||d>this.limits.maxComputeWorkgroupSizeZ)throw Error(`workgroup size [${b}, ${c}, ${d}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(b*c*d>this.limits.maxComputeInvocationsPerWorkgroup)throw Error(`workgroup size [${b}, ${c}, ${d}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let e=1===this.normalizedDispatchGroup[1]&&1===this.normalizedDispatchGroup[2],f=e?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,g=e?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${b*c*d}u + local_idx;`;return`@compute @workgroup_size(${b}, ${c}, ${d})
  fn main(${f}) {
    ${g}
  `}appendVariableUniforms(a){0!==a.rank&&(a.shape.startsWith("uniforms.")&&this.uniforms.push({name:a.shape.replace("uniforms.",""),type:"u32",length:a.rank}),a.strides.startsWith("uniforms.")&&this.uniforms.push({name:a.strides.replace("uniforms.",""),type:"u32",length:a.rank}))}declareVariable(a,b){if("internal"===a.usage)throw Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(a),this.appendVariableUniforms(a);let c="input"===a.usage?"read":"read_write",d="atomicOutput"===a.usage?"atomic<i32>":a.type.storage;return`@group(0) @binding(${b}) var<storage, ${c}> ${a.name}: array<${d}>;`}declareVariables(...a){return a.map(a=>this.declareVariable(a,this.variableIndex++)).join(`
`)}registerInternalVariable(a){if("internal"!==a.usage)throw Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(a),this.appendVariableUniforms(a)}registerInternalVariables(...a){return a.forEach(a=>this.registerInternalVariable(a)),this}registerUniform(a,b,c=1){return this.uniforms.push({name:a,type:b,length:c}),this}registerUniforms(a){return this.uniforms=this.uniforms.concat(a),this}uniformDeclaration(){if(0===this.uniforms.length)return"";let a=[];for(let{name:b,type:c,length:d}of this.uniforms)if(d&&d>4)"f16"===c?a.push(`@align(16) ${b}:array<mat2x4<${c}>, ${Math.ceil(d/8)}>`):a.push(`${b}:array<vec4<${c}>, ${Math.ceil(d/4)}>`);else{let e=null==d||1===d?c:`vec${d}<${c}>`;a.push(`${b}:${e}`)}return`
      struct Uniforms { ${a.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(a=>a.impl()).join(`
`)+this.internalVariables.map(a=>a.impl()).join(`
`)}get variablesInfo(){if(0!==this.uniforms.length)return this.uniforms.map(a=>[[12,10,1,6][["u32","f16","f32","i32"].indexOf(a.type)],a.length??1])}},bu=(a,b)=>new bt(a,b)}),fq=M(()=>{fh(),fo(),fn(),fp(),bv=(a,b)=>0!==b.length?b:[...Array(a).keys()].reverse(),bw=(a,b)=>{let c,d,e=a.dataType,f=a.dims.length,g=bv(f,b),h=(c=a.dims,d=g,a9.sortBasedOnPerm(c,bv(c.length,d))),i=a.dims,j=h;if(f<2||((a,b)=>{let c=0;for(let d=0;d<a.length;++d)if(1!==b[a[d]]){if(a[d]<c)return!1;c=a[d]}return!0})(g,a.dims))return{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=a9.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(b/64/4)},programUniforms:[{type:12,data:Math.ceil(b/4)}]}},getShaderSource:a=>{let b=bp("input",e,i,4),c=bq("output",e,j,4);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`}};let{newShape:k,newPerm:l}=((a,b)=>{let c=[],d=[];for(let e=0;e<a.length;++e)1!==a[e]&&c.push(a[e]),1!==a[b[e]]&&d.push(b[e]);return{newShape:c,newPerm:d}})(a.dims,g),m=a9.areEqual(l,[2,3,1]),n=a9.areEqual(l,[3,1,2]);return 2===k.length||m||n?(j=[(i=m?[k[0],k[1]*k[2]]:n?[k[0]*k[1],k[2]]:k)[1],i[0]],{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=a9.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(j[1]/16),y:Math.ceil(j[0]/16)},programUniforms:[{type:12,data:b},...bi(i,j)]}},getShaderSource:a=>{let b=bp("a",e,i.length),c=bq("output",e,j.length);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}
  var<workgroup> tile : array<array<${c.type.value}, 17>, 16>;
  ${a.mainStart([16,16,1])}
    let stride = (uniforms.output_shape[1] - 1) / 16 + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * 16u + local_id.x;
    let input_row = workgroup_id_x * 16u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${b.getByIndices(`${b.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * 16u + local_id.x;
    let output_row = workgroup_id_y * 16u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${c.setByIndices(`${c.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`}}):{name:"Transpose",shaderCache:{hint:`${b}`,inputDependencies:["rank"]},getRunData:()=>{let b=a9.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:[{type:12,data:b},...bi(i,j)]}},getShaderSource:a=>{let b=bp("a",e,i.length),c=bq("output",e,j.length);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}

  ${((a,b,c,d)=>{let e=`fn perm(i: ${d.type.indices}) -> ${c.type.indices} {
    var a: ${c.type.indices};`;for(let c=0;c<b;++c)e+=`a[${a[c]}]=i[${c}];`;return e+"return a;}"})(g,f,b,c)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${c.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${c.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`}}},bx=(a,b)=>{((a,b)=>{if(!a||1!==a.length)throw Error("Transpose requires 1 input.");if(0!==b.length&&b.length!==a[0].dims.length)throw Error(`perm size ${b.length} does not match input rank ${a[0].dims.length}`)})(a.inputs,b.perm),a.compute(bw(a.inputs[0],b.perm))},by=a=>a6({perm:a.perm})}),fr=M(()=>{fh(),fo(),fp(),fs(),fq(),bz={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},bA={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},bB={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},bC={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},bD=(a,b,c,d)=>{var e,f,g,h,i,j,k;let l,m,n,o,p,q,r,s=1===a.inputs.length?c:bR(a.inputs,c),t=s.axes;0!==t.length||s.noopWithEmptyAxes||(t=a.inputs[0].dims.map((a,b)=>b));let u=a9.normalizeAxes(t,a.inputs[0].dims.length),v=u,w=a.inputs[0],x=((a,b)=>{let c=[];if(!((a,b)=>{for(let c=0;c<a.length;++c)if(a[a.length-c-1]!==b-1-c)return!1;return!0})(a,b)){for(let d=0;d<b;++d)-1===a.indexOf(d)&&c.push(d);a.forEach(a=>c.push(a))}return c})(v,a.inputs[0].dims.length);x.length>0&&(w=a.compute(bw(a.inputs[0],x),{inputs:[0],outputs:[-1]})[0],v=((a,b)=>{let c=[];for(let d=b-a;d<b;++d)c.push(d);return c})(v.length,w.dims.length));let[y,z]=((a,b)=>{let c=[],d=a.length;for(let e=0;e<d;e++)-1===b.indexOf(e)&&c.push(a[e]);return[c,b.map(b=>a[b])]})(w.dims,v),A=y;s.keepDims&&(A=((a,b)=>{let c=a.length+b.length,d=[],e=0;for(let f=0;f<c;f++)-1===b.indexOf(f)?d.push(a[e++]):d.push(1);return d})(y,u)),a.compute((e=b,f=s.cacheKey,g=[w],h=d,i=a.inputs[0].dataType,j=A,k=z,l=g[0].dims,m=a9.size(j),n=a9.size(k),o=bp("_A",g[0].dataType,l),p=bq("output",i,j),q=64,1===m&&(q=256),r=`
          var<workgroup> aBestValues : array<f32, ${q}>;
       `,{name:e,shaderCache:{hint:`${f};${q}`,inputDependencies:["type"]},getShaderSource:a=>`
        ${a.registerUniform("reduceSize","u32").declareVariables(o,p)}
        ${r}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${a.mainStart(q)}

          let outputIndex = global_idx / ${q};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${bB[h]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${q}) {
           let candidate = f32(${o.getByOffset("offset + k")});
           bestValue = ${bz[h]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${q}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${bA[h]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${"mean"===h?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${bC[h]})`}`)};
         }
        }`,getRunData:()=>({outputs:[{dims:j,dataType:i}],dispatchGroup:{x:m},programUniforms:[{type:12,data:n}]})}),{inputs:[w]})},bE=(a,b)=>{bD(a,"ReduceMeanShared",b,"mean")},bF=(a,b)=>{bD(a,"ReduceL1Shared",b,"l1")},bG=(a,b)=>{bD(a,"ReduceL2Shared",b,"l2")},bH=(a,b)=>{bD(a,"ReduceLogSumExpShared",b,"logSumExp")},bI=(a,b)=>{bD(a,"ReduceMaxShared",b,"max")},bJ=(a,b)=>{bD(a,"ReduceMinShared",b,"min")},bK=(a,b)=>{bD(a,"ReduceProdShared",b,"prod")},bL=(a,b)=>{bD(a,"ReduceSumShared",b,"sum")},bM=(a,b)=>{bD(a,"ReduceSumSquareShared",b,"sumSquare")},bN=(a,b)=>{bD(a,"ReduceLogSumShared",b,"logSum")}}),fs=M(()=>{fh(),fo(),fn(),fp(),fr(),bO=a=>{if(!a||0===a.length||a.length>2)throw Error("Reduce op requires 1 or 2 inputs.");if(2===a.length&&1!==a[1].dims.length)throw Error("Invalid axes input dims.")},bP=a=>["","",`var value = ${a.getByIndices("input_indices")};`,""],bQ=(a,b,c,d,e,f,g=!1,h=!1)=>{let i=[],j=c[0].dims,k=j.length,l=a9.normalizeAxes(e,k),m=!h&&0===l.length;j.forEach((a,b)=>{m||l.indexOf(b)>=0?g&&i.push(1):i.push(a)});let n=i.length,o=a9.size(i);return{name:a,shaderCache:b,getShaderSource:a=>{let b=[],e=bp("_A",c[0].dataType,k),h=bq("output",f,n),i=d(e,h,l),o=i[2];for(let a=0,c=0;a<k;a++)m||l.indexOf(a)>=0?(g&&c++,o=`for(var j${a}: u32 = 0; j${a} < ${j[a]}; j${a}++) {
                  ${i[2].includes("last_index")?`let last_index = j${a};`:""}
                  ${e.indicesSet("input_indices",a,`j${a}`)}
                  ${o}
                }`):(b.push(`${e.indicesSet("input_indices",a,h.indicesGet("output_indices",c))};`),c++);return`

        ${a.registerUniform("output_size","u32").declareVariables(e,h)}

        ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${e.type.indices};
          let output_indices = ${h.offsetToIndices("global_idx")};

          ${b.join(`
`)}
          ${i[0]}       // init ops for reduce max/min
          ${i[1]}
          ${o}
          ${i[3]}
          ${4===i.length?h.setByOffset("global_idx","value"):i.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:i,dataType:f}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:[{type:12,data:o},...bi(j,i)]})}},bR=(a,b)=>{let c=[];return a[1].dims[0]>0&&a[1].getBigInt64Array().forEach(a=>c.push(Number(a))),a6({axes:c,keepDims:b.keepDims,noopWithEmptyAxes:b.noopWithEmptyAxes})},bS=(a,b,c,d)=>{let e=a.inputs,f=1===e.length?c:bR(e,c);a.compute(bQ(b,{hint:f.cacheKey,inputDependencies:["rank"]},[e[0]],f.noopWithEmptyAxes&&0===f.axes.length?bP:d,f.axes,e[0].dataType,f.keepDims,f.noopWithEmptyAxes),{inputs:[0]})},bT=(a,b,c)=>{if(0===b.length)return c;let d=1,e=1;for(let c=0;c<b.length;c++)-1===b.indexOf(c)?d*=a[c]:e*=a[c];return e<32&&d>1024},bU=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceMean",d,(a,b,d)=>{let e=1;for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&(e*=c.inputs[0].dims[b]);return["var sum = f32(0);","",`sum += f32(${a.getByIndices("input_indices")});`,`let value = ${b.type.value}(sum / ${e});`]})):bE(a,b)},bV=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceL1",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += abs(${a.getByIndices("input_indices")});`,""])):bF(a,b)},bW=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceL2",d,(a,b)=>[`var t = ${b.type.value}(0); var value = ${b.type.value}(0);`,"",`t = ${a.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])):bG(a,b)},bX=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceLogSumExp",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += exp(${a.getByIndices("input_indices")});`,"value = log(value);"])):bH(a,b)},bY=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceMax",d,(a,b,c)=>{let d=[];for(let b=0;b<a.rank;b++)(c.indexOf(b)>=0||0===c.length)&&d.push(a.indicesSet("input_indices",b,0));return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};`,`value = max(value, ${a.getByIndices("input_indices")});`,""]})):bI(a,b)},bZ=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceMin",d,(a,b,c)=>{let d=[];for(let b=0;b<a.rank;b++)(c.indexOf(b)>=0||0===c.length)&&d.push(`input_indices[${b}] = 0;`);return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};`,`value = min(value, ${a.getByIndices("input_indices")});`,""]})):bJ(a,b)},b$=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceProd",d,(a,b)=>[`var value = ${b.type.storage}(1);`,"",`value *= ${a.getByIndices("input_indices")};`,""])):bK(a,b)},b_=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceSum",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += ${a.getByIndices("input_indices")};`,""])):bL(a,b)},b0=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceSumSquare",d,(a,b)=>[`var t = ${b.type.value}(0); var value = ${b.type.value}(0);`,"",`t = ${a.getByIndices("input_indices")}; value += t * t;`,""])):bM(a,b)},b1=(a,b)=>{var c,d;bT(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bO(c.inputs),bS(c,"ReduceLogSum",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += ${a.getByIndices("input_indices")};`,"value = log(value);"])):bN(a,b)}}),ft=M(()=>{fh(),fn(),fs(),b2=a=>{if(!a||0===a.length||a.length>2)throw Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(1!==a[0].dataType)throw Error("Invalid input type.")},b3=(a,b)=>{b2(a.inputs),a.compute(bQ("ArgMin",{hint:b.cacheKey,inputDependencies:["rank"]},[a.inputs[0]],(a,c,d)=>{let e=[];for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&e.push(`input_indices[${b}] = 0;`);return[`${e.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${b.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",c.setByOffset("global_idx","best_index")]},[b.axis],7,b.keepDims),{inputs:[0]})},b4=(a,b)=>{b2(a.inputs),a.compute(bQ("argMax",{hint:b.cacheKey,inputDependencies:["rank"]},[a.inputs[0]],(a,c,d)=>{let e=[];for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&e.push(`input_indices[${b}] = 0;`);return[`${e.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${b.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",c.setByOffset("global_idx","best_index")]},[b.axis],7,b.keepDims),{inputs:[0]})},b5=a=>a6(a)}),fu=M(()=>{fh(),fo(),fl(),fp(),b6=(a,b,c)=>b&&a?`
      let total_sequence_length_input = u32(${b.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${a?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${c?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,b7=(a,b,c,d,e,f,g,h,i,j,k,l)=>{var m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K;let L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,aa,ab,ac,ad,ae,af,ag,ah,ai,aj,ak,al,am,an,ao,ap,aq=Math.min(a.outputCount,1+ +!!g+ +!!h),ar=aq>1?j.pastSequenceLength:0,as=ar+j.kvSequenceLength,at=i&&a9.size(i.dims)>0?i:void 0,au=[b,c];aq>1&&g&&a9.size(g.dims)>0&&au.push(g),at&&au.push(at),k&&au.push(k),l&&au.push(l);let av=a.compute((m=aq,n=b,o=c,p=g,q=at,r=j,s=ar,t=k,u=l,L=s+r.kvSequenceLength,M=[r.batchSize,r.numHeads,r.sequenceLength,L],N=m>1&&p,O=r.kvNumHeads?r.kvNumHeads:r.numHeads,P=N?[r.batchSize,O,L,r.headSize]:void 0,Q=r.nReps?r.nReps:1,R=0===r.scale?1/Math.sqrt(r.headSize):r.scale,S=bj(r.headSize),T=r.headSize/S,U={x:Math.ceil(L/12),y:Math.ceil(r.sequenceLength/12),z:r.batchSize*r.numHeads},V=[{type:12,data:r.sequenceLength},{type:12,data:T},{type:12,data:L},{type:12,data:r.numHeads},{type:12,data:r.headSize},{type:1,data:R},{type:12,data:s},{type:12,data:r.kvSequenceLength},{type:12,data:Q}],W=N&&p&&a9.size(p.dims)>0,X=["type","type"],W&&X.push("type"),q&&X.push("type"),t&&X.push("type"),u&&X.push("type"),Y=[{dims:M,dataType:n.dataType,gpuDataType:0}],N&&Y.push({dims:P,dataType:n.dataType,gpuDataType:0}),{name:"AttentionProbs",shaderCache:{hint:`${S};${void 0!==q};${void 0!==p};${m}`,inputDependencies:X},getRunData:()=>({outputs:Y,dispatchGroup:U,programUniforms:V}),getShaderSource:a=>{let b=bp("q",n.dataType,n.dims,S),c=[b,bp("key",o.dataType,o.dims,S)];if(W){let a=bp("past_key",p.dataType,p.dims,S);c.push(a)}q&&c.push(bp("attention_bias",q.dataType,q.dims));let d=t?bp("seq_lens",t.dataType,t.dims):void 0;d&&c.push(d);let e=u?bp("total_sequence_length_input",u.dataType,u.dims):void 0;e&&c.push(e);let f=bq("output",n.dataType,M),g=[f];N&&g.push(bq("present_key",n.dataType,P,S));let h=bh(1,S);return`
  const TILE_SIZE = 12u;

  var<workgroup> tileQ: array<${b.type.storage}, 144>;
  var<workgroup> tileK: array<${b.type.storage}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}]).declareVariables(...c,...g)}
  ${a.mainStart([12,12,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${1===Q?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${1===Q?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${b6(d,e,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${W&&N?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${N?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${h}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${W&&N?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${N?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${h}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${f.type.value} (sum * uniforms.alpha) + ${q?"attention_bias[outputIdx]":"0.0"};
    }
  }`}}),{inputs:au,outputs:aq>1?[-1,1]:[-1]})[0];a.compute((v=av,w=j.batchSize,x=j.numHeads,y=ar,z=j.sequenceLength,A=as,B=k,C=l,Z=bj(B?1:A),$=64,(_=A/Z)<64&&($=32),aa=[{type:12,data:w},{type:12,data:x},{type:12,data:y},{type:12,data:z},{type:12,data:_},{type:12,data:Math.ceil(A/Z/$)}],ab=bg(v.dataType,Z),ac=bh(1,Z),ad=["type"],B&&ad.push("type"),C&&ad.push("type"),{name:"AttentionProbsSoftmax",shaderCache:{hint:`${$};${ab};${Z}`,inputDependencies:ad},getShaderSource:a=>{let b=bq("x",v.dataType,v.dims,Z),c=[b],d=B?bp("seq_lens",B.dataType,B.dims):void 0;d&&c.push(d);let e=C?bp("total_sequence_length_input",C.dataType,C.dims):void 0;e&&c.push(e);let f=bh(v.dataType);return`
  var<workgroup> thread_max: array<f32, ${$}>;
  var<workgroup> thread_sum: array<f32, ${$}>;
  ${a.registerUniforms([{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}]).declareVariables(...c)}
  ${a.mainStart([$,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${b6(d,e,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${$}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${B?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${ac}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${ac}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(Z){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw Error(`Unsupported components: ${Z}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${$}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${ac}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${ac}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(Z){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw Error(`Unsupported components: ${Z}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${$}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${f}(1.0) / ${f}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${ac}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${B?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${f}(0));
        }`:""};
  }`},getRunData:()=>({outputs:[],dispatchGroup:{x:Math.ceil(A/$),y:z,z:w*x},programUniforms:aa})}),{inputs:k&&l?[av,k,l]:[av],outputs:[]});let aw=[av,d];aq>1&&h&&a9.size(h.dims)>0&&aw.push(h),k&&aw.push(k),l&&aw.push(l),a.compute((D=aq,E=av,F=d,G=h,H=j,I=ar,J=k,K=l,ae=I+H.kvSequenceLength,af=H.nReps?H.nReps:1,ag=H.vHiddenSize*af,ah=D>1&&G,ai=H.kvNumHeads?H.kvNumHeads:H.numHeads,aj=ah?[H.batchSize,ai,ae,H.headSize]:void 0,ak=[H.batchSize,H.sequenceLength,ag],al={x:Math.ceil(H.vHeadSize/12),y:Math.ceil(H.sequenceLength/12),z:H.batchSize*H.numHeads},am=[{type:12,data:H.sequenceLength},{type:12,data:ae},{type:12,data:H.vHeadSize},{type:12,data:H.numHeads},{type:12,data:H.headSize},{type:12,data:ag},{type:12,data:I},{type:12,data:H.kvSequenceLength},{type:12,data:af}],an=ah&&G&&a9.size(G.dims)>0,ao=["type","type"],an&&ao.push("type"),J&&ao.push("type"),K&&ao.push("type"),ap=[{dims:ak,dataType:E.dataType,gpuDataType:0}],ah&&ap.push({dims:aj,dataType:E.dataType,gpuDataType:0}),{name:"AttentionScore",shaderCache:{hint:`${void 0!==G};${D}`,inputDependencies:ao},getRunData:()=>({outputs:ap,dispatchGroup:al,programUniforms:am}),getShaderSource:a=>{let b=bp("probs",E.dataType,E.dims),c=[b,bp("v",F.dataType,F.dims)];an&&c.push(bp("past_value",G.dataType,G.dims));let d=J?bp("seq_lens",J.dataType,J.dims):void 0;J&&c.push(d);let e=K?bp("total_sequence_length_input",K.dataType,K.dims):void 0;K&&c.push(e);let f=[bq("output",E.dataType,ak)];return ah&&f.push(bq("present_value",E.dataType,aj)),`
  const TILE_SIZE = 12u;
  var<workgroup> tileQ: array<${b.type.value}, 144>;
  var<workgroup> tileV: array<${b.type.value}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}]).declareVariables(...c,...f)}
  ${a.mainStart([12,12,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${1===af?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${1===af?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${b6(d,e,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${an&&ah?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${ah?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${b.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${an&&ah?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${ah?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`}}),{inputs:aw,outputs:aq>1?[0,2]:[0]})},b8=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l=((a,b)=>{let c=a[0],d=a[1],e=a[2],f=a[3],g=a[4],h=a[5];if(g&&h)throw Error("Attention cannot have both past and attention_bias");if(3!==c.dims.length)throw Error('Input "input" must have 3 dimensions');let i=c.dims[0],j=c.dims[1],k=c.dims[2];if(1!==e.dims.length)throw Error('Input "bias" is expected to have 1 dimensions');if(2!==d.dims.length)throw Error('Input "weights" is expected to have 2 dimensions');if(d.dims[0]!==k)throw Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(e.dims[0]!==d.dims[1])throw Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let l=e.dims[0]/3,m=l,n=m;if(b.qkvHiddenSizes.length>0){if(3!==b.qkvHiddenSizes.length)throw Error("qkv_hidden_sizes attribute should have 3 elements");for(let a of b.qkvHiddenSizes)if(a%b.numHeads!=0)throw Error("qkv_hidden_sizes should be divisible by num_heads");l=b.qkvHiddenSizes[0],m=b.qkvHiddenSizes[1],n=b.qkvHiddenSizes[2]}if(l!==m)throw Error("qkv_hidden_sizes first element should be same as the second");if(e.dims[0]!==l+m+n)throw Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let o=0;if(g){if(m!==n)throw Error('Input "past" expect k_hidden_size == v_hidden_size');if(5!==g.dims.length)throw Error('Input "past" must have 5 dimensions');if(2!==g.dims[0])throw Error('Input "past" first dimension must be 2');if(g.dims[1]!==i)throw Error('Input "past" second dimension must be batch_size');if(g.dims[2]!==b.numHeads)throw Error('Input "past" third dimension must be num_heads');if(g.dims[4]!==m/b.numHeads)throw Error('Input "past" fifth dimension must be k_hidden_size / num_heads');b.pastPresentShareBuffer||(o=g.dims[3])}let p=j+o;if(f)throw Error("Mask not supported");if(g)throw Error("past is not supported");if(h){if(4!==h.dims.length)throw Error('Input "attention_bias" must have 4 dimensions');if(h.dims[0]!==i||h.dims[1]!==b.numHeads||h.dims[2]!==j||h.dims[3]!==p)throw Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:j,pastSequenceLength:o,kvSequenceLength:j,totalSequenceLength:p,maxSequenceLength:-1,inputHiddenSize:k,hiddenSize:l,vHiddenSize:n,headSize:Math.floor(l/b.numHeads),vHeadSize:Math.floor(n/b.numHeads),numHeads:b.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:b.maskFilterValue,maskType:0,scale:b.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}})(a.inputs,b),[m,n,o]=(c=a,e=[(d=l).batchSize,d.numHeads,d.sequenceLength,d.headSize],f=d.sequenceLength,g=d.inputHiddenSize,h=d.headSize,i={x:Math.ceil(d.headSize/12),y:Math.ceil(d.sequenceLength/12),z:d.batchSize*d.numHeads},j=[c.inputs[0],c.inputs[1],c.inputs[2]],k=[{type:12,data:f},{type:12,data:g},{type:12,data:h},{type:12,data:d.numHeads},{type:12,data:d.headSize},{type:12,data:d.hiddenSize},{type:12,data:d.hiddenSize+d.hiddenSize+d.vHiddenSize}],c.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0},{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0},{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0}],dispatchGroup:i,programUniforms:k}),getShaderSource:a=>{let b=bq("output_q",j[0].dataType,e),c=bq("output_k",j[0].dataType,e),d=bq("output_v",j[0].dataType,e),f=bp("input",j[0].dataType,j[0].dims),g=bp("weight",j[1].dataType,j[1].dims),h=bp("bias",j[2].dataType,j[2].dims),i=f.type.storage;return`
  const TILE_SIZE = 12u;
  var<workgroup> tileInput: array<${i}, 144>;
  var<workgroup> tileWeightQ: array<${i}, 144>;
  var<workgroup> tileWeightK: array<${i}, 144>;
  var<workgroup> tileWeightV: array<${i}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}]).declareVariables(f,g,h,b,c,d)}
  ${a.mainStart([12,12,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${i}(0);
    var valueK = ${i}(0);
    var valueV = ${i}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`}},{inputs:j,outputs:[-1,-1,-1]}));return b7(a,m,n,o,a.inputs[4],void 0,void 0,void 0,a.inputs[5],l)}}),fv=M(()=>{ag(),fh(),fo(),fn(),fp(),b9=(a,b)=>{let c,{inputs:d,outputCount:e}=a,f=(c={...b,outputCount:e},a6(c));if(j.webgpu.validateInputContent&&((a,b)=>{if(!a||5!==a.length)throw Error("BatchNormalization requires 5 inputs");let c=(a,b,c)=>{let d=b.length;if(d!==a.length)throw Error(`${c}: num dimensions != ${d}`);b.forEach((b,d)=>{if(b!==a[d])throw Error(`${c}: dim[${d}] do not match`)})};if(a[0].dims.length>1){let d="NHWC"===b.format?b.spatial?a[0].dims.slice(-1):a[0].dims.slice(-1).concat(a[0].dims.slice(1,a[0].dims.length-1)):a[0].dims.slice(1,b.spatial?2:void 0);c(a[1].dims,d,"Invalid input scale"),c(a[2].dims,d,"Invalid input B"),c(a[3].dims,d,"Invalid input mean"),c(a[4].dims,d,"Invalid input var")}else c(a[1].dims,[1],"Invalid input scale"),c(a[2].dims,[1],"Invalid input B"),c(a[3].dims,[1],"Invalid input mean"),c(a[4].dims,[1],"Invalid input var")})(d,f),b.trainingMode)throw Error("BatchNormalization trainingMode is not supported yet.");a.compute(((a,b)=>{let{epsilon:c,spatial:d,format:e}=b,f=a[0].dims,g=d?bj(f[f.length-1]):1,h="NHWC"===e&&f.length>1?g:1,i=a9.size(f)/g,j=d?f.length:f,k=bp("x",a[0].dataType,a[0].dims,g),l=bp("scale",a[1].dataType,a[1].dims,h),m=bp("bias",a[2].dataType,a[2].dims,h),n=bp("inputMean",a[3].dataType,a[3].dims,h),o=bp("inputVar",a[4].dataType,a[4].dims,h),p=bq("y",a[0].dataType,j,g);return{name:"BatchNormalization",shaderCache:{hint:`${b.epsilon}_${b.format}_${d}_${g}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:a=>`
  const epsilon = ${c};
  ${a.registerUniform("outputSize","u32").declareVariables(k,l,m,n,o,p)}
  ${a.mainStart()}
  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${p.offsetToIndices(`global_idx * ${g}`)};
    ${(()=>{let a="";if(d)a=`let cOffset = ${1===f.length?"0u":"NHWC"===e?`outputIndices[${f.length-1}] / ${g}`:"outputIndices[1]"};`;else if("NCHW"===e)a=`
            ${p.indicesSet("outputIndices","0","0")}
            let cOffset = ${p.indicesToOffset("outputIndices")};`;else{a=`var cIndices = ${l.type.indices}(0);
                       cIndices[0] = outputIndices[${f.length-1}];`;for(let b=1;b<l.rank;b++)a+=`cIndices[${b}] = outputIndices[${b}];`;a+=`let cOffset = ${l.indicesToOffset("cIndices")};`}return a})()}
    let scale = ${l.getByOffset("cOffset")};
    let bias = ${m.getByOffset("cOffset")};
    let inputMean = ${n.getByOffset("cOffset")};
    let inputVar = ${o.getByOffset("cOffset")};
    let x = ${k.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${p.setByOffset("global_idx","value")}
  }`,getRunData:()=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:d?[{type:12,data:i},...bi(f)]:[{type:12,data:i}]})}})(d,f))}}),fw=M(()=>{fo(),fp(),ca=a=>{var b;let c,d,e,f,g,h,i,j;(a=>{if(3!==a[0].dims.length)throw Error("input should have 3 dimensions");if(![320,640,1280].includes(a[0].dims[2]))throw Error("number of channels should be 320, 640 or 1280");if(1!==a[1].dims.length)throw Error("bias is expected to have 1 dimensions");if(a[0].dims[2]!==a[1].dims[0])throw Error("last dimension of input and bias are not the same")})(a.inputs),a.compute((c=(b=a.inputs)[0].dims,d=b[0].dims[2],e=a9.size(c)/4,f=b[0].dataType,g=bp("input",f,c,4),h=bp("bias",f,[d],4),i=bp("residual",f,c,4),j=bq("output",f,c,4),{name:"BiasAdd",getRunData:()=>({outputs:[{dims:c,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(e/64)}}),getShaderSource:a=>`
  const channels = ${d}u / 4;
  ${a.declareVariables(g,h,i,j)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes(e)}
    let value = ${g.getByOffset("global_idx")}
      + ${h.getByOffset("global_idx % channels")} + ${i.getByOffset("global_idx")};
    ${j.setByOffset("global_idx","value")}
  }`}))}}),fx=M(()=>{fh(),fo(),fn(),fp(),cb=(a,b,c,d,e,f=a.dataType,g,h)=>{let i=[{type:12,data:Math.ceil(a9.size(a.dims)/4)}];return g&&i.push(...g),{name:b,shaderCache:{hint:e,inputDependencies:["type"]},getShaderSource:b=>{var e,g,i,j,k,l,m;let n,o,p,q,r;return e=b,g=a9.size(a.dims),i=a.dataType,j=f,k=c,l=d,m=h,n=Math.ceil(g/4),o="",o="string"==typeof k?`${k}(a)`:k("a"),p=bp("inputData",i,[n],4),q=bq("outputData",j,[n],4),r=[{name:"vec_size",type:"u32"}],m&&r.push(...m),`
      ${e.registerUniforms(r).declareVariables(p,q)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${q.setByOffset("global_idx",o)}
  }`},getRunData:b=>({outputs:[{dims:a.dims,dataType:f}],dispatchGroup:{x:Math.ceil(a9.size(b[0].dims)/64/4)},programUniforms:i})}},cc=a=>{a.compute(cb(a.inputs[0],"Abs","abs"))},cd=a=>{a.compute(cb(a.inputs[0],"Acos","acos"))},ce=a=>{a.compute(cb(a.inputs[0],"Acosh","acosh"))},cf=a=>{a.compute(cb(a.inputs[0],"Asin","asin"))},cg=a=>{a.compute(cb(a.inputs[0],"Asinh","asinh"))},ch=a=>{a.compute(cb(a.inputs[0],"Atan","atan"))},ci=a=>{a.compute(cb(a.inputs[0],"Atanh","atanh"))},cj=a=>a6(a),ck=(a,b)=>{let c;switch(b.to){case 10:c="vec4<f16>";break;case 1:c="vec4<f32>";break;case 12:c="vec4<u32>";break;case 6:c="vec4<i32>";break;case 9:c="vec4<bool>";break;default:throw RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${b.to}`)}a.compute(cb(a.inputs[0],"Cast",c,void 0,b.cacheKey,b.to))},cl=(a,b)=>{let c=b||(a=>{let b,c,d=a.length>=2&&0!==a[1].data,e=a.length>=3&&0!==a[2].data;switch(a[0].dataType){case 1:b=d?a[1].getFloat32Array()[0]:-34028234663852886e22,c=e?a[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:b=d?a[1].getUint16Array()[0]:64511,c=e?a[2].getUint16Array()[0]:31743;break;default:throw Error("Unsupport data type")}return a6({min:b,max:c})})(a.inputs),d=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"Clip",a=>`clamp(${a}, vec4<${d}>(uniforms.min), vec4<${d}>(uniforms.max))`,void 0,c.cacheKey,void 0,[{type:a.inputs[0].dataType,data:c.min},{type:a.inputs[0].dataType,data:c.max}],[{name:"min",type:d},{name:"max",type:d}]),{inputs:[0]})},cm=a=>{a.compute(cb(a.inputs[0],"Ceil","ceil"))},cn=a=>{a.compute(cb(a.inputs[0],"Cos","cos"))},co=a=>{a.compute(cb(a.inputs[0],"Cosh","cosh"))},cp=a=>a6(a),cq=(a,b)=>{let c=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${c}(${b.alpha});

  fn elu_f32(a: ${c}) -> ${c} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${c}>) -> vec4<${c}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,b.cacheKey))},cr=(a="f32")=>`
const r0: ${a} = 0.3275911;
const r1: ${a} = 0.254829592;
const r2: ${a} = -0.284496736;
const r3: ${a} = 1.421413741;
const r4: ${a} = -1.453152027;
const r5: ${a} = 1.061405429;

fn erf_vf32(v: vec4<${a}>) -> vec4<${a}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,cs=a=>{let b=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"Erf",a=>`erf_vf32(${a})`,cr(b)))},ct=a=>{a.compute(cb(a.inputs[0],"Exp","exp"))},cu=a=>{a.compute(cb(a.inputs[0],"Floor","floor"))},cv=a=>{let b=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"Gelu",a=>`0.5 * ${a} * (1.0 + erf_vf32(${a} * 0.7071067811865475))`,cr(b)))},cw=(a,b)=>{let c=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${c}>(0.0))`,`const leaky_relu_alpha_ = ${c}(${b.alpha});`,b.cacheKey))},cx=a=>{a.compute(cb(a.inputs[0],"Not",a=>`!${a}`))},cy=a=>{a.compute(cb(a.inputs[0],"Neg",a=>`-${a}`))},cz=a=>{a.compute(cb(a.inputs[0],"Reciprocal",a=>`1.0/${a}`))},cA=a=>{let b=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"Relu",a=>`select(vec4<${b}>(0.0), ${a}, ${a} > vec4<${b}>(0.0))`))},cB=a=>{a.compute(cb(a.inputs[0],"Sigmoid",a=>`(1.0 / (1.0 + exp(-${a})))`))},cC=a=>a6(a),cD=(a,b)=>{let c=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"HardSigmoid",a=>`max(vec4<${c}>(0.0), min(vec4<${c}>(1.0), ${b.alpha} * ${a} + vec4<${c}>(${b.beta})))`,void 0,b.cacheKey))},cE=a=>{a.compute(cb(a.inputs[0],"Sin","sin"))},cF=a=>{a.compute(cb(a.inputs[0],"Sinh","sinh"))},cG=a=>{a.compute(cb(a.inputs[0],"Sqrt","sqrt"))},cH=a=>{a.compute(cb(a.inputs[0],"Tan","tan"))},cI=a=>`sign(${a}) * (1 - exp(-2 * abs(${a}))) / (1 + exp(-2 * abs(${a})))`,cJ=a=>{a.compute(cb(a.inputs[0],"Tanh",cI))},cK=(a="f32")=>`
const fast_gelu_a: ${a} = 0.5;
const fast_gelu_b: ${a} = 0.7978845608028654;
const fast_gelu_c: ${a} = 0.035677408136300125;

fn tanh_v(v: vec4<${a}>) -> vec4<${a}> {
  return ${cI("v")};
}
`,cL=a=>`(fast_gelu_a + fast_gelu_a * tanh_v(${a} * (fast_gelu_c * ${a} * ${a} + fast_gelu_b))) * ${a}`,cM=a=>{let b=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"FastGelu",cL,cK(b),void 0,a.inputs[0].dataType))},cN=(a,b)=>{let c=bh(a.inputs[0].dataType);return a.compute(cb(a.inputs[0],"ThresholdedRelu",a=>`select(vec4<${c}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${c}>(${b.alpha});`,b.cacheKey)),0},cO=a=>{a.compute(cb(a.inputs[0],"Log","log"))},cP=a=>`quick_gelu_impl(${a})`,cQ=(a,b)=>{let c,d,e=bh(a.inputs[0].dataType);a.compute(cb(a.inputs[0],"QuickGelu",cP,(c=e,d=b.alpha,`
const alpha = vec4<${c}>(${d});
const one = ${c}(1.0);
const zero = ${c}(0.0);

fn quick_gelu_impl(x: vec4<${c}>) -> vec4<${c}> {
  let v = x *alpha;
  var x1 : vec4<${c}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`),b.cacheKey,a.inputs[0].dataType))}}),fy=M(()=>{fo(),fp(),fx(),cR=a=>{var b;let c,d,e,f,g,h;(a=>{if(3!==a[0].dims.length)throw Error("input should have 3 dimensions");if(![2560,5120,10240].includes(a[0].dims[2]))throw Error("hidden state should be 2560, 5120 or 10240");if(1!==a[1].dims.length)throw Error("bias is expected to have 1 dimensions");if(a[0].dims[2]!==a[1].dims[0])throw Error("last dimension of input and bias are not the same")})(a.inputs),a.compute(((c=(b=a.inputs)[0].dims.slice())[2]=c[2]/2,d=bp("input",b[0].dataType,b[0].dims,4),e=bp("bias",b[0].dataType,[b[0].dims[2]],4),f=bq("output",b[0].dataType,c,4),g=a9.size(c)/4,h=bg(b[0].dataType),{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:c,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)}}),getShaderSource:a=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${b[0].dims[2]/4/2}u;

  ${a.declareVariables(d,e,f)}

  ${cr(h)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes(g)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${f.setByOffset("global_idx","valueLeft * geluRight")}
  }`}))}}),fz=M(()=>{fh(),fo(),fp(),cS=(a,b,c,d,e,f)=>{a.compute(((a,b,c,d,e,f,g=c.dataType)=>{let h=c.dims.map(a=>Number(a)??1),i=d.dims.map(a=>Number(a)??1),j=!a9.areEqual(h,i),k=h,l=a9.size(h),m=!1,n=!1,o=[j];if(j){let a=a8.calcShape(h,i,!1);if(!a)throw Error("Can't perform binary op on the given tensors");k=a.slice(),l=a9.size(k);let b=1===a9.size(h),c=1===a9.size(i),d=h.length>0&&h[h.length-1]%4==0,e=i.length>0&&i[i.length-1]%4==0;o.push(b),o.push(c),o.push(d),o.push(e);let f=1;for(let a=1;a<k.length;a++){let b=h[h.length-a];if(b===i[i.length-a])f*=b;else break}f%4==0?(n=!0,m=!0):(b||c||d||e)&&(m=!0)}else m=!0;return o.push(m),{name:a,shaderCache:{hint:b+o.map(a=>a.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:a=>((a,b,c,d,e,f,g,h,i,j,k,l)=>{let m,n;"string"==typeof h?m=n=(a,b)=>`${h}((${a}),(${b}))`:"function"==typeof h?m=n=h:(m=h.scalar,n=h.vector);let o=bq("outputData",k,d.length,4),p=bp("aData",i,b.length,4),q=bp("bData",j,c.length,4),r;if(e)if(f){let a=1===a9.size(b),d=1===a9.size(c),e=b.length>0&&b[b.length-1]%4==0,f=c.length>0&&c[c.length-1]%4==0;r=a||d?o.setByOffset("global_idx",n(a?`${p.type.value}(${p.getByOffset("0")}.x)`:p.getByOffset("global_idx"),d?`${q.type.value}(${q.getByOffset("0")}.x)`:q.getByOffset("global_idx"))):`
            let outputIndices = ${o.offsetToIndices("global_idx * 4u")};
            let offsetA = ${p.broadcastedIndicesToOffset("outputIndices",o)};
            let offsetB = ${q.broadcastedIndicesToOffset("outputIndices",o)};
            ${o.setByOffset("global_idx",n(g||e?p.getByOffset("offsetA / 4u"):`${p.type.value}(${p.getByOffset("offsetA / 4u")}[offsetA % 4u])`,g||f?q.getByOffset("offsetB / 4u"):`${q.type.value}(${q.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else r=o.setByOffset("global_idx",n(p.getByOffset("global_idx"),q.getByOffset("global_idx")));else{if(!f)throw Error("no necessary to use scalar implementation for element-wise binary op implementation.");let a=(a,b,c="")=>{let d=`aData[indexA${b}][componentA${b}]`,e=`bData[indexB${b}][componentB${b}]`;return`
            let outputIndices${b} = ${o.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offsetA${b} = ${p.broadcastedIndicesToOffset(`outputIndices${b}`,o)};
            let offsetB${b} = ${q.broadcastedIndicesToOffset(`outputIndices${b}`,o)};
            let indexA${b} = offsetA${b} / 4u;
            let indexB${b} = offsetB${b} / 4u;
            let componentA${b} = offsetA${b} % 4u;
            let componentB${b} = offsetB${b} % 4u;
            ${a}[${b}] = ${c}(${m(d,e)});
          `};r=9===k?`
            var data = vec4<u32>(0);
            ${a("data",0,"u32")}
            ${a("data",1,"u32")}
            ${a("data",2,"u32")}
            ${a("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${a("outputData[global_idx]",0)}
            ${a("outputData[global_idx]",1)}
            ${a("outputData[global_idx]",2)}
            ${a("outputData[global_idx]",3)}
          `}return`
        ${a.registerUniform("vec_size","u32").declareVariables(p,q,o)}

        ${l??""}

        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`})(a,h,i,k,m,j,n,e,c.dataType,d.dataType,g,f),getRunData:()=>({outputs:[{dims:k,dataType:g}],dispatchGroup:{x:Math.ceil(l/64/4)},programUniforms:[{type:12,data:Math.ceil(a9.size(k)/4)},...bi(h,i,k)]})}})(b,e??"",a.inputs[0],a.inputs[1],c,d,f))},cT=a=>{cS(a,"Add",(a,b)=>`${a}+${b}`)},cU=a=>{cS(a,"Div",(a,b)=>`${a}/${b}`)},cV=a=>{cS(a,"Equal",{scalar:(a,b)=>`u32(${a}==${b})`,vector:(a,b)=>`vec4<u32>(${a}==${b})`},void 0,void 0,9)},cW=a=>{cS(a,"Mul",(a,b)=>`${a}*${b}`)},cX=a=>{let b=bp("input",a.inputs[0].dataType,a.inputs[0].dims).type.value;cS(a,"Pow",{scalar:(a,b)=>`pow_custom(${a},${b})`,vector:(a,b)=>`pow_vector_custom(${a},${b})`},`
    fn pow_custom(a : ${b}, b : ${b}) -> ${b} {
      if (b == ${b}(0.0)) {
        return ${b}(1.0);
      } else if (a < ${b}(0.0) && f32(b) != floor(f32(b))) {
        return ${b}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${b}(1.0), round(f32(abs(b) % ${b}(2.0))) != 1.0) * ${b}(${"i32"===b?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${b}>, b : vec4<${b}>) -> vec4<${b}> {
      // TODO: implement vectorized pow
      return vec4<${b}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},cY=a=>{cS(a,"Sub",(a,b)=>`${a}-${b}`)},cZ=a=>{cS(a,"Greater",{scalar:(a,b)=>`u32(${a}>${b})`,vector:(a,b)=>`vec4<u32>(${a}>${b})`},void 0,void 0,9)},c$=a=>{cS(a,"Less",{scalar:(a,b)=>`u32(${a}<${b})`,vector:(a,b)=>`vec4<u32>(${a}<${b})`},void 0,void 0,9)},c_=a=>{cS(a,"GreaterOrEqual",{scalar:(a,b)=>`u32(${a}>=${b})`,vector:(a,b)=>`vec4<u32>(${a}>=${b})`},void 0,void 0,9)},c0=a=>{cS(a,"LessOrEqual",{scalar:(a,b)=>`u32(${a}<=${b})`,vector:(a,b)=>`vec4<u32>(${a}<=${b})`},void 0,void 0,9)}}),fA=M(()=>{fh(),fo(),fn(),fp(),c1=(a,b)=>{let c=a.inputs,d=c[0].dims,e=a9.normalizeAxis(b.axis,d.length);var f=c,g=e;if(!f||f.length<1)throw Error("too few inputs");let h=f[0],i=h.dataType,j=h.dims.length;f.forEach((a,b)=>{if(0!==b){if(a.dataType!==i)throw Error("input tensors should be one type");if(a.dims.length!==j)throw Error("input tensors should have the same shape");a.dims.forEach((a,b)=>{if(b!==g&&a!==h.dims[b])throw Error("non concat dimensions must match")})}});let k=d.slice();k[e]=c.reduce((a,b)=>a+(b.dims.length>e?b.dims[e]:0),0);let l=c.filter(a=>a9.size(a.dims)>0);a.compute(((a,b,c,d)=>{let e=a9.size(c),f=Array(a.length),g=Array(a.length),h=0,i=[],j=[],k=[{type:12,data:e}];for(let c=0;c<a.length;++c)h+=a[c].dims[b],f[c]=h,j.push(a[c].dims.length),g[c]=bp(`input${c}`,d,j[c]),i.push("rank"),k.push({type:12,data:f[c]});for(let b=0;b<a.length;++b)k.push(...bi(a[b].dims));k.push(...bi(c));let l=bq("output",d,c.length),m=l.indicesGet("indices",b),n=Array.from(Array(f.length).keys()).map(a=>`uniforms.sizeInConcatAxis${a}`).join(",");return{name:"Concat",shaderCache:{hint:`${b}`,inputDependencies:i},getRunData:()=>({outputs:[{dims:c,dataType:d}],dispatchGroup:{x:Math.ceil(e/64)},programUniforms:k}),getShaderSource:b=>{let c,d;return`

  ${(()=>{b.registerUniform("outputSize","u32");for(let c=0;c<a.length;c++)b.registerUniform(`sizeInConcatAxis${c}`,"u32");return b.declareVariables(...g,l)})()}

  ${c=f.length,d=n,`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${c}u>(${d});
    for (var i: u32 = 0u; i < ${c}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${c}u;
  }`}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${l.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${m});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${f.length}u>(${n});
      ${m} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${((a,b)=>{let c=a.length,d=[];for(let e=0;e<c;++e){let f=b.setByOffset("global_idx",a[e].getByIndices("indices"));1===c?d.push(f):0===e?d.push(`if (inputIndex == ${e}u) { ${f} }`):e===c-1?d.push(`else { ${f} }`):d.push(`else if (inputIndex == ${e}) { ${f} }`)}return d.join(`
`)})(g,l)}
  }`}}})(l,e,k,c[0].dataType),{inputs:l})},c2=a=>a6({axis:a.axis})}),fB=M(()=>{fh(),fo(),c3=(a,b,c="f32")=>{switch(a.activation){case"Relu":return`value = max(value, ${b}(0.0));`;case"Sigmoid":return`value = (${b}(1.0) / (${b}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${b}(${c}(uniforms.clip_min)), ${b}(${c}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${b}(0.0), min(${b}(1.0), ${c}(uniforms.alpha) * value + ${c}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${c}(uniforms.alpha) * value, value, value >= ${b}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw Error(`Unsupported activation ${a.activation}`)}},c4=(a,b)=>{"Clip"===a.activation?b.push({type:1,data:a.clipMax},{type:1,data:a.clipMin}):"HardSigmoid"===a.activation?b.push({type:1,data:a.alpha},{type:1,data:a.beta}):"LeakyRelu"===a.activation&&b.push({type:1,data:a.alpha})},c5=(a,b)=>{"Clip"===a.activation?b.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):"HardSigmoid"===a.activation?b.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):"LeakyRelu"===a.activation&&b.push({name:"alpha",type:"f32"})},c6=a=>{let b=a?.activation||"";if("HardSigmoid"===b){let[c,d]=a?.activation_params||[.2,.5];return{activation:b,alpha:c,beta:d}}if("Clip"===b){let[c,d]=a?.activation_params||[bc,bd];return{activation:b,clipMax:d,clipMin:c}}if("LeakyRelu"===b){let[c]=a?.activation_params||[.01];return{activation:b,alpha:c}}return{activation:b}}}),fC=M(()=>{c7=(a,b)=>{switch(a){case 1:return b;case 2:return`vec2<${b}>`;case 3:return`vec3<${b}>`;case 4:return`vec4<${b}>`;default:throw Error(`${a}-component is not supported.`)}},c8=a=>`
      ${a?"value = value + getBiasByOutputCoords(coords);":""}
      `}),fD=M(()=>{c9=a=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${a}.x), i32(${a}.y), i32(${a}.z), 1));
}
`}),fE=M(()=>{fh(),fo(),fp(),fB(),da=(a,b,c,d,e)=>{let f=d-c;return`
      ${Array.from({length:c}).map((c,g)=>`
      if (${bn(b.shape,g,b.rank)} != 1) {
        ${b.indicesSet(a,g,bn(e,g+f,d))}
      } else {
        ${b.indicesSet(a,g,0)}
      }`).join("")}
`},db=(a,b,c,d,e=!1,f)=>{let g=a[0].dims,h=a[1].dims,i=g[g.length-2],j=h[h.length-1],k=g[g.length-1],l=bj(j),m=bj(k),n=bj(i),o=a9.size(c)/l/n,p=a.length>2,q=d?d.slice(0,-2):c.slice(0,-2),r=[a9.size(q),i,j],s=[{type:12,data:o},{type:12,data:i},{type:12,data:j},{type:12,data:k}];return c4(b,s),s.push(...bi(q,g,h)),p&&s.push(...bi(a[2].dims)),s.push(...bi(r)),{name:"MatMulNaive",shaderCache:{hint:`${b.activation};${l};${m};${n};${e}`,inputDependencies:p?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:f?f(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:d=>{let f=bs("batch_dims",a[0].dataType,q.length),i=bp("a",a[0].dataType,g.length,m),j=bp("b",a[1].dataType,h.length,l),k=bq("output",a[0].dataType,r.length,l),o=bg(k.type.tensor),s=c3(b,k.type.value,o),t=[i,j],u="";if(p){let b=e?l:1;t.push(bp("bias",a[2].dataType,a[2].dims.length,b)),u=`${e?`value += bias[col / ${b}];`:`value += ${k.type.value}(bias[row + i]);`}`}let v=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];return c5(b,v),`
  ${d.registerUniforms(v).registerInternalVariables(f).declareVariables(...t,k)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${l})) * ${l};
    var index1 = global_idx / (uniforms.N / ${l});
    let stride1 = uniforms.M / ${n};
    let row = (index1 % stride1) * ${n};
    let batch = index1 / stride1;

    ${2===c.length?"":`let batch_indices = ${f.offsetToIndices("batch")};`}

    var a_indices: ${i.type.indices};
    ${da("a_indices",i,i.rank-2,f.rank,"batch_indices")}
    ${i.indicesSet("a_indices",i.rank-2,0)}
    ${i.indicesSet("a_indices",i.rank-1,0)}
    let a_offset = ${i.indicesToOffset("a_indices")};

    var b_indices: ${j.type.indices};
    ${da("b_indices",j,j.rank-2,f.rank,"batch_indices")}
    ${j.indicesSet("b_indices",j.rank-2,0)}
    ${j.indicesSet("b_indices",j.rank-1,0)}
    let b_offset = ${j.indicesToOffset("b_indices")};
    var values: array<${k.type.value}, ${n}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${m}) {
      ${(()=>{let a=`var a_data: ${i.type.value};`;for(let b=0;b<m;b++)a+=`
              let b_data${b} = b[(b_offset + (k + ${b}) * uniforms.N + col) / ${l}];`;for(let b=0;b<n;b++){a+=`a_data = a[(a_offset + (row + ${b}) * uniforms.K + k) / ${m}];`;for(let c=0;c<m;c++)a+=`
            values[${b}] = fma(${j.type.value}(a_data${1===m?"":`[${c}]`}), b_data${c}, values[${b}]);
`}return a})()}
    }
    for (var i = 0u; i < ${n}u; i++) {
      var value = values[i];
      ${u}
      ${s}
      let cur_indices = ${k.type.indices}(batch, row + i, col);
      let offset = ${k.indicesToOffset("cur_indices")};
      ${k.setByOffset(`offset / ${l}`,"value")};
    }
  }
  `}}}}),fF=M(()=>{fh(),fo(),fp(),fB(),fE(),fC(),dc=(a,b,c="f32",d,e=!1,f=32,g=!1,h=32)=>{let i,j,k,l,m=b[1]*a[1],n=b[0]*a[0],o=e?m:f,p=e?f:m,q=o/b[0],r=f/b[1];if(!((e&&4===q&&4===a[1]||!e&&(3===q||4===q))&&o%b[0]==0&&f%b[1]==0&&4===a[0]))throw Error(`If transposeA ${e} is true, innerElementSize ${q} and workPerThread[1] ${a[1]} must be 4.
      Otherwise, innerElementSize ${q} must be 3 or 4.
  tileAWidth ${o} must be divisible by workgroupSize[0]${b[0]}. tileInner ${f} must be divisible by workgroupSize[1] ${b[1]}. colPerThread ${a[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${q}<${c}>, ${o/q}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${c}>, ${n/a[0]}>, ${f}>;

const rowPerThread = ${a[1]};
const colPerThread = ${a[0]};
const innerElementSize = ${q};
const tileInner = ${f};

@compute @workgroup_size(${b[0]}, ${b[1]}, ${b[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${g?"0":"i32(globalId.z)"};
  ${d?`let batchIndices = ${d.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${m};

  let num_tiles = ${g?`${Math.ceil(h/f)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${g?`i32(globalId.z) * ${h}`:"0"};

  var acc: array<vec4<${c}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${r};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${i=e,j=d,i?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${j?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${j?", batchIndices":""});
        `}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${r}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${d?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${3===q?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${k=e,l=q,k?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${3===l?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${3===l?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${3===l?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},dd=(a,b)=>a?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${b?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${b?", batchIndices":""});
            `,de=(a,b,c="f32",d,e=!1,f=32,g=!1,h=32,i=!1)=>{let j=a[1]*b[1],k=a[0]*b[0],l=e?j:f,m=e?f:j;if(m%b[1]!=0||l%b[0]!=0||f%b[1]!=0)throw Error(`tileAHight ${m} must be divisible by workgroupSize[1]${b[1]}, tileAWidth ${l} must be divisible by workgroupSize[0]${b[0]}, tileInner ${f} must be divisible by workgroupSize[1]${b[1]}`);let n=m/b[1],o=l/b[0],p=f/b[1],q=i?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${j};
    let globalColStart = i32(workgroupId.x) * ${k};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${m}; inputRow = inputRow + ${b[1]}) {
        for (var inputCol = localCol; inputCol < ${l}; inputCol = inputCol + ${b[0]}) {
          ${dd(e,d)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${b[1]}) {
            for (var inputCol = localCol; inputCol < ${k}; inputCol = inputCol + ${b[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${d?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${c}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${b[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${e?`mm_Asub[k][localRow + innerRow * ${b[1]}];`:`mm_Asub[localRow + innerRow * ${b[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${b[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${b[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${j};

let tileRowA = i32(localId.y) * ${n};
let tileColA = i32(localId.x) * ${o};
let tileRowB = i32(localId.y) * ${p};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${n}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${o}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${dd(e,d)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${d?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${c}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];"}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${c}, ${l}>, ${m}>;
  var<workgroup> mm_Bsub : array<array<${c}, ${k}>, ${f}>;
  const rowPerThread = ${a[1]};
  const colPerThread = ${a[0]};
  const tileInner = ${f};

@compute @workgroup_size(${b[0]}, ${b[1]}, ${b[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${g?"0":"i32(globalId.z)"};
    ${d?`let batchIndices = ${d.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${g?`${Math.ceil(h/f)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${g?`i32(globalId.z) * ${h}`:"0"};

    var acc : array<array<${c}, colPerThread>, rowPerThread>;
    ${q}
  }
`},df=(a,b,c,d,e=!1,f)=>{let g=a[0].dims,h=a[1].dims,i=g.slice(0,-2),j=h.slice(0,-2),k=d?d.slice(0,-2):c.slice(0,-2),l=a9.size(k),m=g[g.length-2],n=g[g.length-1],o=h[h.length-1],p=n%4==0&&o%4==0,q=m<=8?[4,1,1]:[4,4,1],r=[8,8,1],s=[Math.ceil(o/r[0]/q[0]),Math.ceil(m/r[1]/q[1]),Math.ceil(l/r[2]/q[2])],t=p?4:1,u=[...i,m,n/t],v=u.length,w=[...j,n,o/t],x=w.length,y=[l,m,o/t],z=[{type:6,data:m},{type:6,data:o},{type:6,data:n}];c4(b,z),z.push(...bi(k,u,w));let A=["rank","rank"],B=a.length>2;return B&&(z.push(...bi(a[2].dims)),A.push("rank")),z.push(...bi(y)),{name:"MatMul",shaderCache:{hint:`${q};${b.activation};${p};${e}`,inputDependencies:A},getRunData:()=>({outputs:[{dims:f?f(c):c,dataType:a[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:z}),getShaderSource:c=>{let d=k.length,f=bs("batchDims",a[0].dataType,d,1),g=bg(a[0].dataType),h=bp("a",a[0].dataType,v,t),i=bp("b",a[1].dataType,x,t),j=bq("result",a[0].dataType,y.length,t),l=[h,i];if(B){let b=e?t:1;l.push(bp("bias",a[2].dataType,a[2].dims.length,b))}let m=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];c5(b,m);let n=bg(j.type.tensor),o=((a,b,c,d,e=!1)=>{let[f,g,h,i]=d,j=bg(d[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${f.type.indices}) -> ${c7(a,j)} {
      var value = ${c7(a,j)}(0.0);
      let col = colIn * ${a};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${g.type.indices};
        ${da("aIndices",g,g.rank-2,f.rank,"batchIndices")}
        ${g.indicesSet("aIndices",g.rank-2,"u32(row)")}
        ${g.indicesSet("aIndices",g.rank-1,"u32(colIn)")}
        value = ${g.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${f.type.indices}) -> ${c7(a,j)} {
      var value = ${c7(a,j)}(0.0);
      let col = colIn * ${a};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${h.type.indices};
        ${da("bIndices",h,h.rank-2,f.rank,"batchIndices")}
        ${h.indicesSet("bIndices",h.rank-2,"u32(row)")}
        ${h.indicesSet("bIndices",h.rank-1,"u32(colIn)")}
        value = ${h.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${c7(a,j)}) {
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${b?`value = value + ${e?"bias[colIn]":`${c7(a,j)}(bias[row])`};`:""}
        ${c}
        ${i.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `})(t,B,c3(b,j.type.value,n),[f,h,i,j],e);return`
  ${c.registerUniforms(m).registerInternalVariables(f).declareVariables(...l,j)}
  ${o}
  ${p?dc(q,r,g,f):de(q,r,g,f)}
                   `}}}}),fG=M(()=>{fh(),fj(),fp(),fB(),fC(),fD(),fF(),dg=(a,b,c,d,e,f,g,h,i)=>{let j="NHWC"===b.format,k=j?a[0].dims[3]:a[0].dims[1],l=c[0],m=j?c[2]:c[3],n=j?c[1]:c[2],o=j?c[3]:c[1],p=j&&(k%4==0||k%3==0)&&o%4==0,q=j?o:m*n,r=j?m*n:o,s=[8,8,1],t=d<=8?[4,1,1]:[4,4,1],u=[Math.ceil(q/s[0]/t[0]),Math.ceil(r/s[1]/t[1]),Math.ceil(l/s[2]/t[2])];aX("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${u}`);let v=p?j&&k%4!=0?3:4:1,w=s[1]*t[1],x=s[0]*t[0],y=Math.max(s[0]*v,s[1]),z=d%w==0,A=e%x==0,B=f%y==0,C=p?[v,4,4]:[1,1,1],D=[{type:6,data:d},{type:6,data:e},{type:6,data:f},{type:6,data:[b.pads[0],b.pads[1]]},{type:6,data:b.strides},{type:6,data:b.dilations}];c4(b,D),D.push(...bi(a[0].dims,a[1].dims));let E=["rank","rank"];return g&&(D.push(...bi(a[2].dims)),E.push("rank")),D.push(...bi(c)),{name:"Conv2DMatMul",shaderCache:{hint:`${b.cacheKey};${v};${p};${z};${A};${B};${w};${x};${y}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:i?i(c):c,dataType:a[0].dataType}],dispatchGroup:{x:u[0],y:u[1],z:u[2]},programUniforms:D}),getShaderSource:d=>{let e=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];c5(b,e);let f=p?4:1,i=bg(a[0].dataType),k=`
      fn setOutputAtIndex(flatIndex : i32, value : ${p?`vec4<${i}>`:i}) {
        result[flatIndex] = ${p?`vec4<${i}>`:i}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${p?`vec4<${i}>`:i}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${p?"/ 4":""}, value);
      }`,l=[bp("x",a[0].dataType,a[0].dims.length,3===v?1:v),bp("w",a[1].dataType,a[1].dims.length,f)],m=bq("result",a[0].dataType,c.length,f);if(g){let b=bp("bias",a[2].dataType,a[2].dims.length,f);l.push(b),k+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${p?`vec4<${i}>`:i} {
          return bias[coords.${j?"w":"y"}${p?"/ 4":""}];
        }`}return`
        ${c9("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${d.registerUniforms(e).declareVariables(...l,m)}
        ${k}
        ${((a,b,c,d,e=!1,f,g=4,h=4,i=4,j="f32")=>{let k=a=>{switch(a){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw Error(`innerElementSize ${a} is not supported.`)}},l=a?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,m=a?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,n=a?"row":"col",o=a?"col":"row",p=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${a?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${n} / outWidth;
    let outCol = ${n} % outWidth;

    let WRow = ${o} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${o} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${o} % inChannels;
    var resData = ${c7(g,j)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${a?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])"} && xCol >= 0 && xCol < ${a?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])"}) {
      ${l}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${(a=>{switch(a){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${j}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw Error(`innerElementSize ${a} is not supported.`)}})(g)}
    }
    return resData;`,q=a?b&&d?`
    let col = colIn * ${g};
    ${p}`:`
    let col = colIn * ${g};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${p}
    }
    return ${c7(g,j)}(0.0);`:d&&c?`
    let col = colIn * ${g};
    ${p}`:`
    let col = colIn * ${g};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p}
    }
    return ${c7(g,j)}(0.0);`,r=a?d&&c?k(h):`
    let col = colIn * ${h};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${k(h)}
    }
    return ${c7(h,j)}(0.0);`:`
    let col = colIn * ${h};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${k(h)}
    }
    return ${c7(h,j)}(0.0);`,s=c7(i,j),t=a?c7(g,j):c7(h,j),u=a?c7(h,j):c7(g,j),v=c3(f,s,j);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${t} {
      ${a?q:r}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${u} {
      ${a?r:q}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${s}) {
      let col = colIn * ${i};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${a?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${m}
      ${c8(e)}
      ${v}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`})(j,z,A,B,g,b,C[0],C[1],C[2],i)}
        ${p?dc(t,s,i,void 0,!j,y):de(t,s,i,void 0,!j,y,!1,void 0,h)}`}}}}),fH=M(()=>{fh(),fj(),fo(),fp(),fB(),fC(),dh=a=>"number"==typeof a?[a,a,a]:a,di=(a,b)=>b<=1?a:a+(a-1)*(b-1),dj=(a,b,c,d,e)=>{null==e&&(e=((a,b,c,d=1)=>{let e=di(b,d);return Math.floor((a[0]*(c-1)-c+e)/2)})(a,b[0],d[0]));let f=[0,0,0,c];for(let c=0;c<3;c++)a[c]+2*e>=b[c]&&(f[c]=Math.trunc((a[c]-b[c]+2*e)/d[c]+1));return f},dk=(a,b,c,d,e,f=!1,g="channelsLast")=>{let h,i,j,k,l;if("channelsLast"===g)[h,i,j,k,l]=a;else if("channelsFirst"===g)[h,l,i,j,k]=a;else throw Error(`Unknown dataFormat ${g}`);let[m,,n,o,p]=b,[q,r,s]=dh(c),[t,u,v]=dh(d),w=di(n,t),x=di(o,u),y=di(p,v),{padInfo:z,outDepth:A,outHeight:B,outWidth:C}=((a,b,c,d,e,f,g,h,i,j)=>{let k,l,m,n;if("VALID"===a&&(a=0),"number"==typeof a){k={top:a,bottom:a,left:a,right:a,front:a,back:a};let o=dj([b,c,d,1],[h,i,j],1,[e,f,g],a);l=o[0],m=o[1],n=o[2]}else if(Array.isArray(a)){if(!a.every((a,b,c)=>a===c[0]))throw Error(`Unsupported padding parameter: ${a}`);k={top:a[0],bottom:a[1],left:a[2],right:a[3],front:a[4],back:a[5]};let o=dj([b,c,d,1],[h,i,j],1,[e,f,g],a[0]);l=o[0],m=o[1],n=o[2]}else if("SAME_UPPER"===a){l=Math.ceil(b/e),m=Math.ceil(c/f),n=Math.ceil(d/g);let a=(l-1)*e+h-b,o=(m-1)*f+i-c,p=(n-1)*g+j-d,q=Math.floor(a/2),r=Math.floor(o/2),s=Math.floor(p/2);k={top:r,bottom:o-r,left:s,right:p-s,front:q,back:a-q}}else throw Error(`Unknown padding parameter: ${a}`);return{padInfo:k,outDepth:l,outHeight:m,outWidth:n}})(e,i,j,k,q,r,s,w,x,y),D=f?m*l:m,E=[0,0,0,0,0];return"channelsFirst"===g?E=[h,D,A,B,C]:"channelsLast"===g&&(E=[h,A,B,C,D]),{batchSize:h,dataFormat:g,inDepth:i,inHeight:j,inWidth:k,inChannels:l,outDepth:A,outHeight:B,outWidth:C,outChannels:D,padInfo:z,strideDepth:q,strideHeight:r,strideWidth:s,filterDepth:n,filterHeight:o,filterWidth:p,effectiveFilterDepth:w,effectiveFilterHeight:x,effectiveFilterWidth:y,dilationDepth:t,dilationHeight:u,dilationWidth:v,inShape:a,outShape:E,filterShape:b}},dl=(a,b,c,d,e,f)=>{let g="channelsLast"===f,h=[Math.ceil((a=>{let b=1;for(let c=0;c<a.length;c++)b*=a[c];return b})((g?a[0].dims[3]:a[0].dims[1],{x:c.map((a,b)=>b)}).x.map(a=>c[a]))/64),1,1];aX("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${h}`);let i=[{type:12,data:a9.size(c)},{type:12,data:d},{type:12,data:e},{type:12,data:b.strides},{type:12,data:b.dilations}];c4(b,i),i.push(...bi(a[0].dims,a[1].dims));let j=["rank","rank"],k=3===a.length;return k&&(i.push(...bi(a[2].dims)),j.push("rank")),i.push(...bi(c)),{name:"Conv3DNaive",shaderCache:{hint:`${b.cacheKey};${g};1;${k}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:c,dataType:a[0].dataType}],dispatchGroup:{x:h[0],y:h[1],z:h[2]},programUniforms:i}),getShaderSource:f=>{let h=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:d.length},{name:"pads",type:"u32",length:e.length},{name:"strides",type:"u32",length:b.strides.length},{name:"dilations",type:"u32",length:b.dilations.length}];c5(b,h);let i=bg(a[0].dataType),j=bp("x",a[0].dataType,a[0].dims.length,1),l=bp("W",a[1].dataType,a[1].dims.length,1),m=[j,l],n=bq("result",a[0].dataType,c.length,1),o="";if(k){let b=bp("bias",a[2].dataType,a[2].dims.length,1);m.push(b),o+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${i} {
          return bias[${g?bn("coords",4,5):bn("coords",1,5)}];
        }`}let p=c7(1,i),q=c3(b,p,i);return`
            ${o}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${j.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${l.getByIndices("aIndices")};
            }
          ${f.registerUniforms(h).declareVariables(...m,n)}
          ${f.mainStart()}
          ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${n.offsetToIndices("global_idx")};
              let batch = ${bn("coords",0,j.rank)};
              let d2 = ${g?bn("coords",j.rank-1,j.rank):bn("coords",1,j.rank)};
              let xFRCCorner = vec3<u32>(${g?bn("coords",1,j.rank):bn("coords",2,j.rank)},
              ${g?bn("coords",2,j.rank):bn("coords",3,j.rank)},
              ${g?bn("coords",3,j.rank):bn("coords",4,j.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${g?bn("uniforms.x_shape",1,j.rank):bn("uniforms.x_shape",2,j.rank)};
              let xShapeZ = ${g?bn("uniforms.x_shape",2,j.rank):bn("uniforms.x_shape",3,j.rank)};
              let xShapeW = ${g?bn("uniforms.x_shape",3,j.rank):bn("uniforms.x_shape",4,j.rank)};
              let xShapeU = ${g?bn("uniforms.x_shape",4,j.rank):bn("uniforms.x_shape",1,j.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${g?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${g?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${g?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${g?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${k?"value = value + getBiasByOutputCoords(coords)":""};
              ${q}
              result[global_idx] = f32(value);
          }`}}}}),fI=M(()=>{fh(),fo(),fp(),fB(),dm=(a,b,c,d)=>{let e=a.length>2,f=e?"value += b[output_channel];":"",g=a[0].dims,h=a[1].dims,i="NHWC"===b.format,j=i?c[3]:c[1],k=j/b.group,l=i&&k>=4?bj(j):1,m=a9.size(c)/l,n=[{type:12,data:m},{type:12,data:b.dilations},{type:12,data:[b.strides[0],b.strides[1]]},{type:12,data:[b.pads[0],b.pads[1]]},{type:12,data:k}];return c4(b,n),n.push(...bi(g,[h[0],h[1],h[2],h[3]/l])),n.push(...bi([c[0],c[1],c[2],c[3]/l])),{name:"GroupedConv",shaderCache:{hint:`${b.cacheKey}_${l}`,inputDependencies:e?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:d?d(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:n}),getShaderSource:d=>{let j=bq("output",a[0].dataType,c.length,l),k=bg(j.type.tensor),m=c3(b,j.type.value,k),n=bp("x",a[0].dataType,g.length),o=bp("w",a[1].dataType,h.length,l),p=[n,o];e&&p.push(bp("b",a[2].dataType,a[2].dims,l));let q=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:b.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];c5(b,q);let r=i?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${n.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${o.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${n.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${o.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${d.registerUniforms(q).declareVariables(...p,j)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${j.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${i?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${i?1:2}], outputIndices[${i?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${l} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${i?2:1}];

    var value: ${j.type.value} = ${j.type.value}(0);
    ${r}
    ${f}
    ${m}
    ${j.setByOffset("global_idx","value")}
  }`}}},dn=(a,b,c,d)=>{let e=a.length>2,f=bj(c[3]),g=bj(c[2]),h=a9.size(c)/f/g,i=[a[0].dims[0],a[0].dims[1],a[0].dims[2],a[0].dims[3]/f],j=[a[1].dims[0],a[1].dims[1],a[1].dims[2],a[1].dims[3]/f],k=[c[0],c[1],c[2],c[3]/f],l=[{type:12,data:h},{type:6,data:[b.strides[0],b.strides[1]]},{type:6,data:[b.pads[0],b.pads[1]]}];c4(b,l),l.push(...bi(i,j,k));let m=(g-1)*b.strides[1]+j[1];return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${b.cacheKey};${f};${g};${m};${j[0]};${j[1]}`,inputDependencies:e?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:d?d(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:l}),getShaderSource:c=>{let d=bq("output",a[0].dataType,k.length,f),h=bg(d.type.tensor),l=c3(b,d.type.value,h),n=bp("x",a[0].dataType,i.length,f),o=bp("w",a[1].dataType,j.length,f),p=[n,o];e&&p.push(bp("b",a[2].dataType,a[2].dims,f));let q=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return c5(b,q),`
  ${c.registerUniforms(q).declareVariables(...p,d)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${g}u;
    let col = (index1 % width1) * ${g}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${n.type.value}, ${m}>;
    var values: array<${d.type.value}, ${g}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${j[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${m}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${n.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${n.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${j[1]}; w_width++) {
          let w_val = ${o.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${g}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${g}u; i++) {
      var value = values[i];
      ${e?"value += b[output_channel];":""}
      ${l}
      ${d.set("batch","row","col + i","output_channel","value")};
    }
  }`}}}}),fJ=M(()=>{fo(),fG(),fH(),fF(),fI(),fB(),fE(),fq(),dp=[2,3,1,0],dq=(a,b)=>{let c=a.kernelShape.slice();c.length<b[1].dims.length-2&&c.push(...Array(b[1].dims.length-2-c.length).fill(0));for(let a=2;a<b[1].dims.length;++a)0===c[a-2]&&(c[a-2]=b[1].dims[a]);let d=a.pads.slice();ba.adjustPadsBasedOnAutoPad(b[0].dims,a.strides,a.dilations,c,d,"NHWC"===a.format,a.autoPad);let e=Object.assign({},a);return Object.assign(e,{kernelShape:c,pads:d}),e},dr=a=>{let b=c6(a),c=a.format;return{autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][a.auto_pad],format:c,dilations:a.dilations,group:a.group,kernelShape:a.kernel_shape,pads:a.pads,strides:a.strides,wIsConst:a.w_is_const(),...b,cacheKey:`${a.format};${b.activation};`}},ds=(a,b,c,d)=>{var e,f,g,h,i,j;let k,l,m,n,o,p,q="NHWC"===c.format,r=(e=b[0].dims,f=b[1].dims,g=c.dilations,h=c.pads,i=c.strides,j=q,k=e[0],m=(l=e.slice(j?1:2,j?3:4)).length,n=f[0],o=f.slice(2).map((a,b)=>a+(a-1)*(g[b]-1)),(p=l.map((a,b)=>a+h[b]+h[b+m]).map((a,b)=>Math.floor((a-o[b]+i[b])/i[b]))).splice(0,0,k),p.splice(j?3:1,0,n),p);if(1!==c.group){let e=[b[0]];if(q){let d=a.kernelCustomData.wT??a.compute(bw(b[1],dp),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=d),e.push(d)}else e.push(b[1]);3===b.length&&e.push(b[2]),!a.adapterInfo.isArchitecture("ampere")&&q&&b[1].dims[0]===c.group&&1===b[1].dims[1]&&1===c.dilations[0]&&1===c.dilations[1]?a.compute(dn(e,c,r,d),{inputs:e}):a.compute(dm(e,c,r,d),{inputs:e});return}let s=3===b.length,t=b[0].dims[q?1:2],u=b[0].dims[q?2:3],v=b[0].dims[q?3:1],w=b[1].dims[2],x=b[1].dims[3],y=r[q?1:2],z=r[q?2:3],A=r[q?3:1],B=q&&w===t&&x===u&&0===c.pads[0]&&0===c.pads[1];if(B||1===w&&1===x&&1===c.dilations[0]&&1===c.dilations[1]&&1===c.strides[0]&&1===c.strides[1]&&0===c.pads[0]&&0===c.pads[1]){let e=r[0],f,g,h,i=[];if(q){let d=a.kernelCustomData.wT??a.compute(bw(b[1],dp),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];if(c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=d),B){let a=t*u*v;f=b[0].reshape([1,e,a]),g=d.reshape([1,a,A]),h=[1,e,A]}else f=b[0].reshape([e,t*u,v]),g=d.reshape([1,v,A]),h=[e,y*z,A];i.push(f),i.push(g)}else f=b[0].reshape([e,v,t*u]),g=b[1].reshape([1,A,v]),h=[e,A,y*z],i.push(g),i.push(f);s&&i.push(b[2]);let j=h[2],k=i[0].dims[i[0].dims.length-1];j<8&&k<8?a.compute(db(i,c,r,h,q,d),{inputs:i}):a.compute(df(i,c,r,h,q,d),{inputs:i});return}let C=a.kernelCustomData.wT??a.compute(bw(b[1],dp),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=C);let D=[b[0],C];s&&D.push(b[2]);let E=q?y*z:A,F=q?A:y*z,G=w*x*v;a.compute(dg(D,c,r,E,F,G,s,!0,d),{inputs:D})},dt=(a,b)=>{var c,d,e,f,g;if(((a,b)=>{if(!a||2!==a.length&&3!==a.length)throw Error("Conv requires 2 or 3 inputs");if(a[0].dims.length>5)throw Error("greater than 5D is not supported");if(a[0].dims.length!==a[1].dims.length)throw Error("filter does not have same dimension as input");if(a[0].dims["NHWC"===b.format?a[0].dims.length-1:1]!==a[1].dims[1]*b.group)throw Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(3===a.length&&(1!==a[2].dims.length||a[1].dims[0]!==a[2].dims[0]))throw Error("invalid bias");let c=a[0].dims.length-2;if(b.dilations.length!==c)throw Error(`dilations should be ${c}D`);if(b.strides.length!==c)throw Error(`strides should be ${c}D`);if(b.pads.length!==2*c)throw Error(`pads should be ${2*c}D`);if(0!==b.kernelShape.length&&b.kernelShape.length!==a[1].dims.length-2)throw Error("invalid kernel shape")})(a.inputs,b),3===a.inputs[0].dims.length){let e,f,g,h,i,j,k;c=a,e="NHWC"===(d=b).format,f=[c.inputs[0].reshape(e?[c.inputs[0].dims[0],1,c.inputs[0].dims[1],c.inputs[0].dims[2]]:[c.inputs[0].dims[0],c.inputs[0].dims[1],1,c.inputs[0].dims[2]]),c.inputs[1].reshape([c.inputs[1].dims[0],c.inputs[1].dims[1],1,c.inputs[1].dims[2]])],3===c.inputs.length&&f.push(c.inputs[2]),g=[0,d.pads[0],0,d.pads[1]],h=[1].concat(d.strides),i=[1].concat(d.dilations),j=[1].concat(d.kernelShape),k=dq({...d,pads:g,strides:h,dilations:i,kernelShape:j},f),ds(c,f,k,a=>e?[a[0],a[2],a[3]]:[a[0],a[1],a[3]])}else if(5===a.inputs[0].dims.length){let c,d,h,i;e=a,f=a.inputs,c="NHWC"===(g=b).format?"channelsLast":"channelsFirst",d=dq(g,f),h="NOTSET"===g.autoPad?g.pads:g.autoPad,i=dk(f[0].dims,f[1].dims,g.strides,g.dilations,h,!1,c),e.compute(dl(f,d,i.outShape,[i.filterDepth,i.filterHeight,i.filterWidth],[i.padInfo.front,i.padInfo.top,i.padInfo.left],c))}else{let c=dq(b,a.inputs);ds(a,a.inputs,c)}}}),fK=M(()=>{fh(),fj(),fo(),fp(),du=(a,b,c)=>{let d=a.length>2,e=b.outputShape,f="NHWC"===b.format,g=b.group,h=a[1].dims,i=h[2]/g,j=h[3],k=f?bj(i):1,l=f?bj(j):1,m=f?1===j?k:l:1,n=a9.size(e)/l,o=[Math.ceil(n/64),1,1];aX("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${o}`);let p=["rank","rank"],q=[b.strides[0],b.strides[1]],r=[b.kernelShape[f?1:2],b.kernelShape[f?2:3]],s=[b.dilations[0],b.dilations[1]],t=[r[0]+(b.dilations[0]<=1?0:(b.kernelShape[f?1:2]-1)*(b.dilations[0]-1)),r[1]+(b.dilations[1]<=1?0:(b.kernelShape[f?2:3]-1)*(b.dilations[1]-1))],u=[t[0]-1-Math.floor((b.pads[0]+b.pads[2])/2),t[1]-1-Math.floor((b.pads[1]+b.pads[3])/2)],v=[{type:12,data:n},{type:12,data:q},{type:12,data:r},{type:12,data:s},{type:12,data:t},{type:6,data:u},{type:12,data:i},{type:12,data:j},...bi(a[0].dims,a[1].dims)];return d&&(v.push(...bi(a[2].dims)),p.push("rank")),v.push(...bi(e)),{name:"ConvTranspose2D",shaderCache:{hint:`${b.cacheKey};${k}${m}${l}${1===j}`,inputDependencies:p},getRunData:()=>({dispatchGroup:{x:o[0],y:o[1],z:o[2]},outputs:[{dims:c?c(e):e,dataType:a[0].dataType}],programUniforms:v}),getShaderSource:b=>{let c=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:q.length},{name:"filter_dims",type:"u32",length:r.length},{name:"dilations",type:"u32",length:r.length},{name:"effective_filter_dims",type:"u32",length:t.length},{name:"pads",type:"i32",length:u.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],g=bg(a[0].dataType),h=f?1:2,i=f?2:3,n=f?3:1,o=bp("W",a[1].dataType,a[1].dims.length,m),p=bp("Dy",a[0].dataType,a[0].dims.length,k),s=[p,o];d&&s.push(bp("bias",a[2].dataType,[e[n]].length,l));let v=bq("result",a[0].dataType,e.length,l),w=`
            let outputIndices = ${v.offsetToIndices(`global_idx * ${l}`)};
            let batch = ${v.indicesGet("outputIndices",0)};
            let d1 = ${v.indicesGet("outputIndices",n)};
            let r = ${v.indicesGet("outputIndices",h)};
            let c = ${v.indicesGet("outputIndices",i)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${v.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${g}(dyRCorner) + ${g}(wR)) / ${g}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${g}(uniforms.Dy_shape[${h}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }

              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${g}(dyCCorner) + ${g}(wC)) / ${g}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${g}(uniforms.Dy_shape[${i}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group; d2 = d2 + ${k}) {
                  let xValue = ${f?p.getByOffset(`${p.indicesToOffset(`${p.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${k}`):p.get("batch","inputChannel","idyR","idyC")};
                  ${(()=>{let a="";if(1===k)a+=`
        let w_offset = ${o.indicesToOffset(`${o.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
        let wValue = ${o.getByOffset(`w_offset / ${m}`)};
        dotProd = dotProd + xValue * wValue;`;else if(1===j)a+=`
          let wValue = ${o.getByOffset(`${o.indicesToOffset(`${o.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)} / ${m}`)};
          dotProd = dotProd + dot(xValue, wValue);`;else for(let b=0;b<k;b++)a+=`
            let wValue${b} = ${o.getByOffset(`${o.indicesToOffset(`${o.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${b}, wOutChannel)`)} / ${m}`)};
            dotProd = dotProd + xValue[${b}] * wValue${b};`;return a})()}
                  inputChannel = inputChannel + ${k};
                }
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${d?` + bias[d1 / ${l}]`:""};
            ${v.setByOffset("global_idx","value")};
          `;return`
    ${b.registerUniforms(c).declareVariables(...s,v)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${w}}`}}}}),fL=M(()=>{fK(),fB(),fq(),dv=(a,b,c,d,e,f)=>(a-1)*b+c+(d-1)*e+1-f,dw=(a,b,c,d,e)=>{let f=Math.floor(a/2);"SAME_UPPER"===b?(c[d]=f,c[e]=a-f):"SAME_LOWER"===b&&(c[d]=a-f,c[e]=f)},dx=(a,b)=>{let c=a.kernelShape.slice();if(0===a.kernelShape.length||0===a.kernelShape.reduce((a,b)=>a*b,1)){c.length=0;for(let a=2;a<b[1].dims.length;++a)c.push(b[1].dims[a])}let d="NHWC"===a.format;c.splice(0,0,b[1].dims[0]),c.splice(d?3:1,0,b[1].dims[1]);let e=a.pads.slice(),f=a.outputShape.slice(),g=a.outputPadding.slice(),h=b[0].dims,i=a.dilations.slice();0===i.reduce((a,b)=>a+b,0)&&(i=Array(b[0].dims.length-2).fill(1));let j=a.strides.slice();0===j.reduce((a,b)=>a+b,0)&&(j=Array(b[0].dims.length-2).fill(1)),((a,b,c,d,e,f,g,h,i,j)=>{let k=a.length-2,l=0===j.length;i.length<k&&i.push(...Array(k-i.length).fill(0));let m=a[0],n=b[h?3:1]*e;for(let e=0,m=a.length-k-!!h;e<k;++e,++m){let h=a[m],n=l?h*g[e]:j[e];dw(dv(h,g[e],f[e],b[m],c[e],n),d,f,e,e+k),l&&j.push(g[e]*(h-1)+i[e]+(b[m]-1)*c[e]+1-f[e]-f[e+k])}j.splice(0,0,m),j.splice(h?3:1,0,n)})(h,c,i,a.autoPad,a.group,e,j,d,g,f);let k=Object.assign({},a);return Object.assign(k,{kernelShape:c,pads:e,outputPadding:g,outputShape:f,dilations:i,strides:j}),k},dy=a=>{let b=c6(a),c=a.format,d=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof a.autoPad>"u"?0:a.autoPad],e=a.dilations,f=a.group,g=a.kernelShape,h=a.pads,i=a.strides,j=a.wIsConst();return{autoPad:d,format:c,dilations:e,group:f,kernelShape:g,outputPadding:a.outputPadding,outputShape:a.outputShape,pads:h,strides:i,wIsConst:j,...b,cacheKey:`${a.format};${b.activation};`}},dz=(a,b,c,d)=>{let e=a.kernelCustomData.wT??a.compute(bw(b[1],[2,3,0,1]),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=e);let f=[b[0],e];3===b.length&&f.push(b[2]),a.compute(du(f,c,d),{inputs:f})},dA=(a,b)=>{if(((a,b)=>{if(!a||2!==a.length&&3!==a.length)throw Error("Conv requires 2 or 3 inputs");if(4!==a[0].dims.length&&3!==a[0].dims.length)throw Error("currently only support 2-dimensional conv");if(a[0].dims.length!==a[1].dims.length)throw Error("filter does not have same dimension as input");if(a[0].dims["NHWC"===b.format?a[0].dims.length-1:1]!==a[1].dims[0])throw Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let c=a[1].dims[1]*b.group;if(3===a.length&&(1!==a[2].dims.length||a[2].dims[0]!==c))throw Error("invalid bias");let d=a[0].dims.length-2;if(b.dilations.reduce((a,b)=>a+b,0)>0&&b.dilations.length!==d)throw Error(`dilations should be ${d}D`);if(b.strides.reduce((a,b)=>a+b,0)>0&&b.strides.length!==d)throw Error(`strides should be ${d}D`);if(b.pads.reduce((a,b)=>a+b,0)>0&&b.pads.length!==2*d)throw Error(`pads should be ${2*d}D`);if(b.outputPadding.length!==d&&0!==b.outputPadding.length)throw Error(`output_padding should be ${d}D`);if(b.kernelShape.reduce((a,b)=>a+b,0)>0&&0!==b.kernelShape.length&&b.kernelShape.length!==a[1].dims.length-2)throw Error("invalid kernel shape");if(0!==b.outputShape.length&&b.outputShape.length!==a[0].dims.length-2)throw Error("invalid output shape")})(a.inputs,b),3===a.inputs[0].dims.length){var c,d;let e,f,g,h,i,j,k,l;c=a,e="NHWC"===(d=b).format,f=[c.inputs[0].reshape(e?[c.inputs[0].dims[0],1,c.inputs[0].dims[1],c.inputs[0].dims[2]]:[c.inputs[0].dims[0],c.inputs[0].dims[1],1,c.inputs[0].dims[2]]),c.inputs[1].reshape([c.inputs[1].dims[0],c.inputs[1].dims[1],1,c.inputs[1].dims[2]])],3===c.inputs.length&&f.push(c.inputs[2]),(0===(g=d.kernelShape).length||0===g[0])&&(g=[c.inputs[1].dims[2]]),(0===(h=d.dilations).length||0===h[0])&&(h=[1]),(0===(i=d.strides).length||0===i[0])&&(i=[1]),0===(j=d.pads).length&&(j=[0,0]),j=[0,j[0],0,j[1]],i=[1].concat(i),h=[1].concat(h),g=[1].concat(g),k=[0].concat(k=d.outputPadding),l=dx({...d,pads:j,strides:i,dilations:h,kernelShape:g,outputPadding:k},f),dz(c,f,l,a=>e?[a[0],a[2],a[3]]:[a[0],a[1],a[3]])}else{let c=dx(b,a.inputs);dz(a,a.inputs,c)}}}),fM=M(()=>{fh(),fo(),fn(),fp(),dB=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m=a.inputs[0].dims,n=a.inputs[0].dataType,o=a.inputs[1];a.compute((c=n,d=m,e=o,f=b,g=a9.size(d),h=d.length,i=bp("input",c,h),j=bq("output",c,h),k=6===e.dataType?e.getInt32Array()[0]:Number(e.getBigInt64Array()[0]),l=a9.normalizeAxis(k,h),{name:"CumSum",shaderCache:{hint:f.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:d,dataType:c}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:12,data:l},...bi(d,d)]}),getShaderSource:a=>{let b=` i32(${i.indicesGet("inputIndices","uniforms.axis")}) `,c=bn("uniforms.input_shape","uniforms.axis",h),d=f.reverse?b+(f.exclusive?" + 1":""):"0",e=f.reverse?c:b+(f.exclusive?"":" + 1");return`
                ${a.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(i,j)}
                ${a.mainStart()}
                  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${j.offsetToIndices("global_idx")};
                  var sum = ${j.type.value}(0);
                  let first : i32 = ${d};
                  let last : i32 = ${e};
                  for (var i : i32 = first; i < last; i++) {
                    ${i.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${i.getByIndices("inputIndices")};
                  }
                  ${j.setByOffset("global_idx","sum")};
                }`}}),{inputs:[0]})},dC=a=>{let b=1===a.exclusive,c=1===a.reverse;return a6({exclusive:b,reverse:c})}}),fN=M(()=>{fh(),fo(),fn(),fp(),dD=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r;(a=>{if(!a||1!==a.length)throw Error("DepthToSpace requires 1 input.");if(4!==a[0].dims.length)throw Error("DepthToSpace requires 4D input.")})(a.inputs),a.compute((c=a.inputs[0],k="NHWC"===(d=b).format,l=d.blocksize,m="DCR"===d.mode,k?([e,f,g,h]=c.dims,i=m?[e,f,g,l,l,h/l**2]:[e,f,g,h/l**2,l,l],j=m?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([e,f,g,h]=[c.dims[0],c.dims[2],c.dims[3],c.dims[1]],i=m?[e,l,l,h/l**2,f,g]:[e,h/l**2,l,l,f,g],j=m?[0,3,4,1,5,2]:[0,1,4,2,5,3]),o=(n=c.reshape(i)).dims.length,p=c.dataType,q=bp("a",p,o),r=bq("output",p,o),{name:"DepthToSpace",shaderCache:{hint:`${c.dims};${d.blocksize};${d.mode}`,inputDependencies:["rank"]},getRunData:a=>{let b=k?[e,f*l,g*l,h/l**2]:[e,h/l**2,f*l,g*l],c=a9.size(b),d=n.dims,i=a9.sortBasedOnPerm(d,j);return{outputs:[{dims:b,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},...bi(d,i)]}},getShaderSource:a=>`
  ${a.registerUniform("output_size","u32").declareVariables(q,r)}

  ${((a,b,c,d)=>{let e=[];e.push(`fn perm(i: ${d.type.indices}) -> ${c.type.indices} {
    var a: ${c.type.indices};`);for(let d=0;d<b;++d)e.push(c.indicesSet("a",a[d],`i[${d}]`));return e.push("return a;}"),e.join(`
`)})(j,o,q,r)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${r.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${r.setByOffset("global_idx",q.getByIndices("aIndices"))}
  }`}))},dE=a=>a6({blocksize:a.blocksize,mode:a.mode,format:a.format})}),fO=M(()=>{fh(),fo(),fn(),fp(),dH="^"+(dG="("+(dF="[a-zA-Z]|\\.\\.\\.")+")+")+"$",dI="^"+("("+dG+",)*")+dG+"$",dJ=class{constructor(a=-1){this.symbolToIndices=new Map,this.inputIndex=a}addSymbol(a,b){let c=this.symbolToIndices.get(a);void 0===c?c=[b]:c.push(b),this.symbolToIndices.set(a,c)}},dK=class{constructor(a,b){this.equation=b,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=[],this.outputDims=[];let[c,d]=b.includes("->")?b.split("->",2):[b,""];if(!c.match(RegExp(dI)))throw Error("Invalid LHS term");if(c.split(",").forEach((b,c)=>{let d=a[c].dims.slice();if(!b.match(RegExp(dH)))throw Error("Invalid LHS term");let e=this.processTerm(b,!0,d,c);this.lhs.push(e)}),""===d)d+=[...this.symbolToInfo.entries()].filter(([a,b])=>1===b.count||"..."===a).map(([a])=>a).join("");else if(!d.match(RegExp(dG)))throw Error("Invalid RHS");d.match(RegExp(dF,"g"))?.forEach(a=>{if("..."===a)this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let b=this.symbolToInfo.get(a);if(void 0===b)throw Error("Invalid RHS symbol");this.outputDims.push(b.dimValue)}}),this.rhs=this.processTerm(d,!1,this.outputDims)}addSymbol(a,b,c){let d=this.symbolToInfo.get(a);if(void 0!==d){if(d.dimValue!==b&&1!==d.count)throw Error("Dimension mismatch");d.count++,d.inputIndices.push(c)}else d={count:1,dimValue:b,inputIndices:[c]};this.symbolToInfo.set(a,d)}processTerm(a,b,c,d=-1){let e=c.length,f=!1,g=[],h=0;if(!a.match(RegExp(dH))&&!b&&""!==a)throw Error("Invalid LHS term");let i=a.match(RegExp(dF,"g")),j=new dJ(d);return i?.forEach((a,k)=>{if("..."===a){if(f)throw Error("Only one ellipsis is allowed per input term");f=!0;let a=e-i.length+1;if(a<0)throw Error("Ellipsis out of bounds");if(g=c.slice(h,h+a),this.hasEllipsis){if(this.ellipsisDims.length!==g.length||this.ellipsisDims.toString()!==g.toString())throw Error("Ellipsis dimensions mismatch")}else if(b)this.hasEllipsis=!0,this.ellipsisDims=g;else throw Error("Ellipsis must be specified in the LHS");for(let a=0;a<g.length;a++){let b=String.fromCharCode(48+a);j.addSymbol(b,k+a),this.addSymbol(b,c[h++],d)}}else j.addSymbol(a,k+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(a,c[h++],d)}),j}},dL=(a,b)=>{var c,d,e,f;let g,h,i,j,k=new dK(a.inputs,b.equation),l=k.outputDims,m=a.inputs.map((a,b)=>a.dims);a.compute((c=m,d=a.inputs[0].dataType,e=k,f=l,g=c.map(a=>a.length).map((a,b)=>bp(`input${b}`,d,a)),h=a9.size(f),i=bq("output",d,f.length),j=[...e.symbolToInfo.keys()].filter(a=>!e.rhs.symbolToIndices.has(a)),{name:"Einsum",shaderCache:{hint:e.equation,inputDependencies:c.map(()=>"rank")},getRunData:()=>{let a=j.filter(a=>e.symbolToInfo.has(a)).map(a=>({type:12,data:e.symbolToInfo.get(a)?.dimValue||0}));a.push({type:12,data:h});let b=c.map((a,b)=>[...bi(a)]).reduce((a,b)=>a.concat(b),a);return b.push(...bi(f)),{outputs:[{dims:f,dataType:d}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:b}},getShaderSource:a=>{let b=[],c=[],d=[],f=[],h=[],k=e.symbolToInfo.size===e.rhs.symbolToIndices.size;e.symbolToInfo.forEach((a,j)=>{if(e.rhs.symbolToIndices.has(j)){let c=e.rhs.symbolToIndices.get(j)?.[0];void 0!==c&&e.lhs.forEach((d,e)=>{if(a.inputIndices.includes(e)){let a=d.symbolToIndices.get(j);if(void 0===a)throw Error("Invalid symbol error");a.forEach(a=>{b.push(`${g[e].indicesSet(`input${e}Indices`,a,i.indicesGet("outputIndices",c))}`)})}})}else e.lhs.forEach((b,d)=>{if(a.inputIndices.includes(d)){let a=b.symbolToIndices.get(j);if(void 0===a)throw Error("Invalid symbol error");a.forEach(a=>{c.push(`${g[d].indicesSet(`input${d}Indices`,a,`${j}`)}`)}),h.push(`prod *= ${g[d].getByIndices(`input${d}Indices`)};`)}}),d.push(`for(var ${j}: u32 = 0; ${j} < uniforms.${j+"_max"}; ${j}++) {`),f.push("}")});let l=k?[...b,`let sum = ${g.map((a,b)=>a.getByIndices(`input${b}Indices`)).join(" * ")};`]:[...b,"var sum = 0.0;",...d,...c,"var prod = 1.0;",...h,"sum += prod;",...f];return`
            ${a.registerUniforms(j.map(a=>({name:`${a+"_max"}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...g,i)}

            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${i.offsetToIndices("global_idx")};
            ${g.map((a,b)=>`var input${b}Indices: ${g[b].type.indices};`).join(`
`)}
            ${l.join(`
`)};
            ${i.setByOffset("global_idx","sum")};
          }`}}))},dM=a=>{let b=a.equation.replace(/\s+/g,"");return a6({equation:b})}}),fP=M(()=>{fh(),fo(),fp(),dN=(a,b)=>{let c=a.length-b.length,d=[];for(let b=0;b<c;++b)d.push(a[b]);for(let e=0;e<b.length;++e)d.push(1===b[e]?a[e+c]:b[e]);return d},dO=a=>{var b;let c,d,e,f,g,h,i,j,k,l;(a=>{if(!a||2!==a.length)throw Error("Expand requires 2 input.");let b=a[0].dims,c=Array.from(a[1].getBigInt64Array(),Number),d=c.length<b.length?0:c.length-b.length,e=b.length<c.length?0:b.length-c.length;for(;d<c.length&&e<b.length;++d,++e)if(c[d]!==b[e]&&1!==c[d]&&1!==b[e])throw Error("Expand requires shape to be broadcastable to input")})(a.inputs),a.compute((f=(c=e=(b=a.inputs)[0].dims,d=Array.from(b[1].getBigInt64Array(),Number),c.length>d.length?dN(c,d):dN(d,c)),h=9===(g=b[0].dataType)||1===a9.size(e),i=9===g||e.length>0&&e[e.length-1]%4==0?4:1,j=h||f.length>0&&f[f.length-1]%4==0?4:1,l=[{type:12,data:k=Math.ceil(a9.size(f)/j)},...bi(e,f)],{name:"Expand",shaderCache:{hint:`${f.length};${i}${j}`,inputDependencies:["rank"]},getShaderSource:a=>{let b=bp("input",g,e.length,i),c=bq("output",g,f.length,j),d;if(9===g){let a=(a,d,e="")=>`
          let outputIndices${d} = ${c.offsetToIndices(`outputOffset + ${d}u`)};
          let offset${d} = ${b.broadcastedIndicesToOffset(`outputIndices${d}`,c)};
          let index${d} = offset${d} / 4u;
          let component${d} = offset${d} % 4u;
          ${a}[${d}] = ${e}(${b.getByOffset(`index${d}`)}[component${d}]);
        `;d=`
        let outputOffset = global_idx * ${j};
        var data = vec4<u32>(0);
        ${a("data",0,"u32")}
        ${a("data",1,"u32")}
        ${a("data",2,"u32")}
        ${a("data",3,"u32")}
        ${c.setByOffset("global_idx","data")}
      }`}else d=`
        let outputIndices = ${c.offsetToIndices(`global_idx * ${j}`)};
        let inputOffset = ${b.broadcastedIndicesToOffset("outputIndices",c)};
        let data = ${c.type.value}(${b.getByOffset(`inputOffset / ${i}`)});
        ${c.setByOffset("global_idx","data")}
      }`;return`
    ${a.registerUniform("vec_size","u32").declareVariables(b,c)}
    ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${d}`},getRunData:()=>({outputs:[{dims:f,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:l})}),{inputs:[0]})}}),fQ=M(()=>{fh(),fo(),fp(),fx(),dP=a=>{var b;let c,d,e,f;a.inputs.length<2||0===a9.size(a.inputs[1].dims)?cM(a):a.compute((c=(b=a.inputs)[0].dataType,d=a9.size(b[0].dims),f=(e=a9.size(b[1].dims))%4==0,{name:"FastGeluWithBias",shaderCache:{hint:`${f}`,inputDependencies:["type","type"]},getShaderSource:a=>{let b=bp("x",c,[1],4),d=bp("bias",c,[1],4),e=bq("y",c,[1],4),g=a=>`
      let bias${a}_offset: u32 = (global_idx * 4 + ${a}) % uniforms.bias_size;
      let bias${a} = ${d.getByOffset(`bias${a}_offset / 4`)}[bias${a}_offset % 4];`,h=f?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${g(0)}${g(1)}${g(2)}${g(3)}
      let bias = ${b.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms([{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}]).declareVariables(b,d,e)}

    ${cK(bh(c))}

    ${a.mainStart(be)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${b.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${e.setByOffset("global_idx",cL("x_in"))}
    }`},getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(d/4)},{type:12,data:e}],dispatchGroup:{x:Math.ceil(d/be/4)}})}))}}),fR=M(()=>{fh(),fo(),fn(),fp(),dQ=a=>a6({axis:a.axis}),dR=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m;(a=>{if(!a||2!==a.length)throw Error("Gather requires 2 inputs.")})(a.inputs),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=e.length,h=a9.normalizeAxis(d.axis,g),(i=e.slice(0)).splice(h,1,...f),j=e[h],k=9===c[0].dataType?4:1,m=[{type:12,data:l=Math.ceil(a9.size(i)/k)},{type:6,data:j},{type:12,data:h},...bi(c[0].dims,c[1].dims,i)],{name:"Gather",shaderCache:{hint:d.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:m}),getShaderSource:a=>{let b=bp("data",c[0].dataType,c[0].dims.length,k),d=bp("inputIndices",c[1].dataType,c[1].dims.length),e=bq("output",c[0].dataType,i.length,k),j=a=>{let c=f.length,e=`var indicesIndices${a}  = ${d.type.indices}(0);`;for(let b=0;b<c;b++)e+=`${c>1?`indicesIndices${a}[${b}]`:`indicesIndices${a}`} = ${i.length>1?`outputIndices${a}[uniforms.axis + ${b}]`:`outputIndices${a}`};`;e+=`
          var idx${a} = ${d.getByIndices(`indicesIndices${a}`)};
          if (idx${a} < 0) {
            idx${a} = idx${a} + uniforms.axisDimLimit;
          }
          var dataIndices${a} : ${b.type.indices};
        `;for(let b=0,d=0;b<g;b++)b===h?(e+=`${g>1?`dataIndices${a}[${b}]`:`dataIndices${a}`} = u32(idx${a});`,d+=c):(e+=`${g>1?`dataIndices${a}[${b}]`:`dataIndices${a}`} = ${i.length>1?`outputIndices${a}[${d}]`:`outputIndices${a}`};`,d++);return e},l;if(9===c[0].dataType){let a=(a,c,d="")=>`
          let outputIndices${c} = ${e.offsetToIndices(`outputOffset + ${c}u`)};
          ${j(c)};
          let offset${c} = ${b.indicesToOffset(`dataIndices${c}`)};
          let index${c} = offset${c} / 4u;
          let component${c} = offset${c} % 4u;
          ${a}[${c}] = ${d}(${b.getByOffset(`index${c}`)}[component${c}]);
        `;l=`
        let outputOffset = global_idx * ${k};
        var value = vec4<u32>(0);
        ${a("value",0,"u32")}
        ${a("value",1,"u32")}
        ${a("value",2,"u32")}
        ${a("value",3,"u32")}
        ${e.setByOffset("global_idx","value")}
      `}else l=`
      let outputIndices = ${e.offsetToIndices("global_idx")};
      ${j("")};
      let value = ${b.getByIndices("dataIndices")};
      ${e.setByOffset("global_idx","value")};
      `;return`
      ${a.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(b,d,e)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${l}
      }`}}))}}),fS=M(()=>{fh(),fo(),fp(),dS=(a,b)=>{var c,d,e,f,g,h;let i,j,k=a.inputs,l=k[0].dims,m=k[0].dataType,n=k[1].dims,o=n[n.length-1],p=a9.sizeToDimension(n,n.length-1),q=a9.sizeFromDimension(l,b.batchDims+o),r=a9.sizeToDimension(l,b.batchDims),s=a9.sizeFromDimension(l,b.batchDims),t=Array(o),u=q;for(let a=0;a<o;++a)t[o-1-a]=u,u*=l[b.batchDims+o-1-a];let v=(c=a,d=k[1],e=t,f=b.batchDims,g=l,i=[{type:12,data:h=p},{type:12,data:f},{type:12,data:g},{type:12,data:e},{type:12,data:p/r},{type:12,data:s},{type:12,data:o}],j=[h],i.push(...bi(d.dims,j)),c.compute({name:"computeSliceOffsets",shaderCache:{hint:`${g.length}_${e.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:j,dataType:c.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:i}),getShaderSource:a=>{let b=bp("indices_data",d.dataType,d.dims.length),c=bq("input_slice_offsets_data",12,1,1),f=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:g.length},{name:"sizes_from_slice_dims_data",type:"u32",length:e.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${a.registerUniforms(f).declareVariables(b,c)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${1===g.length?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${1===e.length?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`}},{inputs:[d],outputs:[-1]})[0]),w=b.batchDims+o;if(w>l.length)throw Error("last dimension of indices must not be larger than rank of input tensor");let x=n.slice(0,-1).concat(l.slice(w)),y=a9.size(x),z=[{type:12,data:y},{type:12,data:q},...bi(k[0].dims,v.dims,x)];a.compute({name:"GatherND",shaderCache:{hint:b.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:m}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:z}),getShaderSource:a=>{let b=bp("data",k[0].dataType,k[0].dims.length),c=bp("slice_offsets",12,v.dims.length),d=bq("output",k[0].dataType,x.length);return`
          ${a.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(b,c,d)}
            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`}},{inputs:[k[0],v]})},dT=a=>({batchDims:a.batch_dims,cacheKey:""})}),fT=M(()=>{fh(),fo(),fn(),fp(),dU=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n;((a,b)=>{if(a.length<3||a.length>4)throw Error("GatherBlockQuantized requires 3 or 4 inputs.");let c=a9.normalizeAxis(b.quantizeAxis,a[0].dims.length),d=b.blockSize,e=a[0],f=a[2],g=4===a.length?a[3]:void 0;if(f.dims.length!==e.dims.length||!e.dims.map((a,b)=>b===c?Math.ceil(a/d)===f.dims[b]:a===f.dims[b]).reduce((a,b)=>a&&b,!0))throw Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(g){if(g.dataType!==e.dataType)throw Error("Zero point must have the same data type as the input tensor.");if(g.dims.length!==f.dims.length||!g.dims.map((a,b)=>a===f.dims[b]).reduce((a,b)=>a&&b,!0))throw Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}})(a.inputs,b),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=e.length,h=a9.normalizeAxis(d.gatherAxis,g),i=a9.normalizeAxis(d.quantizeAxis,g),(j=e.slice(0)).splice(h,1,...f),k=a9.size(j),l=c[2].dataType,m=22===c[0].dataType,n=[{type:12,data:k},{type:12,data:i},{type:12,data:h},{type:12,data:d.blockSize},...bi(...c.map((a,b)=>a.dims),j)],{name:"GatherBlockQuantized",shaderCache:{hint:`${d.cacheKey};${c.filter((a,b)=>1!==b).map(a=>a.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:c.length},(a,b)=>"rank")},getRunData:()=>({outputs:[{dims:j,dataType:l}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:n}),getShaderSource:a=>{let b=bp("data",c[0].dataType,c[0].dims.length),d=bp("inputIndices",c[1].dataType,c[1].dims.length),g=bp("scales",c[2].dataType,c[2].dims.length),i=c.length>3?bp("zeroPoint",c[3].dataType,c[3].dims.length):void 0,k=bq("output",l,j.length),n=[b,d,g];return i&&n.push(i),`
        ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}]).declareVariables(...n,k)}
        ${a.mainStart()}
        let output_indices = ${k.offsetToIndices("global_idx")};
        var indices_indices = ${d.type.indices}(0);
        ${f.length>1?`
          for (var i: u32 = 0; i < ${f.length}; i++) {
            let index = ${k.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${d.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${k.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${b.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${k.indicesGet("output_indices","i")};
          ${b.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${d.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${e[h]};
        }
        ${b.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${j.length}; i++) {
          let index = ${k.indicesGet("output_indices",`i + ${f.length} - 1`)};
          ${b.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${b.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${b.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${g.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${g.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${g.getByIndices("scale_indices")};
        ${i?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${i.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${i.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${bh(l)}(quantized_data - zero_point) * scale;
        ${k.setByOffset("global_idx","dequantized_data")};
    }`}}))},dV=a=>a6({blockSize:a.blockSize,gatherAxis:a.gatherAxis,quantizeAxis:a.quantizeAxis})}),fU=M(()=>{fh(),fo(),fn(),fp(),dW=a=>a6({axis:a.axis}),dX=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q;(a=>{if(!a||2!==a.length)throw Error("GatherElements requires 2 inputs.");if(a[0].dims.length<1)throw Error("GatherElements requires that the data input be rank >= 1.");if(a[0].dims.length!==a[1].dims.length)throw Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)})(a.inputs),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[0].dataType,g=e.length,h=c[1].dims,i=c[1].dataType,k=e[j=a9.normalizeAxis(d.axis,g)],l=h.slice(0),m=a9.size(l),n=bp("input",f,g),o=bp("indicesInput",i,h.length),p=bq("output",f,l.length),(q=[{type:12,data:m},{type:6,data:k},{type:12,data:j}]).push(...bi(e,h,l)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:q}),getShaderSource:a=>`
      ${a.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(n,o,p)}
      ${a.mainStart()}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${p.offsetToIndices("global_idx")};

      var idx = ${o.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${n.type.indices}(outputIndices);
      ${n.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${n.getByIndices("inputIndices")};

      ${p.setByOffset("global_idx","value")};
  }`}))}}),fV=M(()=>{fh(),fo(),fp(),dY=a=>({transA:a.transA,transB:a.transB,alpha:a.alpha,beta:a.beta,cacheKey:`${a.transA};${a.transB};${1===a.alpha}`}),dZ=(a,b)=>{(a=>{if(!a)throw Error("Input is missing");if(a.length<2||a.length>3)throw Error("Invaid input number.");if(3===a.length&&a[2].dims.length>2)throw Error("Invalid input shape of C");if(a[0].dataType!==a[1].dataType||3===a.length&&a[0].dataType!==a[2].dataType)throw Error("Input types are mismatched")})(a.inputs),a.compute(((a,b)=>{let c=a[0].dims.slice(),d=a[1].dims.slice(),[e,f,g]=bb.getShapeOfGemmResult(c,b.transA,d,b.transB,3===a.length?a[2].dims:void 0),h=[e,f],i=Math.ceil(f/16),j=Math.ceil(e/16),k=(a9.size(h),[{type:12,data:i},{type:12,data:e},{type:12,data:f},{type:12,data:g},{type:1,data:b.alpha},{type:1,data:b.beta}]),l=["type","type"];return 3===a.length&&(k.push(...bi(a[2].dims)),l.push("rank")),k.push(...bi(h)),{name:"GemmShared",shaderCache:{hint:`${b.cacheKey}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:h,dataType:a[0].dataType}],dispatchGroup:{x:i*j},programUniforms:k}),getShaderSource:c=>{let d=bp("a",a[0].dataType,a[0].dims),e=bp("b",a[1].dataType,a[1].dims),f=null,g=[d,e];3===a.length&&(f=bp("c",a[2].dataType,a[2].dims.length),g.push(f));let i=bq("output",a[0].dataType,h.length);g.push(i);let j="",k="";b.transA&&b.transB?(k=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):b.transA&&!b.transB?(k=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!b.transA&&b.transB?(k=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):b.transA||b.transB||(k=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let l=1===b.alpha?"":"value *= uniforms.alpha;";return`
  ${c.registerUniforms([{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}]).declareVariables(...g)}
  var<workgroup> tile_a: array<array<${d.type.storage}, 16>, 16>;
  var<workgroup> tile_b: array<array<${e.type.storage}, 16>, 16>;
  ${c.mainStart([16,16,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * 16;
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * 16;
    let num_tiles = (uniforms.K - 1) / 16 + 1;
    var k_start = 0u;
    var value = ${i.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${k}
      k_start = k_start + 16;
      workgroupBarrier();

      for (var k: u32 = 0u; k < 16; k++) {
        ${j}
      }
      workgroupBarrier();
    }

    ${l}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${null!=f?`let cOffset = ${f.broadcastedIndicesToOffset("vec2(m, n)",i)}; value += ${i.type.value}(uniforms.beta) * ${f.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`}}})(a.inputs,b))}}),fW=M(()=>{fh(),fo(),fn(),fp(),[d$,d_,d0,d1]=[0,1,2,3],d2=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,d3=(a,b)=>{var c,d;let e,f,g,h,i,j,k;(a=>{if(4!==a[0].dims.length)throw Error("only 4-D tensor is supported.");if(a[0].dims.length!==a[1].dims.length)throw Error("input dimensions must be equal to grid dimensions");if(a[0].dims.length-2!==a[1].dims[a[1].dims.length-1])throw Error(`last dimension of grid must be equal to ${a[0].dims.length-2}`);if(a[0].dims[0]!==a[1].dims[0])throw Error("grid batch size must match input batch size")})(a.inputs),a.compute((c=a.inputs,d=b,e=bp("x",c[0].dataType,c[0].dims.length),f=[c[1].dims[0],c[1].dims[1],c[1].dims[2]],g=bp("grid",c[1].dataType,f.length,2),h=[c[0].dims[0],c[0].dims[1],c[1].dims[1],c[1].dims[2]],"NHWC"===d.format&&(h=[c[0].dims[0],c[1].dims[1],c[1].dims[2],c[0].dims[3]],[d$,d_,d0,d1]=[0,3,1,2]),i=bq("output",c[0].dataType,h.length),j=e.type.value,k=[{type:12,data:a9.size(h)},...bi(c[0].dims,f,h)],{name:"GridSample",shaderCache:{hint:`${d.cacheKey}`,inputDependencies:["type","type"]},getRunData:a=>{let b=a9.size(h);return{outputs:[{dims:h,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:k}},getShaderSource:a=>{let b,c,f,h,k,l,m,n,o;return`
  ${a.registerUniform("output_size","u32").declareVariables(e,g,i)}
  ${d2}
  ${b=j,`
  fn gs_bicubic_interpolate(p: mat4x4<${b}>, x: f32, y: f32) -> ${b} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${b}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`}
  ${c=d,`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${0===c.alignCorners?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`}
  ${f=d,`
  ${"reflection"===f.paddingMode?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`}
  ${h=e,k=j,l=d,`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${k} {
     var pixel = ${k}(0);
     var indices = vec4<u32>(0);
     indices[${d$}] = batch;
     indices[${d_}] = channel;`+(()=>{switch(l.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${d0}] = u32(r);
            indices[${d1}] = u32(c);
          }
        `;case"border":return`
          indices[${d0}] = u32(clamp(r, 0, H - 1));
          indices[${d1}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${d0}] = gs_reflect(r, border[1], border[3]);
          indices[${d1}] = gs_reflect(c, border[0], border[2]);
        `;default:throw Error(`padding mode ${l.paddingMode} is not supported`)}})()+`
    return ${h.getByIndices("indices")};
  }
`}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${d0}]);
      let W_in = i32(uniforms.x_shape[${d1}]);

      ${0===d.alignCorners?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${i.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${d$}], indices[${d0}], indices[${d1}]);
      let nxy = ${g.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${m=i,n=j,o=d,(()=>{switch(o.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${d$}], indices[${d_}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${d$}], indices[${d_}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${d$}], indices[${d_}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${d$}], indices[${d_}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${d$}], indices[${d_}], border);

          let dx2 = ${n}(f32(x2) - x);
          let dx1 = ${n}(x - f32(x1));
          let dy2 = ${n}(f32(y2) - y);
          let dy1 = ${n}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${n}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${d$}], indices[${d_}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw Error(`mode ${o.mode} is not supported`)}})()+`${m.setByOffset("global_idx","result")}`}
  }`}}))},d4=a=>a6({alignCorners:a.align_corners,mode:a.mode,paddingMode:a.padding_mode,format:a.format})}),fX=M(()=>{fh(),fo(),fn(),fl(),fu(),fp(),fq(),d5=(a,b)=>a.length>b&&a[b].dims.length>0?a[b]:void 0,d6=a=>a6({...a}),d7=a6({perm:[0,2,1,3]}),d8=(a,b,c,d,e,f,g,h)=>{var i,j,k,l,m,n,o;let p,q,r,s=f;if(!(g&&a9.size(g.dims)>0))return 3===f.dims.length&&(s=f.reshape([b,d,c,e])),1===c||1===d?s:a.compute(bw(s,d7.perm),{inputs:[s],outputs:[-1]})[0];if(1===d)throw Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return s=(i=a,j=f,k=g,l=b,m=d,n=c*e,o=h,p=[l,m,n],r=[{type:12,data:q=a9.size(p)},{type:12,data:o},{type:12,data:n}],s=i.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:p,dataType:j.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(q/64)},programUniforms:r}),getShaderSource:a=>{let b=bq("qkv_with_bias",j.dataType,p),c=bp("qkv",j.dataType,p),d=bp("bias",k.dataType,p);return`
  ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}]).declareVariables(c,d,b)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`}},{inputs:[j,k],outputs:[-1]})[0]).reshape([b,d,c,e]),1===c||1===d?s:a.compute(bw(s,d7.perm),{inputs:[s],outputs:[-1]})[0]},d9=(a,b)=>{let c=((a,b)=>{let c,d=a[0],e=d5(a,1),f=d5(a,2),g=d5(a,3),h=d5(a,4),i=d5(a,5),j=d5(a,6),k=d5(a,7);if(3!==d.dims.length&&5!==d.dims.length)throw Error("Input query is expected to have 3 or 5 dimensions");let l=d.dims[0],m=d.dims[1],n=3===d.dims.length?d.dims[2]:b.numHeads*d.dims[4],o=m,p=0,q=0,r=Math.floor(n/b.numHeads);if(j&&k&&a9.size(j.dims)&&a9.size(k.dims)){if(4!==j.dims.length)throw Error('Input "past_key" is expected to have 4 dimensions');if(j.dims[0]!==l||j.dims[1]!==b.numHeads||j.dims[3]!==r)throw Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(k.dims[0]!==l||k.dims[1]!==b.numHeads||k.dims[3]!==r)throw Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(j.dims[2]!==k.dims[2])throw Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(4!==k.dims.length)throw Error('Input "past_value" is expected to have 4 dimensions');p=j.dims[2],q=j.dims[2]}else if(j&&a9.size(j.dims)||k&&a9.size(k.dims))throw Error('Input "past_key" and "past_value" shall be both present or both absent');if(e&&a9.size(e.dims)>0){if(3!==d.dims.length)throw Error('Input "query" is expected to have 3 dimensions when key is given');if(e.dims.length<3||e.dims.length>5)throw Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(d.dims[0]!==e.dims[0])throw Error('Input "query" and "key" shall have same dim 0 (batch size)');if(3===e.dims.length){if(e.dims[2]!==d.dims[2])throw Error('Input "query" and "key" shall have same dim 2 (hidden_size)');c=2,o=e.dims[1]}else if(5===e.dims.length){if(e.dims[2]!==b.numHeads||2!==e.dims[3]||e.dims[4]!==r)throw Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(f)throw Error('Expect "value" be none when "key" has packed kv format.');c=5,o=e.dims[1]}else{if(e.dims[1]!==b.numHeads||e.dims[3]!==r)throw Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');c=0,o=e.dims[2]}}else{if(5!==d.dims.length)throw Error('Input "query" is expected to have 5 dimensions when key is empty');if(d.dims[2]!==b.numHeads||3!==d.dims[3])throw Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');c=3}if(g&&a9.size(g.dims)>0){if(1!==g.dims.length)throw Error('Input "bias" is expected to have 1 dimension');if(e&&5===e.dims.length&&2===e.dims[3])throw Error("bias is not allowed for packed kv.")}let s=p+o,t=0;if(h&&a9.size(h.dims)>0){t=8;let a=h.dims;throw 1===a.length?a[0]===l?t=1:a[0]===3*l+2&&(t=3):2===a.length&&a[0]===l&&a[1]===s&&(t=5),8===t?Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):Error("Mask not supported")}let u=!1,v=n;if(f&&a9.size(f.dims)>0){if(3!==f.dims.length&&4!==f.dims.length)throw Error('Input "value" is expected to have 3 or 4 dimensions');if(d.dims[0]!==f.dims[0])throw Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(3===f.dims.length){if(o!==f.dims[1])throw Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');v=f.dims[2]}else{if(o!==f.dims[2])throw Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');v=f.dims[1]*f.dims[3],u=!0}}if(h&&a9.size(h.dims)>0)throw Error("Key padding mask is not supported");if(i&&a9.size(i.dims)>0){if(4!==i.dims.length)throw Error('Input "attention_bias" is expected to have 4 dimensions');if(i.dims[0]!==l||i.dims[1]!==b.numHeads||i.dims[2]!==m||i.dims[3]!==s)throw Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:m,pastSequenceLength:p,kvSequenceLength:o,totalSequenceLength:s,maxSequenceLength:q,inputHiddenSize:0,hiddenSize:n,vHiddenSize:v,headSize:r,vHeadSize:Math.floor(v/b.numHeads),numHeads:b.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:b.maskFilterValue,maskType:t,scale:b.scale,broadcastResPosBias:!1,passPastInKv:u,qkvFormat:c}})(a.inputs,b),d=a.inputs[0],e=d5(a.inputs,1),f=d5(a.inputs,2),g=d5(a.inputs,3),h=d5(a.inputs,4),i=d5(a.inputs,5),j=d5(a.inputs,6),k=d5(a.inputs,7);if(5===d.dims.length)throw Error("Packed QKV is not implemented");if(e?.dims.length===5)throw Error("Packed KV is not implemented");let l=e&&f&&4===e.dims.length&&4===f.dims.length,m=d8(a,c.batchSize,c.numHeads,c.sequenceLength,c.headSize,d,g,0);if(l)return b7(a,m,e,f,h,void 0,j,k,i,c);if(!e||!f)throw Error("key and value must be provided");let n=d8(a,c.batchSize,c.numHeads,c.kvSequenceLength,c.headSize,e,g,c.hiddenSize),o=d8(a,c.batchSize,c.numHeads,c.kvSequenceLength,c.vHeadSize,f,g,2*c.hiddenSize);b7(a,m,n,o,h,void 0,j,k,i,c)}}),fY=M(()=>{fh(),fo(),fn(),fp(),ea=(a,b)=>{let c=a[0].dims,d=a9.size(c),e=a[0].dataType,f=a9.normalizeAxis(b.axis,c.length),g=Array(b.numOutputs),h=bp("input",e,c.length),i=Array(b.numOutputs),j=[],k=[],l=0,m=[{type:12,data:d}];for(let d=0;d<b.numOutputs;d++){l+=b.splitSizes[d],i[d]=l;let h=c.slice();h[f]=b.splitSizes[d],k.push(h),g[d]=bq(`output${d}`,e,h.length),j.push({dims:k[d],dataType:a[0].dataType})}return m.push({type:12,data:i},...bi(c,...k)),{name:"Split",shaderCache:{hint:b.cacheKey,inputDependencies:["rank"]},getShaderSource:a=>{let b;return`
  ${a.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",i.length).declareVariables(h,...g)}
  ${b=i.length,`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${b}u; i += 1u ) {
    if (index < ${bn("uniforms.size_in_split_axis","i",b)}) {
        return i;
    }
    }
    return ${b}u;
}`}
  ${(a=>{let b=a.length,c=[];for(let d=0;d<b;++d){let e=a[d].setByIndices("indices","input[global_idx]");1===b?c.push(e):0===d?c.push(`if (output_number == ${d}u) { ${e} }`):d===b-1?c.push(`else { ${e} }`):c.push(`else if (output_number == ${d}) { ${e} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${a[0].type.indices}, global_idx: u32) {
        ${c.join(`
`)}
      }`})(g)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${h.offsetToIndices("global_idx")};
    var index = ${h.indicesGet("indices",f)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${bn("uniforms.size_in_split_axis","output_number - 1u",i.length)};
      ${h.indicesSet("indices",f,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`},getRunData:()=>({outputs:j,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m})}},eb=(a,b)=>{let c,d;var e,f,g=a.inputs;if(!g||g.length<1)throw Error("too few inputs");let h=1===a.inputs.length?b:(e=a.inputs,c=[],d=(f=b).numOutputs,e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>c.push(Number(a))),d=c.length),a6({numOutputs:d,axis:f.axis,splitSizes:c}));a.compute(ea(a.inputs,h),{inputs:[0]})},ec=a=>{let b=a.axis,c=a.splitSizes,d=a.numOutputs<0?c.length:a.numOutputs;if(d!==c.length)throw Error("numOutputs and splitSizes lengh must be equal");return a6({axis:b,numOutputs:d,splitSizes:c})}}),fZ=M(()=>{fn(),fu(),fX(),fY(),fq(),ed=a6({perm:[0,2,1,3]}),ee=(a,b,c)=>{let d=b,e=c.kvNumHeads;return 3===b.dims.length&&0!==c.kvSequenceLength&&(d=b.reshape([c.batchSize,c.kvSequenceLength,e,c.headSize]),d=a.compute(bw(d,ed.perm),{inputs:[d],outputs:[-1]})[0]),d},ef=(a,b)=>{let c=((a,b)=>{if(b.doRotary)throw Error("GroupQuerryAttention do_rotary attribute is not supported");if(b.doRotary&&a.length<=7)throw Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let c=a[0],d=a[1],e=a[2],f=a[3],g=a[4];if(-1!==b.localWindowSize)throw Error("Local attention is not supported");if(0!==b.softcap)throw Error("Softcap is not supported");if(0!==b.rotaryInterleaved)throw Error("Rotary interleaved is not supported");if(b.smoothSoftmax)throw Error("Smooth softmax is not supported");if(3!==c.dims.length&&5!==c.dims.length)throw Error("Input query is expected to have 3 or 5 dimensions");let h=c.dims[0],i=c.dims[1],j=3===c.dims.length?c.dims[2]:b.numHeads*c.dims[4],k=i,l=0,m=!d||0===d.dims.length,n=Math.floor(m?j/(b.numHeads+2*b.kvNumHeads):j/b.numHeads);m&&(j=n*b.numHeads);let o=f&&0!==f.dims.length,p=g&&0!==g.dims.length;if(o&&4===f.dims.length&&f.dims[0]===h&&f.dims[1]!==b.kvNumHeads&&f.dims[2]===b.kvNumHeads&&f.dims[3]===n)throw Error("BSNH pastKey/pastValue is not supported");if(o&&p){if(4!==f.dims.length)throw Error('Input "past_key" is expected to have 4 dimensions');if(4!==g.dims.length)throw Error('Input "past_value" is expected to have 4 dimensions');l=f.dims[2]}else if(o||p)throw Error('Input "past_key" and "past_value" shall be both present or both absent');let q=1;if(d&&d.dims.length>0){if(3!==c.dims.length)throw Error('Input "query" is expected to have 3 dimensions when key is given');if(d.dims.length<3||d.dims.length>5)throw Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(c.dims[0]!==d.dims[0])throw Error('Input "query" and "key" shall have same dim 0 (batch size)');if(3===d.dims.length){if(c.dims[2]%d.dims[2]!=0)throw Error('Dimension 2 of "query" should be a multiple of "key"');k=d.dims[1]}else if(5===d.dims.length){if(d.dims[2]!==b.numHeads||2!==d.dims[3]||d.dims[4]!==n)throw Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(e)throw Error('Expect "value" be none when "key" has packed kv format.');k=d.dims[1]}else{if(d.dims[1]!==b.numHeads||d.dims[3]!==n)throw Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');k=d.dims[2]}}else{if(3!==c.dims.length&&5!==c.dims.length)throw Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(5===c.dims.length&&(c.dims[2]!==b.numHeads||3!==c.dims[3]))throw Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');q=3}let r=!1,s=b.kvNumHeads?n*b.kvNumHeads:j;if(e&&e.dims.length>0){if(3!==e.dims.length&&4!==e.dims.length)throw Error('Input "value" is expected to have 3 or 4 dimensions');if(c.dims[0]!==e.dims[0])throw Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(3===e.dims.length){if(k!==e.dims[1])throw Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');s=e.dims[2]}else{if(k!==e.dims[2])throw Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');s=e.dims[1]*e.dims[3],r=!0}}let t=a.length>4?a[5]:void 0;if(t&&1!==t.dims.length&&t.dims[0]!==h)throw Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:h,sequenceLength:i,pastSequenceLength:l,kvSequenceLength:k,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:j,vHiddenSize:s,headSize:n,vHeadSize:Math.floor(s/b.kvNumHeads),numHeads:b.numHeads,kvNumHeads:b.kvNumHeads,nReps:b.numHeads/b.kvNumHeads,pastPresentShareBuffer:!1,maskType:0,scale:b.scale,broadcastResPosBias:!1,passPastInKv:r,qkvFormat:q}})(a.inputs,b);if(5===a.inputs[0].dims.length)throw Error("Packed QKV is not implemented");if(a.inputs[1]?.dims.length===5)throw Error("Packed KV is not implemented");let d=a.inputs[0],e=a.inputs[1]&&a.inputs[1].dims.length>0?a.inputs[1]:void 0,f=a.inputs[2]&&a.inputs[2].dims.length>0?a.inputs[2]:void 0,g=a.inputs[3]&&0!==a.inputs[3].dims.length?a.inputs[3]:void 0,h=a.inputs[4]&&0!==a.inputs[4].dims.length?a.inputs[4]:void 0,i=a.inputs.length>4?a.inputs[5]:void 0,j=a.inputs.length>5?a.inputs[6]:void 0,k=c.kvNumHeads?c.kvNumHeads:c.numHeads,l=a6({axis:2,numOutputs:3,splitSizes:[c.numHeads*c.headSize,k*c.headSize,k*c.headSize]}),[m,n,o]=e||f?[d,e,f]:a.compute(ea([d],l),{inputs:[d],outputs:[-1,-1,-1]}),p=d8(a,c.batchSize,c.numHeads,c.sequenceLength,c.headSize,m,void 0,0);b7(a,p,ee(a,n,c),ee(a,o,c),void 0,void 0,g,h,void 0,c,i,j)}}),f$=M(()=>{fh(),fo(),fq(),fp(),eg=(a,b,c,d,e,f,g,h)=>{let i=bj(f),j=1===i?"f32":`vec${i}f`,k=1===i?"vec2f":`mat2x${i}f`,l=e*g,m=64;1===l&&(m=256);let n=[e,g,f/i],o=[e,g,2],p=[];return p.push(...bi(n,o)),a.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${i};${h};${m}`,inputDependencies:["rank","type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:1}],dispatchGroup:{x:l},programUniforms:p}),getShaderSource:a=>{let e=bp("x",b.dataType,3,i),f=[e,bp("scale",c.dataType,c.dims),bp("bias",d.dataType,d.dims),bq("output",1,3,2)];return`
  var<workgroup> workgroup_shared : array<${k}, ${m}>;
  const workgroup_size = ${m}u;
  ${a.declareVariables(...f)}
  ${a.mainStart(m)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${j}(0);
    var squared_sum = ${j}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${j}(${e.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${k}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${bm("workgroup_shared[0][0]",i)} / f32(hight * ${i});
      let squared_sum_final = ${bm("workgroup_shared[0][1]",i)} / f32(hight * ${i});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${h}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`}},{inputs:[b,c,d],outputs:[-1]})[0]},eh=(a,b)=>{var c,d,e;let f,g,h,i,j,k,l,m,n;"NHWC"===b.format?((a,b,c)=>{let d=b[0].dims,e=d[0],f=d[d.length-1],g=a9.sizeFromDimension(d,1)/f,h=bj(f),i=a9.size(d)/h,j=[{type:12,data:g},{type:12,data:Math.floor(f/h)}],k=!1,l=[0,d.length-1];for(let a=0;a<d.length-2;a++)k=k||1!==d[a+1],l.push(a+1);let m=(k=k&&1!==d[d.length-1])?a.compute(bw(a.inputs[0],l),{inputs:[a.inputs[0]],outputs:[-1]})[0]:a.inputs[0].reshape(Array.from({length:d.length},(a,b)=>d[l[b]])),n=eg(a,m,b[1],b[2],e,g,f,c.epsilon);a.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${h}`,inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:d,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:j}),getShaderSource:a=>{let c=bg(b[0].dataType),e=1===h?"vec2f":`mat${h}x2f`,f=a=>{let b=0===a?"x":"y",d=1===h?"f32":`vec${h}f`;switch(h){case 1:return`${c}(${d}(scale.${b}))`;case 2:return`vec2<${c}>(${d}(scale[0].${b}, scale[1].${b}))`;case 4:return`vec4<${c}>(${d}(scale[0].${b}, scale[1].${b}, scale[2].${b}, scale[3].${b}))`;default:throw Error(`Not supported compoents ${h}`)}},g=bp("input",b[0].dataType,b[0].dims,h),i=bq("output",b[0].dataType,d,h);return`
  @group(0) @binding(0) var<storage, read> input : array<${g.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${e}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${i.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${a.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${f(0)}, ${f(1)});
  }`}},{inputs:[b[0],n]})})(a,a.inputs,b):(c=a,d=a.inputs,e=b,g=(f=d[0].dims)[0],h=f[1],i=a9.sizeFromDimension(f,2),j=bj(i),k=a9.size(f)/j,l=eg(c,d[0],d[1],d[2],g,i,h,e.epsilon),m=[g,h,i/j],n=[g,h],c.compute({name:"InstanceNormalization",shaderCache:{hint:`${j}`,inputDependencies:["type","none"]},getRunData:()=>({outputs:[{dims:f,dataType:d[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...bi(m,n,m)]}),getShaderSource:a=>{let b=bp("x",d[0].dataType,m.length,j),c=bp("scale_shift",1,n.length,2),e=bq("output",d[0].dataType,m.length,j),f=[b,c,e];return`
  ${a.registerUniform("output_size","u32").declareVariables(...f)}
  ${a.mainStart()}
  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${e.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${c.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${e.type.value}(scale_shift.x) + ${e.type.value}(scale_shift.y);
      ${e.setByOffset("global_idx","value")};
  }`}},{inputs:[d[0],l]}))}}),f_=M(()=>{fh(),fo(),fp(),ei=(a,b)=>{(a=>{if(!a||a.length<2)throw Error("layerNorm requires at least 2 inputs.")})(a.inputs),a.compute(((a,b,c)=>{let d=b.simplified,e=a[0].dims,f=a[1],g=!d&&a[2],h=a9.normalizeAxis(b.axis,e.length),i=a9.sizeToDimension(e,h),j=a9.sizeFromDimension(e,h),k=a9.size(f.dims),l=g?a9.size(g.dims):0;if(k!==j||g&&l!==j)throw Error(`Size of X.shape()[axis:] == ${j}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${k} and bias size of ${l}`);let m=[];for(let a=0;a<e.length;++a)a<h?m.push(e[a]):m.push(1);let n=bj(j),o=["type","type"],p=[{type:12,data:i},{type:1,data:j},{type:12,data:Math.floor(j/n)},{type:1,data:b.epsilon}];g&&o.push("type");let q=c>1,r=c>2,s=[{dims:e,dataType:a[0].dataType}];return q&&s.push({dims:m,dataType:1}),r&&s.push({dims:m,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${n};${c};${d}`,inputDependencies:o},getRunData:()=>({outputs:s,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:p}),getShaderSource:b=>{let c=bg(a[0].dataType),h=[bp("x",a[0].dataType,a[0].dims,n),bp("scale",f.dataType,f.dims,n)];return g&&h.push(bp("bias",g.dataType,g.dims,n)),h.push(bq("output",a[0].dataType,e,n)),q&&h.push(bq("mean_data_output",1,m)),r&&h.push(bq("inv_std_output",1,m)),`
  ${b.registerUniforms([{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}]).declareVariables(...h)}
  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${bk("f32",n)};
    var mean_square_vector = ${bk("f32",n)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${bl(c,n,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${bm("mean_vector",n)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${bm("mean_square_vector",n)} / uniforms.norm_size ${d?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${bl(c,n,"x[j + offset]")};
      let f32scale = ${bl(c,n,"scale[j]")};
      output[j + offset] = ${h[0].type.value}((f32input ${d?"":"- mean"}) * inv_std_dev * f32scale
        ${g?`+ ${bl(c,n,"bias[j]")}`:""}
      );
    }

    ${q?"mean_data_output[global_idx] = mean":""};
    ${r?"inv_std_output[global_idx] = inv_std_dev":""};
  }`}}})(a.inputs,b,a.outputCount))}}),f0=M(()=>{fo(),fE(),fF(),ej=a=>{var b=a.inputs;if(!b||2!==b.length)throw Error("MatMul requires 2 inputs.");if(b[0].dims[b[0].dims.length-1]!==b[1].dims[b[1].dims.length-2])throw Error("shared dimension does not match.");let c=a8.calcShape(a.inputs[0].dims,a.inputs[1].dims,!0);if(!c)throw Error("Can't use matmul on the given tensors");let d=c[c.length-1],e=a.inputs[0].dims[a.inputs[0].dims.length-1];if(d<8&&e<8)a.compute(db(a.inputs,{activation:""},c));else{let b=c[c.length-2],f=a9.size(a.inputs[0].dims.slice(0,-2)),g=a9.size(a.inputs[1].dims.slice(0,-2));if(1!==f&&1===b&&1===g){let b=a.inputs[0].reshape([1,f,e]),g=a.inputs[1].reshape([1,e,d]),h=[1,f,d],i=[b,g];a.compute(df(i,{activation:""},c,h),{inputs:i})}else a.compute(df(a.inputs,{activation:""},c))}}}),f1=M(()=>{fh(),fo(),fn(),fp(),ek=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U;((a,b)=>{if(a.length<3||a.length>4)throw Error("MatMulNBits requires 3 or 4 inputs");let c=a[0],d=c.dims.length;if(c.dims[d-1]!==b.k)throw Error("The last dim of input shape does not match the k value");let e=Math.floor((b.k+b.blockSize-1)/b.blockSize),f=b.blockSize/8*b.bits,g=a[1];if(!a9.areEqual(g.dims,[b.n,e,f]))throw Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let h=a[2].dims;if(a9.size(h)!==b.n*e)throw Error("scales input size error.");if(4===a.length){let c=a[3].dims,d=b.bits>4?b.n*e:b.n*Math.floor((e+1)/2);if(a9.size(c)!==d)throw Error("zeroPoints input size error.")}})(a.inputs,b),32===b.blockSize&&a.adapterInfo.isVendor("intel")&&a.adapterInfo.isArchitecture("gen-12lp")?a.compute((c=a.inputs,d=b,h=(g=c[0].dims).length,i=g[h-2],j=d.k,k=d.n,l=g.slice(0,h-2),m=a9.size(l),n=c[1].dims[2]/4,o=c[0].dataType,p=bj(d.k),q=bj(n),r=l.concat([i,k]),v=(u=(t=128/(s=k%8==0?8:k%4==0?4:1))*q*8)/p,w=u/d.blockSize,x=a9.size(r)/s,y=[],z=[m,i,j/p],(A=a9.convertShape(c[1].dims).slice()).splice(-1,1,n/q),y.push(...bi(z)),y.push(...bi(A)),y.push(...bi(c[2].dims)),4===c.length&&y.push(...bi(a9.convertShape(c[3].dims))),B=[m,i,k],y.push(...bi(B)),{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${d.blockSize};${p};${q};${t};${s}`,inputDependencies:Array(c.length).fill("rank")},getRunData:()=>({outputs:[{dims:r,dataType:o}],dispatchGroup:{x:x},programUniforms:y}),getShaderSource:a=>{let b=z.length,e=bp("a",c[0].dataType,b,p),f=bp("b",12,A.length,q),g=bp("scales",c[2].dataType,c[2].dims.length),h=[e,f,g],i=4===c.length?bp("zero_points",12,c[3].dims.length):void 0;i&&h.push(i);let j=B.length,k=bq("output",c[0].dataType,j),l=bg(c[0].dataType);return`
        var<workgroup> sub_a: array<${e.type.value}, ${v}>;
        var<workgroup> inter_results: array<array<${k.type.value}, ${t}>, ${s}>;
        ${a.declareVariables(...h,k)}
        ${a.mainStart([t,s,1])}
          let output_indices = ${k.offsetToIndices(`workgroup_index * ${s}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${w} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${v};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${v}; a_offset += 128)
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${e.getByIndices(`${e.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${e.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${w} + local_id.x;
            ${i?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${i.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${l}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${l}(8);`}
            let scale = ${g.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${f.getByIndices(`${f.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${d.blockSize/p};
            for (var i: u32 = 0; i < ${q}; i++) {
              ${(()=>{switch(p){case 1:return`
          let a_data0 = vec4<${l}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${l}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${l}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${l}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw Error(`${p}-component is not supported.`)}})()}
              let b_value = ${1===q?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${l}>(${Array.from({length:4},(a,b)=>`${l}(b_value_lower[${b}]), ${l}(b_value_upper[${b}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${l}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(a,b)=>`dot(a_data${b}, b_dequantized_values[${b}])`).join(" + ")};
              word_offset += ${8/p};
            }
            workgroupBarrier();
          }

          if (local_idx < ${s}) {
            var output_value: ${k.type.value} = ${k.type.value}(0);
            for (var b = 0u; b < ${t}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${k.setByIndices(`${k.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`}})):a.compute((e=a.inputs,f=b,D=(C=e[0].dims).length,E=C[D-2],F=f.k,G=f.n,H=C.slice(0,D-2),I=a9.size(H),J=e[1].dims[2]/4,K=e[0].dataType,L=bj(f.k),M=bj(J),N=bj(G),O=H.concat([E,G]),P=E>1&&G/N%2==0?2:1,Q=a9.size(O)/N/P,R=[],S=[I,E,F/L],(T=a9.convertShape(e[1].dims).slice()).splice(-1,1,J/M),R.push(...bi(S)),R.push(...bi(T)),R.push(...bi(e[2].dims)),4===e.length&&R.push(...bi(a9.convertShape(e[3].dims))),U=[I,E,G/N],R.push(...bi(U)),{name:"MatMulNBits",shaderCache:{hint:`${f.blockSize};${f.bits};${L};${M};${N};${P};64`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:O,dataType:K}],dispatchGroup:{x:Q},programUniforms:R}),getShaderSource:a=>{let b=S.length,c=bp("a",e[0].dataType,b,L),d=bp("b",12,T.length,M),g=bp("scales",e[2].dataType,e[2].dims.length),h=[c,d,g],i=4===e.length?bp("zero_points",12,e[3].dims.length):void 0;i&&h.push(i);let j=U.length,k=bq("output",e[0].dataType,j,N),l=bg(e[0].dataType),m=(()=>{switch(L){case 1:return`array<${l}, 8>`;case 2:return`mat4x2<${l}>`;case 4:return`mat2x4<${l}>`;default:throw Error(`${L}-component is not supported.`)}})();return`
        var<workgroup> workgroup_shared: array<${k.type.value}, ${64*P}>;
        ${a.declareVariables(...h,k)}
        ${a.mainStart([64,1,1])}
          let output_indices = ${k.offsetToIndices(`(global_idx / 64) * ${P}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += 64) {
            //process one block
            var word_offset: u32 = block * ${f.blockSize/L};
            ${(()=>{let a=`
            var col_index = col * ${N};
            ${i?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${l}(8);`}
            `;for(let b=0;b<N*P;b++)a+=`
            let scale${b} = ${g.getByOffset("col_index * nBlocksPerCol + block")};
            ${i?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${i.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${b} = ${l}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return a})()}
            for (var word: u32 = 0; word < ${J}; word += ${M}) {
              ${(()=>{let a=`col_index = col * ${N};`;for(let b=0;b<N*P;b++)a+=`
            let b${b}_data = ${d.getByIndices(`${d.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return a+`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${m};
            var b_dequantized_values: ${m};`})()}
              for (var i: u32 = 0; i < ${M}; i++) {
                ${(()=>{let a=`
          // reuse a data
            var input_offset = ${c.indicesToOffset(`${c.type.indices}(batch, row, word_offset)`)};
            var a_data: ${m};
            for (var j: u32 = 0; j < ${8/L}; j++) {
              a_data[j] = ${c.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let b=0;b<N*P;b++)a+=`
            b_value = ${1===M?`b${b}_data`:`b${b}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${m}(${Array.from({length:4},(a,b)=>`${l}(b_value_lower[${b}]), ${l}(b_value_upper[${b}])`).join(", ")});
            b_dequantized_values = ${1===L?`${m}(${Array.from({length:8},(a,c)=>`(b_quantized_values[${c}] - ${i?`zero_point${b}`:"zero_point"}) * scale${b}`).join(", ")});`:`(b_quantized_values - ${m}(${Array(8).fill(`${i?`zero_point${b}`:"zero_point"}`).join(",")})) * scale${b};`};
            workgroup_shared[local_id.x * ${P} + ${Math.floor(b/N)}]${N>1?`[${b%N}]`:""} += ${Array.from({length:8/L},(a,b)=>`${1===L?`a_data[${b}] * b_dequantized_values[${b}]`:`dot(a_data[${b}], b_dequantized_values[${b}])`}`).join(" + ")};
          `;return a})()}
                word_offset += ${8/L};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${P}) {
            var output_value: ${k.type.value} = ${k.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < 64u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${P};
            }
            ${k.setByIndices(`${k.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`}}))},el=a=>a6(a)}),f2=M(()=>{fh(),fo(),fp(),em=(a,b)=>{let c,d,e,f;var g,h,i=a.inputs;if(!i||i.length<1)throw Error("Too few inputs");if(1!==i[0].dataType&&10!==i[0].dataType)throw Error("Input type must be float or float16.");if(i.length>=2){let a=2*i[0].dims.length===i[1].dims[0];if(4===i.length&&(a=2*i[3].dims[0]===i[1].dims[0]),!a)throw Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}let j=((a,b)=>{if(!(a.length>1))return b;{let c=a[1].getBigInt64Array(),d=a.length>=3&&a[2].data?10===a[2].dataType?a[2].getUint16Array()[0]:a[2].getFloat32Array()[0]:0,e=a[0].dims.length,f=new Int32Array(2*e).fill(0);if(a.length>=4){let b=a[3].getBigInt64Array();for(let a=0;a<b.length;a++)f[Number(b[a])]=Number(c[a]),f[Number(b[a])+e]=Number(c[a+b.length])}else c.forEach((a,b)=>f[Number(b)]=Number(a));let g=[];return f.forEach(a=>g.push(a)),{mode:b.mode,value:d,pads:g}}})(a.inputs,b);a.compute((g=a.inputs,h=j,c=a9.padShape(g[0].dims.slice(),h.pads),d=g[0].dims,e=[{type:12,data:a9.size(c)},{type:6,data:h.pads}],f=g.length>=3&&g[2].data,0===h.mode&&e.push({type:f?g[2].dataType:1,data:h.value}),e.push(...bi(g[0].dims,c)),{name:"Pad",shaderCache:{hint:`${h.mode}${f}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:c,dataType:g[0].dataType}],dispatchGroup:{x:Math.ceil(a9.size(c)/64)},programUniforms:e}),getShaderSource:a=>{let b=bq("output",g[0].dataType,c.length),e=bp("x",g[0].dataType,d.length),i=e.type.value,j=((a,b,c)=>{switch(c.mode){case 0:var d=a,e=b,f=c.pads.length;let g="";for(let a=e-1;a>=0;--a)g+=`
            k = i32(${d.indicesGet("indices",a)}) - ${bn("uniforms.pads",a,f)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${bn("uniforms.x_shape",a,e)})) {
              break;
            }
            offset += k * i32(${bn("uniforms.x_strides",a,e)});
        `;return`
          value = ${d.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${g}
            value = x[offset];
          }
      `;case 1:var h=a,i=b,j=c.pads.length;let k="";for(let a=i-1;a>=0;--a)k+=`
                k = i32(${h.indicesGet("indices",a)}) - ${bn("uniforms.pads",a,j)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${bn("uniforms.x_shape",a,i)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${bn("uniforms.x_shape",a,i)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${bn("uniforms.x_strides",a,i)});
            `;return`
              var offset = 0;
              var k = 0;
              ${k}
              value = x[offset];
          `;case 2:var l=a,m=b,n=c.pads.length;let o="";for(let a=m-1;a>=0;--a)o+=`
                k = i32(${l.indicesGet("indices",a)}) - ${bn("uniforms.pads",a,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${bn("uniforms.x_shape",a,m)})) {
                  k = i32(${bn("uniforms.x_shape",a,m)}) - 1;
                }
                offset += k * i32(${bn("uniforms.x_strides",a,m)});
            `;return`
              var offset = 0;
              var k = 0;
              ${o}
              value = x[offset];
          `;case 3:var p=a,q=b,r=c.pads.length;let s="";for(let a=q-1;a>=0;--a)s+=`
                k = i32(${p.indicesGet("indices",a)}) - ${bn("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${bn("uniforms.x_shape",a,q)}]);
                }
                if (k >= i32(${bn("uniforms.x_shape",a,q)})) {
                  k -= i32(${bn("uniforms.x_shape",a,q)});
                }
                offset += k * i32(${bn("uniforms.x_strides",a,q)});
            `;return`
              var offset = 0;
              var k = 0;
              ${s}
              value = x[offset];
          `;default:throw Error("Invalid mode")}})(b,d.length,h),k=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:h.pads.length}];return 0===h.mode&&k.push({name:"constant_value",type:f?i:"f32"}),`
            ${a.registerUniforms(k).declareVariables(e,b)}
            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${b.offsetToIndices("global_idx")};

            var value = ${i}(0);
            ${j}
            output[global_idx] = value;
        }`}}),{inputs:[0]})}}),f3=M(()=>{ag(),fh(),fo(),fp(),en=a=>{if(j.webgpu.validateInputContent&&(!a||1!==a.length))throw Error("Pool ops requires 1 input.")},eo=(a,b,c)=>{let d="NHWC"===b.format,e=a.dims.slice();d&&e.splice(1,0,e.pop());let f=Object.hasOwnProperty.call(b,"dilations"),g=b.kernelShape.slice(),h=b.strides.slice(),i=f?b.dilations.slice():[],j=b.pads.slice();ba.adjustPoolAttributes(c,e,g,h,i,j);let k=ba.computePoolOutputShape(c,e,h,i,g,j,b.autoPad),l=Object.assign({},b);f?Object.assign(l,{kernelShape:g,strides:h,pads:j,dilations:i,cacheKey:b.cacheKey}):Object.assign(l,{kernelShape:g,strides:h,pads:j,cacheKey:b.cacheKey});let m=k.slice();return m.push(m.splice(1,1)[0]),[l,d?m:k]},ep=(a,b)=>{let c="NHWC"===b.format,d=[{type:12,data:a9.size(a)},{type:12,data:a9.size(b.kernelShape)}],e=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(b.kernelShape.length<=2){let a=b.kernelShape[b.kernelShape.length-1],c=b.strides[b.strides.length-1],f=b.pads[b.pads.length/2-1],g=b.pads[b.pads.length-1],h=!!(f+g);d.push({type:12,data:a},{type:12,data:c},{type:12,data:f},{type:12,data:g}),e.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let i=!1;if(2===b.kernelShape.length){let a=b.kernelShape[b.kernelShape.length-2],c=b.strides[b.strides.length-2],f=b.pads[b.pads.length/2-2],g=b.pads[b.pads.length-2];i=!!(f+g),d.push({type:12,data:a},{type:12,data:c},{type:12,data:f},{type:12,data:g}),e.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[d,e,!0,h,i]}{if(c)throw Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let a=a9.computeStrides(b.kernelShape);return d.push({type:12,data:a},{type:12,data:b.pads},{type:12,data:b.strides}),e.push({name:"kernelStrides",type:"u32",length:a.length},{name:"pads",type:"u32",length:b.pads.length},{name:"strides",type:"u32",length:b.strides.length}),[d,e,!!b.pads.reduce((a,b)=>a+b),!1,!1]}},eq=(a,b,c,d,e,f,g,h,i,j,k,l)=>{let m="NHWC"===e.format,n=b.type.value,o=bq("output",b.type.tensor,d);if(e.kernelShape.length<=2){let d="",j="",p="",q=c-(m?2:1);if(d=k?`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${q}] = indices[${q}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${q}] < 0 || xIndices[${q}]
                      >= uniforms.x_shape[${q}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${b.indicesToOffset("xIndices")}];
                  ${f}
                }`:`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${q}] = indices[${q}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${b.indicesToOffset("xIndices")}];
                  ${f}
                }`,2===e.kernelShape.length){let a=c-(m?3:2);j=l?`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${a}] = indices[${a}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${a}] < 0 || xIndices[${a}] >= uniforms.x_shape[${a}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${a}] = indices[${a}] * uniforms.sh - uniforms.phStart + j;
                `,p=`
              }
            `}return`
            ${a.registerUniforms(i).declareVariables(b,o)}

            ${a.mainStart()}
              ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${o.offsetToIndices("global_idx")};
              var xIndices = ${o.offsetToIndices("global_idx")};

              var value = ${n}(${h});
              var pad = 0;
              ${j}
              ${d}
              ${p}
              ${g}

              output[global_idx] = value;
            }`}{if(m)throw Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let d=e.kernelShape.length,k=e.pads.length,l="";return l=j?`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${b.indicesToOffset("xIndices")}];
                ${f}
              }`:`
              }
              let x_val = x[${b.indicesToOffset("xIndices")}];
              ${f}
            `,`
            ${a.registerUniforms(i).declareVariables(b,o)}

            ${a.mainStart()}
              ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${o.offsetToIndices("global_idx")};
              var xIndices = ${o.offsetToIndices("global_idx")};

              var offsets: array<u32, ${d}>;

              var value = ${n}(${h});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${d-1}u; j++) {
                  offsets[j] = offset / ${bn("uniforms.kernelStrides","j",d)};
                  offset -= offsets[j] * ${bn("uniforms.kernelStrides","j",d)};
                }
                offsets[${d-1}] = offset;

                isPad = false;
                for (var j = ${c-d}u; j < ${c}u; j++) {
                  xIndices[j] = indices[j] * ${bn("uniforms.strides",`j - ${c-d}u`,d)}
                    + offsets[j - ${c-d}u] - ${bn("uniforms.pads","j - 2u",k)};
                  ${l}
              }
              ${g}

              output[global_idx] = value;
            }`}},er=a=>`${a.format};${a.ceilMode};${a.autoPad};${a.kernelShape.length}`,es=a=>({format:a.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][a.auto_pad],ceilMode:a.ceil_mode,kernelShape:a.kernel_shape,strides:a.strides,pads:a.pads}),et=(a,b,c,d)=>{let[e,f]=eo(b,d,c),g=bp("x",b.dataType,b.dims.length),h=g.type.value,i="";e.countIncludePad?i+=`value /= ${h}(uniforms.kernelSize);`:i+=`value /= ${h}(i32(uniforms.kernelSize) - pad);`;let[j,k,l,m,n]=ep(f,e);return j.push(...bi(b.dims,f)),{name:a,shaderCache:{hint:`${d.cacheKey};${l};${m};${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:b.dataType}],dispatchGroup:{x:Math.ceil(a9.size(f)/64)},programUniforms:j}),getShaderSource:a=>eq(a,g,b.dims.length,f.length,e,"value += x_val;",i,0,k,l,m,n)}},eu=a=>{let b,c=0!==a.count_include_pad,d=es(a);if(0!==d.ceilMode)throw Error("using ceil() in shape computation is not yet supported for AveragePool");let e={countIncludePad:c,...d,cacheKey:""};return{...e,cacheKey:(b=e,`${er(b)};${b.countIncludePad}`)}},ev=(a,b)=>{en(a.inputs),a.compute(et("AveragePool",a.inputs[0],!1,b))},ew={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},ex=a=>{let b=a.format;return{format:b,...ew,cacheKey:b}},ey=(a,b)=>{en(a.inputs),a.compute(et("GlobalAveragePool",a.inputs[0],!0,b))},ez=(a,b,c,d)=>{let[e,f]=eo(b,d,c),g=`
      value = max(x_val, value);
    `,h=bp("x",b.dataType,b.dims.length),[i,j,k,l,m]=ep(f,e);return i.push(...bi(b.dims,f)),{name:a,shaderCache:{hint:`${d.cacheKey};${k};${l};${m}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:b.dataType}],dispatchGroup:{x:Math.ceil(a9.size(f)/64)},programUniforms:i}),getShaderSource:a=>eq(a,h,b.dims.length,f.length,e,g,"",10===b.dataType?-65504:-1e5,j,k,l,m)}},eA=(a,b)=>{en(a.inputs),a.compute(ez("MaxPool",a.inputs[0],!1,b))},eB=a=>{let b,c=a.storage_order,d=a.dilations,e=es(a);if(0!==c)throw Error("column major storage order is not yet supported for MaxPool");if(0!==e.ceilMode)throw Error("using ceil() in shape computation is not yet supported for MaxPool");let f={storageOrder:c,dilations:d,...e,cacheKey:""};return{...f,cacheKey:(b=f,`${er(b)};${b.storageOrder};${b.dilations}`)}},eC=a=>{let b=a.format;return{format:b,...ew,cacheKey:b}},eD=(a,b)=>{en(a.inputs),a.compute(ez("GlobalMaxPool",a.inputs[0],!0,b))}}),f4=M(()=>{fh(),fo(),fn(),fp(),eE=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A;((a,b)=>{if(a.length<2||a.length>3)throw Error("DequantizeLinear requires 2 or 3 inputs.");if(3===a.length&&a[1].dims===a[2].dims)throw Error("x-scale and x-zero-point must have the same shape.");if(3===a.length&&a[0].dataType!==a[2].dataType)throw Error("x and x-zero-point must have the same data type.");if(6===a[0].dataType&&a.length>2)throw Error("In the case of dequantizing int32 there is no zero point.");if(0!==a[1].dims.length&&1!==a[1].dims.length&&a[1].dims.length!==a[0].dims.length)throw Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(a.length>2){if(a[0].dataType!==a[2].dataType)throw Error("x and x-zero-point must have the same data type.");if(a[1].dims.length!==a[2].dims.length)throw Error("scale and zero-point inputs must have the same rank.");if(!a[1].dims.map((b,c)=>b===a[2].dims[c]).reduce((a,b)=>a&&b,!0))throw Error("scale and zero-point inputs must have the same shape.")}if(b.blockSize>0){if(0===a[1].dims.length||1===a[1].dims.length&&1===a[1].dims[0])throw Error("blockSize must be set only for block quantization.");if(!a[1].dims.map((c,d)=>d===b.axis||c===a[0].dims[d]).reduce((a,b)=>a&&b,!0))throw Error("For block qunatization, scale input shape to match the input shape except for the axis");if(a[1].dims.length!==a[0].dims.length)throw Error("For block qunatization the scale input rank must be the same as the x rank.");let c=a[0].dims[b.axis],d=a[1].dims[b.axis];if(b.blockSize<Math.ceil(c/d)||b.blockSize>Math.ceil(c/(d-1)-1))throw Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}})(a.inputs,b),a.compute((c=a.inputs,d=b,e=a9.normalizeAxis(d.axis,c[0].dims.length),g=3===(f=c[0].dataType),h=c[0].dims,i=c[1].dataType,j=a9.size(h),l=(k=3===f||2===f)?[Math.ceil(a9.size(c[0].dims)/4)]:c[0].dims,m=c[1].dims,o=(n=c.length>2?c[2]:void 0)?k?[Math.ceil(a9.size(n.dims)/4)]:n.dims:void 0,q=!1==(p=0===m.length||1===m.length&&1===m[0])&&1===m.length,r=bj(j),t=(s=p&&(!k||4===r))?r:1,u=bp("input",k?12:f,l.length,s&&!k?r:1),v=bp("scale",i,m.length),w=n?bp("zero_point",k?12:f,o.length):void 0,x=bq("output",i,h.length,t),y=[u,v],w&&y.push(w),z=[l,m],n&&z.push(o),A=[{type:12,data:j/t},{type:12,data:e},{type:12,data:d.blockSize},...bi(...z,h)],{name:"DequantizeLinear",shaderCache:{hint:d.cacheKey,inputDependencies:w?["rank","rank","rank"]:["rank","rank"]},getShaderSource:a=>`
      ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}]).declareVariables(...y,x)}
      ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${x.offsetToIndices("global_idx")};

          // Set input x
          ${k?`
            let input = ${u.getByOffset("global_idx / 4")};
            let x_vec = ${g?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${1===t?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${u.getByOffset("global_idx")};`};

          // Set scale input
          ${p?`let scale_value= ${v.getByOffset("0")}`:q?`
            let scale_index = ${x.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${v.getByOffset("scale_index")};`:`
            var scale_indices: ${v.type.indices} = output_indices;
            let index = ${v.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${v.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${v.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${w?p?k?`
                let zero_point_input = ${w.getByOffset("0")};
                let zero_point_vec =  ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${w.getByOffset("0")}`:q?k?`
                let zero_point_index = ${x.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${w.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${x.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${w.getByOffset("zero_point_index")};`:k?`
                let zero_point_offset = ${v.indicesToOffset("scale_indices")};
                let zero_point_input = ${w.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${w.getByIndices("scale_indices")};`:`let zero_point_value = ${k?g?"i32":"u32":u.type.value}(0);`};
      // Compute and write output
      ${x.setByOffset("global_idx",`${x.type.value}(x_value - zero_point_value) * scale_value`)};
      }`,getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:Math.ceil(j/t/64),y:1,z:1},programUniforms:A})}))},eF=a=>a6({axis:a.axis,blockSize:a.blockSize})}),f5=M(()=>{ag(),fh(),fp(),eG=a=>{var b,c,d,e;let f,g,h,i=0,k=0,l=0;6===a.inputs[0].dataType?(i=a.inputs[0].getInt32Array()[0],k=a.inputs[1].getInt32Array()[0],l=a.inputs[2].getInt32Array()[0]):1===a.inputs[0].dataType&&(i=a.inputs[0].getFloat32Array()[0],k=a.inputs[1].getFloat32Array()[0],l=a.inputs[2].getFloat32Array()[0]),j.webgpu.validateInputContent&&((a,b,c)=>{if(a===b||a<b&&c<0||a>b&&c>0)throw Error("Range these inputs' contents are invalid.")})(i,k,l),a.compute((b=i,c=k,d=l,e=a.inputs[0].dataType,g=[f=Math.abs(Math.ceil((c-b)/d))],h=[{type:12,data:f},{type:e,data:b},{type:e,data:d},...bi(g)],{name:"Range",shaderCache:{hint:`${e}`},getShaderSource:a=>{let b=bq("output",e,g.length),c=b.type.value;return`
        ${a.registerUniforms([{name:"outputSize",type:"u32"},{name:"start",type:c},{name:"delta",type:c}]).declareVariables(b)}
        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${c}(global_idx) * uniforms.delta;
      }`},getRunData:()=>({outputs:[{dims:g,dataType:e}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:h})}),{inputs:[]})}}),f6=M(()=>{fh(),fo(),fn(),fp(),eH=a=>a6({reduction:a.reduction}),eI=(a,b)=>{var c,d;let e,f,g,h,i,j;a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=Math.ceil(a9.size(f)/1),h=f[f.length-1],i=a9.sizeFromDimension(e,h),j=[{type:12,data:g},{type:12,data:h},{type:12,data:i},...bi(c[1].dims,c[2].dims,e)],{name:"ScatterND",shaderCache:{hint:`${d.cacheKey}_${d.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:e,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:j}),getShaderSource:a=>{let b=bp("indices",c[1].dataType,c[1].dims.length),g=bp("updates",c[2].dataType,c[2].dims.length,1),h="none"!==d.reduction&&""!==d.reduction?br("output",c[0].dataType,e.length):bq("output",c[0].dataType,e.length,1);return`
      ${a.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(b,g,h)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${"none"===d.reduction}) {
    let n = ${a9.size(f)};
    for (var i = 0; i < n; i = i + 1) {
      for (var j = i + 1; j < n; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  if (${"none"===d.reduction} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    indices_start = 0u;
  }
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${1===c[0].dims.length?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start + uniforms.last_index_dimension];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${((a,b,c,d)=>{if("none"!==a&&"i32"!==d&&"u32"!==d&&"f32"!==d)throw Error(`Input ${d} is not supported with reduction ${a}.`);let e=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,f=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${b}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(a){case"none":return`${b}=${c};`;case"add":return"i32"===d||"u32"===d?`atomicAdd(&${b}, bitcast<${d}>(${c}));`:`
              ${e}bitcast<${d}>(oldValue) + (${c})${f}`;case"max":return"i32"===d||"u32"===d?`atomicMax(&${b}, bitcast<${d}>(${c}));`:`
                ${e}max(bitcast<f32>(oldValue), (${c}))${f}`;case"min":return"i32"===d||"u32"===d?`atomicMin(&${b}, bitcast<${d}>(${c}));`:`${e}min(bitcast<${d}>(oldValue), (${c}))${f}`;case"mul":return`${e}(bitcast<${d}>(oldValue) * (${c}))${f}`;default:throw Error(`Reduction ${a} is not supported.`)}})(d.reduction,"output[data_offset + i]","value",h.type.value)}
  }

      }`}}),{inputs:[a.inputs[1],a.inputs[2]],outputs:[]})}}),f7=M(()=>{fh(),fo(),fn(),fp(),eJ=(a,b,c,d)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${a}) * (${b});
  let whole = ${d}(big / (${c}));
  let fract = ${d}(big % (${c})) / ${d}(${c});
  return whole + fract;
`,eK=(a,b,c,d)=>a.rank>d?`
    ${a.indicesSet("input_indices",b,"channel")};
    ${a.indicesSet("input_indices",c,"batch")};
`:"",eL=(a,b)=>{var c,d,e,f,g,h,i,j,k,l,m,n;let o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E=[],F=[],G=[],H=new Uint32Array(o=a.customDataBuffer,o.byteOffset,1)[0];if(0!==b.antialias)throw Error("Only default value (0) for Antialias attribute is supported");((a,b,c,d,e,f)=>{let[g,h,i]=c>10?[1,2,3]:[-1,a.length>1?1:-1,-1],j=a[0].dims.length;if(g>0&&a.length>g&&a[g].dims.length>0)a[g].getFloat32Array().forEach(a=>f.push(a));else if("tf_crop_and_resize"===b.coordinateTransformMode)throw Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(h>0&&a.length>h&&1===a[h].dims.length&&a[h].dims[0]>0){var k,l,m;let e;if(a[h].getFloat32Array().forEach(a=>d.push(a)),0!==d.length&&d.length!==j&&c>=18&&d.length!==b.axes.length)throw Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");((a,b)=>{if(a.every(a=>a>0||(()=>{throw Error("Resize requires scales input values to be positive")})),a.length>0){if("linear"===b.mode){if(2!==a.length&&3!==a.length&&(4!==a.length||1!==a[0]||1!==a[1])&&(4!==a.length||1!==a[0]||1!==a[3])&&(5!==a.length||1!==a[0]||1!==a[1]))throw Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if("cubic"===b.mode&&2!==a.length&&(4!==a.length||1!==a[0]||1!==a[1])&&(4!==a.length||1!==a[0]||1!==a[3]))throw Error("Resize requires scales input size to be 2 or 4 for cubic mode")}})(d,b),b.axes.length>0&&(k=d,l=b.axes,m=j,l.every(a=>a>=0&&a<m||(()=>{throw Error("Resize requires axes input values to be positive and less than rank")})),e=Array(m).fill(1),l.forEach((a,b)=>e[a]=k[b]),e).forEach((a,b)=>d[b]=a)}if(i>0&&a.length>i&&1===a[i].dims.length&&a[i].dims[0]>0&&(a[i].getBigInt64Array().forEach(a=>e.push(Number(a))),0!==e.length&&e.length!==j&&c>=18&&e.length!==b.axes.length))throw Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(b.axes.length>0){if(0!==d.length&&d.length!==b.axes.length)throw Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(0!==e.length&&e.length!==b.axes.length)throw Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if("u">typeof d&&"u">typeof e&&d.length>0&&e.length>j)throw Error("Resize requires only of scales or sizes to be specified")})(a.inputs,b,H,E,F,G),a.compute((c=a.inputs[0],d=b,e=H,f=E,g=F,h=G,r=c.dims,s=(i=h,j=d.axes,p=Array(k=r.length).fill(0).concat(Array(k).fill(1)),q=0===i.length?p:i.slice(),j.length>0?(j.forEach((a,b)=>{p[a]=q[b],p[b+k]=q[j.length+b]}),p):q),t=((a,b,c,d)=>{let e=[];if(c.length>0)if(d.length>0){if(a.forEach(a=>e.push(a)),Math.max(...d)>a.length)throw Error("axes is out of bound");d.forEach((a,b)=>e[a]=c[b])}else c.forEach(a=>e.push(a));else{if(0===b.length)throw Error("Resize requires either scales or sizes.");e=a.map((a,c)=>Math.round(a*b[c]))}return e})(r,f,g,d.axes),u=f.slice(),0===f.length&&(u=r.map((a,b)=>0===a?1:t[b]/a),"stretch"!==d.keepAspectRatioPolicy&&(l=r,m=u,n=d,v=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(a=>m[a]),Number.MAX_VALUE):Math.min(...m,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(a=>m[a]),5e-324):Math.max(...m,5e-324);default:throw Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})(),m.fill(1,0,m.length),w=l.slice(),n.axes.length>0?(n.axes.forEach(a=>m[a]=v),n.axes.forEach(a=>w[a]=Math.round(l[a]*m[a]))):(m.fill(v,0,m.length),w.forEach((a,b)=>w[b]=Math.round(a*m[b]))),t=w)),x=bq("output",c.dataType,t.length),y=bp("input",c.dataType,r.length),z=a9.size(t),A=r.length===t.length&&r.every((a,b)=>a===t[b]),B="tf_crop_and_resize"===d.coordinateTransformMode,C=d.extrapolationValue,D=y.type.value,{name:"Resize",shaderCache:{hint:`${d.cacheKey}|${e}|${u.length>0?"cubic"===d.mode?u:u.length:""}|${g.length>0?g:""}|${s.length>0?s:""}|${A}|${"nearest"===d.mode?r.length:r}`,inputDependencies:["rank"]},getShaderSource:a=>{let b,c;return`
      ${A?"":`
      ${b=d.coordinateTransformMode,c=D,`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${c} { `+(()=>{switch(b){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${c}(xResized) / ${c}(xScale);
          } else {
            ${eJ("xResized","lengthOriginal","lengthResized",c)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${c}(xResized) + 0.5) / ${c}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${c}(xResized) + 0.5) / ${c}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${eJ("xResized","lengthOriginal - 1","lengthResized - 1",c)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${c}(roiStart) * ${c}(lengthOriginal - 1) +
                        (${c}(xResized) * ${c}(roiEnd - roiStart) * ${c}(lengthOriginal - 1)) /
                        ${c}(lengthResized - 1);
                  } else {
                    return 0.5 * ${c}(roiStart + roiEnd) * ${c}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${c}xScale * ${c}(lengthResized);
                  const adjustment = ${c}(lengthResized) / outputWidth;
                  const center = ${c}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${c}(xResized) + 0.5) / ${c}(xScale)) - 0.5;`;case"half_pixel":return`return ((${c}(xResized) + 0.5) / ${c}(xScale)) - 0.5;`;default:throw Error(`Coordinate transform mode ${b} is not supported`)}})()+"}"};
      ${(()=>{switch(d.mode){case"nearest":let a,b,c,f,g,h,i,j,k,l,m,n;return`
              ${a=y,b=r,`
    fn checkInputIndices(input_indices: ${a.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${b.length}; i++) {
        var input_index = ${a.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${bn("uniforms.input_shape","i",b.length)}) {
          return false;
        }
      }
      return true;
    }`};
              ${c=d.nearestMode,f=e,g=D,`fn getNearestPixelFromOriginal(xOriginal: ${g}, isDownSample: bool) -> ${g} {`+(()=>{switch(c){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(f<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw Error(`Nearest mode ${c} is not supported`)}})()+"}"};
              ${h=y,i=x,j=r,k=t,l=u.length,m=s.length,n=B,`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${i.type.indices}) -> ${h.type.indices} {
      var input_indices: ${h.type.indices};
      for (var i:u32 = 0; i < ${k.length}; i++) {
        var output_index = ${i.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${bn("uniforms.scales","i",l)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${bn("uniforms.roi","i",m)};
          var roi_hi = ${bn("uniforms.roi",`i + ${j.length}`,m)};
          var input_shape_i = ${bn("uniforms.input_shape","i",j.length)};
          var output_shape_i = ${bn("uniforms.output_shape","i",k.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${n} || (original_idx >= 0 && original_idx < ${i.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${i.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${h.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`};
              `;case"linear":let o,p,q,v,w;return`
              ${o=x,p=r,q=t,v=u.length,w=s.length,`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${o.type.indices}) -> array<${o.type.value}, ${q.length}> {
      var original_indices: array<${o.type.value}, ${q.length}>;
      for (var i:u32 = 0; i < ${q.length}; i++) {
        var output_index = ${o.indicesGet("output_indices","i")};
        var scale = ${bn("uniforms.scales","i",v)};
        var roi_low = ${bn("uniforms.roi","i",w)};
        var roi_hi = ${bn("uniforms.roi",`i + ${p.length}`,w)};
        if (scale == 1.0) {
          original_indices[i] = ${o.type.value}(output_index);
        } else {
          var input_shape_i = ${bn("uniforms.input_shape","i",p.length)};
          var output_shape_i = ${bn("uniforms.output_shape","i",q.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`};
              ${(()=>{if(2===r.length||4===r.length)return`${((a,b,c,d,e)=>{let[f,g,h,i]=2===c.length?[-1,0,1,-1]:[0,2,3,1],j=a.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${j} {
      var input_indices: ${a.type.indices};
      ${a.indicesSet("input_indices",g,`max(0, min(row, ${c[g]} - 1))`)};
      ${a.indicesSet("input_indices",h,`max(0, min(col, ${c[h]} - 1))`)};
      ${eK(a,i,f,2)}
      return ${a.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${b.type.indices}) -> ${j} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${j} = originalIndices[${g}];
      var col:${j} = originalIndices[${h}];
      ${d?`if (row < 0 || row > (${c[g]} - 1) || col < 0 || col > (${c[h]} - 1)) {
        return ${e};
      }`:""};
      row = max(0, min(row, ${c[g]} - 1));
      col = max(0, min(col, ${c[h]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${c.length>2?`u32(originalIndices[${i}])`:"0"};
      var batch: u32 =  ${c.length>2?`u32(originalIndices[${f}])`:"0"};
      var x11: ${j} = getInputValue(batch, channel, row1, col1);
      var x12: ${j} = getInputValue(batch, channel, row1, col2);
      var x21: ${j} = getInputValue(batch, channel, row2, col1);
      var x22: ${j} = getInputValue(batch, channel, row2, col2);
      var dx1: ${j} = abs(row - ${j}(row1));
      var dx2: ${j} = abs(${j}(row2) - row);
      var dy1: ${j} = abs(col - ${j}(col1));
      var dy2: ${j} = abs(${j}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`})(y,x,r,B,C)}`;if(3===r.length||5===r.length)return`${((a,b,c,d,e)=>{let[f,g,h,i,j]=3===c.length?[-1,0,1,2,-1]:[0,2,3,4,1],k=a.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${k} {
      var input_indices: ${a.type.indices};
      ${a.indicesSet("input_indices",g,`max(0, min(depth, ${c[g]} - 1))`)};
      ${a.indicesSet("input_indices",h,`max(0, min(height, ${c[h]} - 1))`)};
      ${a.indicesSet("input_indices",i,`max(0, min(width, ${c[i]} - 1))`)};
      ${eK(a,j,f,3)}
      return ${a.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${b.type.indices}) -> ${k} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${k} = originalIndices[${g}];
      var height:${k} = originalIndices[${h}];
      var width:${k} = originalIndices[${i}];
      ${d?`if (depth < 0 || depth > (${c[g]} - 1) || height < 0 || height > (${c[h]} - 1) || width < 0 || (width > ${c[i]} - 1)) {
      return ${e};
        }`:""};

    depth = max(0, min(depth, ${c[g]} - 1));
      height = max(0, min(height, ${c[h]} - 1));
      width = max(0, min(width, ${c[i]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${c.length>3?`u32(originalIndices[${j}])`:"0"};
      var batch: u32 =  ${c.length>3?`u32(originalIndices[${f}])`:"0"};

      var x111: ${k} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${k} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${k} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${k} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${k} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${k} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${k} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${k} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${k} = abs(depth - ${k}(depth1));
      var dx2: ${k} = abs(${k}(depth2) - depth);
      var dy1: ${k} = abs(height - ${k}(height1));
      var dy2: ${k} = abs(${k}(height2) - height);
      var dz1: ${k} = abs(width - ${k}(width1));
      var dz2: ${k} = abs(${k}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`})(y,x,r,B,C)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(2===r.length||4===r.length)return`${((a,b,c,d,e,f,g,h,i,j)=>{let[k,l]=2===c.length?[0,1]:[2,3],m=a.type.value,n=g=>{let l=g===k?"row":"col";return`
      fn ${l}CubicInterpolation(input_indices: ${a.type.indices}, output_indices: ${b.type.indices}) -> ${m} {
        var output_index = ${b.indicesGet("output_indices",g)};
        var originalIdx: ${m} = getOriginalCoordinateFromResizedCoordinate(output_index, ${e[g]},
        ${d[g]}, ${c[g]}, ${f[g]}, ${f[g]} + ${c.length});
        var fractOriginalIdx: ${m} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${h} && (originalIdx < 0 || originalIdx > (${c[g]} - 1))) {
          return ${i};
        }
        var data: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${l}: ${m} = originalIdx + ${m}(i);
          if (${l} < 0 || ${l} >= ${c[g]}) {
            ${j?`coefs[i + 1] = 0.0;
                        continue;`:h?`return ${i};`:`${l} = max(0, min(${l}, ${c[g]} - 1));`};
          }
        var input_indices_copy: ${a.type.indices} = input_indices;
          ${a.indicesSet("input_indices_copy",g,`u32(${l})`)};
          data[i + 1] = ${g===k?a.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${n(k)};
    ${n(l)};
  fn getCubicInterpolationCoefs(s: ${m}) -> array<${m}, 4> {
    var absS = abs(s);
    var coeffs: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${m} = 1.0 - absS;
    var twoMinusAbsS: ${m} = 2.0 - absS;
    var onePlusAbsS: ${m} = 1.0 + absS;
    coeffs[0] = ((${g} * onePlusAbsS - 5 * ${g}) * onePlusAbsS + 8 * ${g}) * onePlusAbsS - 4 * ${g};
    coeffs[1] = ((${g} + 2) * absS - (${g} + 3)) * absS * absS + 1;
    coeffs[2] = ((${g} + 2) * oneMinusAbsS - (${g} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${g} * twoMinusAbsS - 5 * ${g}) * twoMinusAbsS + 8 * ${g}) * twoMinusAbsS - 4 * ${g};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${m}, 4>, coefs: array<${m}, 4>) -> ${m} {
    var coefsSum: ${m} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${b.type.indices}) -> ${m} {
    var input_indices: ${a.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `})(y,x,r,t,u,s,d.cubicCoeffA,B,d.extrapolationValue,d.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${a.registerUniform("output_size","u32").registerUniform("scales","f32",u.length).registerUniform("roi","f32",s.length).declareVariables(y,x)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${A?"output[global_idx] = input[global_idx];":`
        let output_indices = ${x.offsetToIndices("global_idx")};
        var input_indices: ${y.type.indices};
        ${(()=>{switch(d.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${y.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${d.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${2===r.length||4===r.length?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${d.mode}`)}})()};
`}
      }`},getRunData:()=>({outputs:[{dims:t,dataType:c.dataType}],dispatchGroup:{x:Math.ceil(z/64)},programUniforms:[{type:12,data:z},{type:1,data:u},{type:1,data:s},...bi(r,t)]})}),{inputs:[0]})},eM=a=>{let b=a.antialias,c=a.axes,d=a.coordinateTransformMode,e=a.cubicCoeffA,f=0!==a.excludeOutside,g=a.extrapolationValue,h=a.keepAspectRatioPolicy,i=a.mode,j=""===a.nearestMode?"simple":a.nearestMode;return a6({antialias:b,axes:c,coordinateTransformMode:d,cubicCoeffA:e,excludeOutside:f,extrapolationValue:g,keepAspectRatioPolicy:h,mode:i,nearestMode:j})}}),f8=M(()=>{fh(),fo(),fn(),fp(),eN=(a,b)=>{((a,b)=>{let[c,d,e,f]=a,{numHeads:g,rotaryEmbeddingDim:h}=b;if(3!==c.dims.length&&4!==c.dims.length)throw Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${c.dims.length}`);if(!a9.areEqual(d.dims,[])&&!a9.areEqual(d.dims,[1])&&2!==d.dims.length)throw Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${d.dims.length}`);if(2!==e.dims.length)throw Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${e.dims.length}`);if(2!==f.dims.length)throw Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${f.dims.length}`);if(!a9.areEqual(e.dims,f.dims))throw Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(h>0&&0===g)throw Error("num_heads must be provided if rotary_embedding_dim is specified");let i=c.dims[0],j=c.dims[c.dims.length-2],k=e.dims[0],l=a9.sizeFromDimension(c.dims,1)/j,m=0===h?2*e.dims[1]:l/g;if(h>m)throw Error("rotary_embedding_dim must be less than or equal to head_size");if(2===d.dims.length){if(i!==d.dims[0])throw Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${d.dims[0]}`);if(j!==d.dims[1])throw Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${d.dims[1]}`)}if(m/2!==e.dims[1]&&h/2!==e.dims[1])throw Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${e.dims[1]}`);if(j>k)throw Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")})(a.inputs,b),a.compute(((a,b)=>{let{interleaved:c,numHeads:d,rotaryEmbeddingDim:e,scale:f}=b,g=a[0].dims[0],h=a9.sizeFromDimension(a[0].dims,1),i=a[0].dims[a[0].dims.length-2],j=h/i,k=a[2].dims[1],l=0===e?2*k:j/d,m=[g,i,j/l,l-k],n=a9.computeStrides(m),o=[{type:1,data:f},{type:12,data:m},{type:12,data:n},...3===a[0].dims.length?Array({type:12,data:[h,j,l,1]}):[],...4===a[0].dims.length?Array({type:12,data:[h,l,i*l,1]}):[],...bi(a[0].dims,a[1].dims,a[2].dims,a[3].dims,a[0].dims)];return{name:"RotaryEmbedding",shaderCache:{hint:a6({interleaved:c}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b=>{let d=bp("input",a[0].dataType,a[0].dims.length),e=bp("position_ids",a[1].dataType,a[1].dims.length),f=bp("cos_cache",a[2].dataType,a[2].dims.length),g=bp("sin_cache",a[3].dataType,a[3].dims.length),h=bq("output",a[0].dataType,a[0].dims.length);return b.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:m.length},{name:"global_strides",type:"u32",length:n.length},{name:"input_output_strides",type:"u32",length:n.length}]),`
        ${b.declareVariables(d,e,f,g,h)}

        ${b.mainStart(be)}
          let half_rotary_emb_dim = uniforms.${f.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${e.broadcastedIndicesToOffset("bsnh.xy",bq("",e.type.tensor,2))};
            let position_id =
                u32(${e.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${c});
            let j = i + select(half_rotary_emb_dim, 1, ${c});
            let re = ${d.getByOffset("i")} * ${f.get("position_id","bsnh[3]")} -
                ${d.getByOffset("j")} * ${g.get("position_id","bsnh[3]")};
            ${h.setByOffset("i","re")}
            let im = ${d.getByOffset("i")} * ${g.get("position_id","bsnh[3]")} +
                ${d.getByOffset("j")} * ${f.get("position_id","bsnh[3]")};
            ${h.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${h.setByOffset("k",d.getByOffset("k"))}
          }
        }`},getRunData:()=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(a9.size(m)/be)},programUniforms:o})}})(a.inputs,b))}}),f9=M(()=>{fh(),fo(),fp(),eO=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m,n,o,p,q,r,s;(a=>{if(!a||a.length<3)throw Error("layerNorm requires at least 3 inputs.");let b=a[0],c=a[1],d=a[2];if(b.dataType!==c.dataType||b.dataType!==d.dataType)throw Error("All inputs must have the same data type");if(3!==b.dims.length&&2!==b.dims.length)throw Error("Input must be 2D or 3D");if(3!==c.dims.length&&2!==c.dims.length)throw Error("Skip must be 2D or 3D");let e=b.dims[b.dims.length-1],f=b.dims[b.dims.length-2];if(c.dims[c.dims.length-1]!==e)throw Error("Skip must have the same hidden size as input");if(c.dims[c.dims.length-2]!==f)throw Error("Skip must have the same sequence length as input");if(1!==d.dims.length)throw Error("Gamma must be 1D");if(d.dims[d.dims.length-1]!==e)throw Error("Gamma must have the same hidden size as input");if(a.length>3){let b=a[3];if(1!==b.dims.length)throw Error("Beta must be 1D");if(b.dims[b.dims.length-1]!==e)throw Error("Beta must have the same hidden size as input")}if(a.length>4){let b=a[4];if(1!==b.dims.length)throw Error("Bias must be 1D");if(b.dims[b.dims.length-1]!==e)throw Error("Bias must have the same hidden size as input")}})(a.inputs);let t=[0];a.outputCount>1&&t.push(-3),a.outputCount>2&&t.push(-3),a.outputCount>3&&t.push(3),a.compute((c=a.inputs,d=b,e=a.outputCount,f=!1,g=d.simplified,h=c[0].dims,i=a9.size(h),j=h.slice(-1)[0],k=f?h.slice(0,-1).concat(1):[],l=!g&&c.length>3,m=c.length>4,n=f&&e>1,o=f&&e>2,p=e>3,r=[{type:12,data:i},{type:12,data:q=bj(j)},{type:12,data:j},{type:1,data:d.epsilon}],s=[{dims:h,dataType:c[0].dataType}],e>1&&s.push({dims:k,dataType:1}),e>2&&s.push({dims:k,dataType:1}),e>3&&s.push({dims:h,dataType:c[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${q};${n};${o};${p}`,inputDependencies:c.map((a,b)=>"type")},getShaderSource:a=>{let b=[bp("x",c[0].dataType,c[0].dims,q),bp("skip",c[1].dataType,c[1].dims,q),bp("gamma",c[2].dataType,c[2].dims,q)];l&&b.push(bp("beta",c[3].dataType,c[3].dims,q)),m&&b.push(bp("bias",c[4].dataType,c[4].dims,q)),b.push(bq("output",c[0].dataType,h,q)),n&&b.push(bq("mean_output",1,k)),o&&b.push(bq("inv_std_output",1,k)),p&&b.push(bq("input_skip_bias_sum",c[0].dataType,h,q));let d=bg(c[0].dataType),e=bg(1,q);return`

      ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}]).declareVariables(...b)}
      var<workgroup> sum_shared : array<${e}, 64>;
      var<workgroup> sum_squared_shared : array<${e}, 64>;

      ${a.mainStart([64,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / 64;

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / 64;
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == 63) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${m?"bias[offset1d + i]":d+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${p?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${bl(d,q,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = 64;
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${bm("sum",q)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${bm("square_sum",q)} / f32(uniforms.hidden_size) ${g?"":"- mean * mean"} + uniforms.epsilon);
        ${n?"mean_output[global_idx] = mean;":""}
        ${o?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${g?"":`- ${d}(mean)`}) *
            ${d}(inv_std_dev) * gamma[offset1d + i]
            ${l?"+ beta[offset1d + i]":""};
        }
      }`},getRunData:()=>({outputs:s,dispatchGroup:{x:Math.ceil(i/j)},programUniforms:r})}),{outputs:t})}}),ga=M(()=>{fh(),fo(),fn(),fp(),eP=(a,b)=>{let c=[];if(a.length>b)if(7===a[b].dataType)a[b].getBigInt64Array().forEach(a=>c.push(Number(a)));else if(6===a[b].dataType)a[b].getInt32Array().forEach(a=>c.push(Number(a)));else throw Error(`Input ${b} must be an array of int32 or int64`);return c},eQ=(a,b,c,d,e)=>{let f=a;return a<0&&(f+=c[d[b]]),e[b]<0?Math.max(0,Math.min(f,c[d[b]]-1)):Math.max(0,Math.min(f,c[d[b]]))},eR=(a,b)=>{var c=a.inputs,d=b;if(!c||c.length<1)throw Error("too few inputs");if(0!==d.axes.length){if(d.axes.length!==d.starts.length||d.axes.length!==d.ends.length)throw Error("axes, starts and ends must have the same length")}else if(d.starts.length!==d.ends.length)throw Error("starts and ends must have the same length");c.slice(1).forEach((a,b)=>{if(6!==c[b+1].dataType&&7!==c[b+1].dataType)throw Error(`Input ${b} must be an array of int32 or int64`)});let e=((a,b)=>{if(!(a.length>1))return b;{let b=eP(a,1),c=eP(a,2),d=eP(a,3);return 0===d.length&&(d=[...Array(a[0].dims.length).keys()]),a6({starts:b,ends:c,axes:d})}})(a.inputs,b);a.compute(((a,b)=>{let c=a[0].dims,d=a9.size(c),e=b.axes.length>0?a9.normalizeAxes(b.axes,c.length):[...Array(c.length).keys()],f=eP(a,4);f.forEach(a=>0!==a||(()=>{throw Error("step cannot be 0")})),0===f.length&&(f=Array(e.length).fill(1));let g=b.starts.map((a,b)=>eQ(a,b,c,e,f)),h=b.ends.map((a,b)=>eQ(a,b,c,e,f));if(e.length!==g.length||e.length!==h.length)throw Error("start, ends and axes should have the same number of elements");if(e.length!==c.length)for(let a=0;a<c.length;++a)e.includes(a)||(g.splice(a,0,0),h.splice(a,0,c[a]),f.splice(a,0,1));let i=f.map(a=>Math.sign(a));f.forEach((a,b,c)=>{if(a<0){let d=(h[b]-g[b])/a,e=g[b],i=e+d*f[b];g[b]=i,h[b]=e,c[b]=-a}});let j=c.slice(0);e.forEach((a,b)=>{j[a]=Math.ceil((h[a]-g[a])/f[a])});let k={dims:j,dataType:a[0].dataType},l=bq("output",a[0].dataType,j.length),m=bp("input",a[0].dataType,a[0].dims.length),n=a9.size(j),o=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:g.length},{name:"signs",type:"i32",length:i.length},{name:"steps",type:"u32",length:f.length}],p=[{type:12,data:n},{type:12,data:g},{type:6,data:i},{type:12,data:f},...bi(a[0].dims,j)];return{name:"Slice",shaderCache:{hint:`${i.length}_${g.length}_${f.length}`,inputDependencies:["rank"]},getShaderSource:a=>{let b,d,e;return`
      ${a.registerUniforms(o).declareVariables(m,l)}
        ${b=m,d=l,e=c,`fn calculateInputIndices(output_indices: ${d.type.indices}) -> ${b.type.indices} {
          var input_indices: ${b.type.indices};
          var carry = 0u;
          for (var i = ${e.length}; i >= 0; i--) {
            let input_shape_i = ${bn("uniforms.input_shape","i",e.length)};
            let steps_i = ${bn("uniforms.steps","i",e.length)};
            let signs_i = ${bn("uniforms.signs","i",e.length)};
            let starts_i = ${bn("uniforms.starts","i",e.length)};
            var output_index = ${d.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${b.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`}
        ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${l.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${l.setByOffset("global_idx",m.getByIndices("input_indices"))}
      }`},getRunData:()=>({outputs:[k],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p})}})(a.inputs,e),{inputs:[0]})},eS=a=>{let b=a.starts,c=a.ends,d=a.axes;return a6({starts:b,ends:c,axes:d})}}),gb=M(()=>{fh(),fo(),fn(),fq(),fp(),eT=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w;(a=>{if(!a||1!==a.length)throw Error("Softmax op requires 1 input.")})(a.inputs),c=a,d=b,f=(e=c.inputs[0]).dims,g=a9.size(f),h=f.length,j=(i=a9.normalizeAxis(d.axis,h))<f.length-1,l=[],j?((l=Array.from({length:h},(a,b)=>b))[i]=h-1,l[h-1]=i,k=c.compute(bw(e,l),{inputs:[e],outputs:[-1]})[0]):k=e,o=g/(n=(m=k.dims)[h-1]),p=bj(n),q=n/p,r=64,1===o&&(r=256),s=bp("x",k.dataType,k.dims,p),t=bq("result",k.dataType,k.dims,p),u=s.type.value,v="f32"===bg(k.dataType)?`var threadMax = ${u}(-3.402823e+38f);`:`var threadMax = ${u}(-65504.0h);`,w=c.compute({name:"Softmax",shaderCache:{hint:`${p};${r}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:m,dataType:k.dataType}],dispatchGroup:{x:o},programUniforms:[{type:6,data:q}]}),getShaderSource:a=>{let b;return`
      var<workgroup> rowMaxShared : ${u};
      var<workgroup> rowSumShared : ${u};
      var<workgroup> threadShared : array<${u}, ${r}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${u} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${u}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${a.registerUniform("packedCols","i32").declareVariables(s,t)}
      ${a.mainStart(r)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${r};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${v}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${u}(${b="threadShared[0]",4===p?`max(max(${b}.x, ${b}.y), max(${b}.z, ${b}.w))`:2===p?`max(${b}.x, ${b}.y)`:3===p?`max(max(${b}.x, ${b}.y), ${b}.z)`:b});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${u}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${u}(${bm("threadShared[0]",p)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`}},{inputs:[k],outputs:[j?-1:0]})[0],j&&c.compute(bw(w,l),{inputs:[w]})},eU=a=>a6({axis:a.axis})}),gc=M(()=>{fh(),fo(),fp(),eV=a=>Array.from(a.getBigInt64Array(),Number),eW=a=>{var b;let c,d,e,f,g,h,i;(a=>{if(!a||2!==a.length)throw Error("Tile requires 2 inputs.");if(1!==a[0].dataType&&10!==a[0].dataType&&6!==a[0].dataType&&12!==a[0].dataType)throw Error("Tile only support float, float16, int32, and uint32 data types");if(7!==a[1].dataType)throw Error("Tile `repeats` input should be of int64 data type");if(1!==a[1].dims.length)throw Error("Tile `repeats` input should be 1-D");if(eV(a[1]).length!==a[0].dims.length)throw Error("Tile `repeats` input should have same number of elements as rank of input data tensor")})(a.inputs),a.compute((c=(b=a.inputs)[0].dims,e=((a,b)=>{let c=[];for(let d=0;d<a.length;++d)c.push(a[d]*b[d]);return c})(c,d=eV(b[1])),f=a9.size(e),g=b[0].dataType,h=bp("input",g,c.length),i=bq("output",g,e.length),{name:"Tile",shaderCache:{hint:`${d}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:e,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...bi(b[0].dims,e)]}),getShaderSource:a=>`
      const inputShape = ${h.indices(...c)};
      ${a.registerUniform("output_size","u32").declareVariables(h,i)}
      ${a.mainStart()}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${i.offsetToIndices("global_idx")};
      var input_indices: ${h.type.indices};
      for (var i = 0; i < ${c.length}; i++) {
        let input_dim_i = ${h.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${i.indicesGet("output_indices","i")}  % input_dim_i;

        ${h.indicesSet("input_indices","i","input_dim_value")}
      }
      ${i.setByOffset("global_idx",h.getByIndices("input_indices"))}
    }`}),{inputs:[0]})}}),gd=M(()=>{fh(),fo(),fp(),eX=a=>{a.compute((a=>{let b=a[1].dims,c=a[2].dims,d=a[0].dims,e=a[1].dataType,f=!(a9.areEqual(b,c)&&a9.areEqual(c,d)),g=b,h=a9.size(b);if(f){let a=a8.calcShape(a8.calcShape(b,c,!1),d,!1);if(!a)throw Error("Can't perform where op on the given tensors");g=a,h=a9.size(g)}let i=Math.ceil(h/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:b=>((a,b,c,d,e)=>{let f=bq("output_data",e,c.length,4),g=bp("a_data",b[1].dataType,b[1].dims.length,4),h=bp("b_data",b[2].dataType,b[2].dims.length,4),i=bp("c_data",b[0].dataType,b[0].dims.length,4),j,k=(a,b,c)=>`select(${b}, ${a}, ${c})`;if(d){let a=(a,b,c="")=>{let d=`a_data[index_a${b}][component_a${b}]`,e=`b_data[index_b${b}][component_b${b}]`,j=`bool(c_data[index_c${b}] & (0xffu << (component_c${b} * 8)))`;return`
            let output_indices${b} = ${f.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offset_a${b} = ${g.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let offset_b${b} = ${h.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let offset_c${b} = ${i.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let index_a${b} = offset_a${b} / 4u;
            let index_b${b} = offset_b${b} / 4u;
            let index_c${b} = offset_c${b} / 4u;
            let component_a${b} = offset_a${b} % 4u;
            let component_b${b} = offset_b${b} % 4u;
            let component_c${b} = offset_c${b} % 4u;
            ${a}[${b}] = ${c}(${k(d,e,j)});
          `};j=9===e?`
            var data = vec4<u32>(0);
            ${a("data",0,"u32")}
            ${a("data",1,"u32")}
            ${a("data",2,"u32")}
            ${a("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${a("output_data[global_idx]",0)}
            ${a("output_data[global_idx]",1)}
            ${a("output_data[global_idx]",2)}
            ${a("output_data[global_idx]",3)}
          `}else j=f.setByOffset("global_idx",k(g.getByOffset("global_idx"),h.getByOffset("global_idx"),i.getByOffset("global_idx")));return`
        ${a.registerUniform("vec_size","u32").declareVariables(i,g,h,f)}
        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${j}
      }`})(b,a,g,f,e),getRunData:()=>({outputs:[{dims:g,dataType:e}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:i},...bi(d,b,c,g)]})}})(a.inputs))}}),ge=M(()=>{ft(),fu(),fv(),fw(),fy(),fz(),fA(),fJ(),fL(),fM(),fN(),fO(),fP(),fQ(),fR(),fS(),fT(),fU(),fV(),fW(),fZ(),f$(),f_(),f0(),f1(),fX(),f2(),f3(),f4(),f5(),f6(),fs(),f7(),f8(),f9(),ga(),gb(),fY(),gc(),fq(),fx(),gd(),eY=new Map([["Abs",[cc]],["Acos",[cd]],["Acosh",[ce]],["Add",[cT]],["ArgMax",[b4,b5]],["ArgMin",[b3,b5]],["Asin",[cf]],["Asinh",[cg]],["Atan",[ch]],["Atanh",[ci]],["Attention",[b8]],["AveragePool",[ev,eu]],["BatchNormalization",[b9]],["BiasAdd",[ca]],["BiasSplitGelu",[cR]],["Cast",[ck,cj]],["Ceil",[cm]],["Clip",[cl]],["Concat",[c1,c2]],["Conv",[dt,dr]],["ConvTranspose",[dA,dy]],["Cos",[cn]],["Cosh",[co]],["CumSum",[dB,dC]],["DepthToSpace",[dD,dE]],["DequantizeLinear",[eE,eF]],["Div",[cU]],["Einsum",[dL,dM]],["Elu",[cq,cp]],["Equal",[cV]],["Erf",[cs]],["Exp",[ct]],["Expand",[dO]],["FastGelu",[dP]],["Floor",[cu]],["FusedConv",[dt,dr]],["Gather",[dR,dQ]],["GatherElements",[dX,dW]],["GatherBlockQuantized",[dU,dV]],["GatherND",[dS,dT]],["Gelu",[cv]],["Gemm",[dZ,dY]],["GlobalAveragePool",[ey,ex]],["GlobalMaxPool",[eD,eC]],["Greater",[cZ]],["GreaterOrEqual",[c_]],["GridSample",[d3,d4]],["GroupQueryAttention",[ef]],["HardSigmoid",[cD,cC]],["InstanceNormalization",[eh]],["LayerNormalization",[ei]],["LeakyRelu",[cw,cp]],["Less",[c$]],["LessOrEqual",[c0]],["Log",[cO]],["MatMul",[ej]],["MatMulNBits",[ek,el]],["MaxPool",[eA,eB]],["Mul",[cW]],["MultiHeadAttention",[d9,d6]],["Neg",[cy]],["Not",[cx]],["Pad",[em]],["Pow",[cX]],["QuickGelu",[cQ,cp]],["Range",[eG]],["Reciprocal",[cz]],["ReduceMin",[bZ]],["ReduceMean",[bU]],["ReduceMax",[bY]],["ReduceSum",[b_]],["ReduceProd",[b$]],["ReduceL1",[bV]],["ReduceL2",[bW]],["ReduceLogSum",[b1]],["ReduceLogSumExp",[bX]],["ReduceSumSquare",[b0]],["Relu",[cA]],["Resize",[eL,eM]],["RotaryEmbedding",[eN]],["ScatterND",[eI,eH]],["Sigmoid",[cB]],["Sin",[cE]],["Sinh",[cF]],["Slice",[eR,eS]],["SkipLayerNormalization",[eO]],["Split",[eb,ec]],["Sqrt",[cG]],["Softmax",[eT,eU]],["Sub",[cY]],["Tan",[cH]],["Tanh",[cJ]],["ThresholdedRelu",[cN,cp]],["Tile",[eW]],["Transpose",[bx,by]],["Where",[eX]]])}),gf=M(()=>{ag(),fj(),fp(),eZ=class{constructor(a){this.backend=a,this.repo=new Map,this.attributesBound=!1}getArtifact(a){return this.repo.get(a)}setArtifact(a,b){this.repo.set(a,b)}run(a,b,c,d,e){C(a.programInfo.name);let f=this.backend.device,g=this.backend.getComputePassEncoder();this.backend.writeTimestamp(2*this.backend.pendingDispatchNumber);let h=[];for(let a of b)h.push({binding:h.length,resource:{buffer:a.buffer}});for(let a of c)h.push({binding:h.length,resource:{buffer:a.buffer}});e&&h.push({binding:h.length,resource:e});let i=f.createBindGroup({layout:a.computePipeline.getBindGroupLayout(0),entries:h,label:a.programInfo.name});if("capturing"===this.backend.sessionStatus){let b={kernelId:this.backend.currentKernelId,computePipeline:a.computePipeline,bindGroup:i,dispatchGroup:d};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(b)}g.setPipeline(a.computePipeline),g.setBindGroup(0,i),g.dispatchWorkgroups(...d),this.backend.writeTimestamp(2*this.backend.pendingDispatchNumber+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||"at-passes"===this.backend.queryType)&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),D(a.programInfo.name)}dispose(){}build(a,b){C(a.name);let c=this.backend.device,d=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"},{feature:"subgroups-f16",extension:"subgroups_f16"}].forEach(a=>{c.features.has(a.feature)&&d.push(`enable ${a.extension};`)});let e=bu(b,this.backend.device.limits),f=a.getShaderSource(e),g=`${d.join(`
`)}
${e.additionalImplementations}
${f}`,h=c.createShaderModule({code:g,label:a.name});aX("verbose",()=>`[WebGPU] ${a.name} shader code: ${g}`);let i=c.createComputePipeline({compute:{module:h,entryPoint:"main"},layout:"auto",label:a.name});return D(a.name),{programInfo:a,computePipeline:i,uniformVariablesInfo:e.variablesInfo}}normalizeDispatchGroupSize(a){let b="number"==typeof a?a:a.x,c="number"==typeof a?1:a.y||1,d="number"==typeof a?1:a.z||1,e=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(b<=e&&c<=e&&d<=e)return[b,c,d];let f=b*c*d,g=Math.ceil(Math.sqrt(f));if(!(g>e))return[g,g,1];if((g=Math.ceil(Math.cbrt(f)))>e)throw Error("Total dispatch size exceeds WebGPU maximum.");return[g,g,g]}}}),gg=M(()=>{ag(),fh(),fj(),fk(),fm(),ge(),gf(),e$=class{constructor(a){a&&(this.architecture=a.architecture,this.vendor=a.vendor)}isArchitecture(a){return this.architecture===a}isVendor(a){return this.vendor===a}},e_=class{constructor(a){this.subgroupsSupported=a.features.has("subgroups"),this.subgroupsF16Supported=a.features.has("subgroups");let b=a.limits;this.subgroupsSupported&&b.minSubgroupSize&&b.maxSubgroupSize?this.subgroupSizeRange=[b.minSubgroupSize,b.maxSubgroupSize]:this.subgroupSizeRange=void 0}},e0=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(null===this.currentKernelId)throw Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let a=this.kernelCustomData.get(this.currentKernelId);return a||(a={},this.kernelCustomData.set(this.currentKernelId,a)),a}async initialize(a,b){this.env=a;let c=[],d={requiredLimits:{maxComputeWorkgroupStorageSize:b.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:b.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:b.limits.maxStorageBufferBindingSize,maxBufferSize:b.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:b.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:b.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:b.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:b.limits.maxComputeWorkgroupSizeZ},requiredFeatures:c},e=a=>b.features.has(a)&&c.push(a)&&!0;e("chromium-experimental-timestamp-query-inside-passes")||e("timestamp-query"),e("shader-f16"),e("subgroups")&&e("subgroups-f16"),this.device=await b.requestDevice(d),this.deviceInfo=new e_(this.device),this.adapterInfo=new e$(b.info||await b.requestAdapterInfo()),this.gpuDataManager=a4(this),this.programManager=new eZ(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,aW(a.logLevel,!!a.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:b,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){"u">typeof this.querySet&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let a=this.getCommandEncoder(),b={};"at-passes"===this.queryType&&(b.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:2*this.pendingDispatchNumber,endOfPassWriteIndex:2*this.pendingDispatchNumber+1}),this.computePassEncoder=a.beginComputePass(b)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){let a;this.commandEncoder&&(C(),this.endComputePass(),"none"!==this.queryType&&(this.commandEncoder.resolveQuerySet(this.querySet,0,2*this.pendingDispatchNumber,this.queryResolveBuffer,0),a=this.device.createBuffer({size:2*this.pendingDispatchNumber*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(a,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,a,0,2*this.pendingDispatchNumber*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,"none"!==this.queryType&&a.mapAsync(GPUMapMode.READ).then(()=>{let b=new BigUint64Array(a.getMappedRange()),c=this.pendingQueries.get(a);for(let a=0;a<b.length/2;a++){let d=c[a],e=d.kernelId,f=this.kernels.get(e),g=f.kernelType,h=f.kernelName,i=d.programName,j=d.inputTensorViews,k=d.outputTensorViews,l=b[2*a],m=b[2*a+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=l);let n=Number(l-this.queryTimeBase),o=Number(m-this.queryTimeBase);if(!Number.isSafeInteger(n)||!Number.isSafeInteger(o))throw RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:j.map(a=>({dims:a.dims,dataType:aL(a.dataType)})),outputsMetadata:k.map(a=>({dims:a.dims,dataType:aL(a.dataType)})),kernelId:e,kernelType:g,kernelName:h,programName:i,startTime:n,endTime:o});else{let a="";j.forEach((b,c)=>{a+=`input[${c}]: [${b.dims}] | ${aL(b.dataType)}, `});let b="";k.forEach((a,c)=>{b+=`output[${c}]: [${a.dims}] | ${aL(a.dataType)}, `}),console.log(`[profiling] kernel "${e}|${g}|${h}|${i}" ${a}${b}execution time: ${o-n} ns`)}A("GPU",`${i}::${l}::${m}`)}a.unmap(),this.pendingQueries.delete(a)}),D())}run(a,b,c,d,e,f){var g,h,i;let j,k;C(a.name);let l=[];for(let a=0;a<b.length;++a){let c=b[a].data;if(0===c)continue;let d=this.gpuDataManager.get(c);if(!d)throw Error(`no GPU data for input: ${c}`);l.push(d)}let{outputs:m,dispatchGroup:n,programUniforms:o}=a.getRunData(b),p=0===c.length?m.map((a,b)=>b):c;if(p.length!==m.length)throw Error(`Output size ${p.length} must be equal to ${m.length}.`);let q=[],r=[];for(let a=0;a<m.length;++a){if(!Number.isInteger(p[a])||p[a]<-3||p[a]>=f)throw Error(`Invalid output index: ${p[a]}`);if(-3===p[a])continue;let b=-1===p[a],c=-2===p[a],g=b||c?e(m[a].dataType,m[a].dims):d(p[a],m[a].dataType,m[a].dims);if(q.push(g),0===g.data)continue;let h=this.gpuDataManager.get(g.data);if(!h)throw Error(`no GPU data for output: ${g.data}`);if(b&&this.temporaryData.push(h),c){let a=this.kernelPersistentData.get(this.currentKernelId);a||(a=[],this.kernelPersistentData.set(this.currentKernelId,a)),a.push(h)}r.push(h)}if(l.length!==b.length||r.length!==q.length){if(0===r.length)return D(a.name),q;throw Error(`Program ${a.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}if(o){let a=0,b=[];o.forEach(c=>{let d="number"==typeof c.data?[c.data]:c.data;if(0===d.length)return;let e=10===c.type?2:4,f,g;10===c.type?(g=d.length>4?16:d.length>2?8:d.length*e,f=d.length>4?16:e*d.length):(g=d.length<=2?d.length*e:16,f=16),a=Math.ceil(a/g)*g,b.push(a);let h=10===c.type?8:4;a+=d.length>4?Math.ceil(d.length/h)*f:d.length*e});let c=new ArrayBuffer(a=16*Math.ceil(a/16));o.forEach((a,d)=>{let e=b[d],f="number"==typeof a.data?[a.data]:a.data;if(6===a.type)new Int32Array(c,e,f.length).set(f);else if(12===a.type)new Uint32Array(c,e,f.length).set(f);else if(10===a.type)new Uint16Array(c,e,f.length).set(f);else if(1===a.type)new Float32Array(c,e,f.length).set(f);else throw Error(`Unsupported uniform type: ${aL(a.type)}`)});let d=this.gpuDataManager.create(a,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(d.buffer,0,c,0,a),this.gpuDataManager.release(d.id),j={offset:0,size:a,buffer:d.buffer}}let s=this.programManager.normalizeDispatchGroupSize(n),t=(g=a,h=b,i=1===s[1]&&1===s[2],k=g.name,g.shaderCache?.hint&&(k+="["+g.shaderCache.hint+"]"),k+=":"+i+`:${((a,b)=>{if(b.length!==a.length)throw Error(`inputDependencies length ${b.length} is not equal to inputTensors length ${a.length}.`);let c=[];for(let d=0;d<a.length;++d){let e=a[d].dataType;switch(b[d]){case"none":c.push("");break;case"type":c.push(`${e}`);break;case"rank":{let b=a[d].dims.length;c.push(`${e};${b}`);break}case"dims":{let b=a[d].dims.join(",");c.push(`${e};${b}`);break}default:throw Error(`unsupported input dependency: ${b[d]}`)}}return c.join("|")})(h,g.shaderCache?.inputDependencies??Array(h.length).fill("dims"))}`),u=this.programManager.getArtifact(t);if(u||(u=this.programManager.build(a,s),this.programManager.setArtifact(t,u),aX("info",()=>`[artifact] key: ${t}, programName: ${a.name}`)),o&&u.uniformVariablesInfo){if(o.length!==u.uniformVariablesInfo.length)throw Error(`Uniform variables count mismatch: expect ${u.uniformVariablesInfo.length}, got ${o.length} in program "${u.programInfo.name}".`);for(let a=0;a<o.length;a++){let b=o[a],c=b.type,d="number"==typeof b.data?1:b.data.length,[e,f]=u.uniformVariablesInfo[a];if(c!==e||d!==f)throw Error(`Uniform variable ${a} mismatch: expect type ${e} with size ${f}, got type ${c} with size ${d} in program "${u.programInfo.name}".`)}}if(aX("info",()=>`[ProgramManager] run "${a.name}" (key=${t}) with ${s[0]}x${s[1]}x${s[2]}`),"none"!==this.queryType||"capturing"===this.sessionStatus){let a={kernelId:this.currentKernelId,programName:u.programInfo.name,inputTensorViews:b,outputTensorViews:q};this.pendingKernels.push(a),"capturing"===this.sessionStatus&&this.capturedPendingKernels.get(this.currentSessionId).push(a)}return this.programManager.run(u,l,r,s,j),D(a.name),q}upload(a,b){this.gpuDataManager.upload(a,b)}memcpy(a,b){this.gpuDataManager.memcpy(a,b)}async download(a,b){await this.gpuDataManager.download(a,b)}alloc(a){return this.gpuDataManager.create(a).id}free(a){return this.gpuDataManager.release(a)}createKernel(a,b,c,d){let e=eY.get(a);if(!e)throw Error(`kernel not implemented: ${a}`);let f={kernelType:a,kernelName:d,kernelEntry:e[0],attributes:[e[1],c]};this.kernels.set(b,f)}releaseKernel(a){let b=this.kernelPersistentData.get(a);if(b){for(let a of b)this.gpuDataManager.release(a.id);this.kernelPersistentData.delete(a)}this.kernelCustomData.delete(a),this.kernels.delete(a)}computeKernel(a,b,c){let d=this.kernels.get(a);if(!d)throw Error(`kernel not created: ${a}`);let e=d.kernelType,f=d.kernelName,g=d.kernelEntry,h=d.attributes;if(null!==this.currentKernelId)throw Error(`kernel "[${e}] ${f}" is not allowed to be called recursively`);this.currentKernelId=a,h[0]&&(h[1]=h[0](h[1]),h[0]=void 0),aX("info",()=>`[WebGPU] Start to run kernel "[${e}] ${f}"...`);let i=this.env.debug;this.temporaryData=[];try{return i&&this.device.pushErrorScope("validation"),g(b,h[1]),0}catch(a){return c.push(Promise.resolve(`[WebGPU] Kernel "[${e}] ${f}" failed. ${a}`)),1}finally{for(let a of(i&&c.push(this.device.popErrorScope().then(a=>a?`GPU validation error for kernel "[${e}] ${f}": ${a.message}`:null)),this.temporaryData))this.gpuDataManager.release(a.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(a,b,c,d){let e=this.sessionExternalDataMapping.get(a);e||(e=new Map,this.sessionExternalDataMapping.set(a,e));let f=e.get(b),g=this.gpuDataManager.registerExternalBuffer(c,d,f);return e.set(b,[g,c]),g}unregisterBuffers(a){let b=this.sessionExternalDataMapping.get(a);b&&(b.forEach(a=>this.gpuDataManager.unregisterExternalBuffer(a[0])),this.sessionExternalDataMapping.delete(a))}getBuffer(a){let b=this.gpuDataManager.get(a);if(!b)throw Error(`no GPU data for buffer: ${a}`);return b.buffer}createDownloader(a,b,c){return async()=>{let d=await a2(this,a,b);return aY(d.buffer,c)}}writeTimestamp(a){"inside-passes"===this.queryType&&this.computePassEncoder.writeTimestamp(this.querySet,a)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),"none"!==this.queryType&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:2*this.maxDispatchNumber}),this.queryResolveBuffer=this.device.createBuffer({size:2*this.maxDispatchNumber*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){aX("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){aX("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){aX("info","replay"),this.sessionStatus="replaying";let a=this.capturedCommandList.get(this.currentSessionId),b=this.capturedPendingKernels.get(this.currentSessionId),c=a.length;this.pendingKernels=[];for(let d=0;d<c;d++){let c=this.getComputePassEncoder(),e=a[d];this.writeTimestamp(2*this.pendingDispatchNumber),c.setPipeline(e.computePipeline),c.setBindGroup(0,e.bindGroup),c.dispatchWorkgroups(...e.dispatchGroup),this.writeTimestamp(2*this.pendingDispatchNumber+1),this.pendingDispatchNumber++,"none"!==this.queryType&&this.pendingKernels.push(b[d]),(this.pendingDispatchNumber>=this.maxDispatchNumber||"at-passes"===this.queryType)&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(a){this.unregisterBuffers(a),this.capturedCommandList.has(a)&&this.capturedCommandList.delete(a),this.capturedPendingKernels.has(a)&&this.capturedPendingKernels.delete(a),this.gpuDataManager.onReleaseSession(a)}onRunStart(a){this.currentSessionId=a,this.setQueryType()}}}),gh=M(()=>{fj(),e1=1,e2=()=>e1++,e3=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),e4=(a,b)=>{let c=e3.get(a);if(!c)throw Error("Unsupported data type.");return b.length>0?Math.ceil(b.reduce((a,b)=>a*b)*c/8):0},e5=class{constructor(a){this.sessionId=a.sessionId,this.mlContext=a.context,this.mlTensor=a.tensor,this.dataType=a.dataType,this.tensorShape=a.shape}get tensor(){return this.mlTensor}get type(){return this.dataType}get shape(){return this.tensorShape}get byteLength(){return e4(this.dataType,this.tensorShape)}destroy(){aX("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(a){this.mlContext.writeTensor(this.mlTensor,a)}async read(a){return a?this.mlContext.readTensor(this.mlTensor,a):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(a,b,c){return this.mlContext===a&&this.dataType===b&&this.tensorShape.length===c.length&&this.tensorShape.every((a,b)=>a===c[b])}},e6=class{constructor(a,b){this.tensorManager=a,this.wrapper=b}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(a,b,c,d){let e=this.tensorManager.getMLContext(a);if(this.wrapper){if(this.wrapper.canReuseTensor(e,b,c))return this.wrapper.tensor;if(d){if(this.wrapper.byteLength!==e4(b,c))throw Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let f=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(a,b,c,f,!0,!0),d&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(a){if(this.wrapper)if(a.byteLength===this.wrapper.byteLength)return void this.wrapper.write(a);else aX("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor();this.activeUpload?this.activeUpload.set(a):this.activeUpload=new Uint8Array(a)}async download(a){if(this.activeUpload)if(a)return void(a instanceof ArrayBuffer?new Uint8Array(a).set(this.activeUpload):new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(this.activeUpload));else return this.activeUpload.buffer;if(!this.wrapper)throw Error("Tensor has not been created.");return a?this.wrapper.read(a):this.wrapper.read()}},e7=class{constructor(a){this.backend=a,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(a){let b=this.backend.getMLContext(a);if(!b)throw Error("MLContext not found for session.");return b}reserveTensorId(){let a=e2();return this.tensorTrackersById.set(a,new e6(this)),a}releaseTensorId(a){let b=this.tensorTrackersById.get(a);b&&(this.tensorTrackersById.delete(a),b.tensorWrapper&&this.releaseTensor(b.tensorWrapper))}async ensureTensor(a,b,c,d,e){aX("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${b}, dataType: ${c}, shape: ${d}, copyOld: ${e}}`);let f=this.tensorTrackersById.get(b);if(!f)throw Error("Tensor not found.");return f.ensureTensor(a,c,d,e)}upload(a,b){let c=this.tensorTrackersById.get(a);if(!c)throw Error("Tensor not found.");c.upload(b)}async download(a,b){aX("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${a}, dstBuffer: ${b?.byteLength}}`);let c=this.tensorTrackersById.get(a);if(!c)throw Error("Tensor not found.");return c.download(b)}releaseTensorsForSession(a){for(let b of this.freeTensors)b.sessionId===a&&b.destroy();this.freeTensors=this.freeTensors.filter(b=>b.sessionId!==a)}registerTensor(a,b,c,d){let e=this.getMLContext(a),f=e2(),g=new e5({sessionId:a,context:e,tensor:b,dataType:c,shape:d});return this.tensorTrackersById.set(f,new e6(this,g)),this.externalTensors.add(g),f}async getCachedTensor(a,b,c,d,e,f){let g=this.getMLContext(a);for(let[d,e]of this.freeTensors.entries())if(e.canReuseTensor(g,b,c)){aX("verbose",()=>`[WebNN] Reusing tensor {dataType: ${b}, shape: ${c}}`);let e=this.freeTensors.splice(d,1)[0];return e.sessionId=a,e}aX("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${b}, shape: ${c}}`);let h=await g.createTensor({dataType:b,shape:c,dimensions:c,usage:d,writable:e,readable:f});return new e5({sessionId:a,context:g,tensor:h,dataType:b,shape:c})}releaseTensor(a){this.externalTensors.has(a)&&this.externalTensors.delete(a),this.freeTensors.push(a)}},e8=(...a)=>new e7(...a)}),gi=M(()=>{fh(),fd(),fk(),gh(),fj(),e9=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),fa=class{constructor(a){this.tensorManager=e8(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.temporaryGraphInputs=[],this.temporarySessionTensorIds=new Map,aW(a.logLevel,!!a.debug)}get currentSessionId(){if(void 0===this.activeSessionId)throw Error("No active session");return this.activeSessionId}onRunStart(a){aX("verbose",()=>`[WebNN] onRunStart {sessionId: ${a}}`),this.activeSessionId=a}onRunEnd(a){aX("verbose",()=>`[WebNN] onRunEnd {sessionId: ${a}}`);let b=this.temporarySessionTensorIds.get(a);if(b){for(let a of b)aX("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${a}}`),this.tensorManager.releaseTensorId(a);this.temporarySessionTensorIds.delete(a),this.activeSessionId=void 0}}async createMLContext(a){if(a instanceof GPUDevice){let b=this.mlContextCache.findIndex(b=>b.gpuDevice===a);if(-1!==b)return this.mlContextCache[b].mlContext;{let b=await navigator.ml.createContext(a);return this.mlContextCache.push({gpuDevice:a,mlContext:b}),b}}if(void 0===a){let a=this.mlContextCache.findIndex(a=>void 0===a.options&&void 0===a.gpuDevice);if(-1!==a)return this.mlContextCache[a].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let b=this.mlContextCache.findIndex(b=>((a,b)=>{if(a===b)return!0;if(void 0===a||void 0===b)return!1;let c=Object.keys(a).sort(),d=Object.keys(b).sort();return c.length===d.length&&c.every((c,e)=>c===d[e]&&a[c]===b[c])})(b.options,a));if(-1!==b)return this.mlContextCache[b].mlContext;{let b=await navigator.ml.createContext(a);return this.mlContextCache.push({options:a,mlContext:b}),b}}registerMLContext(a,b){this.mlContextBySessionId.set(a,b);let c=this.sessionIdsByMLContext.get(b);c||(c=new Set,this.sessionIdsByMLContext.set(b,c)),c.add(a),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(a,this.temporaryGraphInputs),this.temporaryGraphInputs=[])}onReleaseSession(a){this.sessionGraphInputs.delete(a);let b=this.mlContextBySessionId.get(a);if(!b)return;this.tensorManager.releaseTensorsForSession(a),this.mlContextBySessionId.delete(a);let c=this.sessionIdsByMLContext.get(b);if(c.delete(a),0===c.size){this.sessionIdsByMLContext.delete(b);let a=this.mlContextCache.findIndex(a=>a.mlContext===b);-1!==a&&this.mlContextCache.splice(a,1)}}getMLContext(a){return this.mlContextBySessionId.get(a)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(a){aX("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${a}}`),this.tensorManager.releaseTensorId(a)}async ensureTensor(a,b,c,d,e){let f=e9.get(c);if(!f)throw Error(`Unsupported ONNX data type: ${c}`);return this.tensorManager.ensureTensor(a??this.currentSessionId,b,f,d,e)}async createTemporaryTensor(a,b,c){aX("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${b}, shape: ${c}}`);let d=e9.get(b);if(!d)throw Error(`Unsupported ONNX data type: ${b}`);let e=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(a,e,d,c,!1);let f=this.temporarySessionTensorIds.get(a);return f?f.push(e):this.temporarySessionTensorIds.set(a,[e]),e}uploadTensor(a,b){if(!aE().shouldTransferToMLTensor)throw Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");aX("verbose",()=>`[WebNN] uploadTensor {tensorId: ${a}, data: ${b.byteLength}}`),this.tensorManager.upload(a,b)}async downloadTensor(a,b){return this.tensorManager.download(a,b)}createMLTensorDownloader(a,b){return async()=>{let c=await this.tensorManager.download(a);return aY(c,b)}}registerMLTensor(a,b,c,d){let e=e9.get(c);if(!e)throw Error(`Unsupported ONNX data type: ${c}`);let f=this.tensorManager.registerTensor(a,b,e,d);return aX("verbose",()=>`[WebNN] registerMLTensor {tensor: ${b}, dataType: ${e}, dimensions: ${d}} -> {tensorId: ${f}}`),f}registerMLConstant(a,b,c,d,e,f){if(!f)throw Error("External mounted files are not available.");let g=a;a.startsWith("./")&&(g=a.substring(2));let h=f.get(g);if(!h)throw Error(`File with name ${g} not found in preloaded files.`);if(b+c>h.byteLength)throw Error("Out of bounds: data offset and length exceed the external file data size.");let i=h.slice(b,b+c).buffer,j;switch(e.dataType){case"float32":j=new Float32Array(i);break;case"float16":j=new Uint16Array(i);break;case"int32":j=new Int32Array(i);break;case"uint32":j=new Uint32Array(i);break;case"int64":j=new BigInt64Array(i);break;case"uint64":j=new BigUint64Array(i);break;case"int8":j=new Int8Array(i);break;case"int4":case"uint4":case"uint8":j=new Uint8Array(i);break;default:throw Error(`Unsupported data type: ${e.dataType} in creating WebNN Constant from external data.`)}return aX("verbose",()=>`[WebNN] registerMLConstant {dataType: ${e.dataType}, shape: ${e.shape}}}`),d.constant(e,j)}registerGraphInput(a){this.temporaryGraphInputs.push(a)}isGraphInput(a,b){let c=this.sessionGraphInputs.get(a);return!!c&&c.includes(b)}flush(){}}}),gj={};N(gj,{init:()=>gm});var gk,gl,gm,gn,go,gp,gq,gr,gs,gt,gu,gv,gw,gx,gy,gz,gA,gB,gC,gD,gE,gF,gG,gH,gI,gJ,gK,gL,gM,gN,gO,gP,gQ,gR,gS=M(()=>{fh(),gg(),fj(),fo(),gi(),gk=class a{constructor(a,b,c,d){this.module=a,this.dataType=b,this.data=c,this.dims=d}getFloat32Array(){if(1!==this.dataType)throw Error("Invalid data type");let a=a9.size(this.dims);return 0===a?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,a)}getBigInt64Array(){if(7!==this.dataType)throw Error("Invalid data type");let a=a9.size(this.dims);return 0===a?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,a)}getInt32Array(){if(6!==this.dataType)throw Error("Invalid data type");let a=a9.size(this.dims);return 0===a?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,a)}getUint16Array(){if(10!==this.dataType&&4!==this.dataType)throw Error("Invalid data type");let a=a9.size(this.dims);return 0===a?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,a)}reshape(b){if(a9.size(b)!==a9.size(this.dims))throw Error("Invalid new shape");return new a(this.module,this.dataType,this.data,b)}},gl=class{constructor(a,b,c){this.module=a,this.backend=b,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=b.adapterInfo,this.deviceInfo=b.deviceInfo;let d=a.PTR_SIZE,e=c/a.PTR_SIZE,f=4===d?"i32":"i64";this.opKernelContext=Number(a.getValue(d*e++,f));let g=Number(a.getValue(d*e++,f));this.outputCount=Number(a.getValue(d*e++,f)),this.customDataOffset=Number(a.getValue(d*e++,"*")),this.customDataSize=Number(a.getValue(d*e++,f));let h=[];for(let b=0;b<g;b++){let b=Number(a.getValue(d*e++,f)),c=Number(a.getValue(d*e++,"*")),g=Number(a.getValue(d*e++,f)),i=[];for(let b=0;b<g;b++)i.push(Number(a.getValue(d*e++,f)));h.push(new gk(a,b,c,i))}this.inputs=h}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(a,b){let c=b?.inputs?.map(a=>"number"==typeof a?this.inputs[a]:a)??this.inputs,d=b?.outputs??[],e=(a,b,c)=>new gk(this.module,b,this.output(a,c),c),f=(a,b)=>{let c=aM(a,b);if(!c)throw Error(`Unsupported data type: ${a}`);let d=c>0?this.backend.gpuDataManager.create(c).id:0;return new gk(this.module,a,d,b)};return this.backend.run(a,c,d,e,f,this.outputCount)}output(a,b){let c=this.module.stackSave();try{let c=this.module.PTR_SIZE,d=4===c?"i32":"i64",e=this.module.stackAlloc((1+b.length)*c);this.module.setValue(e,b.length,d);for(let a=0;a<b.length;a++)this.module.setValue(e+c*(a+1),b[a],d);return this.module._JsepOutput(this.opKernelContext,a,e)}catch(c){throw Error(`Failed to generate kernel's output[${a}] with dims [${b}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${c}`)}finally{this.module.stackRestore(c)}}},gm=async(a,b,c,d)=>{let e=b.jsepInit;if(!e)throw Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if("webgpu"===a){let a=new e0;await a.initialize(c,d),e("webgpu",[a,b=>a.alloc(Number(b)),b=>a.free(b),(c,d,e,f=!1)=>{if(f)aX("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(c)}, dst=${Number(d)}, size=${Number(e)}`),a.memcpy(Number(c),Number(d));else{aX("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(c)}, gpuDataId=${Number(d)}, size=${Number(e)}`);let f=b.HEAPU8.subarray(Number(c>>>0),Number(c>>>0)+Number(e));a.upload(Number(d),f)}},async(c,d,e)=>{aX("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${c}, dataOffset=${d}, size=${e}`),await a.download(Number(c),()=>b.HEAPU8.subarray(Number(d)>>>0,Number(d+e)>>>0))},(c,d,e)=>a.createKernel(c,Number(d),e,b.UTF8ToString(b._JsepGetNodeName(Number(d)))),b=>a.releaseKernel(b),(c,d,e,f)=>{aX("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${e}, kernel=${c}, contextDataOffset=${d}`);let g=new gl(b,a,Number(d));return a.computeKernel(Number(c),g,f)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let a=new fa(c);e("webnn",[a,()=>a.reserveTensorId(),b=>a.releaseTensorId(b),async(b,c,d,e,f)=>a.ensureTensor(b,c,d,e,f),(b,c)=>{a.uploadTensor(b,c)},async(b,c)=>a.downloadTensor(b,c)])}}}),gT=M(()=>{ff(),fg(),fh(),fd(),fe(),fi(),gn=async a=>{var b,c;b=a.wasm.numThreads,c=aO(a.logLevel),0!==aE()._OrtInit(b,c)&&aH("Can't initialize onnxruntime.")},go=async(a,b)=>{{let c=(gS(),O(gj)).init;if("webgpu"===b){if(typeof navigator>"u"||!navigator.gpu)throw Error("WebGPU is not supported in current environment");let b=a.webgpu.adapter;if(b){if("object"!=typeof b.limits||"object"!=typeof b.features||"function"!=typeof b.requestDevice)throw Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let c=a.webgpu.powerPreference;if(void 0!==c&&"low-power"!==c&&"high-performance"!==c)throw Error(`Invalid powerPreference setting: "${c}"`);let d=a.webgpu.forceFallbackAdapter;if(void 0!==d&&"boolean"!=typeof d)throw Error(`Invalid forceFallbackAdapter setting: "${d}"`);if(!(b=await navigator.gpu.requestAdapter({powerPreference:c,forceFallbackAdapter:d})))throw Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await c("webgpu",aE(),a,b)}if("webnn"===b){if(typeof navigator>"u"||!navigator.ml)throw Error("WebNN is not supported in current environment");await c("webnn",aE(),a)}}},gp=new Map,gq=a=>{let b=aE(),c=b._malloc(a.byteLength);if(0===c)throw Error(`Can't create a session. failed to allocate a buffer of size ${a.byteLength}.`);return b.HEAPU8.set(a,c),[c,a.byteLength]},gr=async(a,b)=>{let c,d,e=aE();Array.isArray(a)?[c,d]=a:a.buffer===e.HEAPU8.buffer?[c,d]=[a.byteOffset,a.byteLength]:[c,d]=gq(a);let f=0,g=0,h=0,i=[],j=[],k=[];try{if([g,i]=aJ(b),b?.externalData&&e.mountExternalData){let a=[];for(let c of b.externalData){let b="string"==typeof c?c:c.path;a.push(aS("string"==typeof c?c:c.data).then(a=>{e.mountExternalData(b,a)}))}await Promise.all(a)}for(let a of b?.executionProviders??[])if(("string"==typeof a?a:a.name)==="webnn"){if(e.shouldTransferToMLTensor=!1,"string"!=typeof a){let b=a?.context,c=a?.gpuDevice,d=a?.deviceType,f=a?.powerPreference;b?e.currentContext=b:c?e.currentContext=await e.jsepCreateMLContext(c):e.currentContext=await e.jsepCreateMLContext({deviceType:d,powerPreference:f})}else e.currentContext=await e.jsepCreateMLContext();break}f=await e._OrtCreateSession(c,d,g),0===f&&aH("Can't create a session."),e.jsepOnCreateSession?.(),e.currentContext&&(e.jsepRegisterMLContext(f,e.currentContext),e.currentContext=void 0,e.shouldTransferToMLTensor=!0);let[a,l]=(a=>{let b=aE(),c=b.stackSave();try{let c=b.PTR_SIZE,d=b.stackAlloc(2*c);0!==b._OrtGetInputOutputCount(a,d,d+c)&&aH("Can't get session input/output count.");let e=4===c?"i32":"i64";return[Number(b.getValue(d,e)),Number(b.getValue(d+c,e))]}finally{b.stackRestore(c)}})(f),m=!!b?.enableGraphCapture,n=[],o=[],p=[];for(let b=0;b<a;b++){let a=e._OrtGetInputName(f,b);0===a&&aH("Can't get an input name."),j.push(a),n.push(e.UTF8ToString(a))}for(let a=0;a<l;a++){let c=e._OrtGetOutputName(f,a);0===c&&aH("Can't get an output name."),k.push(c);let d=e.UTF8ToString(c);o.push(d);{if(m&&b?.preferredOutputLocation===void 0){p.push("gpu-buffer");continue}let a="string"==typeof b?.preferredOutputLocation?b.preferredOutputLocation:b?.preferredOutputLocation?.[d]??"cpu";if("cpu"!==a&&"cpu-pinned"!==a&&"gpu-buffer"!==a&&"ml-tensor"!==a)throw Error(`Not supported preferred output location: ${a}.`);if(m&&"gpu-buffer"!==a)throw Error(`Not supported preferred output location: ${a}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);p.push(a)}}let q=null;return p.some(a=>"gpu-buffer"===a||"ml-tensor"===a)&&(h=e._OrtCreateBinding(f),0===h&&aH("Can't create IO binding."),q={handle:h,outputPreferredLocations:p,outputPreferredLocationsEncoded:p.map(a=>aR(a))}),gp.set(f,[f,j,k,q,m,!1]),[f,n,o]}catch(a){throw j.forEach(a=>e._OrtFree(a)),k.forEach(a=>e._OrtFree(a)),0!==h&&0!==e._OrtReleaseBinding(h)&&aH("Can't release IO binding."),0!==f&&0!==e._OrtReleaseSession(f)&&aH("Can't release session."),a}finally{e._free(c),0!==g&&0!==e._OrtReleaseSessionOptions(g)&&aH("Can't release session options."),i.forEach(a=>e._free(a)),e.unmountExternalData?.()}},gs=a=>{let b=aE(),c=gp.get(a);if(!c)throw Error(`cannot release session. invalid session id: ${a}`);let[d,e,f,g,h]=c;g&&(h&&0!==b._OrtClearBoundOutputs(g.handle)&&aH("Can't clear bound outputs."),0!==b._OrtReleaseBinding(g.handle)&&aH("Can't release IO binding.")),b.jsepOnReleaseSession?.(a),e.forEach(a=>b._OrtFree(a)),f.forEach(a=>b._OrtFree(a)),0!==b._OrtReleaseSession(d)&&aH("Can't release session."),gp.delete(a)},gt=async(a,b,c,d,e,f=!1)=>{if(!a)return void b.push(0);let g=aE(),h=g.PTR_SIZE,i=a[0],j=a[1],k=a[3],l=k,m,n;if("string"===i&&("gpu-buffer"===k||"ml-tensor"===k))throw Error("String tensor is not supported on GPU.");if(f&&"gpu-buffer"!==k)throw Error(`External buffer must be provided for input/output index ${e} when enableGraphCapture is true.`);if("gpu-buffer"===k){let b=a[2].gpuBuffer;n=aM(aK(i),j);let c=g.jsepRegisterBuffer;if(!c)throw Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');m=c(d,e,b,n)}else if("ml-tensor"===k){let b=a[2].mlTensor;n=aM(aK(i),j);let c=g.jsepRegisterMLTensor;if(!c)throw Error('Tensor location "ml-tensor" is not supported without using WebNN.');m=c(d,b,aK(i),j)}else{let b=a[2];if(Array.isArray(b)){n=h*b.length,m=g._malloc(n),c.push(m);for(let a=0;a<b.length;a++){if("string"!=typeof b[a])throw TypeError(`tensor data at index ${a} is not a string`);g.setValue(m+a*h,aF(b[a],c),"*")}}else{let a=g.jsepIsGraphInput;if("string"!==i&&a){let f=g._OrtGetInputName(d,e);if(a(d,g.UTF8ToString(f))){let a=aK(i);n=aM(a,j),l="ml-tensor";let c=g.jsepCreateTemporaryTensor,e=g.jsepUploadTensor;if(!c||!e)throw Error('Tensor location "ml-tensor" is not supported without using WebNN.');let f=await c(d,a,j);e(f,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),m=f}else n=b.byteLength,m=g._malloc(n),c.push(m),g.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,n),m)}else n=b.byteLength,m=g._malloc(n),c.push(m),g.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,n),m)}}let o=g.stackSave(),p=g.stackAlloc(4*j.length);try{j.forEach((a,b)=>g.setValue(p+b*h,a,4===h?"i32":"i64"));let a=g._OrtCreateTensor(aK(i),m,n,p,j.length,aR(l));0===a&&aH(`Can't create tensor for input/output. session=${d}, index=${e}.`),b.push(a)}finally{g.stackRestore(o)}},gu=async(a,b,c,d,e,f)=>{let g=aE(),h=g.PTR_SIZE,i=gp.get(a);if(!i)throw Error(`cannot run inference. invalid session id: ${a}`);let j=i[0],k=i[1],l=i[2],m=i[3],n=i[4],o=i[5],p=b.length,q=d.length,r=0,s=[],t=[],u=[],v=[],w=g.stackSave(),x=g.stackAlloc(p*h),y=g.stackAlloc(p*h),z=g.stackAlloc(q*h),A=g.stackAlloc(q*h);try{let i;[r,s]=aI(f);for(let d=0;d<p;d++)await gt(c[d],t,v,a,b[d],n);for(let b=0;b<q;b++)await gt(e[b],u,v,a,p+d[b],n);for(let a=0;a<p;a++)g.setValue(x+a*h,t[a],"*"),g.setValue(y+a*h,k[b[a]],"*");for(let a=0;a<q;a++)g.setValue(z+a*h,u[a],"*"),g.setValue(A+a*h,l[d[a]],"*");if(m&&!o){let{handle:c,outputPreferredLocations:f,outputPreferredLocationsEncoded:h}=m;if(k.length!==p)throw Error(`input count from feeds (${p}) is expected to be always equal to model's input count (${k.length}).`);for(let d=0;d<p;d++){let e=b[d];await g._OrtBindInput(c,k[e],t[d])!==0&&aH(`Can't bind input[${d}] for session=${a}.`)}for(let b=0;b<q;b++){let i=d[b];e[b]?.[3]?0!==g._OrtBindOutput(c,l[i],u[b],0)&&aH(`Can't bind pre-allocated output[${b}] for session=${a}.`):0!==g._OrtBindOutput(c,l[i],0,h[i])&&aH(`Can't bind output[${b}] to ${f[b]} for session=${a}.`)}gp.set(a,[j,k,l,m,n,!0])}g.jsepOnRunStart?.(j),i=m?await g._OrtRunWithBinding(j,m.handle,q,z,r):await g._OrtRun(j,y,x,p,A,q,z,r),0!==i&&aH("failed to call OrtRun().");let w=[];for(let b=0;b<q;b++){let c=Number(g.getValue(z+b*h,"*"));if(c===u[b]){w.push(e[b]);continue}let f=g.stackSave(),i=g.stackAlloc(4*h),k=!1,l,n=0;try{0!==g._OrtGetTensorData(c,i,i+h,i+2*h,i+3*h)&&aH(`Can't access output tensor data on index ${b}.`);let e=4===h?"i32":"i64",f=Number(g.getValue(i,e));n=g.getValue(i+h,"*");let j=g.getValue(i+2*h,"*"),o=Number(g.getValue(i+3*h,e)),p=[];for(let a=0;a<o;a++)p.push(Number(g.getValue(j+a*h,e)));0!==g._OrtFree(j)&&aH("Can't free memory for tensor dims.");let q=p.reduce((a,b)=>a*b,1);l=aL(f);let r=m?.outputPreferredLocations[d[b]];if("string"===l){if("gpu-buffer"===r||"ml-tensor"===r)throw Error("String tensor is not supported on GPU.");let a=[];for(let b=0;b<q;b++){let c=g.getValue(n+b*h,"*"),d=g.getValue(n+(b+1)*h,"*"),e=b===q-1?void 0:d-c;a.push(g.UTF8ToString(c,e))}w.push([l,p,a,"cpu"])}else if("gpu-buffer"===r&&q>0){let a=g.jsepGetBuffer;if(!a)throw Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let b=a(n),d=aM(f,q);if(void 0===d||!aP(l))throw Error(`Unsupported data type: ${l}`);k=!0,w.push([l,p,{gpuBuffer:b,download:g.jsepCreateDownloader(b,d,l),dispose:()=>{0!==g._OrtReleaseTensor(c)&&aH("Can't release tensor.")}},"gpu-buffer"])}else if("ml-tensor"===r&&q>0){let b=g.jsepEnsureTensor;if(!b)throw Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(void 0===aM(f,q)||!aQ(l))throw Error(`Unsupported data type: ${l}`);let d=await b(a,n,f,p,!1);k=!0,w.push([l,p,{mlTensor:d,download:g.jsepCreateMLTensorDownloader(n,l),dispose:()=>{g.jsepReleaseTensorId(n),g._OrtReleaseTensor(c)}},"ml-tensor"])}else{let a=new(aN(l))(q);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(g.HEAPU8.subarray(n,n+a.byteLength)),w.push([l,p,a,"cpu"])}}finally{g.stackRestore(f),"string"===l&&n&&g._free(n),k||g._OrtReleaseTensor(c),g.jsepOnRunEnd?.(j)}}return m&&!n&&(0!==g._OrtClearBoundOutputs(m.handle)&&aH("Can't clear bound outputs."),gp.set(a,[j,k,l,m,n,!1])),w}finally{g.stackRestore(w),t.forEach(a=>g._OrtReleaseTensor(a)),u.forEach(a=>g._OrtReleaseTensor(a)),v.forEach(a=>g._free(a)),0!==r&&g._OrtReleaseRunOptions(r),s.forEach(a=>g._free(a))}},gv=a=>{let b=aE(),c=gp.get(a);if(!c)throw Error("invalid session id");let d=c[0],e=b._OrtEndProfiling(d);0===e&&aH("Can't get an profile file name."),b._OrtFree(e)},gw=a=>{let b=[];for(let c of a){let a=c[2];!Array.isArray(a)&&"buffer"in a&&b.push(a.buffer)}return b}}),gU=M(()=>{ag(),gT(),fd(),fc(),gx=()=>!!j.wasm.proxy&&"u">typeof document,gz=!1,gA=!1,gB=!1,gE=new Map,gF=(a,b)=>{let c=gE.get(a);c?c.push(b):gE.set(a,[b])},gG=()=>{if(gz||!gA||gB||!gy)throw Error("worker not ready")},gH=a=>{switch(a.data.type){case"init-wasm":gz=!1,a.data.err?(gB=!0,gD[1](a.data.err)):(gA=!0,gD[0]()),gC&&(URL.revokeObjectURL(gC),gC=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let b=gE.get(a.data.type);a.data.err?b.shift()[1](a.data.err):b.shift()[0](a.data.out)}}},gI=async()=>{if(!gA){if(gz)throw Error("multiple calls to 'initWasm()' detected.");if(gB)throw Error("previous call to 'initWasm()' failed.");if(gz=!0,gx())return new Promise((b,c)=>{gy?.terminate(),aw().then(([d,e])=>{try{(gy=e).onerror=a=>c(a),gy.onmessage=gH,gD=[b,c];let f={type:"init-wasm",in:j};!f.in.wasm.wasmPaths&&(d||G.url?.startsWith("file:"))&&(f.in.wasm.wasmPaths={wasm:new a.U(a.r(36444)).href}),gy.postMessage(f),gC=d}catch(a){c(a)}},c)});try{await aD(j.wasm),await gn(j),gA=!0}catch(a){throw gB=!0,a}finally{gz=!1}}},gJ=async a=>{if(gx())return gG(),new Promise((b,c)=>{gF("init-ep",[b,c]);let d={type:"init-ep",in:{epName:a,env:j}};gy.postMessage(d)});await go(j,a)},gK=async a=>gx()?(gG(),new Promise((b,c)=>{gF("copy-from",[b,c]),gy.postMessage({type:"copy-from",in:{buffer:a}},[a.buffer])})):gq(a),gL=async(a,b)=>{if(!gx())return gr(a,b);if(b?.preferredOutputLocation)throw Error('session option "preferredOutputLocation" is not supported for proxy.');return gG(),new Promise((c,d)=>{gF("create",[c,d]);let e={type:"create",in:{model:a,options:{...b}}},f=[];a instanceof Uint8Array&&f.push(a.buffer),gy.postMessage(e,f)})},gM=async a=>{if(gx())return gG(),new Promise((b,c)=>{gF("release",[b,c]),gy.postMessage({type:"release",in:a})});gs(a)},gN=async(a,b,c,d,e,f)=>{if(!gx())return gu(a,b,c,d,e,f);if(c.some(a=>"cpu"!==a[3]))throw Error("input tensor on GPU is not supported for proxy.");if(e.some(a=>a))throw Error("pre-allocated output tensor is not supported for proxy.");return gG(),new Promise((e,g)=>{gF("run",[e,g]),gy.postMessage({type:"run",in:{sessionId:a,inputIndices:b,inputs:c,outputIndices:d,options:f}},gw(c))})},gO=async a=>{if(gx())return gG(),new Promise((b,c)=>{gF("end-profiling",[b,c]),gy.postMessage({type:"end-profiling",in:a})});gv(a)}}),gV=M(()=>{ag(),gU(),fh(),ah(),fi(),gP=(a,b)=>{switch(a.location){case"cpu":return[a.type,a.dims,a.data,"cpu"];case"gpu-buffer":return[a.type,a.dims,{gpuBuffer:a.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[a.type,a.dims,{mlTensor:a.mlTensor},"ml-tensor"];default:throw Error(`invalid data location: ${a.location} for ${b()}`)}},gQ=a=>{switch(a[3]){case"cpu":return new z(a[0],a[2],a[1]);case"gpu-buffer":{let b=a[0];if(!aP(b))throw Error(`not supported data type: ${b} for deserializing GPU tensor`);let{gpuBuffer:c,download:d,dispose:e}=a[2];return z.fromGpuBuffer(c,{dataType:b,dims:a[1],download:d,dispose:e})}case"ml-tensor":{let b=a[0];if(!aQ(b))throw Error(`not supported data type: ${b} for deserializing MLTensor tensor`);let{mlTensor:c,download:d,dispose:e}=a[2];return z.fromMLTensor(c,{dataType:b,dims:a[1],download:d,dispose:e})}default:throw Error(`invalid data location: ${a[3]}`)}},gR=class{async fetchModelAndCopyToWasmMemory(a){return gK(await aS(a))}async loadModel(a,b){let c;C(),c="string"==typeof a?await this.fetchModelAndCopyToWasmMemory(a):a,[this.sessionId,this.inputNames,this.outputNames]=await gL(c,b),D()}async dispose(){return gM(this.sessionId)}async run(a,b,c){C();let d=[],e=[];Object.entries(a).forEach(a=>{let b=a[0],c=a[1],f=this.inputNames.indexOf(b);if(-1===f)throw Error(`invalid input '${b}'`);d.push(c),e.push(f)});let f=[],g=[];Object.entries(b).forEach(a=>{let b=a[0],c=a[1],d=this.outputNames.indexOf(b);if(-1===d)throw Error(`invalid output '${b}'`);f.push(c),g.push(d)});let h=d.map((a,b)=>gP(a,()=>`input "${this.inputNames[e[b]]}"`)),i=f.map((a,b)=>a?gP(a,()=>`output "${this.outputNames[g[b]]}"`):null),j=await gN(this.sessionId,e,h,g,i,c),k={};for(let a=0;a<j.length;a++)k[this.outputNames[g[a]]]=f[a]??gQ(j[a]);return D(),k}startProfiling(){}endProfiling(){gO(this.sessionId)}}}),gW={};N(gW,{OnnxruntimeWebAssemblyBackend:()=>gY,initializeFlags:()=>gX,wasmBackend:()=>gZ});var gX,gY,gZ,g$=M(()=>{ag(),gU(),gV(),gX=()=>{if(("number"!=typeof j.wasm.initTimeout||j.wasm.initTimeout<0)&&(j.wasm.initTimeout=0),!1===j.wasm.simd&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),"boolean"!=typeof j.wasm.proxy&&(j.wasm.proxy=!1),"boolean"!=typeof j.wasm.trace&&(j.wasm.trace=!1),"number"!=typeof j.wasm.numThreads||!Number.isInteger(j.wasm.numThreads)||j.wasm.numThreads<=0)if("u">typeof self&&!self.crossOriginIsolated)j.wasm.numThreads=1;else{let a=typeof navigator>"u"?L("node:os").cpus().length:navigator.hardwareConcurrency;j.wasm.numThreads=Math.min(4,Math.ceil((a||1)/2))}},gZ=new(gY=class{async init(a){gX(),await gI(),await gJ(a)}async createInferenceSessionHandler(a,b){let c=new gR;return await c.loadModel(a,b),Promise.resolve(c)}})});ag(),ag(),ag();{let a=(g$(),O(gW)).wasmBackend;d("webgpu",a,5),d("webnn",a,5),d("cpu",a,10),d("wasm",a,10)}Object.defineProperty(j.versions,"web",{value:"1.21.0",enumerable:!0}),a.s(["default",0,af])},66857,a=>{a.q("/looks-app/_next/static/media/ort.bundle.min.1hgk-3aon9oz_.mjs")}]);