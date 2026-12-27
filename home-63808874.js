var bc=0,Cu=scrollY,Ru=new WeakMap,wc=()=>bc++;addEventListener("resize",wc);addEventListener("load",wc);new ResizeObserver(wc).observe(document.body);var Iu=r=>{Cu=r},We=r=>{let t=Ru.get(r);if(!t||t.v!==bc){let n=r.getBoundingClientRect();t={v:bc,t:n.top+scrollY,h:n.height},Ru.set(r,t)}let e=t.t-Cu;return{top:e,bottom:e+t.h,height:t.h}};async function zo(r,t){let e=await fetch(r);if(!e.ok||!e.body)throw new Error("pack "+e.status);let n=e.body.getReader(),i=[],s=0,o=null,a=0,l=0,c=h=>{let u=new Uint8Array(h),d=0;for(;d<h;){let p=i[0],g=Math.min(p.length,h-d);u.set(p.subarray(0,g),d),d+=g,g===p.length?i.shift():i[0]=p.subarray(g)}return s-=h,u};for(;;){let{done:h,value:u}=await n.read();if(u&&(i.push(u),s+=u.length),!o&&a===0&&s>=4&&(a=new DataView(c(4).buffer).getUint32(0,!0)),!o&&a&&s>=a*8){let d=new DataView(c(a*8).buffer);o=Array.from({length:a},(p,g)=>[d.getUint32(g*8,!0),d.getUint32(g*8+4,!0)])}for(;o&&l<o.length&&s>=o[l][1];)t(o[l][0],new Blob([c(o[l][1])],{type:"image/webp"})),l++;if(h)break}if(!o||l<o.length)throw new Error("pack cut short")}var ko=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),$p=(r,t,e)=>(e=ko((e-r)/(t-r)),e*e*(3-2*e));function Pu(r,t,e,{calm:n=!1}={}){let i=r.getContext("2d"),s=document.createElement("canvas"),o=s.getContext("2d"),a=innerWidth<800||navigator.connection?.saveData,l=e.map(x=>{let _=t[x.id];return _&&{..._,id:x.id,bg:x.bg,blob:Array(_.n).fill(null),bmp:new Map,busy:new Set,got:0,started:!1}}),c=0,h=0,u=null,d=-1,p=()=>{let x=Math.min(devicePixelRatio,1.5);c=r.width=Math.round(innerWidth*x),h=r.height=Math.round(r.clientHeight*x),s.width=c,s.height=h,u=null};p(),addEventListener("resize",p);let g=x=>{let _=[],w=new Set,b=Math.round((x-1)/2);for(let E of[x,12,6,3,1])for(let A=E===x?b:0;A<x;A+=E)w.has(A)||(w.add(A),_.push(A));return _},y=x=>{if(x)return x.job??=zo(`m/${x.p}-${a?"s":"l"}-${x.v}.pack`,(_,w)=>{x.blob[_]=w,x.got++,u=null}).catch(async()=>{for(let _ of g(x.n))if(!x.blob[_])try{let w=await fetch(`m/${x.p}-${a?"s":"l"}-${String(_+1).padStart(2,"0")}.webp?${x.v}`);w.ok&&(x.blob[_]=await w.blob(),u=null)}catch{}})},m=(x,_)=>{for(let w=0;w<x.n;w++){if(x.bmp.has(_-w))return _-w;if(x.bmp.has(_+w))return _+w}return-1},f=(x,_)=>{for(let b of[...x.bmp.keys()])Math.abs(b-_)>9&&x.bmp.size>3&&(x.bmp.get(b).close(),x.bmp.delete(b));let w=-1;for(let b=0;b<x.n&&w<0;b++)x.blob[_+b]?w=_+b:x.blob[_-b]&&(w=_-b);for(let b of[w,_,_+1,_-1,_+2,_-2,_+3,_-3,_+4])b>=0&&b<x.n&&x.blob[b]&&!x.bmp.has(b)&&!x.busy.has(b)&&x.busy.size<4&&(x.busy.add(b),createImageBitmap(x.blob[b]).then(E=>{x.bmp.set(b,E),u=null}).catch(()=>{}).finally(()=>x.busy.delete(b)))},v=(x,_,w)=>{let b=c/h,E=_.width/_.height;if(o=w<1?s.getContext("2d"):i,b<1.05){let A={karbaba:.82,mawke:.88}[x.id]||1,S=h*.74*A,M=A<1?h*.07:0,I=S*E,D=ko(c*.5-I*.7,c-I,0);if(o.fillStyle=x.bg,o.fillRect(0,0,c,h),o.drawImage(_,D,M,I,S),M){let H=o.createLinearGradient(0,M,0,M+S*.12);H.addColorStop(0,x.bg),H.addColorStop(1,x.bg+"00"),o.fillStyle=H,o.fillRect(0,M-1,c,S*.12+1)}let B=o.createLinearGradient(0,M+S*.66,0,M+S);B.addColorStop(0,x.bg+"00"),B.addColorStop(1,x.bg),o.fillStyle=B,o.fillRect(0,M+S*.66,c,S*.34+2)}else{let A=c,S=c/E;S<h&&(S=h,A=h*E),o.drawImage(_,ko(c*.7-A*.7,c-A,0),(h-S)/2,A,S)}w<1&&(i.globalAlpha=w,i.drawImage(s,0,0),i.globalAlpha=1)};return{has:x=>!!t[x],posters(){for(let x of l)if(x){let _=x.n-1>>1;fetch(`m/${x.p}-${a?"s":"l"}-${String(_+1).padStart(2,"0")}.webp?${x.v}`).then(w=>w.ok?w.blob():null).then(w=>{w&&!x.blob[_]&&(x.blob[_]=w,u=null)}).catch(()=>{})}},async warm(){if(!navigator.connection?.saveData)for(let x of l)x&&await y(x)},preload:x=>y(l[x]),ready:x=>l[x]?.bmp.size>0,frame(x,_){if(!_){u!=="off"&&(i.clearRect(0,0,c,h),u="off");return}let w="",b=[];if(l.forEach((E,A)=>{if(!E)return;let S=x-A;if(Math.abs(S)<1.6&&y(E),Math.abs(S)>.6){Math.abs(S)>1.3?(E.bmp.forEach(z=>z.close()),E.bmp.clear()):f(E,S<0?0:E.n-1);return}let M=n?(E.n>>1)-1:ko((S+.55)/1.1)*(E.n-1),I=Math.floor(M),D=Math.round((M-I)*8)/8;f(E,I);let B=m(E,I);if(B<0)return;let H=B===I&&D>0?E.bmp.get(I+1):null,k=1-$p(.43,.59,Math.abs(S));k<=0||(b.push([E,E.bmp.get(B),k,H,D]),w+=`${A}:${B}:${H?D:0}:${k.toFixed(3)} `)}),w!==u){u=w,i.clearRect(0,0,c,h);for(let[E,A,S,M,I]of b)v(E,A,S),M&&S===1&&v(E,M,.9999*I)}}}}var Lu="1.3.32";function Uu(r,t,e){return Math.max(r,Math.min(t,e))}function Zp(r,t,e){return(1-e)*r+e*t}function jp(r,t,e,n){return Zp(r,t,1-Math.exp(-e*n))}function Nu(r,t){return(r%t+t)%t}var Kp=.05,Jp=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=Uu(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=jp(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<Kp&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function Qp(r,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(this,n)},t)}}var tm=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=r,this.content=t,e&&(this.debouncedResize=Qp(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ou=class{events={};emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?this.events[r].push(t):this.events[r]=[t],()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},Fu=40,em=.875,nm=new Set(["button","checkbox","image","reset","submit"]);function im(r,t){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&nm.has(r.type)?t===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function sm({key:r,shiftKey:t},e,n,i){if(t&&r!==" ")return;let s=e*em;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:Fu};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:Fu,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:t?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}var rm=100/6,Yi={passive:!1};function Du(r,t){return r===1?rm:r===2?t:1}var om=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Ou;constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Yi),this.element.addEventListener("touchstart",this.onTouchStart,Yi),this.element.addEventListener("touchmove",this.onTouchMove,Yi),this.element.addEventListener("touchend",this.onTouchEnd,Yi)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Yi),this.element.removeEventListener("touchstart",this.onTouchStart,Yi),this.element.removeEventListener("touchmove",this.onTouchMove,Yi),this.element.removeEventListener("touchend",this.onTouchEnd,Yi)}onTouchStart=r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})};onTouchMove=r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})};onTouchEnd=r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})};onWheel=r=>{let{deltaMode:t}=r,{deltaX:e,deltaY:n}=r,i=Du(t,this.window.width),s=Du(t,this.window.height);e*=i,n*=s,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:r})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Bu=r=>Math.min(1,1.001-2**(-10*r)),Dr=new WeakMap,zu=class ku{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Jp;emitter=new Ou;dimensions;virtualScroll;static get(t){return Dr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:p=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:y=1,autoResize:m=!0,prevent:f,virtualScroll:v,overscroll:x=!0,autoRaf:_=!1,anchors:w=!1,autoToggle:b=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:A=!1,naiveDimensions:S=A,stopInertiaOnNavigate:M=!1,respectReducedMotion:I=!0,smoothKeyboard:D=!1}={}){window.lenisVersion=Lu,window.lenis||(window.lenis={}),window.lenis.version=Lu,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Bu:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:p,orientation:d,touchMultiplier:g,wheelMultiplier:y,autoResize:m,prevent:f,virtualScroll:v,overscroll:x,autoRaf:_,anchors:w,autoToggle:b,allowNestedScroll:E,naiveDimensions:S,stopInertiaOnNavigate:M,respectReducedMotion:I,smoothKeyboard:D},this.dimensions=new tm(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new om(n,{touchMultiplier:g,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Dr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Dr.get(this.rootElement)===this&&Dr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(im(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let s=n;s;s=s.parentNode??s.host??null)e.push(s)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let i=sm(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Nu(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let p=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,y=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||o&&b.hasAttribute?.("data-lenis-prevent-touch")||a&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),m=p.find(b=>b instanceof HTMLElement&&(y(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(m){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!p.slice(p.indexOf(m)).some(b=>b instanceof HTMLElement&&y(b))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let f=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!f&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!v){s.cancelable&&s.preventDefault();return}if(!f){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let x=i;this.options.gestureOrientation==="both"?x=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(x=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?x:i)>0||this.animatedScroll===this.limit&&(this._adopter?x:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let _=o&&this.options.syncTouch,w=o&&s.type==="touchend";w&&(x=Math.sign(x)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+x,{programmatic:!1,..._?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let p=t,g=e;if(typeof p=="string"&&["top","left","start","#"].includes(p))p=0;else if(typeof p=="string"&&["bottom","right","end"].includes(p))p=this.limit;else{let y=null;if(typeof p=="string"?(y=p.startsWith("#")?document.getElementById(p.slice(1)):document.querySelector(p),y||(p==="#top"?p=0:console.warn("Lenis: Target not found",p))):p instanceof Element&&(y=p),y){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?w.left:w.top}let m=y.getBoundingClientRect(),f=getComputedStyle(y),v=this.isHorizontal?Number.parseFloat(f.scrollMarginLeft):Number.parseFloat(f.scrollMarginTop),x=getComputedStyle(this.rootElement),_=this.isHorizontal?Number.parseFloat(x.scrollPaddingLeft):Number.parseFloat(x.scrollPaddingTop);p=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(_)?0:_)}}if(typeof p=="number"){if(p+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let y=p-this.animatedScroll;y>this.limit/2?p-=this.limit:y<-this.limit/2&&(p+=this.limit)}}else p=Uu(0,p,this.limit);if(p===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=p),typeof a=="number"&&typeof l!="function"?l=Bu:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,p,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(y,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=y-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=y,this.setScroll(this.scroll),s&&(this.targetScroll=y),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Dr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new ku({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,o,a,l,c,h,u,d,p,g,y;if(i-(s.time??0)>2e3){s.time=Date.now();let E=window.getComputedStyle(t);if(s.computedStyle=E,o=["auto","overlay","scroll"].includes(E.overflowX),a=["auto","overlay","scroll"].includes(E.overflowY),h=["auto"].includes(E.overscrollBehaviorX),u=["auto"].includes(E.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,p=t.scrollHeight,g=t.clientWidth,y=t.clientHeight,l=d>g,c=p>y,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=p,s.clientWidth=g,s.clientHeight=y,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=u}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,d=s.scrollWidth,p=s.scrollHeight,g=s.clientWidth,y=s.clientHeight,h=s.hasOverscrollBehaviorX,u=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",f,v,x,_,w,b;if(m==="horizontal")f=Math.round(t.scrollLeft),v=d-g,x=e,_=o,w=l,b=h;else if(m==="vertical")f=Math.round(t.scrollTop),v=p-y,x=n,_=a,w=c,b=u;else return!1;return!b&&(f>=v||f<=0)?!0:(x>0?f<v:f>0)&&_&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Nu(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var yd=0,uh=1,xd=2;var dh=0,fh=1,Va=2,ci=3,wi=0,sn=1,Oe=2,Pi=0,xs=1,Li=2,ph=3,mh=4,vd=5,es=100,_d=101,Md=102,bd=103,wd=104,Sd=200,Ed=201,Td=202,Ad=203,da=204,fa=205,Rd=206,Cd=207,Id=208,Pd=209,Ld=210,Nd=211,Fd=212,Dd=213,Bd=214,Ga=0,Wa=1,qa=2,vs=3,Xa=4,Ya=5,$a=6,Za=7,gh=0,Ud=1,Od=2,Ni=0,zd=1,kd=2,Hd=3,Vd=4,Gd=5,Wd=6,ja=7;var yh=300,Ts=301,As=302,Ka=303,Ja=304,Rs=306,er=1e3,ts=1001,pa=1002,wn=1003,qd=1004;var bo=1005;var Sn=1006,Qa=1007;var rs=1008;var Jn=1009,xh=1010,vh=1011,gr=1012,tl=1013,os=1014,Qn=1015,as=1016,el=1017,nl=1018,yr=1020,_h=35902,Mh=35899,bh=1021,wh=1022,En=1023,nr=1026,xr=1027,il=1028,sl=1029,Sh=1030,rl=1031;var ol=1033,wo=33776,So=33777,Eo=33778,To=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37808,ml=37809,gl=37810,yl=37811,xl=37812,vl=37813,_l=37814,Ml=37815,bl=37816,wl=37817,Sl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,Nl=36285,Fl=36286;var Xr=2300,ma=2301,ua=2302,Kc=2400,Jc=2401,Qc=2402;var Xd=3200,Yd=3201;var Eh=0,$d=1,Fi="",en="srgb",Si="srgb-linear",Yr="linear",xe="srgb";var ys=7680;var th=519,Zd=512,jd=513,Kd=514,Th=515,Jd=516,Qd=517,tf=518,ef=519,eh=35044;var Ah="300 es",jn=2e3,$r=2001;var Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,ga=180/Math.PI;function vr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function le(r,t,e){return Math.max(t,Math.min(e,r))}function am(r,t){return(r%t+t)%t}function Ec(r,t,e){return(1-e)*r+e*t}function Br(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function bn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var pt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*y,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let w=Math.sqrt(x),b=Math.atan2(w,f*v);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}let _=a*v;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+y*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new W,Hu=new Ne,Jt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=i[0],m=i[3],f=i[6],v=i[1],x=i[4],_=i[7],w=i[2],b=i[5],E=i[8];return s[0]=o*y+a*v+l*w,s[3]=o*m+a*x+l*b,s[6]=o*f+a*_+l*E,s[1]=c*y+h*v+u*w,s[4]=c*m+h*x+u*b,s[7]=c*f+h*_+u*E,s[2]=d*y+p*v+g*w,s[5]=d*m+p*x+g*b,s[8]=d*f+p*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=d*y,t[4]=(h*e-i*l)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Jt;function Rh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ir(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function nf(){let r=ir("canvas");return r.style.display="block",r}var Vu={};function sr(r){r in Vu||(Vu[r]=!0,console.warn(r))}function sf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Gu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let r={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xe&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Si]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),r}var pe=lm();function bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var zs,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=ir("canvas")),zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=bi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Rc(i[o].image)):s.push(Rc(i[o]))}else s=Rc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Rc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ya.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,Cc=new W,an=class r extends Ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ts,i=ts,s=Sn,o=rs,a=En,l=Jn,c=r.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=vr(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=yh;an.DEFAULT_ANISOTROPY=1;var Fe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(p+1)/2,w=(f+1)/2,b=(h+d)/4,E=(u+y)/4,A=(g+m)/4;return x>_&&x>w?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=b/n,s=E/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=A/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=E/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new an(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Vo.subVectors(this.max,Ur),ks.subVectors(t.a,Ur),Hs.subVectors(t.b,Ur),Vs.subVectors(t.c,Ur),$i.subVectors(Hs,ks),Zi.subVectors(Vs,Hs),fs.subVectors(ks,Vs);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-fs.z,fs.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,fs.z,0,-fs.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-fs.y,fs.x,0];return!Ic(e,ks,Hs,Vs,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,ks,Hs,Vs,Vo))?!1:(Go.crossVectors($i,Zi),e=[Go.x,Go.y,Go.z],Ic(e,ks,Hs,Vs,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new W,new W,new W,new W,new W,new W,new W,new W],Yn=new W,Ho=new si,ks=new W,Hs=new W,Vs=new W,$i=new W,Zi=new W,fs=new W,Ur=new W,Vo=new W,Go=new W,ps=new W;function Ic(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ps.fromArray(r,s);let a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var um=new si,Or=new W,Pc=new W,Ti=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Pc)),this.expandByPoint(Or.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yi=new W,Lc=new W,Wo=new W,ji=new W,Nc=new W,qo=new W,Fc=new W,or=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Lc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=ji.dot(this.direction),l=-ji.dot(Wo),c=ji.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lc).addScaledVector(Wo,d),p}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,i,s){Nc.subVectors(e,t),qo.subVectors(n,t),Fc.crossVectors(Nc,qo);let o=this.direction.dot(Fc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);let l=a*this.direction.dot(qo.crossVectors(ji,qo));if(l<0)return null;let c=a*this.direction.dot(Nc.cross(ji));if(c<0||l+c>o)return null;let h=-a*ji.dot(Fc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,p,g,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,p,g,y,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Gs.setFromMatrixColumn(t,0).length(),s=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){let i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ki.crossVectors(n,In),Ki.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ki.crossVectors(n,In)),Ki.normalize(),Xo.crossVectors(In,Ki),i[0]=Ki.x,i[4]=Xo.x,i[8]=In.x,i[1]=Ki.y,i[5]=Xo.y,i[9]=In.y,i[2]=Ki.z,i[6]=Xo.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],v=n[3],x=n[7],_=n[11],w=n[15],b=i[0],E=i[4],A=i[8],S=i[12],M=i[1],I=i[5],D=i[9],B=i[13],H=i[2],k=i[6],z=i[10],J=i[14],F=i[3],rt=i[7],gt=i[11],Mt=i[15];return s[0]=o*b+a*M+l*H+c*F,s[4]=o*E+a*I+l*k+c*rt,s[8]=o*A+a*D+l*z+c*gt,s[12]=o*S+a*B+l*J+c*Mt,s[1]=h*b+u*M+d*H+p*F,s[5]=h*E+u*I+d*k+p*rt,s[9]=h*A+u*D+d*z+p*gt,s[13]=h*S+u*B+d*J+p*Mt,s[2]=g*b+y*M+m*H+f*F,s[6]=g*E+y*I+m*k+f*rt,s[10]=g*A+y*D+m*z+f*gt,s[14]=g*S+y*B+m*J+f*Mt,s[3]=v*b+x*M+_*H+w*F,s[7]=v*E+x*I+_*k+w*rt,s[11]=v*A+x*D+_*z+w*gt,s[15]=v*S+x*B+_*J+w*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*p-n*l*p)+y*(+e*l*p-e*c*d+s*o*d-i*o*p+i*c*h-s*l*h)+m*(+e*c*u-e*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],v=u*m*c-y*d*c+y*l*p-a*m*p-u*l*f+a*d*f,x=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,_=h*y*c-g*u*c+g*a*p-o*y*p-h*a*f+o*u*f,w=g*u*l-h*y*l-g*a*d+o*y*d+h*a*m-o*u*m,b=e*v+n*x+i*_+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=v*E,t[1]=(y*d*s-u*m*s-y*i*p+n*m*p+u*i*f-n*d*f)*E,t[2]=(a*m*s-y*l*s+y*i*c-n*m*c-a*i*f+n*l*f)*E,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*p-n*l*p)*E,t[4]=x*E,t[5]=(h*m*s-g*d*s+g*i*p-e*m*p-h*i*f+e*d*f)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*f-e*l*f)*E,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*p+e*l*p)*E,t[8]=_*E,t[9]=(g*u*s-h*y*s-g*n*p+e*y*p+h*n*f-e*u*f)*E,t[10]=(o*y*s-g*a*s+g*n*c-e*y*c-o*n*f+e*a*f)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*p-e*a*p)*E,t[12]=w*E,t[13]=(h*y*i-g*u*i+g*n*d-e*y*d-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*y*i-g*n*l+e*y*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,g=s*u,y=o*h,m=o*u,f=a*u,v=l*c,x=l*h,_=l*u,w=n.x,b=n.y,E=n.z;return i[0]=(1-(y+f))*w,i[1]=(p+_)*w,i[2]=(g-x)*w,i[3]=0,i[4]=(p-_)*b,i[5]=(1-(d+f))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(g+x)*E,i[9]=(m-v)*E,i[10]=(1-(d+y))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],$n.copy(this);let c=1/s,h=1/o,u=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=jn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===$r)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=jn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===jn)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===$r)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new W,$n=new he,dm=new W(0,0,0),fm=new W(1,1,1),Ki=new W,Xo=new W,In=new W,qu=new he,Xu=new Ne,Ye=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,Yu=new W,Ws=new Ne,xi=new he,Yo=new W,zr=new W,mm=new W,gm=new Ne,$u=new W(1,0,0),Zu=new W(0,1,0),ju=new W(0,0,1),Ku={type:"added"},ym={type:"removed"},qs={type:"childadded",child:null},Dc={type:"childremoved",child:null},tn=class r extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new W,e=new Ye,n=new Ne,i=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(zr,Yo,this.up):xi.lookAt(Yo,zr,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(xi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};tn.DEFAULT_UP=new W(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new W,vi=new W,Bc=new W,_i=new W,Xs=new W,Ys=new W,Ju=new W,Uc=new W,Oc=new W,zc=new W,kc=new Fe,Hc=new Fe,Vc=new Fe,ni=class r{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Zn.subVectors(i,e),vi.subVectors(n,e),Bc.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(vi),l=Zn.dot(Bc),c=vi.dot(vi),h=vi.dot(Bc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return kc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(kc,s.x),o.addScaledVector(Hc,s.y),o.addScaledVector(Vc,s.z),o}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),vi.subVectors(t,e),Zn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Xs.subVectors(i,n),Ys.subVectors(s,n),Uc.subVectors(t,n);let l=Xs.dot(Uc),c=Ys.dot(Uc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,i);let h=Xs.dot(Oc),u=Ys.dot(Oc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Xs,o);zc.subVectors(t,s);let p=Xs.dot(zc),g=Ys.dot(zc);if(g>=0&&p<=g)return e.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ys,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ju.subVectors(s,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Ju,a);let f=1/(m+y+d);return o=y*f,a=d*f,e.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Gc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=am(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Gc(o,s,t+1/3),this.g=Gc(o,s,t),this.b=Gc(o,s,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return pe.workingToColorSpace(on.copy(this),t),Math.round(le(on.r*255,0,255))*65536+Math.round(le(on.g*255,0,255))*256+Math.round(le(on.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);let n=on.r,i=on.g,s=on.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=en){pe.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,i=on.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL($o);let n=Ec(Ji.h,$o.h,e),i=Ec(Ji.s,$o.s,e),s=Ec(Ji.l,$o.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qt;qt.NAMES=rf;var xm=0,ri=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=xs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new W,Zo=new pt,vm=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Br(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Br(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Br(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),i=bn(i,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var jr=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=0,Vn=new he,Wc=new tn,$s=new W,Pn=new si,kr=new si,Je=new W,ve=class r extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Kr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Pn.min,kr.min),Pn.expandByPoint(Je),Je.addVectors(Pn.max,kr.max),Pn.expandByPoint(Je)):(Pn.expandByPoint(kr.min),Pn.expandByPoint(kr.max))}Pn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Je.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Je));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),Je.add($s)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new W,l[A]=new W;let c=new W,h=new W,u=new W,d=new pt,p=new pt,g=new pt,y=new W,m=new W;function f(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[A].add(y),a[S].add(y),a[M].add(y),l[A].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,S=v.length;A<S;++A){let M=v[A],I=M.start,D=M.count;for(let B=I,H=I+D;B<H;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let x=new W,_=new W,w=new W,b=new W;function E(A){w.fromBufferAttribute(i,A),b.copy(w);let S=a[A];x.copy(S),x.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(b,S);let I=_.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,I)}for(let A=0,S=v.length;A<S;++A){let M=v[A],I=M.start,D=M.count;for(let B=I,H=I+D;B<H;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new he,ms=new or,jo=new Ti,td=new W,Ko=new W,Jo=new W,Qo=new W,qc=new W,ta=new W,ed=new W,ea=new W,ge=class extends tn{constructor(t=new ve,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(qc.fromBufferAttribute(u,t),o?ta.addScaledVector(qc,h):ta.addScaledVector(qc.sub(e),h))}e.add(ta)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),ms.copy(t.ray).recast(t.near),!(jo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(jo,td)===null||ms.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(s).invert(),ms.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=x;_<w;_+=3){let b=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);i=na(this,f,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=na(this,o,t,n,c,h,u,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=x;_<w;_+=3){let b=_,E=_+1,A=_+2;i=na(this,f,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let v=m,x=m+1,_=m+2;i=na(this,o,t,n,c,h,u,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Mm(r,t,e,n,i,s,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===wi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:r}}function na(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ko),r.getVertexPosition(l,Jo),r.getVertexPosition(c,Qo);let h=Mm(r,t,e,n,Ko,Jo,Qo,ed);if(h){let u=new W;ni.getBarycoord(ed,Ko,Jo,Qo,u),i&&(h.uv=ni.getInterpolatedAttribute(i,a,l,c,u,new pt)),s&&(h.uv1=ni.getInterpolatedAttribute(s,a,l,c,u,new pt)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};ni.getNormal(Ko,Jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}var ln=class r extends ve{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(y,m,f,v,x,_,w,b,E,A,S){let M=_/E,I=w/A,D=_/2,B=w/2,H=b/2,k=E+1,z=A+1,J=0,F=0,rt=new W;for(let gt=0;gt<z;gt++){let Mt=gt*I-B;for(let xt=0;xt<k;xt++){let zt=xt*M-D;rt[y]=zt*v,rt[m]=Mt*x,rt[f]=H,c.push(rt.x,rt.y,rt.z),rt[y]=0,rt[m]=0,rt[f]=b>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(xt/E),u.push(1-gt/A),J+=1}}for(let gt=0;gt<A;gt++)for(let Mt=0;Mt<E;Mt++){let xt=d+Mt+k*gt,zt=d+Mt+k*(gt+1),Y=d+(Mt+1)+k*(gt+1),V=d+(Mt+1)+k*gt;l.push(xt,zt,V),l.push(zt,Y,V),F+=6}a.addGroup(p,F,S),p+=F,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function hn(r){let t={};for(let e=0;e<r.length;e++){let n=Cs(r[e]);for(let i in n)t[i]=n[i]}return t}function bm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ch(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var of={clone:Cs,merge:hn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new W,nd=new pt,id=new pt,Qe=class extends Jr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,nd,id),e.subVectors(id,nd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,js=1,_a=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(Zs,js,t,e);i.layers=this.layers,this.add(i);let s=new Qe(Zs,js,t,e);s.layers=this.layers,this.add(s);let o=new Qe(Zs,js,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Zs,js,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Zs,js,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Zs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qr=class extends an{constructor(t=[],e=Ts,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ln(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Pi});s.uniforms.tEquirect.value=e;let o=new ge(i,s),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Sn),new _a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},fe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ai=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var cr=class extends an{constructor(t=null,e=1,n=1,i,s,o,a,l,c=wn,h=wn,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var to=class extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new he,sd=new he,ia=[],rd=new si,Tm=new he,Hr=new ge,Vr=new Ti,pn=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new to(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),rd.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Vr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ks),sd.multiplyMatrices(n,Ks),Hr.matrixWorld=sd,Hr.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=s,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new to(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(i*this.count),i,this.count,il,Qn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xc=new W,Am=new W,Rm=new Jt,Gn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Xc.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rm.getNormalMatrix(t),i=this.coplanarPoint(Xc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Ti,Cm=new pt(.5,.5),sa=new W,hr=class{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,s=new Gn,o=new Gn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],y=s[9],m=s[10],f=s[11],v=s[12],x=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-o,p-h,f-g,w-v).normalize(),i[1].setComponents(c+o,p+h,f+g,w+v).normalize(),i[2].setComponents(c+a,p+u,f+y,w+x).normalize(),i[3].setComponents(c-a,p-u,f-y,w-x).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,p-d,f-m,w-_).normalize();else if(i[4].setComponents(c-l,p-d,f-m,w-_).normalize(),e===jn)i[5].setComponents(c+l,p+d,f+m,w+_).normalize();else if(e===$r)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Cm.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sa.x=i.normal.x>0?t.max.x:t.min.x,sa.y=i.normal.y>0?t.max.y:t.min.y,sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ba=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new he,nh=new or,ra=new Ti,oa=new W,_s=class extends tn{constructor(t=new ve,e=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=s,t.ray.intersectsSphere(ra)===!1)return;od.copy(i).invert(),nh.copy(t.ray).applyMatrix4(od);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let m=c.getX(g);oa.fromBufferAttribute(u,m),ad(oa,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,y=p;g<y;g++)oa.fromBufferAttribute(u,g),ad(oa,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ad(r,t,e,n,i,s,o){let a=nh.distanceSqToPoint(r);if(a<e){let l=new W;nh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ms=class extends an{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends an{constructor(t,e,n=os,i,s,o,a=wn,l=wn,c,h=nr,u=1){if(h!==nr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class r extends ve{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+s,y=i+1,m=new W,f=new W;for(let v=0;v<=g;v++){let x=0,_=0,w=0,b=0;if(v<=n){let S=v/n,M=S*Math.PI/2;_=-h-t*Math.cos(M),w=t*Math.sin(M),b=-t*Math.cos(M),x=S*u}else if(v<=n+s){let S=(v-n)/s;_=-h+S*e,w=t,b=0,x=u+S*d}else{let S=(v-n-s)/n,M=S*Math.PI/2;_=h+t*Math.sin(M),w=t*Math.cos(M),b=t*Math.sin(M),x=u+d+S*u}let E=Math.max(0,Math.min(1,x/p)),A=0;v===0?A=.5/i:v===g&&(A=-.5/i);for(let S=0;S<=i;S++){let M=S/i,I=M*Math.PI*2,D=Math.sin(I),B=Math.cos(I);f.x=-w*B,f.y=_,f.z=w*D,a.push(f.x,f.y,f.z),m.set(-w*B,b,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+A,E)}if(v>0){let S=(v-1)*y;for(let M=0;M<i;M++){let I=S+M,D=S+M+1,B=v*y+M,H=v*y+M+1;o.push(I,D,B),o.push(D,H,B)}}}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},io=class r extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new W,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class r extends ve{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,y=[],m=n/2,f=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function v(){let _=new W,w=new W,b=0,E=(e-t)/n;for(let A=0;A<=s;A++){let S=[],M=A/s,I=M*(e-t)+t;for(let D=0;D<=i;D++){let B=D/i,H=B*l+a,k=Math.sin(H),z=Math.cos(H);w.x=I*k,w.y=-M*n+m,w.z=I*z,u.push(w.x,w.y,w.z),_.set(k,E,z).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-M),S.push(g++)}y.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){let M=y[S][A],I=y[S+1][A],D=y[S+1][A+1],B=y[S][A+1];(t>0||S!==0)&&(h.push(M,I,B),b+=3),(e>0||S!==s-1)&&(h.push(I,D,B),b+=3)}c.addGroup(f,b,0),f+=b}function x(_){let w=g,b=new pt,E=new W,A=0,S=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let D=0;D<=i;D++){let H=D/i*l+a,k=Math.cos(H),z=Math.sin(H);E.x=S*z,E.y=m*M,E.z=S*k,u.push(E.x,E.y,E.z),d.push(0,M,0),b.x=k*.5+.5,b.y=z*.5*M+.5,p.push(b.x,b.y),g++}for(let D=0;D<i;D++){let B=w+D,H=I+D;_===!0?h.push(H,H+1,B):h.push(H+1,H,B),A+=3}c.addGroup(f,A,_===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wa=class r extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(s.slice(),3)),this.setAttribute("uv",new Qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new W,_=new W,w=new W;for(let b=0;b<e.length;b+=3)p(e[b+0],x),p(e[b+1],_),p(e[b+2],w),l(x,_,w,v)}function l(v,x,_,w){let b=w+1,E=[];for(let A=0;A<=b;A++){E[A]=[];let S=v.clone().lerp(_,A/b),M=x.clone().lerp(_,A/b),I=b-A;for(let D=0;D<=I;D++)D===0&&A===b?E[A][D]=S:E[A][D]=S.clone().lerp(M,D/I)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let M=Math.floor(S/2);S%2===0?(d(E[A][M+1]),d(E[A+1][M]),d(E[A][M])):(d(E[A][M+1]),d(E[A+1][M+1]),d(E[A+1][M]))}}function c(v){let x=new W;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(v),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){let v=new W;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];let _=m(v)/2/Math.PI+.5,w=f(v)/Math.PI+.5;o.push(_,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],_=o[v+2],w=o[v+4],b=Math.max(x,_,w),E=Math.min(x,_,w);b>.9&&E<.1&&(x<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,x){let _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){let v=new W,x=new W,_=new W,w=new W,b=new pt,E=new pt,A=new pt;for(let S=0,M=0;S<s.length;S+=9,M+=6){v.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),w.copy(v).add(x).add(_).divideScalar(3);let I=m(w);y(b,M+0,v,I),y(E,M+2,x,I),y(A,M+4,_,I)}}function y(v,x,_,w){w<0&&v.x===1&&(o[x]=v.x-1),_.x===0&&_.z===0&&(o[x]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new pt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,i=[],s=[],o=[],a=new W,l=new he;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(le(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends Fn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sa=class extends ur{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var aa=new W,Yc=new Ih,$c=new Ih,Zc=new Ih,bs=class extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new W){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(aa.subVectors(i[0],i[1]).add(i[0]),c=aa);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(aa.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Yc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),$c.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Zc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$c.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Yc.calc(l),$c.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new W().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Im(r,t){let e=1-r;return e*e*t}function Pm(r,t){return 2*(1-r)*r*t}function Lm(r,t){return r*r*t}function Wr(r,t,e,n){return Im(r,t)+Pm(r,e)+Lm(r,n)}function Nm(r,t){let e=1-r;return e*e*e*t}function Fm(r,t){let e=1-r;return 3*e*e*r*t}function Dm(r,t){return 3*(1-r)*r*r*t}function Bm(r,t){return r*r*r*t}function qr(r,t,e,n,i){return Nm(r,t)+Fm(r,e)+Dm(r,n)+Bm(r,i)}var so=class extends Fn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,i.x,s.x,o.x,a.x),qr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dr=class extends Fn{constructor(t=new W,e=new W,n=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new W){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,i.x,s.x,o.x,a.x),qr(t,i.y,s.y,o.y,a.y),qr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends Fn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Fn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Fn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Wr(t,i.x,s.x,o.x),Wr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Fn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Wr(t,i.x,s.x,o.x),Wr(t,i.y,s.y,o.y),Wr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ld(a,l.x,c.x,h.x,u.x),ld(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:bs,CubicBezierCurve:so,CubicBezierCurve3:dr,EllipseCurve:ur,LineCurve:ro,LineCurve3:Ea,QuadraticBezierCurve:oo,QuadraticBezierCurve3:ao,SplineCurve:lo}),Aa=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ta[i.type]().fromJSON(i))}return this}},oi=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ro(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new oo(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new so(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new ur(t,e,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class extends oi{constructor(t){super(t),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new oi().fromJSON(i))}return this}};function Um(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=af(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Vm(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let p=r[d],g=r[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return co(s,o,e,a,l,c,0),o}function af(r,t,e,n,i){let s;if(i===Qm(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=cd(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=cd(o/n|0,r[o],r[o+1],s);return s&&fr(s,s.next)&&(uo(s),s=s.next),s}function ws(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||Le(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Ym(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?zm(r,n,i,s):Om(r)){t.push(l.i,r.i,c.i),uo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=km(ws(r),t),co(r,t,e,n,i,s,2)):o===2&&Hm(r,t,e,n,i,s):co(ws(r),t,e,n,i,s,1);break}}}function Om(r){let t=r.prev,e=r,n=r.next;if(Le(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),d=Math.max(i,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Gr(i,a,s,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zm(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Le(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),y=Math.max(a,l,c),m=Math.max(h,u,d),f=ih(p,g,t,e,n),v=ih(y,m,t,e,n),x=r.prevZ,_=r.nextZ;for(;x&&x.z>=f&&_&&_.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Gr(a,h,l,u,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Gr(a,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Gr(a,h,l,u,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Gr(a,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function km(r,t){let e=r;do{let n=e.prev,i=e.next.next;!fr(n,i)&&cf(n,e,e.next,i)&&ho(n,i)&&ho(i,n)&&(t.push(n.i,e.i,i.i),uo(e),uo(e.next),e=r=i),e=e.next}while(e!==r);return ws(e)}function Hm(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=hf(o,a);o=ws(o,o.next),l=ws(l,l.next),co(o,t,e,n,i,s,0),co(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Vm(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=af(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Zm(c))}i.sort(Gm);for(let s=0;s<i.length;s++)e=Wm(i[s],e);return e}function Gm(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Wm(r,t){let e=qm(r,t);if(!e)return t;let n=hf(e,r);return ws(n,n.next),ws(e,e.next)}function qm(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(fr(r,e))return e;do{if(fr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lf(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ho(e,r)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xm(r,t){return Le(r.prev,r,t.prev)<0&&Le(t.next,r,r.next)<0}function Ym(r,t,e,n){let i=r;do i.z===0&&(i.z=ih(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,$m(i)}function $m(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function ih(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Zm(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function lf(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Gr(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&lf(r,t,e,n,i,s,o,a)}function jm(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Km(r,t)&&(ho(r,t)&&ho(t,r)&&Jm(r,t)&&(Le(r.prev,r,t.prev)||Le(r,t.prev,t))||fr(r,t)&&Le(r.prev,r,r.next)>0&&Le(t.prev,t,t.next)>0)}function Le(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function fr(r,t){return r.x===t.x&&r.y===t.y}function cf(r,t,e,n){let i=ca(Le(r,t,e)),s=ca(Le(r,t,n)),o=ca(Le(e,n,r)),a=ca(Le(e,n,t));return!!(i!==s&&o!==a||i===0&&la(r,e,t)||s===0&&la(r,n,t)||o===0&&la(e,r,n)||a===0&&la(e,t,n))}function la(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ca(r){return r>0?1:r<0?-1:0}function Km(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ho(r,t){return Le(r.prev,r,r.next)<0?Le(r,t,r.next)>=0&&Le(r,r.prev,t)>=0:Le(r,t,r.prev)<0||Le(r,r.next,t)<0}function Jm(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function hf(r,t){let e=sh(r.i,r.x,r.y),n=sh(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cd(r,t,e,n){let i=sh(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function uo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function sh(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qm(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var rh=class{static triangulate(t,e,n=2){return Um(t,e,n)}},Ln=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];hd(t),ud(n,t);let o=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ud(n,e[l]);let a=rh.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function hd(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ud(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ns=class r extends ve{constructor(t=new nn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:tg,x,_=!1,w,b,E,A;f&&(x=f.getSpacedPoints(h),_=!0,d=!1,w=f.computeFrenetFrames(h,!1),b=new W,E=new W,A=new W),d||(m=0,p=0,g=0,y=0);let S=a.extractPoints(c),M=S.shape,I=S.holes;if(!Ln.isClockWise(M)){M=M.reverse();for(let X=0,Z=I.length;X<Z;X++){let it=I[X];Ln.isClockWise(it)&&(I[X]=it.reverse())}}function B(X){let it=10000000000000001e-36,et=X[0];for(let G=1;G<=X.length;G++){let N=G%X.length,ht=X[N],wt=ht.x-et.x,kt=ht.y-et.y,U=wt*wt+kt*kt,T=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(et.x),Math.abs(et.y)),tt=it*T*T;if(U<=tt){X.splice(N,1),G--;continue}et=ht}}B(M),I.forEach(B);let H=I.length,k=M;for(let X=0;X<H;X++){let Z=I[X];M=M.concat(Z)}function z(X,Z,it){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(Z,it)}let J=M.length;function F(X,Z,it){let et,G,N,ht=X.x-Z.x,wt=X.y-Z.y,kt=it.x-X.x,U=it.y-X.y,T=ht*ht+wt*wt,tt=ht*U-wt*kt;if(Math.abs(tt)>Number.EPSILON){let at=Math.sqrt(T),bt=Math.sqrt(kt*kt+U*U),ut=Z.x-wt/at,Ot=Z.y+ht/at,Tt=it.x-U/bt,Bt=it.y+kt/bt,Ct=((Tt-ut)*U-(Bt-Ot)*kt)/(ht*U-wt*kt);et=ut+ht*Ct-X.x,G=Ot+wt*Ct-X.y;let St=et*et+G*G;if(St<=2)return new pt(et,G);N=Math.sqrt(St/2)}else{let at=!1;ht>Number.EPSILON?kt>Number.EPSILON&&(at=!0):ht<-Number.EPSILON?kt<-Number.EPSILON&&(at=!0):Math.sign(wt)===Math.sign(U)&&(at=!0),at?(et=-wt,G=ht,N=Math.sqrt(T)):(et=ht,G=wt,N=Math.sqrt(T/2))}return new pt(et/N,G/N)}let rt=[];for(let X=0,Z=k.length,it=Z-1,et=X+1;X<Z;X++,it++,et++)it===Z&&(it=0),et===Z&&(et=0),rt[X]=F(k[X],k[it],k[et]);let gt=[],Mt,xt=rt.concat();for(let X=0,Z=H;X<Z;X++){let it=I[X];Mt=[];for(let et=0,G=it.length,N=G-1,ht=et+1;et<G;et++,N++,ht++)N===G&&(N=0),ht===G&&(ht=0),Mt[et]=F(it[et],it[N],it[ht]);gt.push(Mt),xt=xt.concat(Mt)}let zt;if(m===0)zt=Ln.triangulateShape(k,I);else{let X=[],Z=[];for(let it=0;it<m;it++){let et=it/m,G=p*Math.cos(et*Math.PI/2),N=g*Math.sin(et*Math.PI/2)+y;for(let ht=0,wt=k.length;ht<wt;ht++){let kt=z(k[ht],rt[ht],N);ft(kt.x,kt.y,-G),et===0&&X.push(kt)}for(let ht=0,wt=H;ht<wt;ht++){let kt=I[ht];Mt=gt[ht];let U=[];for(let T=0,tt=kt.length;T<tt;T++){let at=z(kt[T],Mt[T],N);ft(at.x,at.y,-G),et===0&&U.push(at)}et===0&&Z.push(U)}}zt=Ln.triangulateShape(X,Z)}let Y=zt.length,V=g+y;for(let X=0;X<J;X++){let Z=d?z(M[X],xt[X],V):M[X];_?(E.copy(w.normals[0]).multiplyScalar(Z.x),b.copy(w.binormals[0]).multiplyScalar(Z.y),A.copy(x[0]).add(E).add(b),ft(A.x,A.y,A.z)):ft(Z.x,Z.y,0)}for(let X=1;X<=h;X++)for(let Z=0;Z<J;Z++){let it=d?z(M[Z],xt[Z],V):M[Z];_?(E.copy(w.normals[X]).multiplyScalar(it.x),b.copy(w.binormals[X]).multiplyScalar(it.y),A.copy(x[X]).add(E).add(b),ft(A.x,A.y,A.z)):ft(it.x,it.y,u/h*X)}for(let X=m-1;X>=0;X--){let Z=X/m,it=p*Math.cos(Z*Math.PI/2),et=g*Math.sin(Z*Math.PI/2)+y;for(let G=0,N=k.length;G<N;G++){let ht=z(k[G],rt[G],et);ft(ht.x,ht.y,u+it)}for(let G=0,N=I.length;G<N;G++){let ht=I[G];Mt=gt[G];for(let wt=0,kt=ht.length;wt<kt;wt++){let U=z(ht[wt],Mt[wt],et);_?ft(U.x,U.y+x[h-1].y,x[h-1].x+it):ft(U.x,U.y,u+it)}}}C(),R();function C(){let X=i.length/3;if(d){let Z=0,it=J*Z;for(let et=0;et<Y;et++){let G=zt[et];K(G[2]+it,G[1]+it,G[0]+it)}Z=h+m*2,it=J*Z;for(let et=0;et<Y;et++){let G=zt[et];K(G[0]+it,G[1]+it,G[2]+it)}}else{for(let Z=0;Z<Y;Z++){let it=zt[Z];K(it[2],it[1],it[0])}for(let Z=0;Z<Y;Z++){let it=zt[Z];K(it[0]+J*h,it[1]+J*h,it[2]+J*h)}}n.addGroup(X,i.length/3-X,0)}function R(){let X=i.length/3,Z=0;nt(k,Z),Z+=k.length;for(let it=0,et=I.length;it<et;it++){let G=I[it];nt(G,Z),Z+=G.length}n.addGroup(X,i.length/3-X,1)}function nt(X,Z){let it=X.length;for(;--it>=0;){let et=it,G=it-1;G<0&&(G=X.length-1);for(let N=0,ht=h+m*2;N<ht;N++){let wt=J*N,kt=J*(N+1),U=Z+et+wt,T=Z+G+wt,tt=Z+G+kt,at=Z+et+kt;_t(U,T,tt,at)}}}function ft(X,Z,it){l.push(X),l.push(Z),l.push(it)}function K(X,Z,it){At(X),At(Z),At(it);let et=i.length/3,G=v.generateTopUV(n,i,et-3,et-2,et-1);O(G[0]),O(G[1]),O(G[2])}function _t(X,Z,it,et){At(X),At(Z),At(et),At(Z),At(it),At(et);let G=i.length/3,N=v.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);O(N[0]),O(N[1]),O(N[3]),O(N[1]),O(N[2]),O(N[3])}function At(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function O(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return eg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new r(n,t.options)}},tg={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(s,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],y=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(d,1-g),new pt(y,1-f)]:[new pt(a,1-l),new pt(h,1-u),new pt(p,1-g),new pt(m,1-f)]}};function eg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ci=class r extends ve{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=le(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new W,d=new pt,p=new W,g=new W,y=new W,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*i,_=Math.sin(x),w=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*w,o.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let E=l[3*b+0]*_,A=l[3*b+1],S=l[3*b+0]*w;c.push(E,A,S)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let _=x+v*t.length,w=_,b=_+t.length,E=_+t.length+1,A=_+1;s.push(w,b,A),s.push(E,A,b)}this.setIndex(s),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},fo=class r extends wa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},cn=class r extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let v=f*d-o;for(let x=0;x<c;x++){let _=x*u-s;g.push(_,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let x=v+c*f,_=v+c*(f+1),w=v+1+c*(f+1),b=v+1+c*f;p.push(x,_,b),p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},pr=class r extends ve{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new W,g=new pt;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let f=s+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let f=0;f<n;f++){let v=f+m,x=v,_=v+n+1,w=v+n+2,b=v+1;a.push(x,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},po=class r extends ve{constructor(t=new nn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(s,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;Ln.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];Ln.isClockWise(v)===!0&&(g[m]=v.reverse())}let y=Ln.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){let v=p[m];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=y.length;m<f;m++){let v=y[m],x=v[0]+u,_=v[1]+u,w=v[2]+u;n.push(x,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ng(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function ng(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Dn=class r extends ve{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,d=new W,p=[],g=[],y=[],m=[];for(let f=0;f<=n;f++){let v=[],x=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let b=w/e;u.x=-t*Math.cos(i+b*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+b*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(b+_,1-x),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let x=h[f][v+1],_=h[f][v],w=h[f+1][v],b=h[f+1][v+1];(f!==0||o>0)&&p.push(x,_,b),(f!==n-1||l<Math.PI)&&p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ai=class r extends ve{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new W,u=new W,d=new W;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let y=g/i*s,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(y,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mr=class r extends ve{constructor(t=new ao(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new pt,h=new W,u=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function y(){for(let x=0;x<e;x++)m(x);m(s===!1?e:0),v(),f()}function m(x){h=t.getPointAt(x/e,h);let _=o.normals[x],w=o.binormals[x];for(let b=0;b<=i;b++){let E=b/i*Math.PI*2,A=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+A*w.x,l.y=S*_.y+A*w.y,l.z=S*_.z+A*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let w=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),E=(i+1)*x+_,A=(i+1)*(x-1)+_;g.push(w,b,A),g.push(b,E,A)}}function v(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)c.x=x/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var mo=class extends ri{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ra=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},li=class extends Ra{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ca=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ig(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends Ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:s=t,a=2*e-n;break;case Qc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=t,l=2*n-e;break;case Qc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*y+.5*g,_=p*m-p*y;for(let w=0;w!==a;++w)s[w]=f*o[h+w]+v*o[c+w]+x*o[l+w]+_*o[u+w];return s}},La=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Na=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ig(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ma;var is=class extends Bn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Xr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Fa.prototype.ValueTypeName="color";var Da=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="number";var Ba=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(s,0,o,c-a,o,c,l);return s}},go=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Bn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Ua.prototype.ValueTypeName="vector";var tr={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Oa=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uf=new Oa,Ii=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},oh=class extends Error{constructor(t,e){super(t),this.response=e}},yo=class extends Ii{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=tr.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:i});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Mi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,y=0,m=new ReadableStream({start(f){v();function v(){u.read().then(({done:x,value:_})=>{if(x)f.close();else{y+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let b=0,E=h.length;b<E;b++){let A=h[b];A.onProgress&&A.onProgress(w)}f.enqueue(_),v()}},x=>{f.error(x)})}}});return new Response(m)}else throw new oh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{tr.add(`file:${t}`,c);let h=Mi[t];delete Mi[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Mi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Mi[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,za=class extends Ii{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=tr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Js.get(o);u===void 0&&(u=[],Js.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=ir("img");function l(){h(),e&&e(this);let u=Js.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Js.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),tr.remove(`image:${t}`);let d=Js.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Js.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),tr.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var xo=class extends Ii{constructor(t){super(t)}load(t,e,n,i){let s=new an,o=new za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},ka=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var jc=new he,dd=new W,fd=new W,ah=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vo=class extends Jr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends ah{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ha=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ph="\\[\\]\\.:\\/",sg=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",rg="[^"+Ph.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Lh),ag=/(WCOD+)?/.source.replace("WCOD",rg),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),hg=new RegExp("^"+og+ag+lg+cg+"$"),ug=["material","materials","bones","map"],ch=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ug.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=ch;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pb=new Float32Array(1);var pd=new he,_o=class{constructor(t,e,n=0,i=1/0){this.ray=new or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(t,e=!0,n=[]){return hh(t,this,n,e),n.sort(md),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)hh(t[i],this,n,e);return n.sort(md),n}};function md(r,t){return r.distance-t.distance}function hh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)hh(s[o],t,e,!0)}}var gd=new pt,Mo=class{constructor(t=new pt(1/0,1/0),e=new pt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Kn=class{constructor(){this.type="ShapePath",this.color=new qt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new oi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,s,o){return this.currentPath.bezierCurveTo(t,e,n,i,s,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(f){let v=[];for(let x=0,_=f.length;x<_;x++){let w=f[x],b=new nn;b.curves=w.curves,v.push(b)}return v}function n(f,v){let x=v.length,_=!1;for(let w=x-1,b=0;b<x;w=b++){let E=v[w],A=v[b],S=A.x-E.x,M=A.y-E.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(E=v[b],S=-S,A=v[w],M=-M),f.y<E.y||f.y>A.y)continue;if(f.y===E.y){if(f.x===E.x)return!0}else{let I=M*(f.x-E.x)-S*(f.y-E.y);if(I===0)return!0;if(I<0)continue;_=!_}}else{if(f.y!==E.y)continue;if(A.x<=f.x&&f.x<=E.x||E.x<=f.x&&f.x<=A.x)return!0}}return _}let i=Ln.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,l,c=[];if(s.length===1)return a=s[0],l=new nn,l.curves=a.curves,c.push(l),c;let h=!i(s[0].getPoints());h=t?!h:h;let u=[],d=[],p=[],g=0,y;d[g]=void 0,p[g]=[];for(let f=0,v=s.length;f<v;f++)a=s[f],y=a.getPoints(),o=i(y),o=t?!o:o,o?(!h&&d[g]&&g++,d[g]={s:new nn,p:y},d[g].s.curves=a.curves,h&&g++,p[g]=[]):p[g].push({h:a,p:y[0]});if(!d[0])return e(s);if(d.length>1){let f=!1,v=0;for(let x=0,_=d.length;x<_;x++)u[x]=[];for(let x=0,_=d.length;x<_;x++){let w=p[x];for(let b=0;b<w.length;b++){let E=w[b],A=!0;for(let S=0;S<d.length;S++)n(E.p,d[S].p)&&(x!==S&&v++,A?(A=!1,u[S].push(E)):f=!0);A&&u[x].push(E)}}v>0&&f===!1&&(p=u)}let m;for(let f=0,v=d.length;f<v;f++){l=d[f].s,c.push(l),m=p[f];for(let x=0,_=m.length;x<_;x++)l.holes.push(m[x].h)}return c}};function Nh(r,t,e,n){let i=dg(n);switch(e){case bh:return r*t;case il:return r*t/i.components*i.byteLength;case sl:return r*t/i.components*i.byteLength;case Sh:return r*t*2/i.components*i.byteLength;case rl:return r*t*2/i.components*i.byteLength;case wh:return r*t*3/i.components*i.byteLength;case En:return r*t*4/i.components*i.byteLength;case ol:return r*t*4/i.components*i.byteLength;case wo:case So:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(r,16)*Math.max(t,8)/4;case al:case cl:return Math.max(r,8)*Math.max(t,8)/2;case ul:case dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(r){switch(r){case Jn:case xh:return{byteLength:1,components:1};case gr:case vh:case as:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case os:case tl:case Qn:return{byteLength:4,components:1};case _h:case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Df(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function pg(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Og=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,a0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,p0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,My=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,by=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ry=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ny=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,By=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:yg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:_g,aomap_fragment:Mg,aomap_pars_fragment:bg,batching_pars_vertex:wg,batching_vertex:Sg,begin_vertex:Eg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Ng,color_fragment:Fg,color_pars_fragment:Dg,color_pars_vertex:Bg,color_vertex:Ug,common:Og,cube_uv_reflection_fragment:zg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Vg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Wg,colorspace_fragment:qg,colorspace_pars_fragment:Xg,envmap_fragment:Yg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Zg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:a0,envmap_vertex:Kg,fog_vertex:Jg,fog_pars_vertex:Qg,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:w0,map_particle_pars_fragment:S0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:D0,normal_vertex:B0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:W0,project_vertex:q0,dithering_fragment:X0,dithering_pars_fragment:Y0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:K0,shadowmap_vertex:J0,shadowmask_pars_fragment:Q0,skinbase_vertex:ty,skinning_pars_vertex:ey,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:hy,uv_pars_vertex:uy,uv_vertex:dy,worldpos_vertex:fy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:yy,cube_vert:xy,cube_frag:vy,depth_vert:_y,depth_frag:My,distanceRGBA_vert:by,distanceRGBA_frag:wy,equirect_vert:Sy,equirect_frag:Ey,linedashed_vert:Ty,linedashed_frag:Ay,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Iy,meshlambert_frag:Py,meshmatcap_vert:Ly,meshmatcap_frag:Ny,meshnormal_vert:Fy,meshnormal_frag:Dy,meshphong_vert:By,meshphong_frag:Uy,meshphysical_vert:Oy,meshphysical_frag:zy,meshtoon_vert:ky,meshtoon_frag:Hy,points_vert:Vy,points_frag:Gy,shadow_vert:Wy,shadow_frag:qy,sprite_vert:Xy,sprite_frag:Yy},Dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},hi={basic:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:hn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:hn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:hn([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:hn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:hn([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:hn([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:hn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:hn([Dt.lights,Dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Dl={r:0,b:0,g:0},Is=new Ye,$y=new he;function Zy(r,t,e,n,i,s,o){let a=new qt(0),l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,w=g(x);w===null?f(a,l):w&&w.isColor&&(f(w,1),_=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===Rs)?(h===void 0&&(h=new ge(new ln(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Cs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Is.copy(_.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(Is)),h.material.toneMapped=pe.getTransfer(w.colorSpace)!==xe,(u!==w||d!==w.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ge(new cn(2,2),new $e({name:"BackgroundMaterial",uniforms:Cs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(w.colorSpace)!==xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,p=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(Dl,Ch(r)),n.buffers.color.setClear(Dl.r,Dl.g,Dl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:y,addToRenderList:m,dispose:v}}function jy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,I,D,B,H){let k=!1,z=u(B,D,I);s!==z&&(s=z,c(s.object)),k=p(M,B,D,H),k&&g(M,B,D,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(M,I,D,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,I,D){let B=D.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let k=H[I.id];k===void 0&&(k={},H[I.id]=k);let z=k[B];return z===void 0&&(z=d(l()),k[B]=z),z}function d(M){let I=[],D=[],B=[];for(let H=0;H<e;H++)I[H]=0,D[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,I,D,B){let H=s.attributes,k=I.attributes,z=0,J=D.getAttributes();for(let F in J)if(J[F].location>=0){let gt=H[F],Mt=k[F];if(Mt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),gt===void 0||gt.attribute!==Mt||Mt&&gt.data!==Mt.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(M,I,D,B){let H={},k=I.attributes,z=0,J=D.getAttributes();for(let F in J)if(J[F].location>=0){let gt=k[F];gt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let Mt={};Mt.attribute=gt,gt&&gt.data&&(Mt.data=gt.data),H[F]=Mt,z++}s.attributes=H,s.attributesNum=z,s.index=B}function y(){let M=s.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let D=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;D[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),H[M]!==I&&(r.vertexAttribDivisor(M,I),H[M]=I)}function v(){let M=s.newAttributes,I=s.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==M[D]&&(r.disableVertexAttribArray(D),I[D]=0)}function x(M,I,D,B,H,k,z){z===!0?r.vertexAttribIPointer(M,I,D,H,k):r.vertexAttribPointer(M,I,D,B,H,k)}function _(M,I,D,B){y();let H=B.attributes,k=D.getAttributes(),z=I.defaultAttributeValues;for(let J in k){let F=k[J];if(F.location>=0){let rt=H[J];if(rt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let gt=rt.normalized,Mt=rt.itemSize,xt=t.get(rt);if(xt===void 0)continue;let zt=xt.buffer,Y=xt.type,V=xt.bytesPerElement,C=Y===r.INT||Y===r.UNSIGNED_INT||rt.gpuType===tl;if(rt.isInterleavedBufferAttribute){let R=rt.data,nt=R.stride,ft=rt.offset;if(R.isInstancedInterleavedBuffer){for(let K=0;K<F.locationSize;K++)f(F.location+K,R.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let K=0;K<F.locationSize;K++)m(F.location+K);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let K=0;K<F.locationSize;K++)x(F.location+K,Mt/F.locationSize,Y,gt,nt*V,(ft+Mt/F.locationSize*K)*V,C)}else{if(rt.isInstancedBufferAttribute){for(let R=0;R<F.locationSize;R++)f(F.location+R,rt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let R=0;R<F.locationSize;R++)m(F.location+R);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let R=0;R<F.locationSize;R++)x(F.location+R,Mt/F.locationSize,Y,gt,Mt*V,Mt/F.locationSize*R*V,C)}}else if(z!==void 0){let gt=z[J];if(gt!==void 0)switch(gt.length){case 2:r.vertexAttrib2fv(F.location,gt);break;case 3:r.vertexAttrib3fv(F.location,gt);break;case 4:r.vertexAttrib4fv(F.location,gt);break;default:r.vertexAttrib1fv(F.location,gt)}}}}v()}function w(){A();for(let M in n){let I=n[M];for(let D in I){let B=I[D];for(let H in B)h(B[H].object),delete B[H];delete I[D]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let B=I[D];for(let H in B)h(B[H].object),delete B[H];delete I[D]}delete n[M.id]}function E(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let B=D[M.id];for(let H in B)h(B[H].object),delete B[H];delete D[M.id]}}function A(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Ky(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==En&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Jn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qn&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function Qy(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Gn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,x=v*4,_=f.clippingState||null;l.value=_,_=h(g,d,x,p);for(let w=0;w!==x;++w)_[w]=e[w];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,_=p;x!==y;++x,_+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function tx(r){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Ts:a===Ja&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Mr=4,df=[.125,.215,.35,.446,.526,.582],Ns=20,Fh=new vo,ff=new qt,Dh=null,Bh=0,Uh=0,Oh=!1,Ls=(1+Math.sqrt(5))/2,_r=1/Ls,pf=[new W(-Ls,_r,0),new W(Ls,_r,0),new W(-_r,0,Ls),new W(_r,0,Ls),new W(0,Ls,-_r),new W(0,Ls,_r),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ex=new W,wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=ex}=s;Dh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dh,Bh,Uh),this._renderer.xr.enabled=Oh,t.scissorTest=!1,Bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:as,format:En,colorSpace:Si,depthBuffer:!1},i=mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(s)),this._blurMaterial=ix(s,t,e)}return i}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Fh)}_sceneToCubeUV(t,e,n,i,s){let l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ff),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let y=new De({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ge(new ln,y),f=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,f=!0):(y.color.copy(ff),f=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));let w=this._cubeSize;Bl(i,_*w,x>2?w:0,w,w),u.setRenderTarget(i),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ts||t.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Bl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pf[(i-s-1)%pf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ns-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):Ns;m>Ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let f=[],v=0;for(let E=0;E<Ns;++E){let A=E/y,S=Math.exp(-A*A/2);f.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let _=this._sizeLods[i],w=3*_*(i>x-Mr?i-x+Mr:0),b=4*(this._cubeSize-_);Bl(e,w,b,3*_,2*_),l.setRenderTarget(e),l.render(u,Fh)}};function nx(r){let t=[],e=[],n=[],i=r,s=r-Mr+1+df.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Mr?l=df[o-r+Mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,f=1,v=new Float32Array(y*g*p),x=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,A=b>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(S,y*g*b),x.set(d,m*g*b);let M=[b,b,b,b,b,b];_.set(M,f*g*b)}let w=new ve;w.setAttribute("position",new ke(v,y)),w.setAttribute("uv",new ke(x,m)),w.setAttribute("faceIndex",new ke(_,f)),t.push(w),i>Mr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mf(r,t,e){let n=new ii(r,t,e);return n.texture.mapping=Rs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ix(r,t,e){let n=new Float32Array(Ns),i=new W(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function gf(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function yf(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function $h(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===Ja,h=l===Ts||l===As;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wr(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new wr(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ox(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let v=p.array;y=p.version;for(let x=0,_=v.length;x<_;x+=3){let w=v[x+0],b=v[x+1],E=v[x+2];d.push(w,b,b,E,E,w)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let w=x+0,b=x+1,E=x+2;d.push(w,b,b,E,E,w)}}else return;let m=new(Rh(d)?Kr:jr)(d,1);m.version=y;let f=s.get(u);f&&t.remove(f),s.set(u,m)}function h(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ax(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){r.drawElements(n,p,s,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*y[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cx(r,t,e){let n=new WeakMap,i=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*u),E=new Zr(b,_,w,u);E.type=Qn,E.needsUpdate=!0;let A=x*4;for(let M=0;M<u;M++){let I=m[M],D=f[M],B=v[M],H=_*w*4*M;for(let k=0;k<I.count;k++){let z=k*A;p===!0&&(i.fromBufferAttribute(I,k),b[H+z+0]=i.x,b[H+z+1]=i.y,b[H+z+2]=i.z,b[H+z+3]=0),g===!0&&(i.fromBufferAttribute(D,k),b[H+z+4]=i.x,b[H+z+5]=i.y,b[H+z+6]=i.z,b[H+z+7]=0),y===!0&&(i.fromBufferAttribute(B,k),b[H+z+8]=i.x,b[H+z+9]=i.y,b[H+z+10]=i.z,b[H+z+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new pt(_,w)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function hx(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Bf=new an,xf=new eo(1,1),Uf=new Zr,Of=new va,zf=new Qr,vf=[],_f=[],Mf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Er(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=vf[i];if(s===void 0&&(s=new Float32Array(i),vf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function je(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ol(r,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ux(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2fv(this.addr,t),je(e,t)}}function fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;r.uniform3fv(this.addr,t),je(e,t)}}function px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4fv(this.addr,t),je(e,t)}}function mx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;wf.set(n),r.uniformMatrix2fv(this.addr,!1,wf),je(e,n)}}function gx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;bf.set(n),r.uniformMatrix3fv(this.addr,!1,bf),je(e,n)}}function yx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;Mf.set(n),r.uniformMatrix4fv(this.addr,!1,Mf),je(e,n)}}function xx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function vx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2iv(this.addr,t),je(e,t)}}function _x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;r.uniform3iv(this.addr,t),je(e,t)}}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4iv(this.addr,t),je(e,t)}}function bx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function wx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2uiv(this.addr,t),je(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;r.uniform3uiv(this.addr,t),je(e,t)}}function Ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4uiv(this.addr,t),je(e,t)}}function Tx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(xf.compareFunction=Th,s=xf):s=Bf,e.setTexture2D(t||s,i)}function Ax(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Of,i)}function Rx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||zf,i)}function Cx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Uf,i)}function Ix(r){switch(r){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return yx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return wx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(r,t){r.uniform1fv(this.addr,t)}function Lx(r,t){let e=Er(t,this.size,2);r.uniform2fv(this.addr,e)}function Nx(r,t){let e=Er(t,this.size,3);r.uniform3fv(this.addr,e)}function Fx(r,t){let e=Er(t,this.size,4);r.uniform4fv(this.addr,e)}function Dx(r,t){let e=Er(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Bx(r,t){let e=Er(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ux(r,t){let e=Er(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ox(r,t){r.uniform1iv(this.addr,t)}function zx(r,t){r.uniform2iv(this.addr,t)}function kx(r,t){r.uniform3iv(this.addr,t)}function Hx(r,t){r.uniform4iv(this.addr,t)}function Vx(r,t){r.uniform1uiv(this.addr,t)}function Gx(r,t){r.uniform2uiv(this.addr,t)}function Wx(r,t){r.uniform3uiv(this.addr,t)}function qx(r,t){r.uniform4uiv(this.addr,t)}function Xx(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Bf,s[o])}function Yx(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Of,s[o])}function $x(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||zf,s[o])}function Zx(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Uf,s[o])}function jx(r){switch(r){case 5126:return Px;case 35664:return Lx;case 35665:return Nx;case 35666:return Fx;case 35674:return Dx;case 35675:return Bx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function Sf(r,t){r.seq.push(t),r.map[t.id]=t}function Kx(r,t,e){let n=r.name,i=n.length;for(zh.lastIndex=0;;){let s=zh.exec(n),o=zh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sf(e,c===void 0?new kh(a,r,t):new Hh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Vh(a),Sf(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Kx(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ef(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Jx=37297,Qx=0;function tv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tf=new Jt;function ev(r){pe._getMatrix(Tf,pe.workingColorSpace,r);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case Yr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Af(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+tv(r.getShaderSource(t),a)}else return s}function nv(r,t){let e=ev(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(r,t){let e;switch(t){case zd:e="Linear";break;case kd:e="Reinhard";break;case Hd:e="Cineon";break;case Vd:e="ACESFilmic";break;case Wd:e="AgX";break;case ja:e="Neutral";break;case Gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new W;function sv(){pe.getLuminanceCoefficients(Ul);let r=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function ov(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ao(r){return r!==""}function Rf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(r){return r.replace(lv,hv)}var cv=new Map;function hv(r,t){let e=oe[t];if(e===void 0){let n=cv.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gh(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(r){return r.replace(uv,dv)}function dv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Pf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Va?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case Rs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function gv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ud:t="ENVMAP_BLENDING_MIX";break;case Od:t="ENVMAP_BLENDING_ADD";break}return t}function yv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fv(e),c=pv(e),h=mv(e),u=gv(e),d=yv(e),p=rv(e),g=ov(s),y=i.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),f.length>0&&(f+=`
`)):(m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),f=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ni?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Gh(o),o=Rf(o,e),o=Cf(o,e),a=Gh(a),a=Rf(a,e),a=Cf(a,e),o=If(o),a=If(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=v+m+o,_=v+f+a,w=Ef(i,i.VERTEX_SHADER,x),b=Ef(i,i.FRAGMENT_SHADER,_);i.attachShader(y,w),i.attachShader(y,b),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function E(I){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(y)||"",B=i.getShaderInfoLog(w)||"",H=i.getShaderInfoLog(b)||"",k=D.trim(),z=B.trim(),J=H.trim(),F=!0,rt=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,w,b);else{let gt=Af(i,w,"vertex"),Mt=Af(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+gt+`
`+Mt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||J==="")&&(rt=!1);rt&&(I.diagnostics={runnable:F,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:J,prefix:f}})}i.deleteShader(w),i.deleteShader(b),A=new br(i,y),S=av(i,y)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(y,Jx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=b,this}var vv=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qh(t),e.set(t,n)),n}},qh=class{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}};function _v(r,t,e,n,i,s,o){let a=new ar,l=new Wh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,D,B){let H=D.fog,k=B.geometry,z=S.isMeshStandardMaterial?D.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),F=J&&J.mapping===Rs?J.image.height:null,rt=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let gt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Mt=gt!==void 0?gt.length:0,xt=0;k.morphAttributes.position!==void 0&&(xt=1),k.morphAttributes.normal!==void 0&&(xt=2),k.morphAttributes.color!==void 0&&(xt=3);let zt,Y,V,C;if(rt){let lt=hi[rt];zt=lt.vertexShader,Y=lt.fragmentShader}else zt=S.vertexShader,Y=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),C=l.getFragmentShaderID(S);let R=r.getRenderTarget(),nt=r.state.buffers.depth.getReversed(),ft=B.isInstancedMesh===!0,K=B.isBatchedMesh===!0,_t=!!S.map,At=!!S.matcap,O=!!J,X=!!S.aoMap,Z=!!S.lightMap,it=!!S.bumpMap,et=!!S.normalMap,G=!!S.displacementMap,N=!!S.emissiveMap,ht=!!S.metalnessMap,wt=!!S.roughnessMap,kt=S.anisotropy>0,U=S.clearcoat>0,T=S.dispersion>0,tt=S.iridescence>0,at=S.sheen>0,bt=S.transmission>0,ut=kt&&!!S.anisotropyMap,Ot=U&&!!S.clearcoatMap,Tt=U&&!!S.clearcoatNormalMap,Bt=U&&!!S.clearcoatRoughnessMap,Ct=tt&&!!S.iridescenceMap,St=tt&&!!S.iridescenceThicknessMap,Lt=at&&!!S.sheenColorMap,Xt=at&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Pt=!!S.specularColorMap,Zt=!!S.specularIntensityMap,$=bt&&!!S.transmissionMap,Rt=bt&&!!S.thicknessMap,It=!!S.gradientMap,Nt=!!S.alphaMap,q=S.alphaTest>0,j=!!S.alphaHash,vt=!!S.extensions,yt=Ni;S.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=r.toneMapping);let Ut={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:zt,fragmentShader:Y,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:C,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:K,batchingColor:K&&B._colorsTexture!==null,instancing:ft,instancingColor:ft&&B.instanceColor!==null,instancingMorph:ft&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:R===null?r.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Si,alphaToCoverage:!!S.alphaToCoverage,map:_t,matcap:At,envMap:O,envMapMode:O&&J.mapping,envMapCubeUVHeight:F,aoMap:X,lightMap:Z,bumpMap:it,normalMap:et,displacementMap:d&&G,emissiveMap:N,normalMapObjectSpace:et&&S.normalMapType===$d,normalMapTangentSpace:et&&S.normalMapType===Eh,metalnessMap:ht,roughnessMap:wt,anisotropy:kt,anisotropyMap:ut,clearcoat:U,clearcoatMap:Ot,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Bt,dispersion:T,iridescence:tt,iridescenceMap:Ct,iridescenceThicknessMap:St,sheen:at,sheenColorMap:Lt,sheenRoughnessMap:Xt,specularMap:Gt,specularColorMap:Pt,specularIntensityMap:Zt,transmission:bt,transmissionMap:$,thicknessMap:Rt,gradientMap:It,opaque:S.transparent===!1&&S.blending===xs&&S.alphaToCoverage===!1,alphaMap:Nt,alphaTest:q,alphaHash:j,combine:S.combine,mapUv:_t&&y(S.map.channel),aoMapUv:X&&y(S.aoMap.channel),lightMapUv:Z&&y(S.lightMap.channel),bumpMapUv:it&&y(S.bumpMap.channel),normalMapUv:et&&y(S.normalMap.channel),displacementMapUv:G&&y(S.displacementMap.channel),emissiveMapUv:N&&y(S.emissiveMap.channel),metalnessMapUv:ht&&y(S.metalnessMap.channel),roughnessMapUv:wt&&y(S.roughnessMap.channel),anisotropyMapUv:ut&&y(S.anisotropyMap.channel),clearcoatMapUv:Ot&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:St&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&y(S.sheenRoughnessMap.channel),specularMapUv:Gt&&y(S.specularMap.channel),specularColorMapUv:Pt&&y(S.specularColorMap.channel),specularIntensityMapUv:Zt&&y(S.specularIntensityMap.channel),transmissionMapUv:$&&y(S.transmissionMap.channel),thicknessMapUv:Rt&&y(S.thicknessMap.channel),alphaMapUv:Nt&&y(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(et||kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(_t||Nt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:N&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(M,S),x(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],I;if(M){let D=hi[M];I=of.clone(D.uniforms)}else I=S.uniforms;return I}function w(S,M){let I;for(let D=0,B=h.length;D<B;D++){let H=h[D];if(H.cacheKey===M){I=H,++I.usedTimes;break}}return I===void 0&&(I=new xv(r,M,S,s),h.push(I)),I}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function Mv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function bv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Lf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,y,m){let f=r[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},r[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=y,f.group=m),t++,f}function a(u,d,p,g,y,m){let f=o(u,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,y,m){let f=o(u,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||bv),n.length>1&&n.sort(d||Lf),i.length>1&&i.sort(d||Lf)}function h(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function wv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Nf,r.set(n,[o])):i>=s.length?(o=new Nf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Sv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new qt};break;case"SpotLight":e={position:new W,direction:new W,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=e,e}}}function Ev(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Tv=0;function Av(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Rv(r){let t=new Sv,e=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let i=new W,s=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,v=0,x=0,_=0,w=0,b=0,E=0;c.sort(Av);for(let S=0,M=c.length;S<M;S++){let I=c[S],D=I.color,B=I.intensity,H=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],B);E++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(D).multiplyScalar(B),z.distance=H,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[y]=z;let J=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,J.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[y]=J.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=k,_++}y++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(D).multiplyScalar(B),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let J=I.shadow,F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,F.shadowCameraNear=J.camera.near,F.shadowCameraFar=J.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(B),z.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==v||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=v,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=E,n.version=Tv++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let x=c[f];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Ff(r){let t=new Rv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Cv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Ff(r),t.set(i,[a])):s>=o.length?(a=new Ff(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lv(r,t,e){let n=new hr,i=new pt,s=new pt,o=new Fe,a=new Ca({depthPacking:Yd}),l=new Ia,c={},h=e.maxTextureSize,u={[wi]:sn,[sn]:wi,[Oe]:Oe},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let f=this.type;this.render=function(b,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==ci&&this.type===ci,H=f===ci&&this.type!==ci;for(let k=0,z=b.length;k<z;k++){let J=b[k],F=J.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let rt=F.getFrameExtents();if(i.multiply(rt),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/rt.x),i.x=s.x*rt.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/rt.y),i.y=s.y*rt.y,F.mapSize.y=s.y)),F.map===null||B===!0||H===!0){let Mt=this.type!==ci?{minFilter:wn,magFilter:wn}:{};F.map!==null&&F.map.dispose(),F.map=new ii(i.x,i.y,Mt),F.map.texture.name=J.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();let gt=F.getViewportCount();for(let Mt=0;Mt<gt;Mt++){let xt=F.getViewport(Mt);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),D.viewport(o),F.updateMatrices(J,Mt),n=F.getFrustum(),_(E,A,F.camera,J,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&v(F,A),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,I)};function v(b,E){let A=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ii(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,A,d,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,A,p,y,null)}function x(b,E,A,S){let M=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,B=E.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let k=H[B];k===void 0&&(k=M.clone(),H[B]=k,E.addEventListener("dispose",w)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,S===ci?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=r.properties.get(M);D.light=A}return M}function _(b,E,A,S,M){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let B=t.update(b),H=b.material;if(Array.isArray(H)){let k=B.groups;for(let z=0,J=k.length;z<J;z++){let F=k[z],rt=H[F.materialIndex];if(rt&&rt.visible){let gt=x(b,rt,S,M);b.onBeforeShadow(r,b,E,A,B,gt,F),r.renderBufferDirect(A,null,B,gt,b,F),b.onAfterShadow(r,b,E,A,B,gt,F)}}}else if(H.visible){let k=x(b,H,S,M);b.onBeforeShadow(r,b,E,A,B,k,null),r.renderBufferDirect(A,null,B,k,b,null),b.onAfterShadow(r,b,E,A,B,k,null)}}let D=b.children;for(let B=0,H=D.length;B<H;B++)_(D[B],E,A,S,M)}function w(b){b.target.removeEventListener("dispose",w);for(let A in c){let S=c[A],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Nv={[Ga]:Wa,[qa]:$a,[Xa]:Za,[vs]:Ya,[Wa]:Ga,[$a]:qa,[Za]:Xa,[Ya]:vs};function Fv(r,t){function e(){let $=!1,Rt=new Fe,It=null,Nt=new Fe(0,0,0,0);return{setMask:function(q){It!==q&&!$&&(r.colorMask(q,q,q,q),It=q)},setLocked:function(q){$=q},setClear:function(q,j,vt,yt,Ut){Ut===!0&&(q*=yt,j*=yt,vt*=yt),Rt.set(q,j,vt,yt),Nt.equals(Rt)===!1&&(r.clearColor(q,j,vt,yt),Nt.copy(Rt))},reset:function(){$=!1,It=null,Nt.set(-1,0,0,0)}}}function n(){let $=!1,Rt=!1,It=null,Nt=null,q=null;return{setReversed:function(j){if(Rt!==j){let vt=t.get("EXT_clip_control");j?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),Rt=j;let yt=q;q=null,this.setClear(yt)}},getReversed:function(){return Rt},setTest:function(j){j?R(r.DEPTH_TEST):nt(r.DEPTH_TEST)},setMask:function(j){It!==j&&!$&&(r.depthMask(j),It=j)},setFunc:function(j){if(Rt&&(j=Nv[j]),Nt!==j){switch(j){case Ga:r.depthFunc(r.NEVER);break;case Wa:r.depthFunc(r.ALWAYS);break;case qa:r.depthFunc(r.LESS);break;case vs:r.depthFunc(r.LEQUAL);break;case Xa:r.depthFunc(r.EQUAL);break;case Ya:r.depthFunc(r.GEQUAL);break;case $a:r.depthFunc(r.GREATER);break;case Za:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Nt=j}},setLocked:function(j){$=j},setClear:function(j){q!==j&&(Rt&&(j=1-j),r.clearDepth(j),q=j)},reset:function(){$=!1,It=null,Nt=null,q=null,Rt=!1}}}function i(){let $=!1,Rt=null,It=null,Nt=null,q=null,j=null,vt=null,yt=null,Ut=null;return{setTest:function(lt){$||(lt?R(r.STENCIL_TEST):nt(r.STENCIL_TEST))},setMask:function(lt){Rt!==lt&&!$&&(r.stencilMask(lt),Rt=lt)},setFunc:function(lt,mt,ot){(It!==lt||Nt!==mt||q!==ot)&&(r.stencilFunc(lt,mt,ot),It=lt,Nt=mt,q=ot)},setOp:function(lt,mt,ot){(j!==lt||vt!==mt||yt!==ot)&&(r.stencilOp(lt,mt,ot),j=lt,vt=mt,yt=ot)},setLocked:function(lt){$=lt},setClear:function(lt){Ut!==lt&&(r.clearStencil(lt),Ut=lt)},reset:function(){$=!1,Rt=null,It=null,Nt=null,q=null,j=null,vt=null,yt=null,Ut=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,v=null,x=null,_=null,w=null,b=null,E=new qt(0,0,0),A=0,S=!1,M=null,I=null,D=null,B=null,H=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=J>=1):F.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=J>=2);let rt=null,gt={},Mt=r.getParameter(r.SCISSOR_BOX),xt=r.getParameter(r.VIEWPORT),zt=new Fe().fromArray(Mt),Y=new Fe().fromArray(xt);function V($,Rt,It,Nt){let q=new Uint8Array(4),j=r.createTexture();r.bindTexture($,j),r.texParameteri($,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri($,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let vt=0;vt<It;vt++)$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,Nt,0,r.RGBA,r.UNSIGNED_BYTE,q):r.texImage2D(Rt+vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,q);return j}let C={};C[r.TEXTURE_2D]=V(r.TEXTURE_2D,r.TEXTURE_2D,1),C[r.TEXTURE_CUBE_MAP]=V(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[r.TEXTURE_2D_ARRAY]=V(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),C[r.TEXTURE_3D]=V(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(r.DEPTH_TEST),o.setFunc(vs),it(!1),et(uh),R(r.CULL_FACE),X(Pi);function R($){h[$]!==!0&&(r.enable($),h[$]=!0)}function nt($){h[$]!==!1&&(r.disable($),h[$]=!1)}function ft($,Rt){return u[$]!==Rt?(r.bindFramebuffer($,Rt),u[$]=Rt,$===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Rt),$===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function K($,Rt){let It=p,Nt=!1;if($){It=d.get(Rt),It===void 0&&(It=[],d.set(Rt,It));let q=$.textures;if(It.length!==q.length||It[0]!==r.COLOR_ATTACHMENT0){for(let j=0,vt=q.length;j<vt;j++)It[j]=r.COLOR_ATTACHMENT0+j;It.length=q.length,Nt=!0}}else It[0]!==r.BACK&&(It[0]=r.BACK,Nt=!0);Nt&&r.drawBuffers(It)}function _t($){return g!==$?(r.useProgram($),g=$,!0):!1}let At={[es]:r.FUNC_ADD,[_d]:r.FUNC_SUBTRACT,[Md]:r.FUNC_REVERSE_SUBTRACT};At[bd]=r.MIN,At[wd]=r.MAX;let O={[Sd]:r.ZERO,[Ed]:r.ONE,[Td]:r.SRC_COLOR,[da]:r.SRC_ALPHA,[Ld]:r.SRC_ALPHA_SATURATE,[Id]:r.DST_COLOR,[Rd]:r.DST_ALPHA,[Ad]:r.ONE_MINUS_SRC_COLOR,[fa]:r.ONE_MINUS_SRC_ALPHA,[Pd]:r.ONE_MINUS_DST_COLOR,[Cd]:r.ONE_MINUS_DST_ALPHA,[Nd]:r.CONSTANT_COLOR,[Fd]:r.ONE_MINUS_CONSTANT_COLOR,[Dd]:r.CONSTANT_ALPHA,[Bd]:r.ONE_MINUS_CONSTANT_ALPHA};function X($,Rt,It,Nt,q,j,vt,yt,Ut,lt){if($===Pi){y===!0&&(nt(r.BLEND),y=!1);return}if(y===!1&&(R(r.BLEND),y=!0),$!==vd){if($!==m||lt!==S){if((f!==es||_!==es)&&(r.blendEquation(r.FUNC_ADD),f=es,_=es),lt)switch($){case xs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Li:r.blendFunc(r.ONE,r.ONE);break;case ph:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case mh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Li:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,x=null,w=null,b=null,E.set(0,0,0),A=0,m=$,S=lt}return}q=q||Rt,j=j||It,vt=vt||Nt,(Rt!==f||q!==_)&&(r.blendEquationSeparate(At[Rt],At[q]),f=Rt,_=q),(It!==v||Nt!==x||j!==w||vt!==b)&&(r.blendFuncSeparate(O[It],O[Nt],O[j],O[vt]),v=It,x=Nt,w=j,b=vt),(yt.equals(E)===!1||Ut!==A)&&(r.blendColor(yt.r,yt.g,yt.b,Ut),E.copy(yt),A=Ut),m=$,S=!1}function Z($,Rt){$.side===Oe?nt(r.CULL_FACE):R(r.CULL_FACE);let It=$.side===sn;Rt&&(It=!It),it(It),$.blending===xs&&$.transparent===!1?X(Pi):X($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let Nt=$.stencilWrite;a.setTest(Nt),Nt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),N($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?R(r.SAMPLE_ALPHA_TO_COVERAGE):nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function it($){M!==$&&($?r.frontFace(r.CW):r.frontFace(r.CCW),M=$)}function et($){$!==yd?(R(r.CULL_FACE),$!==I&&($===uh?r.cullFace(r.BACK):$===xd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):nt(r.CULL_FACE),I=$}function G($){$!==D&&(z&&r.lineWidth($),D=$)}function N($,Rt,It){$?(R(r.POLYGON_OFFSET_FILL),(B!==Rt||H!==It)&&(r.polygonOffset(Rt,It),B=Rt,H=It)):nt(r.POLYGON_OFFSET_FILL)}function ht($){$?R(r.SCISSOR_TEST):nt(r.SCISSOR_TEST)}function wt($){$===void 0&&($=r.TEXTURE0+k-1),rt!==$&&(r.activeTexture($),rt=$)}function kt($,Rt,It){It===void 0&&(rt===null?It=r.TEXTURE0+k-1:It=rt);let Nt=gt[It];Nt===void 0&&(Nt={type:void 0,texture:void 0},gt[It]=Nt),(Nt.type!==$||Nt.texture!==Rt)&&(rt!==It&&(r.activeTexture(It),rt=It),r.bindTexture($,Rt||C[$]),Nt.type=$,Nt.texture=Rt)}function U(){let $=gt[rt];$!==void 0&&$.type!==void 0&&(r.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{r.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function at(){try{r.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{r.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{r.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{r.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{r.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{r.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{r.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{r.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt($){zt.equals($)===!1&&(r.scissor($.x,$.y,$.z,$.w),zt.copy($))}function Xt($){Y.equals($)===!1&&(r.viewport($.x,$.y,$.z,$.w),Y.copy($))}function Gt($,Rt){let It=c.get(Rt);It===void 0&&(It=new WeakMap,c.set(Rt,It));let Nt=It.get($);Nt===void 0&&(Nt=r.getUniformBlockIndex(Rt,$.name),It.set($,Nt))}function Pt($,Rt){let Nt=c.get(Rt).get($);l.get(Rt)!==Nt&&(r.uniformBlockBinding(Rt,Nt,$.__bindingPointIndex),l.set(Rt,Nt))}function Zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,gt={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,v=null,x=null,_=null,w=null,b=null,E=new qt(0,0,0),A=0,S=!1,M=null,I=null,D=null,B=null,H=null,zt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:R,disable:nt,bindFramebuffer:ft,drawBuffers:K,useProgram:_t,setBlending:X,setMaterial:Z,setFlipSided:it,setCullFace:et,setLineWidth:G,setPolygonOffset:N,setScissorTest:ht,activeTexture:wt,bindTexture:kt,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:Ct,texImage3D:St,updateUBOMapping:Gt,uniformBlockBinding:Pt,texStorage2D:Tt,texStorage3D:Bt,texSubImage2D:at,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ot,scissor:Lt,viewport:Xt,reset:Zt}}function Dv(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return p?new OffscreenCanvas(U,T):ir("canvas")}function y(U,T,tt){let at=1,bt=kt(U);if((bt.width>tt||bt.height>tt)&&(at=tt/Math.max(bt.width,bt.height)),at<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ut=Math.floor(at*bt.width),Ot=Math.floor(at*bt.height);u===void 0&&(u=g(ut,Ot));let Tt=T?g(ut,Ot):u;return Tt.width=ut,Tt.height=Ot,Tt.getContext("2d").drawImage(U,0,0,ut,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+ut+"x"+Ot+")."),Tt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),U;return U}function m(U){return U.generateMipmaps}function f(U){r.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(U,T,tt,at,bt=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ut=T;if(T===r.RED&&(tt===r.FLOAT&&(ut=r.R32F),tt===r.HALF_FLOAT&&(ut=r.R16F),tt===r.UNSIGNED_BYTE&&(ut=r.R8)),T===r.RED_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ut=r.R8UI),tt===r.UNSIGNED_SHORT&&(ut=r.R16UI),tt===r.UNSIGNED_INT&&(ut=r.R32UI),tt===r.BYTE&&(ut=r.R8I),tt===r.SHORT&&(ut=r.R16I),tt===r.INT&&(ut=r.R32I)),T===r.RG&&(tt===r.FLOAT&&(ut=r.RG32F),tt===r.HALF_FLOAT&&(ut=r.RG16F),tt===r.UNSIGNED_BYTE&&(ut=r.RG8)),T===r.RG_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ut=r.RG8UI),tt===r.UNSIGNED_SHORT&&(ut=r.RG16UI),tt===r.UNSIGNED_INT&&(ut=r.RG32UI),tt===r.BYTE&&(ut=r.RG8I),tt===r.SHORT&&(ut=r.RG16I),tt===r.INT&&(ut=r.RG32I)),T===r.RGB_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ut=r.RGB8UI),tt===r.UNSIGNED_SHORT&&(ut=r.RGB16UI),tt===r.UNSIGNED_INT&&(ut=r.RGB32UI),tt===r.BYTE&&(ut=r.RGB8I),tt===r.SHORT&&(ut=r.RGB16I),tt===r.INT&&(ut=r.RGB32I)),T===r.RGBA_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ut=r.RGBA8UI),tt===r.UNSIGNED_SHORT&&(ut=r.RGBA16UI),tt===r.UNSIGNED_INT&&(ut=r.RGBA32UI),tt===r.BYTE&&(ut=r.RGBA8I),tt===r.SHORT&&(ut=r.RGBA16I),tt===r.INT&&(ut=r.RGBA32I)),T===r.RGB&&(tt===r.UNSIGNED_INT_5_9_9_9_REV&&(ut=r.RGB9_E5),tt===r.UNSIGNED_INT_10F_11F_11F_REV&&(ut=r.R11F_G11F_B10F)),T===r.RGBA){let Ot=bt?Yr:pe.getTransfer(at);tt===r.FLOAT&&(ut=r.RGBA32F),tt===r.HALF_FLOAT&&(ut=r.RGBA16F),tt===r.UNSIGNED_BYTE&&(ut=Ot===xe?r.SRGB8_ALPHA8:r.RGBA8),tt===r.UNSIGNED_SHORT_4_4_4_4&&(ut=r.RGBA4),tt===r.UNSIGNED_SHORT_5_5_5_1&&(ut=r.RGB5_A1)}return(ut===r.R16F||ut===r.R32F||ut===r.RG16F||ut===r.RG32F||ut===r.RGBA16F||ut===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(U,T){let tt;return U?T===null||T===os||T===yr?tt=r.DEPTH24_STENCIL8:T===Qn?tt=r.DEPTH32F_STENCIL8:T===gr&&(tt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===yr?tt=r.DEPTH_COMPONENT24:T===Qn?tt=r.DEPTH_COMPONENT32F:T===gr&&(tt=r.DEPTH_COMPONENT16),tt}function w(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==wn&&U.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function b(U){let T=U.target;T.removeEventListener("dispose",b),A(T),T.isVideoTexture&&h.delete(T)}function E(U){let T=U.target;T.removeEventListener("dispose",E),M(T)}function A(U){let T=n.get(U);if(T.__webglInit===void 0)return;let tt=U.source,at=d.get(tt);if(at){let bt=at[T.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&S(U),Object.keys(at).length===0&&d.delete(tt)}n.remove(U)}function S(U){let T=n.get(U);r.deleteTexture(T.__webglTexture);let tt=U.source,at=d.get(tt);delete at[T.__cacheKey],o.memory.textures--}function M(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let bt=0;bt<T.__webglFramebuffer[at].length;bt++)r.deleteFramebuffer(T.__webglFramebuffer[at][bt]);else r.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)r.deleteFramebuffer(T.__webglFramebuffer[at]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let tt=U.textures;for(let at=0,bt=tt.length;at<bt;at++){let ut=n.get(tt[at]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[at])}n.remove(U)}let I=0;function D(){I=0}function B(){let U=I;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),I+=1,U}function H(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function k(U,T){let tt=n.get(U);if(U.isVideoTexture&&ht(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&tt.__version!==U.version){let at=U.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(tt,U,T);return}}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,tt.__webglTexture,r.TEXTURE0+T)}function z(U,T){let tt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){C(tt,U,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,tt.__webglTexture,r.TEXTURE0+T)}function J(U,T){let tt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){C(tt,U,T);return}e.bindTexture(r.TEXTURE_3D,tt.__webglTexture,r.TEXTURE0+T)}function F(U,T){let tt=n.get(U);if(U.version>0&&tt.__version!==U.version){R(tt,U,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture,r.TEXTURE0+T)}let rt={[er]:r.REPEAT,[ts]:r.CLAMP_TO_EDGE,[pa]:r.MIRRORED_REPEAT},gt={[wn]:r.NEAREST,[qd]:r.NEAREST_MIPMAP_NEAREST,[bo]:r.NEAREST_MIPMAP_LINEAR,[Sn]:r.LINEAR,[Qa]:r.LINEAR_MIPMAP_NEAREST,[rs]:r.LINEAR_MIPMAP_LINEAR},Mt={[Zd]:r.NEVER,[ef]:r.ALWAYS,[jd]:r.LESS,[Th]:r.LEQUAL,[Kd]:r.EQUAL,[tf]:r.GEQUAL,[Jd]:r.GREATER,[Qd]:r.NOTEQUAL};function xt(U,T){if(T.type===Qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Sn||T.magFilter===Qa||T.magFilter===bo||T.magFilter===rs||T.minFilter===Sn||T.minFilter===Qa||T.minFilter===bo||T.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,rt[T.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,rt[T.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,rt[T.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,gt[T.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==bo&&T.minFilter!==rs||T.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function zt(U,T){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",b));let at=T.source,bt=d.get(at);bt===void 0&&(bt={},d.set(at,bt));let ut=H(T);if(ut!==U.__cacheKey){bt[ut]===void 0&&(bt[ut]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),bt[ut].usedTimes++;let Ot=bt[U.__cacheKey];Ot!==void 0&&(bt[U.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(T)),U.__cacheKey=ut,U.__webglTexture=bt[ut].texture}return tt}function Y(U,T,tt){return Math.floor(Math.floor(U/tt)/T)}function V(U,T,tt,at){let ut=U.updateRanges;if(ut.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,tt,at,T.data);else{ut.sort((St,Lt)=>St.start-Lt.start);let Ot=0;for(let St=1;St<ut.length;St++){let Lt=ut[Ot],Xt=ut[St],Gt=Lt.start+Lt.count,Pt=Y(Xt.start,T.width,4),Zt=Y(Lt.start,T.width,4);Xt.start<=Gt+1&&Pt===Zt&&Y(Xt.start+Xt.count-1,T.width,4)===Pt?Lt.count=Math.max(Lt.count,Xt.start+Xt.count-Lt.start):(++Ot,ut[Ot]=Xt)}ut.length=Ot+1;let Tt=r.getParameter(r.UNPACK_ROW_LENGTH),Bt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ct=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let St=0,Lt=ut.length;St<Lt;St++){let Xt=ut[St],Gt=Math.floor(Xt.start/4),Pt=Math.ceil(Xt.count/4),Zt=Gt%T.width,$=Math.floor(Gt/T.width),Rt=Pt,It=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,$),e.texSubImage2D(r.TEXTURE_2D,0,Zt,$,Rt,It,tt,at,T.data)}U.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Tt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ct)}}function C(U,T,tt){let at=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=r.TEXTURE_3D);let bt=zt(U,T),ut=T.source;e.bindTexture(at,U.__webglTexture,r.TEXTURE0+tt);let Ot=n.get(ut);if(ut.version!==Ot.__version||bt===!0){e.activeTexture(r.TEXTURE0+tt);let Tt=pe.getPrimaries(pe.workingColorSpace),Bt=T.colorSpace===Fi?null:pe.getPrimaries(T.colorSpace),Ct=T.colorSpace===Fi||Tt===Bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let St=y(T.image,!1,i.maxTextureSize);St=wt(T,St);let Lt=s.convert(T.format,T.colorSpace),Xt=s.convert(T.type),Gt=x(T.internalFormat,Lt,Xt,T.colorSpace,T.isVideoTexture);xt(at,T);let Pt,Zt=T.mipmaps,$=T.isVideoTexture!==!0,Rt=Ot.__version===void 0||bt===!0,It=ut.dataReady,Nt=w(T,St);if(T.isDepthTexture)Gt=_(T.format===xr,T.type),Rt&&($?e.texStorage2D(r.TEXTURE_2D,1,Gt,St.width,St.height):e.texImage2D(r.TEXTURE_2D,0,Gt,St.width,St.height,0,Lt,Xt,null));else if(T.isDataTexture)if(Zt.length>0){$&&Rt&&e.texStorage2D(r.TEXTURE_2D,Nt,Gt,Zt[0].width,Zt[0].height);for(let q=0,j=Zt.length;q<j;q++)Pt=Zt[q],$?It&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Lt,Xt,Pt.data):e.texImage2D(r.TEXTURE_2D,q,Gt,Pt.width,Pt.height,0,Lt,Xt,Pt.data);T.generateMipmaps=!1}else $?(Rt&&e.texStorage2D(r.TEXTURE_2D,Nt,Gt,St.width,St.height),It&&V(T,St,Lt,Xt)):e.texImage2D(r.TEXTURE_2D,0,Gt,St.width,St.height,0,Lt,Xt,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$&&Rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,Gt,Zt[0].width,Zt[0].height,St.depth);for(let q=0,j=Zt.length;q<j;q++)if(Pt=Zt[q],T.format!==En)if(Lt!==null)if($){if(It)if(T.layerUpdates.size>0){let vt=Nh(Pt.width,Pt.height,T.format,T.type);for(let yt of T.layerUpdates){let Ut=Pt.data.subarray(yt*vt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*vt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,yt,Pt.width,Pt.height,1,Lt,Ut)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,Pt.width,Pt.height,St.depth,Lt,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Gt,Pt.width,Pt.height,St.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?It&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,Pt.width,Pt.height,St.depth,Lt,Xt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Gt,Pt.width,Pt.height,St.depth,0,Lt,Xt,Pt.data)}else{$&&Rt&&e.texStorage2D(r.TEXTURE_2D,Nt,Gt,Zt[0].width,Zt[0].height);for(let q=0,j=Zt.length;q<j;q++)Pt=Zt[q],T.format!==En?Lt!==null?$?It&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Lt,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?It&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Lt,Xt,Pt.data):e.texImage2D(r.TEXTURE_2D,q,Gt,Pt.width,Pt.height,0,Lt,Xt,Pt.data)}else if(T.isDataArrayTexture)if($){if(Rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,Gt,St.width,St.height,St.depth),It)if(T.layerUpdates.size>0){let q=Nh(St.width,St.height,T.format,T.type);for(let j of T.layerUpdates){let vt=St.data.subarray(j*q/St.data.BYTES_PER_ELEMENT,(j+1)*q/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,St.width,St.height,1,Lt,Xt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Lt,Xt,St.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Gt,St.width,St.height,St.depth,0,Lt,Xt,St.data);else if(T.isData3DTexture)$?(Rt&&e.texStorage3D(r.TEXTURE_3D,Nt,Gt,St.width,St.height,St.depth),It&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Lt,Xt,St.data)):e.texImage3D(r.TEXTURE_3D,0,Gt,St.width,St.height,St.depth,0,Lt,Xt,St.data);else if(T.isFramebufferTexture){if(Rt)if($)e.texStorage2D(r.TEXTURE_2D,Nt,Gt,St.width,St.height);else{let q=St.width,j=St.height;for(let vt=0;vt<Nt;vt++)e.texImage2D(r.TEXTURE_2D,vt,Gt,q,j,0,Lt,Xt,null),q>>=1,j>>=1}}else if(Zt.length>0){if($&&Rt){let q=kt(Zt[0]);e.texStorage2D(r.TEXTURE_2D,Nt,Gt,q.width,q.height)}for(let q=0,j=Zt.length;q<j;q++)Pt=Zt[q],$?It&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Lt,Xt,Pt):e.texImage2D(r.TEXTURE_2D,q,Gt,Lt,Xt,Pt);T.generateMipmaps=!1}else if($){if(Rt){let q=kt(St);e.texStorage2D(r.TEXTURE_2D,Nt,Gt,q.width,q.height)}It&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Lt,Xt,St)}else e.texImage2D(r.TEXTURE_2D,0,Gt,Lt,Xt,St);m(T)&&f(at),Ot.__version=ut.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function R(U,T,tt){if(T.image.length!==6)return;let at=zt(U,T),bt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+tt);let ut=n.get(bt);if(bt.version!==ut.__version||at===!0){e.activeTexture(r.TEXTURE0+tt);let Ot=pe.getPrimaries(pe.workingColorSpace),Tt=T.colorSpace===Fi?null:pe.getPrimaries(T.colorSpace),Bt=T.colorSpace===Fi||Ot===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Ct=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let j=0;j<6;j++)!Ct&&!St?Lt[j]=y(T.image[j],!0,i.maxCubemapSize):Lt[j]=St?T.image[j].image:T.image[j],Lt[j]=wt(T,Lt[j]);let Xt=Lt[0],Gt=s.convert(T.format,T.colorSpace),Pt=s.convert(T.type),Zt=x(T.internalFormat,Gt,Pt,T.colorSpace),$=T.isVideoTexture!==!0,Rt=ut.__version===void 0||at===!0,It=bt.dataReady,Nt=w(T,Xt);xt(r.TEXTURE_CUBE_MAP,T);let q;if(Ct){$&&Rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,Zt,Xt.width,Xt.height);for(let j=0;j<6;j++){q=Lt[j].mipmaps;for(let vt=0;vt<q.length;vt++){let yt=q[vt];T.format!==En?Gt!==null?$?It&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?It&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,yt.width,yt.height,Gt,Pt,yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Zt,yt.width,yt.height,0,Gt,Pt,yt.data)}}}else{if(q=T.mipmaps,$&&Rt){q.length>0&&Nt++;let j=kt(Lt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,Zt,j.width,j.height)}for(let j=0;j<6;j++)if(St){$?It&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt[j].width,Lt[j].height,Gt,Pt,Lt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,Lt[j].width,Lt[j].height,0,Gt,Pt,Lt[j].data);for(let vt=0;vt<q.length;vt++){let Ut=q[vt].image[j].image;$?It&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Ut.width,Ut.height,Gt,Pt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Zt,Ut.width,Ut.height,0,Gt,Pt,Ut.data)}}else{$?It&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Gt,Pt,Lt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,Gt,Pt,Lt[j]);for(let vt=0;vt<q.length;vt++){let yt=q[vt];$?It&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Gt,Pt,yt.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Zt,Gt,Pt,yt.image[j])}}}m(T)&&f(r.TEXTURE_CUBE_MAP),ut.__version=bt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function nt(U,T,tt,at,bt,ut){let Ot=s.convert(tt.format,tt.colorSpace),Tt=s.convert(tt.type),Bt=x(tt.internalFormat,Ot,Tt,tt.colorSpace),Ct=n.get(T),St=n.get(tt);if(St.__renderTarget=T,!Ct.__hasExternalTextures){let Lt=Math.max(1,T.width>>ut),Xt=Math.max(1,T.height>>ut);bt===r.TEXTURE_3D||bt===r.TEXTURE_2D_ARRAY?e.texImage3D(bt,ut,Bt,Lt,Xt,T.depth,0,Ot,Tt,null):e.texImage2D(bt,ut,Bt,Lt,Xt,0,Ot,Tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,U),N(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,bt,St.__webglTexture,0,G(T)):(bt===r.TEXTURE_2D||bt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,bt,St.__webglTexture,ut),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(U,T,tt){if(r.bindRenderbuffer(r.RENDERBUFFER,U),T.depthBuffer){let at=T.depthTexture,bt=at&&at.isDepthTexture?at.type:null,ut=_(T.stencilBuffer,bt),Ot=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=G(T);N(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,ut,T.width,T.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,ut,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ut,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ot,r.RENDERBUFFER,U)}else{let at=T.textures;for(let bt=0;bt<at.length;bt++){let ut=at[bt],Ot=s.convert(ut.format,ut.colorSpace),Tt=s.convert(ut.type),Bt=x(ut.internalFormat,Ot,Tt,ut.colorSpace),Ct=G(T);tt&&N(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,Bt,T.width,T.height):N(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct,Bt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Bt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function K(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(T.depthTexture);at.__renderTarget=T,(!at.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let bt=at.__webglTexture,ut=G(T);if(T.depthTexture.format===nr)N(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,bt,0,ut):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,bt,0);else if(T.depthTexture.format===xr)N(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,bt,0,ut):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function _t(U){let T=n.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let at=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let bt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",bt)};at.addEventListener("dispose",bt),T.__depthDisposeCallback=bt}T.__boundDepthTexture=at}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");let at=U.texture.mipmaps;at&&at.length>0?K(T.__webglFramebuffer[0],U):K(T.__webglFramebuffer,U)}else if(tt){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=r.createRenderbuffer(),ft(T.__webglDepthbuffer[at],U,!1);else{let bt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,ut)}}else{let at=U.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ft(T.__webglDepthbuffer,U,!1);else{let bt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,ut)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function At(U,T,tt){let at=n.get(U);T!==void 0&&nt(at.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),tt!==void 0&&_t(U)}function O(U){let T=U.texture,tt=n.get(U),at=n.get(T);U.addEventListener("dispose",E);let bt=U.textures,ut=U.isWebGLCubeRenderTarget===!0,Ot=bt.length>1;if(Ot||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=T.version,o.memory.textures++),ut){tt.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Tt]=[];for(let Bt=0;Bt<T.mipmaps.length;Bt++)tt.__webglFramebuffer[Tt][Bt]=r.createFramebuffer()}else tt.__webglFramebuffer[Tt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)tt.__webglFramebuffer[Tt]=r.createFramebuffer()}else tt.__webglFramebuffer=r.createFramebuffer();if(Ot)for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++){let Ct=n.get(bt[Tt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&N(U)===!1){tt.__webglMultisampledFramebuffer=r.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Tt=0;Tt<bt.length;Tt++){let Bt=bt[Tt];tt.__webglColorRenderbuffer[Tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,tt.__webglColorRenderbuffer[Tt]);let Ct=s.convert(Bt.format,Bt.colorSpace),St=s.convert(Bt.type),Lt=x(Bt.internalFormat,Ct,St,Bt.colorSpace,U.isXRRenderTarget===!0),Xt=G(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,Lt,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,tt.__webglColorRenderbuffer[Tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(tt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ut){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),xt(r.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Bt=0;Bt<T.mipmaps.length;Bt++)nt(tt.__webglFramebuffer[Tt][Bt],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt);else nt(tt.__webglFramebuffer[Tt],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(T)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++){let Ct=bt[Tt],St=n.get(Ct),Lt=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Lt,St.__webglTexture),xt(Lt,Ct),nt(tt.__webglFramebuffer,U,Ct,r.COLOR_ATTACHMENT0+Tt,Lt,0),m(Ct)&&f(Lt)}e.unbindTexture()}else{let Tt=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Tt=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,at.__webglTexture),xt(Tt,T),T.mipmaps&&T.mipmaps.length>0)for(let Bt=0;Bt<T.mipmaps.length;Bt++)nt(tt.__webglFramebuffer[Bt],U,T,r.COLOR_ATTACHMENT0,Tt,Bt);else nt(tt.__webglFramebuffer,U,T,r.COLOR_ATTACHMENT0,Tt,0);m(T)&&f(Tt),e.unbindTexture()}U.depthBuffer&&_t(U)}function X(U){let T=U.textures;for(let tt=0,at=T.length;tt<at;tt++){let bt=T[tt];if(m(bt)){let ut=v(U),Ot=n.get(bt).__webglTexture;e.bindTexture(ut,Ot),f(ut),e.unbindTexture()}}}let Z=[],it=[];function et(U){if(U.samples>0){if(N(U)===!1){let T=U.textures,tt=U.width,at=U.height,bt=r.COLOR_BUFFER_BIT,ut=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ot=n.get(U),Tt=T.length>1;if(Tt)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Bt=U.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(bt|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(bt|=r.STENCIL_BUFFER_BIT)),Tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ct]);let St=n.get(T[Ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,St,0)}r.blitFramebuffer(0,0,tt,at,0,0,tt,at,bt,r.NEAREST),l===!0&&(Z.length=0,it.length=0,Z.push(r.COLOR_ATTACHMENT0+Ct),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Z.push(ut),it.push(ut),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,it)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Tt)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ct]);let St=n.get(T[Ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,St,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function G(U){return Math.min(i.maxSamples,U.samples)}function N(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function wt(U,T){let tt=U.colorSpace,at=U.format,bt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==Si&&tt!==Fi&&(pe.getTransfer(tt)===xe?(at!==En||bt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=F,this.rebindTextures=At,this.setupRenderTarget=O,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=N}function Bv(r,t){function e(n,i=Fi){let s,o=pe.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===el)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return r.BYTE;if(n===vh)return r.SHORT;if(n===gr)return r.UNSIGNED_SHORT;if(n===tl)return r.INT;if(n===os)return r.UNSIGNED_INT;if(n===Qn)return r.FLOAT;if(n===as)return r.HALF_FLOAT;if(n===bh)return r.ALPHA;if(n===wh)return r.RGB;if(n===En)return r.RGBA;if(n===nr)return r.DEPTH_COMPONENT;if(n===xr)return r.DEPTH_STENCIL;if(n===il)return r.RED;if(n===sl)return r.RED_INTEGER;if(n===Sh)return r.RG;if(n===rl)return r.RG_INTEGER;if(n===ol)return r.RGBA_INTEGER;if(n===wo||n===So||n===Eo||n===To)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ul||n===dl)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===yl||n===xl||n===vl||n===_l||n===Ml||n===bl||n===wl||n===Sl||n===El||n===Tl||n===Al)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Rl)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===Nl||n===Fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Uv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Ei{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Xh,f={},v=e.getContextAttributes(),x=null,_=null,w=[],b=[],E=new pt,A=null,S=new Qe;S.viewport=new Fe;let M=new Qe;M.viewport=new Fe;let I=[S,M],D=new Ha,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let R=w[C];return R===void 0&&(R=new lr,w[C]=R),R.getTargetRaySpace()},this.getControllerGrip=function(C){let R=w[C];return R===void 0&&(R=new lr,w[C]=R),R.getGripSpace()},this.getHand=function(C){let R=w[C];return R===void 0&&(R=new lr,w[C]=R),R.getHandSpace()};function k(C){let R=b.indexOf(C.inputSource);if(R===-1)return;let nt=w[R];nt!==void 0&&(nt.update(C.inputSource,C.frame,c||o),nt.dispatchEvent({type:C.type,data:C.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",J);for(let C=0;C<w.length;C++){let R=b[C];R!==null&&(b[C]=null,w[C].disconnect(R))}B=null,H=null,m.reset();for(let C in f)delete f[C];t.setRenderTarget(x),p=null,d=null,u=null,i=null,_=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){s=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(C){if(i=C,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ft=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?xr:nr,ft=v.stencil?yr:os);let _t={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ii(d.textureWidth,d.textureHeight,{format:En,type:Jn,depthTexture:new eo(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ii(p.framebufferWidth,p.framebufferHeight,{format:En,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(C){for(let R=0;R<C.removed.length;R++){let nt=C.removed[R],ft=b.indexOf(nt);ft>=0&&(b[ft]=null,w[ft].disconnect(nt))}for(let R=0;R<C.added.length;R++){let nt=C.added[R],ft=b.indexOf(nt);if(ft===-1){for(let _t=0;_t<w.length;_t++)if(_t>=b.length){b.push(nt),ft=_t;break}else if(b[_t]===null){b[_t]=nt,ft=_t;break}if(ft===-1)break}let K=w[ft];K&&K.connect(nt)}}let F=new W,rt=new W;function gt(C,R,nt){F.setFromMatrixPosition(R.matrixWorld),rt.setFromMatrixPosition(nt.matrixWorld);let ft=F.distanceTo(rt),K=R.projectionMatrix.elements,_t=nt.projectionMatrix.elements,At=K[14]/(K[10]-1),O=K[14]/(K[10]+1),X=(K[9]+1)/K[5],Z=(K[9]-1)/K[5],it=(K[8]-1)/K[0],et=(_t[8]+1)/_t[0],G=At*it,N=At*et,ht=ft/(-it+et),wt=ht*-it;if(R.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(wt),C.translateZ(ht),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),K[10]===-1)C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let kt=At+ht,U=O+ht,T=G-wt,tt=N+(ft-wt),at=X*O/U*kt,bt=Z*O/U*kt;C.projectionMatrix.makePerspective(T,tt,at,bt,kt,U),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function Mt(C,R){R===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(R.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(i===null)return;let R=C.near,nt=C.far;m.texture!==null&&(m.depthNear>0&&(R=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),D.near=M.near=S.near=R,D.far=M.far=S.far=nt,(B!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,H=D.far),D.layers.mask=C.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let ft=C.parent,K=D.cameras;Mt(D,ft);for(let _t=0;_t<K.length;_t++)Mt(K[_t],ft);K.length===2?gt(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),xt(C,D,ft)};function xt(C,R,nt){nt===null?C.matrix.copy(R.matrixWorld):(C.matrix.copy(nt.matrixWorld),C.matrix.invert(),C.matrix.multiply(R.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=ga*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(C){l=C,d!==null&&(d.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(C){return f[C]};let zt=null;function Y(C,R){if(h=R.getViewerPose(c||o),g=R,h!==null){let nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ft=!1;nt.length!==D.cameras.length&&(D.cameras.length=0,ft=!0);for(let O=0;O<nt.length;O++){let X=nt[O],Z=null;if(p!==null)Z=p.getViewport(X);else{let et=u.getViewSubImage(d,X);Z=et.viewport,O===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let it=I[O];it===void 0&&(it=new Qe,it.layers.enable(O),it.viewport=new Fe,I[O]=it),it.matrix.fromArray(X.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(X.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Z.x,Z.y,Z.width,Z.height),O===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ft===!0&&D.cameras.push(it)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let O=u.getDepthInformation(nt[0]);O&&O.isValid&&O.texture&&m.init(O,i.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<nt.length;O++){let X=nt[O].camera;if(X){let Z=f[X];Z||(Z=new no,f[X]=Z);let it=u.getCameraImage(X);Z.sourceTexture=it}}}}for(let nt=0;nt<w.length;nt++){let ft=b[nt],K=w[nt];ft!==null&&K!==void 0&&K.update(ft,R,c||o)}zt&&zt(C,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),g=null}let V=new Df;V.setAnimationLoop(Y),this.setAnimationLoop=function(C){zt=C},this.dispose=function(){}}},Ps=new Ye,zv=new he;function kv(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ch(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,x,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,Ps.copy(_),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Ps)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hv(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function c(v,x){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(v,w);let b=t.render.frame;s[v.id]!==b&&(d(v),s[v.id]=b)}function h(v){let x=u();v.__bindingPointIndex=x;let _=r.createBuffer(),w=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=i[v.id],_=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let b=0,E=_.length;b<E;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=A.length;S<M;S++){let I=A[S];if(p(I,b,S,w)===!0){let D=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],H=0;for(let k=0;k<B.length;k++){let z=B[k],J=y(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,D+H,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(v,x,_,w){let b=v.value,E=x+"_"+_;if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:w[E]=b.clone(),!0;{let A=w[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let x=v.uniforms,_=0,w=16;for(let E=0,A=x.length;E<A;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,I=S.length;M<I;M++){let D=S[M],B=Array.isArray(D.value)?D.value:[D.value];for(let H=0,k=B.length;H<k;H++){let z=B[H],J=y(z),F=_%w,rt=F%J.boundary,gt=F+rt;_+=rt,gt!==0&&w-gt<J.storage&&(_+=w-gt),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=J.storage}}}let b=_%w;return b>0&&(_+=w-b),v.__size=_,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function f(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:f}}var Sr=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=en;let b=0,E=0,A=null,S=-1,M=null,I=new Fe,D=new Fe,B=null,H=new qt(0),k=0,z=e.width,J=e.height,F=1,rt=null,gt=null,Mt=new Fe(0,0,z,J),xt=new Fe(0,0,z,J),zt=!1,Y=new hr,V=!1,C=!1,R=new he,nt=new W,ft=new Fe,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function At(){return A===null?F:1}let O=n;function X(L,Q){return e.getContext(L,Q)}try{let L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",q,!1),O===null){let Q="webgl2";if(O=X(Q,L),O===null)throw X(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Z,it,et,G,N,ht,wt,kt,U,T,tt,at,bt,ut,Ot,Tt,Bt,Ct,St,Lt,Xt,Gt,Pt,Zt;function $(){Z=new rx(O),Z.init(),Gt=new Bv(O,Z),it=new Jy(O,Z,t,Gt),et=new Fv(O,Z),it.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),G=new lx(O),N=new Mv,ht=new Dv(O,Z,et,N,it,Gt,G),wt=new tx(_),kt=new sx(_),U=new pg(O),Pt=new jy(O,U),T=new ox(O,U,G,Pt),tt=new hx(O,T,U,G),St=new cx(O,it,ht),Tt=new Qy(N),at=new _v(_,wt,kt,Z,it,Pt,Tt),bt=new kv(_,N),ut=new wv,Ot=new Cv(Z),Ct=new Zy(_,wt,kt,et,tt,p,l),Bt=new Lv(_,tt,it),Zt=new Hv(O,G,it,et),Lt=new Ky(O,Z,G),Xt=new ax(O,Z,G),G.programs=at.programs,_.capabilities=it,_.extensions=Z,_.properties=N,_.renderLists=ut,_.shadowMap=Bt,_.state=et,_.info=G}$();let Rt=new Yh(_,O);this.xr=Rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=Z.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Z.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(z,J,!1))},this.getSize=function(L){return L.set(z,J)},this.setSize=function(L,Q,ct=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,J=Q,e.width=Math.floor(L*F),e.height=Math.floor(Q*F),ct===!0&&(e.style.width=L+"px",e.style.height=Q+"px"),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(z*F,J*F).floor()},this.setDrawingBufferSize=function(L,Q,ct){z=L,J=Q,F=ct,e.width=Math.floor(L*ct),e.height=Math.floor(Q*ct),this.setViewport(0,0,L,Q)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(Mt)},this.setViewport=function(L,Q,ct,dt){L.isVector4?Mt.set(L.x,L.y,L.z,L.w):Mt.set(L,Q,ct,dt),et.viewport(I.copy(Mt).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,Q,ct,dt){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,Q,ct,dt),et.scissor(D.copy(xt).multiplyScalar(F).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(L){et.setScissorTest(zt=L)},this.setOpaqueSort=function(L){rt=L},this.setTransparentSort=function(L){gt=L},this.getClearColor=function(L){return L.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ct=!0){let dt=0;if(L){let st=!1;if(A!==null){let Et=A.texture.format;st=Et===ol||Et===rl||Et===sl}if(st){let Et=A.texture.type,Ft=Et===Jn||Et===os||Et===gr||Et===yr||Et===el||Et===nl,Wt=Ct.getClearColor(),Vt=Ct.getClearAlpha(),Kt=Wt.r,ee=Wt.g,Yt=Wt.b;Ft?(g[0]=Kt,g[1]=ee,g[2]=Yt,g[3]=Vt,O.clearBufferuiv(O.COLOR,0,g)):(y[0]=Kt,y[1]=ee,y[2]=Yt,y[3]=Vt,O.clearBufferiv(O.COLOR,0,y))}else dt|=O.COLOR_BUFFER_BIT}Q&&(dt|=O.DEPTH_BUFFER_BIT),ct&&(dt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),Ct.dispose(),ut.dispose(),Ot.dispose(),N.dispose(),wt.dispose(),kt.dispose(),tt.dispose(),Pt.dispose(),Zt.dispose(),at.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",ot),Rt.removeEventListener("sessionend",te),ne.stop()};function It(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=G.autoReset,Q=Bt.enabled,ct=Bt.autoUpdate,dt=Bt.needsUpdate,st=Bt.type;$(),G.autoReset=L,Bt.enabled=Q,Bt.autoUpdate=ct,Bt.needsUpdate=dt,Bt.type=st}function q(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function j(L){let Q=L.target;Q.removeEventListener("dispose",j),vt(Q)}function vt(L){yt(L),N.remove(L)}function yt(L){let Q=N.get(L).programs;Q!==void 0&&(Q.forEach(function(ct){at.releaseProgram(ct)}),L.isShaderMaterial&&at.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ct,dt,st,Et){Q===null&&(Q=K);let Ft=st.isMesh&&st.matrixWorld.determinant()<0,Wt=Xe(L,Q,ct,dt,st);et.setMaterial(dt,Ft);let Vt=ct.index,Kt=1;if(dt.wireframe===!0){if(Vt=T.getWireframeAttribute(ct),Vt===void 0)return;Kt=2}let ee=ct.drawRange,Yt=ct.attributes.position,ue=ee.start*Kt,_e=(ee.start+ee.count)*Kt;Et!==null&&(ue=Math.max(ue,Et.start*Kt),_e=Math.min(_e,(Et.start+Et.count)*Kt)),Vt!==null?(ue=Math.max(ue,0),_e=Math.min(_e,Vt.count)):Yt!=null&&(ue=Math.max(ue,0),_e=Math.min(_e,Yt.count));let Ue=_e-ue;if(Ue<0||Ue===1/0)return;Pt.setup(st,dt,Wt,ct,Vt);let Te,we=Lt;if(Vt!==null&&(Te=U.get(Vt),we=Xt,we.setIndex(Te)),st.isMesh)dt.wireframe===!0?(et.setLineWidth(dt.wireframeLinewidth*At()),we.setMode(O.LINES)):we.setMode(O.TRIANGLES);else if(st.isLine){let jt=dt.linewidth;jt===void 0&&(jt=1),et.setLineWidth(jt*At()),st.isLineSegments?we.setMode(O.LINES):st.isLineLoop?we.setMode(O.LINE_LOOP):we.setMode(O.LINE_STRIP)}else st.isPoints?we.setMode(O.POINTS):st.isSprite&&we.setMode(O.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))we.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let jt=st._multiDrawStarts,Ie=st._multiDrawCounts,me=st._multiDrawCount,Rn=Vt?U.get(Vt).bytesPerElement:1,Os=N.get(dt).currentProgram.getUniforms();for(let Cn=0;Cn<me;Cn++)Os.setValue(O,"_gl_DrawID",Cn),we.render(jt[Cn]/Rn,Ie[Cn])}else if(st.isInstancedMesh)we.renderInstances(ue,Ue,st.count);else if(ct.isInstancedBufferGeometry){let jt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ie=Math.min(ct.instanceCount,jt);we.renderInstances(ue,Ue,Ie)}else we.render(ue,Ue)};function Ut(L,Q,ct){L.transparent===!0&&L.side===Oe&&L.forceSinglePass===!1?(L.side=sn,L.needsUpdate=!0,se(L,Q,ct),L.side=wi,L.needsUpdate=!0,se(L,Q,ct),L.side=Oe):se(L,Q,ct)}this.compile=function(L,Q,ct=null){ct===null&&(ct=L),f=Ot.get(ct),f.init(Q),x.push(f),ct.traverseVisible(function(st){st.isLight&&st.layers.test(Q.layers)&&(f.pushLight(st),st.castShadow&&f.pushShadow(st))}),L!==ct&&L.traverseVisible(function(st){st.isLight&&st.layers.test(Q.layers)&&(f.pushLight(st),st.castShadow&&f.pushShadow(st))}),f.setupLights();let dt=new Set;return L.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Et=st.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Wt=Et[Ft];Ut(Wt,ct,st),dt.add(Wt)}else Ut(Et,ct,st),dt.add(Et)}),f=x.pop(),dt},this.compileAsync=function(L,Q,ct=null){let dt=this.compile(L,Q,ct);return new Promise(st=>{function Et(){if(dt.forEach(function(Ft){N.get(Ft).currentProgram.isReady()&&dt.delete(Ft)}),dt.size===0){st(L);return}setTimeout(Et,10)}Z.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let lt=null;function mt(L){lt&&lt(L)}function ot(){ne.stop()}function te(){ne.start()}let ne=new Df;ne.setAnimationLoop(mt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(L){lt=L,Rt.setAnimationLoop(L),L===null?ne.stop():ne.start()},Rt.addEventListener("sessionstart",ot),Rt.addEventListener("sessionend",te),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(Q),Q=Rt.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,Q,A),f=Ot.get(L,x.length),f.init(Q),x.push(f),R.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y.setFromProjectionMatrix(R,jn,Q.reversedDepth),C=this.localClippingEnabled,V=Tt.init(this.clippingPlanes,C),m=ut.get(L,v.length),m.init(),v.push(m),Rt.enabled===!0&&Rt.isPresenting===!0){let Et=_.xr.getDepthSensingMesh();Et!==null&&ae(Et,Q,-1/0,_.sortObjects)}ae(L,Q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,gt),_t=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,_t&&Ct.addToRenderList(m,L),this.info.render.frame++,V===!0&&Tt.beginShadows();let ct=f.state.shadowsArray;Bt.render(ct,L,Q),V===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=m.opaque,st=m.transmissive;if(f.setupLights(),Q.isArrayCamera){let Et=Q.cameras;if(st.length>0)for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++){let Vt=Et[Ft];be(dt,st,L,Vt)}_t&&Ct.render(L);for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++){let Vt=Et[Ft];Ee(m,L,Vt,Vt.viewport)}}else st.length>0&&be(dt,st,L,Q),_t&&Ct.render(L),Ee(m,L,Q);A!==null&&E===0&&(ht.updateMultisampleRenderTarget(A),ht.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(_,L,Q),Pt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],V===!0&&Tt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ae(L,Q,ct,dt){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ct=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){dt&&ft.setFromMatrixPosition(L.matrixWorld).applyMatrix4(R);let Ft=tt.update(L),Wt=L.material;Wt.visible&&m.push(L,Ft,Wt,ct,ft.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){let Ft=tt.update(L),Wt=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ft.copy(L.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),ft.copy(Ft.boundingSphere.center)),ft.applyMatrix4(L.matrixWorld).applyMatrix4(R)),Array.isArray(Wt)){let Vt=Ft.groups;for(let Kt=0,ee=Vt.length;Kt<ee;Kt++){let Yt=Vt[Kt],ue=Wt[Yt.materialIndex];ue&&ue.visible&&m.push(L,Ft,ue,ct,ft.z,Yt)}}else Wt.visible&&m.push(L,Ft,Wt,ct,ft.z,null)}}let Et=L.children;for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++)ae(Et[Ft],Q,ct,dt)}function Ee(L,Q,ct,dt){let st=L.opaque,Et=L.transmissive,Ft=L.transparent;f.setupLightsView(ct),V===!0&&Tt.setGlobalState(_.clippingPlanes,ct),dt&&et.viewport(I.copy(dt)),st.length>0&&Ce(st,Q,ct),Et.length>0&&Ce(Et,Q,ct),Ft.length>0&&Ce(Ft,Q,ct),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function be(L,Q,ct,dt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[dt.id]===void 0&&(f.state.transmissionRenderTarget[dt.id]=new ii(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?as:Jn,minFilter:rs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let Et=f.state.transmissionRenderTarget[dt.id],Ft=dt.viewport||I;Et.setSize(Ft.z*_.transmissionResolutionScale,Ft.w*_.transmissionResolutionScale);let Wt=_.getRenderTarget(),Vt=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(Et),_.getClearColor(H),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),_t&&Ct.render(ct);let ee=_.toneMapping;_.toneMapping=Ni;let Yt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),f.setupLightsView(dt),V===!0&&Tt.setGlobalState(_.clippingPlanes,dt),Ce(L,ct,dt),ht.updateMultisampleRenderTarget(Et),ht.updateRenderTargetMipmap(Et),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let _e=0,Ue=Q.length;_e<Ue;_e++){let Te=Q[_e],we=Te.object,jt=Te.geometry,Ie=Te.material,me=Te.group;if(Ie.side===Oe&&we.layers.test(dt.layers)){let Rn=Ie.side;Ie.side=sn,Ie.needsUpdate=!0,$t(we,ct,dt,jt,Ie,me),Ie.side=Rn,Ie.needsUpdate=!0,ue=!0}}ue===!0&&(ht.updateMultisampleRenderTarget(Et),ht.updateRenderTargetMipmap(Et))}_.setRenderTarget(Wt,Vt,Kt),_.setClearColor(H,k),Yt!==void 0&&(dt.viewport=Yt),_.toneMapping=ee}function Ce(L,Q,ct){let dt=Q.isScene===!0?Q.overrideMaterial:null;for(let st=0,Et=L.length;st<Et;st++){let Ft=L[st],Wt=Ft.object,Vt=Ft.geometry,Kt=Ft.group,ee=Ft.material;ee.allowOverride===!0&&dt!==null&&(ee=dt),Wt.layers.test(ct.layers)&&$t(Wt,Q,ct,Vt,ee,Kt)}}function $t(L,Q,ct,dt,st,Et){L.onBeforeRender(_,Q,ct,dt,st,Et),L.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),st.onBeforeRender(_,Q,ct,dt,L,Et),st.transparent===!0&&st.side===Oe&&st.forceSinglePass===!1?(st.side=sn,st.needsUpdate=!0,_.renderBufferDirect(ct,Q,dt,st,L,Et),st.side=wi,st.needsUpdate=!0,_.renderBufferDirect(ct,Q,dt,st,L,Et),st.side=Oe):_.renderBufferDirect(ct,Q,dt,st,L,Et),L.onAfterRender(_,Q,ct,dt,st,Et)}function se(L,Q,ct){Q.isScene!==!0&&(Q=K);let dt=N.get(L),st=f.state.lights,Et=f.state.shadowsArray,Ft=st.state.version,Wt=at.getParameters(L,st.state,Et,Q,ct),Vt=at.getProgramCacheKey(Wt),Kt=dt.programs;dt.environment=L.isMeshStandardMaterial?Q.environment:null,dt.fog=Q.fog,dt.envMap=(L.isMeshStandardMaterial?kt:wt).get(L.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,Kt===void 0&&(L.addEventListener("dispose",j),Kt=new Map,dt.programs=Kt);let ee=Kt.get(Vt);if(ee!==void 0){if(dt.currentProgram===ee&&dt.lightsStateVersion===Ft)return xn(L,Wt),ee}else Wt.uniforms=at.getUniforms(L),L.onBeforeCompile(Wt,_),ee=at.acquireProgram(Wt,Vt),Kt.set(Vt,ee),dt.uniforms=Wt.uniforms;let Yt=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Yt.clippingPlanes=Tt.uniform),xn(L,Wt),dt.needsLights=_n(L),dt.lightsStateVersion=Ft,dt.needsLights&&(Yt.ambientLightColor.value=st.state.ambient,Yt.lightProbe.value=st.state.probe,Yt.directionalLights.value=st.state.directional,Yt.directionalLightShadows.value=st.state.directionalShadow,Yt.spotLights.value=st.state.spot,Yt.spotLightShadows.value=st.state.spotShadow,Yt.rectAreaLights.value=st.state.rectArea,Yt.ltc_1.value=st.state.rectAreaLTC1,Yt.ltc_2.value=st.state.rectAreaLTC2,Yt.pointLights.value=st.state.point,Yt.pointLightShadows.value=st.state.pointShadow,Yt.hemisphereLights.value=st.state.hemi,Yt.directionalShadowMap.value=st.state.directionalShadowMap,Yt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Yt.spotShadowMap.value=st.state.spotShadowMap,Yt.spotLightMatrix.value=st.state.spotLightMatrix,Yt.spotLightMap.value=st.state.spotLightMap,Yt.pointShadowMap.value=st.state.pointShadowMap,Yt.pointShadowMatrix.value=st.state.pointShadowMatrix),dt.currentProgram=ee,dt.uniformsList=null,ee}function ce(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=br.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function xn(L,Q){let ct=N.get(L);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function Xe(L,Q,ct,dt,st){Q.isScene!==!0&&(Q=K),ht.resetTextureUnits();let Et=Q.fog,Ft=dt.isMeshStandardMaterial?Q.environment:null,Wt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Si,Vt=(dt.isMeshStandardMaterial?kt:wt).get(dt.envMap||Ft),Kt=dt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ee=!!ct.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Yt=!!ct.morphAttributes.position,ue=!!ct.morphAttributes.normal,_e=!!ct.morphAttributes.color,Ue=Ni;dt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ue=_.toneMapping);let Te=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,we=Te!==void 0?Te.length:0,jt=N.get(dt),Ie=f.state.lights;if(V===!0&&(C===!0||L!==M)){let fn=L===M&&dt.id===S;Tt.setState(dt,L,fn)}let me=!1;dt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ie.state.version||jt.outputColorSpace!==Wt||st.isBatchedMesh&&jt.batching===!1||!st.isBatchedMesh&&jt.batching===!0||st.isBatchedMesh&&jt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&jt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&jt.instancing===!1||!st.isInstancedMesh&&jt.instancing===!0||st.isSkinnedMesh&&jt.skinning===!1||!st.isSkinnedMesh&&jt.skinning===!0||st.isInstancedMesh&&jt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&jt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&jt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&jt.instancingMorph===!1&&st.morphTexture!==null||jt.envMap!==Vt||dt.fog===!0&&jt.fog!==Et||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Tt.numPlanes||jt.numIntersection!==Tt.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==ee||jt.morphTargets!==Yt||jt.morphNormals!==ue||jt.morphColors!==_e||jt.toneMapping!==Ue||jt.morphTargetsCount!==we)&&(me=!0):(me=!0,jt.__version=dt.version);let Rn=jt.currentProgram;me===!0&&(Rn=se(dt,Q,st));let Os=!1,Cn=!1,Fr=!1,Pe=Rn.getUniforms(),kn=jt.uniforms;if(et.useProgram(Rn.program)&&(Os=!0,Cn=!0,Fr=!0),dt.id!==S&&(S=dt.id,Cn=!0),Os||M!==L){et.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Pe.setValue(O,"projectionMatrix",L.projectionMatrix),Pe.setValue(O,"viewMatrix",L.matrixWorldInverse);let Mn=Pe.map.cameraPosition;Mn!==void 0&&Mn.setValue(O,nt.setFromMatrixPosition(L.matrixWorld)),it.logarithmicDepthBuffer&&Pe.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Pe.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,Cn=!0,Fr=!0)}if(st.isSkinnedMesh){Pe.setOptional(O,st,"bindMatrix"),Pe.setOptional(O,st,"bindMatrixInverse");let fn=st.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Pe.setValue(O,"boneTexture",fn.boneTexture,ht))}st.isBatchedMesh&&(Pe.setOptional(O,st,"batchingTexture"),Pe.setValue(O,"batchingTexture",st._matricesTexture,ht),Pe.setOptional(O,st,"batchingIdTexture"),Pe.setValue(O,"batchingIdTexture",st._indirectTexture,ht),Pe.setOptional(O,st,"batchingColorTexture"),st._colorsTexture!==null&&Pe.setValue(O,"batchingColorTexture",st._colorsTexture,ht));let Hn=ct.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&St.update(st,ct,Rn),(Cn||jt.receiveShadow!==st.receiveShadow)&&(jt.receiveShadow=st.receiveShadow,Pe.setValue(O,"receiveShadow",st.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(kn.envMap.value=Vt,kn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&Q.environment!==null&&(kn.envMapIntensity.value=Q.environmentIntensity),Cn&&(Pe.setValue(O,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&vn(kn,Fr),Et&&dt.fog===!0&&bt.refreshFogUniforms(kn,Et),bt.refreshMaterialUniforms(kn,dt,F,J,f.state.transmissionRenderTarget[L.id]),br.upload(O,ce(jt),kn,ht)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(br.upload(O,ce(jt),kn,ht),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Pe.setValue(O,"center",st.center),Pe.setValue(O,"modelViewMatrix",st.modelViewMatrix),Pe.setValue(O,"normalMatrix",st.normalMatrix),Pe.setValue(O,"modelMatrix",st.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let fn=dt.uniformsGroups;for(let Mn=0,Mc=fn.length;Mn<Mc;Mn++){let ds=fn[Mn];Zt.update(ds,Rn),Zt.bind(ds,Rn)}}return Rn}function vn(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function _n(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Q,ct){let dt=N.get(L);dt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),N.get(L.texture).__webglTexture=Q,N.get(L.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ct,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let ct=N.get(L);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0};let re=O.createFramebuffer();this.setRenderTarget=function(L,Q=0,ct=0){A=L,b=Q,E=ct;let dt=!0,st=null,Et=!1,Ft=!1;if(L){let Vt=N.get(L);if(Vt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(O.FRAMEBUFFER,null),dt=!1;else if(Vt.__webglFramebuffer===void 0)ht.setupRenderTarget(L);else if(Vt.__hasExternalTextures)ht.rebindTextures(L,N.get(L.texture).__webglTexture,N.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Yt=L.depthTexture;if(Vt.__boundDepthTexture!==Yt){if(Yt!==null&&N.has(Yt)&&(L.width!==Yt.image.width||L.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(L)}}let Kt=L.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ft=!0);let ee=N.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ee[Q])?st=ee[Q][ct]:st=ee[Q],Et=!0):L.samples>0&&ht.useMultisampledRTT(L)===!1?st=N.get(L).__webglMultisampledFramebuffer:Array.isArray(ee)?st=ee[ct]:st=ee,I.copy(L.viewport),D.copy(L.scissor),B=L.scissorTest}else I.copy(Mt).multiplyScalar(F).floor(),D.copy(xt).multiplyScalar(F).floor(),B=zt;if(ct!==0&&(st=re),et.bindFramebuffer(O.FRAMEBUFFER,st)&&dt&&et.drawBuffers(L,st),et.viewport(I),et.scissor(D),et.setScissorTest(B),Et){let Vt=N.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,ct)}else if(Ft){let Vt=Q;for(let Kt=0;Kt<L.textures.length;Kt++){let ee=N.get(L.textures[Kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Kt,ee.__webglTexture,ct,Vt)}}else if(L!==null&&ct!==0){let Vt=N.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Vt.__webglTexture,ct)}S=-1},this.readRenderTargetPixels=function(L,Q,ct,dt,st,Et,Ft,Wt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=N.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){et.bindFramebuffer(O.FRAMEBUFFER,Vt);try{let Kt=L.textures[Wt],ee=Kt.format,Yt=Kt.type;if(!it.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-dt&&ct>=0&&ct<=L.height-st&&(L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Wt),O.readPixels(Q,ct,dt,st,Gt.convert(ee),Gt.convert(Yt),Et))}finally{let Kt=A!==null?N.get(A).__webglFramebuffer:null;et.bindFramebuffer(O.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ct,dt,st,Et,Ft,Wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=N.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt)if(Q>=0&&Q<=L.width-dt&&ct>=0&&ct<=L.height-st){et.bindFramebuffer(O.FRAMEBUFFER,Vt);let Kt=L.textures[Wt],ee=Kt.format,Yt=Kt.type;if(!it.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.bufferData(O.PIXEL_PACK_BUFFER,Et.byteLength,O.STREAM_READ),L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Wt),O.readPixels(Q,ct,dt,st,Gt.convert(ee),Gt.convert(Yt),0);let _e=A!==null?N.get(A).__webglFramebuffer:null;et.bindFramebuffer(O.FRAMEBUFFER,_e);let Ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sf(O,Ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Et),O.deleteBuffer(ue),O.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ct=0){let dt=Math.pow(2,-ct),st=Math.floor(L.image.width*dt),Et=Math.floor(L.image.height*dt),Ft=Q!==null?Q.x:0,Wt=Q!==null?Q.y:0;ht.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,ct,0,0,Ft,Wt,st,Et),et.unbindTexture()};let zn=O.createFramebuffer(),dn=O.createFramebuffer();this.copyTextureToTexture=function(L,Q,ct=null,dt=null,st=0,Et=null){Et===null&&(st!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=st,st=0):Et=0);let Ft,Wt,Vt,Kt,ee,Yt,ue,_e,Ue,Te=L.isCompressedTexture?L.mipmaps[Et]:L.image;if(ct!==null)Ft=ct.max.x-ct.min.x,Wt=ct.max.y-ct.min.y,Vt=ct.isBox3?ct.max.z-ct.min.z:1,Kt=ct.min.x,ee=ct.min.y,Yt=ct.isBox3?ct.min.z:0;else{let Hn=Math.pow(2,-st);Ft=Math.floor(Te.width*Hn),Wt=Math.floor(Te.height*Hn),L.isDataArrayTexture?Vt=Te.depth:L.isData3DTexture?Vt=Math.floor(Te.depth*Hn):Vt=1,Kt=0,ee=0,Yt=0}dt!==null?(ue=dt.x,_e=dt.y,Ue=dt.z):(ue=0,_e=0,Ue=0);let we=Gt.convert(Q.format),jt=Gt.convert(Q.type),Ie;Q.isData3DTexture?(ht.setTexture3D(Q,0),Ie=O.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ht.setTexture2DArray(Q,0),Ie=O.TEXTURE_2D_ARRAY):(ht.setTexture2D(Q,0),Ie=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);let me=O.getParameter(O.UNPACK_ROW_LENGTH),Rn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Os=O.getParameter(O.UNPACK_SKIP_PIXELS),Cn=O.getParameter(O.UNPACK_SKIP_ROWS),Fr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ee),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Yt);let Pe=L.isDataArrayTexture||L.isData3DTexture,kn=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let Hn=N.get(L),fn=N.get(Q),Mn=N.get(Hn.__renderTarget),Mc=N.get(fn.__renderTarget);et.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Mc.__webglFramebuffer);for(let ds=0;ds<Vt;ds++)Pe&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,N.get(L).__webglTexture,st,Yt+ds),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,N.get(Q).__webglTexture,Et,Ue+ds)),O.blitFramebuffer(Kt,ee,Ft,Wt,ue,_e,Ft,Wt,O.DEPTH_BUFFER_BIT,O.NEAREST);et.bindFramebuffer(O.READ_FRAMEBUFFER,null),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(st!==0||L.isRenderTargetTexture||N.has(L)){let Hn=N.get(L),fn=N.get(Q);et.bindFramebuffer(O.READ_FRAMEBUFFER,zn),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,dn);for(let Mn=0;Mn<Vt;Mn++)Pe?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Hn.__webglTexture,st,Yt+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Hn.__webglTexture,st),kn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,Et,Ue+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,Et),st!==0?O.blitFramebuffer(Kt,ee,Ft,Wt,ue,_e,Ft,Wt,O.COLOR_BUFFER_BIT,O.NEAREST):kn?O.copyTexSubImage3D(Ie,Et,ue,_e,Ue+Mn,Kt,ee,Ft,Wt):O.copyTexSubImage2D(Ie,Et,ue,_e,Kt,ee,Ft,Wt);et.bindFramebuffer(O.READ_FRAMEBUFFER,null),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else kn?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Ie,Et,ue,_e,Ue,Ft,Wt,Vt,we,jt,Te.data):Q.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,Et,ue,_e,Ue,Ft,Wt,Vt,we,Te.data):O.texSubImage3D(Ie,Et,ue,_e,Ue,Ft,Wt,Vt,we,jt,Te):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Et,ue,_e,Ft,Wt,we,jt,Te.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Et,ue,_e,Te.width,Te.height,we,Te.data):O.texSubImage2D(O.TEXTURE_2D,Et,ue,_e,Ft,Wt,we,jt,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,me),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Os),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Fr),Et===0&&Q.generateMipmaps&&O.generateMipmap(Ie),et.unbindTexture()},this.initRenderTarget=function(L){N.get(L).__webglFramebuffer===void 0&&ht.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ht.setTextureCube(L,0):L.isData3DTexture?ht.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ht.setTexture2DArray(L,0):ht.setTexture2D(L,0),et.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var cs=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new P);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new P);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],p=n[7],g=n[8],y=i[0],m=i[1],f=i[2],v=i[3],x=i[4],_=i[5],w=i[6],b=i[7],E=i[8];return s[0]=o*y+a*v+l*w,s[1]=o*m+a*x+l*b,s[2]=o*f+a*_+l*E,s[3]=c*y+h*v+u*w,s[4]=c*m+h*x+u*b,s[5]=c*f+h*_+u*E,s[6]=d*y+p*v+g*w,s[7]=d*m+p*x+g*b,s[8]=d*f+p*_+g*E,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new P);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,u=4,d;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=u;do d=u-h,s[d+i*o]+=s[d+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let p=s[o+i*a]/s[o+i*o];h=u;do d=u-h,s[d+i*a]=d<=o?0:s[d+i*a]-s[d+i*o]*p;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=Vv,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,u;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do u=h-c,i[u+n*s]+=i[u+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let d=i[s+n*o]/i[s+n*s];c=h;do u=h-c,i[u+n*o]=u<=s?0:i[u+n*o]-i[u+n*s]*d;while(--c)}}while(--a);s=2;do{o=s-1;do{let d=i[s+n*o]/i[s+n*s];c=n;do u=n-c,i[u+n*o]=i[u+n*o]-i[u+n*s]*d;while(--c)}while(o--)}while(--s);s=2;do{let d=1/i[s+n*s];c=n;do u=n-c,i[u+n*s]=i[u+n*s]*d;while(--c)}while(s--);s=2;do{o=2;do{if(u=i[e+o+n*s],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,u)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,u=e*l,d=n*a,p=n*l,g=i*l,y=s*o,m=s*a,f=s*l,v=this.elements;return v[0]=1-(d+g),v[1]=h-f,v[2]=u+m,v[3]=h+f,v[4]=1-(c+g),v[5]=p-y,v[6]=u-m,v[7]=p+y,v[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},Vv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],P=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new cs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Gv,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=Wv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(kf),kf.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};P.ZERO=new P(0,0,0);P.UNIT_X=new P(1,0,0);P.UNIT_Y=new P(0,1,0);P.UNIT_Z=new P(0,0,1);var Gv=new P,Wv=new P,kf=new P,Un=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new P,this.upperBound=new P,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Hf),c=Hf),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Vf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,o,a,l,c,h,u);for(let d=0;d!==8;d++){let p=n[d];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Vf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,o,a,l,c,h,u);for(let d=0;d!==8;d++){let p=n[d];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(g<0||p>g)}},Hf=new P,Vf=[new P,new P,new P,new P,new P,new P,new P,new P],ql=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Xl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},mn=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new P),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=qv,i=Xv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new P);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,u=c*i+l*n-o*s,d=c*s+o*i-a*n,p=-o*n-a*i-l*s;return e.x=h*c+p*-o+u*-l-d*-a,e.y=u*c+p*-a+d*-o-h*-l,e.z=d*c+p*-l+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let u=o*o,d=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*d-2*p),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,u=t.w,d,p,g,y,m;return p=i*l+s*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(d=Math.acos(p),g=Math.sin(d),y=Math.sin((1-e)*d)/g,m=Math.sin(e*d)/g):(y=1-e,m=e),n.x=y*i+m*l,n.y=y*s+m*c,n.z=y*o+m*h,n.w=y*a+m*u,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(s*u+o*h-a*c),i.y+=d*(o*u+a*l-s*h),i.z+=d*(a*u+s*c-o*l),i.w+=d*(-s*l-o*c-a*h),i}},qv=new P,Xv=new P,Yv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ht=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ht.idCounter=0;Ht.types=Yv;var ye=class r{constructor(t){t===void 0&&(t={}),this.position=new P,this.quaternion=new mn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),n.vsub(t,i),e.conjugate(Gf),Gf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new P),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new P),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Gf=new mn,Yl=class r extends Ht{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Ht.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new P;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new P;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new P,o=new P;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new P,u=-1,d=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let y=h.dot(o);y>d&&(d=y,u=g)}let p=[];for(let g=0;g<n.faces[u].length;g++){let y=n.vertices[n.faces[u][g]],m=new P;m.copy(y),s.vmult(m,m),i.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new P,h=new P,u=new P,d=new P,p=new P,g=new P,y=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let f=0;f!==m.uniqueAxes.length;f++){n.vmult(m.uniqueAxes[f],c);let v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<y&&(y=v,o.copy(c))}else{let f=a?a.length:m.faces.length;for(let v=0;v<f;v++){let x=a?a[v]:v;c.copy(m.faceNormals[x]),n.vmult(c,c);let _=m.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(c))}}if(t.uniqueAxes)for(let f=0;f!==t.uniqueAxes.length;f++){s.vmult(t.uniqueAxes[f],h);let v=m.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<y&&(y=v,o.copy(h))}else{let f=l?l.length:t.faces.length;for(let v=0;v<f;v++){let x=l?l[v]:v;h.copy(t.faceNormals[x]),s.vmult(h,h);let _=m.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(h))}}for(let f=0;f!==m.uniqueEdges.length;f++){n.vmult(m.uniqueEdges[f],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],p),d.cross(p,g),!g.almostZero()){g.normalize();let x=m.testSepAxis(g,t,e,n,i,s);if(x===!1)return!1;x<y&&(y=x,o.copy(g))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,Zh),r.project(e,t,s,o,jh);let l=Zh[0],c=Zh[1],h=jh[0],u=jh[1];if(l<u||h<c)return!1;let d=l-u,p=h-c;return d<p?d:p}calculateLocalInertia(t,e){let n=new P,i=new P;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new P,c=new P,h=new P,u=new P,d=new P,p=new P,g=new P,y=new P,m=this,f=[],v=i,x=f,_=-1,w=Number.MAX_VALUE;for(let M=0;M<m.faces.length;M++){l.copy(m.faceNormals[M]),n.vmult(l,l);let I=l.dot(t);I<w&&(w=I,_=M)}if(_<0)return;let b=m.faces[_];b.connectedFaces=[];for(let M=0;M<m.faces.length;M++)for(let I=0;I<m.faces[M].length;I++)b.indexOf(m.faces[M][I])!==-1&&M!==_&&b.connectedFaces.indexOf(M)===-1&&b.connectedFaces.push(M);let E=b.length;for(let M=0;M<E;M++){let I=m.vertices[b[M]],D=m.vertices[b[(M+1)%E]];I.vsub(D,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[_]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),p.copy(I),n.vmult(p,p),e.vadd(p,p);let B=b.connectedFaces[M];g.copy(this.faceNormals[B]);let H=this.getPlaneConstantOfFace(B);y.copy(g),n.vmult(y,y);let k=H-y.dot(e);for(this.clipFaceAgainstPlane(v,x,y,k);v.length;)v.shift();for(;x.length;)v.push(x.shift())}g.copy(this.faceNormals[_]);let A=this.getPlaneConstantOfFace(_);y.copy(g),n.vmult(y,y);let S=A-y.dot(e);for(let M=0;M<v.length;M++){let I=y.dot(v[M])+S;if(I<=s&&(console.log(`clamped: depth=${I} to minDist=${s}`),I=s),I<=o){let D=v[M];if(I<=1e-6){let B={point:D,normal:y,depth:I};a.push(B)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let u=new P;u.copy(c),e.push(u)}else{let u=new P;l.lerp(c,s/(s-o),u),e.push(u)}else if(o<0){let u=new P;l.lerp(c,s/(s-o),u),e.push(u),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new P);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new P);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,u,d=new P;for(let p=0;p<s.length;p++){d.copy(s[p]),e.vmult(d,d),t.vadd(d,d);let g=d;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(u===void 0||g.z>u)&&(u=g.z)}n.set(o,a,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new P);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new P;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new P;t.vsub(c,h);let u=l.dot(h),d=new P;o.vsub(c,d);let p=l.dot(d);if(u<0&&p>0||u>0&&p<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=Zv,l=0,c=0,h=jv,u=t.vertices;h.setZero(),ye.vectorToLocalFrame(n,i,e,a),ye.pointToLocalFrame(n,i,h,h);let d=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){let g=u[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=d,l-=d,c>l){let p=c;c=l,l=p}s[0]=l,s[1]=c}},Zh=[],jh=[],$v=new P,Zv=new P,jv=new P,Lo=class r extends Ht{constructor(t){super({type:Ht.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=P,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Yl({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new P),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)ls.set(s[o][0],s[o][1],s[o][2]),e.vmult(ls,ls),t.vadd(ls,ls),n(ls.x,ls.y,ls.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;ui[0].set(s.x,s.y,s.z),ui[1].set(-s.x,s.y,s.z),ui[2].set(-s.x,-s.y,s.z),ui[3].set(-s.x,-s.y,-s.z),ui[4].set(s.x,-s.y,-s.z),ui[5].set(s.x,s.y,-s.z),ui[6].set(-s.x,s.y,-s.z),ui[7].set(s.x,-s.y,s.z);let o=ui[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=ui[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},ls=new P,ui=[new P,new P,new P,new P,new P,new P,new P,new P],lu={DYNAMIC:1,STATIC:2,KINEMATIC:4},cu={AWAKE:0,SLEEPY:1,SLEEPING:2},ie=class r extends Xl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new P,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new P,this.previousPosition=new P,this.interpolatedPosition=new P,this.initPosition=new P,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new P,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new P,this.force=new P;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new P,this.quaternion=new mn,this.initQuaternion=new mn,this.previousQuaternion=new mn,this.interpolatedQuaternion=new mn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new P,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new P,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new P,this.invInertia=new P,this.invInertiaWorld=new cs,this.invMassSolve=0,this.invInertiaSolve=new P,this.invInertiaWorldSolve=new cs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new P(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new P(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Un,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new P,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new P),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new P),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new P,s=new mn;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=Kv,o=Jv,a=this.quaternion,l=this.aabb,c=Qv;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),u.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=t_,i=e_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new P),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=i_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new P),this.type!==r.DYNAMIC)return;let n=s_,i=r_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new P),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=o_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=a_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new P),this.type!==r.DYNAMIC)return;let n=l_,i=c_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=h_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Lo.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new P;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,p=h*t;i.x+=a.x*p*d.x,i.y+=a.y*p*d.y,i.z+=a.z*p*d.z;let g=u.elements,y=this.angularFactor,m=l.x*y.x,f=l.y*y.y,v=l.z*y.z;s.x+=t*(g[0]*m+g[1]*f+g[2]*v),s.y+=t*(g[3]*m+g[4]*f+g[5]*v),s.z+=t*(g[6]*m+g[7]*f+g[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ie.idCounter=0;ie.COLLIDE_EVENT_NAME="collide";ie.DYNAMIC=lu.DYNAMIC;ie.STATIC=lu.STATIC;ie.KINEMATIC=lu.KINEMATIC;ie.AWAKE=cu.AWAKE;ie.SLEEPY=cu.SLEEPY;ie.SLEEPING=cu.SLEEPING;ie.wakeupEvent={type:"wakeup"};ie.sleepyEvent={type:"sleepy"};ie.sleepEvent={type:"sleep"};var Kv=new P,Jv=new mn,Qv=new Un,t_=new cs,e_=new cs,n_=new cs,i_=new P,s_=new P,r_=new P,o_=new P,a_=new P,l_=new P,c_=new P,h_=new P,$l=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ie.STATIC)!==0||t.sleepState===ie.SLEEPING)&&((e.type&ie.STATIC)!==0||e.sleepState===ie.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=u_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=d_,i=f_,s=p_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new P;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},u_=new P;new P;new mn;new P;var d_={keys:[]},f_=[],p_=[];new P;var MS=new P;new P;var eu=class extends $l{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Cr=class{constructor(){this.rayFromWorld=new P,this.rayToWorld=new P,this.hitNormalWorld=new P,this.hitPointWorld=new P,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},ep,np,ip,sp,rp,op,ap,hu={CLOSEST:1,ANY:2,ALL:4};ep=Ht.types.SPHERE;np=Ht.types.PLANE;ip=Ht.types.BOX;sp=Ht.types.CYLINDER;rp=Ht.types.CONVEXPOLYHEDRON;op=Ht.types.HEIGHTFIELD;ap=Ht.types.TRIMESH;var Wn=class r{get[ep](){return this._intersectSphere}get[np](){return this._intersectPlane}get[ip](){return this._intersectBox}get[sp](){return this._intersectConvex}get[rp](){return this._intersectConvex}get[op](){return this._intersectHeightfield}get[ap](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new P),e===void 0&&(e=new P),this.from=t.clone(),this.to=e.clone(),this.direction=new P,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Cr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Cr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Wf),Kh.length=0,t.broadphase.aabbQuery(t,Wf,Kh),this.intersectBodies(Kh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=m_,s=g_;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(L_(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new P(0,0,1);e.vmult(c,c);let h=new P;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let d=h.dot(c);if(u*d>0||o.distanceTo(a)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let g=new P,y=new P,m=new P;o.vsub(n,g);let f=-c.dot(g)/p;l.scale(f,y),o.vadd(y,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=y_;o.from.copy(this.from),o.to.copy(this.to),ye.pointToLocalFrame(n,e,o.from,o.from),ye.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=x_,l,c,h,u;l=c=0,h=u=t.data.length-1;let d=new Un;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<u;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),ye.pointToWorldFrame(n,e,t.pillarOffset,kl),this._intersectConvex(t.pillarConvex,e,kl,i,s,qf),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),ye.pointToWorldFrame(n,e,t.pillarOffset,kl),this._intersectConvex(t.pillarConvex,e,kl,i,s,qf)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,d=h**2-4*c*u,p=v_,g=__;if(!(d<0))if(d===0)o.lerp(a,d,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1);else{let y=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=M_,l=Xf,c=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,p=this.direction,g=this.from,y=this.to,m=g.distanceTo(y),f=c?c.length:h.length,v=this.result;for(let x=0;!v.shouldStop&&x<f;x++){let _=c?c[x]:x,w=h[_],b=d[_],E=e,A=n;l.copy(u[w[0]]),E.vmult(l,l),l.vadd(A,l),l.vsub(g,l),E.vmult(b,a);let S=p.dot(a);if(Math.abs(S)<this.precision)continue;let M=a.dot(l)/S;if(!(M<0)){p.scale(M,Tn),Tn.vadd(g,Tn),ti.copy(u[w[0]]),E.vmult(ti,ti),A.vadd(ti,ti);for(let I=1;!v.shouldStop&&I<w.length-1;I++){di.copy(u[w[I]]),fi.copy(u[w[I+1]]),E.vmult(di,di),E.vmult(fi,fi),A.vadd(di,di),A.vadd(fi,fi);let D=Tn.distanceTo(g);!(r.pointInTriangle(Tn,ti,di,fi)||r.pointInTriangle(Tn,di,ti,fi))||D>m||this.reportIntersection(a,Tn,s,i,_)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=S_,l=I_,c=P_,h=Xf,u=E_,d=T_,p=A_,g=C_,y=R_,m=t.indices;t.vertices;let f=this.from,v=this.to,x=this.direction;c.position.copy(n),c.quaternion.copy(e),ye.vectorToLocalFrame(n,e,x,u),ye.pointToLocalFrame(n,e,f,d),ye.pointToLocalFrame(n,e,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,p.vsub(d,u),u.normalize();let _=d.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let w=0,b=l.length;!this.result.shouldStop&&w!==b;w++){let E=l[w];t.getNormal(E,a),t.getVertex(m[E*3],ti),ti.vsub(d,h);let A=u.dot(a),S=a.dot(h)/A;if(S<0)continue;u.scale(S,Tn),Tn.vadd(d,Tn),t.getVertex(m[E*3+1],di),t.getVertex(m[E*3+2],fi);let M=Tn.distanceSquared(d);!(r.pointInTriangle(Tn,di,ti,fi)||r.pointInTriangle(Tn,ti,di,fi))||M>_||(ye.vectorToWorldFrame(e,a,y),ye.pointToWorldFrame(n,e,Tn,g),this.reportIntersection(y,g,s,i,E))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ds),n.vsub(e,Ro),t.vsub(e,Jh);let s=Ds.dot(Ds),o=Ds.dot(Ro),a=Ds.dot(Jh),l=Ro.dot(Ro),c=Ro.dot(Jh),h,u;return(h=l*a-o*c)>=0&&(u=s*c-o*a)>=0&&h+u<s*l-o*o}};Wn.CLOSEST=hu.CLOSEST;Wn.ANY=hu.ANY;Wn.ALL=hu.ALL;var Wf=new Un,Kh=[],Ro=new P,Jh=new P,m_=new P,g_=new mn,Tn=new P,ti=new P,di=new P,fi=new P;new P;new Cr;var qf={faceList:[0]},kl=new P,y_=new Wn,x_=[],v_=new P,__=new P,M_=new P,b_=new P,w_=new P,Xf=new P,S_=new P,E_=new P,T_=new P,A_=new P,R_=new P,C_=new P;new Un;var I_=[],P_=new ye,Ds=new P,Hl=new P;function L_(r,t,e){e.vsub(r,Ds);let n=Ds.dot(t);return t.scale(n,Hl),Hl.vadd(r,Hl),e.distanceTo(Hl)}var Zl=class r extends $l{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let g=a[p],y=g.position.x;t+=y,e+=y*y;let m=g.position.y;n+=m,i+=m*m;let f=g.position.z;s+=f,o+=f*f}let h=e-t*t*c,u=i-n*n*c,d=o-s*s*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},jl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Kl=class r{constructor(t,e,n){n===void 0&&(n={}),n=jl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Kl.idCounter=0;var Jl=class{constructor(){this.spatial=new P,this.rotational=new P}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},No=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Jl,this.jacobianElementB=new Jl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Yf),a.scale(h,$f),n.invInertiaWorldSolve.vmult(o,Zf),i.invInertiaWorldSolve.vmult(l,jf),t.multiplyVectors(Yf,Zf)+e.multiplyVectors($f,jf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,Vl),c+=Vl.dot(t.rotational),l.vmult(e.rotational,Vl),c+=Vl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=N_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};No.idCounter=0;var Yf=new P,$f=new P,Zf=new P,jf=new P,Vl=new P,N_=new P,Rr=class extends No{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new P,this.rj=new P,this.ni=new P}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=F_,c=D_,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=s.velocity,p=s.angularVelocity;s.force,s.torque;let g=B_,y=this.jacobianElementA,m=this.jacobianElementB,f=this.ni;o.cross(f,l),a.cross(f,c),f.negate(y.spatial),l.negate(y.rotational),m.spatial.copy(f),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let v=f.dot(g),x=this.restitution+1,_=x*d.dot(f)-x*h.dot(f)+p.dot(c)-u.dot(l),w=this.computeGiMf();return-v*e-_*n-t*w}getImpactVelocityAlongNormal(){let t=U_,e=O_,n=z_,i=k_,s=H_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},F_=new P,D_=new P,B_=new P,U_=new P,O_=new P,z_=new P,k_=new P,H_=new P,Ql=class extends Kl{constructor(t,e,n,i,s){e===void 0&&(e=new P),i===void 0&&(i=new P),s===void 0&&(s=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new Rr(t,n),a=this.equationY=new Rr(t,n),l=this.equationZ=new Rr(t,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-s,o.maxForce=a.maxForce=l.maxForce=s,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,s=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj)}};var bS=new P,wS=new P;var SS=new P,ES=new P;new P;new P;var TS=new P,AS=new P;var RS=new P,CS=new P,tc=class extends No{constructor(t,e,n){super(t,e,-n,n),this.ri=new P,this.rj=new P,this.t=new P}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=V_,o=G_,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},V_=new P,G_=new P,ec=class r{constructor(t,e,n){n=jl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};ec.idCounter=0;var nc=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};nc.idCounter=0;var IS=new P,PS=new P,LS=new P,NS=new P,FS=new P,DS=new P,BS=new P,US=new P,OS=new P,zS=new P,kS=new P;var HS=new P,VS=new P;new P;new P;new P;var GS=new P,WS=new P,qS=new P;new Wn;new P;var XS=new P,YS=new P,$S=[new P(1,0,0),new P(0,1,0),new P(0,0,1)],ZS=new P;var jS=new P,KS=new P,JS=new P;var QS=new P,tE=new P,eE=new P,nE=new P;var iE=new P,sE=new P,rE=new P;var ic=class extends Ht{constructor(t){if(super({type:Ht.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new P);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var oE=new P,aE=new P;var lE=new P,cE=new P,hE=new P,uE=new P,dE=new P,fE=new P,pE=new P,sc=class extends Yl{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],l=[],c=[],h=[],u=Math.cos,d=Math.sin;o.push(new P(-e*d(0),-n*.5,e*u(0))),c.push(0),o.push(new P(-t*d(0),n*.5,t*u(0))),h.push(1);for(let g=0;g<s;g++){let y=2*Math.PI/s*(g+1),m=2*Math.PI/s*(g+.5);g<s-1?(o.push(new P(-e*d(y),-n*.5,e*u(y))),c.push(2*g+2),o.push(new P(-t*d(y),n*.5,t*u(y))),h.push(2*g+3),l.push([2*g,2*g+1,2*g+3,2*g+2])):l.push([2*g,2*g+1,1,0]),(s%2===1||g<s/2)&&a.push(new P(-d(m),0,u(m)))}l.push(c),a.push(new P(0,1,0));let p=[];for(let g=0;g<h.length;g++)p.push(h[h.length-g-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Ht.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var rc=class extends Ht{constructor(){super({type:Ht.types.PLANE}),this.worldNormal=new P,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new P),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Di.set(0,0,1),e.vmult(Di,Di);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Di.x===1?i.x=t.x:Di.x===-1&&(n.x=t.x),Di.y===1?i.y=t.y:Di.y===-1&&(n.y=t.y),Di.z===1?i.z=t.z:Di.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Di=new P;var mE=new P,gE=new P,yE=new P,xE=new P,vE=new P,_E=new P,ME=new P,bE=new P,wE=new P;var SE=new P,EE=new Un;var TE=new P,AE=new Un,RE=new P,CE=new P,IE=new P,PE=new P,LE=new P,NE=new P,FE=new P,DE=new Un,BE=new P,UE=new ye,OE=new Un,nu=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},iu=class extends nu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,u,d,p,g,y,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();let f=q_,v=X_,x=W_;f.length=a,v.length=a,x.length=a;for(let _=0;_!==a;_++){let w=o[_];x[_]=0,v[_]=w.computeB(h),f[_]=1/w.computeC()}if(a!==0){for(let b=0;b!==c;b++){let E=l[b],A=E.vlambda,S=E.wlambda;A.set(0,0,0),S.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let b=0;b!==a;b++){let E=o[b];u=v[b],d=f[b],m=x[b],y=E.computeGWlambda(),p=d*(u-y-E.eps*m),m+p<E.minForce?p=E.minForce-m:m+p>E.maxForce&&(p=E.maxForce-m),x[b]+=p,g+=p>0?p:-p,E.addToWlambda(p)}if(g*g<s)break}for(let b=0;b!==c;b++){let E=l[b],A=E.velocity,S=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),A.vadd(E.vlambda,A),E.wlambda.vmul(E.angularFactor,E.wlambda),S.vadd(E.wlambda,S)}let _=o.length,w=1/h;for(;_--;)o[_].multiplier=x[_]*w}return n}},W_=[],q_=[],X_=[];var zE=ie.STATIC;var su=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},ru=class extends su{constructor(){super(...arguments),this.type=P}constructObject(){return new P}},Re={sphereSphere:Ht.types.SPHERE,spherePlane:Ht.types.SPHERE|Ht.types.PLANE,boxBox:Ht.types.BOX|Ht.types.BOX,sphereBox:Ht.types.SPHERE|Ht.types.BOX,planeBox:Ht.types.PLANE|Ht.types.BOX,convexConvex:Ht.types.CONVEXPOLYHEDRON,sphereConvex:Ht.types.SPHERE|Ht.types.CONVEXPOLYHEDRON,planeConvex:Ht.types.PLANE|Ht.types.CONVEXPOLYHEDRON,boxConvex:Ht.types.BOX|Ht.types.CONVEXPOLYHEDRON,sphereHeightfield:Ht.types.SPHERE|Ht.types.HEIGHTFIELD,boxHeightfield:Ht.types.BOX|Ht.types.HEIGHTFIELD,convexHeightfield:Ht.types.CONVEXPOLYHEDRON|Ht.types.HEIGHTFIELD,sphereParticle:Ht.types.PARTICLE|Ht.types.SPHERE,planeParticle:Ht.types.PLANE|Ht.types.PARTICLE,boxParticle:Ht.types.BOX|Ht.types.PARTICLE,convexParticle:Ht.types.PARTICLE|Ht.types.CONVEXPOLYHEDRON,cylinderCylinder:Ht.types.CYLINDER,sphereCylinder:Ht.types.SPHERE|Ht.types.CYLINDER,planeCylinder:Ht.types.PLANE|Ht.types.CYLINDER,boxCylinder:Ht.types.BOX|Ht.types.CYLINDER,convexCylinder:Ht.types.CONVEXPOLYHEDRON|Ht.types.CYLINDER,heightfieldCylinder:Ht.types.HEIGHTFIELD|Ht.types.CYLINDER,particleCylinder:Ht.types.PARTICLE|Ht.types.CYLINDER,sphereTrimesh:Ht.types.SPHERE|Ht.types.TRIMESH,planeTrimesh:Ht.types.PLANE|Ht.types.TRIMESH},ou=class{get[Re.sphereSphere](){return this.sphereSphere}get[Re.spherePlane](){return this.spherePlane}get[Re.boxBox](){return this.boxBox}get[Re.sphereBox](){return this.sphereBox}get[Re.planeBox](){return this.planeBox}get[Re.convexConvex](){return this.convexConvex}get[Re.sphereConvex](){return this.sphereConvex}get[Re.planeConvex](){return this.planeConvex}get[Re.boxConvex](){return this.boxConvex}get[Re.sphereHeightfield](){return this.sphereHeightfield}get[Re.boxHeightfield](){return this.boxHeightfield}get[Re.convexHeightfield](){return this.convexHeightfield}get[Re.sphereParticle](){return this.sphereParticle}get[Re.planeParticle](){return this.planeParticle}get[Re.boxParticle](){return this.boxParticle}get[Re.convexParticle](){return this.convexParticle}get[Re.cylinderCylinder](){return this.convexConvex}get[Re.sphereCylinder](){return this.sphereConvex}get[Re.planeCylinder](){return this.planeConvex}get[Re.boxCylinder](){return this.boxConvex}get[Re.convexCylinder](){return this.convexConvex}get[Re.heightfieldCylinder](){return this.heightfieldCylinder}get[Re.particleCylinder](){return this.particleCylinder}get[Re.sphereTrimesh](){return this.sphereTrimesh}get[Re.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ru,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Rr(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let g=this.frictionEquationPool,y=g.length?g.pop():new tc(n,i,d*p),m=g.length?g.pop():new tc(n,i,d*p);return y.bi=m.bi=n,y.bj=m.bj=i,y.minForce=m.minForce=-d*p,y.maxForce=m.maxForce=d*p,y.ri.copy(t.ri),y.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(y.t,m.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=m.enabled=t.enabled,e.push(y,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Fs.setZero(),Tr.setZero(),Ar.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Fs.vadd(e.ni,Fs),Tr.vadd(e.ri,Tr),Ar.vadd(e.rj,Ar)):(Fs.vsub(e.ni,Fs),Tr.vadd(e.rj,Tr),Ar.vadd(e.ri,Ar));let o=1/t;Tr.scale(o,n.ri),Ar.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Fs.normalize(),Fs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=Z_,c=j_,h=Y_,u=$_;for(let d=0,p=t.length;d!==p;d++){let g=t[d],y=e[d],m=null;g.material&&y.material&&(m=n.getContactMaterial(g.material,y.material)||null);let f=g.type&ie.KINEMATIC&&y.type&ie.STATIC||g.type&ie.STATIC&&y.type&ie.KINEMATIC||g.type&ie.KINEMATIC&&y.type&ie.KINEMATIC;for(let v=0;v<g.shapes.length;v++){g.quaternion.mult(g.shapeOrientations[v],l),g.quaternion.vmult(g.shapeOffsets[v],h),h.vadd(g.position,h);let x=g.shapes[v];for(let _=0;_<y.shapes.length;_++){y.quaternion.mult(y.shapeOrientations[_],c),y.quaternion.vmult(y.shapeOffsets[_],u),u.vadd(y.position,u);let w=y.shapes[_];if(!(x.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&x.collisionFilterGroup)||h.distanceTo(u)>x.boundingSphereRadius+w.boundingSphereRadius)continue;let b=null;x.material&&w.material&&(b=n.getContactMaterial(x.material,w.material)||null),this.currentContactMaterial=b||m||n.defaultContactMaterial;let E=x.type|w.type,A=this[E];if(A){let S=!1;x.type<w.type?S=A.call(this,x,w,h,u,l,c,g,y,x,w,f):S=A.call(this,w,x,u,h,c,l,y,g,x,w,f),S&&f&&(n.shapeOverlapKeeper.set(x.id,w.id),n.bodyOverlapKeeper.set(g.id,y.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,u){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,Gl),d.ni.scale(d.ni.dot(Gl),Kf),Gl.vsub(Kf,d.rj),-Gl.dot(d.ni)<=t.radius){if(u)return!0;let p=d.ri,g=d.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(i,g),g.vsub(l.position,g),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,u)}sphereBox(t,e,n,i,s,o,a,l,c,h,u){let d=this.v3pool,p=bM;n.vsub(i,Wl),e.getSideNormals(p,o);let g=t.radius,y=!1,m=SM,f=EM,v=TM,x=null,_=0,w=0,b=0,E=null;for(let z=0,J=p.length;z!==J&&y===!1;z++){let F=vM;F.copy(p[z]);let rt=F.length();F.normalize();let gt=Wl.dot(F);if(gt<rt+g&&gt>0){let Mt=_M,xt=MM;Mt.copy(p[(z+1)%3]),xt.copy(p[(z+2)%3]);let zt=Mt.length(),Y=xt.length();Mt.normalize(),xt.normalize();let V=Wl.dot(Mt),C=Wl.dot(xt);if(V<zt&&V>-zt&&C<Y&&C>-Y){let R=Math.abs(gt-rt-g);if((E===null||R<E)&&(E=R,w=V,b=C,x=rt,m.copy(F),f.copy(Mt),v.copy(xt),_++,u))return!0}}}if(_){y=!0;let z=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,z.ri),z.ni.copy(m),z.ni.negate(z.ni),m.scale(x,m),f.scale(w,f),m.vadd(f,m),v.scale(b,v),m.vadd(v,z.rj),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.vadd(i,z.rj),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}let A=d.get(),S=wM;for(let z=0;z!==2&&!y;z++)for(let J=0;J!==2&&!y;J++)for(let F=0;F!==2&&!y;F++)if(A.set(0,0,0),z?A.vadd(p[0],A):A.vsub(p[0],A),J?A.vadd(p[1],A):A.vsub(p[1],A),F?A.vadd(p[2],A):A.vsub(p[2],A),i.vadd(A,S),S.vsub(n,S),S.lengthSquared()<g*g){if(u)return!0;y=!0;let rt=this.createContactEquation(a,l,t,e,c,h);rt.ri.copy(S),rt.ri.normalize(),rt.ni.copy(rt.ri),rt.ri.scale(g,rt.ri),rt.rj.copy(A),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(l.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}d.release(A),A=null;let M=d.get(),I=d.get(),D=d.get(),B=d.get(),H=d.get(),k=p.length;for(let z=0;z!==k&&!y;z++)for(let J=0;J!==k&&!y;J++)if(z%3!==J%3){p[J].cross(p[z],M),M.normalize(),p[z].vadd(p[J],I),D.copy(n),D.vsub(I,D),D.vsub(i,D);let F=D.dot(M);M.scale(F,B);let rt=0;for(;rt===z%3||rt===J%3;)rt++;H.copy(n),H.vsub(B,H),H.vsub(I,H),H.vsub(i,H);let gt=Math.abs(F),Mt=H.length();if(gt<p[rt].length()&&Mt<g){if(u)return!0;y=!0;let xt=this.createContactEquation(a,l,t,e,c,h);I.vadd(B,xt.rj),xt.rj.copy(xt.rj),H.negate(xt.ni),xt.ni.normalize(),xt.ri.copy(xt.rj),xt.ri.vadd(i,xt.ri),xt.ri.vsub(n,xt.ri),xt.ri.normalize(),xt.ri.scale(g,xt.ri),xt.ri.vadd(n,xt.ri),xt.ri.vsub(a.position,xt.ri),xt.rj.vadd(i,xt.rj),xt.rj.vsub(l.position,xt.rj),this.result.push(xt),this.createFrictionEquationsFromContact(xt,this.frictionResult)}}d.release(M,I,D,B,H)}planeBox(t,e,n,i,s,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,u)}convexConvex(t,e,n,i,s,o,a,l,c,h,u,d,p){let g=HM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,d,p)){let y=[],m=VM;t.clipAgainstHull(n,s,e,i,o,g,-100,100,y);let f=0;for(let v=0;v!==y.length;v++){if(u)return!0;let x=this.createContactEquation(a,l,t,e,c,h),_=x.ri,w=x.rj;g.negate(x.ni),y[v].normal.negate(m),m.scale(y[v].depth,m),y[v].point.vadd(m,_),w.copy(y[v].point),_.vsub(n,_),w.vsub(i,w),_.vadd(n,_),_.vsub(a.position,_),w.vadd(i,w),w.vsub(l.position,w),this.result.push(x),f++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&f&&this.createFrictionFromAverage(f)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,u){let d=this.v3pool;n.vsub(i,AM);let p=e.faceNormals,g=e.faces,y=e.vertices,m=t.radius,f=!1;for(let v=0;v!==y.length;v++){let x=y[v],_=PM;o.vmult(x,_),i.vadd(_,_);let w=IM;if(_.vsub(n,w),w.lengthSquared()<m*m){if(u)return!0;f=!0;let b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(w),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(m,b.ri),_.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let v=0,x=g.length;v!==x&&f===!1;v++){let _=p[v],w=g[v],b=LM;o.vmult(_,b);let E=NM;o.vmult(y[w[0]],E),E.vadd(i,E);let A=FM;b.scale(-m,A),n.vadd(A,A);let S=DM;A.vsub(E,S);let M=S.dot(b),I=BM;if(n.vsub(E,I),M<0&&I.dot(b)>0){let D=[];for(let B=0,H=w.length;B!==H;B++){let k=d.get();o.vmult(y[w[B]],k),i.vadd(k,k),D.push(k)}if(xM(D,b,n)){if(u)return!0;f=!0;let B=this.createContactEquation(a,l,t,e,c,h);b.scale(-m,B.ri),b.negate(B.ni);let H=d.get();b.scale(-M,H);let k=d.get();b.scale(-m,k),n.vsub(i,B.rj),B.rj.vadd(k,B.rj),B.rj.vadd(H,B.rj),B.rj.vadd(i,B.rj),B.rj.vsub(l.position,B.rj),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),d.release(H),d.release(k),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult);for(let z=0,J=D.length;z!==J;z++)d.release(D[z]);return}else for(let B=0;B!==w.length;B++){let H=d.get(),k=d.get();o.vmult(y[w[(B+1)%w.length]],H),o.vmult(y[w[(B+2)%w.length]],k),i.vadd(H,H),i.vadd(k,k);let z=RM;k.vsub(H,z);let J=CM;z.unit(J);let F=d.get(),rt=d.get();n.vsub(H,rt);let gt=rt.dot(J);J.scale(gt,F),F.vadd(H,F);let Mt=d.get();if(F.vsub(n,Mt),gt>0&&gt*gt<z.lengthSquared()&&Mt.lengthSquared()<m*m){if(u)return!0;let xt=this.createContactEquation(a,l,t,e,c,h);F.vsub(i,xt.rj),F.vsub(n,xt.ni),xt.ni.normalize(),xt.ni.scale(m,xt.ri),xt.rj.vadd(i,xt.rj),xt.rj.vsub(l.position,xt.rj),xt.ri.vadd(n,xt.ri),xt.ri.vsub(a.position,xt.ri),this.result.push(xt),this.createFrictionEquationsFromContact(xt,this.frictionResult);for(let zt=0,Y=D.length;zt!==Y;zt++)d.release(D[zt]);d.release(H),d.release(k),d.release(F),d.release(Mt),d.release(rt);return}d.release(H),d.release(k),d.release(F),d.release(Mt),d.release(rt)}for(let B=0,H=D.length;B!==H;B++)d.release(D[B])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,u){let d=UM,p=OM;p.set(0,0,1),s.vmult(p,p);let g=0,y=zM;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,y),p.dot(y)<=0){if(u)return!0;let v=this.createContactEquation(a,l,t,e,c,h),x=kM;p.scale(p.dot(y),x),d.vsub(x,x),x.vsub(n,v.ri),v.ni.copy(p),d.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,u){let d=e.data,p=t.radius,g=e.elementSize,y=tb,m=QM;ye.pointToLocalFrame(i,o,n,m);let f=Math.floor((m.x-p)/g)-1,v=Math.ceil((m.x+p)/g)+1,x=Math.floor((m.y-p)/g)-1,_=Math.ceil((m.y+p)/g)+1;if(v<0||_<0||f>d.length||x>d[0].length)return;f<0&&(f=0),v<0&&(v=0),x<0&&(x=0),_<0&&(_=0),f>=d.length&&(f=d.length-1),v>=d.length&&(v=d.length-1),_>=d[0].length&&(_=d[0].length-1),x>=d[0].length&&(x=d[0].length-1);let w=[];e.getRectMinMax(f,x,v,_,w);let b=w[0],E=w[1];if(m.z-p>E||m.z+p<b)return;let A=this.result;for(let S=f;S<v;S++)for(let M=x;M<_;M++){let I=A.length,D=!1;if(e.getConvexTrianglePillar(S,M,!1),ye.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,u)),u&&D||(e.getConvexTrianglePillar(S,M,!0),ye.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,u)),u&&D))return!0;if(A.length-I>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,u){let d=e.data,p=e.elementSize,g=t.boundingSphereRadius,y=KM,m=JM,f=jM;ye.pointToLocalFrame(i,o,n,f);let v=Math.floor((f.x-g)/p)-1,x=Math.ceil((f.x+g)/p)+1,_=Math.floor((f.y-g)/p)-1,w=Math.ceil((f.y+g)/p)+1;if(x<0||w<0||v>d.length||_>d[0].length)return;v<0&&(v=0),x<0&&(x=0),_<0&&(_=0),w<0&&(w=0),v>=d.length&&(v=d.length-1),x>=d.length&&(x=d.length-1),w>=d[0].length&&(w=d[0].length-1),_>=d[0].length&&(_=d[0].length-1);let b=[];e.getRectMinMax(v,_,x,w,b);let E=b[0],A=b[1];if(!(f.z-g>A||f.z+g<E))for(let S=v;S<x;S++)for(let M=_;M<w;M++){let I=!1;if(e.getConvexTrianglePillar(S,M,!1),ye.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,u,m,null)),u&&I||(e.getConvexTrianglePillar(S,M,!0),ye.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,u,m,null)),u&&I))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,u){let d=XM;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let g=this.createContactEquation(l,a,e,t,c,h);d.normalize(),g.rj.copy(d),g.rj.scale(t.radius,g.rj),g.ni.copy(d),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,u){let d=GM;d.set(0,0,1),a.quaternion.vmult(d,d);let p=WM;if(i.vsub(a.position,p),d.dot(p)<=0){if(u)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(d),y.ni.negate(y.ni),y.ri.set(0,0,0);let m=qM;d.scale(d.dot(i),m),i.vsub(m,m),y.rj.copy(m),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}convexParticle(t,e,n,i,s,o,a,l,c,h,u){let d=-1,p=$M,g=ZM,y=null,m=YM;if(m.copy(i),m.vsub(n,m),s.conjugate(Jf),Jf.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let f=0,v=t.faces.length;f!==v;f++){let x=[t.worldVertices[t.faces[f][0]]],_=t.worldFaceNormals[f];i.vsub(x[0],Qf);let w=-_.dot(Qf);if(y===null||Math.abs(w)<Math.abs(y)){if(u)return!0;y=w,d=f,p.copy(_)}}if(d!==-1){let f=this.createContactEquation(l,a,e,t,c,h);p.scale(y,g),g.vadd(i,g),g.vsub(n,g),f.rj.copy(g),p.negate(f.ni),f.ri.set(0,0,0);let v=f.ri,x=f.rj;v.vadd(i,v),v.vsub(l.position,v),x.vadd(n,x),x.vsub(a.position,x),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,u){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,u)}particleCylinder(t,e,n,i,s,o,a,l,c,h,u){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,u)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,u){let d=sM,p=rM,g=oM,y=aM,m=lM,f=cM,v=fM,x=iM,_=eM,w=pM;ye.pointToLocalFrame(i,o,n,m);let b=t.radius;v.lowerBound.set(m.x-b,m.y-b,m.z-b),v.upperBound.set(m.x+b,m.y+b,m.z+b),e.getTrianglesInAABB(v,w);let E=nM,A=t.radius*t.radius;for(let B=0;B<w.length;B++)for(let H=0;H<3;H++)if(e.getVertex(e.indices[w[B]*3+H],E),E.vsub(m,_),_.lengthSquared()<=A){if(x.copy(E),ye.pointToWorldFrame(i,o,x,E),E.vsub(n,_),u)return!0;let k=this.createContactEquation(a,l,t,e,c,h);k.ni.copy(_),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(t.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.copy(E),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let B=0;B<w.length;B++)for(let H=0;H<3;H++){e.getVertex(e.indices[w[B]*3+H],d),e.getVertex(e.indices[w[B]*3+(H+1)%3],p),p.vsub(d,g),m.vsub(p,f);let k=f.dot(g);m.vsub(d,f);let z=f.dot(g);if(z>0&&k<0&&(m.vsub(d,f),y.copy(g),y.normalize(),z=f.dot(y),y.scale(z,f),f.vadd(d,f),f.distanceTo(m)<t.radius)){if(u)return!0;let F=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),ye.pointToWorldFrame(i,o,f,f),f.vsub(l.position,F.rj),ye.vectorToWorldFrame(o,F.ni,F.ni),ye.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}let S=hM,M=uM,I=dM,D=tM;for(let B=0,H=w.length;B!==H;B++){e.getTriangleVertices(w[B],S,M,I),e.getNormal(w[B],D),m.vsub(S,f);let k=f.dot(D);if(D.scale(k,f),m.vsub(f,f),k=f.distanceTo(m),Wn.pointInTriangle(f,S,M,I)&&k<t.radius){if(u)return!0;let z=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),ye.pointToWorldFrame(i,o,f,f),f.vsub(l.position,z.rj),ye.vectorToWorldFrame(o,z.ni,z.ni),ye.vectorToWorldFrame(o,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,u){let d=new P,p=K_;p.set(0,0,1),s.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,d);let y=new P;y.copy(d),ye.pointToWorldFrame(i,o,y,d);let m=J_;if(d.vsub(n,m),p.dot(m)<=0){if(u)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(p);let x=Q_;p.scale(m.dot(p),x),d.vsub(x,x),v.ri.copy(x),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Fs=new P,Tr=new P,Ar=new P,Y_=new P,$_=new P,Z_=new mn,j_=new mn,K_=new P,J_=new P,Q_=new P,tM=new P,eM=new P;new P;var nM=new P,iM=new P,sM=new P,rM=new P,oM=new P,aM=new P,lM=new P,cM=new P,hM=new P,uM=new P,dM=new P,fM=new Un,pM=[],Gl=new P,Kf=new P,mM=new P,gM=new P,yM=new P;function xM(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=mM;r[(s+1)%i].vsub(o,a);let l=gM;a.cross(t,l);let c=yM;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Wl=new P,vM=new P,_M=new P,MM=new P,bM=[new P,new P,new P,new P,new P,new P],wM=new P,SM=new P,EM=new P,TM=new P,AM=new P,RM=new P,CM=new P,IM=new P,PM=new P,LM=new P,NM=new P,FM=new P,DM=new P,BM=new P;new P;new P;var UM=new P,OM=new P,zM=new P,kM=new P,HM=new P,VM=new P,GM=new P,WM=new P,qM=new P,XM=new P,Jf=new mn,YM=new P;new P;var $M=new P,Qf=new P,ZM=new P,jM=new P,KM=new P,JM=[0],QM=new P,tb=new P,oc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||tp(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||tp(e,h)}}};function tp(r,t){r.push((t&4294901760)>>16,t&65535)}var Qh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,au=class{constructor(){this.data={keys:[]}}get(t,e){let n=Qh(t,e);return this.data[n]}set(t,e,n){let i=Qh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Qh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},ac=class extends Xl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new P,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new P,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new eu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new iu,this.constraints=[],this.narrowphase=new ou(this),this.collisionMatrix=new ql,this.collisionMatrixPrevious=new ql,this.bodyOverlapKeeper=new oc,this.shapeOverlapKeeper=new oc,this.contactmaterials=[],this.contactMaterialTable=new au,this.defaultMaterial=new nc("default"),this.defaultContactMaterial=new ec(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Cr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Wn.ALL,n.from=t,n.to=e,n.callback=i,tu.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Wn.ANY,n.from=t,n.to=e,n.result=i,tu.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Wn.CLOSEST,n.from=t,n.to=e,n.result=i,tu.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ie&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ke.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Ke.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Ke.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=rb,i=ob,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=ie.DYNAMIC,d=-1/0,p=this.constraints,g=sb;l.length();let y=l.x,m=l.y,f=l.z,v=0;for(c&&(d=Ke.now()),v=0;v!==s;v++){let B=o[v];if(B.type===u){let H=B.force,k=B.mass;H.x+=k*y,H.y+=k*m,H.z+=k*f}}for(let B=0,H=this.subsystems.length;B!==H;B++)this.subsystems[B].update();c&&(d=Ke.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Ke.now()-d);let x=p.length;for(v=0;v!==x;v++){let B=p[v];if(!B.collideConnected)for(let H=n.length-1;H>=0;H-=1)(B.bodyA===n[H]&&B.bodyB===i[H]||B.bodyB===n[H]&&B.bodyA===i[H])&&(n.splice(H,1),i.splice(H,1))}this.collisionMatrixTick(),c&&(d=Ke.now());let _=ib,w=e.length;for(v=0;v!==w;v++)_.push(e[v]);e.length=0;let b=this.frictionEquations.length;for(v=0;v!==b;v++)g.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,g),c&&(h.narrowphase=Ke.now()-d),c&&(d=Ke.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let E=e.length;for(let B=0;B!==E;B++){let H=e[B],k=H.bi,z=H.bj,J=H.si,F=H.sj,rt;if(k.material&&z.material?rt=this.getContactMaterial(k.material,z.material)||this.defaultContactMaterial:rt=this.defaultContactMaterial,rt.friction,k.material&&z.material&&(k.material.friction>=0&&z.material.friction>=0&&k.material.friction*z.material.friction,k.material.restitution>=0&&z.material.restitution>=0&&(H.restitution=k.material.restitution*z.material.restitution)),a.addEquation(H),k.allowSleep&&k.type===ie.DYNAMIC&&k.sleepState===ie.SLEEPING&&z.sleepState===ie.AWAKE&&z.type!==ie.STATIC){let gt=z.velocity.lengthSquared()+z.angularVelocity.lengthSquared(),Mt=z.sleepSpeedLimit**2;gt>=Mt*2&&(k.wakeUpAfterNarrowphase=!0)}if(z.allowSleep&&z.type===ie.DYNAMIC&&z.sleepState===ie.SLEEPING&&k.sleepState===ie.AWAKE&&k.type!==ie.STATIC){let gt=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),Mt=k.sleepSpeedLimit**2;gt>=Mt*2&&(z.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,z,!0),this.collisionMatrixPrevious.get(k,z)||(Co.body=z,Co.contact=H,k.dispatchEvent(Co),Co.body=k,z.dispatchEvent(Co)),this.bodyOverlapKeeper.set(k.id,z.id),this.shapeOverlapKeeper.set(J.id,F.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ke.now()-d,d=Ke.now()),v=0;v!==s;v++){let B=o[v];B.wakeUpAfterNarrowphase&&(B.wakeUp(),B.wakeUpAfterNarrowphase=!1)}for(x=p.length,v=0;v!==x;v++){let B=p[v];B.update();for(let H=0,k=B.equations.length;H!==k;H++){let z=B.equations[H];a.addEquation(z)}}a.solve(t,this),c&&(h.solve=Ke.now()-d),a.removeAllEquations();let A=Math.pow;for(v=0;v!==s;v++){let B=o[v];if(B.type&u){let H=A(1-B.linearDamping,t),k=B.velocity;k.scale(H,k);let z=B.angularVelocity;if(z){let J=A(1-B.angularDamping,t);z.scale(J,z)}}}this.dispatchEvent(nb),c&&(d=Ke.now());let M=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(v=0;v!==s;v++)o[v].integrate(t,M,I);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ke.now()-d),this.stepnumber+=1,this.dispatchEvent(eb);let D=!0;if(this.allowSleep)for(D=!1,v=0;v!==s;v++){let B=o[v];B.sleepTick(this.time),B.sleepState!==ie.SLEEPING&&(D=!0)}this.hasActiveBodies=D}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Bi,Ui),t){for(let s=0,o=Bi.length;s<o;s+=2)Io.bodyA=this.getBodyById(Bi[s]),Io.bodyB=this.getBodyById(Bi[s+1]),this.dispatchEvent(Io);Io.bodyA=Io.bodyB=null}if(e){for(let s=0,o=Ui.length;s<o;s+=2)Po.bodyA=this.getBodyById(Ui[s]),Po.bodyB=this.getBodyById(Ui[s+1]),this.dispatchEvent(Po);Po.bodyA=Po.bodyB=null}Bi.length=Ui.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Bi,Ui),n){for(let s=0,o=Bi.length;s<o;s+=2){let a=this.getShapeById(Bi[s]),l=this.getShapeById(Bi[s+1]);Oi.shapeA=a,Oi.shapeB=l,a&&(Oi.bodyA=a.body),l&&(Oi.bodyB=l.body),this.dispatchEvent(Oi)}Oi.bodyA=Oi.bodyB=Oi.shapeA=Oi.shapeB=null}if(i){for(let s=0,o=Ui.length;s<o;s+=2){let a=this.getShapeById(Ui[s]),l=this.getShapeById(Ui[s+1]);zi.shapeA=a,zi.shapeB=l,a&&(zi.bodyA=a.body),l&&(zi.bodyB=l.body),this.dispatchEvent(zi)}zi.bodyA=zi.bodyB=zi.shapeA=zi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Un;var tu=new Wn,Ke=globalThis.performance||{};if(!Ke.now){let r=Date.now();Ke.timing&&Ke.timing.navigationStart&&(r=Ke.timing.navigationStart),Ke.now=()=>Date.now()-r}new P;var eb={type:"postStep"},nb={type:"preStep"},Co={type:ie.COLLIDE_EVENT_NAME,body:null,contact:null},ib=[],sb=[],rb=[],ob=[],Bi=[],Ui=[],Io={type:"beginContact",bodyA:null,bodyB:null},Po={type:"endContact",bodyA:null,bodyB:null},Oi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},zi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Fo=new W;function qn(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Fo.copy(t),Fo[n]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(r)/l;return Math.sign(Fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Xn=class r extends ln{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,h=new W(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,y=new W,m=.5/o;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*s,u[f+1]=h.y*Math.sign(l.y)+c.y*s,u[f+2]=h.z*Math.sign(l.z)+c.z*s,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:y.set(1,0,0),p[v+0]=qn(y,c,"z","y",s,n),p[v+1]=1-qn(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),p[v+0]=1-qn(y,c,"z","y",s,n),p[v+1]=1-qn(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),p[v+0]=1-qn(y,c,"x","z",s,t),p[v+1]=qn(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[v+0]=1-qn(y,c,"x","z",s,t),p[v+1]=1-qn(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[v+0]=1-qn(y,c,"x","y",s,t),p[v+1]=1-qn(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),p[v+0]=qn(y,c,"x","y",s,t),p[v+1]=1-qn(y,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var Be=new ni,lc=new W,lp=new pt,cp=new pt,hp=new pt,cc=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,i=t?t.count/3:e.count/3,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;t&&(h=t.getX(h),u=t.getX(u),d=t.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),Be.a.fromBufferAttribute(e,h),Be.b.fromBufferAttribute(e,u),Be.c.fromBufferAttribute(e,d),c*=Be.getArea(),s[l]=c}let o=new Float32Array(i),a=0;for(let l=0;l<i;l++)a+=s[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,i){let s=this._sampleFaceIndex();return this._sampleFace(s,t,e,n,i)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let e=this.distribution,n=0,i=e.length-1,s=-1;for(;n<=i;){let o=Math.ceil((n+i)/2);if(o===0||e[o-1]<=t&&e[o]>t){s=o;break}else t<e[o]?i=o-1:n=o+1}return s}_sampleFace(t,e,n,i,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=t*3,h=t*3+1,u=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),Be.a.fromBufferAttribute(this.positionAttribute,c),Be.b.fromBufferAttribute(this.positionAttribute,h),Be.c.fromBufferAttribute(this.positionAttribute,u),e.set(0,0,0).addScaledVector(Be.a,o).addScaledVector(Be.b,a).addScaledVector(Be.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Be.a.fromBufferAttribute(this.normalAttribute,c),Be.b.fromBufferAttribute(this.normalAttribute,h),Be.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(Be.a,o).addScaledVector(Be.b,a).addScaledVector(Be.c,1-(o+a)).normalize()):Be.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(Be.a.fromBufferAttribute(this.colorAttribute,c),Be.b.fromBufferAttribute(this.colorAttribute,h),Be.c.fromBufferAttribute(this.colorAttribute,u),lc.set(0,0,0).addScaledVector(Be.a,o).addScaledVector(Be.b,a).addScaledVector(Be.c,1-(o+a)),i.r=lc.x,i.g=lc.y,i.b=lc.z),s!==void 0&&this.uvAttribute!==void 0&&(lp.fromBufferAttribute(this.uvAttribute,c),cp.fromBufferAttribute(this.uvAttribute,h),hp.fromBufferAttribute(this.uvAttribute,u),s.set(0,0).addScaledVector(lp,o).addScaledVector(cp,a).addScaledVector(hp,1-(o+a))),this}};var lb=en,Do=class r extends Ii{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,i){let s=this,o=new yo(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(a){try{e(s.parse(a))}catch(l){i?i(l):console.error(l),s.manager.itemError(t)}},n,i)}parse(t){let e=this;function n(Y,V){if(Y.nodeType!==1)return;let C=_(Y),R=!1,nt=null;switch(Y.nodeName){case"svg":V=g(Y,V);break;case"style":s(Y);break;case"g":V=g(Y,V);break;case"path":V=g(Y,V),Y.hasAttribute("d")&&(nt=i(Y));break;case"rect":V=g(Y,V),nt=l(Y);break;case"polygon":V=g(Y,V),nt=c(Y);break;case"polyline":V=g(Y,V),nt=h(Y);break;case"circle":V=g(Y,V),nt=u(Y);break;case"ellipse":V=g(Y,V),nt=d(Y);break;case"line":V=g(Y,V),nt=p(Y);break;case"defs":R=!0;break;case"use":V=g(Y,V);let _t=(Y.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),At=Y.viewportElement.getElementById(_t);At?n(At,V):console.warn("SVGLoader: 'use node' references non-existent node id: "+_t);break;default:}nt&&(V.fill!==void 0&&V.fill!=="none"&&nt.color.setStyle(V.fill,lb),b(nt,Mt),D.push(nt),nt.userData={node:Y,style:V});let ft=Y.childNodes;for(let K=0;K<ft.length;K++){let _t=ft[K];R&&_t.nodeName!=="style"&&_t.nodeName!=="defs"||n(_t,V)}C&&(H.pop(),H.length>0?Mt.copy(H[H.length-1]):Mt.identity())}function i(Y){let V=new Kn,C=new pt,R=new pt,nt=new pt,ft=!0,K=!1,_t=Y.getAttribute("d");if(_t===""||_t==="none")return null;let At=_t.match(/[a-df-z][^a-df-z]*/ig);for(let O=0,X=At.length;O<X;O++){let Z=At[O],it=Z.charAt(0),et=Z.slice(1).trim();ft===!0&&(K=!0,ft=!1);let G;switch(it){case"M":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2)C.x=G[N+0],C.y=G[N+1],R.x=C.x,R.y=C.y,N===0?V.moveTo(C.x,C.y):V.lineTo(C.x,C.y),N===0&&nt.copy(C);break;case"H":G=m(et);for(let N=0,ht=G.length;N<ht;N++)C.x=G[N],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"V":G=m(et);for(let N=0,ht=G.length;N<ht;N++)C.y=G[N],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"L":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2)C.x=G[N+0],C.y=G[N+1],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"C":G=m(et);for(let N=0,ht=G.length;N<ht;N+=6)V.bezierCurveTo(G[N+0],G[N+1],G[N+2],G[N+3],G[N+4],G[N+5]),R.x=G[N+2],R.y=G[N+3],C.x=G[N+4],C.y=G[N+5],N===0&&K===!0&&nt.copy(C);break;case"S":G=m(et);for(let N=0,ht=G.length;N<ht;N+=4)V.bezierCurveTo(y(C.x,R.x),y(C.y,R.y),G[N+0],G[N+1],G[N+2],G[N+3]),R.x=G[N+0],R.y=G[N+1],C.x=G[N+2],C.y=G[N+3],N===0&&K===!0&&nt.copy(C);break;case"Q":G=m(et);for(let N=0,ht=G.length;N<ht;N+=4)V.quadraticCurveTo(G[N+0],G[N+1],G[N+2],G[N+3]),R.x=G[N+0],R.y=G[N+1],C.x=G[N+2],C.y=G[N+3],N===0&&K===!0&&nt.copy(C);break;case"T":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2){let wt=y(C.x,R.x),kt=y(C.y,R.y);V.quadraticCurveTo(wt,kt,G[N+0],G[N+1]),R.x=wt,R.y=kt,C.x=G[N+0],C.y=G[N+1],N===0&&K===!0&&nt.copy(C)}break;case"A":G=m(et,[3,4],7);for(let N=0,ht=G.length;N<ht;N+=7){if(G[N+5]==C.x&&G[N+6]==C.y)continue;let wt=C.clone();C.x=G[N+5],C.y=G[N+6],R.x=C.x,R.y=C.y,o(V,G[N],G[N+1],G[N+2],G[N+3],G[N+4],wt,C),N===0&&K===!0&&nt.copy(C)}break;case"m":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2)C.x+=G[N+0],C.y+=G[N+1],R.x=C.x,R.y=C.y,N===0?V.moveTo(C.x,C.y):V.lineTo(C.x,C.y),N===0&&nt.copy(C);break;case"h":G=m(et);for(let N=0,ht=G.length;N<ht;N++)C.x+=G[N],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"v":G=m(et);for(let N=0,ht=G.length;N<ht;N++)C.y+=G[N],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"l":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2)C.x+=G[N+0],C.y+=G[N+1],R.x=C.x,R.y=C.y,V.lineTo(C.x,C.y),N===0&&K===!0&&nt.copy(C);break;case"c":G=m(et);for(let N=0,ht=G.length;N<ht;N+=6)V.bezierCurveTo(C.x+G[N+0],C.y+G[N+1],C.x+G[N+2],C.y+G[N+3],C.x+G[N+4],C.y+G[N+5]),R.x=C.x+G[N+2],R.y=C.y+G[N+3],C.x+=G[N+4],C.y+=G[N+5],N===0&&K===!0&&nt.copy(C);break;case"s":G=m(et);for(let N=0,ht=G.length;N<ht;N+=4)V.bezierCurveTo(y(C.x,R.x),y(C.y,R.y),C.x+G[N+0],C.y+G[N+1],C.x+G[N+2],C.y+G[N+3]),R.x=C.x+G[N+0],R.y=C.y+G[N+1],C.x+=G[N+2],C.y+=G[N+3],N===0&&K===!0&&nt.copy(C);break;case"q":G=m(et);for(let N=0,ht=G.length;N<ht;N+=4)V.quadraticCurveTo(C.x+G[N+0],C.y+G[N+1],C.x+G[N+2],C.y+G[N+3]),R.x=C.x+G[N+0],R.y=C.y+G[N+1],C.x+=G[N+2],C.y+=G[N+3],N===0&&K===!0&&nt.copy(C);break;case"t":G=m(et);for(let N=0,ht=G.length;N<ht;N+=2){let wt=y(C.x,R.x),kt=y(C.y,R.y);V.quadraticCurveTo(wt,kt,C.x+G[N+0],C.y+G[N+1]),R.x=wt,R.y=kt,C.x=C.x+G[N+0],C.y=C.y+G[N+1],N===0&&K===!0&&nt.copy(C)}break;case"a":G=m(et,[3,4],7);for(let N=0,ht=G.length;N<ht;N+=7){if(G[N+5]==0&&G[N+6]==0)continue;let wt=C.clone();C.x+=G[N+5],C.y+=G[N+6],R.x=C.x,R.y=C.y,o(V,G[N],G[N+1],G[N+2],G[N+3],G[N+4],wt,C),N===0&&K===!0&&nt.copy(C)}break;case"Z":case"z":V.currentPath.autoClose=!0,V.currentPath.curves.length>0&&(C.copy(nt),V.currentPath.currentPoint.copy(C),ft=!0);break;default:console.warn(Z)}K=!1}return V}function s(Y){if(!(!Y.sheet||!Y.sheet.cssRules||!Y.sheet.cssRules.length))for(let V=0;V<Y.sheet.cssRules.length;V++){let C=Y.sheet.cssRules[V];if(C.type!==1)continue;let R=C.selectorText.split(/,/gm).filter(Boolean).map(nt=>nt.trim());for(let nt=0;nt<R.length;nt++){let ft=Object.fromEntries(Object.entries(C.style).filter(([,K])=>K!==""));B[R[nt]]=Object.assign(B[R[nt]]||{},ft)}}}function o(Y,V,C,R,nt,ft,K,_t){if(V==0||C==0){Y.lineTo(_t.x,_t.y);return}R=R*Math.PI/180,V=Math.abs(V),C=Math.abs(C);let At=(K.x-_t.x)/2,O=(K.y-_t.y)/2,X=Math.cos(R)*At+Math.sin(R)*O,Z=-Math.sin(R)*At+Math.cos(R)*O,it=V*V,et=C*C,G=X*X,N=Z*Z,ht=G/it+N/et;if(ht>1){let Tt=Math.sqrt(ht);V=Tt*V,C=Tt*C,it=V*V,et=C*C}let wt=it*N+et*G,kt=(it*et-wt)/wt,U=Math.sqrt(Math.max(0,kt));nt===ft&&(U=-U);let T=U*V*Z/C,tt=-U*C*X/V,at=Math.cos(R)*T-Math.sin(R)*tt+(K.x+_t.x)/2,bt=Math.sin(R)*T+Math.cos(R)*tt+(K.y+_t.y)/2,ut=a(1,0,(X-T)/V,(Z-tt)/C),Ot=a((X-T)/V,(Z-tt)/C,(-X-T)/V,(-Z-tt)/C)%(Math.PI*2);Y.currentPath.absellipse(at,bt,V,C,ut,ut+Ot,ft===0,R)}function a(Y,V,C,R){let nt=Y*C+V*R,ft=Math.sqrt(Y*Y+V*V)*Math.sqrt(C*C+R*R),K=Math.acos(Math.max(-1,Math.min(1,nt/ft)));return Y*R-V*C<0&&(K=-K),K}function l(Y){let V=x(Y.getAttribute("x")||0),C=x(Y.getAttribute("y")||0),R=x(Y.getAttribute("rx")||Y.getAttribute("ry")||0),nt=x(Y.getAttribute("ry")||Y.getAttribute("rx")||0),ft=x(Y.getAttribute("width")),K=x(Y.getAttribute("height")),_t=1-.551915024494,At=new Kn;return At.moveTo(V+R,C),At.lineTo(V+ft-R,C),(R!==0||nt!==0)&&At.bezierCurveTo(V+ft-R*_t,C,V+ft,C+nt*_t,V+ft,C+nt),At.lineTo(V+ft,C+K-nt),(R!==0||nt!==0)&&At.bezierCurveTo(V+ft,C+K-nt*_t,V+ft-R*_t,C+K,V+ft-R,C+K),At.lineTo(V+R,C+K),(R!==0||nt!==0)&&At.bezierCurveTo(V+R*_t,C+K,V,C+K-nt*_t,V,C+K-nt),At.lineTo(V,C+nt),(R!==0||nt!==0)&&At.bezierCurveTo(V,C+nt*_t,V+R*_t,C,V+R,C),At}function c(Y){function V(ft,K,_t){let At=x(K),O=x(_t);nt===0?R.moveTo(At,O):R.lineTo(At,O),nt++}let C=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,R=new Kn,nt=0;return Y.getAttribute("points").replace(C,V),R.currentPath.autoClose=!0,R}function h(Y){function V(ft,K,_t){let At=x(K),O=x(_t);nt===0?R.moveTo(At,O):R.lineTo(At,O),nt++}let C=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,R=new Kn,nt=0;return Y.getAttribute("points").replace(C,V),R.currentPath.autoClose=!1,R}function u(Y){let V=x(Y.getAttribute("cx")||0),C=x(Y.getAttribute("cy")||0),R=x(Y.getAttribute("r")||0),nt=new oi;nt.absarc(V,C,R,0,Math.PI*2);let ft=new Kn;return ft.subPaths.push(nt),ft}function d(Y){let V=x(Y.getAttribute("cx")||0),C=x(Y.getAttribute("cy")||0),R=x(Y.getAttribute("rx")||0),nt=x(Y.getAttribute("ry")||0),ft=new oi;ft.absellipse(V,C,R,nt,0,Math.PI*2);let K=new Kn;return K.subPaths.push(ft),K}function p(Y){let V=x(Y.getAttribute("x1")||0),C=x(Y.getAttribute("y1")||0),R=x(Y.getAttribute("x2")||0),nt=x(Y.getAttribute("y2")||0),ft=new Kn;return ft.moveTo(V,C),ft.lineTo(R,nt),ft.currentPath.autoClose=!1,ft}function g(Y,V){V=Object.assign({},V);let C={};if(Y.hasAttribute("class")){let K=Y.getAttribute("class").split(/\s/).filter(Boolean).map(_t=>_t.trim());for(let _t=0;_t<K.length;_t++)C=Object.assign(C,B["."+K[_t]])}Y.hasAttribute("id")&&(C=Object.assign(C,B["#"+Y.getAttribute("id")]));function R(K,_t,At){At===void 0&&(At=function(X){return X.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),X}),Y.hasAttribute(K)&&(V[_t]=At(Y.getAttribute(K))),C[K]&&(V[_t]=At(C[K])),Y.style&&Y.style[K]!==""&&(V[_t]=At(Y.style[K]))}function nt(K){return Math.max(0,Math.min(1,x(K)))}function ft(K){return Math.max(0,x(K))}return R("fill","fill"),R("fill-opacity","fillOpacity",nt),R("fill-rule","fillRule"),R("opacity","opacity",nt),R("stroke","stroke"),R("stroke-opacity","strokeOpacity",nt),R("stroke-width","strokeWidth",ft),R("stroke-linejoin","strokeLineJoin"),R("stroke-linecap","strokeLineCap"),R("stroke-miterlimit","strokeMiterLimit",ft),R("visibility","visibility"),V}function y(Y,V){return Y-(V-Y)}function m(Y,V,C){if(typeof Y!="string")throw new TypeError("Invalid input: "+typeof Y);let R={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},nt=0,ft=1,K=2,_t=3,At=nt,O=!0,X="",Z="",it=[];function et(wt,kt,U){let T=new SyntaxError('Unexpected character "'+wt+'" at index '+kt+".");throw T.partial=U,T}function G(){X!==""&&(Z===""?it.push(Number(X)):it.push(Number(X)*Math.pow(10,Number(Z)))),X="",Z=""}let N,ht=Y.length;for(let wt=0;wt<ht;wt++){if(N=Y[wt],Array.isArray(V)&&V.includes(it.length%C)&&R.FLAGS.test(N)){At=ft,X=N,G();continue}if(At===nt){if(R.WHITESPACE.test(N))continue;if(R.DIGIT.test(N)||R.SIGN.test(N)){At=ft,X=N;continue}if(R.POINT.test(N)){At=K,X=N;continue}R.COMMA.test(N)&&(O&&et(N,wt,it),O=!0)}if(At===ft){if(R.DIGIT.test(N)){X+=N;continue}if(R.POINT.test(N)){X+=N,At=K;continue}if(R.EXP.test(N)){At=_t;continue}R.SIGN.test(N)&&X.length===1&&R.SIGN.test(X[0])&&et(N,wt,it)}if(At===K){if(R.DIGIT.test(N)){X+=N;continue}if(R.EXP.test(N)){At=_t;continue}R.POINT.test(N)&&X[X.length-1]==="."&&et(N,wt,it)}if(At===_t){if(R.DIGIT.test(N)){Z+=N;continue}if(R.SIGN.test(N)){if(Z===""){Z+=N;continue}Z.length===1&&R.SIGN.test(Z)&&et(N,wt,it)}}R.WHITESPACE.test(N)?(G(),At=nt,O=!1):R.COMMA.test(N)?(G(),At=nt,O=!0):R.SIGN.test(N)?(G(),At=ft,X=N):R.POINT.test(N)?(G(),At=K,X=N):et(N,wt,it)}return G(),it}let f=["mm","cm","in","pt","pc","px"],v={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function x(Y){let V="px";if(typeof Y=="string"||Y instanceof String)for(let R=0,nt=f.length;R<nt;R++){let ft=f[R];if(Y.endsWith(ft)){V=ft,Y=Y.substring(0,Y.length-ft.length);break}}let C;return V==="px"&&e.defaultUnit!=="px"?C=v.in[e.defaultUnit]/e.defaultDPI:(C=v[V][e.defaultUnit],C<0&&(C=v[V].in*e.defaultDPI)),C*parseFloat(Y)}function _(Y){if(!(Y.hasAttribute("transform")||Y.nodeName==="use"&&(Y.hasAttribute("x")||Y.hasAttribute("y"))))return null;let V=w(Y);return H.length>0&&V.premultiply(H[H.length-1]),Mt.copy(V),H.push(V),V}function w(Y){let V=new Jt,C=k;if(Y.nodeName==="use"&&(Y.hasAttribute("x")||Y.hasAttribute("y"))){let R=x(Y.getAttribute("x")),nt=x(Y.getAttribute("y"));V.translate(R,nt)}if(Y.hasAttribute("transform")){let R=Y.getAttribute("transform").split(")");for(let nt=R.length-1;nt>=0;nt--){let ft=R[nt].trim();if(ft==="")continue;let K=ft.indexOf("("),_t=ft.length;if(K>0&&K<_t){let At=ft.slice(0,K),O=m(ft.slice(K+1));switch(C.identity(),At){case"translate":if(O.length>=1){let X=O[0],Z=0;O.length>=2&&(Z=O[1]),C.translate(X,Z)}break;case"rotate":if(O.length>=1){let X=0,Z=0,it=0;X=O[0]*Math.PI/180,O.length>=3&&(Z=O[1],it=O[2]),z.makeTranslation(-Z,-it),J.makeRotation(X),F.multiplyMatrices(J,z),z.makeTranslation(Z,it),C.multiplyMatrices(z,F)}break;case"scale":if(O.length>=1){let X=O[0],Z=X;O.length>=2&&(Z=O[1]),C.scale(X,Z)}break;case"skewX":O.length===1&&C.set(1,Math.tan(O[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":O.length===1&&C.set(1,0,0,Math.tan(O[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":O.length===6&&C.set(O[0],O[2],O[4],O[1],O[3],O[5],0,0,1);break}}V.premultiply(C)}}return V}function b(Y,V){function C(K){gt.set(K.x,K.y,1).applyMatrix3(V),K.set(gt.x,gt.y)}function R(K){let _t=K.xRadius,At=K.yRadius,O=Math.cos(K.aRotation),X=Math.sin(K.aRotation),Z=new W(_t*O,_t*X,0),it=new W(-At*X,At*O,0),et=Z.applyMatrix3(V),G=it.applyMatrix3(V),N=k.set(et.x,G.x,0,et.y,G.y,0,0,0,1),ht=z.copy(N).invert(),U=J.copy(ht).transpose().multiply(ht).elements,T=I(U[0],U[1],U[4]),tt=Math.sqrt(T.rt1),at=Math.sqrt(T.rt2);if(K.xRadius=1/tt,K.yRadius=1/at,K.aRotation=Math.atan2(T.sn,T.cs),!((K.aEndAngle-K.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let ut=z.set(tt,0,0,0,at,0,0,0,1),Ot=J.set(T.cs,T.sn,0,-T.sn,T.cs,0,0,0,1),Tt=ut.multiply(Ot).multiply(N),Bt=Ct=>{let{x:St,y:Lt}=new W(Math.cos(Ct),Math.sin(Ct),0).applyMatrix3(Tt);return Math.atan2(Lt,St)};K.aStartAngle=Bt(K.aStartAngle),K.aEndAngle=Bt(K.aEndAngle),E(V)&&(K.aClockwise=!K.aClockwise)}}function nt(K){let _t=S(V),At=M(V);K.xRadius*=_t,K.yRadius*=At;let O=_t>Number.EPSILON?Math.atan2(V.elements[1],V.elements[0]):Math.atan2(-V.elements[3],V.elements[4]);K.aRotation+=O,E(V)&&(K.aStartAngle*=-1,K.aEndAngle*=-1,K.aClockwise=!K.aClockwise)}let ft=Y.subPaths;for(let K=0,_t=ft.length;K<_t;K++){let O=ft[K].curves;for(let X=0;X<O.length;X++){let Z=O[X];Z.isLineCurve?(C(Z.v1),C(Z.v2)):Z.isCubicBezierCurve?(C(Z.v0),C(Z.v1),C(Z.v2),C(Z.v3)):Z.isQuadraticBezierCurve?(C(Z.v0),C(Z.v1),C(Z.v2)):Z.isEllipseCurve&&(rt.set(Z.aX,Z.aY),C(rt),Z.aX=rt.x,Z.aY=rt.y,A(V)?R(Z):nt(Z))}}}function E(Y){let V=Y.elements;return V[0]*V[4]-V[1]*V[3]<0}function A(Y){let V=Y.elements,C=V[0]*V[3]+V[1]*V[4];if(C===0)return!1;let R=S(Y),nt=M(Y);return Math.abs(C/(R*nt))>Number.EPSILON}function S(Y){let V=Y.elements;return Math.sqrt(V[0]*V[0]+V[1]*V[1])}function M(Y){let V=Y.elements;return Math.sqrt(V[3]*V[3]+V[4]*V[4])}function I(Y,V,C){let R,nt,ft,K,_t,At=Y+C,O=Y-C,X=Math.sqrt(O*O+4*V*V);return At>0?(R=.5*(At+X),_t=1/R,nt=Y*_t*C-V*_t*V):At<0?nt=.5*(At-X):(R=.5*X,nt=-.5*X),O>0?ft=O+X:ft=O-X,Math.abs(ft)>2*Math.abs(V)?(_t=-2*V/ft,K=1/Math.sqrt(1+_t*_t),ft=_t*K):Math.abs(V)===0?(ft=1,K=0):(_t=-.5*ft/V,ft=1/Math.sqrt(1+_t*_t),K=_t*ft),O>0&&(_t=ft,ft=-K,K=_t),{rt1:R,rt2:nt,cs:ft,sn:K}}let D=[],B={},H=[],k=new Jt,z=new Jt,J=new Jt,F=new Jt,rt=new pt,gt=new W,Mt=new Jt,xt=new DOMParser().parseFromString(t,"image/svg+xml");return n(xt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:D,xml:xt.documentElement}}static createShapes(t){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},i={loc:n.ORIGIN,t:0};function s(y,m,f,v){let x=y.x,_=m.x,w=f.x,b=v.x,E=y.y,A=m.y,S=f.y,M=v.y,I=(b-w)*(E-S)-(M-S)*(x-w),D=(_-x)*(E-S)-(A-E)*(x-w),B=(M-S)*(_-x)-(b-w)*(A-E),H=I/B,k=D/B;if(B===0&&I!==0||H<=0||H>=1||k<0||k>1)return null;if(I===0&&B===0){for(let z=0;z<2;z++)if(o(z===0?f:v,y,m),i.loc==n.ORIGIN){let J=z===0?f:v;return{x:J.x,y:J.y,t:i.t}}else if(i.loc==n.BETWEEN){let J=+(x+i.t*(_-x)).toPrecision(10),F=+(E+i.t*(A-E)).toPrecision(10);return{x:J,y:F,t:i.t}}return null}else{for(let F=0;F<2;F++)if(o(F===0?f:v,y,m),i.loc==n.ORIGIN){let rt=F===0?f:v;return{x:rt.x,y:rt.y,t:i.t}}let z=+(x+H*(_-x)).toPrecision(10),J=+(E+H*(A-E)).toPrecision(10);return{x:z,y:J,t:H}}}function o(y,m,f){let v=f.x-m.x,x=f.y-m.y,_=y.x-m.x,w=y.y-m.y,b=v*w-_*x;if(y.x===m.x&&y.y===m.y){i.loc=n.ORIGIN,i.t=0;return}if(y.x===f.x&&y.y===f.y){i.loc=n.DESTINATION,i.t=1;return}if(b<-Number.EPSILON){i.loc=n.LEFT;return}if(b>Number.EPSILON){i.loc=n.RIGHT;return}if(v*_<0||x*w<0){i.loc=n.BEHIND;return}if(Math.sqrt(v*v+x*x)<Math.sqrt(_*_+w*w)){i.loc=n.BEYOND;return}let E;v!==0?E=_/v:E=w/x,i.loc=n.BETWEEN,i.t=E}function a(y,m){let f=[],v=[];for(let x=1;x<y.length;x++){let _=y[x-1],w=y[x];for(let b=1;b<m.length;b++){let E=m[b-1],A=m[b],S=s(_,w,E,A);S!==null&&f.find(M=>M.t<=S.t+Number.EPSILON&&M.t>=S.t-Number.EPSILON)===void 0&&(f.push(S),v.push(new pt(S.x,S.y)))}}return v}function l(y,m,f){let v=new pt;m.getCenter(v);let x=[];return f.forEach(_=>{_.boundingBox.containsPoint(v)&&a(y,_.points).forEach(b=>{x.push({identifier:_.identifier,isCW:_.isCW,point:b})})}),x.sort((_,w)=>_.point.x-w.point.x),x}function c(y,m,f,v,x){(x==null||x==="")&&(x="nonzero");let _=new pt;y.boundingBox.getCenter(_);let w=[new pt(f,_.y),new pt(v,_.y)],b=l(w,y.boundingBox,m);b.sort((D,B)=>D.point.x-B.point.x);let E=[],A=[];b.forEach(D=>{D.identifier===y.identifier?E.push(D):A.push(D)});let S=E[0].point.x,M=[],I=0;for(;I<A.length&&A[I].point.x<S;)M.length>0&&M[M.length-1]===A[I].identifier?M.pop():M.push(A[I].identifier),I++;if(M.push(y.identifier),x==="evenodd"){let D=M.length%2===0,B=M[M.length-2];return{identifier:y.identifier,isHole:D,for:B}}else if(x==="nonzero"){let D=!0,B=null,H=null;for(let k=0;k<M.length;k++){let z=M[k];D?(H=m[z].isCW,D=!1,B=z):H!==m[z].isCW&&(H=m[z].isCW,D=!0)}return{identifier:y.identifier,isHole:D,for:B}}else console.warn('fill-rule: "'+x+'" is currently not implemented.')}let h=999999999,u=-999999999,d=t.subPaths.map(y=>{let m=y.getPoints(),f=-999999999,v=999999999,x=-999999999,_=999999999;for(let w=0;w<m.length;w++){let b=m[w];b.y>f&&(f=b.y),b.y<v&&(v=b.y),b.x>x&&(x=b.x),b.x<_&&(_=b.x)}return u<=x&&(u=x+1),h>=_&&(h=_-1),{curves:y.curves,points:m,isCW:Ln.isClockWise(m),identifier:-1,boundingBox:new Mo(new pt(_,v),new pt(x,f))}});d=d.filter(y=>y.points.length>1);for(let y=0;y<d.length;y++)d[y].identifier=y;let p=d.map(y=>c(y,d,h,u,t.userData?t.userData.style.fillRule:void 0)),g=[];return d.forEach(y=>{if(!p[y.identifier].isHole){let f=new nn;f.curves=y.curves,p.filter(x=>x.isHole&&x.for===y.identifier).forEach(x=>{let _=d[x.identifier],w=new oi;w.curves=_.curves,f.holes.push(w)}),g.push(f)}}),g}static getStrokeStyle(t,e,n,i,s){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",i=i!==void 0?i:"butt",s=s!==void 0?s:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:i,strokeMiterLimit:s}}static pointsToStroke(t,e,n,i){let s=[],o=[],a=[];if(r.pointsToStrokeWithBuffers(t,e,n,i,s,o,a)===0)return null;let l=new ve;return l.setAttribute("position",new Qt(s,3)),l.setAttribute("normal",new Qt(o,3)),l.setAttribute("uv",new Qt(a,2)),l}static pointsToStrokeWithBuffers(t,e,n,i,s,o,a,l){let c=new pt,h=new pt,u=new pt,d=new pt,p=new pt,g=new pt,y=new pt,m=new pt,f=new pt,v=new pt,x=new pt,_=new pt,w=new pt,b=new pt,E=new pt,A=new pt,S=new pt;n=n!==void 0?n:12,i=i!==void 0?i:.001,l=l!==void 0?l:0,t=O(t);let M=t.length;if(M<2)return 0;let I=t[0].equals(t[M-1]),D,B=t[0],H,k=e.strokeWidth/2,z=1/(M-1),J=0,F,rt,gt,Mt,xt=!1,zt=0,Y=l*3,V=l*2;C(t[0],t[1],c).multiplyScalar(k),m.copy(t[0]).sub(c),f.copy(t[0]).add(c),v.copy(m),x.copy(f);for(let X=1;X<M;X++){D=t[X],X===M-1?I?H=t[1]:H=void 0:H=t[X+1];let Z=c;if(C(B,D,Z),u.copy(Z).multiplyScalar(k),_.copy(D).sub(u),w.copy(D).add(u),F=J+z,rt=!1,H!==void 0){C(D,H,h),u.copy(h).multiplyScalar(k),b.copy(D).sub(u),E.copy(D).add(u),gt=!0,u.subVectors(H,B),Z.dot(u)<0&&(gt=!1),X===1&&(xt=gt),u.subVectors(H,D),u.normalize();let it=Math.abs(Z.dot(u));if(it>Number.EPSILON){let et=k/it;u.multiplyScalar(-et),d.subVectors(D,B),p.copy(d).setLength(et).add(u),A.copy(p).negate();let G=p.length(),N=d.length();d.divideScalar(N),g.subVectors(H,D);let ht=g.length();switch(g.divideScalar(ht),d.dot(A)<N&&g.dot(A)<ht&&(rt=!0),S.copy(p).add(D),A.add(D),Mt=!1,rt?gt?(E.copy(A),w.copy(A)):(b.copy(A),_.copy(A)):ft(),e.strokeLineJoin){case"bevel":K(gt,rt,F);break;case"round":_t(gt,rt),gt?nt(D,_,b,F,0):nt(D,E,w,F,1);break;default:let wt=k*e.strokeMiterLimit/G;if(wt<1)if(e.strokeLineJoin!=="miter-clip"){K(gt,rt,F);break}else _t(gt,rt),gt?(g.subVectors(S,_).multiplyScalar(wt).add(_),y.subVectors(S,b).multiplyScalar(wt).add(b),R(_,F,0),R(g,F,0),R(D,F,.5),R(D,F,.5),R(g,F,0),R(y,F,0),R(D,F,.5),R(y,F,0),R(b,F,0)):(g.subVectors(S,w).multiplyScalar(wt).add(w),y.subVectors(S,E).multiplyScalar(wt).add(E),R(w,F,1),R(g,F,1),R(D,F,.5),R(D,F,.5),R(g,F,1),R(y,F,1),R(D,F,.5),R(y,F,1),R(E,F,1));else rt?(gt?(R(f,J,1),R(m,J,0),R(S,F,0),R(f,J,1),R(S,F,0),R(A,F,1)):(R(f,J,1),R(m,J,0),R(S,F,1),R(m,J,0),R(A,F,0),R(S,F,1)),gt?b.copy(S):E.copy(S)):gt?(R(_,F,0),R(S,F,0),R(D,F,.5),R(D,F,.5),R(S,F,0),R(b,F,0)):(R(w,F,1),R(S,F,1),R(D,F,.5),R(D,F,.5),R(S,F,1),R(E,F,1)),Mt=!0;break}}else ft()}else ft();!I&&X===M-1&&At(t[0],v,x,gt,!0,J),J=F,B=D,m.copy(b),f.copy(E)}if(!I)At(D,_,w,gt,!1,F);else if(rt&&s){let X=S,Z=A;xt!==gt&&(X=A,Z=S),gt?(Mt||xt)&&(Z.toArray(s,0),Z.toArray(s,9),Mt&&X.toArray(s,3)):(Mt||!xt)&&(Z.toArray(s,3),Z.toArray(s,9),Mt&&X.toArray(s,0))}return zt;function C(X,Z,it){return it.subVectors(Z,X),it.set(-it.y,it.x).normalize()}function R(X,Z,it){s&&(s[Y]=X.x,s[Y+1]=X.y,s[Y+2]=0,o&&(o[Y]=0,o[Y+1]=0,o[Y+2]=1),Y+=3,a&&(a[V]=Z,a[V+1]=it,V+=2)),zt+=3}function nt(X,Z,it,et,G){c.copy(Z).sub(X).normalize(),h.copy(it).sub(X).normalize();let N=Math.PI,ht=c.dot(h);Math.abs(ht)<1&&(N=Math.abs(Math.acos(ht))),N/=n,u.copy(Z);for(let wt=0,kt=n-1;wt<kt;wt++)d.copy(u).rotateAround(X,N),R(u,et,G),R(d,et,G),R(X,et,.5),u.copy(d);R(d,et,G),R(it,et,G),R(X,et,.5)}function ft(){R(f,J,1),R(m,J,0),R(_,F,0),R(f,J,1),R(_,F,0),R(w,F,1)}function K(X,Z,it){Z?X?(R(f,J,1),R(m,J,0),R(_,F,0),R(f,J,1),R(_,F,0),R(A,F,1),R(_,it,0),R(b,it,0),R(A,it,.5)):(R(f,J,1),R(m,J,0),R(w,F,1),R(m,J,0),R(A,F,0),R(w,F,1),R(w,it,1),R(A,it,0),R(E,it,1)):X?(R(_,it,0),R(b,it,0),R(D,it,.5)):(R(w,it,1),R(E,it,0),R(D,it,.5))}function _t(X,Z){Z&&(X?(R(f,J,1),R(m,J,0),R(_,F,0),R(f,J,1),R(_,F,0),R(A,F,1),R(_,J,0),R(D,F,.5),R(A,F,1),R(D,F,.5),R(b,J,0),R(A,F,1)):(R(f,J,1),R(m,J,0),R(w,F,1),R(m,J,0),R(A,F,0),R(w,F,1),R(w,J,1),R(A,F,0),R(D,F,.5),R(D,F,.5),R(A,F,0),R(E,J,1)))}function At(X,Z,it,et,G,N){switch(e.strokeLineCap){case"round":G?nt(X,it,Z,N,.5):nt(X,Z,it,N,.5);break;case"square":if(G)c.subVectors(Z,X),h.set(c.y,-c.x),u.addVectors(c,h).add(X),d.subVectors(h,c).add(X),et?(u.toArray(s,3),d.toArray(s,0),d.toArray(s,9)):(u.toArray(s,3),a[7]===1?d.toArray(s,9):u.toArray(s,9),d.toArray(s,0));else{c.subVectors(it,X),h.set(c.y,-c.x),u.addVectors(c,h).add(X),d.subVectors(h,c).add(X);let ht=s.length;et?(u.toArray(s,ht-3),d.toArray(s,ht-6),d.toArray(s,ht-12)):(d.toArray(s,ht-6),u.toArray(s,ht-3),d.toArray(s,ht-12))}break;default:break}}function O(X){let Z=!1;for(let et=1,G=X.length-1;et<G;et++)if(X[et].distanceTo(X[et+1])<i){Z=!0;break}if(!Z)return X;let it=[];it.push(X[0]);for(let et=1,G=X.length-1;et<G;et++)X[et].distanceTo(X[et+1])>=i&&it.push(X[et]);return it.push(X[X.length-1]),it}}};var ze=r=>new li({roughness:.45,envMapIntensity:1,...r}),He=(r,t,e)=>new W(r,t,e),Se=(r,t,e,n=!0)=>{let i=new ge(r,t);return e&&i.position.set(...e),i.castShadow=n,i.receiveShadow=!0,i},cb=r=>()=>(r=r*16807%2147483647)/2147483647,du=r=>r*r*(3-2*r),Ir=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),dp=(r,t=64,e=40)=>{let n=c=>{let h=0;for(;h<r.length-2&&c>r[h+1][0];)h++;let u=r[h],d=r[h+1],p=du(Ir((c-u[0])/(d[0]-u[0])));return u.map((g,y)=>g+(d[y]-g)*p)},i=[],s=[],o=r[0][0],a=r.at(-1)[0];for(let c=0;c<=t;c++){let h=o+(a-o)*c/t,[,u,d,p,g]=n(h),y=(d+p)/2,m=(p-d)/2;for(let f=0;f<=e;f++){let v=f/e*Math.PI*2,x=Math.cos(v),_=Math.sin(v);i.push(h,y+m*Math.sign(_)*Math.pow(Math.abs(_),2/g),u*Math.sign(x)*Math.pow(Math.abs(x),2/g))}}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=c*(e+1)+h,d=u+e+1;s.push(u,u+1,d,d,u+1,d+1)}let l=new ve;return l.setAttribute("position",new Qt(i,3)),l.setIndex(s),l.computeVertexNormals(),l},fp=dp([[-2.05,.05,.52,.66,3],[-1.98,.66,.34,.86,4],[-1.75,.8,.26,.98,4.4],[-1.1,.86,.24,1.03,4.6],[0,.87,.24,1,4.8],[.95,.86,.24,.96,4.6],[1.55,.82,.26,.86,4.2],[1.92,.68,.32,.74,3.6],[2.02,.05,.48,.6,3]]),pp=dp([[-1.62,.55,.8,.92,3.4],[-1.25,.66,.8,1.36,3.6],[-.75,.68,.8,1.52,3.8],[0,.69,.8,1.54,3.8],[.45,.67,.8,1.42,3.6],[1.12,.6,.8,.92,3.2]]),uu=r=>{let t=new fe,e=ze({color:"#0b0e12",roughness:.12,clearcoat:1,envMapIntensity:1.4}),n=ze({color:"#141414",roughness:.8}),i=ze({color:"#d5d9de",metalness:1,roughness:.22}),s=ze({color:r,roughness:.26,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});t.add(Se(fp,s),Se(pp,e));let o=Se(new Xn(1.05,.035,1.02,3,.016),s,[-.33,1.545,0]);t.add(o),t.userData.wheels=[];for(let c of[-1.22,1.2])for(let h of[-.76,.76]){let u=new fe,d=Se(new Nn(.37,.37,.24,36),n);d.rotation.x=Math.PI/2,u.add(d);let p=Se(new Nn(.25,.25,.25,28),i);p.rotation.x=Math.PI/2,u.add(p);for(let g=0;g<5;g++){let y=Se(new ln(.46,.05,.26),e,null,!1);y.rotation.z=g*Math.PI/5,y.scale.x=.98,u.add(y)}u.position.set(c,.34,h),t.add(u),t.userData.wheels.push(u)}let a=new De({color:"#fffbe8",toneMapped:!1}),l=new De({color:"#ff2b20",toneMapped:!1});for(let c of[-.5,.5])t.add(Se(new Xn(.1,.09,.34,3,.04),a,[1.86,.63,c],!1),Se(new Xn(.1,.09,.36,3,.04),l,[-1.95,.72,c],!1));return t},up=(r,t)=>{let e=new ve,n=new Float32Array((r+1)*(t+1)*3),i=[];for(let s=0;s<r;s++)for(let o=0;o<t;o++){let a=s*(t+1)+o,l=a+t+1;i.push(a,l,a+1,l,l+1,a+1)}return e.setAttribute("position",new ke(n,3)),e.setIndex(i),e},mp={swigs({hero:r,lite:t}){let e=t?90:170,n=t?9:14,i=up(e,n),s=ze(t?{color:"#d9f3ff",transparent:!0,opacity:.6,roughness:.03,clearcoat:1,envMapIntensity:1.8}:{color:"#fff",transmission:1,thickness:.7,ior:1.33,roughness:.015,attenuationColor:new qt("#a6dcf1"),attenuationDistance:1.5,clearcoat:1,envMapIntensity:1.7}),o=Se(i,s,null,!1);o.frustumCulled=!1,r.add(o);let a=He(),l=He(),c=He(),h=He(),u=He(0,1,0),d=He(),p=(m,f,v)=>{let x=(m*3.53-.132)*Math.PI+Math.sin(f*.5)*.06,_=1.02+Math.sin(m*Math.PI)*.34+Math.sin(m*9+f*2)*.07;return v.set(Math.cos(x)*_,-1.75+m*3.35+Math.sin(m*13-f*2.3)*.08,Math.sin(x)*_)},g=[],y=ze(t?{color:"#eefaff",transparent:!0,opacity:.6,roughness:.12,clearcoat:1}:{color:"#fff",transmission:1,thickness:.5,ior:1.31,roughness:.13,attenuationColor:new qt("#c2e9f8"),attenuationDistance:1.4,clearcoat:.6,envMapIntensity:1.5});for(let m=0;m<6;m++){let f=.3+m%3*.07,v=Se(new Xn(f,f*.92,f,4,.06),y);r.add(v),g.push(v)}return{spin:1.1,tick(m,f){let v=i.attributes.position,x=He();for(let _=0;_<=e;_++){let w=_/e;p(w,m,a),p(Math.min(1,w+.004),m,x),l.subVectors(x,a).normalize(),w>.995?l.copy(d):d.copy(l),h.crossVectors(l,u).normalize(),c.crossVectors(h,l);let b=.17*Math.pow(Math.sin(Math.PI*Ir(w*.985+.0075)),.75)*(1+.36*Math.sin(w*27-m*3.4)+.18*Math.sin(w*61+m*4));for(let E=0;E<=n;E++){let A=E/n*Math.PI*2,S=Math.cos(A)*b*1.5,M=Math.sin(A)*b*.8;v.setXYZ(_*(n+1)+E,a.x+c.x*S+h.x*M,a.y+c.y*S+h.y*M,a.z+c.z*S+h.z*M)}}v.needsUpdate=!0,i.computeVertexNormals(),g.forEach((_,w)=>{let b=(w/6+m*.035)%1;p(b,m*.55+w*1.7,_.position);{let E=m*.3+w*1.05,A=_.position.x,S=_.position.z;_.position.set(Math.cos(E)*1.75,_.position.y,Math.sin(E)*1.2-.35)}_.scale.setScalar(Math.min(1,Math.sin(b*Math.PI)*2.4)+.001),_.rotation.set(m*.5+w,m*.4+w*2,w)})}}},mawke({hero:r,objs:t,lite:e}){let[n,i]=t;n.position.set(-.95,-.5,.45),n.rotation.set(0,.2,.12),i.position.set(1,-.78,-.35),i.rotation.set(0,-.3,-.1),n.scale.setScalar(.88),i.scale.setScalar(.88);let s=e?22:44,o=new pn(new Ri(.082,.21,8,20),ze({color:"#f3ead3",roughness:.28,clearcoat:.9,clearcoatRoughness:.1}),s);o.castShadow=!0,o.frustumCulled=!1,r.add(o);let a=cb(37),l=Array.from({length:s},(f,v)=>({o:v/s,x:(a()-.5)*.42,y:(a()-.5)*.34,z:(a()-.5)*.42,a:a()*6,b:a()*6,w:1+a()*2})),c=new he,h=new Ne,u=new Ye,d=He(),p=He(),g=new dr(He(),He(),He(),He()),y=He(),m=He();return{spin:.75,sway:.3,tick(f,v){let x=du(Ir(1.25-Math.abs(v)*1.9));for(let[_,w]of[[n,0],[i,1]]){let b=_.userData.lid;b.position.set((w?.95:-.75)*x,(1.02+Math.sin(f*1.2+w*2)*.07)*x,0),b.rotation.set(0,f*.25*x,(w?-.62:.55)*x)}y.set(0,.82,0).applyEuler(n.rotation).multiplyScalar(.88).add(n.position),m.set(0,.7,0).applyEuler(i.rotation).multiplyScalar(.88).add(i.position),g.v0.copy(y),g.v1.set(y.x-.1,2.7,.5),g.v2.set(m.x+.1,2.9,.3),g.v3.copy(m),l.forEach((_,w)=>{let b=(_.o+f*.115)%1,E=Math.sin(b*Math.PI);g.getPoint(b,p),u.set(_.a+f*_.w,_.b+f*_.w*.7,0),h.setFromEuler(u);let A=x*Math.min(1,E*5);c.compose(p.set(p.x+_.x*E*1.5,p.y+_.y*E*1.3,p.z+_.z*E*1.6),h,d.setScalar(Math.max(A,1e-4))),o.setMatrixAt(w,c)}),o.instanceMatrix.needsUpdate=!0}}},aureh({hero:r,objs:t,lite:e}){let n=t[0],i=ze({color:"#d9cdb4",roughness:.92}),s=ze({color:"#c9bb9c",roughness:.95}),o=new fe;r.add(o),n.scale.setScalar(.8),n.position.set(-.1,-.38,.35),n.rotation.y=.28;let a=new nn;a.moveTo(-1.45,-1.7),a.lineTo(-1.45,.55),a.absarc(0,.55,1.45,Math.PI,0,!0),a.lineTo(1.45,-1.7),a.lineTo(1.05,-1.7),a.lineTo(1.05,.55),a.absarc(0,.55,1.05,0,Math.PI,!1),a.lineTo(-1.05,-1.7);let l=new ns(a,{depth:.5,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:48});o.add(Se(l,i,[0,0,-1.25])),o.add(Se(new Nn(1.75,1.75,.24,80),i,[0,-1.82,0]),Se(new Nn(1.2,1.2,.42,72),s,[-.05,-1.5,.2]));let c=Se(new Dn(.5,56,40),ze(e?{color:"#e2772c",roughness:.08,clearcoat:1}:{color:"#ffb27a",transmission:.92,thickness:1.1,ior:1.42,roughness:.05,attenuationColor:new qt("#e0601a"),attenuationDistance:.55,clearcoat:1,envMapIntensity:1.5}));o.add(c);let h=Se(new Dn(.2,40,28),c.material,[1.12,-1.5,.95]);o.add(h);let u=e?80:140,d=8,p=up(u,d),g=Se(p,new li({color:"#e9dfc6",roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:new qt("#fff3da"),side:Oe}));return g.frustumCulled=!1,o.add(g),{spin:.95,sway:.36,tick(y){c.position.set(Math.cos(y*.35)*.25+.62,1+Math.sin(y*.8)*.1,-.35),h.position.y=-1.5+Math.abs(Math.sin(y*1.1))*.16;let m=p.attributes.position;for(let f=0;f<=u;f++){let v=f/u,x=-2.7+v*6.1,_=1.66+Math.sin(v*7+y)*.12,w=Math.cos(x)*_,b=Math.sin(x)*_*.86,E=.12-Math.sin(x)*1.36+(v-.5)*.7+Math.sin(v*9-y*1.4)*.12,A=.34*Math.pow(Math.sin(Math.PI*Ir(v,.004,.996)),.5),S=Math.sin(v*6+y*.8)*.9;for(let M=0;M<=d;M++){let I=(M/d-.5)*2*A,D=Math.sin(M*1.1+v*30+y*2)*.018;m.setXYZ(f*(d+1)+M,w+Math.cos(x)*I*Math.sin(S)+D,E+I*Math.cos(S),b+Math.sin(x)*I*Math.sin(S)+D)}}m.needsUpdate=!0,p.computeVertexNormals()}}},onex({hero:r,objs:t,lite:e}){let n=t[0],i=new fe;r.add(i),n.scale.setScalar(.92),n.position.set(.95,-.12,-.35),n.rotation.set(0,-.34,-.06);let s=uu("#fff"),o=e?5200:15e3,a=new Float32Array(o*3),l=[[fp,.6],[pp,.24]],c=l.map(([v,x])=>[new cc(new ge(v.toNonIndexed())).build(),x]),h=He(),u=0;for(let[v,x]of c)for(let _=0;_<o*x&&u<o;_++,u++)v.sample(h),a.set([h.x,h.y,h.z],u*3);for(;u<o;u++){let v=Math.random()*6.283,x=[[-1.22,-.8],[-1.22,.8],[1.2,-.8],[1.2,.8]][u%4],_=.37*(Math.random()<.6?1:Math.random());a.set([x[0]+Math.cos(v)*_,.34+Math.sin(v)*_,x[1]+(Math.random()-.5)*.2],u*3)}let d=new ve;d.setAttribute("position",new ke(a,3));let p=new $e({transparent:!0,depthWrite:!1,blending:Li,uniforms:{s:{value:0},k:{value:1},px:{value:e?2.2:2.7},T:{value:0}},vertexShader:"uniform float s,k,px,T;varying float b;void main(){vec3 p=position;float d=p.x-s;float done=smoothstep(.05,-.5,d);b=.26+done*.42+exp(-d*d*26.)*1.6;p+=normal*0.;p.y+=exp(-d*d*30.)*.06*sin(T*9.+p.z*20.);p*=k;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(16./-m.z)*(1.+exp(-d*d*26.)*.7);}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(.16,.52,1.),vec3(.85,.97,1.),clamp(b-.55,0.,1.)),b*(1.-r*1.2));}"}),g=new _s(d,p);g.frustumCulled=!1,i.add(g);let y=new ge(new cn(2.3,1.9),new $e({transparent:!0,depthWrite:!1,side:Oe,blending:Li,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 e=smoothstep(.5,.44,abs(u-.5));float edge=1.-min(1.,min(min(u.x,1.-u.x)*46.,min(u.y,1.-u.y)*38.));gl_FragColor=vec4(.3,.72,1.,(.1+edge*.9)*max(e.x*e.y,edge));}"}));y.rotation.y=Math.PI/2,y.position.y=.85,i.add(y);let m=new fe;for(let v of[1.55,2,2.45]){let x=Se(new ai(v,.009,6,120),new De({color:"#4ea8ff",transparent:!0,opacity:.75-v*.2,toneMapped:!1}),null,!1);x.rotation.x=Math.PI/2,m.add(x)}i.add(m);let f=[[1.62,.72,.72],[-.6,.66,.88],[-1.86,.74,-.4]].map(v=>{let x=Se(new Dn(.06,20,14),new De({color:"#ff8a2a",toneMapped:!1}),v,!1),_=Se(new pr(.1,.125,32),new De({color:"#ff8a2a",transparent:!0,side:Oe,toneMapped:!1}),null,!1);return x.add(_),i.add(x),{m:x,h:_,x:v[0]}});return i.position.set(-.95,-.85,.75),i.scale.setScalar(.84),n.position.y=.12,{spin:.6,sway:.2,tick(v,x){let _=Math.cos(v*.62)*2.35;p.uniforms.s.value=_,p.uniforms.T.value=v,y.position.x=_,i.rotation.y=.62+v*.16,m.rotation.y=-v*.3,f.forEach(({m:w,h:b,x:E})=>{let A=Ir(1-Math.abs(E-_)*.8);b.scale.setScalar(1+((v*1.1+E)%1+1)%1*1.3),b.material.opacity=1-((v*1.1+E)%1+1)%1,b.rotation.y=-i.rotation.y,w.scale.setScalar(.85+A*.7)})}}},otoz({hero:r,objs:t,lite:e}){let n=uu("#1e7fe6"),i=new fe,s=Se(new Nn(1.02,1.06,.13,72),ze({color:"#fff",roughness:.25,clearcoat:1})),o=Se(new ai(1.03,.018,10,96),new De({color:"#2f8ff0",toneMapped:!1}),[0,.045,0],!1);return o.rotation.x=Math.PI/2,i.add(s,o),n.scale.setScalar(.42),n.position.y=.07,i.add(n),i.position.set(-1.22,-1.62,.95),r.add(i),{flat:!0,tick(a){i.rotation.y=a*.45,n.userData.wheels.forEach(l=>l.rotation.z=-a*2)}}},soknak({hero:r,objs:t,g:e,star:n,T:i}){t[0].visible=!1;let s=new fe;r.add(s);let o=1.7/3,a=ze({color:"#0d0f0a",roughness:.5,clearcoat:.4}),l=ze({color:"#c9e21c",roughness:.55}),c=[],h=new Xn(o*.985,o*.985,o*.985,3,.035),u=[[0,1,0],[0,-1,0],[1,0,1],[-1,0,1],[1,2,2],[-1,2,2]],d=[["x",1,"soknak2"],["x",-1,"soknak2"],["y",1,"soknak2"],["y",-1,"soknak"],["z",1,"soknak"],["z",-1,"soknak"]],p={soknak:ze({map:i.soknak,roughness:.6,clearcoat:.3}),soknak2:ze({map:i.soknak2,roughness:.6,clearcoat:.3})};for(let M=-1;M<2;M++)for(let I=-1;I<2;I++)for(let D=-1;D<2;D++){let B=new fe;B.add(Se(h,(M+I+D)%2?a:l));let H={x:M,y:I,z:D};for(let[k,z,J]of d){if(H[k]!==z)continue;let F=new cn(o*.93,o*.93),rt=F.attributes.uv,[gt,Mt]=k==="z"?[M*z,I]:k==="x"?[-D*z,I]:[M,-D*z];for(let zt=0;zt<4;zt++)rt.setXY(zt,(gt+1+.035+rt.getX(zt)*.93)/3,(Mt+1+.035+rt.getY(zt)*.93)/3);let xt=Se(F,p[J]);k==="z"?(xt.position.z=z*(o/2+.001),z<0&&(xt.rotation.y=Math.PI)):k==="x"?(xt.position.x=z*(o/2+.001),xt.rotation.y=z*Math.PI/2):(xt.position.y=z*(o/2+.001),xt.rotation.x=-z*Math.PI/2),B.add(xt)}B.position.set(M*o,I*o,D*o),s.add(B),c.push({q:B,p:He(M,I,D),o:new Ne})}let g=[["y",1,1],["x",1,-1],["z",-1,1],["y",-1,-1]],y=[...g,...g.map(([M,I,D])=>[M,I,-D]).reverse()],m={x:He(1,0,0),y:He(0,1,0),z:He(0,0,1)},f=[],v=c.map(M=>M.p.clone()),x=c.map(()=>new Ne);for(let[M,I,D]of y){f.push([v.map(H=>H.clone()),x.map(H=>H.clone())]);let B=new Ne().setFromAxisAngle(m[M],D*Math.PI/2);v=v.map((H,k)=>Math.round(H[M])!==I?H:(x[k]=B.clone().multiply(x[k]),H.clone().applyQuaternion(B).round()))}let _=Se(n,ze({color:"#11130c",roughness:.3,clearcoat:1}));_.scale.setScalar(4.1),_.position.set(-.2,.15,-2.3),r.add(_);let w=new Ne,b=He(),E=3.2,A=.62,S=E+y.length*A;return{spin:1.5,tick(M,I){let D=M%S-E,B=0,H=0;D>0&&(B=Math.min(y.length-1,Math.floor(D/A)),H=du(Ir((D/A-B)*1.25)));let[k,z,J]=y[B],[F,rt]=f[B];w.setFromAxisAngle(m[k],J*Math.PI/2*H);let gt=1+Math.sin(H*Math.PI)*.07+Math.pow(Math.abs(I),1.5)*1.6;c.forEach((Mt,xt)=>{let zt=Math.round(F[xt][k])===z;b.copy(F[xt]),Mt.q.quaternion.copy(rt[xt]),zt&&(b.applyQuaternion(w),Mt.q.quaternion.premultiply(w)),Mt.q.position.copy(b).multiplyScalar(o*gt)}),_.rotation.z=M*.25}}},async karbaba({hero:r,objs:t,lite:e,base:n}){t[0].visible=!1;let i=await new Do().loadAsync(n+"tex/kb.svg"),s=new fe,o=new fe,a=ze({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.2,roughness:.22,clearcoat:1,clearcoatRoughness:.06}),l=ze({color:"#0aa277",roughness:.35,clearcoat:.8});for(let m of i.paths)for(let f of Do.createShapes(m))o.add(Se(new ns(f,{depth:62,bevelEnabled:!0,bevelSize:1.6,bevelThickness:2.4,bevelSegments:3,curveSegments:e?8:14}),[a,l]));let c=2.75/435.42;o.scale.set(c,-c,c),o.position.set(-2.75/2,257.9*c/2,-31*c),s.add(o),s.position.y=.18,r.add(s),o.traverse(m=>{if(m.isMesh)for(let f of m.material)f.side=Oe});let h=new fe,u=1.95,d=Se(new pr(u-.34,u+.34,120),ze({color:"#0d1a16",roughness:.85,side:Oe}));d.rotation.x=-Math.PI/2,h.add(d);let p=new pn(new cn(.2,.035),new De({color:"#fff",toneMapped:!1}),26),g=new tn;for(let m=0;m<26;m++){let f=m/26*6.2832;g.position.set(Math.cos(f)*u,.006,Math.sin(f)*u),g.rotation.set(-Math.PI/2,0,-f+Math.PI/2),g.updateMatrix(),p.setMatrixAt(m,g.matrix)}h.add(p);for(let m of[u-.345,u+.345]){let f=Se(new ai(m,.014,8,140),new De({color:"#ffcf24",toneMapped:!1}),null,!1);f.rotation.x=Math.PI/2,h.add(f)}h.position.y=-.92,r.add(h);let y=["#ffffff","#ffcf24","#e5352b"].slice(0,e?2:3).map((m,f)=>{let v=uu(m);return v.scale.setScalar(.25),h.add(v),{x:v,o:f*2.0944}});return{spin:1.1,sway:.3,pitch:.2,tick(m){for(let{x:f,o:v}of y){let x=-m*.62+v;f.position.set(Math.cos(x)*u,0,Math.sin(x)*u),f.rotation.y=-x+Math.PI/2,f.userData.wheels.forEach(_=>_.rotation.z=-m*7)}s.rotation.y=Math.sin(m*.5)*.18}}}};var gp=(r,t)=>new pt(r,t),ki=(r,t=72)=>{r[0][1]>r.at(-1)[1]&&(r=[...r].reverse());let e=new Ci(r.map(n=>gp(n[0],n[1])),t);return e.computeVertexNormals(),e},Hi=(r,t=.06,e=5)=>{let n=[r[0]];for(let i=1;i<r.length-1;i++){let[s,o,a]=[r[i-1],r[i],r[i+1]].map(p=>gp(...p)),l=s.clone().sub(o),c=a.clone().sub(o),h=Math.min(t,l.length()/2.1,c.length()/2.1),u=o.clone().add(l.setLength(h)),d=o.clone().add(c.setLength(h));for(let p=0;p<=e;p++){let g=p/e;n.push([(1-g)*(1-g)*u.x+2*g*(1-g)*o.x+g*g*d.x,(1-g)*(1-g)*u.y+2*g*(1-g)*o.y+g*g*d.y])}}return n.push(r.at(-1)),n},Me=r=>new li({roughness:.45,metalness:0,envMapIntensity:1,...r}),Ve=(r,t,e=!0)=>{let n=new ge(r,t);return n.castShadow=e,n.receiveShadow=!0,n},On=(()=>{let r={},t=(o,a,l,c=1,h=1)=>{let u=l,d=()=>(u=u*16807%2147483647)/2147483647,p=new Float32Array(o*o),g=1,y=0;for(let m=0;m<a;m++){let f=Math.min(o,4<<m),v=Math.max(2,Math.round(f*c)),x=Math.max(2,Math.round(f*h)),_=Float32Array.from({length:v*x},d);for(let w=0;w<o;w++)for(let b=0;b<o;b++){let E=b/o*v,A=w/o*x,S=E|0,M=A|0,I=E-S,D=A-M,B=I*I*(3-2*I),H=D*D*(3-2*D),k=(z,J)=>_[J%x*v+z%v];p[w*o+b]+=g*((k(S,M)*(1-B)+k(S+1,M)*B)*(1-H)+(k(S,M+1)*(1-B)+k(S+1,M+1)*B)*H)}y+=g,g*=.62}return p.map(m=>m/y)},e=(o,a,l)=>{let c=document.createElement("canvas");c.width=c.height=o;let h=c.getContext("2d"),u=h.createImageData(o,o);for(let p=0;p<o*o;p++){let[g,y,m]=a(p%o,p/o|0);u.data.set([g,y,m,255],p*4)}h.putImageData(u,0,0);let d=new Ms(c);return d.wrapS=d.wrapT=er,d.repeat.set(...l),d.anisotropy=8,d},n=(o,a,l,c)=>e(a,(h,u)=>{let d=(m,f)=>o[(f+a)%a*a+(m+a)%a],p=(d(h-1,u)-d(h+1,u))*l,g=(d(h,u-1)-d(h,u+1))*l,y=Math.hypot(p,g,1);return[(p/y*.5+.5)*255,(g/y*.5+.5)*255,(1/y*.5+.5)*255]},c),i=(o,a,l,c,h)=>e(a,(u,d)=>{let p=(l+(c-l)*Math.min(1,Math.max(0,(o[d*a+u]-.3)*2.4)))*255;return[p,p,p]},h),s={paper:()=>{let o=t(256,7,11);return{normalMap:n(o,256,7,[3,3]),roughnessMap:i(o,256,.86,1,[3,3])}},kraft:()=>{let o=t(256,7,5,.35,2.4);return{normalMap:n(o,256,5,[2,2]),roughnessMap:i(o,256,.8,1,[2,2])}},powder:()=>({normalMap:n(t(256,7,23),256,9,[7,5])}),leather:()=>({normalMap:n(t(256,6,31),256,4.5,[9,3])}),smudge:()=>({roughnessMap:i(t(256,5,43),256,.55,1,[1.4,1.4])}),brushed:()=>({normalMap:n(t(256,6,57,.06,9),256,2.2,[1,1])})};return o=>r[o]??=s[o]()})();async function yp(r,t){let e=new xo,n=["swigs","mawke","chol","aureh","karbaba","soknak","soknak2","phone0","phone1","phone2","phone3","phoneback","otozcup","otoz-home","otoz-sparky-speaking","otoz-sparky-welcome","otoz-listing","sparky"],i={};return await Promise.all(n.map(s=>e.loadAsync(`${r}${s}.webp`).then(o=>{o.colorSpace=en,o.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),i[s]=o}))),i}var hc=(r,t,e,n=.5,i={})=>{let s=i.arc??Math.PI*2;delete i.arc;let o=new Nn(r,r,t,96,1,!0,-s*n,s),a=Me({map:e,roughness:.5,clearcoat:.35,clearcoatRoughness:.35,...On("smudge"),...i});return Ve(o,a)};function xp(r,{lite:t=!1}={}){let e={};e.swigs=()=>{let l=new fe,c=Hi([[0,-1.62],[.4,-1.62],[.55,-1.5],[.55,-1.02],[.52,-.98],[.55,-.94],[.55,-.62],[.535,-.6],[.535,.12],[.55,.14],[.55,.5],[.5,.82],[.3,1.12],[.22,1.24],[.22,1.36],[0,1.36]],.07),h=Me(t?{color:"#dff1f8",transparent:!0,opacity:.34,roughness:.04,clearcoat:1,envMapIntensity:1.5,depthWrite:!1}:{color:"#ffffff",roughness:.03,transmission:1,thickness:.5,ior:1.33,attenuationColor:new qt("#cfeaf6"),attenuationDistance:3.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.35}),u=Ve(ki(c),h);u.renderOrder=2,l.add(u);let d=new ge(ki(Hi([[0,-1.56],[.38,-1.56],[.5,-1.45],[.5,.45],[.46,.74],[.36,.9],[0,.9]],.07)),Me({color:"#bfe6f5",transparent:!0,opacity:.2,roughness:.02,depthWrite:!1,envMapIntensity:.7}));d.renderOrder=1,l.add(d);{let y=913,m=()=>(y=y*16807%2147483647)/2147483647,f=t?90:230,v=new pn(i,Me({color:"#f4fcff",roughness:.03,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:2.4,depthWrite:!1}),f),x=new he,_=new Ne,w=new W(0,1,0);for(let b=0;b<f;b++){let E=m()*6.283,A=m()<.45,S=A?-1.45+m()*.8:.16+m()*.42,M=.008+Math.pow(m(),3)*.03,I=.549;_.setFromUnitVectors(w,new W(Math.cos(E),0,Math.sin(E))),x.compose(new W(Math.cos(E)*I,S,Math.sin(E)*I),_,new W(M,M*.55,M*(1+m()*.7))),v.setMatrixAt(b,x)}v.renderOrder=4,l.add(v)}let p=hc(.553,.7,r.swigs,.13);p.position.y=-.24,p.renderOrder=3,l.add(p);let g=Ve(ki(Hi([[0,1.62],[.25,1.62],[.25,1.3],[.2,1.3]],.04)),Me({color:"#121212",roughness:.42,clearcoat:.3,...On("leather"),normalScale:new pt(.25,.25)}));l.add(g);for(let y=0;y<36;y++){let m=y/36*Math.PI*2,f=Ve(s,g.material,!1);f.position.set(Math.cos(m)*.252,1.44,Math.sin(m)*.252),f.rotation.y=-m,l.add(f)}return l.userData={shape:["cyl",.56,3.24],href:"work/swigs-water.html",name:"SWIGS"},l};let n=new Ri(.078,.2,6,16),i=new Dn(1,10,8,0,6.284,0,1.75),s=new ln(.012,.24,.016),o=new ln(.016,.36,.026),a=(l,c,h,u)=>()=>{let d=new fe,p=Hi([[0,-1.2],[.7,-1.2],[.8,-1.08],[.8,.72],[.72,.86],[.6,.86]],.12),g=Ve(ki(p),Me(t?{color:"#7a3208",transparent:!0,opacity:.62,roughness:.06,clearcoat:1,envMapIntensity:1.5,depthWrite:!1}:{color:"#ffffff",roughness:.05,transmission:1,thickness:.35,ior:1.5,attenuationColor:new qt("#a8480c"),attenuationDistance:.34,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.3}));g.renderOrder=2,d.add(g);let y=77,m=()=>(y=y*16807%2147483647)/2147483647,f=t?60:120,v=new pn(n,Me({color:"#eadfc4",roughness:.34,clearcoat:.8,clearcoatRoughness:.15}),f),x=new he,_=new Ne,w=new Ye;for(let k=0;k<f;k++){let z=k<f*.62,J=z?-1.08+m()*.26:.5+m()*.24,F=m()*6.283,rt=Math.sqrt(m())*.64;w.set(Math.PI/2+(m()-.5)*.9,m()*6.28,m()*6.28),_.setFromEuler(w),x.compose(new W(Math.cos(F)*rt,J,Math.sin(F)*rt),_,new W(1,1,1)),v.setMatrixAt(k,x)}v.receiveShadow=!0,d.add(v);let b=new ge(new Nn(.6,.6,1.35,40),Me({color:"#5a2a0c",roughness:.8}));b.position.y=-.15,d.add(b);let E=hc(.808,1.5,l,.5,{arc:5.44});E.position.y=-.09,E.renderOrder=3,d.add(E);let A=Me({color:"#121211",side:Oe,roughness:.46,clearcoat:.25,clearcoatRoughness:.5,...On("leather"),normalScale:new pt(.35,.35)}),S=new fe;d.add(S),S.add(Ve(ki(Hi([[0,1.32],[.78,1.32],[.8,1.28],[.8,.84],[.74,.84]],.05)),A));let M=80,I=new pn(o,A,M),D=new he,B=new Ne,H=new W(0,1,0);for(let k=0;k<M;k++){let z=k/M*Math.PI*2;B.setFromAxisAngle(H,-z),D.compose(new W(Math.cos(z)*.802,1.06,Math.sin(z)*.802),B,new W(1,1,1)),I.setMatrixAt(k,D)}return S.add(I),d.userData={shape:["cyl",.81,2.52],href:h,name:u,lid:S},d};return e.mawke=a(r.mawke,"#3a1a08","work/mawke.html","MAWK\xC9 Butyrate"),e.chol=a(r.chol,"#3a1408","work/mawke.html","MAWK\xC9 Cholesterol"),e.aureh=()=>{let l=new fe,c=1.72,h=2.12,u=.74,d=new nn,p=new pt(.55,.55),g=Me({color:"#e9e0cf",...On("paper"),normalScale:p}),y=Me({map:r.aureh,...On("paper"),normalScale:p}),m=Me({color:"#cfc4ae",side:sn,...On("kraft")}),f=new ln(c,h,u,2,8,2),v=f.attributes.position;for(let b=0;b<v.count;b++){let E=v.getX(b),A=v.getY(b),S=v.getZ(b);Math.abs(S)<.01&&Math.abs(Math.abs(E)-c/2)<.01&&v.setX(b,E*(1-.1*(A/h+.5))),A>0&&v.setZ(b,S*(1-.12*(A/h+0)))}f.computeVertexNormals();let x=new De({visible:!1});l.add(Ve(f,[g,g,x,g,y,y]));let _=new ge(f.clone().scale(.985,.985,.97),[m,m,x,m,m,m]);l.add(_);let w=Me({color:"#2a2622",roughness:.95,...On("powder"),normalScale:new pt(1.4,1.4)});for(let b of[-1,1]){let E=new bs([[-.42,.9],[-.42,1.08],[-.34,1.5],[0,1.72],[.34,1.5],[.42,1.08],[.42,.9]].map(([A,S])=>new W(A,S,b*(.34+(S>1.1?.06:0)))));l.add(Ve(new mr(E,48,.032,10),w));for(let A of[-.42,.42]){let S=Ve(new ai(.055,.018,8,20),Me({color:"#b99a62",metalness:1,roughness:.3}),!1);S.position.set(A,.9,b*.345),l.add(S)}}return l.userData={shape:["box",c,h,u],href:"work/aureh-skincare.html",name:"AUR\xC9H"},l},e.onex=(l={})=>{let c=new fe,h=1.34,u=2.8;c.add(Ve(new Xn(h,u,.17,6,.082),Me({color:l.frame||"#24377a",metalness:1,roughness:.3,clearcoat:.4,...On("brushed"),normalScale:new pt(.25,.25)})));let d=(v,x,_)=>{let w=new nn,b=-v/2,E=-x/2;w.moveTo(b+_,E),w.lineTo(b+v-_,E),w.quadraticCurveTo(b+v,E,b+v,E+_),w.lineTo(b+v,E+x-_),w.quadraticCurveTo(b+v,E+x,b+v-_,E+x),w.lineTo(b+_,E+x),w.quadraticCurveTo(b,E+x,b,E+x-_),w.lineTo(b,E+_),w.quadraticCurveTo(b,E,b+_,E);let A=new po(w,16),S=A.attributes.uv;for(let M=0;M<S.count;M++)S.setXY(M,(S.getX(M)+v/2)/v,(S.getY(M)+x/2)/x);return A},p=Ve(d(h-.05,u-.05,.17),Me({color:"#050608",roughness:.2,clearcoat:1}),!1);p.position.z=.0862,c.add(p);let g=new ge(d(h-.12,u-.12,.15),new De({map:r.phone0,toneMapped:!1}));g.position.z=.0885,c.add(g),c.userData.screen=g.material;let y=new ge(d(h-.05,u-.05,.17),Me({color:"#000",transparent:!0,opacity:.07,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}));y.position.z=.0905,c.add(y);let m=Ve(d(h-.06,u-.06,.17),Me({map:r.phoneback,roughness:.3,clearcoat:.8}),!1);m.rotation.y=Math.PI,m.position.z=-.0865,c.add(m);let f=Ve(new Xn(.52,.52,.06,4,.03),Me({color:"#16224c",metalness:.6,roughness:.3}),!1);f.position.set(.32,1.02,-.1),c.add(f);for(let[v,x]of[[-.12,.12],[.12,-.12]]){let _=Ve(new Nn(.095,.095,.06,32),Me({color:"#050609",roughness:.08,clearcoat:1}),!1);_.rotation.x=Math.PI/2,_.position.set(.32+v,1.02+x,-.13),c.add(_)}return Object.assign(c.userData,{shape:["box",h,u,.2],href:"work/onex.html",name:"OneX"}),c},e.karbaba=()=>{let l=new fe,c=Me({color:"#fbfaf7",roughness:.3,clearcoat:1,clearcoatRoughness:.05,...On("smudge")});l.add(Ve(ki(Hi([[0,-.92],[.68,-.92],[.76,-.82],[.76,.9],[.73,.94],[.69,.9],[.69,-.74],[0,-.78]],.04)),c));let h=hc(.7625,1.5,r.karbaba,.25,{roughness:.2,clearcoat:1,clearcoatRoughness:.06});h.position.y=.04,l.add(h);let u=new bs([[.72,.56],[1.02,.6],[1.26,.36],[1.28,-.06],[1.08,-.42],[.72,-.5]].map(([g,y])=>new W(g,y,0))),d=Ve(new mr(u,60,.115,18),c);l.add(d);let p=new ge(new io(.69,48),Me({color:"#3b1d0c",roughness:.08,clearcoat:1}));return p.rotation.x=-Math.PI/2,p.position.y=.66,l.add(p),l.userData={shape:["cyl",.8,1.88],href:"work/karbaba.html",name:"KarBaba"},l},e.soknak=()=>{let l=new fe,c=new pt(.4,.4),h=Me({map:r.soknak,...On("paper"),normalScale:c,clearcoat:.15}),u=Me({map:r.soknak2,...On("paper"),normalScale:c,clearcoat:.15});return l.add(Ve(new Xn(1.66,1.66,1.66,4,.05),[u,u,u,h,h,h])),l.userData={shape:["box",1.66,1.66,1.66],href:"work/soknak-media.html",name:"SOKNAK"},l},e.otoz=()=>{let l=new fe,c=On("powder");l.add(Ve(ki(Hi([[0,-1.4],[.6,-1.4],[.66,-1.32],[.66,.72],[.6,.9],[.44,1.06],[0,1.06]],.09)),Me({color:"#cde5f6",roughness:.6,metalness:.1,...c,normalScale:new pt(.13,.13)})));let h=hc(.6625,1.95,r.otozcup,.25,{roughness:.6,clearcoat:0,...c,normalScale:new pt(.13,.13)});h.position.y=-.29,l.add(h);let u=Me({color:"#d9dde2",metalness:1,roughness:.24,...On("brushed"),normalScale:new pt(.5,.5)});l.add(Ve(ki(Hi([[0,1.52],[.46,1.52],[.48,1.46],[.48,1.08],[.44,1.05]],.05)),u)),l.add(Ve(ki(Hi([[0,-1.46],[.62,-1.46],[.64,-1.38],[.6,-1.36]],.03)),u));let d=Ve(new ai(.3,.05,12,40,Math.PI),u);return d.position.y=1.5,l.add(d),l.userData={shape:["cyl",.67,3],href:"work/otoz-ai.html",name:"Otoz.ai"},l},e.sparky=()=>{let l=new fe,c=e.onex({frame:"#c9ced6"}),h=c.userData.screen;h.map=r["otoz-home"],c.scale.setScalar(1.36),c.position.set(1.02,.02,-.35),c.rotation.set(0,-.2,.03),l.add(c),l.userData0=c;let u=r.sparky,d=40,p=8,g=Math.ceil(d/p);u.repeat.set(1/p,1/g),u.generateMipmaps=!1,u.minFilter=Sn;let y=u.image.width/p/(u.image.height/g),m=2.75,f=new ge(new cn(m*y,m),new De({map:u,transparent:!0,toneMapped:!1,depthWrite:!1}));return f.position.set(-1.2,.42,.75),f.renderOrder=6,l.add(f),l.userData={shape:["box",3,3,1],href:"work/otoz-ai.html",name:"Sparky",screen:h,screens:["otoz-home","otoz-sparky-welcome","otoz-sparky-speaking","otoz-listing"],flip:f,tick(v){let x=Math.floor(v*15)%d;u.offset.set(x%p/p,1-(Math.floor(x/p)+1)/g),f.position.y=.42+Math.sin(v*1.6)*.09}},l},e}async function vp(r,t=""){if(!location.hash.includes("bake"))try{let a=await fetch(t+"tex/env.bin");if(!a.ok)throw 0;let l=new Uint16Array(await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c=new cr(l,384,512,En,as,Rs);if(l.length!==384*512*4)throw 0;return c.minFilter=c.magFilter=Sn,c.generateMipmaps=!1,c.colorSpace=Si,c.needsUpdate=!0,c}catch{}let e=new Ai;e.background=new qt("#5b5b5b");let n=(a,l,c,h,u,d,p="#fff")=>{let g=new ge(new cn(a,l),new De({color:new qt(p).multiplyScalar(d),side:Oe}));g.position.set(c,h,u),g.lookAt(0,0,0),e.add(g)};n(9,6,0,9,2,7),n(3.2,9,-9,2,4,6),n(1.2,9,9,2,3,9),n(7,2,3,1,10,2.2),n(1,8,6,0,-8,5),n(12,12,0,-9,0,.7,"#d8d8d8");let i=new wr(r),s=i.fromScene(e,.025,.1,100,{size:128}),o=s.texture;return location.hash.includes("bake")&&(window.__env=s),i.dispose(),o}var dc=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),uc=(r,t,e)=>(e=dc((e-r)/(t-r)),e*e*(3-2*e)),fu=(r,t,e)=>r+(t-r)*e,pu={black:{glow:"#4a4d57",mid:"#1c1d22",edge:"#060607",rim:"#dfe6ff",name:"#f5f3ee"},green:{glow:"#1c9a6c",mid:"#0a4a35",edge:"#03130e",rim:"#c9ffe6",name:"#f1f7ee"},blue:{glow:"#2f6bff",mid:"#10277a",edge:"#040a22",rim:"#cfe0ff",name:"#f2f5ff"}},Vi=[{id:"swigs",bg:"#a9d9ec",fg:"#101010",objs:["swigs"],tilt:-.12,scale:1.24,fx:"drops"},{id:"mawke",bg:"#c3d3b8",fg:"#101010",objs:["mawke","chol"],tilt:0,scale:1.12,fx:"caps"},{id:"aureh",bg:"#5c5a36",fg:"#ffffff",objs:["aureh"],tilt:0,scale:1.12,fx:"pearls"},{id:"onex",bg:"#0b1b63",fg:"#ffffff",objs:["onex"],tilt:0,scale:1.1,fx:"scan"},{id:"otoz",bg:"#bfe0fb",fg:"#0e2136",objs:["sparky"],tilt:0,scale:1.1,fx:"pixels"},{id:"soknak",bg:"#d5e32a",fg:"#101010",objs:["soknak"],tilt:.22,scale:1.42,fx:"stars"},{id:"karbaba",bg:"#037a5b",fg:"#ffffff",objs:["karbaba"],tilt:.03,scale:1.14,fx:"pins"}];async function _p(r,{base:t="",films:e={},hero:n="black",onProgress:i=()=>{}}={}){let s=matchMedia("(pointer: coarse)").matches,o=innerWidth<800,a=s||o,l=a||(navigator.hardwareConcurrency||8)<8||(navigator.deviceMemory||8)<8,c=()=>new Promise(lt=>setTimeout(lt,0)),h=new Sr({canvas:r,antialias:!0,powerPreference:"high-performance"});h.debug.checkShaderErrors=!1;let u=Math.min(devicePixelRatio,a?1.4:l?1:1.4);h.setPixelRatio(u),h.toneMapping=ja,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=Va;let d=new Ai,p=pu[n]||pu.black,g=new qt(p.edge);d.background=g,d.environment=await vp(h,t),d.environmentIntensity=.95;let y=new Qe(28,1,.1,80),m=new Es("#fff",2.1);m.position.set(-5,10,7),m.castShadow=!0,m.shadow.mapSize.set(a?1024:2048,a?1024:2048),m.shadow.radius=7,m.shadow.blurSamples=16,m.shadow.bias=-4e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:32}),d.add(m,m.target);let f=new Es(p.rim,5),v=new Es(p.rim,4.2);f.position.set(-9,3,-7),v.position.set(9,4,-6),d.add(f,v);let x={a:{value:new qt(p.glow)},b:{value:new qt(p.mid)},c:{value:new qt(p.edge)},ar:{value:1},k:{value:1},to:{value:g},m:{value:new pt}},_=new ge(new cn(2,2),new $e({depthTest:!1,depthWrite:!1,uniforms:x,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b,c,to;uniform float ar,k;uniform vec2 m;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=(u-vec2(.5+m.x*.05,.40+m.y*.04))*vec2(min(ar,1.9),1.35);float d=length(p);vec3 g=mix(a,b,smoothstep(0.,.62,d));g=mix(g,c,smoothstep(.38,1.18,d));g=mix(to,g,k);gl_FragColor=vec4(g,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(h(gl_FragCoord.xy)-.5)/200.;}`}));_.frustumCulled=!1,_.renderOrder=-20,d.add(_);let w=await yp(t+"tex/",h);i(.6);let b=xp(w,{lite:!0}),E={},A=new Proxy(b,{get:(lt,mt)=>()=>{let ot=E[mt];if(!ot){let ne=lt[mt](),ae=ne.userData;ne.userData={},ot=E[mt]={m:ne,ud:ae}}let te=ot.m.clone(!0);return te.userData={...ot.ud},te}});await c();let S=new fe;d.add(S);let M=new ac({gravity:new P(0,-15,0),allowSleep:!0});M.broadphase=new Zl(M),M.solver.iterations=14,M.defaultContactMaterial.friction=.35,M.defaultContactMaterial.restitution=.18,M.defaultContactMaterial.contactEquationStiffness=5e6,M.defaultContactMaterial.contactEquationRelaxation=4;let I=-2.72,D=6,B=3.7,H=(lt,mt,ot,te,ne)=>{let ae=new ie({type:ie.STATIC,shape:new rc});return ae.position.set(lt,mt,ot),te&&ae.quaternion.setFromAxisAngle(new P(...te),ne),M.addBody(ae),ae},k=H(0,I,0,[1,0,0],-Math.PI/2),z=H(-6,0,0,[0,1,0],Math.PI/2),J=H(6,0,0,[0,1,0],-Math.PI/2);H(0,0,-1.9),H(0,0,2.1,[0,1,0],Math.PI);let F=new ge(new cn(60,24),new mo({opacity:.55}));F.rotation.x=-Math.PI/2,F.position.y=I,F.receiveShadow=!0,S.add(F);let gt=(a||innerWidth/innerHeight<1.25?["aureh","mawke","swigs","otoz","soknak","karbaba","chol","onex"]:["aureh","mawke","swigs","soknak","otoz","karbaba","chol","onex","swigs","aureh","soknak","otoz","karbaba","mawke"]).map(lt=>{let mt=A[lt](),[ot,te,ne,ae]=mt.userData.shape,Ee=new ie({mass:1,angularDamping:.35,linearDamping:.05,allowSleep:!0,sleepSpeedLimit:.18,sleepTimeLimit:.6});return Ee.addShape(ot==="cyl"?new sc(te,te,ne,16):new Lo(new P(te/2,ne/2,ae/2))),M.addBody(Ee),S.add(mt),mt.traverse(be=>be.userData.item=mt),mt.userData.body=Ee,{m:mt,b:Ee,n:lt}}),Mt=!1,xt=(lt=0)=>{let mt=a?3:5;gt.forEach(({b:ot},te)=>{ot.wakeUp(),ot.allowSleep=!0,ot.collisionFilterMask=-1,ot.position.set(((te+lt)%mt-(mt-1)/2)*(D*1.5/mt)+(Math.random()-.5)*.5,4.6+Math.floor(te/mt)*3.4+Math.random(),te%2?-.6:.7),ot.quaternion.setFromEuler((Math.random()-.5)*1.1,(Math.random()-.5)*.9,(Math.random()-.5)*1.3),ot.velocity.set(0,-3,0),ot.angularVelocity.set((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*3)}),k.collisionResponse=!0,zt=!1,Mt=!0},zt=!1,Y=()=>{zt||(zt=!0,k.collisionResponse=!1,gt.forEach(({b:lt})=>{lt.wakeUp(),lt.allowSleep=!1,lt.collisionFilterMask=0,lt.velocity.y-=1+Math.random()*2,lt.angularVelocity.x+=(Math.random()-.5)*4}))};await Promise.race([document.fonts.load('700 200px "Host Grotesk"'),new Promise(lt=>setTimeout(lt,2500))]);let V=lt=>{let mt=document.createElement("canvas"),ot=mt.getContext("2d"),te=lt.length>1?430:400,ne=`700 ${te}px "Host Grotesk",Arial,sans-serif`;ot.font=ne;try{ot.letterSpacing="-18px"}catch{}let ae=Math.max(...lt.map(Ce=>ot.measureText(Ce).width));mt.width=ae+40,mt.height=te*(lt.length*.84+.2),ot.font=ne;try{ot.letterSpacing="-18px"}catch{}ot.fillStyle="#fff",lt.forEach((Ce,$t)=>ot.fillText(Ce,20,te*(.8+$t*.84)));let Ee=new Ms(mt);Ee.anisotropy=8;let be=new ge(new cn(mt.width/mt.height,1),new De({map:Ee,color:p.name,transparent:!0,depthWrite:!1,toneMapped:!1}));return be.userData.r=mt.width/mt.height,be},C=V(["Noor Ahmad"]),R=V(["Noor","Ahmad"]);for(let lt of[C,R])lt.position.z=-3.2,lt.renderOrder=-1,d.add(lt);let nt=(()=>{let lt=new nn;for(let ot=0;ot<6;ot++){let te=ot*Math.PI/3,ne=(Ce,$t)=>[Math.cos(te)*Ce-Math.sin(te)*$t,Math.sin(te)*Ce+Math.cos(te)*$t],ae=te+Math.PI/6,Ee=[Math.cos(ae)*.085,Math.sin(ae)*.085],be=[ne(.34,-.095),ne(.34,.095)];ot?lt.lineTo(...be[0]):lt.moveTo(...be[0]),lt.lineTo(...be[1]),lt.lineTo(...Ee)}lt.closePath();let mt=new ns(lt,{depth:.1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3});return mt.center(),mt})(),ft={drops:[new Dn(.15,28,20),{color:"#eafaff",roughness:.02,clearcoat:1,transparent:!0,opacity:.42,envMapIntensity:2}],caps:[new Ri(.115,.3,8,24),{color:"#f3ecd9",roughness:.32,clearcoat:.7}],pearls:[new Dn(.2,32,24),{color:"#d8752a",roughness:.12,clearcoat:1}],scan:[new Dn(.05,16,12),{color:"#57b6ff",emissive:"#2a8cff",emissiveIntensity:1.4,roughness:.3}],pixels:[new ln(.2,.2,.2),{color:"#2f8ff0",roughness:.22,clearcoat:1}],stars:[nt,{color:"#0c0e0a",roughness:.35,clearcoat:.8}],pins:[new Ci([[0,-.24],[.03,-.2],[.1,-.05],[.15,.08],[.13,.18],[.07,.235],[0,.25]].map(lt=>new pt(...lt)),28),{color:"#ffffff",roughness:.25,clearcoat:1}]},K=(lt=>()=>(lt=lt*16807%2147483647)/2147483647)(71),_t=await Promise.all(Vi.map(async lt=>{if(e[lt.id]){let se=new fe;return se.visible=!1,d.add(se),{g:se,film:!0,c:lt,col:new qt(lt.bg)}}let mt=new fe;mt.visible=!1,d.add(mt);let ot=new fe;mt.add(ot);let te=lt.objs.map(se=>{let ce=A[se]();return ot.add(ce),(se==="onex"||se==="sparky")&&(mt.userData.phone=ce),ce});ot.scale.setScalar(lt.scale);let ne=await mp[lt.id]({hero:ot,objs:te,g:mt,lite:a,star:nt,T:w,base:t}),ae=a?10:16,[Ee,be]=ft[lt.fx],Ce=new pn(Ee,new li(be),ae);Ce.castShadow=lt.fx!=="drops",Ce.frustumCulled=!1,mt.add(Ce);let $t=Array.from({length:ae},()=>({x:(K()-.5)*13,y:(K()-.5)*10,z:-3.2+K()*6.4,s:.55+K()*1.5,r:[K()*6,K()*6,K()*6],w:.2+K()*.7,k:.75+K()*.9})).map(se=>(!o&&se.x<.6&&se.y<1.3&&(se.y=1.5+K()*3.6),o&&se.y<-.4&&(se.y=-.2+K()*2.6),se));return{g:mt,hero:ot,I:Ce,P:$t,c:lt,set:ne,col:new qt(lt.bg)}})),At=new he,O=new Ne,X=new Ye,Z=new W,it=new W,et=new qt(p.edge),G=lt=>{let mt=pu[lt];if(mt){et.set(mt.edge),x.a.value.set(mt.glow),x.b.value.set(mt.mid),x.c.value.set(mt.edge),f.color.set(mt.rim),v.color.set(mt.rim);for(let ot of[C,R])ot.material.color.set(mt.name)}},N={x:0,y:0,sx:0,sy:0,on:!1},ht=new _o,wt=new ie({type:ie.KINEMATIC,shape:new ic(.62)});wt.position.set(0,50,0),M.addBody(wt);let kt=new Gn(new W(0,0,1),-.5),U=new W,T=new ie({mass:0,type:ie.KINEMATIC});T.collisionFilterGroup=0,M.addBody(T);let tt=null,at=null,bt=0,ut=0,Ot=null,Tt=lt=>{let mt=lt.clientX/innerWidth*2-1,ot=1-lt.clientY/innerHeight*2;ut+=Math.abs(mt-N.x)+Math.abs(ot-N.y),N.x=mt,N.y=ot,N.on=!0},Bt=()=>{ht.setFromCamera(N,y);let lt=ht.intersectObjects(gt.map(mt=>mt.m),!0).find(mt=>mt.object.userData.item);return lt&&{m:lt.object.userData.item,p:lt.point}},Ct="hero",St,Lt=()=>Ct==="hero"&&!zt;addEventListener("pointermove",lt=>{if(Tt(lt),lt.pointerType==="mouse"&&!at){let mt=lt.target,ot=mt===r||mt.closest?.("[data-through]"),te=Lt()&&ot?Bt():null,ne=te?te.m.userData:null;ne!==Ot&&(Ot=ne,St.onHover?.(ne))}},{passive:!0}),addEventListener("pointerdown",lt=>{if(lt.pointerType!=="mouse"||lt.button||(Tt(lt),ut=0,bt=performance.now(),!Lt()||lt.target.closest?.("a,button,input")))return;let mt=Bt();if(!mt)return;at=mt.m;let ot=at.userData.body;ot.wakeUp(),kt.constant=-mt.p.z;let te=ot.pointToLocalFrame(new P(mt.p.x,mt.p.y,mt.p.z));T.position.set(mt.p.x,mt.p.y,mt.p.z),tt=new Ql(ot,te,T,new P,60),M.addConstraint(tt),ot.angularDamping=.9,document.documentElement.classList.add("grab"),lt.preventDefault()}),addEventListener("pointerup",()=>{if(!at)return;let lt=at,mt=lt.userData.body;M.removeConstraint(tt),tt=at=null,mt.angularDamping=.35,mt.velocity.scale(.8,mt.velocity),document.documentElement.classList.remove("grab"),ut<.02&&performance.now()-bt<350&&St.onOpen?.(lt.userData)});let Xt=null;addEventListener("touchstart",lt=>{let mt=lt.touches[0];Xt={x:mt.clientX,y:mt.clientY,t:performance.now()}},{passive:!0}),addEventListener("touchend",lt=>{let mt=lt.changedTouches[0];if(!Xt||!Lt()||performance.now()-Xt.t>300||Math.hypot(mt.clientX-Xt.x,mt.clientY-Xt.y)>8||lt.target.closest?.("a,button"))return;N.x=mt.clientX/innerWidth*2-1,N.y=1-mt.clientY/innerHeight*2;let ot=Bt();ot&&St.onOpen?.(ot.m.userData)});let Gt=()=>{let lt=innerWidth,mt=r.clientHeight||innerHeight;h.setSize(lt,mt,!1),y.aspect=lt/mt;let ot=y.aspect<.75?19:y.aspect<1.2?17:15.5;y.userData.z=ot,y.position.set(0,.5,ot),y.lookAt(0,-.05,0),y.updateProjectionMatrix(),B=Math.tan(y.fov*Math.PI/360)*ot,D=B*y.aspect,z.position.x=-D+.1,J.position.x=D-.1;let te=y.aspect<.95;C.visible=!te,R.visible=te;let ne=(ot+3.2)/ot,ae=te?R:C,Ee=D*2*ne*(te?.9:.94),be=Ee/ae.userData.r;ae.scale.set(be,be,1),ae.position.y=te?B*ne*.36:B*ne*.26};Gt(),addEventListener("resize",Gt);let Pt=0,Zt=16,$=performance.now(),Rt=0,It=performance.now(),Nt=0,q=-1,j=0,vt=!0,yt=-1,Ut={heroOut:0,q:-1,cover:!1};St={state:Ut,drop:xt,resize:Gt,setHero:G,CHAPTERS:Vi,renderer:h,get ready(){return Mt},frame(lt){let mt=Math.min(.05,(lt-It)/1e3);if(It=lt,Ut.cover)return;Nt+=mt,N.sx=fu(N.sx,N.x,1-Math.exp(-5*mt)),N.sy=fu(N.sy,N.y,1-Math.exp(-5*mt));let ot=Ut.q>-.62?"show":"hero";if(ot!==Ct&&(ot==="hero"&&zt&&xt(1),Ct=ot),(Ct==="hero"&&Ut.heroOut>.3||Ct==="show")&&Y(),Ct==="hero"&&zt&&Ut.heroOut<.12&&xt(1),S.visible=Ct!=="show"||gt.some($t=>$t.b.position.y>-9),S.visible){ht.setFromCamera(N,y),at&&ht.ray.intersectPlane(kt,U)&&T.position.set(dc(U.x,-D+.4,D-.4),Math.max(U.y,I+.4),dc(U.z,-1,1.4)),kt.constant=at?kt.constant:-.5,!a&&N.on&&!at&&Lt()&&ht.ray.intersectPlane(kt,U)?(wt.velocity.set((U.x-wt.position.x)*6,(U.y-wt.position.y)*6,(U.z-wt.position.z)*6),wt.position.y>20&&wt.position.set(U.x,U.y,U.z),wt.velocity.length()>.6&&gt.forEach(({b:ce})=>{ce.position.distanceTo(wt.position)<2.6&&ce.wakeUp()})):wt.position.y<20&&(wt.position.set(0,50,0),wt.velocity.set(0,0,0)),M.step(1/60,mt,3);for(let{m:se,b:ce}of gt)se.position.copy(ce.position),se.quaternion.copy(ce.quaternion),se.visible=ce.position.y>-14,ce.position.y<-24&&(ce.position.y=-24,ce.velocity.set(0,0,0),ce.sleep())}if(F.visible=!zt,yt=fu(yt,Ut.q,1-Math.exp(-9*mt)),Ct==="hero"&&(yt=Ut.q),Ct==="show"||yt>-1){let $t=dc(yt,-1,Vi.length-1),se=Math.floor($t),ce=uc(.3,.7,$t-se),xn=se<0?et:_t[se].col,Xe=_t[Math.min(se+1,_t.length-1)].col;g.copy(xn).lerp(Xe,ce)}Ct==="hero"&&yt<=-1&&g.copy(et),x.ar.value=y.aspect,x.m.value.set(N.sx,N.sy),x.k.value=Ct==="show"?1-uc(-.95,-.45,yt):Ct==="hero"?1-uc(-.95,-.45,Ut.q):1,_.visible=x.k.value>0;{let $t=S.visible&&x.k.value>.02?1:0;f.intensity=5*$t,v.intensity=4.2*$t}let ne=Ct==="hero"?Ut.heroOut*3.6:9;for(let $t of[C,R])$t.material.opacity=Ct==="hero"?1-uc(.25,.75,Ut.heroOut):0,$t.userData.y??=0,$t.position.x=N.sx*-.12;C.visible=y.aspect>=.95&&Ct==="hero",R.visible=y.aspect<.95&&Ct==="hero",y.position.x=N.sx*(a?0:.5),y.position.y=.5+N.sy*(a?0:.25),y.lookAt(0,-.05,0);let ae=y.aspect>1.05;_t.forEach(($t,se)=>{let ce=yt-se,xn=Ct==="show"&&Math.abs(ce)<1.05;if($t.g.visible=xn,!xn||$t.film)return;let Xe=Math.sign(ce)*Math.pow(Math.abs(ce),1.7)*(B*2+3.6),vn=ae?1:Math.min(1,D/3.1)*.82;$t.hero.scale.setScalar($t.c.scale*vn*(ae?1.1:1)),$t.hero.position.set(ae?D*.4:0,(ae?-.1:B*.3)+Xe+Math.sin(Nt*.9+se)*.07,0);let _n=$t.set;if(_n.flat?$t.hero.rotation.set(.02,N.sx*.2-ce*.9,0):$t.hero.rotation.set((_n.pitch??.1)+N.sy*-.16+ce*.3,-ce*(_n.spin??2)+N.sx*.4+Math.sin(Nt*.4)*(_n.sway??.12)+($t.c.id==="soknak"?-.62:0),$t.c.tilt+ce*.2),_n.tick(Nt,ce,N),$t.P.forEach((re,zn)=>{$t.c.fx==="pins"?X.set(0,Nt*re.w,Math.sin(Nt*re.w+zn)*.16):X.set(re.r[0]+Nt*re.w*.6+ce*2,re.r[1]+Nt*re.w*.4,re.r[2]+ce),O.setFromEuler(X);let dn=ae?Math.hypot(re.x-0,re.y*.6)<1.9&&re.z>-1.4:0;Z.set(re.x+(ae?D*.32:0)+N.sx*-.25*re.k,re.y+Xe*re.k+Math.sin(Nt*re.w+zn)*.14,dn?re.z-3:re.z),At.compose(Z,O,it.setScalar(re.s)),$t.I.setMatrixAt(zn,At)}),$t.I.instanceMatrix.needsUpdate=!0,$t.g.userData.phone){let re=$t.g.userData.phone.userData,zn=re.screens||["phone0","phone1","phone2","phone3"],dn=zn[Math.floor(Nt/2.4)%zn.length];re.tick?.(Nt),re.now!==dn&&(re.now=dn,re.screen.map=w[dn])}});let Ee=Ut.film&&Ct==="show"&&!S.visible;if(Pt=Ct!=="show"&&!at&&x.k.value===1&&gt.every($t=>$t.b.sleepState===ie.SLEEPING)&&Math.abs(N.x-N.sx)+Math.abs(N.y-N.sy)<.004?Pt+1:0,Ee||Pt>2)return;let Ce=performance.now();h.render(d,y),Zt+=(Math.min(120,lt-$)-Zt)*.05,$=Ce,++Rt>70&&Zt>27&&u>.75&&(u=Math.max(.75,u*.8),h.setPixelRatio(u),Gt(),u<1.01&&h.shadowMap.type!==dh&&(m.shadow.radius=2),Rt=20,Zt=16)}};for(let lt of["swigs","mawke","chol","aureh","karbaba","soknak","soknak2","otozcup","phone0","phoneback"])w[lt]&&(h.initTexture(w[lt]),await c());h.compile(_,y,d),await c();for(let lt of Object.values(E))h.compile(lt.m,y,d),await c();return await h.compileAsync(S,y,d).catch(()=>{}),i(1),xt(),(window.requestIdleCallback||(lt=>setTimeout(lt,1500)))(async()=>{for(let lt of _t)if(!lt.film){lt.g.visible=!0;for(let mt of lt.hero.children)h.compile(mt,y,d),await c();h.compile(lt.g,y,d),lt.g.visible=!1}},{timeout:4e3}),St}function Mp(r){let t=h=>[...document.querySelectorAll(h)];document.addEventListener("error",h=>{let u=h.target;u.tagName!=="IMG"||(u._n=(u._n||0)+1)>3||setTimeout(()=>{u.removeAttribute("srcset"),u.src=u.src.split("?")[0]+"?r="+u._n},700*u._n)},!0);let e=t("video[controls]");e.forEach(h=>h.addEventListener("play",()=>e.forEach(u=>u!==h&&u.pause())));let n=new IntersectionObserver(h=>h.forEach(u=>{u.isIntersecting&&(u.target.classList.add("in"),n.unobserve(u.target))}),{rootMargin:"0px 0px -8% 0px"});t("[data-r]").forEach(h=>n.observe(h));let i=document.querySelector(".menu-btn");i?.addEventListener("click",()=>{let h=document.documentElement.classList.toggle("menu");i.setAttribute("aria-expanded",h),i.textContent=h?"Close":"Menu",h?r?.stop():r?.start()}),t(".menu a").forEach(h=>h.addEventListener("click",()=>{document.documentElement.classList.contains("menu")&&i.click()})),addEventListener("keydown",h=>{h.key==="Escape"&&document.documentElement.classList.contains("menu")&&i.click()});let s=t(".rows a");if(!s.length)return;let o=document.createElement("dialog");o.className="view",o.setAttribute("aria-label","Image viewer"),o.dataset.lenisPrevent="",o.innerHTML='<img alt=""><button class="p" aria-label="Previous image">\u2039</button><button class="n" aria-label="Next image">\u203A</button><button class="x" aria-label="Close">\xD7</button>',document.body.append(o);let a=o.querySelector("img"),l=0,c=h=>{l=(h+s.length)%s.length,a._n=0,a.src=s[l].href,a.alt=s[l].querySelector("img").alt};s.forEach((h,u)=>h.addEventListener("click",d=>{d.ctrlKey||d.metaKey||d.shiftKey||(d.preventDefault(),c(u),o.showModal(),r?.stop())})),o.addEventListener("click",h=>{let u=h.target.className;u==="p"?c(l-1):u==="n"?c(l+1):(h.target!==a||u==="x")&&o.close()}),o.addEventListener("keydown",h=>{h.key==="ArrowLeft"&&c(l-1),h.key==="ArrowRight"&&c(l+1)}),o.addEventListener("close",()=>{r?.start(),s[l].focus({preventScroll:!0})})}var bp=(r,t=0,e=1)=>Math.min(e,Math.max(t,r));function wp(r,t,{base:e="",focus:n=.5,bg:i="#000",phoneHeight:s=1}={}){let o=r.getContext("2d"),a=innerWidth<800||navigator.connection?.saveData,l=t.n,c=Array(l).fill(null),h=new Map,u=new Set,d=0,p=0,g=-2,y=0,m=!1,f=()=>{let w=Math.min(devicePixelRatio,1.5);d=r.width=Math.max(1,Math.round(r.clientWidth*w)),p=r.height=Math.max(1,Math.round(r.clientHeight*w)),g=-2};f(),addEventListener("resize",f);let v=()=>{m||(m=!0,zo(`${e}m/${t.p}-${a?"s":"l"}-${t.v}.pack`,(w,b)=>{c[w]=b,Math.abs(w-y)<13&&(g=-2)}).catch(async()=>{for(let w of[12,3,1])for(let b=0;b<l;b+=w)if(!c[b])try{let E=await fetch(`${e}m/${t.p}-${a?"s":"l"}-${String(b+1).padStart(3,"0")}.webp?${t.v}`);E.ok&&(c[b]=await E.blob(),g=-2)}catch{}}))},x=w=>{w<0||w>=l||!c[w]||h.has(w)||u.has(w)||u.size>3||(u.add(w),createImageBitmap(c[w]).then(b=>{if((w<y-4||w>y+10)&&h.size){b.close();return}h.set(w,b),g=-2}).catch(()=>{}).finally(()=>u.delete(w)))},_=(w,b)=>{for(let E=0;E<l;E++){if(b-E>=0&&w(b-E))return b-E;if(b+E<l&&w(b+E))return b+E}return-1};return{start:v,get ready(){return h.size>0},release(){h.forEach(w=>w.close()),h.clear(),g=-2},frame(w){v();let b=bp(w)*(l-1),E=y=Math.floor(b),A=Math.round((b-E)*10)/10;for(let F of[...h.keys()])(F<E-3||F>E+8)&&h.size>3&&(h.get(F).close(),h.delete(F));x(_(F=>c[F],E));for(let F of[0,1,2,3,4,-1,5,6,-2])x(E+F);let S=_(F=>h.has(F),E),M=S===E&&A>0&&h.get(E+1),I=S+(M?A*.9:0);if(S<0||I===g)return;g=I;let D=h.get(S),B=D.width/D.height,H=p*(d/p<1?s:1),k=H*B;k<d&&(k=d,H=d/B),o.fillStyle=i,o.fillRect(0,0,d,p);let z=bp(d*.5-k*n,d-k,0),J=d/p<1?0:(p-H)/2;o.drawImage(D,z,J,k,H),M&&(o.globalAlpha=A,o.drawImage(M,z,J,k,H),o.globalAlpha=1)}}}function Sp(r,{calm:t=!1}={}){let e=r.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return{frame(){},pour(){},resize(){}};let n=(M,I)=>{let D=e.createShader(M);return e.shaderSource(D,I),e.compileShader(D),D},i=e.createProgram();e.attachShader(i,n(e.VERTEX_SHADER,"attribute vec4 a;uniform vec3 r;varying float k;void main(){k=a.w;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0.,1.);gl_PointSize=a.z*r.z;}")),e.attachShader(i,n(e.FRAGMENT_SHADER,"precision mediump float;varying float k;void main(){vec2 u=gl_PointCoord*2.-1.;float kind=fract(k)*4.,g=floor(k)*.7;float c=cos(g),s=sin(g);vec2 q=abs(mat2(c,-s,s,c)*u);float a;if(kind<1.)a=1.-smoothstep(.62,.74,length(u));else a=(1.-smoothstep(.2,.3,min(q.x,q.y)))*(1.-smoothstep(.8,.9,max(q.x,q.y)));vec3 col=kind>1.8?vec3(1.,.81,.14):vec3(1.);gl_FragColor=vec4(col*a,a);}")),e.linkProgram(i),e.useProgram(i);let s=e.getAttribLocation(i,"a"),o=e.getUniformLocation(i,"r");e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,4,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let a=0,l=0,c=1,h=0,u,d,p,g,y,m,f,v,x,_,w=0,b=-1,E=M=>l*(.66+.055*Math.sin(M/a*5.2+.6)+.03*Math.sin(M/a*11+2)),A=()=>{let M=r.clientWidth,I=r.clientHeight;if(!M||!I||M===a&&I===l)return;a=M,l=I,c=Math.min(devicePixelRatio,1.5),r.width=a*c,r.height=l*c,e.viewport(0,0,r.width,r.height);let D=a<800?11:Math.max(13,Math.sqrt(a*l*.36/5200)),B=[],H=Math.ceil(l*.34/(D*.88));for(let k=0;k<=H;k++)for(let z=k%2*D/2-D/2;z<a+D;z+=D){let J=E(z);B.push([z+(Math.random()-.5)*D*.3,J+(l-J)*k/H+(Math.random()-.5)*D*.3])}h=B.length,u=new Float32Array(h*4),[d,p,g,y,m,f,v,x]=Array.from({length:8},()=>new Float32Array(h)),_=new Uint8Array(h),B.forEach(([k,z],J)=>{m[J]=k,f[J]=z;let F=(z-E(k))/(l-E(k));v[J]=1-Math.min(1,F);let rt=Math.random()<.2;u[J*4+2]=D*(rt?.86:.62+Math.random()*.24),u[J*4+3]=Math.floor(Math.random()*9)+(rt?Math.random()<.22?.49:.3:.1)}),S(b<0&&!t)},S=(M=!0)=>{b=w;for(let I=0;I<h;I++)_[I]=M?0:2,g[I]=y[I]=0,d[I]=m[I],p[I]=f[I],x[I]=m[I]/a*1.25+v[I]*.75+Math.random()*.4,M&&(d[I]=m[I]-a*.16-Math.random()*70,p[I]=-20-Math.random()*l*.12,g[I]=a*.16,y[I]=60+Math.random()*120)};return A(),addEventListener("resize",A),{pour:S,resize:A,frame(M,I=-999,D=-999,B=0){if(!h)return A();w+=M;let H=w-b,k=Math.min(150,a*.2),z=k*k,J=l*2.6;for(let F=0;F<h;F++){let rt=F*4;if(!_[F]){if(H<x[F]){u[rt]=-99,u[rt+1]=-99;continue}_[F]=1}let gt=t?0:Math.sin(m[F]/a*7-w*1.1)*v[F]*l*.018+Math.sin(m[F]/a*3+w*.7)*v[F]*l*.014,Mt=f[F]+gt;if(_[F]===1)y[F]+=J*M,g[F]+=((m[F]-d[F])*5-g[F])*Math.min(1,M*5),d[F]+=g[F]*M,p[F]+=y[F]*M,p[F]>=Mt&&(p[F]=Mt,y[F]*=-.16,_[F]=2);else{let xt=d[F]-I,zt=p[F]-D,Y=xt*xt+zt*zt;if(Y<z){let C=Math.sqrt(Y)||1,R=(1-C/k)*(3e3+B*90);g[F]+=xt/C*R*M,y[F]+=zt/C*R*M}g[F]+=(m[F]-d[F])*34*M,y[F]+=(Mt-p[F])*34*M;let V=Math.exp(-6.5*M);g[F]*=V,y[F]*=V,d[F]+=g[F]*M,p[F]+=y[F]*M}u[rt]=d[F],u[rt+1]=p[F]}e.uniform3f(o,a,l,c),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),e.drawArrays(e.POINTS,0,h)}}}var gn=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Bs=(r,t,e)=>(e=gn((e-r)/(t-r)),e*e*(3-2*e)),Ep=(r,t,e)=>r+(t-r)*e,fc=[[0,9],[.5,14],[3,52],[4.6,80],[5.9,106],[6.2,110],[8.5,150],[9.2,160],[9.75,168]],hb=9.75,ub=r=>{for(let t=1;t<fc.length;t++)if(r<=fc[t][0]){let[e,n]=[fc[t-1],fc[t]];return Ep(e[1],n[1],gn((r-e[0])/(n[0]-e[0])))}return 168},db={pen:[14,30,9.4,-24],hand:[88,46,8.6,14],apple:[8,66,8.8,-10],cmyk:[75,30,7.6,12],fan:[92,76,9.8,18],ruler:[25,18,9,-28],type:[78,83,8,-9],plane:[84,19,9.6,6],mug:[17,88,8.6,10],clap:[7,19,9.2,-12],layers:[96,25,8,8],bolt:[21,55,6.6,14],smile:[4,42,8.6,-8],dropper:[82,60,8,0],pill:[34,24,6.4,24],bottle:[28,86,8,-14],moon:[27,37,6.6,8],wand:[14,48,8,-6],undo:[69,88,6.4,12],wheel:[97,56,7,0]},fb=["pen","hand","apple","cmyk","fan","plane","clap","smile","bottle","bolt","pill","undo"],pb={pen:[14,31],hand:[87,64],apple:[13,79],cmyk:[50,17],fan:[84,82],plane:[24,20],clap:[82,21],smile:[89,51],bottle:[10,46],bolt:[66,78],pill:[12,60],undo:[34,86]};function Tp(r,t=!1,{manual:e=!1,gems:n=null}={}){let i=(q,j=document)=>j.querySelector(q),s=(q,j=document)=>[...j.querySelectorAll(q)],o=document.documentElement,a=i(".en");if(!a)return{active:!1,frame(){}};let l=i(".ct",a),c=i(".fin",a),h=i(".ft",a),u=i(".kp",a),d=i(".jr",a),p=i(".top"),g=l.classList.contains("ct-night"),y=()=>innerWidth<=800;if(t||a.classList.add("en-on"),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&"empty"in h.dataset){let q=document.createElement("p");q.className="ft-dev",q.textContent="Add your email in src/contact.json",i(".ft-ask",h).append(q)}let m=i(".jr-run",a),f=i(".jr-stage",a),v=i(".tab",a),x=d&&i("canvas",v),_=d&&i(".tab-g",v),w=d?s(".cn",v):[],b=i(".jr-p",a),E=i(".fly",a),A=i(".jr-ui",a),S=d&&i(".jr-line b",a),M=d?s(".pls i",A):[],I=i(".jr-curve",a),D=x&&!t?wp(x,JSON.parse(x.dataset.strip),{base:x.dataset.base}):null,B=[],H=0,k=!1,z=0,J=()=>{if(!D)return;H=f.clientHeight;let q=innerWidth;B=s(".fl-w",E).map((j,vt)=>{let yt=j.offsetLeft+j.offsetWidth/2,Ut=j.offsetTop+j.offsetHeight/2;return{el:j.lastElementChild,x:yt-q/2,y:Ut-H/2,k:.8+vt*37%10/14}})},F=q=>{let j=We(m),vt=j.top<q*2.5&&j.bottom>-q*.5;if(k=!1,!vt){D.ready&&(j.top>q*4||j.bottom<-q*3)&&D.release();return}if(I){let Xe=gn((q*.95-We(d).top)/(q*.95));I.style.setProperty("--dr",(1-Bs(.12,.95,Xe)).toFixed(4))}let yt=-j.top,Ut=y(),lt=gn((yt+q*.42)/(q*1.42)),mt=lt*lt*(3-2*lt),ot=Ut?.6:.47,te=Math.pow(ot,1-mt),ne=innerWidth,ae=Ut?0:-ne*(.5-.47/2)+ne*.055,Ee=Ut?H*.13:-H*.17,be=1-mt,Ce=Math.pow(be,1.9);v.style.transform=`perspective(${ne*1.6}px) translate3d(${(ae*Ce).toFixed(2)}px,${(Ee*Ce).toFixed(2)}px,0) scale(${te.toFixed(5)}) rotateX(${(7*be).toFixed(3)}deg) rotateY(${(Ut?0:11*be).toFixed(3)}deg) rotateZ(${(-1.6*be).toFixed(3)}deg)`,_.style.opacity=be.toFixed(3),w.forEach(Xe=>Xe.style.scale=be.toFixed(4)),b.style.opacity=(1-Bs(.12,.5,mt)).toFixed(3),b.style.transform=`translate3d(0,${(-mt*160).toFixed(1)}px,0)`,k=mt>.93;let $t=(yt-q)/q,se=$t<0?Ep(1,9,gn((yt+q)/(q*2))):ub($t);z=se,D.frame((se-1)/167);let ce=se>11&&se<54;if(E.classList.toggle("on",ce),ce){let Xe=Bs(12,19,se),vn=Bs(17,40,se)*(Ut?.05:.16),_n=gn((se-27)/25);for(let re of B){let zn=Math.pow(_n,1.7)*re.k,dn=1/Math.max(.035,1-zn*1.16),L=1+vn*1.6,Q=re.x*(dn*L-1),ct=re.y*(dn*(1+vn*1.2)-1)+(1-Xe)*46;re.el.style.opacity=(Xe*(1-Bs(7,16,dn))).toFixed(3),re.el.style.transform=`translate3d(${Q.toFixed(1)}px,${ct.toFixed(1)}px,0) translate(-50%,-50%) scale(${(dn/3).toFixed(4)})`}}A.style.opacity=(Bs(0,.4,$t)*(1-Bs(9.2,9.7,$t))*.9).toFixed(3),S.style.transform=`scaleY(${gn($t/hb).toFixed(4)})`;let xn=$t*.5%1;M.forEach((Xe,vn)=>{let _n=vn%3-1,re=vn<3?-1:1;Xe.style.transform=`translate3d(${(_n*xn*ne*.09).toFixed(1)}px,${(re*xn*q*.09).toFixed(1)}px,0)`,Xe.style.opacity=Math.sin(xn*Math.PI).toFixed(3)})};if(D){let q=document.querySelector("#work");q?new IntersectionObserver((j,vt)=>{j[0].isIntersecting&&(vt.disconnect(),D.start())}).observe(q):D.start()}let rt=!1,gt=!1,Mt=0,xt=!1,zt=0;if(D){let q=yt=>{yt>0?gt=!0:yt<0&&(gt=rt=!1)},j=()=>{gt=rt=!1},vt=0;addEventListener("wheel",yt=>q(yt.deltaY),{passive:!0}),addEventListener("touchstart",yt=>{vt=yt.touches[0].clientY,xt=!0},{passive:!0}),addEventListener("touchmove",yt=>{let Ut=yt.touches[0].clientY;Math.abs(Ut-vt)>3&&(q(vt-Ut),vt=Ut)},{passive:!0});for(let yt of["touchend","touchcancel"])addEventListener(yt,()=>{xt=!1,zt=performance.now()+320},{passive:!0});addEventListener("keydown",yt=>{["ArrowUp","PageUp","Home","Escape","Tab"].includes(yt.key)||yt.key===" "&&yt.shiftKey?j():["ArrowDown","PageDown"," "].includes(yt.key)&&q(1)}),addEventListener("click",yt=>yt.target.closest?.("a,button")&&j(),!0),addEventListener("pointerdown",yt=>{yt.pointerType==="mouse"&&yt.clientX>document.documentElement.clientWidth-2&&j()})}let Y=(q,j)=>{let vt=l.getBoundingClientRect().top,yt=vt>2&&We(m).top<j*.12;if(rt=gt&&yt&&!xt&&performance.now()>zt,!rt){Mt=0,!yt&&vt<=2&&(gt=!1);return}let Ut=(z<50?.62:.88)*j*Math.min(1,.18+vt/(j*.7));Mt+=(Ut-Mt)*Math.min(1,q*2.2);let lt=Math.min(Mt*q,vt);r&&!r.isTouching&&!matchMedia("(pointer:coarse)").matches?r.scrollTo(Math.min(r.targetScroll+lt,scrollY+vt),{lerp:.09,programmatic:!1}):scrollTo({top:scrollY+Math.max(1,Math.round(lt)),behavior:"instant"})};D&&(J(),addEventListener("resize",J),document.fonts?.ready.then(J));let V={x:-9999,y:-9999,vx:0,vy:0,sp:0,nx:0,ny:0};addEventListener("pointermove",q=>{q.pointerType==="touch"&&!O||(V.vx+=(q.clientX-V.x>900?0:q.clientX-V.x)*.4,V.vy+=(q.clientY-V.y>900?0:q.clientY-V.y)*.4,V.x=q.clientX,V.y=q.clientY,V.nx=q.clientX/innerWidth*2-1,V.ny=q.clientY/innerHeight*2-1)},{passive:!0}),document.addEventListener("pointerleave",()=>{V.x=V.y=-9999});let C=s(".lt",l).map(q=>({el:q,y:0,v:0,x:0,c:0})),R=null,nt={x:0,y:0,w:0,h:0},ft={x:0,y:0,w:0,h:0},K=()=>{let q=l.getBoundingClientRect(),j=i(".ct-v",l).getBoundingClientRect();nt={x:j.left-q.left+j.width/2,y:j.top-q.top+j.height/2,w:j.width/2,h:j.height/2};let vt=i(".ct-t p",l).getBoundingClientRect();ft={x:vt.left-q.left+vt.width/2,y:vt.top-q.top+vt.height/2,w:vt.width/2+10,h:vt.height/2+8},C.forEach(yt=>{let Ut=yt.el.parentElement.getBoundingClientRect();yt.x=Ut.left+yt.el.offsetLeft-yt.el.parentElement.offsetLeft+yt.el.offsetWidth/2,yt.c=Ut.top-q.top+Ut.height/2})},_t=i("h2",l);_t.addEventListener("pointerover",q=>{let j=q.target.closest(".lt");j&&(R=C.find(vt=>vt.el===j))}),_t.addEventListener("pointerleave",()=>R=null);let At=(q,j)=>{let vt=j*.055;for(let yt of C){let Ut=0;if(R&&Math.abs(yt.c-R.c)<10){let lt=(yt.x-R.x)/(vt*2.2);Ut=-vt*1.25*Math.exp(-lt*lt)}if(!Ut&&Math.abs(yt.y)<.05&&Math.abs(yt.v)<.5){yt.y&&(yt.y=yt.v=0,yt.el.style.transform="");continue}yt.v+=((Ut-yt.y)*190-yt.v*13)*q,yt.y+=yt.v*q,yt.el.style.transform=`translate3d(0,${yt.y.toFixed(2)}px,0) rotate(${(yt.y*.07).toFixed(2)}deg)`}},O=null,X=0,Z=0,it=s(".st",l).map((q,j)=>{let[vt,yt,Ut,lt]=db[q.dataset.n];return q.style.setProperty("--x",vt),q.style.setProperty("--y",yt),{el:q,n:q.dataset.n,i:j,x:0,y:0,px:vt,py:yt,w:Ut,r:lt,vx:0,vy:0,vr:0,ph:j*1.7,on:!0,R:50}}),et=q=>{let j=l.clientWidth,vt=l.clientHeight;if(!q&&j===X&&Math.abs(vt-Z)<120)return;let yt=X||j,Ut=Z||vt;X=j,Z=vt;let lt=y();it.forEach(mt=>{mt.on=!lt||fb.includes(mt.n),mt.el.style.display=mt.on?"":"none";let ot=lt&&pb[mt.n]||[mt.px,mt.py],te=lt?mt.w*j*.0245:gn(mt.w*j*.0118,84,230);mt.R=te*.42,mt.el.style.setProperty("--w",te.toFixed(0)+"px"),mt.el.style.setProperty("--x",ot[0]),mt.el.style.setProperty("--y",ot[1]),q?(mt.x=ot[0]/100*j,mt.y=ot[1]/100*vt):(mt.x*=j/yt,mt.y*=vt/Ut),t&&(mt.el.style.transform=`rotate(${mt.r}deg)`)}),K()};it.forEach(q=>{if(!t){q.el.addEventListener("pointerdown",j=>{j.button||(O=q,q.gx=q.x-j.clientX,q.gy=q.y-j.clientY,V.x=j.clientX,V.y=j.clientY,V.vx=V.vy=0,q.el.setPointerCapture(j.pointerId),j.pointerType==="mouse"&&j.preventDefault())});for(let j of["pointerup","pointercancel","lostpointercapture"])q.el.addEventListener(j,()=>{O===q&&(O=null,q.vx=gn(V.vx*34,-2200,2200),q.vy=gn(V.vy*34,-2200,2200),q.vr=gn(q.vx*.25,-260,260))})}});let G=(q,j,vt,yt)=>{let Ut=V.x,lt=V.y-vt,mt=Math.min(1,V.sp/14);for(let ot of it){if(!ot.on)continue;if(ot===O){let ne=V.x+ot.gx,ae=V.y+ot.gy;ot.vx=(ne-ot.x)/q,ot.vy=(ae-ot.y)/q,ot.x=ne,ot.y=ae,ot.vr=gn(ot.vx*.05,-60,60)}else{ot.vx+=Math.cos(j*.23+ot.ph)*7*q*4,ot.vy+=Math.sin(j*.19+ot.ph*1.3)*7*q*4;let ne=ot.x-Ut,ae=ot.y-lt,Ee=Math.hypot(ne,ae)||1,be=ot.R+70;if(Ee<be&&!O){let L=(1-Ee/be)*(500+mt*3600);ot.vx+=(ne/Ee*L+V.vx*mt*40)*q,ot.vy+=(ae/Ee*L+V.vy*mt*40)*q,ot.vr+=ne/Ee*mt*320*q}let Ce=ot.x-nt.x,$t=ot.y-nt.y,se=nt.w+ot.R*1.12-Math.abs(Ce),ce=nt.h+ot.R*1.05-Math.abs($t);if(se>0&&ce>0&&nt.w&&(se<ce*1.6||$t>0?ot.vx+=Math.sign(Ce||1)*Math.min(se,130)*7*q:ot.vy+=Math.sign($t)*Math.min(ce,130)*7*q),ft.w){let L=ot.x-ft.x,Q=ft.w+ot.R-Math.abs(L),ct=ft.h+ot.R-Math.abs(ot.y-ft.y);Q>0&&ct>0&&(ot.vx+=Math.sign(L||1)*Math.min(Q,130)*7*q)}let xn=ot.x-X*.5,Xe=ot.y-Z*.3,vn=Math.hypot(xn,Xe)||1,_n=Z*.14+ot.R;if(vn<_n){let L=(_n-vn)*7*q;ot.vx+=xn/vn*L,ot.vy+=Xe/vn*L}for(let L of it){if(L.i<=ot.i||!L.on)continue;let Q=ot.x-L.x,ct=ot.y-L.y,dt=ot.R+L.R,st=Q*Q+ct*ct;if(st<dt*dt&&st>.01){let Et=Math.sqrt(st),Ft=(1-Et/dt)*560*q;ot.vx+=Q/Et*Ft,ot.vy+=ct/Et*Ft,L!==O&&(L.vx-=Q/Et*Ft,L.vy-=ct/Et*Ft)}}let re=ot.R*.35;ot.x<re&&(ot.vx+=(re-ot.x)*9*q),ot.x>X-re&&(ot.vx-=(ot.x-X+re)*9*q);{let L=(X<=800?122:74)+ot.R;ot.y<L&&(ot.vy+=(L-ot.y)*7*q)}ot.y>Z-re&&(ot.vy-=(ot.y-Z+re)*9*q);let zn=Math.hypot(ot.vx,ot.vy),dn=Math.exp(-(zn>90?1.5:.5)*q);ot.vx*=dn,ot.vy*=dn,ot.vr*=Math.exp(-.8*q),ot.x+=ot.vx*q,ot.y+=ot.vy*q}ot.r+=(ot.vr+Math.sin(j*.3+ot.ph)*5)*q;let te=(1-yt)*(140+ot.i%5*90);ot.el.style.transform=`translate3d(${ot.x.toFixed(1)}px,${(ot.y+te).toFixed(1)}px,0) rotateY(${(Math.sin(j*.5+ot.ph)*30).toFixed(1)}deg) rotateX(${(Math.cos(j*.41+ot.ph*2)*20).toFixed(1)}deg) rotate(${ot.r.toFixed(1)}deg)`}},N=i(".ct-gl",l),ht=i(".mk",l),wt=null,kt=!1,U=!1,T=()=>{if(!kt){kt=!0;try{wt=g?n?.(N,{calm:t}):Sp(N,{calm:t})}catch(q){console.warn("no 3D for the ending",q)}}};t||addEventListener("load",()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{T(),wt?.frame(.016,0,0,.5)}),3500)),et(!0),document.fonts?.ready.then(K),addEventListener("resize",()=>{et(),requestAnimationFrame(K)});let tt=(q,j,vt)=>{let yt=l.getBoundingClientRect(),Ut=h.getBoundingClientRect().top;yt.top<vt*1.6&&yt.bottom>-vt&&T();let lt=yt.top<vt&&Ut>0;if(l.classList.toggle("live",lt),!lt){yt.top>vt*1.2&&(U=!1,l.classList.remove("arr"));return}let mt=gn(1-yt.top/vt),ot=mt*mt*(3-2*mt);mt>.72&&l.classList.add("arr"),At(q,vt),g?(G(q,j,yt.top,ot),ht&&(ht.style.transform=`translate3d(${(-V.nx*(V.x<-999?0:7)).toFixed(1)}px,${((1-ot)*vt*.26).toFixed(1)}px,0)`),wt?.frame(q,V.x<-999?0:V.nx,V.x<-999?0:V.ny,mt)):wt&&(!U&&mt>.45&&(U=!0,wt.pour()),U&&wt.frame(q,V.x,V.y-yt.top,V.sp))},at=0,bt=0,ut=!1,Ot=0,Tt=0,Bt=!1,Ct=null,St=()=>scrollY+innerHeight>=o.scrollHeight-3,Lt=()=>!t&&!Bt&&ut&&!o.classList.contains("menu")&&!document.querySelector("dialog[open]"),Xt=q=>{Tt=performance.now(),at=gn(at+q),at>=1&&!Bt&&(Bt=!0,u.style.setProperty("--k",1),setTimeout(()=>{location.href=u.href},160))};addEventListener("wheel",q=>{if(!(q.ctrlKey||q.shiftKey)){if(ut||(Ot=performance.now()),q.deltaY<0){at=0;return}if(Lt()){let j=q.deltaY*(q.deltaMode===1?33:1);j>6&&Xt(Math.min(j,110)/1050)}}},{passive:!0}),addEventListener("touchstart",q=>{Ct=q.touches.length===1?q.touches[0].clientY:null},{passive:!0}),addEventListener("touchmove",q=>{if(Ct===null)return;let j=q.touches[0].clientY,vt=Ct-j;Ct=j,ut||(Ot=performance.now()),vt<-2?at=0:Lt()&&vt>0&&Xt(Math.min(vt,30)/430)},{passive:!0}),addEventListener("touchend",()=>Ct=null,{passive:!0}),addEventListener("pageshow",q=>{q.persisted&&(Bt=ut=!1,at=bt=0,u.style.setProperty("--k",0))});let Gt=q=>{let j=performance.now();St()?(!ut&&!Ot&&(Ot=j),!ut&&j-Ot>260&&(ut=!0)):(ut=!1,Ot=0,Bt||(at=0)),!Bt&&at&&j-Tt>420&&(at=Math.max(0,at-q*1.3)),Math.abs(at-bt)>5e-4&&(bt+=(at-bt)*(1-Math.exp(-12*q)),u.style.setProperty("--k",bt.toFixed(4)))},Pt=scrollY,Zt=!1,$={active:!1,frame:null},Rt=()=>{let q=We(a).top,j=scrollY;if($.active=q<=44,p?.classList.toggle("ed",$.active),!$.active||!p){Pt=j;return}let vt=mt=>{let ot=mt?.getBoundingClientRect();return ot&&ot.top<=44&&ot.bottom>44},yt=vt(h)||vt(d)&&!k,Ut=vt(d)&&k&&z>105.5&&z<112.5;!yt||j<Pt-2?Zt=!1:j>Pt+2&&(Zt=!0),Pt=j,p.classList.toggle("away",Zt),p.classList.toggle("solid",yt&&!Zt),p.classList.toggle("on-lt",yt||Ut);let lt=yt||Ut?"#161616":"#ffffff";o.style.getPropertyValue("--fg")!==lt&&o.style.setProperty("--fg",lt)},It=performance.now(),Nt=0;if($.frame=q=>{let j=gn((q-It)/1e3,.001,.05);It=q;let vt=innerHeight;if(We(a).top>vt*2.6){$.active=!1;return}Nt+=j,V.x<-999?V.sp=0:V.sp=Math.hypot(V.vx,V.vy);let Ut=Math.exp(-14*j);D&&(F(vt),Y(j,vt)),t||tt(j,Nt,vt),Gt(j),Rt(),V.vx*=Ut,V.vy*=Ut},t){T(),wt?.pour?.(!1);let q=()=>{et(!0),wt?.resize(),wt?.frame(.016)};q(),addEventListener("resize",q)}if(!e){let q=j=>{$.frame(j),requestAnimationFrame(q)};requestAnimationFrame(q)}return $}var Ge=(r=>()=>(r=r*16807%2147483647)/2147483647)(4021),pi=(r,t,e)=>r+(t-r)*e;function Ap(r,{calm:t=!1}={}){let e=innerWidth<800,n=e?34:74,i=new Sr({canvas:r,antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.setClearColor("#000");let s=new Ai,o=new Qe(38,1,.1,60);o.position.z=12;let a=new Ci([[0,-.92],[.5,-.42],[1,.12],[1,.2],[.8,.4],[.56,.5],[0,.5]].map(F=>new pt(...F)),9).toNonIndexed(),l=new fo(1,0);l.scale(.6,1.05,.6);let c=new $e({side:Oe,vertexShader:"varying vec3 p,o;varying float s;void main(){o=position;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);p=q.xyz;s=float(gl_InstanceID);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 p,o;varying float s;
    float L(vec3 d){return smoothstep(.95,1.,abs(sin(d.x*4.3+d.y*2.6+s)))*.65+smoothstep(.93,1.,sin(d.y*7.-d.z*4.+s*2.))*1.1+pow(max(dot(d,normalize(vec3(.35,.8,.5))),0.),22.)*2.6+pow(max(dot(d,normalize(vec3(-.8,.1,.55))),0.),30.)*1.7;}
    void main(){vec3 v=normalize(p),n=normalize(cross(dFdx(p),dFdy(p)));float f=pow(1.-abs(dot(v,n)),2.6);vec3 c;
      for(int i=0;i<3;i++){vec3 r=refract(v,n,1./(1.6+float(i)*.11));vec3 k=floor(r*2.2+o*2.1+s)+.5;r=reflect(r,normalize(fract(sin(k*vec3(12.9,78.2,37.7)+k.yzx*4.1)*43.7)-.5));c[i]=L(r)+L(reflect(r,n))*.5;}c=c*c*1.25;
      vec3 tint=.55+.45*cos(6.283*(f*1.3+n.x*.5+vec3(0.,.33,.67)+s*.13));vec3 o=c*mix(vec3(1.),tint*1.7,.55)+tint*tint*f*.8+vec3(L(reflect(v,n)))*(.1+f*1.2)+vec3(.012,.01,.03);
      float fog=smoothstep(-27.,-7.,p.z);gl_FragColor=vec4(o*fog*fog,1.);
      #include <colorspace_fragment>
    }`}),h=[[a,Math.ceil(n*.7)],[l,n-Math.ceil(n*.7)]].map(([F,rt])=>{let gt=new pn(F,c,rt);return gt.frustumCulled=!1,s.add(gt),gt}),u=Array.from({length:n},(F,rt)=>{let gt=rt%6===0;return{x:(Ge()-.5)*2,y:(Ge()-.5)*2,z:gt?pi(-1,3,Ge()):pi(-15,-1,Ge()),s:gt?pi(.3,.5,Ge()):pi(.26,.7,Ge()),a:Ge()*6,b:Ge()*6,w:pi(.12,.5,Ge())*(Ge()<.5?-1:1),v:pi(.12,.34,Ge()),k:Ge()*9}}),d=new ve,p=new Float32Array(n*3),g=new Float32Array(n);d.setAttribute("position",new ke(p,3)),d.setAttribute("a",new ke(g,1));let y={h:{value:800}},m=new _s(d,new $e({transparent:!0,depthWrite:!1,depthTest:!1,blending:Li,uniforms:y,vertexShader:"attribute float a;uniform float h;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=a<.02?0.:h*(1.6+a*4.6)/-q.z;}",fragmentShader:"varying float v;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u),e=smoothstep(1.,.2,d);float x=exp(-abs(u.y)*70.)*exp(-abs(u.x)*3.2),y=exp(-abs(u.x)*80.)*exp(-abs(u.y)*5.),c=exp(-d*15.)*1.5;vec3 r=.7+.3*cos(6.283*(abs(u.x)*1.1+vec3(0.,.33,.67)));gl_FragColor=vec4((r*(x*.8+y*.6)+c+exp(-d*5.)*.09)*e*v,1.);}"}));m.frustumCulled=!1,s.add(m);let f=new ve;f.setAttribute("position",new ke(new Float32Array([-.6,-.5,0,.7,-.25,0,-.1,.8,0]),3));let v=e?26:54,x=new pn(f,new De({side:Oe,transparent:!0,opacity:.62,blending:Li,depthWrite:!1}),v),_=["#2447ff","#0f1f8c","#5b7bff","#0a1140","#1b2fb8"].map(F=>new qt(F)),w=Array.from({length:v},(F,rt)=>(x.setColorAt(rt,_[rt%5]),{x:(Ge()-.5)*2.3,y:Ge()*2.4,z:pi(-6,5,Ge()),s:pi(.14,.75,Ge()),sy:pi(.4,1.5,Ge()),r:[Ge()*6,Ge()*6,Ge()*6],w:pi(1,4,Ge())}));x.frustumCulled=!1,s.add(x);let b=0,E=0,A=()=>{let F=r.clientWidth,rt=r.clientHeight;!F||!rt||F===b&&rt===E||(b=F,E=rt,i.setSize(F,rt,!1),o.aspect=F/rt,o.updateProjectionMatrix(),y.h.value=rt*i.getPixelRatio()*.55)};A(),addEventListener("resize",A);let S=new he,M=new Ne,I=new Ye,D=new W,B=new W,H=F=>Math.tan(o.fov*Math.PI/360)*(o.position.z-F),k=0,z=0,J=0;return{resize:A,frame(F,rt=0,gt=0,Mt=1){k+=t?0:F;let xt=1-Math.exp(-3*F);z+=(rt-z)*xt,J+=(gt-J)*xt,o.position.x=z*.8,o.position.y=-J*.5,o.lookAt(0,0,-4);let zt=[0,0];u.forEach((Y,V)=>{let C=H(Y.z)*1.2,R=C*o.aspect,nt=((Y.y*C+k*Y.v+C)%(2*C)+2*C)%(2*C)-C;D.set(Y.x*R+Math.sin(k*.2+Y.k)*.4,nt,Y.z),I.set(Y.a+k*Y.w,Y.b+k*Y.w*1.4,Math.sin(k*.3+Y.k)*.5),M.setFromEuler(I),S.compose(D,M,B.setScalar(Y.s));let ft=V<h[0].count?0:1;h[ft].setMatrixAt(zt[ft]++,S),D.toArray(p,V*3),g[V]=Math.pow(Math.abs(Math.sin(k*Y.w*1.7+Y.k)),14)*(Y.z<-9?.45:1)*(Y.z>1?.45:.9)}),h.forEach(Y=>Y.instanceMatrix.needsUpdate=!0),d.attributes.position.needsUpdate=d.attributes.a.needsUpdate=!0,x.visible=Mt<1,x.visible&&w.forEach((Y,V)=>{let C=H(Y.z),R=Mt*Y.w;D.set(Y.x*C*o.aspect*(.6+Mt*.6),C*(Y.y+.2-Mt*(2.6+Y.w*.55)),Y.z),I.set(Y.r[0]+R*2,Y.r[1]+R*1.4,Y.r[2]+R),M.setFromEuler(I),S.compose(D,M,B.set(Y.s,Y.s*Y.sy,1)),x.setMatrixAt(V,S)}),x.instanceMatrix.needsUpdate=!0,i.render(s,o)}}}var hs=null,de=(r,t=document)=>t.querySelector(r),un=(r,t=document)=>[...t.querySelectorAll(r)],An=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),yn=matchMedia("(prefers-reduced-motion: reduce)").matches,Nr=document.documentElement,mi=yn?null:new zu({lerp:.09,wheelMultiplier:1,anchors:{offset:0}});Mp(mi);var mu=Tp(mi,yn,{manual:!0,gems:Ap}),xT=de("#top"),Rp=de("#show"),Cp=de("#sheet"),mb=un(".cap"),gu=de(".tag"),qi=null,us=de(".say p");us&&(us.innerHTML=us.textContent.trim().split(/\s+/).map(r=>`<span>${r}</span>`).join(" "));var yu=us?un("span",us):[],Xi=de(".rail"),Us=de(".strip"),Au=()=>{Xi&&(matchMedia("(min-width:801px)").matches&&!yn?(Xi.style.height=innerHeight+Us.scrollWidth-innerWidth+"px",Xi.classList.add("pin")):(Xi.style.height="",Xi.classList.remove("pin"),Us.style.transform=""))};Au();addEventListener("resize",Au);addEventListener("load",Au);var Wi=de(".wall"),Gi=un(".row",Wi).map(r=>({el:r,run:r.firstElementChild,dir:+r.dataset.dir,x:0,v:0,w:1,hold:!1,drag:null,seen:!1}));if(Wi){let r=JSON.parse(de("#posts").textContent),t=0,e=()=>Gi.forEach(f=>{f.w=f.run.firstElementChild.offsetWidth,f.dir>0&&!f.x&&(f.x=-f.w*.5)});e(),addEventListener("resize",e);let n=new IntersectionObserver(f=>f.forEach(v=>{let x=Gi.find(_=>_.el===v.target);x.seen=v.isIntersecting,v.isIntersecting&&e()}),{rootMargin:"100px"});Gi.forEach(f=>n.observe(f.el));let i=new IntersectionObserver(f=>{f.some(v=>v.isIntersecting)&&(i.disconnect(),un("img[loading=lazy]",Wi).forEach(v=>v.loading="eager"))},{rootMargin:"1400px"});i.observe(Wi);let s=f=>{let v=f.getBoundingClientRect();f.style.setProperty("--ox",v.left<v.width*.45?"0%":innerWidth-v.right<v.width*.45?"100%":"50%"),f.style.setProperty("--oy",f.closest(".row")===Gi[0].el?"25%":f.closest(".row")===Gi.at(-1).el?"88%":"50%"),un(".b[data-src]",f).forEach(_=>{_.src=_.dataset.src,_.removeAttribute("data-src")}),f.classList.add("up"),Wi.classList.add("busy");let x=f.querySelector("video");x&&!yn&&(x.src||(x.src=x.dataset.src),x.play().then(()=>f.classList.contains("up")&&x.classList.add("go")).catch(()=>{}))},o=f=>{f.classList.remove("up");let v=f.querySelector("video");v&&(v.pause(),v.classList.remove("go")),de(".tile.up",Wi)||Wi.classList.remove("busy")};un(".tile",Wi).forEach(f=>{f.addEventListener("pointerenter",v=>v.pointerType==="mouse"&&s(f)),f.addEventListener("pointerleave",()=>o(f)),f.addEventListener("click",()=>{t<9&&m(+f.dataset.p,f)})}),Gi.forEach(f=>{f.el.addEventListener("pointerenter",v=>{v.pointerType==="mouse"&&(f.hold=!0)}),f.el.addEventListener("pointerleave",()=>f.hold=!1),f.el.addEventListener("focusin",v=>{v.target.matches(":focus-visible")&&(f.hold=!0,f.el.scrollLeft=0,f.x=Math.min(0,-v.target.offsetLeft+innerWidth*.3))}),f.el.addEventListener("focusout",()=>f.hold=!1),f.el.addEventListener("pointerdown",v=>{f.drag=v.clientX,t=0})}),addEventListener("pointermove",f=>Gi.forEach(v=>{if(v.drag===null)return;let x=f.clientX-v.drag;v.drag=f.clientX,t+=Math.abs(x),v.x+=x,v.v=x}),{passive:!0});for(let f of["pointerup","pointercancel"])addEventListener(f,()=>Gi.forEach(v=>v.drag=null));let a=document.createElement("dialog");a.className="pv",a.setAttribute("aria-label","Post"),a.innerHTML='<div class="pvs" data-lenis-prevent></div><button type="button" class="pvx">Close</button><div class="pvb"><b></b><span></span><button type="button" class="pp" aria-label="Previous slide">\u2190</button><button type="button" class="pn" aria-label="Next slide">\u2192</button><a>Open the project</a></div>',document.body.append(a);let l=de(".pvs",a),c=de(".pvb span",a),h=de(".pp",a),u=de(".pn",a),d=0,p=null,g=()=>{let f=[...l.children],v=l.scrollLeft+l.clientWidth/2;d=f.reduce((x,_,w)=>Math.abs(_.offsetLeft+_.offsetWidth/2-v)<Math.abs(f[x].offsetLeft+f[x].offsetWidth/2-v)?w:x,0),c.textContent=f.length>1?`${d+1} of ${f.length}`:"",h.disabled=!d,u.disabled=d===f.length-1},y=f=>{let v=l.children[f];v&&l.scrollTo({left:v.offsetLeft+v.offsetWidth/2-l.clientWidth/2,behavior:yn?"auto":"smooth"})},m=(f,v)=>{let x=r[f];p=v,l.innerHTML="",x.s.forEach((E,A)=>{let S=document.createElement("figure");S.style.cssText=`--r:${E.w/E.h};--i:${A};background-image:url("${E.l}")`;let M=document.createElement(E.v?"video":"img");E.v?(M.src=E.v,M.controls=!0,M.playsInline=!0,M.loop=!0,M.poster=E.f,M.setAttribute("aria-label",E.a)):(M.src=E.f,M.alt=E.a),S.append(M),l.append(S)}),de("b",a).textContent=x.t;let _=de(".pvb a",a);_.href=x.u;let w=x.s.length<2;h.hidden=u.hidden=w,a.classList.add("pre"),a.showModal(),mi?.stop();let b=l.firstChild.offsetWidth;l.style.setProperty("--pw",b+"px"),l.scrollLeft=0,requestAnimationFrame(()=>requestAnimationFrame(()=>{a.classList.remove("pre"),g()})),de("video",l)?.play().catch(()=>{})};l.addEventListener("scroll",g,{passive:!0}),h.onclick=()=>y(d-1),u.onclick=()=>y(d+1),de(".pvx",a).onclick=()=>a.close(),l.addEventListener("click",f=>{f.target===l&&a.close()}),a.addEventListener("keydown",f=>{f.key==="ArrowRight"&&(f.preventDefault(),y(d+1)),f.key==="ArrowLeft"&&(f.preventDefault(),y(d-1))}),a.addEventListener("close",()=>{un("video",l).forEach(f=>f.pause()),l.innerHTML="",mi?.start(),p?.focus({preventScroll:!0})})}var Mu=de(".webs"),gc=de(".wstage"),yc=un(".web"),gb=un(".wbig span"),yb=un(".wdots li"),Ip=-1,xu=0,vu=0,Hp=0,Vp=0;Mu&&(gc.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&(Hp=r.clientX/innerWidth*2-1,Vp=r.clientY/innerHeight*2-1)},{passive:!0}),yc.forEach(r=>{let t=de(".xr",r),e=de(".xb",r);if(!t)return;let n=de("video",r),i=()=>t.clientWidth*.17,s=()=>un("img",t).forEach(c=>{c.src||(c.src=c.dataset.src)}),o=!1;r._load=s;let a=c=>{let h=t.getBoundingClientRect();t.style.setProperty("--lx",(c.clientX-h.left)/h.width*100+"%"),t.style.setProperty("--ly",(c.clientY-h.top)/h.height*100+"%")},l=()=>{o||(t.classList.remove("lit"),t.style.setProperty("--lr","0px"),r.classList.contains("on")&&!yn&&n.play().catch(()=>{}))};t.addEventListener("pointerenter",c=>{c.pointerType!=="mouse"||o||(s(),a(c),n.pause(),t.classList.add("lit"),t.style.setProperty("--lr",i()+"px"))}),t.addEventListener("pointermove",c=>{o||a(c)}),t.addEventListener("pointerleave",l),e.addEventListener("click",()=>{o=!o,s(),e.setAttribute("aria-pressed",o),e.textContent=o?"See the design":"See the build",o?(n.pause(),t.classList.add("lit"),t.style.setProperty("--lx","50%"),t.style.setProperty("--ly","50%"),requestAnimationFrame(()=>t.style.setProperty("--lr",t.clientWidth*.65+"px"))):l()}),r._reset=()=>{o&&(o=!1,e.setAttribute("aria-pressed",!1),e.textContent="See the build"),t.classList.remove("lit"),t.style.setProperty("--lr","0px")}}));var Pp=r=>{r!==Ip&&(Ip=r,yc.forEach((t,e)=>{let n=de("video",t),i=e===r;t.classList.toggle("on",i),yb[e].classList.toggle("on",i),i?(t._load?.(),n.src||(n.src=n.dataset.src),yn||n.play().catch(()=>{}),gc.style.background=t.dataset.c):(n.pause(),t._reset?.())}))},bu=de(".reel"),xb=de(".reel-box"),Pr=de(".reel-box video");Pr&&!yn&&new IntersectionObserver(([r])=>{r.isIntersecting?(Pr.src||(Pr.src=Pr.dataset.src),Pr.play().catch(()=>{})):Pr.pause()},{rootMargin:"30%"}).observe(bu);var vb=new IntersectionObserver(r=>r.forEach(({target:t,isIntersecting:e})=>{e&&!yn?(t.src||(t.src=t.dataset.src),t.play().catch(()=>{})):t.pause()}),{rootMargin:"120px"});un(".motion video").forEach(r=>{vb.observe(r),r.addEventListener("ended",()=>setTimeout(()=>{let t=r.getBoundingClientRect();t.bottom>0&&t.top<innerHeight&&(r.currentTime=0,r.play().catch(()=>{}))},2600))});var Lp=de(".cine"),xc=un(".fr"),Np=-1,Oo=null,Fp=r=>{r!==Np&&(Np=r,xc.forEach((t,e)=>{let n=t.querySelector("video"),i=e===r;t.classList.toggle("on",i),i?(n.src||(n.src=n.dataset.src),n.muted=Oo!==e,n.play().catch(()=>{})):(n.pause(),n.muted=!0,t.querySelector(".snd").textContent="Play with sound")}),Oo!==r&&(Oo=null))};xc.forEach((r,t)=>r.querySelector(".snd").addEventListener("click",e=>{let n=r.querySelector("video");n.muted?(n.muted=!1,n.currentTime=0,Oo=t,e.target.textContent="Mute",n.play()):(n.muted=!0,Oo=null,e.target.textContent="Play with sound")}));var Gp=un(".lane"),Dp=de(".phones"),Lr=de(".peek"),Wp=un(".idx a"),Bo=0,pc=0,mc=0,wu=0,vc=!1;Lr&&matchMedia("(hover:hover)").matches&&(Wp.forEach(r=>r.addEventListener("pointerenter",()=>{vc=!0,Lr.style.backgroundImage=`url("${r.dataset.img}")`,Lr.classList.add("on")})),de(".idx").addEventListener("pointerleave",()=>{vc=!1,Lr.classList.remove("on")}),addEventListener("pointermove",r=>{mc=r.clientX,wu=r.clientY},{passive:!0}));var Bp=un(".tabs button");Bp.forEach(r=>r.addEventListener("click",()=>{Bp.forEach(t=>t.setAttribute("aria-pressed",t===r)),Wp.forEach(t=>t.parentElement.hidden=r.dataset.s!=="all"&&t.dataset.s!==r.dataset.s),mi?.resize()}));var Su="",_b=r=>{r!==Su&&(Su=r,Nr.style.setProperty("--fg",r))},Up=de(".top"),_u=0,Uo=!1,Op=new WeakMap,ei=(r,t,e)=>{let n=Op.get(r);n||Op.set(r,n={}),n[t]!==e&&(n[t]=e,r.style.setProperty(t,e))},zp=0,kp="#161616",qp=0,Xp=[],_c=()=>{qp=Us?.scrollWidth||0,Xp=Gp.map(r=>r.scrollHeight)};_c();addEventListener("resize",_c);addEventListener("load",_c);Us&&new ResizeObserver(_c).observe(Us);var Mb={},Yp=r=>{zp++,mi?.raf(r),mu.frame(r);let t=innerHeight,e=scrollY;if(Iu(e),!mu.active){let n=We(Cp),i=n.top<70&&n.bottom>90;i?e>_u+3?Uo=!0:e<_u-3&&(Uo=!1):Uo=!1,_u=e,Up.classList.toggle("away",Uo),Up.classList.toggle("solid",i&&!Uo)}if(Rp&&Vi.length&&(qi||hs&&!Nr.classList.contains("nogl"))){let n=qi?qi.state:Mb,i=We(Rp),s=Vi.length,o=(i.height-t)/(s-1),a=i.top>0?-i.top/t:Math.min(s-1,-i.top/o),l=We(Cp);if(n.heroOut=An(e/t),n.q=a,n.cover=l.top<=0,hs){let h=n.sq=(n.sq??a)+(a-(n.sq??a))*.16,u=Math.round(h);hs.frame(h,a>-.75&&l.top>-t*.1),n.film=hs.has(Vi[An(u,0,s-1)].id)&&hs.ready(u)&&Math.abs(h-u)<.4&&h>-.4}let c=Math.round(a);mb.forEach((h,u)=>{let d=a-u;h.classList.toggle("on",Math.abs(d)<.36&&i.top<t*.4),i.bottom>-t&&ei(h,"--t",An(d,-1.2,1.2).toFixed(3))}),mu.active?Su="":_b(l.top<60?zp%10===0?kp=document.elementFromPoint(innerWidth/2,40)?.closest(".ink")?"#fff":"#161616":kp:a<-.5?"#ffffff":Vi[An(c,0,s-1)].fg),qi?.frame(r)}if(yu.length&&We(us).top<t*1.2&&We(us).bottom>-t*.2){let n=We(us),i=An((t*.86-n.top)/(n.height+t*.4))*yu.length;yu.forEach((s,o)=>ei(s,"opacity",An(i-o,.14,1).toFixed(2)))}if(Xi?.classList.contains("pin")&&We(Xi).top<t*1.2&&We(Xi).bottom>-t*.2){let n=We(Xi),i=An(-n.top/(n.height-t)),s=-i*(qp-innerWidth),o=mi?An(mi.velocity*.09,-7,7):0;Us.style.transform=`translate3d(${s}px,0,0)`,ei(Us,"--sk",(Math.abs(o)<.05?0:o).toFixed(1)+"deg")}if(Wi)for(let n of Gi){if(!n.seen)continue;let i=n.hold||n.drag!==null||yn?0:n.dir*.55;n.v*=.93,n.x+=i+(n.drag===null?n.v:0)+(mi&&!n.hold?mi.velocity*.1*n.dir:0),n.x=(n.x%n.w-n.w)%n.w,n.run.style.transform=`translate3d(${n.x.toFixed(2)}px,0,0)`}if(Mu&&!yn){let n=We(Mu);if(n.top<t&&n.bottom>0){let i=An(-n.top/(n.height-t))*(yc.length-1),s=Math.round(i),o=s+Math.sign(i-s)*Math.pow(Math.abs(i-s)*2,2.6)/2;xu+=(Hp-xu)*.08,vu+=(Vp-vu)*.08,ei(gc,"--rx",xu.toFixed(2)),ei(gc,"--ry",vu.toFixed(2)),yc.forEach((a,l)=>{let c=An(l-o,-1.1,1.1),h=a.style;a.classList.toggle("near",Math.abs(c)<1),ei(a,"--d",c.toFixed(3)),ei(a,"--a",Math.abs(c).toFixed(3)),h.zIndex=10+l,ei(gb[l],"--d",c.toFixed(3))}),Pp(n.top<t*.7&&n.bottom>t*.3?s:-1)}else Pp(-1)}if(Lp&&!yn){let n=We(Lp);if(n.top<t&&n.bottom>0){let i=An(-n.top/(n.height-t))*(xc.length-1),s=Math.round(i),o=s+Math.sign(i-s)*Math.pow(Math.abs(i-s)*2,2.2)/2;xc.forEach((a,l)=>{let c=An(l-o,-2.4,2.4);ei(a,"--d",c.toFixed(3)),ei(a,"--a",Math.abs(c).toFixed(3)),a.style.zIndex=20-Math.round(Math.abs(c)*8)}),Fp(n.top<t*.6&&n.bottom>t*.4?s:-1)}else Fp(-1)}if(Dp){let n=We(Dp);if(n.top<t&&n.bottom>0){let i=(t-n.top)/(t+n.height);Gp.forEach((s,o)=>{s.style.transform=`translate3d(0,${((s.dataset.lane>0?-i:-(1-i))*Math.max(0,Xp[o]-n.height*.72)).toFixed(1)}px,0)`})}}if(bu&&!yn){let n=We(bu),i=An(-n.top/(n.height-t)*1.25),s=i*i*(3-2*i);ei(xb,"--p",s.toFixed(3))}Lr&&(vc||Math.abs(mc-Bo)+Math.abs(wu-pc)>.5)&&(Bo+=(mc-Bo)*.14,pc+=(wu-pc)*.14,Lr.style.transform=`translate3d(${Bo}px,${pc}px,0) translate(-50%,-50%) rotate(${An((mc-Bo)*.06,-9,9)}deg) scale(${vc?1:.6})`),requestAnimationFrame(Yp)};requestAnimationFrame(Yp);Nr.classList.add("js");var Eu=de(".load"),Tu=JSON.parse(de("#fm")?.dataset.films||"{}");Object.keys(Tu).length&&(hs=Pu(de("#fm"),Tu,Vi,{calm:yn}),hs.posters());await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,80)));try{qi=await _p(de("#gl"),{base:document.body.dataset.base||"",films:Tu,onProgress:r=>Eu&&Eu.style.setProperty("--l",r)}),qi.onHover=r=>{gu.textContent=r?`Open ${r.name}`:"",gu.classList.toggle("on",!!r),Nr.classList.toggle("over",!!r)},qi.onOpen=r=>{location.href=r.href},addEventListener("pointermove",r=>{gu.style.transform=`translate(${r.clientX+18}px,${r.clientY+20}px)`},{passive:!0}),window.__world=qi,hs?.warm(),Nr.classList.add("gl"),yn&&(qi.state.calm=!0)}catch(r){console.warn("3D is not available, showing pictures instead",r),Nr.classList.add("nogl")}Eu?.remove();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
