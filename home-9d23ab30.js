var Do=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Pp=(r,t,e)=>(e=Do((e-r)/(t-r)),e*e*(3-2*e));function _u(r,t,e,{calm:n=!1}={}){let i=r.getContext("2d"),s=document.createElement("canvas"),o=s.getContext("2d"),a=innerWidth<800||navigator.connection?.saveData,l=e.map(v=>{let _=t[v.id];return _&&{..._,id:v.id,bg:v.bg,blob:Array(_.n).fill(null),bmp:new Map,busy:new Set,got:0,started:!1}}),c=0,h=0,d=null,u=-1,p=()=>{let v=Math.min(devicePixelRatio,1.5);c=r.width=Math.round(innerWidth*v),h=r.height=Math.round(r.clientHeight*v),s.width=c,s.height=h,d=null};p(),addEventListener("resize",p);let g=v=>{let _=[],w=new Set,b=Math.round((v-1)/2);for(let E of[v,12,6,3,1])for(let T=E===v?b:0;T<v;T+=E)w.has(T)||(w.add(T),_.push(T));return _},x=v=>{if(!v||v.started)return;v.started=!0;let _=g(v.n),w=async()=>{for(;_.length;){let b=_.shift();try{let E=await fetch(`m/${v.p}-${a?"s":"l"}-${String(b+1).padStart(2,"0")}.webp?${v.v}`);E.ok&&(v.blob[b]=await E.blob(),v.got++,d=null)}catch{}}};for(let b=0;b<4;b++)w()},m=(v,_)=>{for(let w=0;w<v.n;w++){if(v.bmp.has(_-w))return _-w;if(v.bmp.has(_+w))return _+w}return-1},f=(v,_)=>{for(let b of[...v.bmp.keys()])Math.abs(b-_)>9&&v.bmp.size>3&&(v.bmp.get(b).close(),v.bmp.delete(b));let w=-1;for(let b=0;b<v.n&&w<0;b++)v.blob[_+b]?w=_+b:v.blob[_-b]&&(w=_-b);for(let b of[w,_,_+1,_-1,_+2,_-2,_+3,_-3,_+4])b>=0&&b<v.n&&v.blob[b]&&!v.bmp.has(b)&&!v.busy.has(b)&&v.busy.size<4&&(v.busy.add(b),createImageBitmap(v.blob[b]).then(E=>{v.bmp.set(b,E),d=null}).catch(()=>{}).finally(()=>v.busy.delete(b)))},y=(v,_,w)=>{let b=c/h,E=_.width/_.height;if(o=w<1?s.getContext("2d"):i,b<1.05){let T={karbaba:.82,mawke:.88}[v.id]||1,S=h*.74*T,M=T<1?h*.07:0,P=S*E,F=Do(c*.5-P*.7,c-P,0);if(o.fillStyle=v.bg,o.fillRect(0,0,c,h),o.drawImage(_,F,M,P,S),M){let G=o.createLinearGradient(0,M,0,M+S*.12);G.addColorStop(0,v.bg),G.addColorStop(1,v.bg+"00"),o.fillStyle=G,o.fillRect(0,M-1,c,S*.12+1)}let B=o.createLinearGradient(0,M+S*.66,0,M+S);B.addColorStop(0,v.bg+"00"),B.addColorStop(1,v.bg),o.fillStyle=B,o.fillRect(0,M+S*.66,c,S*.34+2)}else{let T=c,S=c/E;S<h&&(S=h,T=h*E),o.drawImage(_,Do(c*.7-T*.7,c-T,0),(h-S)/2,T,S)}w<1&&(i.globalAlpha=w,i.drawImage(s,0,0),i.globalAlpha=1)};return{has:v=>!!t[v],preload:v=>x(l[v]),ready:v=>l[v]?.bmp.size>0,frame(v,_){if(!_){d!=="off"&&(i.clearRect(0,0,c,h),d="off");return}let w="",b=[];if(l.forEach((E,T)=>{if(!E)return;let S=v-T;if(Math.abs(S)<1.6&&x(E),Math.abs(S)>.6){Math.abs(S)>1.3?(E.bmp.forEach(B=>B.close()),E.bmp.clear()):f(E,S<0?0:E.n-1);return}let M=n?Math.round(E.n/2)-1:Math.round(Do((S+.55)/1.1)*(E.n-1));f(E,M);let P=m(E,M);if(P<0)return;let F=1-Pp(.43,.59,Math.abs(S));F<=0||(b.push([E,E.bmp.get(P),F]),w+=`${T}:${P}:${F.toFixed(3)} `)}),w!==d){d=w,i.clearRect(0,0,c,h);for(let E of b)y(...E)}}}}var Mu="1.3.32";function Tu(r,t,e){return Math.max(r,Math.min(t,e))}function Lp(r,t,e){return(1-e)*r+e*t}function Np(r,t,e,n){return Lp(r,t,1-Math.exp(-e*n))}function bu(r,t){return(r%t+t)%t}var Fp=.05,Dp=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=Tu(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=Np(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<Fp&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function Bp(r,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(this,n)},t)}}var Up=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=r,this.content=t,e&&(this.debouncedResize=Bp(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Au=class{events={};emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?this.events[r].push(t):this.events[r]=[t],()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},wu=40,Op=.875,zp=new Set(["button","checkbox","image","reset","submit"]);function kp(r,t){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&zp.has(r.type)?t===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function Hp({key:r,shiftKey:t},e,n,i){if(t&&r!==" ")return;let s=e*Op;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:wu};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:wu,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:t?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}var Vp=100/6,Hi={passive:!1};function Su(r,t){return r===1?Vp:r===2?t:1}var Gp=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Au;constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Hi),this.element.addEventListener("touchstart",this.onTouchStart,Hi),this.element.addEventListener("touchmove",this.onTouchMove,Hi),this.element.addEventListener("touchend",this.onTouchEnd,Hi)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Hi),this.element.removeEventListener("touchstart",this.onTouchStart,Hi),this.element.removeEventListener("touchmove",this.onTouchMove,Hi),this.element.removeEventListener("touchend",this.onTouchEnd,Hi)}onTouchStart=r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})};onTouchMove=r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})};onTouchEnd=r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})};onWheel=r=>{let{deltaMode:t}=r,{deltaX:e,deltaY:n}=r,i=Su(t,this.window.width),s=Su(t,this.window.height);e*=i,n*=s,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:r})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Eu=r=>Math.min(1,1.001-2**(-10*r)),Cr=new WeakMap,Ru=class Cu{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Dp;emitter=new Au;dimensions;virtualScroll;static get(t){return Cr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:u="vertical",gestureOrientation:p=u==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:x=1,autoResize:m=!0,prevent:f,virtualScroll:y,overscroll:v=!0,autoRaf:_=!1,anchors:w=!1,autoToggle:b=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:S=T,stopInertiaOnNavigate:M=!1,respectReducedMotion:P=!0,smoothKeyboard:F=!1}={}){window.lenisVersion=Mu,window.lenis||(window.lenis={}),window.lenis.version=Mu,u==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Eu:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:p,orientation:u,touchMultiplier:g,wheelMultiplier:x,autoResize:m,prevent:f,virtualScroll:y,overscroll:v,autoRaf:_,anchors:w,autoToggle:b,allowNestedScroll:E,naiveDimensions:S,stopInertiaOnNavigate:M,respectReducedMotion:P,smoothKeyboard:F},this.dimensions=new Up(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Gp(n,{touchMultiplier:g,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Cr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Cr.get(this.rootElement)===this&&Cr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(kp(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let s=n;s;s=s.parentNode??s.host??null)e.push(s)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let i=Hp(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?bu(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||h&&!d)return;let u=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let p=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,x=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||o&&b.hasAttribute?.("data-lenis-prevent-touch")||a&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),m=p.find(b=>b instanceof HTMLElement&&(x(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(m){d&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!p.slice(p.indexOf(m)).some(b=>b instanceof HTMLElement&&x(b))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let f=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,y=!f&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!y){s.cancelable&&s.preventDefault();return}if(!f){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let v=i;this.options.gestureOrientation==="both"?v=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:i)>0||this.animatedScroll===this.limit&&(this._adopter?v:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let _=o&&this.options.syncTouch,w=o&&s.type==="touchend";w&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,..._?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:u}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let p=t,g=e;if(typeof p=="string"&&["top","left","start","#"].includes(p))p=0;else if(typeof p=="string"&&["bottom","right","end"].includes(p))p=this.limit;else{let x=null;if(typeof p=="string"?(x=p.startsWith("#")?document.getElementById(p.slice(1)):document.querySelector(p),x||(p==="#top"?p=0:console.warn("Lenis: Target not found",p))):p instanceof Element&&(x=p),x){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?w.left:w.top}let m=x.getBoundingClientRect(),f=getComputedStyle(x),y=this.isHorizontal?Number.parseFloat(f.scrollMarginLeft):Number.parseFloat(f.scrollMarginTop),v=getComputedStyle(this.rootElement),_=this.isHorizontal?Number.parseFloat(v.scrollPaddingLeft):Number.parseFloat(v.scrollPaddingTop);p=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(_)?0:_)}}if(typeof p=="number"){if(p+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let x=p-this.animatedScroll;x>this.limit/2?p-=this.limit:x<-this.limit/2&&(p+=this.limit)}}else p=Tu(0,p,this.limit);if(p===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=u??{},n){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=p),typeof a=="number"&&typeof l!="function"?l=Eu:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,p,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),s&&(this.targetScroll=x),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Cr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Cu({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,o,a,l,c,h,d,u,p,g,x;if(i-(s.time??0)>2e3){s.time=Date.now();let E=window.getComputedStyle(t);if(s.computedStyle=E,o=["auto","overlay","scroll"].includes(E.overflowX),a=["auto","overlay","scroll"].includes(E.overflowY),h=["auto"].includes(E.overscrollBehaviorX),d=["auto"].includes(E.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;u=t.scrollWidth,p=t.scrollHeight,g=t.clientWidth,x=t.clientHeight,l=u>g,c=p>x,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=u,s.scrollHeight=p,s.clientWidth=g,s.clientHeight=x,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,u=s.scrollWidth,p=s.scrollHeight,g=s.clientWidth,x=s.clientHeight,h=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",f,y,v,_,w,b;if(m==="horizontal")f=Math.round(t.scrollLeft),y=u-g,v=e,_=o,w=l,b=h;else if(m==="vertical")f=Math.round(t.scrollTop),y=p-x,v=n,_=a,w=c,b=d;else return!1;return!b&&(f>=y||f<=0)?!0:(v>0?f<y:f>0)&&_&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?bu(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var od=0,nh=1,ad=2;var ih=1,Oa=2,ii=3,_i=0,Ye=1,Ce=2,Ai=0,hs=1,Ri=2,sh=3,rh=4,ld=5,Zi=100,cd=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,aa=204,la=205,yd=206,xd=207,vd=208,_d=209,Md=210,bd=211,wd=212,Sd=213,Ed=214,za=0,ka=1,Ha=2,us=3,Va=4,Ga=5,Wa=6,qa=7,oh=0,Td=1,Ad=2,Ci=0,Rd=1,Cd=2,Id=3,Pd=4,Ld=5,Nd=6,Xa=7;var ah=300,vs=301,_s=302,Ya=303,$a=304,go=306,Ys=1e3,$i=1001,ca=1002,pn=1003,Fd=1004;var yo=1005;var wn=1006,Za=1007;var Qi=1008;var Xn=1009,lh=1010,ch=1011,ar=1012,ja=1013,ts=1014,Yn=1015,lr=1016,Ka=1017,Ja=1018,cr=1020,hh=35902,uh=35899,dh=1021,fh=1022,Un=1023,$s=1026,hr=1027,Qa=1028,tl=1029,ph=1030,el=1031;var nl=1033,xo=33776,vo=33777,_o=33778,Mo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,yl=37815,xl=37816,vl=37817,_l=37818,Ml=37819,bl=37820,wl=37821,Sl=36492,El=36494,Tl=36495,Al=36283,Rl=36284,Cl=36285,Il=36286;var kr=2300,ha=2301,oa=2302,Vc=2400,Gc=2401,Wc=2402;var Dd=3200,Bd=3201;var mh=0,Ud=1,Ii="",qe="srgb",ds="srgb-linear",Hr="linear",de="srgb";var cs=7680;var qc=519,Od=512,zd=513,kd=514,gh=515,Hd=516,Vd=517,Gd=518,Wd=519,Xc=35044;var yh="300 es",Wn=2e3,Vr=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,ua=180/Math.PI;function ur(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[r&255]+Ke[r>>8&255]+Ke[r>>16&255]+Ke[r>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ie(r,t,e){return Math.max(t,Math.min(e,r))}function Wp(r,t){return(r%t+t)%t}function gc(r,t,e){return(1-e)*r+e*t}function Ir(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var mt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let w=Math.sqrt(v),b=Math.atan2(w,f*y);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}let _=a*y;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new Y,Iu=new Se,Kt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],y=i[1],v=i[4],_=i[7],w=i[2],b=i[5],E=i[8];return s[0]=o*x+a*y+l*w,s[3]=o*m+a*v+l*b,s[6]=o*f+a*_+l*E,s[1]=c*x+h*y+d*w,s[4]=c*m+h*v+d*b,s[7]=c*f+h*_+d*E,s[2]=u*x+p*y+g*w,s[5]=u*m+p*v+g*b,s[8]=u*f+p*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,g=e*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xc.makeScale(t,e)),this}rotate(t){return this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Kt;function xh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function qd(){let r=Zs("canvas");return r.style.display="block",r}var Pu={};function js(r){r in Pu||(Pu[r]=!0,console.warn(r))}function Xd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Lu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){let r={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===de&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Hr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ds]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),r}var le=qp();function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ps,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Zs("canvas")),Ps.width=t.width,Ps.height=t.height;let i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(vc(i[o].image)):s.push(vc(i[o]))}else s=vc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function vc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?da.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,_c=new Y,Qe=class r extends Mi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=$i,i=$i,s=wn,o=Qi,a=Un,l=Xn,c=r.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ur(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=ah;Qe.DEFAULT_ANISOTROPY=1;var Ee=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,w=(f+1)/2,b=(h+u)/4,E=(d+x)/4,T=(g+m)/4;return v>_&&v>w?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=E/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=T/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=E/s,i=T/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new Qe(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),Uo.subVectors(this.max,Pr),Ls.subVectors(t.a,Pr),Ns.subVectors(t.b,Pr),Fs.subVectors(t.c,Pr),Vi.subVectors(Ns,Ls),Gi.subVectors(Fs,Ns),rs.subVectors(Ls,Fs);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-rs.z,rs.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,rs.z,0,-rs.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-rs.y,rs.x,0];return!Mc(e,Ls,Ns,Fs,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Ls,Ns,Fs,Uo))?!1:(Oo.crossVectors(Vi,Gi),e=[Oo.x,Oo.y,Oo.z],Mc(e,Ls,Ns,Fs,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Hn=new Y,Bo=new Jn,Ls=new Y,Ns=new Y,Fs=new Y,Vi=new Y,Gi=new Y,rs=new Y,Pr=new Y,Uo=new Y,Oo=new Y,os=new Y;function Mc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){os.fromArray(r,s);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $p=new Jn,Lr=new Y,bc=new Y,bi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$p.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(bc)),this.expandByPoint(Lr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pi=new Y,wc=new Y,zo=new Y,Wi=new Y,Sc=new Y,ko=new Y,Ec=new Y,Js=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(wc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Wi.dot(this.direction),l=-Wi.dot(zo),c=Wi.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(wc).addScaledVector(zo,u),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,s){Sc.subVectors(e,t),ko.subVectors(n,t),Ec.crossVectors(Sc,ko);let o=this.direction.dot(Ec),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(ko.crossVectors(Wi,ko));if(l<0)return null;let c=a*this.direction.dot(Sc.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(Ec);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class r{constructor(t,e,n,i,s,o,a,l,c,h,d,u,p,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,p,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),s=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,jp)}lookAt(t,e,n){let i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),qi.crossVectors(n,_n),qi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),qi.crossVectors(n,_n)),qi.normalize(),Ho.crossVectors(_n,qi),i[0]=qi.x,i[4]=Ho.x,i[8]=_n.x,i[1]=qi.y,i[5]=Ho.y,i[9]=_n.y,i[2]=qi.z,i[6]=Ho.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],v=n[7],_=n[11],w=n[15],b=i[0],E=i[4],T=i[8],S=i[12],M=i[1],P=i[5],F=i[9],B=i[13],G=i[2],H=i[6],z=i[10],K=i[14],N=i[3],rt=i[7],yt=i[11],_t=i[15];return s[0]=o*b+a*M+l*G+c*N,s[4]=o*E+a*P+l*H+c*rt,s[8]=o*T+a*F+l*z+c*yt,s[12]=o*S+a*B+l*K+c*_t,s[1]=h*b+d*M+u*G+p*N,s[5]=h*E+d*P+u*H+p*rt,s[9]=h*T+d*F+u*z+p*yt,s[13]=h*S+d*B+u*K+p*_t,s[2]=g*b+x*M+m*G+f*N,s[6]=g*E+x*P+m*H+f*rt,s[10]=g*T+x*F+m*z+f*yt,s[14]=g*S+x*B+m*K+f*_t,s[3]=y*b+v*M+_*G+w*N,s[7]=y*E+v*P+_*H+w*rt,s[11]=y*T+v*F+_*z+w*yt,s[15]=y*S+v*B+_*K+w*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*p-n*l*p)+x*(+e*l*p-e*c*u+s*o*u-i*o*p+i*c*h-s*l*h)+m*(+e*c*d-e*a*p-s*o*d+n*o*p+s*a*h-n*c*h)+f*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],y=d*m*c-x*u*c+x*l*p-a*m*p-d*l*f+a*u*f,v=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,_=h*x*c-g*d*c+g*a*p-o*x*p-h*a*f+o*d*f,w=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,b=e*y+n*v+i*_+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=y*E,t[1]=(x*u*s-d*m*s-x*i*p+n*m*p+d*i*f-n*u*f)*E,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*f+n*l*f)*E,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*p-n*l*p)*E,t[4]=v*E,t[5]=(h*m*s-g*u*s+g*i*p-e*m*p-h*i*f+e*u*f)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*f-e*l*f)*E,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*p+e*l*p)*E,t[8]=_*E,t[9]=(g*d*s-h*x*s-g*n*p+e*x*p+h*n*f-e*d*f)*E,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*f+e*a*f)*E,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*p-e*a*p)*E,t[12]=w*E,t[13]=(h*x*i-g*d*i+g*n*u-e*x*u-h*n*m+e*d*m)*E,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,g=s*d,x=o*h,m=o*d,f=a*d,y=l*c,v=l*h,_=l*d,w=n.x,b=n.y,E=n.z;return i[0]=(1-(x+f))*w,i[1]=(p+_)*w,i[2]=(g-v)*w,i[3]=0,i[4]=(p-_)*b,i[5]=(1-(u+f))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+v)*E,i[9]=(m-y)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ds.set(i[0],i[1],i[2]).length(),o=Ds.set(i[4],i[5],i[6]).length(),a=Ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Vn.copy(this);let c=1/s,h=1/o,d=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Wn,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Wn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Vr)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Wn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Wn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Vr)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new Y,Vn=new se,Zp=new Y(0,0,0),jp=new Y(1,1,1),qi=new Y,Ho=new Y,_n=new Y,Fu=new se,Du=new Se,Be=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Bu=new Y,Bs=new Se,mi=new se,Vo=new Y,Nr=new Y,Jp=new Y,Qp=new Se,Uu=new Y(1,0,0),Ou=new Y(0,1,0),zu=new Y(0,0,1),ku={type:"added"},tm={type:"removed"},Us={type:"childadded",child:null},Tc={type:"childremoved",child:null},We=class r extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Y,e=new Be,n=new Se,i=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Kt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Nr,Vo,this.up):mi.lookAt(Vo,Nr,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(mi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new Y(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new Y,gi=new Y,Ac=new Y,yi=new Y,Os=new Y,zs=new Y,Hu=new Y,Rc=new Y,Cc=new Y,Ic=new Y,Pc=new Ee,Lc=new Ee,Nc=new Ee,jn=class r{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Gn.subVectors(i,e),gi.subVectors(n,e),Ac.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(gi),l=Gn.dot(Ac),c=gi.dot(gi),h=gi.dot(Ac),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Pc.setScalar(0),Lc.setScalar(0),Nc.setScalar(0),Pc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Pc,s.x),o.addScaledVector(Lc,s.y),o.addScaledVector(Nc,s.z),o}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),gi.subVectors(t,e),Gn.cross(gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Os.subVectors(i,n),zs.subVectors(s,n),Rc.subVectors(t,n);let l=Os.dot(Rc),c=zs.dot(Rc);if(l<=0&&c<=0)return e.copy(n);Cc.subVectors(t,i);let h=Os.dot(Cc),d=zs.dot(Cc);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Os,o);Ic.subVectors(t,s);let p=Os.dot(Ic),g=zs.dot(Ic);if(g>=0&&p<=g)return e.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zs,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Hu.subVectors(s,i),a=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(Hu,a);let f=1/(m+x+u);return o=x*f,a=u*f,e.copy(n).addScaledVector(Os,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Fc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Wp(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Fc(o,s,t+1/3),this.g=Fc(o,s,t),this.b=Fc(o,s,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return le.workingToColorSpace(Je.copy(this),t),Math.round(ie(Je.r*255,0,255))*65536+Math.round(ie(Je.g*255,0,255))*256+Math.round(ie(Je.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,s=Je.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=qe){le.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Go);let n=gc(Xi.h,Go.h,e),i=gc(Xi.s,Go.s,e),s=gc(Xi.l,Go.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new qt;qt.NAMES=Yd;var em=0,Qn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=hs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new Y,Wo=new mt,nm=0,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var Wr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},im=0,Dn=new se,Dc=new We,ks=new Y,Mn=new Jn,Fr=new Jn,Ve=new Y,fe=class r extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(Mn.min,Fr.min),Mn.expandByPoint(Ve),Ve.addVectors(Mn.max,Fr.max),Mn.expandByPoint(Ve)):(Mn.expandByPoint(Fr.min),Mn.expandByPoint(Fr.max))}Mn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),Ve.add(ks)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new Y,l[T]=new Y;let c=new Y,h=new Y,d=new Y,u=new mt,p=new mt,g=new mt,x=new Y,m=new Y;function f(T,S,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[T].add(x),a[S].add(x),a[M].add(x),l[T].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,S=y.length;T<S;++T){let M=y[T],P=M.start,F=M.count;for(let B=P,G=P+F;B<G;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new Y,_=new Y,w=new Y,b=new Y;function E(T){w.fromBufferAttribute(i,T),b.copy(w);let S=a[T];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(b,S);let P=_.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,P)}for(let T=0,S=y.length;T<S;++T){let M=y[T],P=M.start,F=M.count;for(let B=P,G=P+F;B<G;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new se,as=new Js,qo=new bi,Gu=new Y,Xo=new Y,Yo=new Y,$o=new Y,Bc=new Y,Zo=new Y,Wu=new Y,jo=new Y,he=class extends We{constructor(t=new fe,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Bc.fromBufferAttribute(d,t),o?Zo.addScaledVector(Bc,h):Zo.addScaledVector(Bc.sub(e),h))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),as.copy(t.ray).recast(t.near),!(qo.containsPoint(as.origin)===!1&&(as.intersectSphere(qo,Gu)===null||as.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(s).invert(),as.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=v;_<w;_+=3){let b=a.getX(_),E=a.getX(_+1),T=a.getX(_+2);i=Ko(this,f,t,n,c,h,d,b,E,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Ko(this,o,t,n,c,h,d,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=v;_<w;_+=3){let b=_,E=_+1,T=_+2;i=Ko(this,f,t,n,c,h,d,b,E,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,_=m+2;i=Ko(this,o,t,n,c,h,d,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function sm(r,t,e,n,i,s,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===_i,a),l===null)return null;jo.copy(a),jo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:r}}function Ko(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Xo),r.getVertexPosition(l,Yo),r.getVertexPosition(c,$o);let h=sm(r,t,e,n,Xo,Yo,$o,Wu);if(h){let d=new Y;jn.getBarycoord(Wu,Xo,Yo,$o,d),i&&(h.uv=jn.getInterpolatedAttribute(i,a,l,c,d,new mt)),s&&(h.uv1=jn.getInterpolatedAttribute(s,a,l,c,d,new mt)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,d,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};jn.getNormal(Xo,Yo,$o,u.normal),h.face=u,h.barycoord=d}return h}var tn=class r extends fe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(x,m,f,y,v,_,w,b,E,T,S){let M=_/E,P=w/T,F=_/2,B=w/2,G=b/2,H=E+1,z=T+1,K=0,N=0,rt=new Y;for(let yt=0;yt<z;yt++){let _t=yt*P-B;for(let vt=0;vt<H;vt++){let kt=vt*M-F;rt[x]=kt*y,rt[m]=_t*v,rt[f]=G,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[f]=b>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(vt/E),d.push(1-yt/T),K+=1}}for(let yt=0;yt<T;yt++)for(let _t=0;_t<E;_t++){let vt=u+_t+H*yt,kt=u+_t+H*(yt+1),Z=u+(_t+1)+H*(yt+1),V=u+(_t+1)+H*yt;l.push(vt,kt,V),l.push(kt,Z,V),N+=6}a.addGroup(p,N,S),p+=N,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(r){let t={};for(let e=0;e<r.length;e++){let n=Ms(r[e]);for(let i in n)t[i]=n[i]}return t}function rm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function vh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var $d={clone:Ms,merge:nn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new Y,qu=new mt,Xu=new mt,Ge=class extends Xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Xu),e.subVectors(Xu,qu)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Vs=1,ma=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(Hs,Vs,t,e);i.layers=this.layers,this.add(i);let s=new Ge(Hs,Vs,t,e);s.layers=this.layers,this.add(s);let o=new Ge(Hs,Vs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Hs,Vs,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Hs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Hs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends Qe{constructor(t=[],e=vs,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ga=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ai});s.uniforms.tEquirect.value=e;let o=new he(i,s),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=wn),new ma(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},ae=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var wi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Be,this.environmentIntensity=1,this.environmentRotation=new Be,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ya=class extends Qe{constructor(t=null,e=1,n=1,i,s,o,a,l,c=pn,h=pn,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new se,Yu=new se,Jo=[],$u=new Jn,cm=new se,Dr=new he,Br=new bi,an=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),$u.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Br.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gs),Yu.multiplyMatrices(n,Gs),Dr.matrixWorld=Yu,Dr.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){let l=Jo[o];l.instanceId=s,l.object=this,e.push(l)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(i*this.count),i,this.count,Qa,Yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new Y,hm=new Y,um=new Kt,Bn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Uc.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),i=this.coplanarPoint(Uc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new bi,dm=new mt(.5,.5),Qo=new Y,er=class{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,s=new Bn,o=new Bn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],y=s[12],v=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-o,p-h,f-g,w-y).normalize(),i[1].setComponents(c+o,p+h,f+g,w+y).normalize(),i[2].setComponents(c+a,p+d,f+x,w+v).normalize(),i[3].setComponents(c-a,p-d,f-x,w-v).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,p-u,f-m,w-_).normalize();else if(i[4].setComponents(c-l,p-u,f-m,w-_).normalize(),e===Wn)i[5].setComponents(c+l,p+u,f+m,w+_).normalize();else if(e===Vr)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=dm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Qo.x=i.normal.x>0?t.max.x:t.min.x,Qo.y=i.normal.y>0?t.max.y:t.min.y,Qo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xa=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new se,Yc=new Js,ta=new bi,ea=new Y,fs=class extends We{constructor(t=new fe,e=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=s,t.ray.intersectsSphere(ta)===!1)return;Zu.copy(i).invert(),Yc.copy(t.ray).applyMatrix4(Zu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);ea.fromBufferAttribute(d,m),ju(ea,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,x=p;g<x;g++)ea.fromBufferAttribute(d,g),ju(ea,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ju(r,t,e,n,i,s,o){let a=Yc.distanceSqToPoint(r);if(a<e){let l=new Y;Yc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ps=class extends Qe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends Qe{constructor(t,e,n=ts,i,s,o,a=pn,l=pn,c,h=$s,d=1){if(h!==$s&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class r extends fe{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,g=n*2+s,x=i+1,m=new Y,f=new Y;for(let y=0;y<=g;y++){let v=0,_=0,w=0,b=0;if(y<=n){let S=y/n,M=S*Math.PI/2;_=-h-t*Math.cos(M),w=t*Math.sin(M),b=-t*Math.cos(M),v=S*d}else if(y<=n+s){let S=(y-n)/s;_=-h+S*e,w=t,b=0,v=d+S*u}else{let S=(y-n-s)/n,M=S*Math.PI/2;_=h+t*Math.sin(M),w=t*Math.cos(M),b=t*Math.sin(M),v=d+u+S*d}let E=Math.max(0,Math.min(1,v/p)),T=0;y===0?T=.5/i:y===g&&(T=-.5/i);for(let S=0;S<=i;S++){let M=S/i,P=M*Math.PI*2,F=Math.sin(P),B=Math.cos(P);f.x=-w*B,f.y=_,f.z=w*F,a.push(f.x,f.y,f.z),m.set(-w*B,b,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+T,E)}if(y>0){let S=(y-1)*x;for(let M=0;M<i;M++){let P=S+M,F=S+M+1,B=y*x+M,G=y*x+M+1;o.push(P,F,B),o.push(F,G,B)}}}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Kr=class r extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new Y,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class r extends fe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,x=[],m=n/2,f=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function y(){let _=new Y,w=new Y,b=0,E=(e-t)/n;for(let T=0;T<=s;T++){let S=[],M=T/s,P=M*(e-t)+t;for(let F=0;F<=i;F++){let B=F/i,G=B*l+a,H=Math.sin(G),z=Math.cos(G);w.x=P*H,w.y=-M*n+m,w.z=P*z,d.push(w.x,w.y,w.z),_.set(H,E,z).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-M),S.push(g++)}x.push(S)}for(let T=0;T<i;T++)for(let S=0;S<s;S++){let M=x[S][T],P=x[S+1][T],F=x[S+1][T+1],B=x[S][T+1];(t>0||S!==0)&&(h.push(M,P,B),b+=3),(e>0||S!==s-1)&&(h.push(P,F,B),b+=3)}c.addGroup(f,b,0),f+=b}function v(_){let w=g,b=new mt,E=new Y,T=0,S=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let F=0;F<=i;F++){let G=F/i*l+a,H=Math.cos(G),z=Math.sin(G);E.x=S*z,E.y=m*M,E.z=S*H,d.push(E.x,E.y,E.z),u.push(0,M,0),b.x=H*.5+.5,b.y=z*.5*M+.5,p.push(b.x,b.y),g++}for(let F=0;F<i;F++){let B=w+F,G=P+F;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),T+=3}c.addGroup(f,T,_===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var va=class r extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new Y,_=new Y,w=new Y;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],_),p(e[b+2],w),l(v,_,w,y)}function l(y,v,_,w){let b=w+1,E=[];for(let T=0;T<=b;T++){E[T]=[];let S=y.clone().lerp(_,T/b),M=v.clone().lerp(_,T/b),P=b-T;for(let F=0;F<=P;F++)F===0&&T===b?E[T][F]=S:E[T][F]=S.clone().lerp(M,F/P)}for(let T=0;T<b;T++)for(let S=0;S<2*(b-T)-1;S++){let M=Math.floor(S/2);S%2===0?(u(E[T][M+1]),u(E[T+1][M]),u(E[T][M])):(u(E[T][M+1]),u(E[T+1][M+1]),u(E[T+1][M]))}}function c(y){let v=new Y;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new Y;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;o.push(_,1-w)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],w=o[y+4],b=Math.max(v,_,w),E=Math.min(v,_,w);b>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new Y,v=new Y,_=new Y,w=new Y,b=new mt,E=new mt,T=new mt;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),w.copy(y).add(v).add(_).divideScalar(3);let P=m(w);x(b,M+0,y,P),x(E,M+2,v,P),x(T,M+4,_,P)}}function x(y,v,_,w){w<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new mt:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,i=[],s=[],o=[],a=new Y,l=new se;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new Y)}s[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(ie(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},nr=class extends En{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_a=class extends nr{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var na=new Y,Oc=new _h,zc=new _h,kc=new _h,ms=class extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Y){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(na.subVectors(i[0],i[1]).add(i[0]),c=na);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(na.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Oc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),zc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),kc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),kc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),zc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function fm(r,t){let e=1-r;return e*e*t}function pm(r,t){return 2*(1-r)*r*t}function mm(r,t){return r*r*t}function Or(r,t,e,n){return fm(r,t)+pm(r,e)+mm(r,n)}function gm(r,t){let e=1-r;return e*e*e*t}function ym(r,t){let e=1-r;return 3*e*e*r*t}function xm(r,t){return 3*(1-r)*r*r*t}function vm(r,t){return r*r*r*t}function zr(r,t,e,n,i){return gm(r,t)+ym(r,e)+xm(r,n)+vm(r,i)}var Jr=class extends En{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,i.x,s.x,o.x,a.x),zr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ir=class extends En{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,i.x,s.x,o.x,a.x),zr(t,i.y,s.y,o.y,a.y),zr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends En{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends En{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends En{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Or(t,i.x,s.x,o.x),Or(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends En{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Or(t,i.x,s.x,o.x),Or(t,i.y,s.y,o.y),Or(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ku(a,l.x,c.x,h.x,d.x),Ku(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:ms,CubicBezierCurve:Jr,CubicBezierCurve3:ir,EllipseCurve:nr,LineCurve:Qr,LineCurve3:Ma,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),wa=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ba[i.type]().fromJSON(i))}return this}},ti=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new to(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Jr(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new nr(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xe=class extends ti{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ti().fromJSON(i))}return this}};function _m(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Zd(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Em(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){let p=r[u],g=r[u+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return io(s,o,e,a,l,c,0),o}function Zd(r,t,e,n,i){let s;if(i===Bm(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ju(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ju(o/n|0,r[o],r[o+1],s);return s&&sr(s,s.next)&&(ro(s),s=s.next),s}function gs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||we(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Im(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?bm(r,n,i,s):Mm(r)){t.push(l.i,r.i,c.i),ro(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=wm(gs(r),t),io(r,t,e,n,i,s,2)):o===2&&Sm(r,t,e,n,i,s):io(gs(r),t,e,n,i,s,1);break}}}function Mm(r){let t=r.prev,e=r,n=r.next;if(we(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),d=Math.min(a,l,c),u=Math.max(i,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Ur(i,a,s,l,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(r,t,e,n){let i=r.prev,s=r,o=r.next;if(we(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,d=s.y,u=o.y,p=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),f=$c(p,g,t,e,n),y=$c(x,m,t,e,n),v=r.prevZ,_=r.nextZ;for(;v&&v.z>=f&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ur(a,h,l,d,c,u,v.x,v.y)&&we(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ur(a,h,l,d,c,u,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ur(a,h,l,d,c,u,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ur(a,h,l,d,c,u,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wm(r,t){let e=r;do{let n=e.prev,i=e.next.next;!sr(n,i)&&Kd(n,e,e.next,i)&&so(n,i)&&so(i,n)&&(t.push(n.i,e.i,i.i),ro(e),ro(e.next),e=r=i),e=e.next}while(e!==r);return gs(e)}function Sm(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nm(o,a)){let l=Jd(o,a);o=gs(o,o.next),l=gs(l,l.next),io(o,t,e,n,i,s,0),io(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Em(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Zd(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Lm(c))}i.sort(Tm);for(let s=0;s<i.length;s++)e=Am(i[s],e);return e}function Tm(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Am(r,t){let e=Rm(r,t);if(!e)return t;let n=Jd(e,r);return gs(n,n.next),gs(e,e.next)}function Rm(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(sr(r,e))return e;do{if(sr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jd(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);so(e,r)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Cm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Cm(r,t){return we(r.prev,r,t.prev)<0&&we(t.next,r,r.next)<0}function Im(r,t,e,n){let i=r;do i.z===0&&(i.z=$c(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Pm(i)}function Pm(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function $c(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Lm(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function jd(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ur(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&jd(r,t,e,n,i,s,o,a)}function Nm(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Fm(r,t)&&(so(r,t)&&so(t,r)&&Dm(r,t)&&(we(r.prev,r,t.prev)||we(r,t.prev,t))||sr(r,t)&&we(r.prev,r,r.next)>0&&we(t.prev,t,t.next)>0)}function we(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function sr(r,t){return r.x===t.x&&r.y===t.y}function Kd(r,t,e,n){let i=sa(we(r,t,e)),s=sa(we(r,t,n)),o=sa(we(e,n,r)),a=sa(we(e,n,t));return!!(i!==s&&o!==a||i===0&&ia(r,e,t)||s===0&&ia(r,n,t)||o===0&&ia(e,r,n)||a===0&&ia(e,t,n))}function ia(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function sa(r){return r>0?1:r<0?-1:0}function Fm(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function so(r,t){return we(r.prev,r,r.next)<0?we(r,t,r.next)>=0&&we(r,r.prev,t)>=0:we(r,t,r.prev)<0||we(r,r.next,t)<0}function Dm(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Jd(r,t){let e=Zc(r.i,r.x,r.y),n=Zc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ju(r,t,e,n){let i=Zc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ro(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bm(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var jc=class{static triangulate(t,e,n=2){return _m(t,e,n)}},bn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Qu(t),td(n,t);let o=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,td(n,e[l]);let a=jc.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Qu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function td(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ji=class r extends fe{constructor(t=new Xe([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Um,v,_=!1,w,b,E,T;f&&(v=f.getSpacedPoints(h),_=!0,u=!1,w=f.computeFrenetFrames(h,!1),b=new Y,E=new Y,T=new Y),u||(m=0,p=0,g=0,x=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!bn.isClockWise(M)){M=M.reverse();for(let X=0,j=P.length;X<j;X++){let J=P[X];bn.isClockWise(J)&&(P[X]=J.reverse())}}function B(X){let J=10000000000000001e-36,et=X[0];for(let W=1;W<=X.length;W++){let D=W%X.length,ut=X[D],At=ut.x-et.x,Vt=ut.y-et.y,O=At*At+Vt*Vt,A=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(et.x),Math.abs(et.y)),it=J*A*A;if(O<=it){X.splice(D,1),W--;continue}et=ut}}B(M),P.forEach(B);let G=P.length,H=M;for(let X=0;X<G;X++){let j=P[X];M=M.concat(j)}function z(X,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(j,J)}let K=M.length;function N(X,j,J){let et,W,D,ut=X.x-j.x,At=X.y-j.y,Vt=J.x-X.x,O=J.y-X.y,A=ut*ut+At*At,it=ut*O-At*Vt;if(Math.abs(it)>Number.EPSILON){let lt=Math.sqrt(A),xt=Math.sqrt(Vt*Vt+O*O),ht=j.x-At/lt,Nt=j.y+ut/lt,Et=J.x-O/xt,Dt=J.y+Vt/xt,Bt=((Et-ht)*O-(Dt-Nt)*Vt)/(ut*O-At*Vt);et=ht+ut*Bt-X.x,W=Nt+At*Bt-X.y;let wt=et*et+W*W;if(wt<=2)return new mt(et,W);D=Math.sqrt(wt/2)}else{let lt=!1;ut>Number.EPSILON?Vt>Number.EPSILON&&(lt=!0):ut<-Number.EPSILON?Vt<-Number.EPSILON&&(lt=!0):Math.sign(At)===Math.sign(O)&&(lt=!0),lt?(et=-At,W=ut,D=Math.sqrt(A)):(et=ut,W=At,D=Math.sqrt(A/2))}return new mt(et/D,W/D)}let rt=[];for(let X=0,j=H.length,J=j-1,et=X+1;X<j;X++,J++,et++)J===j&&(J=0),et===j&&(et=0),rt[X]=N(H[X],H[J],H[et]);let yt=[],_t,vt=rt.concat();for(let X=0,j=G;X<j;X++){let J=P[X];_t=[];for(let et=0,W=J.length,D=W-1,ut=et+1;et<W;et++,D++,ut++)D===W&&(D=0),ut===W&&(ut=0),_t[et]=N(J[et],J[D],J[ut]);yt.push(_t),vt=vt.concat(_t)}let kt;if(m===0)kt=bn.triangulateShape(H,P);else{let X=[],j=[];for(let J=0;J<m;J++){let et=J/m,W=p*Math.cos(et*Math.PI/2),D=g*Math.sin(et*Math.PI/2)+x;for(let ut=0,At=H.length;ut<At;ut++){let Vt=z(H[ut],rt[ut],D);ft(Vt.x,Vt.y,-W),et===0&&X.push(Vt)}for(let ut=0,At=G;ut<At;ut++){let Vt=P[ut];_t=yt[ut];let O=[];for(let A=0,it=Vt.length;A<it;A++){let lt=z(Vt[A],_t[A],D);ft(lt.x,lt.y,-W),et===0&&O.push(lt)}et===0&&j.push(O)}}kt=bn.triangulateShape(X,j)}let Z=kt.length,V=g+x;for(let X=0;X<K;X++){let j=u?z(M[X],vt[X],V):M[X];_?(E.copy(w.normals[0]).multiplyScalar(j.x),b.copy(w.binormals[0]).multiplyScalar(j.y),T.copy(v[0]).add(E).add(b),ft(T.x,T.y,T.z)):ft(j.x,j.y,0)}for(let X=1;X<=h;X++)for(let j=0;j<K;j++){let J=u?z(M[j],vt[j],V):M[j];_?(E.copy(w.normals[X]).multiplyScalar(J.x),b.copy(w.binormals[X]).multiplyScalar(J.y),T.copy(v[X]).add(E).add(b),ft(T.x,T.y,T.z)):ft(J.x,J.y,d/h*X)}for(let X=m-1;X>=0;X--){let j=X/m,J=p*Math.cos(j*Math.PI/2),et=g*Math.sin(j*Math.PI/2)+x;for(let W=0,D=H.length;W<D;W++){let ut=z(H[W],rt[W],et);ft(ut.x,ut.y,d+J)}for(let W=0,D=P.length;W<D;W++){let ut=P[W];_t=yt[W];for(let At=0,Vt=ut.length;At<Vt;At++){let O=z(ut[At],_t[At],et);_?ft(O.x,O.y+v[h-1].y,v[h-1].x+J):ft(O.x,O.y,d+J)}}}R(),C();function R(){let X=i.length/3;if(u){let j=0,J=K*j;for(let et=0;et<Z;et++){let W=kt[et];Q(W[2]+J,W[1]+J,W[0]+J)}j=h+m*2,J=K*j;for(let et=0;et<Z;et++){let W=kt[et];Q(W[0]+J,W[1]+J,W[2]+J)}}else{for(let j=0;j<Z;j++){let J=kt[j];Q(J[2],J[1],J[0])}for(let j=0;j<Z;j++){let J=kt[j];Q(J[0]+K*h,J[1]+K*h,J[2]+K*h)}}n.addGroup(X,i.length/3-X,0)}function C(){let X=i.length/3,j=0;nt(H,j),j+=H.length;for(let J=0,et=P.length;J<et;J++){let W=P[J];nt(W,j),j+=W.length}n.addGroup(X,i.length/3-X,1)}function nt(X,j){let J=X.length;for(;--J>=0;){let et=J,W=J-1;W<0&&(W=X.length-1);for(let D=0,ut=h+m*2;D<ut;D++){let At=K*D,Vt=K*(D+1),O=j+et+At,A=j+W+At,it=j+W+Vt,lt=j+et+Vt;Mt(O,A,it,lt)}}}function ft(X,j,J){l.push(X),l.push(j),l.push(J)}function Q(X,j,J){Ct(X),Ct(j),Ct(J);let et=i.length/3,W=y.generateTopUV(n,i,et-3,et-2,et-1);U(W[0]),U(W[1]),U(W[2])}function Mt(X,j,J,et){Ct(X),Ct(j),Ct(et),Ct(j),Ct(J),Ct(et);let W=i.length/3,D=y.generateSideWallUV(n,i,W-6,W-3,W-2,W-1);U(D[0]),U(D[1]),U(D[3]),U(D[1]),U(D[2]),U(D[3])}function Ct(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function U(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Om(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ba[i.type]().fromJSON(i)),new r(n,t.options)}},Um={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(s,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],g=t[i*3+2],x=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-d),new mt(u,1-g),new mt(x,1-f)]:[new mt(a,1-l),new mt(h,1-d),new mt(p,1-g),new mt(m,1-f)]}};function Om(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ei=class r extends fe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ie(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,d=new Y,u=new mt,p=new Y,g=new Y,x=new Y,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*i,_=Math.sin(v),w=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*w,o.push(d.x,d.y,d.z),u.x=y/e,u.y=b/(t.length-1),a.push(u.x,u.y);let E=l[3*b+0]*_,T=l[3*b+1],S=l[3*b+0]*w;c.push(E,T,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,w=_,b=_+t.length,E=_+t.length+1,T=_+1;s.push(w,b,T),s.push(E,T,b)}this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},oo=class r extends va{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},en=class r extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let y=f*u-o;for(let v=0;v<c;v++){let _=v*d-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,_=y+c*(f+1),w=y+1+c*(f+1),b=y+1+c*f;p.push(v,_,b),p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},rr=class r extends fe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,p=new Y,g=new mt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let f=s+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let f=0;f<n;f++){let y=f+m,v=y,_=y+n+1,w=y+n+2,b=y+1;a.push(v,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ao=class r extends fe{constructor(t=new Xe([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(i,3)),this.setAttribute("normal",new Jt(s,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let d=i.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;bn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let y=g[m];bn.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=bn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let y=g[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,f=x.length;m<f;m++){let y=x[m],v=y[0]+d,_=y[1]+d,w=y[2]+d;n.push(v,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function zm(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Tn=class r extends fe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Y,u=new Y,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let b=w/e;d.x=-t*Math.cos(i+b*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+b*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(b+_,1-v),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let v=h[f][y+1],_=h[f][y],w=h[f+1][y],b=h[f+1][y+1];(f!==0||o>0)&&p.push(v,_,b),(f!==n-1||l<Math.PI)&&p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ei=class r extends fe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new Y,d=new Y,u=new Y;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*s,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,y=(i+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var or=class r extends fe{constructor(t=new eo(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,l=new Y,c=new mt,h=new Y,d=[],u=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function x(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),y(),f()}function m(v){h=t.getPointAt(v/e,h);let _=o.normals[v],w=o.binormals[v];for(let b=0;b<=i;b++){let E=b/i*Math.PI*2,T=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+T*w.x,l.y=S*_.y+T*w.y,l.z=S*_.z+T*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){let w=(i+1)*(v-1)+(_-1),b=(i+1)*v+(_-1),E=(i+1)*v+_,T=(i+1)*(v-1)+_;g.push(w,b,T),g.push(b,E,T)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)c.x=v/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var lo=class extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Sa=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ni=class extends Sa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ea=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function km(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:s=t,a=2*e-n;break;case Wc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*n-e;break;case Wc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let w=0;w!==a;++w)s[w]=f*o[h+w]+y*o[c+w]+v*o[l+w]+_*o[d+w];return s}},Ra=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Ca=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&km(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ha;var Ki=class extends An{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};Ia.prototype.ValueTypeName="color";var Pa=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="number";var La=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Se.slerpFlat(s,0,o,c-a,o,c,l);return s}},co=class extends An{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends An{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends An{constructor(t,e,n,i){super(t,e,n,i)}};Na.prototype.ValueTypeName="vector";var Xs={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Fa=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new Fa,Ti=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},Kc=class extends Error{constructor(t,e){super(t),this.response=e}},ho=class extends Ti{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Xs.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(xi[t]!==void 0){xi[t].push({onLoad:e,onProgress:n,onError:i});return}xi[t]=[],xi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){d.read().then(({done:v,value:_})=>{if(v)f.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let b=0,E=h.length;b<E;b++){let T=h[b];T.onProgress&&T.onProgress(w)}f.enqueue(_),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Kc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Xs.add(`file:${t}`,c);let h=xi[t];delete xi[t];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=xi[t];if(h===void 0)throw this.manager.itemError(t),c;delete xi[t];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ws=new WeakMap,Da=class extends Ti{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Xs.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=Ws.get(o);d===void 0&&(d=[],Ws.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Zs("img");function l(){h(),e&&e(this);let d=Ws.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Ws.delete(this),s.manager.itemEnd(t)}function c(d){h(),i&&i(d),Xs.remove(`image:${t}`);let u=Ws.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(d)}Ws.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xs.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var uo=class extends Ti{constructor(t){super(t)}load(t,e,n,i){let s=new Qe,o=new Da(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Ba=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Hc=new se,ed=new Y,nd=new Y,Jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fo=class extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qc=class extends Jc{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ua=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Mh="\\[\\]\\.:\\/",Hm=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Vm="[^"+Mh.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Wm=/(WCOD+)?/.source.replace("WCOD",Vm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Ym=new RegExp("^"+Gm+Wm+qm+Xm+"$"),$m=["material","materials","bones","map"],th=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);$m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=th;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var db=new Float32Array(1);var id=new se,po=class{constructor(t,e,n=0,i=1/0){this.ray=new Js(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(id),this}intersectObject(t,e=!0,n=[]){return eh(t,this,n,e),n.sort(sd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)eh(t[i],this,n,e);return n.sort(sd),n}};function sd(r,t){return r.distance-t.distance}function eh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)eh(s[o],t,e,!0)}}var rd=new mt,mo=class{constructor(t=new mt(1/0,1/0),e=new mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var qn=class{constructor(){this.type="ShapePath",this.color=new qt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ti,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,s,o){return this.currentPath.bezierCurveTo(t,e,n,i,s,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(f){let y=[];for(let v=0,_=f.length;v<_;v++){let w=f[v],b=new Xe;b.curves=w.curves,y.push(b)}return y}function n(f,y){let v=y.length,_=!1;for(let w=v-1,b=0;b<v;w=b++){let E=y[w],T=y[b],S=T.x-E.x,M=T.y-E.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(E=y[b],S=-S,T=y[w],M=-M),f.y<E.y||f.y>T.y)continue;if(f.y===E.y){if(f.x===E.x)return!0}else{let P=M*(f.x-E.x)-S*(f.y-E.y);if(P===0)return!0;if(P<0)continue;_=!_}}else{if(f.y!==E.y)continue;if(T.x<=f.x&&f.x<=E.x||E.x<=f.x&&f.x<=T.x)return!0}}return _}let i=bn.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,l,c=[];if(s.length===1)return a=s[0],l=new Xe,l.curves=a.curves,c.push(l),c;let h=!i(s[0].getPoints());h=t?!h:h;let d=[],u=[],p=[],g=0,x;u[g]=void 0,p[g]=[];for(let f=0,y=s.length;f<y;f++)a=s[f],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!h&&u[g]&&g++,u[g]={s:new Xe,p:x},u[g].s.curves=a.curves,h&&g++,p[g]=[]):p[g].push({h:a,p:x[0]});if(!u[0])return e(s);if(u.length>1){let f=!1,y=0;for(let v=0,_=u.length;v<_;v++)d[v]=[];for(let v=0,_=u.length;v<_;v++){let w=p[v];for(let b=0;b<w.length;b++){let E=w[b],T=!0;for(let S=0;S<u.length;S++)n(E.p,u[S].p)&&(v!==S&&y++,T?(T=!1,d[S].push(E)):f=!0);T&&d[v].push(E)}}y>0&&f===!1&&(p=d)}let m;for(let f=0,y=u.length;f<y;f++){l=u[f].s,c.push(l),m=p[f];for(let v=0,_=m.length;v<_;v++)l.holes.push(m[v].h)}return c}};function wh(r,t,e,n){let i=Zm(n);switch(e){case dh:return r*t;case Qa:return r*t/i.components*i.byteLength;case tl:return r*t/i.components*i.byteLength;case ph:return r*t*2/i.components*i.byteLength;case el:return r*t*2/i.components*i.byteLength;case fh:return r*t*3/i.components*i.byteLength;case Un:return r*t*4/i.components*i.byteLength;case nl:return r*t*4/i.components*i.byteLength;case xo:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _o:case Mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(r,16)*Math.max(t,8)/4;case il:case rl:return Math.max(r,8)*Math.max(t,8)/2;case al:case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case El:case Tl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Cl:case Il:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(r){switch(r){case Xn:case lh:return{byteLength:1,components:1};case ar:case ch:case lr:return{byteLength:2,components:1};case Ka:case Ja:return{byteLength:2,components:4};case ts:case ja:case Yn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sf(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Km(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,jg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,wy=`#define TOON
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
}`,Sy=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Jm,alphahash_pars_fragment:Qm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:yg,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:_g,common:Mg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Wg,envmap_vertex:Fg,fog_vertex:Dg,fog_pars_vertex:Bg,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:zg,lightmap_pars_fragment:kg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:jg,lights_fragment_begin:Kg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:d0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:y0,normal_pars_vertex:x0,normal_vertex:v0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:S0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:I0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:F0,shadowmap_vertex:D0,shadowmask_pars_fragment:B0,skinbase_vertex:U0,skinning_pars_vertex:O0,skinning_vertex:z0,skinnormal_vertex:k0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:Y0,uv_pars_vertex:$0,uv_vertex:Z0,worldpos_vertex:j0,background_vert:K0,background_frag:J0,backgroundCube_vert:Q0,backgroundCube_frag:ty,cube_vert:ey,cube_frag:ny,depth_vert:iy,depth_frag:sy,distanceRGBA_vert:ry,distanceRGBA_frag:oy,equirect_vert:ay,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:dy,meshlambert_vert:fy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:yy,meshnormal_frag:xy,meshphong_vert:vy,meshphong_frag:_y,meshphysical_vert:My,meshphysical_frag:by,meshtoon_vert:wy,meshtoon_frag:Sy,points_vert:Ey,points_frag:Ty,shadow_vert:Ay,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Iy},Ft={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},si={basic:{uniforms:nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([Ft.points,Ft.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([Ft.common,Ft.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([Ft.sprite,Ft.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:nn([Ft.common,Ft.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:nn([Ft.lights,Ft.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};si.physical={uniforms:nn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Pl={r:0,b:0,g:0},bs=new Be,Py=new se;function Ly(r,t,e,n,i,s,o){let a=new qt(0),l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,w=g(v);w===null?f(a,l):w&&w.isColor&&(f(w,1),_=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===go)?(h===void 0&&(h=new he(new tn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ms(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(_.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(bs)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==de,(d!==w||u!==w.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,p=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new he(new en(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ms(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(Pl,vh(r)),n.buffers.color.setClear(Pl.r,Pl.g,Pl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function Ny(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(M,P,F,B,G){let H=!1,z=d(B,F,P);s!==z&&(s=z,c(s.object)),H=p(M,B,F,G),H&&g(M,B,F,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(M,P,F,B),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,P,F){let B=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let H=G[P.id];H===void 0&&(H={},G[P.id]=H);let z=H[B];return z===void 0&&(z=u(l()),H[B]=z),z}function u(M){let P=[],F=[],B=[];for(let G=0;G<e;G++)P[G]=0,F[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,P,F,B){let G=s.attributes,H=P.attributes,z=0,K=F.getAttributes();for(let N in K)if(K[N].location>=0){let yt=G[N],_t=H[N];if(_t===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),yt===void 0||yt.attribute!==_t||_t&&yt.data!==_t.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(M,P,F,B){let G={},H=P.attributes,z=0,K=F.getAttributes();for(let N in K)if(K[N].location>=0){let yt=H[N];yt===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor));let _t={};_t.attribute=yt,yt&&yt.data&&(_t.data=yt.data),G[N]=_t,z++}s.attributes=G,s.attributesNum=z,s.index=B}function x(){let M=s.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let F=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;F[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),G[M]!==P&&(r.vertexAttribDivisor(M,P),G[M]=P)}function y(){let M=s.newAttributes,P=s.enabledAttributes;for(let F=0,B=P.length;F<B;F++)P[F]!==M[F]&&(r.disableVertexAttribArray(F),P[F]=0)}function v(M,P,F,B,G,H,z){z===!0?r.vertexAttribIPointer(M,P,F,G,H):r.vertexAttribPointer(M,P,F,B,G,H)}function _(M,P,F,B){x();let G=B.attributes,H=F.getAttributes(),z=P.defaultAttributeValues;for(let K in H){let N=H[K];if(N.location>=0){let rt=G[K];if(rt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let yt=rt.normalized,_t=rt.itemSize,vt=t.get(rt);if(vt===void 0)continue;let kt=vt.buffer,Z=vt.type,V=vt.bytesPerElement,R=Z===r.INT||Z===r.UNSIGNED_INT||rt.gpuType===ja;if(rt.isInterleavedBufferAttribute){let C=rt.data,nt=C.stride,ft=rt.offset;if(C.isInstancedInterleavedBuffer){for(let Q=0;Q<N.locationSize;Q++)f(N.location+Q,C.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);r.bindBuffer(r.ARRAY_BUFFER,kt);for(let Q=0;Q<N.locationSize;Q++)v(N.location+Q,_t/N.locationSize,Z,yt,nt*V,(ft+_t/N.locationSize*Q)*V,R)}else{if(rt.isInstancedBufferAttribute){for(let C=0;C<N.locationSize;C++)f(N.location+C,rt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let C=0;C<N.locationSize;C++)m(N.location+C);r.bindBuffer(r.ARRAY_BUFFER,kt);for(let C=0;C<N.locationSize;C++)v(N.location+C,_t/N.locationSize,Z,yt,_t*V,_t/N.locationSize*C*V,R)}}else if(z!==void 0){let yt=z[K];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(N.location,yt);break;case 3:r.vertexAttrib3fv(N.location,yt);break;case 4:r.vertexAttrib4fv(N.location,yt);break;default:r.vertexAttrib1fv(N.location,yt)}}}}y()}function w(){T();for(let M in n){let P=n[M];for(let F in P){let B=P[F];for(let G in B)h(B[G].object),delete B[G];delete P[F]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let B=P[F];for(let G in B)h(B[G].object),delete B[G];delete P[F]}delete n[M.id]}function E(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let B=F[M.id];for(let G in B)h(B[G].object),delete B[G];delete F[M.id]}}function T(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Fy(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Un&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Xn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yn&&!T)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function By(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Bn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,v=y*4,_=f.clippingState||null;l.value=_,_=h(g,u,v,p);for(let w=0;w!==v;++w)_[w]=e[w];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Uy(r){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=vs:a===$a&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ya||a===$a)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var fr=4,tf=[.125,.215,.35,.446,.526,.582],Es=20,Sh=new fo,ef=new qt,Eh=null,Th=0,Ah=0,Rh=!1,Ss=(1+Math.sqrt(5))/2,dr=1/Ss,nf=[new Y(-Ss,dr,0),new Y(Ss,dr,0),new Y(-dr,0,Ss),new Y(dr,0,Ss),new Y(0,Ss,-dr),new Y(0,Ss,dr),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Oy=new Y,mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Oy}=s;Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eh,Th,Ah),this._renderer.xr.enabled=Rh,t.scissorTest=!1,Ll(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:lr,format:Un,colorSpace:ds,depthBuffer:!1},i=sf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zy(s)),this._blurMaterial=ky(s,t,e)}return i}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Sh)}_sceneToCubeUV(t,e,n,i,s){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(ef),d.toneMapping=Ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new Te({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new he(new tn,x),f=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,f=!0):(x.color.copy(ef),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let w=this._cubeSize;Ll(i,_*w,v>2?w:0,w,w),d.setRenderTarget(i),f&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===vs||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Ll(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nf[(i-s-1)%nf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new he(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Es-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Es;m>Es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let f=[],y=0;for(let E=0;E<Es;++E){let T=E/x,S=Math.exp(-T*T/2);f.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let _=this._sizeLods[i],w=3*_*(i>v-fr?i-v+fr:0),b=4*(this._cubeSize-_);Ll(e,w,b,3*_,2*_),l.setRenderTarget(e),l.render(d,Sh)}};function zy(r){let t=[],e=[],n=[],i=r,s=r-fr+1+tf.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-fr?l=tf[o-r+fr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,T=b>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];y.set(S,x*g*b),v.set(u,m*g*b);let M=[b,b,b,b,b,b];_.set(M,f*g*b)}let w=new fe;w.setAttribute("position",new Pe(y,x)),w.setAttribute("uv",new Pe(v,m)),w.setAttribute("faceIndex",new Pe(_,f)),t.push(w),i>fr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sf(r,t,e){let n=new Kn(r,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ll(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ky(r,t,e){let n=new Float32Array(Es),i=new Y(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function rf(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function of(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function Hy(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ya||l===$a,h=l===vs||l===_s;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new mr(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new mr(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gy(r,t,e,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];let p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],r.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],b=y[v+1],E=y[v+2];u.push(w,b,b,E,E,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,b=v+1,E=v+2;u.push(w,b,b,E,E,w)}}else return;let m=new(xh(u)?qr:Wr)(u,1);m.version=x;let f=s.get(d);f&&t.remove(f),s.set(d,m)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Wy(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){r.drawElements(n,p,s,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function qy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xy(r,t,e){let n=new WeakMap,i=new Ee;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*d),E=new Gr(b,_,w,d);E.type=Yn,E.needsUpdate=!0;let T=v*4;for(let M=0;M<d;M++){let P=m[M],F=f[M],B=y[M],G=_*w*4*M;for(let H=0;H<P.count;H++){let z=H*T;p===!0&&(i.fromBufferAttribute(P,H),b[G+z+0]=i.x,b[G+z+1]=i.y,b[G+z+2]=i.z,b[G+z+3]=0),g===!0&&(i.fromBufferAttribute(F,H),b[G+z+4]=i.x,b[G+z+5]=i.y,b[G+z+6]=i.z,b[G+z+7]=0),x===!0&&(i.fromBufferAttribute(B,H),b[G+z+8]=i.x,b[G+z+9]=i.y,b[G+z+10]=i.z,b[G+z+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:E,size:new mt(_,w)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Yy(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Ef=new Qe,af=new Zr(1,1),Tf=new Gr,Af=new pa,Rf=new Yr,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function yr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=lf[i];if(s===void 0&&(s=new Float32Array(i),lf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Oe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ze(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Fl(r,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function $y(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Zy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2fv(this.addr,t),ze(e,t)}}function jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;r.uniform3fv(this.addr,t),ze(e,t)}}function Ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4fv(this.addr,t),ze(e,t)}}function Jy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;df.set(n),r.uniformMatrix2fv(this.addr,!1,df),ze(e,n)}}function Qy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;uf.set(n),r.uniformMatrix3fv(this.addr,!1,uf),ze(e,n)}}function tx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;hf.set(n),r.uniformMatrix4fv(this.addr,!1,hf),ze(e,n)}}function ex(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2iv(this.addr,t),ze(e,t)}}function ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3iv(this.addr,t),ze(e,t)}}function sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4iv(this.addr,t),ze(e,t)}}function rx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2uiv(this.addr,t),ze(e,t)}}function ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3uiv(this.addr,t),ze(e,t)}}function lx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4uiv(this.addr,t),ze(e,t)}}function cx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(af.compareFunction=gh,s=af):s=Ef,e.setTexture2D(t||s,i)}function hx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Af,i)}function ux(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rf,i)}function dx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tf,i)}function fx(r){switch(r){case 5126:return $y;case 35664:return Zy;case 35665:return jy;case 35666:return Ky;case 35674:return Jy;case 35675:return Qy;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(r,t){r.uniform1fv(this.addr,t)}function mx(r,t){let e=yr(t,this.size,2);r.uniform2fv(this.addr,e)}function gx(r,t){let e=yr(t,this.size,3);r.uniform3fv(this.addr,e)}function yx(r,t){let e=yr(t,this.size,4);r.uniform4fv(this.addr,e)}function xx(r,t){let e=yr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function vx(r,t){let e=yr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function _x(r,t){let e=yr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Mx(r,t){r.uniform1iv(this.addr,t)}function bx(r,t){r.uniform2iv(this.addr,t)}function wx(r,t){r.uniform3iv(this.addr,t)}function Sx(r,t){r.uniform4iv(this.addr,t)}function Ex(r,t){r.uniform1uiv(this.addr,t)}function Tx(r,t){r.uniform2uiv(this.addr,t)}function Ax(r,t){r.uniform3uiv(this.addr,t)}function Rx(r,t){r.uniform4uiv(this.addr,t)}function Cx(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ef,s[o])}function Ix(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Af,s[o])}function Px(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Rf,s[o])}function Lx(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Tf,s[o])}function Nx(r){switch(r){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return yx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}var Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function ff(r,t){r.seq.push(t),r.map[t.id]=t}function Fx(r,t,e){let n=r.name,i=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),o=Ch.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ff(e,c===void 0?new Ih(a,r,t):new Ph(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Lh(a),ff(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Fx(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function pf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Dx=37297,Bx=0;function Ux(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new Kt;function Ox(r){le._getMatrix(mf,le.workingColorSpace,r);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case Hr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function gf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ux(r.getShaderSource(t),a)}else return s}function zx(r,t){let e=Ox(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(r,t){let e;switch(t){case Rd:e="Linear";break;case Cd:e="Reinhard";break;case Id:e="Cineon";break;case Pd:e="ACESFilmic";break;case Nd:e="AgX";break;case Xa:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new Y;function Hx(){le.getLuminanceCoefficients(Nl);let r=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Gx(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wx(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function bo(r){return r!==""}function yf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(r){return r.replace(qx,Yx)}var Xx=new Map;function Yx(r,t){let e=ne[t];if(e===void 0){let n=Xx.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nh(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(r){return r.replace($x,Zx)}function Zx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function _f(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function jx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Oa?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Kx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jx(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Qx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function tv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ev(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jx(e),c=Kx(e),h=Jx(e),d=Qx(e),u=tv(e),p=Vx(e),g=Gx(s),x=i.createProgram(),m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bo).join(`
`),f.length>0&&(f+=`
`)):(m=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),f=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ci?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=Nh(o),o=yf(o,e),o=xf(o,e),a=Nh(a),a=yf(a,e),a=xf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+o,_=y+f+a,w=pf(i,i.VERTEX_SHADER,v),b=pf(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(w)||"",G=i.getShaderInfoLog(b)||"",H=F.trim(),z=B.trim(),K=G.trim(),N=!0,rt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,w,b);else{let yt=gf(i,w,"vertex"),_t=gf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+yt+`
`+_t)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||K==="")&&(rt=!1);rt&&(P.diagnostics={runnable:N,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:K,prefix:f}})}i.deleteShader(w),i.deleteShader(b),T=new pr(i,x),S=Wx(i,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Dx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var nv=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(r,t,e,n,i,s,o){let a=new Qs,l=new Fh,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,F,B){let G=F.fog,H=B.geometry,z=S.isMeshStandardMaterial?F.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),N=K&&K.mapping===go?K.image.height:null,rt=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let yt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=yt!==void 0?yt.length:0,vt=0;H.morphAttributes.position!==void 0&&(vt=1),H.morphAttributes.normal!==void 0&&(vt=2),H.morphAttributes.color!==void 0&&(vt=3);let kt,Z,V,R;if(rt){let zt=si[rt];kt=zt.vertexShader,Z=zt.fragmentShader}else kt=S.vertexShader,Z=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),R=l.getFragmentShaderID(S);let C=r.getRenderTarget(),nt=r.state.buffers.depth.getReversed(),ft=B.isInstancedMesh===!0,Q=B.isBatchedMesh===!0,Mt=!!S.map,Ct=!!S.matcap,U=!!K,X=!!S.aoMap,j=!!S.lightMap,J=!!S.bumpMap,et=!!S.normalMap,W=!!S.displacementMap,D=!!S.emissiveMap,ut=!!S.metalnessMap,At=!!S.roughnessMap,Vt=S.anisotropy>0,O=S.clearcoat>0,A=S.dispersion>0,it=S.iridescence>0,lt=S.sheen>0,xt=S.transmission>0,ht=Vt&&!!S.anisotropyMap,Nt=O&&!!S.clearcoatMap,Et=O&&!!S.clearcoatNormalMap,Dt=O&&!!S.clearcoatRoughnessMap,Bt=it&&!!S.iridescenceMap,wt=it&&!!S.iridescenceThicknessMap,Pt=lt&&!!S.sheenColorMap,$t=lt&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,It=!!S.specularColorMap,Xt=!!S.specularIntensityMap,k=xt&&!!S.transmissionMap,st=xt&&!!S.thicknessMap,gt=!!S.gradientMap,St=!!S.alphaMap,q=S.alphaTest>0,$=!!S.alphaHash,at=!!S.extensions,dt=Ci;S.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(dt=r.toneMapping);let Tt={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:Z,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:R,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Q,batchingColor:Q&&B._colorsTexture!==null,instancing:ft,instancingColor:ft&&B.instanceColor!==null,instancingMorph:ft&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:C===null?r.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:Mt,matcap:Ct,envMap:U,envMapMode:U&&K.mapping,envMapCubeUVHeight:N,aoMap:X,lightMap:j,bumpMap:J,normalMap:et,displacementMap:u&&W,emissiveMap:D,normalMapObjectSpace:et&&S.normalMapType===Ud,normalMapTangentSpace:et&&S.normalMapType===mh,metalnessMap:ut,roughnessMap:At,anisotropy:Vt,anisotropyMap:ht,clearcoat:O,clearcoatMap:Nt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Dt,dispersion:A,iridescence:it,iridescenceMap:Bt,iridescenceThicknessMap:wt,sheen:lt,sheenColorMap:Pt,sheenRoughnessMap:$t,specularMap:Wt,specularColorMap:It,specularIntensityMap:Xt,transmission:xt,transmissionMap:k,thicknessMap:st,gradientMap:gt,opaque:S.transparent===!1&&S.blending===hs&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:q,alphaHash:$,combine:S.combine,mapUv:Mt&&x(S.map.channel),aoMapUv:X&&x(S.aoMap.channel),lightMapUv:j&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:et&&x(S.normalMap.channel),displacementMapUv:W&&x(S.displacementMap.channel),emissiveMapUv:D&&x(S.emissiveMap.channel),metalnessMapUv:ut&&x(S.metalnessMap.channel),roughnessMapUv:At&&x(S.roughnessMap.channel),anisotropyMapUv:ht&&x(S.anisotropyMap.channel),clearcoatMapUv:Nt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(S.sheenRoughnessMap.channel),specularMapUv:Wt&&x(S.specularMap.channel),specularColorMapUv:It&&x(S.specularColorMap.channel),specularIntensityMapUv:Xt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:st&&x(S.thicknessMap.channel),alphaMapUv:St&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(et||Vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Mt||St),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:dt,decodeVideoTexture:Mt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:D&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:at&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&S.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],P;if(M){let F=si[M];P=$d.clone(F.uniforms)}else P=S.uniforms;return P}function w(S,M){let P;for(let F=0,B=h.length;F<B;F++){let G=h[F];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new ev(r,M,S,s),h.push(P)),P}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:T}}function sv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function rv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Mf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function bf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,p,g,x,m){let f=r[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},r[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||rv),n.length>1&&n.sort(u||Mf),i.length>1&&i.sort(u||Mf)}function h(){for(let d=t,u=r.length;d<u;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function ov(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new bf,r.set(n,[o])):i>=s.length?(o=new bf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function av(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return r[t.id]=e,e}}}function lv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var cv=0;function hv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function uv(r){let t=new av,e=lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let i=new Y,s=new se,o=new se;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,_=0,w=0,b=0,E=0;c.sort(hv);for(let S=0,M=c.length;S<M;S++){let P=c[S],F=P.color,B=P.intensity,G=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*B,d+=F.g*B,u+=F.b*B;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],B);E++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,N=e.get(P);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=z,p++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(F).multiplyScalar(B),z.distance=G,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[x]=z;let K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=K.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(F).multiplyScalar(B),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let K=P.shadow,N=e.get(P);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,N.shadowCameraNear=K.camera.near,N.shadowCameraFar=K.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=z,g++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(B),z.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==y||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=y,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=w,T.numLightProbes=E,n.version=cv++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function wf(r){let t=new uv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function dv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new wf(r),t.set(i,[a])):s>=o.length?(a=new wf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`;function mv(r,t,e){let n=new er,i=new mt,s=new mt,o=new Ee,a=new Ea({depthPacking:Bd}),l=new Ta,c={},h=e.maxTextureSize,d={[_i]:Ye,[Ye]:_i,[Ce]:Ce},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let f=this.type;this.render=function(b,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Ai),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=f!==ii&&this.type===ii,G=f===ii&&this.type!==ii;for(let H=0,z=b.length;H<z;H++){let K=b[H],N=K.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let rt=N.getFrameExtents();if(i.multiply(rt),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/rt.x),i.x=s.x*rt.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/rt.y),i.y=s.y*rt.y,N.mapSize.y=s.y)),N.map===null||B===!0||G===!0){let _t=this.type!==ii?{minFilter:pn,magFilter:pn}:{};N.map!==null&&N.map.dispose(),N.map=new Kn(i.x,i.y,_t),N.map.texture.name=K.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let yt=N.getViewportCount();for(let _t=0;_t<yt;_t++){let vt=N.getViewport(_t);o.set(s.x*vt.x,s.y*vt.y,s.x*vt.z,s.y*vt.w),F.viewport(o),N.updateMatrices(K,_t),n=N.getFrustum(),_(E,T,N.camera,K,this.type)}N.isPointLightShadow!==!0&&this.type===ii&&y(N,T),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,P)};function y(b,E){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Kn(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,T,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,T,p,x,null)}function v(b,E,T,S){let M=null,P=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=T.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,B=E.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let H=G[B];H===void 0&&(H=M.clone(),G[B]=H,E.addEventListener("dispose",w)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,S===ii?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=r.properties.get(M);F.light=T}return M}function _(b,E,T,S,M){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let B=t.update(b),G=b.material;if(Array.isArray(G)){let H=B.groups;for(let z=0,K=H.length;z<K;z++){let N=H[z],rt=G[N.materialIndex];if(rt&&rt.visible){let yt=v(b,rt,S,M);b.onBeforeShadow(r,b,E,T,B,yt,N),r.renderBufferDirect(T,null,B,yt,b,N),b.onAfterShadow(r,b,E,T,B,yt,N)}}}else if(G.visible){let H=v(b,G,S,M);b.onBeforeShadow(r,b,E,T,B,H,null),r.renderBufferDirect(T,null,B,H,b,null),b.onAfterShadow(r,b,E,T,B,H,null)}}let F=b.children;for(let B=0,G=F.length;B<G;B++)_(F[B],E,T,S,M)}function w(b){b.target.removeEventListener("dispose",w);for(let T in c){let S=c[T],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var gv={[za]:ka,[Ha]:Wa,[Va]:qa,[us]:Ga,[ka]:za,[Wa]:Ha,[qa]:Va,[Ga]:us};function yv(r,t){function e(){let k=!1,st=new Ee,gt=null,St=new Ee(0,0,0,0);return{setMask:function(q){gt!==q&&!k&&(r.colorMask(q,q,q,q),gt=q)},setLocked:function(q){k=q},setClear:function(q,$,at,dt,Tt){Tt===!0&&(q*=dt,$*=dt,at*=dt),st.set(q,$,at,dt),St.equals(st)===!1&&(r.clearColor(q,$,at,dt),St.copy(st))},reset:function(){k=!1,gt=null,St.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,gt=null,St=null,q=null;return{setReversed:function($){if(st!==$){let at=t.get("EXT_clip_control");$?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),st=$;let dt=q;q=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function($){$?C(r.DEPTH_TEST):nt(r.DEPTH_TEST)},setMask:function($){gt!==$&&!k&&(r.depthMask($),gt=$)},setFunc:function($){if(st&&($=gv[$]),St!==$){switch($){case za:r.depthFunc(r.NEVER);break;case ka:r.depthFunc(r.ALWAYS);break;case Ha:r.depthFunc(r.LESS);break;case us:r.depthFunc(r.LEQUAL);break;case Va:r.depthFunc(r.EQUAL);break;case Ga:r.depthFunc(r.GEQUAL);break;case Wa:r.depthFunc(r.GREATER);break;case qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}St=$}},setLocked:function($){k=$},setClear:function($){q!==$&&(st&&($=1-$),r.clearDepth($),q=$)},reset:function(){k=!1,gt=null,St=null,q=null,st=!1}}}function i(){let k=!1,st=null,gt=null,St=null,q=null,$=null,at=null,dt=null,Tt=null;return{setTest:function(zt){k||(zt?C(r.STENCIL_TEST):nt(r.STENCIL_TEST))},setMask:function(zt){st!==zt&&!k&&(r.stencilMask(zt),st=zt)},setFunc:function(zt,Ut,bt){(gt!==zt||St!==Ut||q!==bt)&&(r.stencilFunc(zt,Ut,bt),gt=zt,St=Ut,q=bt)},setOp:function(zt,Ut,bt){($!==zt||at!==Ut||dt!==bt)&&(r.stencilOp(zt,Ut,bt),$=zt,at=Ut,dt=bt)},setLocked:function(zt){k=zt},setClear:function(zt){Tt!==zt&&(r.clearStencil(zt),Tt=zt)},reset:function(){k=!1,st=null,gt=null,St=null,q=null,$=null,at=null,dt=null,Tt=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,w=null,b=null,E=new qt(0,0,0),T=0,S=!1,M=null,P=null,F=null,B=null,G=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=K>=2);let rt=null,yt={},_t=r.getParameter(r.SCISSOR_BOX),vt=r.getParameter(r.VIEWPORT),kt=new Ee().fromArray(_t),Z=new Ee().fromArray(vt);function V(k,st,gt,St){let q=new Uint8Array(4),$=r.createTexture();r.bindTexture(k,$),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let at=0;at<gt;at++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,St,0,r.RGBA,r.UNSIGNED_BYTE,q):r.texImage2D(st+at,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,q);return $}let R={};R[r.TEXTURE_2D]=V(r.TEXTURE_2D,r.TEXTURE_2D,1),R[r.TEXTURE_CUBE_MAP]=V(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[r.TEXTURE_2D_ARRAY]=V(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),R[r.TEXTURE_3D]=V(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(r.DEPTH_TEST),o.setFunc(us),J(!1),et(nh),C(r.CULL_FACE),X(Ai);function C(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function nt(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function ft(k,st){return d[k]!==st?(r.bindFramebuffer(k,st),d[k]=st,k===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=st),k===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Q(k,st){let gt=p,St=!1;if(k){gt=u.get(st),gt===void 0&&(gt=[],u.set(st,gt));let q=k.textures;if(gt.length!==q.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let $=0,at=q.length;$<at;$++)gt[$]=r.COLOR_ATTACHMENT0+$;gt.length=q.length,St=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,St=!0);St&&r.drawBuffers(gt)}function Mt(k){return g!==k?(r.useProgram(k),g=k,!0):!1}let Ct={[Zi]:r.FUNC_ADD,[cd]:r.FUNC_SUBTRACT,[hd]:r.FUNC_REVERSE_SUBTRACT};Ct[ud]=r.MIN,Ct[dd]=r.MAX;let U={[fd]:r.ZERO,[pd]:r.ONE,[md]:r.SRC_COLOR,[aa]:r.SRC_ALPHA,[Md]:r.SRC_ALPHA_SATURATE,[vd]:r.DST_COLOR,[yd]:r.DST_ALPHA,[gd]:r.ONE_MINUS_SRC_COLOR,[la]:r.ONE_MINUS_SRC_ALPHA,[_d]:r.ONE_MINUS_DST_COLOR,[xd]:r.ONE_MINUS_DST_ALPHA,[bd]:r.CONSTANT_COLOR,[wd]:r.ONE_MINUS_CONSTANT_COLOR,[Sd]:r.CONSTANT_ALPHA,[Ed]:r.ONE_MINUS_CONSTANT_ALPHA};function X(k,st,gt,St,q,$,at,dt,Tt,zt){if(k===Ai){x===!0&&(nt(r.BLEND),x=!1);return}if(x===!1&&(C(r.BLEND),x=!0),k!==ld){if(k!==m||zt!==S){if((f!==Zi||_!==Zi)&&(r.blendEquation(r.FUNC_ADD),f=Zi,_=Zi),zt)switch(k){case hs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ri:r.blendFunc(r.ONE,r.ONE);break;case sh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ri:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,w=null,b=null,E.set(0,0,0),T=0,m=k,S=zt}return}q=q||st,$=$||gt,at=at||St,(st!==f||q!==_)&&(r.blendEquationSeparate(Ct[st],Ct[q]),f=st,_=q),(gt!==y||St!==v||$!==w||at!==b)&&(r.blendFuncSeparate(U[gt],U[St],U[$],U[at]),y=gt,v=St,w=$,b=at),(dt.equals(E)===!1||Tt!==T)&&(r.blendColor(dt.r,dt.g,dt.b,Tt),E.copy(dt),T=Tt),m=k,S=!1}function j(k,st){k.side===Ce?nt(r.CULL_FACE):C(r.CULL_FACE);let gt=k.side===Ye;st&&(gt=!gt),J(gt),k.blending===hs&&k.transparent===!1?X(Ai):X(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let St=k.stencilWrite;a.setTest(St),St&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),D(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?C(r.SAMPLE_ALPHA_TO_COVERAGE):nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function J(k){M!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),M=k)}function et(k){k!==od?(C(r.CULL_FACE),k!==P&&(k===nh?r.cullFace(r.BACK):k===ad?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):nt(r.CULL_FACE),P=k}function W(k){k!==F&&(z&&r.lineWidth(k),F=k)}function D(k,st,gt){k?(C(r.POLYGON_OFFSET_FILL),(B!==st||G!==gt)&&(r.polygonOffset(st,gt),B=st,G=gt)):nt(r.POLYGON_OFFSET_FILL)}function ut(k){k?C(r.SCISSOR_TEST):nt(r.SCISSOR_TEST)}function At(k){k===void 0&&(k=r.TEXTURE0+H-1),rt!==k&&(r.activeTexture(k),rt=k)}function Vt(k,st,gt){gt===void 0&&(rt===null?gt=r.TEXTURE0+H-1:gt=rt);let St=yt[gt];St===void 0&&(St={type:void 0,texture:void 0},yt[gt]=St),(St.type!==k||St.texture!==st)&&(rt!==gt&&(r.activeTexture(gt),rt=gt),r.bindTexture(k,st||R[k]),St.type=k,St.texture=st)}function O(){let k=yt[rt];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(k){kt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),kt.copy(k))}function $t(k){Z.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Wt(k,st){let gt=c.get(st);gt===void 0&&(gt=new WeakMap,c.set(st,gt));let St=gt.get(k);St===void 0&&(St=r.getUniformBlockIndex(st,k.name),gt.set(k,St))}function It(k,st){let St=c.get(st).get(k);l.get(st)!==St&&(r.uniformBlockBinding(st,St,k.__bindingPointIndex),l.set(st,St))}function Xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,yt={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,w=null,b=null,E=new qt(0,0,0),T=0,S=!1,M=null,P=null,F=null,B=null,G=null,kt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:C,disable:nt,bindFramebuffer:ft,drawBuffers:Q,useProgram:Mt,setBlending:X,setMaterial:j,setFlipSided:J,setCullFace:et,setLineWidth:W,setPolygonOffset:D,setScissorTest:ut,activeTexture:At,bindTexture:Vt,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:it,texImage2D:Bt,texImage3D:wt,updateUBOMapping:Wt,uniformBlockBinding:It,texStorage2D:Et,texStorage3D:Dt,texSubImage2D:lt,texSubImage3D:xt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Nt,scissor:Pt,viewport:$t,reset:Xt}}function xv(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,A){return p?new OffscreenCanvas(O,A):Zs("canvas")}function x(O,A,it){let lt=1,xt=Vt(O);if((xt.width>it||xt.height>it)&&(lt=it/Math.max(xt.width,xt.height)),lt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ht=Math.floor(lt*xt.width),Nt=Math.floor(lt*xt.height);d===void 0&&(d=g(ht,Nt));let Et=A?g(ht,Nt):d;return Et.width=ht,Et.height=Nt,Et.getContext("2d").drawImage(O,0,0,ht,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ht+"x"+Nt+")."),Et}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){r.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(O,A,it,lt,xt=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ht=A;if(A===r.RED&&(it===r.FLOAT&&(ht=r.R32F),it===r.HALF_FLOAT&&(ht=r.R16F),it===r.UNSIGNED_BYTE&&(ht=r.R8)),A===r.RED_INTEGER&&(it===r.UNSIGNED_BYTE&&(ht=r.R8UI),it===r.UNSIGNED_SHORT&&(ht=r.R16UI),it===r.UNSIGNED_INT&&(ht=r.R32UI),it===r.BYTE&&(ht=r.R8I),it===r.SHORT&&(ht=r.R16I),it===r.INT&&(ht=r.R32I)),A===r.RG&&(it===r.FLOAT&&(ht=r.RG32F),it===r.HALF_FLOAT&&(ht=r.RG16F),it===r.UNSIGNED_BYTE&&(ht=r.RG8)),A===r.RG_INTEGER&&(it===r.UNSIGNED_BYTE&&(ht=r.RG8UI),it===r.UNSIGNED_SHORT&&(ht=r.RG16UI),it===r.UNSIGNED_INT&&(ht=r.RG32UI),it===r.BYTE&&(ht=r.RG8I),it===r.SHORT&&(ht=r.RG16I),it===r.INT&&(ht=r.RG32I)),A===r.RGB_INTEGER&&(it===r.UNSIGNED_BYTE&&(ht=r.RGB8UI),it===r.UNSIGNED_SHORT&&(ht=r.RGB16UI),it===r.UNSIGNED_INT&&(ht=r.RGB32UI),it===r.BYTE&&(ht=r.RGB8I),it===r.SHORT&&(ht=r.RGB16I),it===r.INT&&(ht=r.RGB32I)),A===r.RGBA_INTEGER&&(it===r.UNSIGNED_BYTE&&(ht=r.RGBA8UI),it===r.UNSIGNED_SHORT&&(ht=r.RGBA16UI),it===r.UNSIGNED_INT&&(ht=r.RGBA32UI),it===r.BYTE&&(ht=r.RGBA8I),it===r.SHORT&&(ht=r.RGBA16I),it===r.INT&&(ht=r.RGBA32I)),A===r.RGB&&(it===r.UNSIGNED_INT_5_9_9_9_REV&&(ht=r.RGB9_E5),it===r.UNSIGNED_INT_10F_11F_11F_REV&&(ht=r.R11F_G11F_B10F)),A===r.RGBA){let Nt=xt?Hr:le.getTransfer(lt);it===r.FLOAT&&(ht=r.RGBA32F),it===r.HALF_FLOAT&&(ht=r.RGBA16F),it===r.UNSIGNED_BYTE&&(ht=Nt===de?r.SRGB8_ALPHA8:r.RGBA8),it===r.UNSIGNED_SHORT_4_4_4_4&&(ht=r.RGBA4),it===r.UNSIGNED_SHORT_5_5_5_1&&(ht=r.RGB5_A1)}return(ht===r.R16F||ht===r.R32F||ht===r.RG16F||ht===r.RG32F||ht===r.RGBA16F||ht===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function _(O,A){let it;return O?A===null||A===ts||A===cr?it=r.DEPTH24_STENCIL8:A===Yn?it=r.DEPTH32F_STENCIL8:A===ar&&(it=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===cr?it=r.DEPTH_COMPONENT24:A===Yn?it=r.DEPTH_COMPONENT32F:A===ar&&(it=r.DEPTH_COMPONENT16),it}function w(O,A){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==pn&&O.minFilter!==wn?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function b(O){let A=O.target;A.removeEventListener("dispose",b),T(A),A.isVideoTexture&&h.delete(A)}function E(O){let A=O.target;A.removeEventListener("dispose",E),M(A)}function T(O){let A=n.get(O);if(A.__webglInit===void 0)return;let it=O.source,lt=u.get(it);if(lt){let xt=lt[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&S(O),Object.keys(lt).length===0&&u.delete(it)}n.remove(O)}function S(O){let A=n.get(O);r.deleteTexture(A.__webglTexture);let it=O.source,lt=u.get(it);delete lt[A.__cacheKey],o.memory.textures--}function M(O){let A=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let xt=0;xt<A.__webglFramebuffer[lt].length;xt++)r.deleteFramebuffer(A.__webglFramebuffer[lt][xt]);else r.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)r.deleteFramebuffer(A.__webglFramebuffer[lt]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let it=O.textures;for(let lt=0,xt=it.length;lt<xt;lt++){let ht=n.get(it[lt]);ht.__webglTexture&&(r.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(it[lt])}n.remove(O)}let P=0;function F(){P=0}function B(){let O=P;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),P+=1,O}function G(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function H(O,A){let it=n.get(O);if(O.isVideoTexture&&ut(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){let lt=O.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(it,O,A);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,it.__webglTexture,r.TEXTURE0+A)}function z(O,A){let it=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){R(it,O,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,it.__webglTexture,r.TEXTURE0+A)}function K(O,A){let it=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){R(it,O,A);return}e.bindTexture(r.TEXTURE_3D,it.__webglTexture,r.TEXTURE0+A)}function N(O,A){let it=n.get(O);if(O.version>0&&it.__version!==O.version){C(it,O,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture,r.TEXTURE0+A)}let rt={[Ys]:r.REPEAT,[$i]:r.CLAMP_TO_EDGE,[ca]:r.MIRRORED_REPEAT},yt={[pn]:r.NEAREST,[Fd]:r.NEAREST_MIPMAP_NEAREST,[yo]:r.NEAREST_MIPMAP_LINEAR,[wn]:r.LINEAR,[Za]:r.LINEAR_MIPMAP_NEAREST,[Qi]:r.LINEAR_MIPMAP_LINEAR},_t={[Od]:r.NEVER,[Wd]:r.ALWAYS,[zd]:r.LESS,[gh]:r.LEQUAL,[kd]:r.EQUAL,[Gd]:r.GEQUAL,[Hd]:r.GREATER,[Vd]:r.NOTEQUAL};function vt(O,A){if(A.type===Yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===wn||A.magFilter===Za||A.magFilter===yo||A.magFilter===Qi||A.minFilter===wn||A.minFilter===Za||A.minFilter===yo||A.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,rt[A.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,rt[A.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,rt[A.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,yt[A.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==yo&&A.minFilter!==Qi||A.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function kt(O,A){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",b));let lt=A.source,xt=u.get(lt);xt===void 0&&(xt={},u.set(lt,xt));let ht=G(A);if(ht!==O.__cacheKey){xt[ht]===void 0&&(xt[ht]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,it=!0),xt[ht].usedTimes++;let Nt=xt[O.__cacheKey];Nt!==void 0&&(xt[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(A)),O.__cacheKey=ht,O.__webglTexture=xt[ht].texture}return it}function Z(O,A,it){return Math.floor(Math.floor(O/it)/A)}function V(O,A,it,lt){let ht=O.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,it,lt,A.data);else{ht.sort((wt,Pt)=>wt.start-Pt.start);let Nt=0;for(let wt=1;wt<ht.length;wt++){let Pt=ht[Nt],$t=ht[wt],Wt=Pt.start+Pt.count,It=Z($t.start,A.width,4),Xt=Z(Pt.start,A.width,4);$t.start<=Wt+1&&It===Xt&&Z($t.start+$t.count-1,A.width,4)===It?Pt.count=Math.max(Pt.count,$t.start+$t.count-Pt.start):(++Nt,ht[Nt]=$t)}ht.length=Nt+1;let Et=r.getParameter(r.UNPACK_ROW_LENGTH),Dt=r.getParameter(r.UNPACK_SKIP_PIXELS),Bt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let wt=0,Pt=ht.length;wt<Pt;wt++){let $t=ht[wt],Wt=Math.floor($t.start/4),It=Math.ceil($t.count/4),Xt=Wt%A.width,k=Math.floor(Wt/A.width),st=It,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Xt),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),e.texSubImage2D(r.TEXTURE_2D,0,Xt,k,st,gt,it,lt,A.data)}O.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Et),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Dt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Bt)}}function R(O,A,it){let lt=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=r.TEXTURE_3D);let xt=kt(O,A),ht=A.source;e.bindTexture(lt,O.__webglTexture,r.TEXTURE0+it);let Nt=n.get(ht);if(ht.version!==Nt.__version||xt===!0){e.activeTexture(r.TEXTURE0+it);let Et=le.getPrimaries(le.workingColorSpace),Dt=A.colorSpace===Ii?null:le.getPrimaries(A.colorSpace),Bt=A.colorSpace===Ii||Et===Dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let wt=x(A.image,!1,i.maxTextureSize);wt=At(A,wt);let Pt=s.convert(A.format,A.colorSpace),$t=s.convert(A.type),Wt=v(A.internalFormat,Pt,$t,A.colorSpace,A.isVideoTexture);vt(lt,A);let It,Xt=A.mipmaps,k=A.isVideoTexture!==!0,st=Nt.__version===void 0||xt===!0,gt=ht.dataReady,St=w(A,wt);if(A.isDepthTexture)Wt=_(A.format===hr,A.type),st&&(k?e.texStorage2D(r.TEXTURE_2D,1,Wt,wt.width,wt.height):e.texImage2D(r.TEXTURE_2D,0,Wt,wt.width,wt.height,0,Pt,$t,null));else if(A.isDataTexture)if(Xt.length>0){k&&st&&e.texStorage2D(r.TEXTURE_2D,St,Wt,Xt[0].width,Xt[0].height);for(let q=0,$=Xt.length;q<$;q++)It=Xt[q],k?gt&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Pt,$t,It.data):e.texImage2D(r.TEXTURE_2D,q,Wt,It.width,It.height,0,Pt,$t,It.data);A.generateMipmaps=!1}else k?(st&&e.texStorage2D(r.TEXTURE_2D,St,Wt,wt.width,wt.height),gt&&V(A,wt,Pt,$t)):e.texImage2D(r.TEXTURE_2D,0,Wt,wt.width,wt.height,0,Pt,$t,wt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Wt,Xt[0].width,Xt[0].height,wt.depth);for(let q=0,$=Xt.length;q<$;q++)if(It=Xt[q],A.format!==Un)if(Pt!==null)if(k){if(gt)if(A.layerUpdates.size>0){let at=wh(It.width,It.height,A.format,A.type);for(let dt of A.layerUpdates){let Tt=It.data.subarray(dt*at/It.data.BYTES_PER_ELEMENT,(dt+1)*at/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,dt,It.width,It.height,1,Pt,Tt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,It.width,It.height,wt.depth,Pt,It.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Wt,It.width,It.height,wt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,It.width,It.height,wt.depth,Pt,$t,It.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Wt,It.width,It.height,wt.depth,0,Pt,$t,It.data)}else{k&&st&&e.texStorage2D(r.TEXTURE_2D,St,Wt,Xt[0].width,Xt[0].height);for(let q=0,$=Xt.length;q<$;q++)It=Xt[q],A.format!==Un?Pt!==null?k?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Pt,It.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?gt&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,It.width,It.height,Pt,$t,It.data):e.texImage2D(r.TEXTURE_2D,q,Wt,It.width,It.height,0,Pt,$t,It.data)}else if(A.isDataArrayTexture)if(k){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Wt,wt.width,wt.height,wt.depth),gt)if(A.layerUpdates.size>0){let q=wh(wt.width,wt.height,A.format,A.type);for(let $ of A.layerUpdates){let at=wt.data.subarray($*q/wt.data.BYTES_PER_ELEMENT,($+1)*q/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,wt.width,wt.height,1,Pt,$t,at)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Pt,$t,wt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,wt.width,wt.height,wt.depth,0,Pt,$t,wt.data);else if(A.isData3DTexture)k?(st&&e.texStorage3D(r.TEXTURE_3D,St,Wt,wt.width,wt.height,wt.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Pt,$t,wt.data)):e.texImage3D(r.TEXTURE_3D,0,Wt,wt.width,wt.height,wt.depth,0,Pt,$t,wt.data);else if(A.isFramebufferTexture){if(st)if(k)e.texStorage2D(r.TEXTURE_2D,St,Wt,wt.width,wt.height);else{let q=wt.width,$=wt.height;for(let at=0;at<St;at++)e.texImage2D(r.TEXTURE_2D,at,Wt,q,$,0,Pt,$t,null),q>>=1,$>>=1}}else if(Xt.length>0){if(k&&st){let q=Vt(Xt[0]);e.texStorage2D(r.TEXTURE_2D,St,Wt,q.width,q.height)}for(let q=0,$=Xt.length;q<$;q++)It=Xt[q],k?gt&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Pt,$t,It):e.texImage2D(r.TEXTURE_2D,q,Wt,Pt,$t,It);A.generateMipmaps=!1}else if(k){if(st){let q=Vt(wt);e.texStorage2D(r.TEXTURE_2D,St,Wt,q.width,q.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Pt,$t,wt)}else e.texImage2D(r.TEXTURE_2D,0,Wt,Pt,$t,wt);m(A)&&f(lt),Nt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function C(O,A,it){if(A.image.length!==6)return;let lt=kt(O,A),xt=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+it);let ht=n.get(xt);if(xt.version!==ht.__version||lt===!0){e.activeTexture(r.TEXTURE0+it);let Nt=le.getPrimaries(le.workingColorSpace),Et=A.colorSpace===Ii?null:le.getPrimaries(A.colorSpace),Dt=A.colorSpace===Ii||Nt===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Bt=A.isCompressedTexture||A.image[0].isCompressedTexture,wt=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let $=0;$<6;$++)!Bt&&!wt?Pt[$]=x(A.image[$],!0,i.maxCubemapSize):Pt[$]=wt?A.image[$].image:A.image[$],Pt[$]=At(A,Pt[$]);let $t=Pt[0],Wt=s.convert(A.format,A.colorSpace),It=s.convert(A.type),Xt=v(A.internalFormat,Wt,It,A.colorSpace),k=A.isVideoTexture!==!0,st=ht.__version===void 0||lt===!0,gt=xt.dataReady,St=w(A,$t);vt(r.TEXTURE_CUBE_MAP,A);let q;if(Bt){k&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,Xt,$t.width,$t.height);for(let $=0;$<6;$++){q=Pt[$].mipmaps;for(let at=0;at<q.length;at++){let dt=q[at];A.format!==Un?Wt!==null?k?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at,0,0,dt.width,dt.height,Wt,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at,0,0,dt.width,dt.height,Wt,It,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at,Xt,dt.width,dt.height,0,Wt,It,dt.data)}}}else{if(q=A.mipmaps,k&&st){q.length>0&&St++;let $=Vt(Pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,Xt,$.width,$.height)}for(let $=0;$<6;$++)if(wt){k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pt[$].width,Pt[$].height,Wt,It,Pt[$].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,Pt[$].width,Pt[$].height,0,Wt,It,Pt[$].data);for(let at=0;at<q.length;at++){let Tt=q[at].image[$].image;k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at+1,0,0,Tt.width,Tt.height,Wt,It,Tt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at+1,Xt,Tt.width,Tt.height,0,Wt,It,Tt.data)}}else{k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Wt,It,Pt[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,Wt,It,Pt[$]);for(let at=0;at<q.length;at++){let dt=q[at];k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at+1,0,0,Wt,It,dt.image[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,at+1,Xt,Wt,It,dt.image[$])}}}m(A)&&f(r.TEXTURE_CUBE_MAP),ht.__version=xt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function nt(O,A,it,lt,xt,ht){let Nt=s.convert(it.format,it.colorSpace),Et=s.convert(it.type),Dt=v(it.internalFormat,Nt,Et,it.colorSpace),Bt=n.get(A),wt=n.get(it);if(wt.__renderTarget=A,!Bt.__hasExternalTextures){let Pt=Math.max(1,A.width>>ht),$t=Math.max(1,A.height>>ht);xt===r.TEXTURE_3D||xt===r.TEXTURE_2D_ARRAY?e.texImage3D(xt,ht,Dt,Pt,$t,A.depth,0,Nt,Et,null):e.texImage2D(xt,ht,Dt,Pt,$t,0,Nt,Et,null)}e.bindFramebuffer(r.FRAMEBUFFER,O),D(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,xt,wt.__webglTexture,0,W(A)):(xt===r.TEXTURE_2D||xt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,lt,xt,wt.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(O,A,it){if(r.bindRenderbuffer(r.RENDERBUFFER,O),A.depthBuffer){let lt=A.depthTexture,xt=lt&&lt.isDepthTexture?lt.type:null,ht=_(A.stencilBuffer,xt),Nt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=W(A);D(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et,ht,A.width,A.height):it?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,ht,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,ht,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Nt,r.RENDERBUFFER,O)}else{let lt=A.textures;for(let xt=0;xt<lt.length;xt++){let ht=lt[xt],Nt=s.convert(ht.format,ht.colorSpace),Et=s.convert(ht.type),Dt=v(ht.internalFormat,Nt,Et,ht.colorSpace),Bt=W(A);it&&D(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Bt,Dt,A.width,A.height):D(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Bt,Dt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Dt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Q(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let xt=lt.__webglTexture,ht=W(A);if(A.depthTexture.format===$s)D(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xt,0,ht):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xt,0);else if(A.depthTexture.format===hr)D(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xt,0,ht):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Mt(O){let A=n.get(O),it=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let lt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",xt)};lt.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=lt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let lt=O.texture.mipmaps;lt&&lt.length>0?Q(A.__webglFramebuffer[0],O):Q(A.__webglFramebuffer,O)}else if(it){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=r.createRenderbuffer(),ft(A.__webglDepthbuffer[lt],O,!1);else{let xt=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[lt];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,ht)}}else{let lt=O.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ft(A.__webglDepthbuffer,O,!1);else{let xt=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,ht)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(O,A,it){let lt=n.get(O);A!==void 0&&nt(lt.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),it!==void 0&&Mt(O)}function U(O){let A=O.texture,it=n.get(O),lt=n.get(A);O.addEventListener("dispose",E);let xt=O.textures,ht=O.isWebGLCubeRenderTarget===!0,Nt=xt.length>1;if(Nt||(lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture()),lt.__version=A.version,o.memory.textures++),ht){it.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[Et]=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)it.__webglFramebuffer[Et][Dt]=r.createFramebuffer()}else it.__webglFramebuffer[Et]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let Et=0;Et<A.mipmaps.length;Et++)it.__webglFramebuffer[Et]=r.createFramebuffer()}else it.__webglFramebuffer=r.createFramebuffer();if(Nt)for(let Et=0,Dt=xt.length;Et<Dt;Et++){let Bt=n.get(xt[Et]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=r.createTexture(),o.memory.textures++)}if(O.samples>0&&D(O)===!1){it.__webglMultisampledFramebuffer=r.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Et=0;Et<xt.length;Et++){let Dt=xt[Et];it.__webglColorRenderbuffer[Et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,it.__webglColorRenderbuffer[Et]);let Bt=s.convert(Dt.format,Dt.colorSpace),wt=s.convert(Dt.type),Pt=v(Dt.internalFormat,Bt,wt,Dt.colorSpace,O.isXRRenderTarget===!0),$t=W(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,Pt,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,it.__webglColorRenderbuffer[Et])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(it.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,lt.__webglTexture),vt(r.TEXTURE_CUBE_MAP,A);for(let Et=0;Et<6;Et++)if(A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)nt(it.__webglFramebuffer[Et][Dt],O,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Dt);else nt(it.__webglFramebuffer[Et],O,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(A)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Et=0,Dt=xt.length;Et<Dt;Et++){let Bt=xt[Et],wt=n.get(Bt),Pt=r.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Pt,wt.__webglTexture),vt(Pt,Bt),nt(it.__webglFramebuffer,O,Bt,r.COLOR_ATTACHMENT0+Et,Pt,0),m(Bt)&&f(Pt)}e.unbindTexture()}else{let Et=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Et=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Et,lt.__webglTexture),vt(Et,A),A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)nt(it.__webglFramebuffer[Dt],O,A,r.COLOR_ATTACHMENT0,Et,Dt);else nt(it.__webglFramebuffer,O,A,r.COLOR_ATTACHMENT0,Et,0);m(A)&&f(Et),e.unbindTexture()}O.depthBuffer&&Mt(O)}function X(O){let A=O.textures;for(let it=0,lt=A.length;it<lt;it++){let xt=A[it];if(m(xt)){let ht=y(O),Nt=n.get(xt).__webglTexture;e.bindTexture(ht,Nt),f(ht),e.unbindTexture()}}}let j=[],J=[];function et(O){if(O.samples>0){if(D(O)===!1){let A=O.textures,it=O.width,lt=O.height,xt=r.COLOR_BUFFER_BIT,ht=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Nt=n.get(O),Et=A.length>1;if(Et)for(let Bt=0;Bt<A.length;Bt++)e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Dt=O.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<A.length;Bt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xt|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xt|=r.STENCIL_BUFFER_BIT)),Et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let wt=n.get(A[Bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,wt,0)}r.blitFramebuffer(0,0,it,lt,0,0,it,lt,xt,r.NEAREST),l===!0&&(j.length=0,J.length=0,j.push(r.COLOR_ATTACHMENT0+Bt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(j.push(ht),J.push(ht),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,J)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Et)for(let Bt=0;Bt<A.length;Bt++){e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let wt=n.get(A[Bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let A=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function W(O){return Math.min(i.maxSamples,O.samples)}function D(O){let A=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ut(O){let A=o.render.frame;h.get(O)!==A&&(h.set(O,A),O.update())}function At(O,A){let it=O.colorSpace,lt=O.format,xt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==ds&&it!==Ii&&(le.getTransfer(it)===de?(lt!==Un||xt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function Vt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=N,this.rebindTextures=Ct,this.setupRenderTarget=U,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=D}function vv(r,t){function e(n,i=Ii){let s,o=le.getTransfer(i);if(n===Xn)return r.UNSIGNED_BYTE;if(n===Ka)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return r.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return r.BYTE;if(n===ch)return r.SHORT;if(n===ar)return r.UNSIGNED_SHORT;if(n===ja)return r.INT;if(n===ts)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===lr)return r.HALF_FLOAT;if(n===dh)return r.ALPHA;if(n===fh)return r.RGB;if(n===Un)return r.RGBA;if(n===$s)return r.DEPTH_COMPONENT;if(n===hr)return r.DEPTH_STENCIL;if(n===Qa)return r.RED;if(n===tl)return r.RED_INTEGER;if(n===ph)return r.RG;if(n===el)return r.RG_INTEGER;if(n===nl)return r.RGBA_INTEGER;if(n===xo||n===vo||n===_o||n===Mo)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ll||n===cl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===al||n===ll)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===yl||n===xl||n===vl||n===_l||n===Ml||n===bl||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===El||n===Tl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Sl)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Il)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:_v,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Mi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Bh,f={},y=e.getContextAttributes(),v=null,_=null,w=[],b=[],E=new mt,T=null,S=new Ge;S.viewport=new Ee;let M=new Ge;M.viewport=new Ee;let P=[S,M],F=new Ua,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let C=w[R];return C===void 0&&(C=new tr,w[R]=C),C.getTargetRaySpace()},this.getControllerGrip=function(R){let C=w[R];return C===void 0&&(C=new tr,w[R]=C),C.getGripSpace()},this.getHand=function(R){let C=w[R];return C===void 0&&(C=new tr,w[R]=C),C.getHandSpace()};function H(R){let C=b.indexOf(R.inputSource);if(C===-1)return;let nt=w[C];nt!==void 0&&(nt.update(R.inputSource,R.frame,c||o),nt.dispatchEvent({type:R.type,data:R.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let R=0;R<w.length;R++){let C=b[R];C!==null&&(b[R]=null,w[R].disconnect(C))}B=null,G=null,m.reset();for(let R in f)delete f[R];t.setRenderTarget(v),p=null,u=null,d=null,i=null,_=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){s=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(R){if(i=R,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ft=null,Q=null;y.depth&&(Q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?hr:$s,ft=y.stencil?cr:ts);let Mt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Kn(u.textureWidth,u.textureHeight,{format:Un,type:Xn,depthTexture:new Zr(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(R){for(let C=0;C<R.removed.length;C++){let nt=R.removed[C],ft=b.indexOf(nt);ft>=0&&(b[ft]=null,w[ft].disconnect(nt))}for(let C=0;C<R.added.length;C++){let nt=R.added[C],ft=b.indexOf(nt);if(ft===-1){for(let Mt=0;Mt<w.length;Mt++)if(Mt>=b.length){b.push(nt),ft=Mt;break}else if(b[Mt]===null){b[Mt]=nt,ft=Mt;break}if(ft===-1)break}let Q=w[ft];Q&&Q.connect(nt)}}let N=new Y,rt=new Y;function yt(R,C,nt){N.setFromMatrixPosition(C.matrixWorld),rt.setFromMatrixPosition(nt.matrixWorld);let ft=N.distanceTo(rt),Q=C.projectionMatrix.elements,Mt=nt.projectionMatrix.elements,Ct=Q[14]/(Q[10]-1),U=Q[14]/(Q[10]+1),X=(Q[9]+1)/Q[5],j=(Q[9]-1)/Q[5],J=(Q[8]-1)/Q[0],et=(Mt[8]+1)/Mt[0],W=Ct*J,D=Ct*et,ut=ft/(-J+et),At=ut*-J;if(C.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(At),R.translateZ(ut),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Q[10]===-1)R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let Vt=Ct+ut,O=U+ut,A=W-At,it=D+(ft-At),lt=X*U/O*Vt,xt=j*U/O*Vt;R.projectionMatrix.makePerspective(A,it,lt,xt,Vt,O),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function _t(R,C){C===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(C.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(i===null)return;let C=R.near,nt=R.far;m.texture!==null&&(m.depthNear>0&&(C=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),F.near=M.near=S.near=C,F.far=M.far=S.far=nt,(B!==F.near||G!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,G=F.far),F.layers.mask=R.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let ft=R.parent,Q=F.cameras;_t(F,ft);for(let Mt=0;Mt<Q.length;Mt++)_t(Q[Mt],ft);Q.length===2?yt(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),vt(R,F,ft)};function vt(R,C,nt){nt===null?R.matrix.copy(C.matrixWorld):(R.matrix.copy(nt.matrixWorld),R.matrix.invert(),R.matrix.multiply(C.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=ua*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(R){l=R,u!==null&&(u.fixedFoveation=R),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=R)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(R){return f[R]};let kt=null;function Z(R,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ft=!1;nt.length!==F.cameras.length&&(F.cameras.length=0,ft=!0);for(let U=0;U<nt.length;U++){let X=nt[U],j=null;if(p!==null)j=p.getViewport(X);else{let et=d.getViewSubImage(u,X);j=et.viewport,U===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let J=P[U];J===void 0&&(J=new Ge,J.layers.enable(U),J.viewport=new Ee,P[U]=J),J.matrix.fromArray(X.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(X.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),U===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ft===!0&&F.cameras.push(J)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(nt[0]);U&&U.isValid&&U.texture&&m.init(U,i.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<nt.length;U++){let X=nt[U].camera;if(X){let j=f[X];j||(j=new jr,f[X]=j);let J=d.getCameraImage(X);j.sourceTexture=J}}}}for(let nt=0;nt<w.length;nt++){let ft=b[nt],Q=w[nt];ft!==null&&Q!==void 0&&Q.update(ft,C,c||o)}kt&&kt(R,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),g=null}let V=new Sf;V.setAnimationLoop(Z),this.setAnimationLoop=function(R){kt=R},this.dispose=function(){}}},ws=new Be,bv=new se;function wv(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,vh(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ye&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ye&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,ws.copy(_),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(ws)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sv(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(y,w);let b=t.render.frame;s[y.id]!==b&&(u(y),s[y.id]=b)}function h(y){let v=d();y.__bindingPointIndex=v;let _=r.createBuffer(),w=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=i[y.id],_=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,E=_.length;b<E;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=T.length;S<M;S++){let P=T[S];if(p(P,b,S,w)===!0){let F=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],G=0;for(let H=0;H<B.length;H++){let z=B[H],K=x(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,F+G,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(y,v,_,w){let b=y.value,E=v+"_"+_;if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:w[E]=b.clone(),!0;{let T=w[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return w[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(y){let v=y.uniforms,_=0,w=16;for(let E=0,T=v.length;E<T;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,P=S.length;M<P;M++){let F=S[M],B=Array.isArray(F.value)?F.value:[F.value];for(let G=0,H=B.length;G<H;G++){let z=B[G],K=x(z),N=_%w,rt=N%K.boundary,yt=N+rt;_+=rt,yt!==0&&w-yt<K.storage&&(_+=w-yt),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=K.storage}}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function f(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:f}}var gr=class{constructor(t={}){let{canvas:e=qd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=qe;let b=0,E=0,T=null,S=-1,M=null,P=new Ee,F=new Ee,B=null,G=new qt(0),H=0,z=e.width,K=e.height,N=1,rt=null,yt=null,_t=new Ee(0,0,z,K),vt=new Ee(0,0,z,K),kt=!1,Z=new er,V=!1,R=!1,C=new se,nt=new Y,ft=new Ee,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Ct(){return T===null?N:1}let U=n;function X(L,tt){return e.getContext(L,tt)}try{let L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",q,!1),U===null){let tt="webgl2";if(U=X(tt,L),U===null)throw X(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let j,J,et,W,D,ut,At,Vt,O,A,it,lt,xt,ht,Nt,Et,Dt,Bt,wt,Pt,$t,Wt,It,Xt;function k(){j=new Vy(U),j.init(),Wt=new vv(U,j),J=new Dy(U,j,t,Wt),et=new yv(U,j),J.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),W=new qy(U),D=new sv,ut=new xv(U,j,et,D,J,Wt,W),At=new Uy(_),Vt=new Hy(_),O=new Km(U),It=new Ny(U,O),A=new Gy(U,O,W,It),it=new Yy(U,A,O,W),wt=new Xy(U,J,ut),Et=new By(D),lt=new iv(_,At,Vt,j,J,It,Et),xt=new wv(_,D),ht=new ov,Nt=new dv(j),Bt=new Ly(_,At,Vt,et,it,p,l),Dt=new mv(_,it,J),Xt=new Sv(U,W,J,et),Pt=new Fy(U,j,W),$t=new Wy(U,j,W),W.programs=lt.programs,_.capabilities=J,_.extensions=j,_.properties=D,_.renderLists=ht,_.shadowMap=Dt,_.state=et,_.info=W}k();let st=new Uh(_,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=j.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=j.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(z,K,!1))},this.getSize=function(L){return L.set(z,K)},this.setSize=function(L,tt,ct=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,K=tt,e.width=Math.floor(L*N),e.height=Math.floor(tt*N),ct===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(z*N,K*N).floor()},this.setDrawingBufferSize=function(L,tt,ct){z=L,K=tt,N=ct,e.width=Math.floor(L*ct),e.height=Math.floor(tt*ct),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(_t)},this.setViewport=function(L,tt,ct,pt){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,tt,ct,pt),et.viewport(P.copy(_t).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(vt)},this.setScissor=function(L,tt,ct,pt){L.isVector4?vt.set(L.x,L.y,L.z,L.w):vt.set(L,tt,ct,pt),et.scissor(F.copy(vt).multiplyScalar(N).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(L){et.setScissorTest(kt=L)},this.setOpaqueSort=function(L){rt=L},this.setTransparentSort=function(L){yt=L},this.getClearColor=function(L){return L.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,ct=!0){let pt=0;if(L){let ot=!1;if(T!==null){let Rt=T.texture.format;ot=Rt===nl||Rt===el||Rt===tl}if(ot){let Rt=T.texture.type,Lt=Rt===Xn||Rt===ts||Rt===ar||Rt===cr||Rt===Ka||Rt===Ja,Gt=Bt.getClearColor(),Ht=Bt.getClearAlpha(),jt=Gt.r,Qt=Gt.g,Yt=Gt.b;Lt?(g[0]=jt,g[1]=Qt,g[2]=Yt,g[3]=Ht,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=jt,x[1]=Qt,x[2]=Yt,x[3]=Ht,U.clearBufferiv(U.COLOR,0,x))}else pt|=U.COLOR_BUFFER_BIT}tt&&(pt|=U.DEPTH_BUFFER_BIT),ct&&(pt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",q,!1),Bt.dispose(),ht.dispose(),Nt.dispose(),D.dispose(),At.dispose(),Vt.dispose(),it.dispose(),It.dispose(),Xt.dispose(),lt.dispose(),st.dispose(),st.removeEventListener("sessionstart",bt),st.removeEventListener("sessionend",rn),te.stop()};function gt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=W.autoReset,tt=Dt.enabled,ct=Dt.autoUpdate,pt=Dt.needsUpdate,ot=Dt.type;k(),W.autoReset=L,Dt.enabled=tt,Dt.autoUpdate=ct,Dt.needsUpdate=pt,Dt.type=ot}function q(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function $(L){let tt=L.target;tt.removeEventListener("dispose",$),at(tt)}function at(L){dt(L),D.remove(L)}function dt(L){let tt=D.get(L).programs;tt!==void 0&&(tt.forEach(function(ct){lt.releaseProgram(ct)}),L.isShaderMaterial&&lt.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,ct,pt,ot,Rt){tt===null&&(tt=Q);let Lt=ot.isMesh&&ot.matrixWorld.determinant()<0,Gt=un(L,tt,ct,pt,ot);et.setMaterial(pt,Lt);let Ht=ct.index,jt=1;if(pt.wireframe===!0){if(Ht=A.getWireframeAttribute(ct),Ht===void 0)return;jt=2}let Qt=ct.drawRange,Yt=ct.attributes.position,re=Qt.start*jt,pe=(Qt.start+Qt.count)*jt;Rt!==null&&(re=Math.max(re,Rt.start*jt),pe=Math.min(pe,(Rt.start+Rt.count)*jt)),Ht!==null?(re=Math.max(re,0),pe=Math.min(pe,Ht.count)):Yt!=null&&(re=Math.max(re,0),pe=Math.min(pe,Yt.count));let Re=pe-re;if(Re<0||Re===1/0)return;It.setup(ot,pt,Gt,ct,Ht);let xe,ge=Pt;if(Ht!==null&&(xe=O.get(Ht),ge=$t,ge.setIndex(xe)),ot.isMesh)pt.wireframe===!0?(et.setLineWidth(pt.wireframeLinewidth*Ct()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(ot.isLine){let Zt=pt.linewidth;Zt===void 0&&(Zt=1),et.setLineWidth(Zt*Ct()),ot.isLineSegments?ge.setMode(U.LINES):ot.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else ot.isPoints?ge.setMode(U.POINTS):ot.isSprite&&ge.setMode(U.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ge.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Zt=ot._multiDrawStarts,Me=ot._multiDrawCounts,ce=ot._multiDrawCount,xn=Ht?O.get(Ht).bytesPerElement:1,Is=D.get(pt).currentProgram.getUniforms();for(let vn=0;vn<ce;vn++)Is.setValue(U,"_gl_DrawID",vn),ge.render(Zt[vn]/xn,Me[vn])}else if(ot.isInstancedMesh)ge.renderInstances(re,Re,ot.count);else if(ct.isInstancedBufferGeometry){let Zt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Me=Math.min(ct.instanceCount,Zt);ge.renderInstances(re,Re,Me)}else ge.render(re,Re)};function Tt(L,tt,ct){L.transparent===!0&&L.side===Ce&&L.forceSinglePass===!1?(L.side=Ye,L.needsUpdate=!0,Ze(L,tt,ct),L.side=_i,L.needsUpdate=!0,Ze(L,tt,ct),L.side=Ce):Ze(L,tt,ct)}this.compile=function(L,tt,ct=null){ct===null&&(ct=L),f=Nt.get(ct),f.init(tt),v.push(f),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(tt.layers)&&(f.pushLight(ot),ot.castShadow&&f.pushShadow(ot))}),L!==ct&&L.traverseVisible(function(ot){ot.isLight&&ot.layers.test(tt.layers)&&(f.pushLight(ot),ot.castShadow&&f.pushShadow(ot))}),f.setupLights();let pt=new Set;return L.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Rt=ot.material;if(Rt)if(Array.isArray(Rt))for(let Lt=0;Lt<Rt.length;Lt++){let Gt=Rt[Lt];Tt(Gt,ct,ot),pt.add(Gt)}else Tt(Rt,ct,ot),pt.add(Rt)}),f=v.pop(),pt},this.compileAsync=function(L,tt,ct=null){let pt=this.compile(L,tt,ct);return new Promise(ot=>{function Rt(){if(pt.forEach(function(Lt){D.get(Lt).currentProgram.isReady()&&pt.delete(Lt)}),pt.size===0){ot(L);return}setTimeout(Rt,10)}j.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let zt=null;function Ut(L){zt&&zt(L)}function bt(){te.stop()}function rn(){te.start()}let te=new Sf;te.setAnimationLoop(Ut),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(L){zt=L,st.setAnimationLoop(L),L===null?te.stop():te.start()},st.addEventListener("sessionstart",bt),st.addEventListener("sessionend",rn),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(tt),tt=st.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,tt,T),f=Nt.get(L,v.length),f.init(tt),v.push(f),C.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Z.setFromProjectionMatrix(C,Wn,tt.reversedDepth),R=this.localClippingEnabled,V=Et.init(this.clippingPlanes,R),m=ht.get(L,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){let Rt=_.xr.getDepthSensingMesh();Rt!==null&&He(Rt,tt,-1/0,_.sortObjects)}He(L,tt,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,yt),Mt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Mt&&Bt.addToRenderList(m,L),this.info.render.frame++,V===!0&&Et.beginShadows();let ct=f.state.shadowsArray;Dt.render(ct,L,tt),V===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let pt=m.opaque,ot=m.transmissive;if(f.setupLights(),tt.isArrayCamera){let Rt=tt.cameras;if(ot.length>0)for(let Lt=0,Gt=Rt.length;Lt<Gt;Lt++){let Ht=Rt[Lt];Pn(pt,ot,L,Ht)}Mt&&Bt.render(L);for(let Lt=0,Gt=Rt.length;Lt<Gt;Lt++){let Ht=Rt[Lt];$e(m,L,Ht,Ht.viewport)}}else ot.length>0&&Pn(pt,ot,L,tt),Mt&&Bt.render(L),$e(m,L,tt);T!==null&&E===0&&(ut.updateMultisampleRenderTarget(T),ut.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(_,L,tt),It.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],V===!0&&Et.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function He(L,tt,ct,pt){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)ct=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Z.intersectsSprite(L)){pt&&ft.setFromMatrixPosition(L.matrixWorld).applyMatrix4(C);let Lt=it.update(L),Gt=L.material;Gt.visible&&m.push(L,Lt,Gt,ct,ft.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Z.intersectsObject(L))){let Lt=it.update(L),Gt=L.material;if(pt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ft.copy(L.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ft.copy(Lt.boundingSphere.center)),ft.applyMatrix4(L.matrixWorld).applyMatrix4(C)),Array.isArray(Gt)){let Ht=Lt.groups;for(let jt=0,Qt=Ht.length;jt<Qt;jt++){let Yt=Ht[jt],re=Gt[Yt.materialIndex];re&&re.visible&&m.push(L,Lt,re,ct,ft.z,Yt)}}else Gt.visible&&m.push(L,Lt,Gt,ct,ft.z,null)}}let Rt=L.children;for(let Lt=0,Gt=Rt.length;Lt<Gt;Lt++)He(Rt[Lt],tt,ct,pt)}function $e(L,tt,ct,pt){let ot=L.opaque,Rt=L.transmissive,Lt=L.transparent;f.setupLightsView(ct),V===!0&&Et.setGlobalState(_.clippingPlanes,ct),pt&&et.viewport(P.copy(pt)),ot.length>0&&Zn(ot,tt,ct),Rt.length>0&&Zn(Rt,tt,ct),Lt.length>0&&Zn(Lt,tt,ct),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Pn(L,tt,ct,pt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[pt.id]===void 0&&(f.state.transmissionRenderTarget[pt.id]=new Kn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?lr:Xn,minFilter:Qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let Rt=f.state.transmissionRenderTarget[pt.id],Lt=pt.viewport||P;Rt.setSize(Lt.z*_.transmissionResolutionScale,Lt.w*_.transmissionResolutionScale);let Gt=_.getRenderTarget(),Ht=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Rt),_.getClearColor(G),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Mt&&Bt.render(ct);let Qt=_.toneMapping;_.toneMapping=Ci;let Yt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),f.setupLightsView(pt),V===!0&&Et.setGlobalState(_.clippingPlanes,pt),Zn(L,ct,pt),ut.updateMultisampleRenderTarget(Rt),ut.updateRenderTargetMipmap(Rt),j.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let pe=0,Re=tt.length;pe<Re;pe++){let xe=tt[pe],ge=xe.object,Zt=xe.geometry,Me=xe.material,ce=xe.group;if(Me.side===Ce&&ge.layers.test(pt.layers)){let xn=Me.side;Me.side=Ye,Me.needsUpdate=!0,yn(ge,ct,pt,Zt,Me,ce),Me.side=xn,Me.needsUpdate=!0,re=!0}}re===!0&&(ut.updateMultisampleRenderTarget(Rt),ut.updateRenderTargetMipmap(Rt))}_.setRenderTarget(Gt,Ht,jt),_.setClearColor(G,H),Yt!==void 0&&(pt.viewport=Yt),_.toneMapping=Qt}function Zn(L,tt,ct){let pt=tt.isScene===!0?tt.overrideMaterial:null;for(let ot=0,Rt=L.length;ot<Rt;ot++){let Lt=L[ot],Gt=Lt.object,Ht=Lt.geometry,jt=Lt.group,Qt=Lt.material;Qt.allowOverride===!0&&pt!==null&&(Qt=pt),Gt.layers.test(ct.layers)&&yn(Gt,tt,ct,Ht,Qt,jt)}}function yn(L,tt,ct,pt,ot,Rt){L.onBeforeRender(_,tt,ct,pt,ot,Rt),L.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ot.onBeforeRender(_,tt,ct,pt,L,Rt),ot.transparent===!0&&ot.side===Ce&&ot.forceSinglePass===!1?(ot.side=Ye,ot.needsUpdate=!0,_.renderBufferDirect(ct,tt,pt,ot,L,Rt),ot.side=_i,ot.needsUpdate=!0,_.renderBufferDirect(ct,tt,pt,ot,L,Rt),ot.side=Ce):_.renderBufferDirect(ct,tt,pt,ot,L,Rt),L.onAfterRender(_,tt,ct,pt,ot,Rt)}function Ze(L,tt,ct){tt.isScene!==!0&&(tt=Q);let pt=D.get(L),ot=f.state.lights,Rt=f.state.shadowsArray,Lt=ot.state.version,Gt=lt.getParameters(L,ot.state,Rt,tt,ct),Ht=lt.getProgramCacheKey(Gt),jt=pt.programs;pt.environment=L.isMeshStandardMaterial?tt.environment:null,pt.fog=tt.fog,pt.envMap=(L.isMeshStandardMaterial?Vt:At).get(L.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",$),jt=new Map,pt.programs=jt);let Qt=jt.get(Ht);if(Qt!==void 0){if(pt.currentProgram===Qt&&pt.lightsStateVersion===Lt)return ui(L,Gt),Qt}else Gt.uniforms=lt.getUniforms(L),L.onBeforeCompile(Gt,_),Qt=lt.acquireProgram(Gt,Ht),jt.set(Ht,Qt),pt.uniforms=Gt.uniforms;let Yt=pt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Yt.clippingPlanes=Et.uniform),ui(L,Gt),pt.needsLights=ki(L),pt.lightsStateVersion=Lt,pt.needsLights&&(Yt.ambientLightColor.value=ot.state.ambient,Yt.lightProbe.value=ot.state.probe,Yt.directionalLights.value=ot.state.directional,Yt.directionalLightShadows.value=ot.state.directionalShadow,Yt.spotLights.value=ot.state.spot,Yt.spotLightShadows.value=ot.state.spotShadow,Yt.rectAreaLights.value=ot.state.rectArea,Yt.ltc_1.value=ot.state.rectAreaLTC1,Yt.ltc_2.value=ot.state.rectAreaLTC2,Yt.pointLights.value=ot.state.point,Yt.pointLightShadows.value=ot.state.pointShadow,Yt.hemisphereLights.value=ot.state.hemi,Yt.directionalShadowMap.value=ot.state.directionalShadowMap,Yt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Yt.spotShadowMap.value=ot.state.spotShadowMap,Yt.spotLightMatrix.value=ot.state.spotLightMatrix,Yt.spotLightMap.value=ot.state.spotLightMap,Yt.pointShadowMap.value=ot.state.pointShadowMap,Yt.pointShadowMatrix.value=ot.state.pointShadowMatrix),pt.currentProgram=Qt,pt.uniformsList=null,Qt}function hi(L){if(L.uniformsList===null){let tt=L.currentProgram.getUniforms();L.uniformsList=pr.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function ui(L,tt){let ct=D.get(L);ct.outputColorSpace=tt.outputColorSpace,ct.batching=tt.batching,ct.batchingColor=tt.batchingColor,ct.instancing=tt.instancing,ct.instancingColor=tt.instancingColor,ct.instancingMorph=tt.instancingMorph,ct.skinning=tt.skinning,ct.morphTargets=tt.morphTargets,ct.morphNormals=tt.morphNormals,ct.morphColors=tt.morphColors,ct.morphTargetsCount=tt.morphTargetsCount,ct.numClippingPlanes=tt.numClippingPlanes,ct.numIntersection=tt.numClipIntersection,ct.vertexAlphas=tt.vertexAlphas,ct.vertexTangents=tt.vertexTangents,ct.toneMapping=tt.toneMapping}function un(L,tt,ct,pt,ot){tt.isScene!==!0&&(tt=Q),ut.resetTextureUnits();let Rt=tt.fog,Lt=pt.isMeshStandardMaterial?tt.environment:null,Gt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ds,Ht=(pt.isMeshStandardMaterial?Vt:At).get(pt.envMap||Lt),jt=pt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Qt=!!ct.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),Yt=!!ct.morphAttributes.position,re=!!ct.morphAttributes.normal,pe=!!ct.morphAttributes.color,Re=Ci;pt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Re=_.toneMapping);let xe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ge=xe!==void 0?xe.length:0,Zt=D.get(pt),Me=f.state.lights;if(V===!0&&(R===!0||L!==M)){let on=L===M&&pt.id===S;Et.setState(pt,L,on)}let ce=!1;pt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Me.state.version||Zt.outputColorSpace!==Gt||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==Ht||pt.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Qt||Zt.morphTargets!==Yt||Zt.morphNormals!==re||Zt.morphColors!==pe||Zt.toneMapping!==Re||Zt.morphTargetsCount!==ge)&&(ce=!0):(ce=!0,Zt.__version=pt.version);let xn=Zt.currentProgram;ce===!0&&(xn=Ze(pt,tt,ot));let Is=!1,vn=!1,Rr=!1,be=xn.getUniforms(),Nn=Zt.uniforms;if(et.useProgram(xn.program)&&(Is=!0,vn=!0,Rr=!0),pt.id!==S&&(S=pt.id,vn=!0),Is||M!==L){et.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(U,"projectionMatrix",L.projectionMatrix),be.setValue(U,"viewMatrix",L.matrixWorldInverse);let dn=be.map.cameraPosition;dn!==void 0&&dn.setValue(U,nt.setFromMatrixPosition(L.matrixWorld)),J.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&be.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,vn=!0,Rr=!0)}if(ot.isSkinnedMesh){be.setOptional(U,ot,"bindMatrix"),be.setOptional(U,ot,"bindMatrixInverse");let on=ot.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),be.setValue(U,"boneTexture",on.boneTexture,ut))}ot.isBatchedMesh&&(be.setOptional(U,ot,"batchingTexture"),be.setValue(U,"batchingTexture",ot._matricesTexture,ut),be.setOptional(U,ot,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",ot._indirectTexture,ut),be.setOptional(U,ot,"batchingColorTexture"),ot._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",ot._colorsTexture,ut));let Fn=ct.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&wt.update(ot,ct,xn),(vn||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,be.setValue(U,"receiveShadow",ot.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Nn.envMap.value=Ht,Nn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&tt.environment!==null&&(Nn.envMapIntensity.value=tt.environmentIntensity),vn&&(be.setValue(U,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&Ln(Nn,Rr),Rt&&pt.fog===!0&&xt.refreshFogUniforms(Nn,Rt),xt.refreshMaterialUniforms(Nn,pt,N,K,f.state.transmissionRenderTarget[L.id]),pr.upload(U,hi(Zt),Nn,ut)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(pr.upload(U,hi(Zt),Nn,ut),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&be.setValue(U,"center",ot.center),be.setValue(U,"modelViewMatrix",ot.modelViewMatrix),be.setValue(U,"normalMatrix",ot.normalMatrix),be.setValue(U,"modelMatrix",ot.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){let on=pt.uniformsGroups;for(let dn=0,pc=on.length;dn<pc;dn++){let ss=on[dn];Xt.update(ss,xn),Xt.bind(ss,xn)}}return xn}function Ln(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function ki(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,tt,ct){let pt=D.get(L);pt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),D.get(L.texture).__webglTexture=tt,D.get(L.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:ct,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){let ct=D.get(L);ct.__webglFramebuffer=tt,ct.__useDefaultFramebuffer=tt===void 0};let je=U.createFramebuffer();this.setRenderTarget=function(L,tt=0,ct=0){T=L,b=tt,E=ct;let pt=!0,ot=null,Rt=!1,Lt=!1;if(L){let Ht=D.get(L);if(Ht.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(U.FRAMEBUFFER,null),pt=!1;else if(Ht.__webglFramebuffer===void 0)ut.setupRenderTarget(L);else if(Ht.__hasExternalTextures)ut.rebindTextures(L,D.get(L.texture).__webglTexture,D.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Yt=L.depthTexture;if(Ht.__boundDepthTexture!==Yt){if(Yt!==null&&D.has(Yt)&&(L.width!==Yt.image.width||L.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(L)}}let jt=L.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Lt=!0);let Qt=D.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qt[tt])?ot=Qt[tt][ct]:ot=Qt[tt],Rt=!0):L.samples>0&&ut.useMultisampledRTT(L)===!1?ot=D.get(L).__webglMultisampledFramebuffer:Array.isArray(Qt)?ot=Qt[ct]:ot=Qt,P.copy(L.viewport),F.copy(L.scissor),B=L.scissorTest}else P.copy(_t).multiplyScalar(N).floor(),F.copy(vt).multiplyScalar(N).floor(),B=kt;if(ct!==0&&(ot=je),et.bindFramebuffer(U.FRAMEBUFFER,ot)&&pt&&et.drawBuffers(L,ot),et.viewport(P),et.scissor(F),et.setScissorTest(B),Rt){let Ht=D.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ht.__webglTexture,ct)}else if(Lt){let Ht=tt;for(let jt=0;jt<L.textures.length;jt++){let Qt=D.get(L.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,Qt.__webglTexture,ct,Ht)}}else if(L!==null&&ct!==0){let Ht=D.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,ct)}S=-1},this.readRenderTargetPixels=function(L,tt,ct,pt,ot,Rt,Lt,Gt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=D.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht){et.bindFramebuffer(U.FRAMEBUFFER,Ht);try{let jt=L.textures[Gt],Qt=jt.format,Yt=jt.type;if(!J.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-pt&&ct>=0&&ct<=L.height-ot&&(L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt),U.readPixels(tt,ct,pt,ot,Wt.convert(Qt),Wt.convert(Yt),Rt))}finally{let jt=T!==null?D.get(T).__webglFramebuffer:null;et.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,ct,pt,ot,Rt,Lt,Gt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=D.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht)if(tt>=0&&tt<=L.width-pt&&ct>=0&&ct<=L.height-ot){et.bindFramebuffer(U.FRAMEBUFFER,Ht);let jt=L.textures[Gt],Qt=jt.format,Yt=jt.type;if(!J.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt),U.readPixels(tt,ct,pt,ot,Wt.convert(Qt),Wt.convert(Yt),0);let pe=T!==null?D.get(T).__webglFramebuffer:null;et.bindFramebuffer(U.FRAMEBUFFER,pe);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xd(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.deleteBuffer(re),U.deleteSync(Re),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,ct=0){let pt=Math.pow(2,-ct),ot=Math.floor(L.image.width*pt),Rt=Math.floor(L.image.height*pt),Lt=tt!==null?tt.x:0,Gt=tt!==null?tt.y:0;ut.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,ct,0,0,Lt,Gt,ot,Rt),et.unbindTexture()};let Ar=U.createFramebuffer(),di=U.createFramebuffer();this.copyTextureToTexture=function(L,tt,ct=null,pt=null,ot=0,Rt=null){Rt===null&&(ot!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=ot,ot=0):Rt=0);let Lt,Gt,Ht,jt,Qt,Yt,re,pe,Re,xe=L.isCompressedTexture?L.mipmaps[Rt]:L.image;if(ct!==null)Lt=ct.max.x-ct.min.x,Gt=ct.max.y-ct.min.y,Ht=ct.isBox3?ct.max.z-ct.min.z:1,jt=ct.min.x,Qt=ct.min.y,Yt=ct.isBox3?ct.min.z:0;else{let Fn=Math.pow(2,-ot);Lt=Math.floor(xe.width*Fn),Gt=Math.floor(xe.height*Fn),L.isDataArrayTexture?Ht=xe.depth:L.isData3DTexture?Ht=Math.floor(xe.depth*Fn):Ht=1,jt=0,Qt=0,Yt=0}pt!==null?(re=pt.x,pe=pt.y,Re=pt.z):(re=0,pe=0,Re=0);let ge=Wt.convert(tt.format),Zt=Wt.convert(tt.type),Me;tt.isData3DTexture?(ut.setTexture3D(tt,0),Me=U.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(ut.setTexture2DArray(tt,0),Me=U.TEXTURE_2D_ARRAY):(ut.setTexture2D(tt,0),Me=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,tt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,tt.unpackAlignment);let ce=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Is=U.getParameter(U.UNPACK_SKIP_PIXELS),vn=U.getParameter(U.UNPACK_SKIP_ROWS),Rr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);let be=L.isDataArrayTexture||L.isData3DTexture,Nn=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){let Fn=D.get(L),on=D.get(tt),dn=D.get(Fn.__renderTarget),pc=D.get(on.__renderTarget);et.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,pc.__webglFramebuffer);for(let ss=0;ss<Ht;ss++)be&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(L).__webglTexture,ot,Yt+ss),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(tt).__webglTexture,Rt,Re+ss)),U.blitFramebuffer(jt,Qt,Lt,Gt,re,pe,Lt,Gt,U.DEPTH_BUFFER_BIT,U.NEAREST);et.bindFramebuffer(U.READ_FRAMEBUFFER,null),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ot!==0||L.isRenderTargetTexture||D.has(L)){let Fn=D.get(L),on=D.get(tt);et.bindFramebuffer(U.READ_FRAMEBUFFER,Ar),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,di);for(let dn=0;dn<Ht;dn++)be?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,ot,Yt+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,ot),Nn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,Rt,Re+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,Rt),ot!==0?U.blitFramebuffer(jt,Qt,Lt,Gt,re,pe,Lt,Gt,U.COLOR_BUFFER_BIT,U.NEAREST):Nn?U.copyTexSubImage3D(Me,Rt,re,pe,Re+dn,jt,Qt,Lt,Gt):U.copyTexSubImage2D(Me,Rt,re,pe,jt,Qt,Lt,Gt);et.bindFramebuffer(U.READ_FRAMEBUFFER,null),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Nn?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Me,Rt,re,pe,Re,Lt,Gt,Ht,ge,Zt,xe.data):tt.isCompressedArrayTexture?U.compressedTexSubImage3D(Me,Rt,re,pe,Re,Lt,Gt,Ht,ge,xe.data):U.texSubImage3D(Me,Rt,re,pe,Re,Lt,Gt,Ht,ge,Zt,xe):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,re,pe,Lt,Gt,ge,Zt,xe.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,re,pe,xe.width,xe.height,ge,xe.data):U.texSubImage2D(U.TEXTURE_2D,Rt,re,pe,Lt,Gt,ge,Zt,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Is),U.pixelStorei(U.UNPACK_SKIP_ROWS,vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rr),Rt===0&&tt.generateMipmaps&&U.generateMipmap(Me),et.unbindTexture()},this.initRenderTarget=function(L){D.get(L).__webglFramebuffer===void 0&&ut.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ut.setTextureCube(L,0):L.isData3DTexture?ut.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ut.setTexture2DArray(L,0):ut.setTexture2D(L,0),et.unbindTexture()},this.resetState=function(){b=0,E=0,T=null,et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var ns=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new I);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new I);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],p=n[7],g=n[8],x=i[0],m=i[1],f=i[2],y=i[3],v=i[4],_=i[5],w=i[6],b=i[7],E=i[8];return s[0]=o*x+a*y+l*w,s[1]=o*m+a*v+l*b,s[2]=o*f+a*_+l*E,s[3]=c*x+h*y+d*w,s[4]=c*m+h*v+d*b,s[5]=c*f+h*_+d*E,s[6]=u*x+p*y+g*w,s[7]=u*m+p*v+g*b,s[8]=u*f+p*_+g*E,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new I);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let p=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*p;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=Ev,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do d=h-c,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,p=n*l,g=i*l,x=s*o,m=s*a,f=s*l,y=this.elements;return y[0]=1-(u+g),y[1]=h-f,y[2]=d+m,y[3]=h+f,y[4]=1-(c+g),y[5]=p-x,y[6]=d-m,y[7]=p+x,y[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},Ev=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],I=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ns([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Tv,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=Av;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Cf),Cf.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};I.ZERO=new I(0,0,0);I.UNIT_X=new I(1,0,0);I.UNIT_Y=new I(0,1,0);I.UNIT_Z=new I(0,0,1);var Tv=new I,Av=new I,Cf=new I,Rn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new I,this.upperBound=new I,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,If),c=If),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Pf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let p=n[u];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Pf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let p=n[u];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(g<0||p>g)}},If=new I,Pf=[new I,new I,new I,new I,new I,new I,new I,new I],Hl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Vl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},ln=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new I),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=Rv,i=Cv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new I);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-o*s,u=c*s+o*i-a*n,p=-o*n-a*i-l*s;return e.x=h*c+p*-o+d*-l-u*-a,e.y=d*c+p*-a+u*-o-h*-l,e.z=u*c+p*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*p),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,p,g,x,m;return p=i*l+s*c+o*h+a*d,p<0&&(p=-p,l=-l,c=-c,h=-h,d=-d),1-p>1e-6?(u=Math.acos(p),g=Math.sin(u),x=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(x=1-e,m=e),n.x=x*i+m*l,n.y=x*s+m*c,n.z=x*o+m*h,n.w=x*a+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+o*h-a*c),i.y+=u*(o*d+a*l-s*h),i.z+=u*(a*d+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},Rv=new I,Cv=new I,Iv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ot=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ot.idCounter=0;Ot.types=Iv;var ue=class r{constructor(t){t===void 0&&(t={}),this.position=new I,this.quaternion=new ln,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new I),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new I),n.vsub(t,i),e.conjugate(Lf),Lf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new I),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new I),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new I),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Lf=new ln,Gl=class r extends Ot{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Ot.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new I;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new I;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new I,o=new I;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new I,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=g)}let p=[];for(let g=0;g<n.faces[d].length;g++){let x=n.vertices[n.faces[d][g]],m=new I;m.copy(x),s.vmult(m,m),i.vadd(m,m),p.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new I,h=new I,d=new I,u=new I,p=new I,g=new I,x=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let f=0;f!==m.uniqueAxes.length;f++){n.vmult(m.uniqueAxes[f],c);let y=m.testSepAxis(c,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,o.copy(c))}else{let f=a?a.length:m.faces.length;for(let y=0;y<f;y++){let v=a?a[y]:y;c.copy(m.faceNormals[v]),n.vmult(c,c);let _=m.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}}if(t.uniqueAxes)for(let f=0;f!==t.uniqueAxes.length;f++){s.vmult(t.uniqueAxes[f],h);let y=m.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,o.copy(h))}else{let f=l?l.length:t.faces.length;for(let y=0;y<f;y++){let v=l?l[y]:y;h.copy(t.faceNormals[v]),s.vmult(h,h);let _=m.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}}for(let f=0;f!==m.uniqueEdges.length;f++){n.vmult(m.uniqueEdges[f],u);for(let y=0;y!==t.uniqueEdges.length;y++)if(s.vmult(t.uniqueEdges[y],p),u.cross(p,g),!g.almostZero()){g.normalize();let v=m.testSepAxis(g,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,o.copy(g))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,zh),r.project(e,t,s,o,kh);let l=zh[0],c=zh[1],h=kh[0],d=kh[1];if(l<d||h<c)return!1;let u=l-d,p=h-c;return u<p?u:p}calculateLocalInertia(t,e){let n=new I,i=new I;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new I,c=new I,h=new I,d=new I,u=new I,p=new I,g=new I,x=new I,m=this,f=[],y=i,v=f,_=-1,w=Number.MAX_VALUE;for(let M=0;M<m.faces.length;M++){l.copy(m.faceNormals[M]),n.vmult(l,l);let P=l.dot(t);P<w&&(w=P,_=M)}if(_<0)return;let b=m.faces[_];b.connectedFaces=[];for(let M=0;M<m.faces.length;M++)for(let P=0;P<m.faces[M].length;P++)b.indexOf(m.faces[M][P])!==-1&&M!==_&&b.connectedFaces.indexOf(M)===-1&&b.connectedFaces.push(M);let E=b.length;for(let M=0;M<E;M++){let P=m.vertices[b[M]],F=m.vertices[b[(M+1)%E]];P.vsub(F,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),p.copy(P),n.vmult(p,p),e.vadd(p,p);let B=b.connectedFaces[M];g.copy(this.faceNormals[B]);let G=this.getPlaneConstantOfFace(B);x.copy(g),n.vmult(x,x);let H=G-x.dot(e);for(this.clipFaceAgainstPlane(y,v,x,H);y.length;)y.shift();for(;v.length;)y.push(v.shift())}g.copy(this.faceNormals[_]);let T=this.getPlaneConstantOfFace(_);x.copy(g),n.vmult(x,x);let S=T-x.dot(e);for(let M=0;M<y.length;M++){let P=x.dot(y[M])+S;if(P<=s&&(console.log(`clamped: depth=${P} to minDist=${s}`),P=s),P<=o){let F=y[M];if(P<=1e-6){let B={point:F,normal:x,depth:P};a.push(B)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let d=new I;d.copy(c),e.push(d)}else{let d=new I;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){let d=new I;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new I);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new I);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,d,u=new I;for(let p=0;p<s.length;p++){u.copy(s[p]),e.vmult(u,u),t.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new I);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new I;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new I;t.vsub(c,h);let d=l.dot(h),u=new I;o.vsub(c,u);let p=l.dot(u);if(d<0&&p>0||d>0&&p<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=Lv,l=0,c=0,h=Nv,d=t.vertices;h.setZero(),ue.vectorToLocalFrame(n,i,e,a),ue.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let p=1;p<o;p++){let g=d[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){let p=c;c=l,l=p}s[0]=l,s[1]=c}},zh=[],kh=[],Pv=new I,Lv=new I,Nv=new I,Ao=class r extends Ot{constructor(t){super({type:Ot.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=I,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Gl({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new I),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)es.set(s[o][0],s[o][1],s[o][2]),e.vmult(es,es),t.vadd(es,es),n(es.x,es.y,es.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;ri[0].set(s.x,s.y,s.z),ri[1].set(-s.x,s.y,s.z),ri[2].set(-s.x,-s.y,s.z),ri[3].set(-s.x,-s.y,-s.z),ri[4].set(s.x,-s.y,-s.z),ri[5].set(s.x,s.y,-s.z),ri[6].set(-s.x,s.y,-s.z),ri[7].set(s.x,-s.y,s.z);let o=ri[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=ri[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},es=new I,ri=[new I,new I,new I,new I,new I,new I,new I,new I],Jh={DYNAMIC:1,STATIC:2,KINEMATIC:4},Qh={AWAKE:0,SLEEPY:1,SLEEPING:2},ee=class r extends Vl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new I,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new I,this.previousPosition=new I,this.interpolatedPosition=new I,this.initPosition=new I,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new I,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new I,this.force=new I;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new I,this.quaternion=new ln,this.initQuaternion=new ln,this.previousQuaternion=new ln,this.interpolatedQuaternion=new ln,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new I,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new I,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new I,this.invInertia=new I,this.invInertiaWorld=new ns,this.invMassSolve=0,this.invInertiaSolve=new I,this.invInertiaWorldSolve=new ns,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new I(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new I(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Rn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new I,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new I),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new I),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new I),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new I),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new I,s=new ln;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=Fv,o=Dv,a=this.quaternion,l=this.aabb,c=Bv;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Uv,i=Ov;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new I),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=kv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new I),this.type!==r.DYNAMIC)return;let n=Hv,i=Vv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new I),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=Gv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=Wv;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new I),this.type!==r.DYNAMIC)return;let n=qv,i=Xv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Yv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ao.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new I;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,p=h*t;i.x+=a.x*p*u.x,i.y+=a.y*p*u.y,i.z+=a.z*p*u.z;let g=d.elements,x=this.angularFactor,m=l.x*x.x,f=l.y*x.y,y=l.z*x.z;s.x+=t*(g[0]*m+g[1]*f+g[2]*y),s.y+=t*(g[3]*m+g[4]*f+g[5]*y),s.z+=t*(g[6]*m+g[7]*f+g[8]*y),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ee.idCounter=0;ee.COLLIDE_EVENT_NAME="collide";ee.DYNAMIC=Jh.DYNAMIC;ee.STATIC=Jh.STATIC;ee.KINEMATIC=Jh.KINEMATIC;ee.AWAKE=Qh.AWAKE;ee.SLEEPY=Qh.SLEEPY;ee.SLEEPING=Qh.SLEEPING;ee.wakeupEvent={type:"wakeup"};ee.sleepyEvent={type:"sleepy"};ee.sleepEvent={type:"sleep"};var Fv=new I,Dv=new ln,Bv=new Rn,Uv=new ns,Ov=new ns,zv=new ns,kv=new I,Hv=new I,Vv=new I,Gv=new I,Wv=new I,qv=new I,Xv=new I,Yv=new I,Wl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ee.STATIC)!==0||t.sleepState===ee.SLEEPING)&&((e.type&ee.STATIC)!==0||e.sleepState===ee.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=$v;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Zv,i=jv,s=Kv,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new I;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},$v=new I;new I;new ln;new I;var Zv={keys:[]},jv=[],Kv=[];new I;var iS=new I;new I;var qh=class extends Wl{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Mr=class{constructor(){this.rayFromWorld=new I,this.rayToWorld=new I,this.hitNormalWorld=new I,this.hitPointWorld=new I,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},Wf,qf,Xf,Yf,$f,Zf,jf,tu={CLOSEST:1,ANY:2,ALL:4};Wf=Ot.types.SPHERE;qf=Ot.types.PLANE;Xf=Ot.types.BOX;Yf=Ot.types.CYLINDER;$f=Ot.types.CONVEXPOLYHEDRON;Zf=Ot.types.HEIGHTFIELD;jf=Ot.types.TRIMESH;var On=class r{get[Wf](){return this._intersectSphere}get[qf](){return this._intersectPlane}get[Xf](){return this._intersectBox}get[Yf](){return this._intersectConvex}get[$f](){return this._intersectConvex}get[Zf](){return this._intersectHeightfield}get[jf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new I),e===void 0&&(e=new I),this.from=t.clone(),this.to=e.clone(),this.direction=new I,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Mr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Mr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Nf),Hh.length=0,t.broadphase.aabbQuery(t,Nf,Hh),this.intersectBodies(Hh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Jv,s=Qv;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(m_(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new I(0,0,1);e.vmult(c,c);let h=new I;o.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let g=new I,x=new I,m=new I;o.vsub(n,g);let f=-c.dot(g)/p;l.scale(f,x),o.vadd(x,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=t_;o.from.copy(this.from),o.to.copy(this.to),ue.pointToLocalFrame(n,e,o.from,o.from),ue.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=e_,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new Rn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,Bl),this._intersectConvex(t.pillarConvex,e,Bl,i,s,Ff),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,Bl),this._intersectConvex(t.pillarConvex,e,Bl,i,s,Ff)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,p=n_,g=i_;if(!(u<0))if(u===0)o.lerp(a,u,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1);else{let x=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=s_,l=Df,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,p=this.direction,g=this.from,x=this.to,m=g.distanceTo(x),f=c?c.length:h.length,y=this.result;for(let v=0;!y.shouldStop&&v<f;v++){let _=c?c[v]:v,w=h[_],b=u[_],E=e,T=n;l.copy(d[w[0]]),E.vmult(l,l),l.vadd(T,l),l.vsub(g,l),E.vmult(b,a);let S=p.dot(a);if(Math.abs(S)<this.precision)continue;let M=a.dot(l)/S;if(!(M<0)){p.scale(M,mn),mn.vadd(g,mn),$n.copy(d[w[0]]),E.vmult($n,$n),T.vadd($n,$n);for(let P=1;!y.shouldStop&&P<w.length-1;P++){oi.copy(d[w[P]]),ai.copy(d[w[P+1]]),E.vmult(oi,oi),E.vmult(ai,ai),T.vadd(oi,oi),T.vadd(ai,ai);let F=mn.distanceTo(g);!(r.pointInTriangle(mn,$n,oi,ai)||r.pointInTriangle(mn,oi,$n,ai))||F>m||this.reportIntersection(a,mn,s,i,_)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=a_,l=f_,c=p_,h=Df,d=l_,u=c_,p=h_,g=d_,x=u_,m=t.indices;t.vertices;let f=this.from,y=this.to,v=this.direction;c.position.copy(n),c.quaternion.copy(e),ue.vectorToLocalFrame(n,e,v,d),ue.pointToLocalFrame(n,e,f,u),ue.pointToLocalFrame(n,e,y,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,p.vsub(u,d),d.normalize();let _=u.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let w=0,b=l.length;!this.result.shouldStop&&w!==b;w++){let E=l[w];t.getNormal(E,a),t.getVertex(m[E*3],$n),$n.vsub(u,h);let T=d.dot(a),S=a.dot(h)/T;if(S<0)continue;d.scale(S,mn),mn.vadd(u,mn),t.getVertex(m[E*3+1],oi),t.getVertex(m[E*3+2],ai);let M=mn.distanceSquared(u);!(r.pointInTriangle(mn,oi,$n,ai)||r.pointInTriangle(mn,$n,oi,ai))||M>_||(ue.vectorToWorldFrame(e,a,x),ue.pointToWorldFrame(n,e,mn,g),this.reportIntersection(x,g,s,i,E))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,As),n.vsub(e,wo),t.vsub(e,Vh);let s=As.dot(As),o=As.dot(wo),a=As.dot(Vh),l=wo.dot(wo),c=wo.dot(Vh),h,d;return(h=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&h+d<s*l-o*o}};On.CLOSEST=tu.CLOSEST;On.ANY=tu.ANY;On.ALL=tu.ALL;var Nf=new Rn,Hh=[],wo=new I,Vh=new I,Jv=new I,Qv=new ln,mn=new I,$n=new I,oi=new I,ai=new I;new I;new Mr;var Ff={faceList:[0]},Bl=new I,t_=new On,e_=[],n_=new I,i_=new I,s_=new I,r_=new I,o_=new I,Df=new I,a_=new I,l_=new I,c_=new I,h_=new I,u_=new I,d_=new I;new Rn;var f_=[],p_=new ue,As=new I,Ul=new I;function m_(r,t,e){e.vsub(r,As);let n=As.dot(t);return t.scale(n,Ul),Ul.vadd(r,Ul),e.distanceTo(Ul)}var ql=class r extends Wl{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let g=a[p],x=g.position.x;t+=x,e+=x*x;let m=g.position.y;n+=m,i+=m*m;let f=g.position.z;s+=f,o+=f*f}let h=e-t*t*c,d=i-n*n*c,u=o-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Xl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Yl=class r{constructor(t,e,n){n===void 0&&(n={}),n=Xl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Yl.idCounter=0;var $l=class{constructor(){this.spatial=new I,this.rotational=new I}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Ro=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new $l,this.jacobianElementB=new $l,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Bf),a.scale(h,Uf),n.invInertiaWorldSolve.vmult(o,Of),i.invInertiaWorldSolve.vmult(l,zf),t.multiplyVectors(Bf,Of)+e.multiplyVectors(Uf,zf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,Ol),c+=Ol.dot(t.rotational),l.vmult(e.rotational,Ol),c+=Ol.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=g_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Ro.idCounter=0;var Bf=new I,Uf=new I,Of=new I,zf=new I,Ol=new I,g_=new I,_r=class extends Ro{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new I,this.rj=new I,this.ni=new I}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=y_,c=x_,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,p=s.angularVelocity;s.force,s.torque;let g=v_,x=this.jacobianElementA,m=this.jacobianElementB,f=this.ni;o.cross(f,l),a.cross(f,c),f.negate(x.spatial),l.negate(x.rotational),m.spatial.copy(f),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let y=f.dot(g),v=this.restitution+1,_=v*u.dot(f)-v*h.dot(f)+p.dot(c)-d.dot(l),w=this.computeGiMf();return-y*e-_*n-t*w}getImpactVelocityAlongNormal(){let t=__,e=M_,n=b_,i=w_,s=S_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},y_=new I,x_=new I,v_=new I,__=new I,M_=new I,b_=new I,w_=new I,S_=new I,Zl=class extends Yl{constructor(t,e,n,i,s){e===void 0&&(e=new I),i===void 0&&(i=new I),s===void 0&&(s=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new _r(t,n),a=this.equationY=new _r(t,n),l=this.equationZ=new _r(t,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-s,o.maxForce=a.maxForce=l.maxForce=s,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,s=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj)}};var sS=new I,rS=new I;var oS=new I,aS=new I;new I;new I;var lS=new I,cS=new I;var hS=new I,uS=new I,jl=class extends Ro{constructor(t,e,n){super(t,e,-n,n),this.ri=new I,this.rj=new I,this.t=new I}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=E_,o=T_,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},E_=new I,T_=new I,Kl=class r{constructor(t,e,n){n=Xl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Kl.idCounter=0;var Jl=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Jl.idCounter=0;var dS=new I,fS=new I,pS=new I,mS=new I,gS=new I,yS=new I,xS=new I,vS=new I,_S=new I,MS=new I,bS=new I;var wS=new I,SS=new I;new I;new I;new I;var ES=new I,TS=new I,AS=new I;new On;new I;var RS=new I,CS=new I,IS=[new I(1,0,0),new I(0,1,0),new I(0,0,1)],PS=new I;var LS=new I,NS=new I,FS=new I;var DS=new I,BS=new I,US=new I,OS=new I;var zS=new I,kS=new I,HS=new I;var Ql=class extends Ot{constructor(t){if(super({type:Ot.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new I);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var VS=new I,GS=new I;var WS=new I,qS=new I,XS=new I,YS=new I,$S=new I,ZS=new I,jS=new I,tc=class extends Gl{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;o.push(new I(-e*u(0),-n*.5,e*d(0))),c.push(0),o.push(new I(-t*u(0),n*.5,t*d(0))),h.push(1);for(let g=0;g<s;g++){let x=2*Math.PI/s*(g+1),m=2*Math.PI/s*(g+.5);g<s-1?(o.push(new I(-e*u(x),-n*.5,e*d(x))),c.push(2*g+2),o.push(new I(-t*u(x),n*.5,t*d(x))),h.push(2*g+3),l.push([2*g,2*g+1,2*g+3,2*g+2])):l.push([2*g,2*g+1,1,0]),(s%2===1||g<s/2)&&a.push(new I(-u(m),0,d(m)))}l.push(c),a.push(new I(0,1,0));let p=[];for(let g=0;g<h.length;g++)p.push(h[h.length-g-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Ot.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var ec=class extends Ot{constructor(){super({type:Ot.types.PLANE}),this.worldNormal=new I,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new I),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Pi.set(0,0,1),e.vmult(Pi,Pi);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Pi.x===1?i.x=t.x:Pi.x===-1&&(n.x=t.x),Pi.y===1?i.y=t.y:Pi.y===-1&&(n.y=t.y),Pi.z===1?i.z=t.z:Pi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Pi=new I;var KS=new I,JS=new I,QS=new I,tE=new I,eE=new I,nE=new I,iE=new I,sE=new I,rE=new I;var oE=new I,aE=new Rn;var lE=new I,cE=new Rn,hE=new I,uE=new I,dE=new I,fE=new I,pE=new I,mE=new I,gE=new I,yE=new Rn,xE=new I,vE=new ue,_E=new Rn,Xh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Yh=class extends Xh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,p,g,x,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();let f=R_,y=C_,v=A_;f.length=a,y.length=a,v.length=a;for(let _=0;_!==a;_++){let w=o[_];v[_]=0,y[_]=w.computeB(h),f[_]=1/w.computeC()}if(a!==0){for(let b=0;b!==c;b++){let E=l[b],T=E.vlambda,S=E.wlambda;T.set(0,0,0),S.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let b=0;b!==a;b++){let E=o[b];d=y[b],u=f[b],m=v[b],x=E.computeGWlambda(),p=u*(d-x-E.eps*m),m+p<E.minForce?p=E.minForce-m:m+p>E.maxForce&&(p=E.maxForce-m),v[b]+=p,g+=p>0?p:-p,E.addToWlambda(p)}if(g*g<s)break}for(let b=0;b!==c;b++){let E=l[b],T=E.velocity,S=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),T.vadd(E.vlambda,T),E.wlambda.vmul(E.angularFactor,E.wlambda),S.vadd(E.wlambda,S)}let _=o.length,w=1/h;for(;_--;)o[_].multiplier=v[_]*w}return n}},A_=[],R_=[],C_=[];var ME=ee.STATIC;var $h=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Zh=class extends $h{constructor(){super(...arguments),this.type=I}constructObject(){return new I}},_e={sphereSphere:Ot.types.SPHERE,spherePlane:Ot.types.SPHERE|Ot.types.PLANE,boxBox:Ot.types.BOX|Ot.types.BOX,sphereBox:Ot.types.SPHERE|Ot.types.BOX,planeBox:Ot.types.PLANE|Ot.types.BOX,convexConvex:Ot.types.CONVEXPOLYHEDRON,sphereConvex:Ot.types.SPHERE|Ot.types.CONVEXPOLYHEDRON,planeConvex:Ot.types.PLANE|Ot.types.CONVEXPOLYHEDRON,boxConvex:Ot.types.BOX|Ot.types.CONVEXPOLYHEDRON,sphereHeightfield:Ot.types.SPHERE|Ot.types.HEIGHTFIELD,boxHeightfield:Ot.types.BOX|Ot.types.HEIGHTFIELD,convexHeightfield:Ot.types.CONVEXPOLYHEDRON|Ot.types.HEIGHTFIELD,sphereParticle:Ot.types.PARTICLE|Ot.types.SPHERE,planeParticle:Ot.types.PLANE|Ot.types.PARTICLE,boxParticle:Ot.types.BOX|Ot.types.PARTICLE,convexParticle:Ot.types.PARTICLE|Ot.types.CONVEXPOLYHEDRON,cylinderCylinder:Ot.types.CYLINDER,sphereCylinder:Ot.types.SPHERE|Ot.types.CYLINDER,planeCylinder:Ot.types.PLANE|Ot.types.CYLINDER,boxCylinder:Ot.types.BOX|Ot.types.CYLINDER,convexCylinder:Ot.types.CONVEXPOLYHEDRON|Ot.types.CYLINDER,heightfieldCylinder:Ot.types.HEIGHTFIELD|Ot.types.CYLINDER,particleCylinder:Ot.types.PARTICLE|Ot.types.CYLINDER,sphereTrimesh:Ot.types.SPHERE|Ot.types.TRIMESH,planeTrimesh:Ot.types.PLANE|Ot.types.TRIMESH},jh=class{get[_e.sphereSphere](){return this.sphereSphere}get[_e.spherePlane](){return this.spherePlane}get[_e.boxBox](){return this.boxBox}get[_e.sphereBox](){return this.sphereBox}get[_e.planeBox](){return this.planeBox}get[_e.convexConvex](){return this.convexConvex}get[_e.sphereConvex](){return this.sphereConvex}get[_e.planeConvex](){return this.planeConvex}get[_e.boxConvex](){return this.boxConvex}get[_e.sphereHeightfield](){return this.sphereHeightfield}get[_e.boxHeightfield](){return this.boxHeightfield}get[_e.convexHeightfield](){return this.convexHeightfield}get[_e.sphereParticle](){return this.sphereParticle}get[_e.planeParticle](){return this.planeParticle}get[_e.boxParticle](){return this.boxParticle}get[_e.convexParticle](){return this.convexParticle}get[_e.cylinderCylinder](){return this.convexConvex}get[_e.sphereCylinder](){return this.sphereConvex}get[_e.planeCylinder](){return this.planeConvex}get[_e.boxCylinder](){return this.boxConvex}get[_e.convexCylinder](){return this.convexConvex}get[_e.heightfieldCylinder](){return this.heightfieldCylinder}get[_e.particleCylinder](){return this.particleCylinder}get[_e.sphereTrimesh](){return this.sphereTrimesh}get[_e.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Zh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new _r(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let g=this.frictionEquationPool,x=g.length?g.pop():new jl(n,i,u*p),m=g.length?g.pop():new jl(n,i,u*p);return x.bi=m.bi=n,x.bj=m.bj=i,x.minForce=m.minForce=-u*p,x.maxForce=m.maxForce=u*p,x.ri.copy(t.ri),x.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(x.t,m.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=m.enabled=t.enabled,e.push(x,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ts.setZero(),xr.setZero(),vr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Ts.vadd(e.ni,Ts),xr.vadd(e.ri,xr),vr.vadd(e.rj,vr)):(Ts.vsub(e.ni,Ts),xr.vadd(e.rj,xr),vr.vadd(e.ri,vr));let o=1/t;xr.scale(o,n.ri),vr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ts.normalize(),Ts.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=L_,c=N_,h=I_,d=P_;for(let u=0,p=t.length;u!==p;u++){let g=t[u],x=e[u],m=null;g.material&&x.material&&(m=n.getContactMaterial(g.material,x.material)||null);let f=g.type&ee.KINEMATIC&&x.type&ee.STATIC||g.type&ee.STATIC&&x.type&ee.KINEMATIC||g.type&ee.KINEMATIC&&x.type&ee.KINEMATIC;for(let y=0;y<g.shapes.length;y++){g.quaternion.mult(g.shapeOrientations[y],l),g.quaternion.vmult(g.shapeOffsets[y],h),h.vadd(g.position,h);let v=g.shapes[y];for(let _=0;_<x.shapes.length;_++){x.quaternion.mult(x.shapeOrientations[_],c),x.quaternion.vmult(x.shapeOffsets[_],d),d.vadd(x.position,d);let w=x.shapes[_];if(!(v.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&v.collisionFilterGroup)||h.distanceTo(d)>v.boundingSphereRadius+w.boundingSphereRadius)continue;let b=null;v.material&&w.material&&(b=n.getContactMaterial(v.material,w.material)||null),this.currentContactMaterial=b||m||n.defaultContactMaterial;let E=v.type|w.type,T=this[E];if(T){let S=!1;v.type<w.type?S=T.call(this,v,w,h,d,l,c,g,x,v,w,f):S=T.call(this,w,v,d,h,c,l,x,g,v,w,f),S&&f&&(n.shapeOverlapKeeper.set(v.id,w.id),n.bodyOverlapKeeper.set(g.id,x.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,zl),u.ni.scale(u.ni.dot(zl),kf),zl.vsub(kf,u.rj),-zl.dot(u.ni)<=t.radius){if(d)return!0;let p=u.ri,g=u.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(i,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}sphereBox(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool,p=rM;n.vsub(i,kl),e.getSideNormals(p,o);let g=t.radius,x=!1,m=aM,f=lM,y=cM,v=null,_=0,w=0,b=0,E=null;for(let z=0,K=p.length;z!==K&&x===!1;z++){let N=nM;N.copy(p[z]);let rt=N.length();N.normalize();let yt=kl.dot(N);if(yt<rt+g&&yt>0){let _t=iM,vt=sM;_t.copy(p[(z+1)%3]),vt.copy(p[(z+2)%3]);let kt=_t.length(),Z=vt.length();_t.normalize(),vt.normalize();let V=kl.dot(_t),R=kl.dot(vt);if(V<kt&&V>-kt&&R<Z&&R>-Z){let C=Math.abs(yt-rt-g);if((E===null||C<E)&&(E=C,w=V,b=R,v=rt,m.copy(N),f.copy(_t),y.copy(vt),_++,d))return!0}}}if(_){x=!0;let z=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,z.ri),z.ni.copy(m),z.ni.negate(z.ni),m.scale(v,m),f.scale(w,f),m.vadd(f,m),y.scale(b,y),m.vadd(y,z.rj),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.vadd(i,z.rj),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}let T=u.get(),S=oM;for(let z=0;z!==2&&!x;z++)for(let K=0;K!==2&&!x;K++)for(let N=0;N!==2&&!x;N++)if(T.set(0,0,0),z?T.vadd(p[0],T):T.vsub(p[0],T),K?T.vadd(p[1],T):T.vsub(p[1],T),N?T.vadd(p[2],T):T.vsub(p[2],T),i.vadd(T,S),S.vsub(n,S),S.lengthSquared()<g*g){if(d)return!0;x=!0;let rt=this.createContactEquation(a,l,t,e,c,h);rt.ri.copy(S),rt.ri.normalize(),rt.ni.copy(rt.ri),rt.ri.scale(g,rt.ri),rt.rj.copy(T),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(l.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}u.release(T),T=null;let M=u.get(),P=u.get(),F=u.get(),B=u.get(),G=u.get(),H=p.length;for(let z=0;z!==H&&!x;z++)for(let K=0;K!==H&&!x;K++)if(z%3!==K%3){p[K].cross(p[z],M),M.normalize(),p[z].vadd(p[K],P),F.copy(n),F.vsub(P,F),F.vsub(i,F);let N=F.dot(M);M.scale(N,B);let rt=0;for(;rt===z%3||rt===K%3;)rt++;G.copy(n),G.vsub(B,G),G.vsub(P,G),G.vsub(i,G);let yt=Math.abs(N),_t=G.length();if(yt<p[rt].length()&&_t<g){if(d)return!0;x=!0;let vt=this.createContactEquation(a,l,t,e,c,h);P.vadd(B,vt.rj),vt.rj.copy(vt.rj),G.negate(vt.ni),vt.ni.normalize(),vt.ri.copy(vt.rj),vt.ri.vadd(i,vt.ri),vt.ri.vsub(n,vt.ri),vt.ri.normalize(),vt.ri.scale(g,vt.ri),vt.ri.vadd(n,vt.ri),vt.ri.vsub(a.position,vt.ri),vt.rj.vadd(i,vt.rj),vt.rj.vsub(l.position,vt.rj),this.result.push(vt),this.createFrictionEquationsFromContact(vt,this.frictionResult)}}u.release(M,P,F,B,G)}planeBox(t,e,n,i,s,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}convexConvex(t,e,n,i,s,o,a,l,c,h,d,u,p){let g=SM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,u,p)){let x=[],m=EM;t.clipAgainstHull(n,s,e,i,o,g,-100,100,x);let f=0;for(let y=0;y!==x.length;y++){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h),_=v.ri,w=v.rj;g.negate(v.ni),x[y].normal.negate(m),m.scale(x[y].depth,m),x[y].point.vadd(m,_),w.copy(x[y].point),_.vsub(n,_),w.vsub(i,w),_.vadd(n,_),_.vsub(a.position,_),w.vadd(i,w),w.vsub(l.position,w),this.result.push(v),f++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&f&&this.createFrictionFromAverage(f)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool;n.vsub(i,hM);let p=e.faceNormals,g=e.faces,x=e.vertices,m=t.radius,f=!1;for(let y=0;y!==x.length;y++){let v=x[y],_=pM;o.vmult(v,_),i.vadd(_,_);let w=fM;if(_.vsub(n,w),w.lengthSquared()<m*m){if(d)return!0;f=!0;let b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(w),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(m,b.ri),_.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let y=0,v=g.length;y!==v&&f===!1;y++){let _=p[y],w=g[y],b=mM;o.vmult(_,b);let E=gM;o.vmult(x[w[0]],E),E.vadd(i,E);let T=yM;b.scale(-m,T),n.vadd(T,T);let S=xM;T.vsub(E,S);let M=S.dot(b),P=vM;if(n.vsub(E,P),M<0&&P.dot(b)>0){let F=[];for(let B=0,G=w.length;B!==G;B++){let H=u.get();o.vmult(x[w[B]],H),i.vadd(H,H),F.push(H)}if(eM(F,b,n)){if(d)return!0;f=!0;let B=this.createContactEquation(a,l,t,e,c,h);b.scale(-m,B.ri),b.negate(B.ni);let G=u.get();b.scale(-M,G);let H=u.get();b.scale(-m,H),n.vsub(i,B.rj),B.rj.vadd(H,B.rj),B.rj.vadd(G,B.rj),B.rj.vadd(i,B.rj),B.rj.vsub(l.position,B.rj),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),u.release(G),u.release(H),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult);for(let z=0,K=F.length;z!==K;z++)u.release(F[z]);return}else for(let B=0;B!==w.length;B++){let G=u.get(),H=u.get();o.vmult(x[w[(B+1)%w.length]],G),o.vmult(x[w[(B+2)%w.length]],H),i.vadd(G,G),i.vadd(H,H);let z=uM;H.vsub(G,z);let K=dM;z.unit(K);let N=u.get(),rt=u.get();n.vsub(G,rt);let yt=rt.dot(K);K.scale(yt,N),N.vadd(G,N);let _t=u.get();if(N.vsub(n,_t),yt>0&&yt*yt<z.lengthSquared()&&_t.lengthSquared()<m*m){if(d)return!0;let vt=this.createContactEquation(a,l,t,e,c,h);N.vsub(i,vt.rj),N.vsub(n,vt.ni),vt.ni.normalize(),vt.ni.scale(m,vt.ri),vt.rj.vadd(i,vt.rj),vt.rj.vsub(l.position,vt.rj),vt.ri.vadd(n,vt.ri),vt.ri.vsub(a.position,vt.ri),this.result.push(vt),this.createFrictionEquationsFromContact(vt,this.frictionResult);for(let kt=0,Z=F.length;kt!==Z;kt++)u.release(F[kt]);u.release(G),u.release(H),u.release(N),u.release(_t),u.release(rt);return}u.release(G),u.release(H),u.release(N),u.release(_t),u.release(rt)}for(let B=0,G=F.length;B!==G;B++)u.release(F[B])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,d){let u=_M,p=MM;p.set(0,0,1),s.vmult(p,p);let g=0,x=bM;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,x),p.dot(x)<=0){if(d)return!0;let y=this.createContactEquation(a,l,t,e,c,h),v=wM;p.scale(p.dot(x),v),u.vsub(v,v),v.vsub(n,y.ri),y.ni.copy(p),u.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,p=t.radius,g=e.elementSize,x=UM,m=BM;ue.pointToLocalFrame(i,o,n,m);let f=Math.floor((m.x-p)/g)-1,y=Math.ceil((m.x+p)/g)+1,v=Math.floor((m.y-p)/g)-1,_=Math.ceil((m.y+p)/g)+1;if(y<0||_<0||f>u.length||v>u[0].length)return;f<0&&(f=0),y<0&&(y=0),v<0&&(v=0),_<0&&(_=0),f>=u.length&&(f=u.length-1),y>=u.length&&(y=u.length-1),_>=u[0].length&&(_=u[0].length-1),v>=u[0].length&&(v=u[0].length-1);let w=[];e.getRectMinMax(f,v,y,_,w);let b=w[0],E=w[1];if(m.z-p>E||m.z+p<b)return;let T=this.result;for(let S=f;S<y;S++)for(let M=v;M<_;M++){let P=T.length,F=!1;if(e.getConvexTrianglePillar(S,M,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,x,s,o,a,l,t,e,d)),d&&F||(e.getConvexTrianglePillar(S,M,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,x,s,o,a,l,t,e,d)),d&&F))return!0;if(T.length-P>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,p=e.elementSize,g=t.boundingSphereRadius,x=FM,m=DM,f=NM;ue.pointToLocalFrame(i,o,n,f);let y=Math.floor((f.x-g)/p)-1,v=Math.ceil((f.x+g)/p)+1,_=Math.floor((f.y-g)/p)-1,w=Math.ceil((f.y+g)/p)+1;if(v<0||w<0||y>u.length||_>u[0].length)return;y<0&&(y=0),v<0&&(v=0),_<0&&(_=0),w<0&&(w=0),y>=u.length&&(y=u.length-1),v>=u.length&&(v=u.length-1),w>=u[0].length&&(w=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let b=[];e.getRectMinMax(y,_,v,w,b);let E=b[0],T=b[1];if(!(f.z-g>T||f.z+g<E))for(let S=y;S<v;S++)for(let M=_;M<w;M++){let P=!1;if(e.getConvexTrianglePillar(S,M,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,s,o,a,l,null,null,d,m,null)),d&&P||(e.getConvexTrianglePillar(S,M,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,s,o,a,l,null,null,d,m,null)),d&&P))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,d){let u=CM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,d){let u=TM;u.set(0,0,1),a.quaternion.vmult(u,u);let p=AM;if(i.vsub(a.position,p),u.dot(p)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let m=RM;u.scale(u.dot(i),m),i.vsub(m,m),x.rj.copy(m),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexParticle(t,e,n,i,s,o,a,l,c,h,d){let u=-1,p=PM,g=LM,x=null,m=IM;if(m.copy(i),m.vsub(n,m),s.conjugate(Hf),Hf.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let f=0,y=t.faces.length;f!==y;f++){let v=[t.worldVertices[t.faces[f][0]]],_=t.worldFaceNormals[f];i.vsub(v[0],Vf);let w=-_.dot(Vf);if(x===null||Math.abs(w)<Math.abs(x)){if(d)return!0;x=w,u=f,p.copy(_)}}if(u!==-1){let f=this.createContactEquation(l,a,e,t,c,h);p.scale(x,g),g.vadd(i,g),g.vsub(n,g),f.rj.copy(g),p.negate(f.ni),f.ri.set(0,0,0);let y=f.ri,v=f.rj;y.vadd(i,y),y.vsub(l.position,y),v.vadd(n,v),v.vsub(a.position,v),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=H_,p=V_,g=G_,x=W_,m=q_,f=X_,y=j_,v=k_,_=O_,w=K_;ue.pointToLocalFrame(i,o,n,m);let b=t.radius;y.lowerBound.set(m.x-b,m.y-b,m.z-b),y.upperBound.set(m.x+b,m.y+b,m.z+b),e.getTrianglesInAABB(y,w);let E=z_,T=t.radius*t.radius;for(let B=0;B<w.length;B++)for(let G=0;G<3;G++)if(e.getVertex(e.indices[w[B]*3+G],E),E.vsub(m,_),_.lengthSquared()<=T){if(v.copy(E),ue.pointToWorldFrame(i,o,v,E),E.vsub(n,_),d)return!0;let H=this.createContactEquation(a,l,t,e,c,h);H.ni.copy(_),H.ni.normalize(),H.ri.copy(H.ni),H.ri.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.copy(E),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}for(let B=0;B<w.length;B++)for(let G=0;G<3;G++){e.getVertex(e.indices[w[B]*3+G],u),e.getVertex(e.indices[w[B]*3+(G+1)%3],p),p.vsub(u,g),m.vsub(p,f);let H=f.dot(g);m.vsub(u,f);let z=f.dot(g);if(z>0&&H<0&&(m.vsub(u,f),x.copy(g),x.normalize(),z=f.dot(x),x.scale(z,f),f.vadd(u,f),f.distanceTo(m)<t.radius)){if(d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),ue.pointToWorldFrame(i,o,f,f),f.vsub(l.position,N.rj),ue.vectorToWorldFrame(o,N.ni,N.ni),ue.vectorToWorldFrame(o,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}let S=Y_,M=$_,P=Z_,F=U_;for(let B=0,G=w.length;B!==G;B++){e.getTriangleVertices(w[B],S,M,P),e.getNormal(w[B],F),m.vsub(S,f);let H=f.dot(F);if(F.scale(H,f),m.vsub(f,f),H=f.distanceTo(m),On.pointInTriangle(f,S,M,P)&&H<t.radius){if(d)return!0;let z=this.createContactEquation(a,l,t,e,c,h);f.vsub(m,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),ue.pointToWorldFrame(i,o,f,f),f.vsub(l.position,z.rj),ue.vectorToWorldFrame(o,z.ni,z.ni),ue.vectorToWorldFrame(o,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=new I,p=F_;p.set(0,0,1),s.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let x=new I;x.copy(u),ue.pointToWorldFrame(i,o,x,u);let m=D_;if(u.vsub(n,m),p.dot(m)<=0){if(d)return!0;let y=this.createContactEquation(a,l,t,e,c,h);y.ni.copy(p);let v=B_;p.scale(m.dot(p),v),u.vsub(v,v),y.ri.copy(v),y.ri.vsub(a.position,y.ri),y.rj.copy(u),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},Ts=new I,xr=new I,vr=new I,I_=new I,P_=new I,L_=new ln,N_=new ln,F_=new I,D_=new I,B_=new I,U_=new I,O_=new I;new I;var z_=new I,k_=new I,H_=new I,V_=new I,G_=new I,W_=new I,q_=new I,X_=new I,Y_=new I,$_=new I,Z_=new I,j_=new Rn,K_=[],zl=new I,kf=new I,J_=new I,Q_=new I,tM=new I;function eM(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=J_;r[(s+1)%i].vsub(o,a);let l=Q_;a.cross(t,l);let c=tM;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var kl=new I,nM=new I,iM=new I,sM=new I,rM=[new I,new I,new I,new I,new I,new I],oM=new I,aM=new I,lM=new I,cM=new I,hM=new I,uM=new I,dM=new I,fM=new I,pM=new I,mM=new I,gM=new I,yM=new I,xM=new I,vM=new I;new I;new I;var _M=new I,MM=new I,bM=new I,wM=new I,SM=new I,EM=new I,TM=new I,AM=new I,RM=new I,CM=new I,Hf=new ln,IM=new I;new I;var PM=new I,Vf=new I,LM=new I,NM=new I,FM=new I,DM=[0],BM=new I,UM=new I,nc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Gf(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Gf(e,h)}}};function Gf(r,t){r.push((t&4294901760)>>16,t&65535)}var Gh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,Kh=class{constructor(){this.data={keys:[]}}get(t,e){let n=Gh(t,e);return this.data[n]}set(t,e,n){let i=Gh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Gh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},ic=class extends Vl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new I,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new I,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new qh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Yh,this.constraints=[],this.narrowphase=new jh(this),this.collisionMatrix=new Hl,this.collisionMatrixPrevious=new Hl,this.bodyOverlapKeeper=new nc,this.shapeOverlapKeeper=new nc,this.contactmaterials=[],this.contactMaterialTable=new Kh,this.defaultMaterial=new Jl("default"),this.defaultContactMaterial=new Kl(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Mr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=On.ALL,n.from=t,n.to=e,n.callback=i,Wh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=On.ANY,n.from=t,n.to=e,n.result=i,Wh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=On.CLOSEST,n.from=t,n.to=e,n.result=i,Wh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ee&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=ke.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=ke.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(ke.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=VM,i=GM,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=ee.DYNAMIC,u=-1/0,p=this.constraints,g=HM;l.length();let x=l.x,m=l.y,f=l.z,y=0;for(c&&(u=ke.now()),y=0;y!==s;y++){let B=o[y];if(B.type===d){let G=B.force,H=B.mass;G.x+=H*x,G.y+=H*m,G.z+=H*f}}for(let B=0,G=this.subsystems.length;B!==G;B++)this.subsystems[B].update();c&&(u=ke.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=ke.now()-u);let v=p.length;for(y=0;y!==v;y++){let B=p[y];if(!B.collideConnected)for(let G=n.length-1;G>=0;G-=1)(B.bodyA===n[G]&&B.bodyB===i[G]||B.bodyB===n[G]&&B.bodyA===i[G])&&(n.splice(G,1),i.splice(G,1))}this.collisionMatrixTick(),c&&(u=ke.now());let _=kM,w=e.length;for(y=0;y!==w;y++)_.push(e[y]);e.length=0;let b=this.frictionEquations.length;for(y=0;y!==b;y++)g.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,g),c&&(h.narrowphase=ke.now()-u),c&&(u=ke.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let E=e.length;for(let B=0;B!==E;B++){let G=e[B],H=G.bi,z=G.bj,K=G.si,N=G.sj,rt;if(H.material&&z.material?rt=this.getContactMaterial(H.material,z.material)||this.defaultContactMaterial:rt=this.defaultContactMaterial,rt.friction,H.material&&z.material&&(H.material.friction>=0&&z.material.friction>=0&&H.material.friction*z.material.friction,H.material.restitution>=0&&z.material.restitution>=0&&(G.restitution=H.material.restitution*z.material.restitution)),a.addEquation(G),H.allowSleep&&H.type===ee.DYNAMIC&&H.sleepState===ee.SLEEPING&&z.sleepState===ee.AWAKE&&z.type!==ee.STATIC){let yt=z.velocity.lengthSquared()+z.angularVelocity.lengthSquared(),_t=z.sleepSpeedLimit**2;yt>=_t*2&&(H.wakeUpAfterNarrowphase=!0)}if(z.allowSleep&&z.type===ee.DYNAMIC&&z.sleepState===ee.SLEEPING&&H.sleepState===ee.AWAKE&&H.type!==ee.STATIC){let yt=H.velocity.lengthSquared()+H.angularVelocity.lengthSquared(),_t=H.sleepSpeedLimit**2;yt>=_t*2&&(z.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(H,z,!0),this.collisionMatrixPrevious.get(H,z)||(So.body=z,So.contact=G,H.dispatchEvent(So),So.body=H,z.dispatchEvent(So)),this.bodyOverlapKeeper.set(H.id,z.id),this.shapeOverlapKeeper.set(K.id,N.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=ke.now()-u,u=ke.now()),y=0;y!==s;y++){let B=o[y];B.wakeUpAfterNarrowphase&&(B.wakeUp(),B.wakeUpAfterNarrowphase=!1)}for(v=p.length,y=0;y!==v;y++){let B=p[y];B.update();for(let G=0,H=B.equations.length;G!==H;G++){let z=B.equations[G];a.addEquation(z)}}a.solve(t,this),c&&(h.solve=ke.now()-u),a.removeAllEquations();let T=Math.pow;for(y=0;y!==s;y++){let B=o[y];if(B.type&d){let G=T(1-B.linearDamping,t),H=B.velocity;H.scale(G,H);let z=B.angularVelocity;if(z){let K=T(1-B.angularDamping,t);z.scale(K,z)}}}this.dispatchEvent(zM),c&&(u=ke.now());let M=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(y=0;y!==s;y++)o[y].integrate(t,M,P);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=ke.now()-u),this.stepnumber+=1,this.dispatchEvent(OM);let F=!0;if(this.allowSleep)for(F=!1,y=0;y!==s;y++){let B=o[y];B.sleepTick(this.time),B.sleepState!==ee.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Li,Ni),t){for(let s=0,o=Li.length;s<o;s+=2)Eo.bodyA=this.getBodyById(Li[s]),Eo.bodyB=this.getBodyById(Li[s+1]),this.dispatchEvent(Eo);Eo.bodyA=Eo.bodyB=null}if(e){for(let s=0,o=Ni.length;s<o;s+=2)To.bodyA=this.getBodyById(Ni[s]),To.bodyB=this.getBodyById(Ni[s+1]),this.dispatchEvent(To);To.bodyA=To.bodyB=null}Li.length=Ni.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Li,Ni),n){for(let s=0,o=Li.length;s<o;s+=2){let a=this.getShapeById(Li[s]),l=this.getShapeById(Li[s+1]);Fi.shapeA=a,Fi.shapeB=l,a&&(Fi.bodyA=a.body),l&&(Fi.bodyB=l.body),this.dispatchEvent(Fi)}Fi.bodyA=Fi.bodyB=Fi.shapeA=Fi.shapeB=null}if(i){for(let s=0,o=Ni.length;s<o;s+=2){let a=this.getShapeById(Ni[s]),l=this.getShapeById(Ni[s+1]);Di.shapeA=a,Di.shapeB=l,a&&(Di.bodyA=a.body),l&&(Di.bodyB=l.body),this.dispatchEvent(Di)}Di.bodyA=Di.bodyB=Di.shapeA=Di.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Rn;var Wh=new On,ke=globalThis.performance||{};if(!ke.now){let r=Date.now();ke.timing&&ke.timing.navigationStart&&(r=ke.timing.navigationStart),ke.now=()=>Date.now()-r}new I;var OM={type:"postStep"},zM={type:"preStep"},So={type:ee.COLLIDE_EVENT_NAME,body:null,contact:null},kM=[],HM=[],VM=[],GM=[],Li=[],Ni=[],Eo={type:"beginContact",bodyA:null,bodyB:null},To={type:"endContact",bodyA:null,bodyB:null},Fi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Co=new Y;function zn(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Co.copy(t),Co[n]=0,Co.normalize();let c=.5*o/(o+a),h=1-Co.angleTo(r)/l;return Math.sign(Co[e])===1?h*c:a/(o+a)+c+c*(1-h)}var kn=class r extends tn{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,h=new Y(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,x=new Y,m=.5/o;for(let f=0,y=0;f<d.length;f+=3,y+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*s,d[f+1]=h.y*Math.sign(l.y)+c.y*s,d[f+2]=h.z*Math.sign(l.z)+c.z*s,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[y+0]=zn(x,c,"z","y",s,n),p[y+1]=1-zn(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),p[y+0]=1-zn(x,c,"z","y",s,n),p[y+1]=1-zn(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),p[y+0]=1-zn(x,c,"x","z",s,t),p[y+1]=zn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),p[y+0]=1-zn(x,c,"x","z",s,t),p[y+1]=1-zn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),p[y+0]=1-zn(x,c,"x","y",s,t),p[y+1]=1-zn(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),p[y+0]=zn(x,c,"x","y",s,t),p[y+1]=1-zn(x,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var Ae=new jn,sc=new Y,Kf=new mt,Jf=new mt,Qf=new mt,rc=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,i=t?t.count/3:e.count/3,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,d=3*l+1,u=3*l+2;t&&(h=t.getX(h),d=t.getX(d),u=t.getX(u)),n&&(c=n.getX(h)+n.getX(d)+n.getX(u)),Ae.a.fromBufferAttribute(e,h),Ae.b.fromBufferAttribute(e,d),Ae.c.fromBufferAttribute(e,u),c*=Ae.getArea(),s[l]=c}let o=new Float32Array(i),a=0;for(let l=0;l<i;l++)a+=s[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,i){let s=this._sampleFaceIndex();return this._sampleFace(s,t,e,n,i)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let e=this.distribution,n=0,i=e.length-1,s=-1;for(;n<=i;){let o=Math.ceil((n+i)/2);if(o===0||e[o-1]<=t&&e[o]>t){s=o;break}else t<e[o]?i=o-1:n=o+1}return s}_sampleFace(t,e,n,i,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=t*3,h=t*3+1,d=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),d=l.getX(d)),Ae.a.fromBufferAttribute(this.positionAttribute,c),Ae.b.fromBufferAttribute(this.positionAttribute,h),Ae.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(Ae.a,o).addScaledVector(Ae.b,a).addScaledVector(Ae.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Ae.a.fromBufferAttribute(this.normalAttribute,c),Ae.b.fromBufferAttribute(this.normalAttribute,h),Ae.c.fromBufferAttribute(this.normalAttribute,d),n.set(0,0,0).addScaledVector(Ae.a,o).addScaledVector(Ae.b,a).addScaledVector(Ae.c,1-(o+a)).normalize()):Ae.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(Ae.a.fromBufferAttribute(this.colorAttribute,c),Ae.b.fromBufferAttribute(this.colorAttribute,h),Ae.c.fromBufferAttribute(this.colorAttribute,d),sc.set(0,0,0).addScaledVector(Ae.a,o).addScaledVector(Ae.b,a).addScaledVector(Ae.c,1-(o+a)),i.r=sc.x,i.g=sc.y,i.b=sc.z),s!==void 0&&this.uvAttribute!==void 0&&(Kf.fromBufferAttribute(this.uvAttribute,c),Jf.fromBufferAttribute(this.uvAttribute,h),Qf.fromBufferAttribute(this.uvAttribute,d),s.set(0,0).addScaledVector(Kf,o).addScaledVector(Jf,a).addScaledVector(Qf,1-(o+a))),this}};var qM=qe,Io=class r extends Ti{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,i){let s=this,o=new ho(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(a){try{e(s.parse(a))}catch(l){i?i(l):console.error(l),s.manager.itemError(t)}},n,i)}parse(t){let e=this;function n(Z,V){if(Z.nodeType!==1)return;let R=_(Z),C=!1,nt=null;switch(Z.nodeName){case"svg":V=g(Z,V);break;case"style":s(Z);break;case"g":V=g(Z,V);break;case"path":V=g(Z,V),Z.hasAttribute("d")&&(nt=i(Z));break;case"rect":V=g(Z,V),nt=l(Z);break;case"polygon":V=g(Z,V),nt=c(Z);break;case"polyline":V=g(Z,V),nt=h(Z);break;case"circle":V=g(Z,V),nt=d(Z);break;case"ellipse":V=g(Z,V),nt=u(Z);break;case"line":V=g(Z,V),nt=p(Z);break;case"defs":C=!0;break;case"use":V=g(Z,V);let Mt=(Z.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),Ct=Z.viewportElement.getElementById(Mt);Ct?n(Ct,V):console.warn("SVGLoader: 'use node' references non-existent node id: "+Mt);break;default:}nt&&(V.fill!==void 0&&V.fill!=="none"&&nt.color.setStyle(V.fill,qM),b(nt,_t),F.push(nt),nt.userData={node:Z,style:V});let ft=Z.childNodes;for(let Q=0;Q<ft.length;Q++){let Mt=ft[Q];C&&Mt.nodeName!=="style"&&Mt.nodeName!=="defs"||n(Mt,V)}R&&(G.pop(),G.length>0?_t.copy(G[G.length-1]):_t.identity())}function i(Z){let V=new qn,R=new mt,C=new mt,nt=new mt,ft=!0,Q=!1,Mt=Z.getAttribute("d");if(Mt===""||Mt==="none")return null;let Ct=Mt.match(/[a-df-z][^a-df-z]*/ig);for(let U=0,X=Ct.length;U<X;U++){let j=Ct[U],J=j.charAt(0),et=j.slice(1).trim();ft===!0&&(Q=!0,ft=!1);let W;switch(J){case"M":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2)R.x=W[D+0],R.y=W[D+1],C.x=R.x,C.y=R.y,D===0?V.moveTo(R.x,R.y):V.lineTo(R.x,R.y),D===0&&nt.copy(R);break;case"H":W=m(et);for(let D=0,ut=W.length;D<ut;D++)R.x=W[D],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"V":W=m(et);for(let D=0,ut=W.length;D<ut;D++)R.y=W[D],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"L":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2)R.x=W[D+0],R.y=W[D+1],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"C":W=m(et);for(let D=0,ut=W.length;D<ut;D+=6)V.bezierCurveTo(W[D+0],W[D+1],W[D+2],W[D+3],W[D+4],W[D+5]),C.x=W[D+2],C.y=W[D+3],R.x=W[D+4],R.y=W[D+5],D===0&&Q===!0&&nt.copy(R);break;case"S":W=m(et);for(let D=0,ut=W.length;D<ut;D+=4)V.bezierCurveTo(x(R.x,C.x),x(R.y,C.y),W[D+0],W[D+1],W[D+2],W[D+3]),C.x=W[D+0],C.y=W[D+1],R.x=W[D+2],R.y=W[D+3],D===0&&Q===!0&&nt.copy(R);break;case"Q":W=m(et);for(let D=0,ut=W.length;D<ut;D+=4)V.quadraticCurveTo(W[D+0],W[D+1],W[D+2],W[D+3]),C.x=W[D+0],C.y=W[D+1],R.x=W[D+2],R.y=W[D+3],D===0&&Q===!0&&nt.copy(R);break;case"T":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2){let At=x(R.x,C.x),Vt=x(R.y,C.y);V.quadraticCurveTo(At,Vt,W[D+0],W[D+1]),C.x=At,C.y=Vt,R.x=W[D+0],R.y=W[D+1],D===0&&Q===!0&&nt.copy(R)}break;case"A":W=m(et,[3,4],7);for(let D=0,ut=W.length;D<ut;D+=7){if(W[D+5]==R.x&&W[D+6]==R.y)continue;let At=R.clone();R.x=W[D+5],R.y=W[D+6],C.x=R.x,C.y=R.y,o(V,W[D],W[D+1],W[D+2],W[D+3],W[D+4],At,R),D===0&&Q===!0&&nt.copy(R)}break;case"m":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2)R.x+=W[D+0],R.y+=W[D+1],C.x=R.x,C.y=R.y,D===0?V.moveTo(R.x,R.y):V.lineTo(R.x,R.y),D===0&&nt.copy(R);break;case"h":W=m(et);for(let D=0,ut=W.length;D<ut;D++)R.x+=W[D],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"v":W=m(et);for(let D=0,ut=W.length;D<ut;D++)R.y+=W[D],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"l":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2)R.x+=W[D+0],R.y+=W[D+1],C.x=R.x,C.y=R.y,V.lineTo(R.x,R.y),D===0&&Q===!0&&nt.copy(R);break;case"c":W=m(et);for(let D=0,ut=W.length;D<ut;D+=6)V.bezierCurveTo(R.x+W[D+0],R.y+W[D+1],R.x+W[D+2],R.y+W[D+3],R.x+W[D+4],R.y+W[D+5]),C.x=R.x+W[D+2],C.y=R.y+W[D+3],R.x+=W[D+4],R.y+=W[D+5],D===0&&Q===!0&&nt.copy(R);break;case"s":W=m(et);for(let D=0,ut=W.length;D<ut;D+=4)V.bezierCurveTo(x(R.x,C.x),x(R.y,C.y),R.x+W[D+0],R.y+W[D+1],R.x+W[D+2],R.y+W[D+3]),C.x=R.x+W[D+0],C.y=R.y+W[D+1],R.x+=W[D+2],R.y+=W[D+3],D===0&&Q===!0&&nt.copy(R);break;case"q":W=m(et);for(let D=0,ut=W.length;D<ut;D+=4)V.quadraticCurveTo(R.x+W[D+0],R.y+W[D+1],R.x+W[D+2],R.y+W[D+3]),C.x=R.x+W[D+0],C.y=R.y+W[D+1],R.x+=W[D+2],R.y+=W[D+3],D===0&&Q===!0&&nt.copy(R);break;case"t":W=m(et);for(let D=0,ut=W.length;D<ut;D+=2){let At=x(R.x,C.x),Vt=x(R.y,C.y);V.quadraticCurveTo(At,Vt,R.x+W[D+0],R.y+W[D+1]),C.x=At,C.y=Vt,R.x=R.x+W[D+0],R.y=R.y+W[D+1],D===0&&Q===!0&&nt.copy(R)}break;case"a":W=m(et,[3,4],7);for(let D=0,ut=W.length;D<ut;D+=7){if(W[D+5]==0&&W[D+6]==0)continue;let At=R.clone();R.x+=W[D+5],R.y+=W[D+6],C.x=R.x,C.y=R.y,o(V,W[D],W[D+1],W[D+2],W[D+3],W[D+4],At,R),D===0&&Q===!0&&nt.copy(R)}break;case"Z":case"z":V.currentPath.autoClose=!0,V.currentPath.curves.length>0&&(R.copy(nt),V.currentPath.currentPoint.copy(R),ft=!0);break;default:console.warn(j)}Q=!1}return V}function s(Z){if(!(!Z.sheet||!Z.sheet.cssRules||!Z.sheet.cssRules.length))for(let V=0;V<Z.sheet.cssRules.length;V++){let R=Z.sheet.cssRules[V];if(R.type!==1)continue;let C=R.selectorText.split(/,/gm).filter(Boolean).map(nt=>nt.trim());for(let nt=0;nt<C.length;nt++){let ft=Object.fromEntries(Object.entries(R.style).filter(([,Q])=>Q!==""));B[C[nt]]=Object.assign(B[C[nt]]||{},ft)}}}function o(Z,V,R,C,nt,ft,Q,Mt){if(V==0||R==0){Z.lineTo(Mt.x,Mt.y);return}C=C*Math.PI/180,V=Math.abs(V),R=Math.abs(R);let Ct=(Q.x-Mt.x)/2,U=(Q.y-Mt.y)/2,X=Math.cos(C)*Ct+Math.sin(C)*U,j=-Math.sin(C)*Ct+Math.cos(C)*U,J=V*V,et=R*R,W=X*X,D=j*j,ut=W/J+D/et;if(ut>1){let Et=Math.sqrt(ut);V=Et*V,R=Et*R,J=V*V,et=R*R}let At=J*D+et*W,Vt=(J*et-At)/At,O=Math.sqrt(Math.max(0,Vt));nt===ft&&(O=-O);let A=O*V*j/R,it=-O*R*X/V,lt=Math.cos(C)*A-Math.sin(C)*it+(Q.x+Mt.x)/2,xt=Math.sin(C)*A+Math.cos(C)*it+(Q.y+Mt.y)/2,ht=a(1,0,(X-A)/V,(j-it)/R),Nt=a((X-A)/V,(j-it)/R,(-X-A)/V,(-j-it)/R)%(Math.PI*2);Z.currentPath.absellipse(lt,xt,V,R,ht,ht+Nt,ft===0,C)}function a(Z,V,R,C){let nt=Z*R+V*C,ft=Math.sqrt(Z*Z+V*V)*Math.sqrt(R*R+C*C),Q=Math.acos(Math.max(-1,Math.min(1,nt/ft)));return Z*C-V*R<0&&(Q=-Q),Q}function l(Z){let V=v(Z.getAttribute("x")||0),R=v(Z.getAttribute("y")||0),C=v(Z.getAttribute("rx")||Z.getAttribute("ry")||0),nt=v(Z.getAttribute("ry")||Z.getAttribute("rx")||0),ft=v(Z.getAttribute("width")),Q=v(Z.getAttribute("height")),Mt=1-.551915024494,Ct=new qn;return Ct.moveTo(V+C,R),Ct.lineTo(V+ft-C,R),(C!==0||nt!==0)&&Ct.bezierCurveTo(V+ft-C*Mt,R,V+ft,R+nt*Mt,V+ft,R+nt),Ct.lineTo(V+ft,R+Q-nt),(C!==0||nt!==0)&&Ct.bezierCurveTo(V+ft,R+Q-nt*Mt,V+ft-C*Mt,R+Q,V+ft-C,R+Q),Ct.lineTo(V+C,R+Q),(C!==0||nt!==0)&&Ct.bezierCurveTo(V+C*Mt,R+Q,V,R+Q-nt*Mt,V,R+Q-nt),Ct.lineTo(V,R+nt),(C!==0||nt!==0)&&Ct.bezierCurveTo(V,R+nt*Mt,V+C*Mt,R,V+C,R),Ct}function c(Z){function V(ft,Q,Mt){let Ct=v(Q),U=v(Mt);nt===0?C.moveTo(Ct,U):C.lineTo(Ct,U),nt++}let R=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new qn,nt=0;return Z.getAttribute("points").replace(R,V),C.currentPath.autoClose=!0,C}function h(Z){function V(ft,Q,Mt){let Ct=v(Q),U=v(Mt);nt===0?C.moveTo(Ct,U):C.lineTo(Ct,U),nt++}let R=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new qn,nt=0;return Z.getAttribute("points").replace(R,V),C.currentPath.autoClose=!1,C}function d(Z){let V=v(Z.getAttribute("cx")||0),R=v(Z.getAttribute("cy")||0),C=v(Z.getAttribute("r")||0),nt=new ti;nt.absarc(V,R,C,0,Math.PI*2);let ft=new qn;return ft.subPaths.push(nt),ft}function u(Z){let V=v(Z.getAttribute("cx")||0),R=v(Z.getAttribute("cy")||0),C=v(Z.getAttribute("rx")||0),nt=v(Z.getAttribute("ry")||0),ft=new ti;ft.absellipse(V,R,C,nt,0,Math.PI*2);let Q=new qn;return Q.subPaths.push(ft),Q}function p(Z){let V=v(Z.getAttribute("x1")||0),R=v(Z.getAttribute("y1")||0),C=v(Z.getAttribute("x2")||0),nt=v(Z.getAttribute("y2")||0),ft=new qn;return ft.moveTo(V,R),ft.lineTo(C,nt),ft.currentPath.autoClose=!1,ft}function g(Z,V){V=Object.assign({},V);let R={};if(Z.hasAttribute("class")){let Q=Z.getAttribute("class").split(/\s/).filter(Boolean).map(Mt=>Mt.trim());for(let Mt=0;Mt<Q.length;Mt++)R=Object.assign(R,B["."+Q[Mt]])}Z.hasAttribute("id")&&(R=Object.assign(R,B["#"+Z.getAttribute("id")]));function C(Q,Mt,Ct){Ct===void 0&&(Ct=function(X){return X.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),X}),Z.hasAttribute(Q)&&(V[Mt]=Ct(Z.getAttribute(Q))),R[Q]&&(V[Mt]=Ct(R[Q])),Z.style&&Z.style[Q]!==""&&(V[Mt]=Ct(Z.style[Q]))}function nt(Q){return Math.max(0,Math.min(1,v(Q)))}function ft(Q){return Math.max(0,v(Q))}return C("fill","fill"),C("fill-opacity","fillOpacity",nt),C("fill-rule","fillRule"),C("opacity","opacity",nt),C("stroke","stroke"),C("stroke-opacity","strokeOpacity",nt),C("stroke-width","strokeWidth",ft),C("stroke-linejoin","strokeLineJoin"),C("stroke-linecap","strokeLineCap"),C("stroke-miterlimit","strokeMiterLimit",ft),C("visibility","visibility"),V}function x(Z,V){return Z-(V-Z)}function m(Z,V,R){if(typeof Z!="string")throw new TypeError("Invalid input: "+typeof Z);let C={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},nt=0,ft=1,Q=2,Mt=3,Ct=nt,U=!0,X="",j="",J=[];function et(At,Vt,O){let A=new SyntaxError('Unexpected character "'+At+'" at index '+Vt+".");throw A.partial=O,A}function W(){X!==""&&(j===""?J.push(Number(X)):J.push(Number(X)*Math.pow(10,Number(j)))),X="",j=""}let D,ut=Z.length;for(let At=0;At<ut;At++){if(D=Z[At],Array.isArray(V)&&V.includes(J.length%R)&&C.FLAGS.test(D)){Ct=ft,X=D,W();continue}if(Ct===nt){if(C.WHITESPACE.test(D))continue;if(C.DIGIT.test(D)||C.SIGN.test(D)){Ct=ft,X=D;continue}if(C.POINT.test(D)){Ct=Q,X=D;continue}C.COMMA.test(D)&&(U&&et(D,At,J),U=!0)}if(Ct===ft){if(C.DIGIT.test(D)){X+=D;continue}if(C.POINT.test(D)){X+=D,Ct=Q;continue}if(C.EXP.test(D)){Ct=Mt;continue}C.SIGN.test(D)&&X.length===1&&C.SIGN.test(X[0])&&et(D,At,J)}if(Ct===Q){if(C.DIGIT.test(D)){X+=D;continue}if(C.EXP.test(D)){Ct=Mt;continue}C.POINT.test(D)&&X[X.length-1]==="."&&et(D,At,J)}if(Ct===Mt){if(C.DIGIT.test(D)){j+=D;continue}if(C.SIGN.test(D)){if(j===""){j+=D;continue}j.length===1&&C.SIGN.test(j)&&et(D,At,J)}}C.WHITESPACE.test(D)?(W(),Ct=nt,U=!1):C.COMMA.test(D)?(W(),Ct=nt,U=!0):C.SIGN.test(D)?(W(),Ct=ft,X=D):C.POINT.test(D)?(W(),Ct=Q,X=D):et(D,At,J)}return W(),J}let f=["mm","cm","in","pt","pc","px"],y={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(Z){let V="px";if(typeof Z=="string"||Z instanceof String)for(let C=0,nt=f.length;C<nt;C++){let ft=f[C];if(Z.endsWith(ft)){V=ft,Z=Z.substring(0,Z.length-ft.length);break}}let R;return V==="px"&&e.defaultUnit!=="px"?R=y.in[e.defaultUnit]/e.defaultDPI:(R=y[V][e.defaultUnit],R<0&&(R=y[V].in*e.defaultDPI)),R*parseFloat(Z)}function _(Z){if(!(Z.hasAttribute("transform")||Z.nodeName==="use"&&(Z.hasAttribute("x")||Z.hasAttribute("y"))))return null;let V=w(Z);return G.length>0&&V.premultiply(G[G.length-1]),_t.copy(V),G.push(V),V}function w(Z){let V=new Kt,R=H;if(Z.nodeName==="use"&&(Z.hasAttribute("x")||Z.hasAttribute("y"))){let C=v(Z.getAttribute("x")),nt=v(Z.getAttribute("y"));V.translate(C,nt)}if(Z.hasAttribute("transform")){let C=Z.getAttribute("transform").split(")");for(let nt=C.length-1;nt>=0;nt--){let ft=C[nt].trim();if(ft==="")continue;let Q=ft.indexOf("("),Mt=ft.length;if(Q>0&&Q<Mt){let Ct=ft.slice(0,Q),U=m(ft.slice(Q+1));switch(R.identity(),Ct){case"translate":if(U.length>=1){let X=U[0],j=0;U.length>=2&&(j=U[1]),R.translate(X,j)}break;case"rotate":if(U.length>=1){let X=0,j=0,J=0;X=U[0]*Math.PI/180,U.length>=3&&(j=U[1],J=U[2]),z.makeTranslation(-j,-J),K.makeRotation(X),N.multiplyMatrices(K,z),z.makeTranslation(j,J),R.multiplyMatrices(z,N)}break;case"scale":if(U.length>=1){let X=U[0],j=X;U.length>=2&&(j=U[1]),R.scale(X,j)}break;case"skewX":U.length===1&&R.set(1,Math.tan(U[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":U.length===1&&R.set(1,0,0,Math.tan(U[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":U.length===6&&R.set(U[0],U[2],U[4],U[1],U[3],U[5],0,0,1);break}}V.premultiply(R)}}return V}function b(Z,V){function R(Q){yt.set(Q.x,Q.y,1).applyMatrix3(V),Q.set(yt.x,yt.y)}function C(Q){let Mt=Q.xRadius,Ct=Q.yRadius,U=Math.cos(Q.aRotation),X=Math.sin(Q.aRotation),j=new Y(Mt*U,Mt*X,0),J=new Y(-Ct*X,Ct*U,0),et=j.applyMatrix3(V),W=J.applyMatrix3(V),D=H.set(et.x,W.x,0,et.y,W.y,0,0,0,1),ut=z.copy(D).invert(),O=K.copy(ut).transpose().multiply(ut).elements,A=P(O[0],O[1],O[4]),it=Math.sqrt(A.rt1),lt=Math.sqrt(A.rt2);if(Q.xRadius=1/it,Q.yRadius=1/lt,Q.aRotation=Math.atan2(A.sn,A.cs),!((Q.aEndAngle-Q.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let ht=z.set(it,0,0,0,lt,0,0,0,1),Nt=K.set(A.cs,A.sn,0,-A.sn,A.cs,0,0,0,1),Et=ht.multiply(Nt).multiply(D),Dt=Bt=>{let{x:wt,y:Pt}=new Y(Math.cos(Bt),Math.sin(Bt),0).applyMatrix3(Et);return Math.atan2(Pt,wt)};Q.aStartAngle=Dt(Q.aStartAngle),Q.aEndAngle=Dt(Q.aEndAngle),E(V)&&(Q.aClockwise=!Q.aClockwise)}}function nt(Q){let Mt=S(V),Ct=M(V);Q.xRadius*=Mt,Q.yRadius*=Ct;let U=Mt>Number.EPSILON?Math.atan2(V.elements[1],V.elements[0]):Math.atan2(-V.elements[3],V.elements[4]);Q.aRotation+=U,E(V)&&(Q.aStartAngle*=-1,Q.aEndAngle*=-1,Q.aClockwise=!Q.aClockwise)}let ft=Z.subPaths;for(let Q=0,Mt=ft.length;Q<Mt;Q++){let U=ft[Q].curves;for(let X=0;X<U.length;X++){let j=U[X];j.isLineCurve?(R(j.v1),R(j.v2)):j.isCubicBezierCurve?(R(j.v0),R(j.v1),R(j.v2),R(j.v3)):j.isQuadraticBezierCurve?(R(j.v0),R(j.v1),R(j.v2)):j.isEllipseCurve&&(rt.set(j.aX,j.aY),R(rt),j.aX=rt.x,j.aY=rt.y,T(V)?C(j):nt(j))}}}function E(Z){let V=Z.elements;return V[0]*V[4]-V[1]*V[3]<0}function T(Z){let V=Z.elements,R=V[0]*V[3]+V[1]*V[4];if(R===0)return!1;let C=S(Z),nt=M(Z);return Math.abs(R/(C*nt))>Number.EPSILON}function S(Z){let V=Z.elements;return Math.sqrt(V[0]*V[0]+V[1]*V[1])}function M(Z){let V=Z.elements;return Math.sqrt(V[3]*V[3]+V[4]*V[4])}function P(Z,V,R){let C,nt,ft,Q,Mt,Ct=Z+R,U=Z-R,X=Math.sqrt(U*U+4*V*V);return Ct>0?(C=.5*(Ct+X),Mt=1/C,nt=Z*Mt*R-V*Mt*V):Ct<0?nt=.5*(Ct-X):(C=.5*X,nt=-.5*X),U>0?ft=U+X:ft=U-X,Math.abs(ft)>2*Math.abs(V)?(Mt=-2*V/ft,Q=1/Math.sqrt(1+Mt*Mt),ft=Mt*Q):Math.abs(V)===0?(ft=1,Q=0):(Mt=-.5*ft/V,ft=1/Math.sqrt(1+Mt*Mt),Q=Mt*ft),U>0&&(Mt=ft,ft=-Q,Q=Mt),{rt1:C,rt2:nt,cs:ft,sn:Q}}let F=[],B={},G=[],H=new Kt,z=new Kt,K=new Kt,N=new Kt,rt=new mt,yt=new Y,_t=new Kt,vt=new DOMParser().parseFromString(t,"image/svg+xml");return n(vt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:F,xml:vt.documentElement}}static createShapes(t){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},i={loc:n.ORIGIN,t:0};function s(x,m,f,y){let v=x.x,_=m.x,w=f.x,b=y.x,E=x.y,T=m.y,S=f.y,M=y.y,P=(b-w)*(E-S)-(M-S)*(v-w),F=(_-v)*(E-S)-(T-E)*(v-w),B=(M-S)*(_-v)-(b-w)*(T-E),G=P/B,H=F/B;if(B===0&&P!==0||G<=0||G>=1||H<0||H>1)return null;if(P===0&&B===0){for(let z=0;z<2;z++)if(o(z===0?f:y,x,m),i.loc==n.ORIGIN){let K=z===0?f:y;return{x:K.x,y:K.y,t:i.t}}else if(i.loc==n.BETWEEN){let K=+(v+i.t*(_-v)).toPrecision(10),N=+(E+i.t*(T-E)).toPrecision(10);return{x:K,y:N,t:i.t}}return null}else{for(let N=0;N<2;N++)if(o(N===0?f:y,x,m),i.loc==n.ORIGIN){let rt=N===0?f:y;return{x:rt.x,y:rt.y,t:i.t}}let z=+(v+G*(_-v)).toPrecision(10),K=+(E+G*(T-E)).toPrecision(10);return{x:z,y:K,t:G}}}function o(x,m,f){let y=f.x-m.x,v=f.y-m.y,_=x.x-m.x,w=x.y-m.y,b=y*w-_*v;if(x.x===m.x&&x.y===m.y){i.loc=n.ORIGIN,i.t=0;return}if(x.x===f.x&&x.y===f.y){i.loc=n.DESTINATION,i.t=1;return}if(b<-Number.EPSILON){i.loc=n.LEFT;return}if(b>Number.EPSILON){i.loc=n.RIGHT;return}if(y*_<0||v*w<0){i.loc=n.BEHIND;return}if(Math.sqrt(y*y+v*v)<Math.sqrt(_*_+w*w)){i.loc=n.BEYOND;return}let E;y!==0?E=_/y:E=w/v,i.loc=n.BETWEEN,i.t=E}function a(x,m){let f=[],y=[];for(let v=1;v<x.length;v++){let _=x[v-1],w=x[v];for(let b=1;b<m.length;b++){let E=m[b-1],T=m[b],S=s(_,w,E,T);S!==null&&f.find(M=>M.t<=S.t+Number.EPSILON&&M.t>=S.t-Number.EPSILON)===void 0&&(f.push(S),y.push(new mt(S.x,S.y)))}}return y}function l(x,m,f){let y=new mt;m.getCenter(y);let v=[];return f.forEach(_=>{_.boundingBox.containsPoint(y)&&a(x,_.points).forEach(b=>{v.push({identifier:_.identifier,isCW:_.isCW,point:b})})}),v.sort((_,w)=>_.point.x-w.point.x),v}function c(x,m,f,y,v){(v==null||v==="")&&(v="nonzero");let _=new mt;x.boundingBox.getCenter(_);let w=[new mt(f,_.y),new mt(y,_.y)],b=l(w,x.boundingBox,m);b.sort((F,B)=>F.point.x-B.point.x);let E=[],T=[];b.forEach(F=>{F.identifier===x.identifier?E.push(F):T.push(F)});let S=E[0].point.x,M=[],P=0;for(;P<T.length&&T[P].point.x<S;)M.length>0&&M[M.length-1]===T[P].identifier?M.pop():M.push(T[P].identifier),P++;if(M.push(x.identifier),v==="evenodd"){let F=M.length%2===0,B=M[M.length-2];return{identifier:x.identifier,isHole:F,for:B}}else if(v==="nonzero"){let F=!0,B=null,G=null;for(let H=0;H<M.length;H++){let z=M[H];F?(G=m[z].isCW,F=!1,B=z):G!==m[z].isCW&&(G=m[z].isCW,F=!0)}return{identifier:x.identifier,isHole:F,for:B}}else console.warn('fill-rule: "'+v+'" is currently not implemented.')}let h=999999999,d=-999999999,u=t.subPaths.map(x=>{let m=x.getPoints(),f=-999999999,y=999999999,v=-999999999,_=999999999;for(let w=0;w<m.length;w++){let b=m[w];b.y>f&&(f=b.y),b.y<y&&(y=b.y),b.x>v&&(v=b.x),b.x<_&&(_=b.x)}return d<=v&&(d=v+1),h>=_&&(h=_-1),{curves:x.curves,points:m,isCW:bn.isClockWise(m),identifier:-1,boundingBox:new mo(new mt(_,y),new mt(v,f))}});u=u.filter(x=>x.points.length>1);for(let x=0;x<u.length;x++)u[x].identifier=x;let p=u.map(x=>c(x,u,h,d,t.userData?t.userData.style.fillRule:void 0)),g=[];return u.forEach(x=>{if(!p[x.identifier].isHole){let f=new Xe;f.curves=x.curves,p.filter(v=>v.isHole&&v.for===x.identifier).forEach(v=>{let _=u[v.identifier],w=new ti;w.curves=_.curves,f.holes.push(w)}),g.push(f)}}),g}static getStrokeStyle(t,e,n,i,s){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",i=i!==void 0?i:"butt",s=s!==void 0?s:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:i,strokeMiterLimit:s}}static pointsToStroke(t,e,n,i){let s=[],o=[],a=[];if(r.pointsToStrokeWithBuffers(t,e,n,i,s,o,a)===0)return null;let l=new fe;return l.setAttribute("position",new Jt(s,3)),l.setAttribute("normal",new Jt(o,3)),l.setAttribute("uv",new Jt(a,2)),l}static pointsToStrokeWithBuffers(t,e,n,i,s,o,a,l){let c=new mt,h=new mt,d=new mt,u=new mt,p=new mt,g=new mt,x=new mt,m=new mt,f=new mt,y=new mt,v=new mt,_=new mt,w=new mt,b=new mt,E=new mt,T=new mt,S=new mt;n=n!==void 0?n:12,i=i!==void 0?i:.001,l=l!==void 0?l:0,t=U(t);let M=t.length;if(M<2)return 0;let P=t[0].equals(t[M-1]),F,B=t[0],G,H=e.strokeWidth/2,z=1/(M-1),K=0,N,rt,yt,_t,vt=!1,kt=0,Z=l*3,V=l*2;R(t[0],t[1],c).multiplyScalar(H),m.copy(t[0]).sub(c),f.copy(t[0]).add(c),y.copy(m),v.copy(f);for(let X=1;X<M;X++){F=t[X],X===M-1?P?G=t[1]:G=void 0:G=t[X+1];let j=c;if(R(B,F,j),d.copy(j).multiplyScalar(H),_.copy(F).sub(d),w.copy(F).add(d),N=K+z,rt=!1,G!==void 0){R(F,G,h),d.copy(h).multiplyScalar(H),b.copy(F).sub(d),E.copy(F).add(d),yt=!0,d.subVectors(G,B),j.dot(d)<0&&(yt=!1),X===1&&(vt=yt),d.subVectors(G,F),d.normalize();let J=Math.abs(j.dot(d));if(J>Number.EPSILON){let et=H/J;d.multiplyScalar(-et),u.subVectors(F,B),p.copy(u).setLength(et).add(d),T.copy(p).negate();let W=p.length(),D=u.length();u.divideScalar(D),g.subVectors(G,F);let ut=g.length();switch(g.divideScalar(ut),u.dot(T)<D&&g.dot(T)<ut&&(rt=!0),S.copy(p).add(F),T.add(F),_t=!1,rt?yt?(E.copy(T),w.copy(T)):(b.copy(T),_.copy(T)):ft(),e.strokeLineJoin){case"bevel":Q(yt,rt,N);break;case"round":Mt(yt,rt),yt?nt(F,_,b,N,0):nt(F,E,w,N,1);break;default:let At=H*e.strokeMiterLimit/W;if(At<1)if(e.strokeLineJoin!=="miter-clip"){Q(yt,rt,N);break}else Mt(yt,rt),yt?(g.subVectors(S,_).multiplyScalar(At).add(_),x.subVectors(S,b).multiplyScalar(At).add(b),C(_,N,0),C(g,N,0),C(F,N,.5),C(F,N,.5),C(g,N,0),C(x,N,0),C(F,N,.5),C(x,N,0),C(b,N,0)):(g.subVectors(S,w).multiplyScalar(At).add(w),x.subVectors(S,E).multiplyScalar(At).add(E),C(w,N,1),C(g,N,1),C(F,N,.5),C(F,N,.5),C(g,N,1),C(x,N,1),C(F,N,.5),C(x,N,1),C(E,N,1));else rt?(yt?(C(f,K,1),C(m,K,0),C(S,N,0),C(f,K,1),C(S,N,0),C(T,N,1)):(C(f,K,1),C(m,K,0),C(S,N,1),C(m,K,0),C(T,N,0),C(S,N,1)),yt?b.copy(S):E.copy(S)):yt?(C(_,N,0),C(S,N,0),C(F,N,.5),C(F,N,.5),C(S,N,0),C(b,N,0)):(C(w,N,1),C(S,N,1),C(F,N,.5),C(F,N,.5),C(S,N,1),C(E,N,1)),_t=!0;break}}else ft()}else ft();!P&&X===M-1&&Ct(t[0],y,v,yt,!0,K),K=N,B=F,m.copy(b),f.copy(E)}if(!P)Ct(F,_,w,yt,!1,N);else if(rt&&s){let X=S,j=T;vt!==yt&&(X=T,j=S),yt?(_t||vt)&&(j.toArray(s,0),j.toArray(s,9),_t&&X.toArray(s,3)):(_t||!vt)&&(j.toArray(s,3),j.toArray(s,9),_t&&X.toArray(s,0))}return kt;function R(X,j,J){return J.subVectors(j,X),J.set(-J.y,J.x).normalize()}function C(X,j,J){s&&(s[Z]=X.x,s[Z+1]=X.y,s[Z+2]=0,o&&(o[Z]=0,o[Z+1]=0,o[Z+2]=1),Z+=3,a&&(a[V]=j,a[V+1]=J,V+=2)),kt+=3}function nt(X,j,J,et,W){c.copy(j).sub(X).normalize(),h.copy(J).sub(X).normalize();let D=Math.PI,ut=c.dot(h);Math.abs(ut)<1&&(D=Math.abs(Math.acos(ut))),D/=n,d.copy(j);for(let At=0,Vt=n-1;At<Vt;At++)u.copy(d).rotateAround(X,D),C(d,et,W),C(u,et,W),C(X,et,.5),d.copy(u);C(u,et,W),C(J,et,W),C(X,et,.5)}function ft(){C(f,K,1),C(m,K,0),C(_,N,0),C(f,K,1),C(_,N,0),C(w,N,1)}function Q(X,j,J){j?X?(C(f,K,1),C(m,K,0),C(_,N,0),C(f,K,1),C(_,N,0),C(T,N,1),C(_,J,0),C(b,J,0),C(T,J,.5)):(C(f,K,1),C(m,K,0),C(w,N,1),C(m,K,0),C(T,N,0),C(w,N,1),C(w,J,1),C(T,J,0),C(E,J,1)):X?(C(_,J,0),C(b,J,0),C(F,J,.5)):(C(w,J,1),C(E,J,0),C(F,J,.5))}function Mt(X,j){j&&(X?(C(f,K,1),C(m,K,0),C(_,N,0),C(f,K,1),C(_,N,0),C(T,N,1),C(_,K,0),C(F,N,.5),C(T,N,1),C(F,N,.5),C(b,K,0),C(T,N,1)):(C(f,K,1),C(m,K,0),C(w,N,1),C(m,K,0),C(T,N,0),C(w,N,1),C(w,K,1),C(T,N,0),C(F,N,.5),C(F,N,.5),C(T,N,0),C(E,K,1)))}function Ct(X,j,J,et,W,D){switch(e.strokeLineCap){case"round":W?nt(X,J,j,D,.5):nt(X,j,J,D,.5);break;case"square":if(W)c.subVectors(j,X),h.set(c.y,-c.x),d.addVectors(c,h).add(X),u.subVectors(h,c).add(X),et?(d.toArray(s,3),u.toArray(s,0),u.toArray(s,9)):(d.toArray(s,3),a[7]===1?u.toArray(s,9):d.toArray(s,9),u.toArray(s,0));else{c.subVectors(J,X),h.set(c.y,-c.x),d.addVectors(c,h).add(X),u.subVectors(h,c).add(X);let ut=s.length;et?(d.toArray(s,ut-3),u.toArray(s,ut-6),u.toArray(s,ut-12)):(u.toArray(s,ut-6),d.toArray(s,ut-3),u.toArray(s,ut-12))}break;default:break}}function U(X){let j=!1;for(let et=1,W=X.length-1;et<W;et++)if(X[et].distanceTo(X[et+1])<i){j=!0;break}if(!j)return X;let J=[];J.push(X[0]);for(let et=1,W=X.length-1;et<W;et++)X[et].distanceTo(X[et+1])>=i&&J.push(X[et]);return J.push(X[X.length-1]),J}}};var Ie=r=>new ni({roughness:.45,envMapIntensity:1,...r}),Le=(r,t,e)=>new Y(r,t,e),ye=(r,t,e,n=!0)=>{let i=new he(r,t);return e&&i.position.set(...e),i.castShadow=n,i.receiveShadow=!0,i},XM=r=>()=>(r=r*16807%2147483647)/2147483647,nu=r=>r*r*(3-2*r),br=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),ep=(r,t=64,e=40)=>{let n=c=>{let h=0;for(;h<r.length-2&&c>r[h+1][0];)h++;let d=r[h],u=r[h+1],p=nu(br((c-d[0])/(u[0]-d[0])));return d.map((g,x)=>g+(u[x]-g)*p)},i=[],s=[],o=r[0][0],a=r.at(-1)[0];for(let c=0;c<=t;c++){let h=o+(a-o)*c/t,[,d,u,p,g]=n(h),x=(u+p)/2,m=(p-u)/2;for(let f=0;f<=e;f++){let y=f/e*Math.PI*2,v=Math.cos(y),_=Math.sin(y);i.push(h,x+m*Math.sign(_)*Math.pow(Math.abs(_),2/g),d*Math.sign(v)*Math.pow(Math.abs(v),2/g))}}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let d=c*(e+1)+h,u=d+e+1;s.push(d,d+1,u,u,d+1,u+1)}let l=new fe;return l.setAttribute("position",new Jt(i,3)),l.setIndex(s),l.computeVertexNormals(),l},np=ep([[-2.05,.05,.52,.66,3],[-1.98,.66,.34,.86,4],[-1.75,.8,.26,.98,4.4],[-1.1,.86,.24,1.03,4.6],[0,.87,.24,1,4.8],[.95,.86,.24,.96,4.6],[1.55,.82,.26,.86,4.2],[1.92,.68,.32,.74,3.6],[2.02,.05,.48,.6,3]]),ip=ep([[-1.62,.55,.8,.92,3.4],[-1.25,.66,.8,1.36,3.6],[-.75,.68,.8,1.52,3.8],[0,.69,.8,1.54,3.8],[.45,.67,.8,1.42,3.6],[1.12,.6,.8,.92,3.2]]),eu=r=>{let t=new ae,e=Ie({color:"#0b0e12",roughness:.12,clearcoat:1,envMapIntensity:1.4}),n=Ie({color:"#141414",roughness:.8}),i=Ie({color:"#d5d9de",metalness:1,roughness:.22}),s=Ie({color:r,roughness:.26,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});t.add(ye(np,s),ye(ip,e));let o=ye(new kn(1.05,.035,1.02,3,.016),s,[-.33,1.545,0]);t.add(o),t.userData.wheels=[];for(let c of[-1.22,1.2])for(let h of[-.76,.76]){let d=new ae,u=ye(new Sn(.37,.37,.24,36),n);u.rotation.x=Math.PI/2,d.add(u);let p=ye(new Sn(.25,.25,.25,28),i);p.rotation.x=Math.PI/2,d.add(p);for(let g=0;g<5;g++){let x=ye(new tn(.46,.05,.26),e,null,!1);x.rotation.z=g*Math.PI/5,x.scale.x=.98,d.add(x)}d.position.set(c,.34,h),t.add(d),t.userData.wheels.push(d)}let a=new Te({color:"#fffbe8",toneMapped:!1}),l=new Te({color:"#ff2b20",toneMapped:!1});for(let c of[-.5,.5])t.add(ye(new kn(.1,.09,.34,3,.04),a,[1.86,.63,c],!1),ye(new kn(.1,.09,.36,3,.04),l,[-1.95,.72,c],!1));return t},tp=(r,t)=>{let e=new fe,n=new Float32Array((r+1)*(t+1)*3),i=[];for(let s=0;s<r;s++)for(let o=0;o<t;o++){let a=s*(t+1)+o,l=a+t+1;i.push(a,l,a+1,l,l+1,a+1)}return e.setAttribute("position",new Pe(n,3)),e.setIndex(i),e},sp={swigs({hero:r,lite:t}){let e=t?90:170,n=t?9:14,i=tp(e,n),s=Ie(t?{color:"#d9f3ff",transparent:!0,opacity:.6,roughness:.03,clearcoat:1,envMapIntensity:1.8}:{color:"#fff",transmission:1,thickness:.7,ior:1.33,roughness:.015,attenuationColor:new qt("#a6dcf1"),attenuationDistance:1.5,clearcoat:1,envMapIntensity:1.7}),o=ye(i,s,null,!1);o.frustumCulled=!1,r.add(o);let a=Le(),l=Le(),c=Le(),h=Le(),d=Le(0,1,0),u=Le(),p=(m,f,y)=>{let v=(m*3.53-.132)*Math.PI+Math.sin(f*.5)*.06,_=1.02+Math.sin(m*Math.PI)*.34+Math.sin(m*9+f*2)*.07;return y.set(Math.cos(v)*_,-1.75+m*3.35+Math.sin(m*13-f*2.3)*.08,Math.sin(v)*_)},g=[],x=Ie(t?{color:"#eefaff",transparent:!0,opacity:.6,roughness:.12,clearcoat:1}:{color:"#fff",transmission:1,thickness:.5,ior:1.31,roughness:.13,attenuationColor:new qt("#c2e9f8"),attenuationDistance:1.4,clearcoat:.6,envMapIntensity:1.5});for(let m=0;m<6;m++){let f=.3+m%3*.07,y=ye(new kn(f,f*.92,f,4,.06),x);r.add(y),g.push(y)}return{spin:1.1,tick(m,f){let y=i.attributes.position,v=Le();for(let _=0;_<=e;_++){let w=_/e;p(w,m,a),p(Math.min(1,w+.004),m,v),l.subVectors(v,a).normalize(),w>.995?l.copy(u):u.copy(l),h.crossVectors(l,d).normalize(),c.crossVectors(h,l);let b=.17*Math.pow(Math.sin(Math.PI*br(w*.985+.0075)),.75)*(1+.36*Math.sin(w*27-m*3.4)+.18*Math.sin(w*61+m*4));for(let E=0;E<=n;E++){let T=E/n*Math.PI*2,S=Math.cos(T)*b*1.5,M=Math.sin(T)*b*.8;y.setXYZ(_*(n+1)+E,a.x+c.x*S+h.x*M,a.y+c.y*S+h.y*M,a.z+c.z*S+h.z*M)}}y.needsUpdate=!0,i.computeVertexNormals(),g.forEach((_,w)=>{let b=(w/6+m*.035)%1;p(b,m*.55+w*1.7,_.position);{let E=m*.3+w*1.05,T=_.position.x,S=_.position.z;_.position.set(Math.cos(E)*1.75,_.position.y,Math.sin(E)*1.2-.35)}_.scale.setScalar(Math.min(1,Math.sin(b*Math.PI)*2.4)+.001),_.rotation.set(m*.5+w,m*.4+w*2,w)})}}},mawke({hero:r,objs:t,lite:e}){let[n,i]=t;n.position.set(-.95,-.5,.45),n.rotation.set(0,.2,.12),i.position.set(1,-.78,-.35),i.rotation.set(0,-.3,-.1),n.scale.setScalar(.88),i.scale.setScalar(.88);let s=e?22:44,o=new an(new Si(.082,.21,8,20),Ie({color:"#f3ead3",roughness:.28,clearcoat:.9,clearcoatRoughness:.1}),s);o.castShadow=!0,o.frustumCulled=!1,r.add(o);let a=XM(37),l=Array.from({length:s},(f,y)=>({o:y/s,x:(a()-.5)*.42,y:(a()-.5)*.34,z:(a()-.5)*.42,a:a()*6,b:a()*6,w:1+a()*2})),c=new se,h=new Se,d=new Be,u=Le(),p=Le(),g=new ir(Le(),Le(),Le(),Le()),x=Le(),m=Le();return{spin:.75,sway:.3,tick(f,y){let v=nu(br(1.25-Math.abs(y)*1.9));for(let[_,w]of[[n,0],[i,1]]){let b=_.userData.lid;b.position.set((w?.95:-.75)*v,(1.02+Math.sin(f*1.2+w*2)*.07)*v,0),b.rotation.set(0,f*.25*v,(w?-.62:.55)*v)}x.set(0,.82,0).applyEuler(n.rotation).multiplyScalar(.88).add(n.position),m.set(0,.7,0).applyEuler(i.rotation).multiplyScalar(.88).add(i.position),g.v0.copy(x),g.v1.set(x.x-.1,2.7,.5),g.v2.set(m.x+.1,2.9,.3),g.v3.copy(m),l.forEach((_,w)=>{let b=(_.o+f*.115)%1,E=Math.sin(b*Math.PI);g.getPoint(b,p),d.set(_.a+f*_.w,_.b+f*_.w*.7,0),h.setFromEuler(d);let T=v*Math.min(1,E*5);c.compose(p.set(p.x+_.x*E*1.5,p.y+_.y*E*1.3,p.z+_.z*E*1.6),h,u.setScalar(Math.max(T,1e-4))),o.setMatrixAt(w,c)}),o.instanceMatrix.needsUpdate=!0}}},aureh({hero:r,objs:t,lite:e}){let n=t[0],i=Ie({color:"#d9cdb4",roughness:.92}),s=Ie({color:"#c9bb9c",roughness:.95}),o=new ae;r.add(o),n.scale.setScalar(.8),n.position.set(-.1,-.38,.35),n.rotation.y=.28;let a=new Xe;a.moveTo(-1.45,-1.7),a.lineTo(-1.45,.55),a.absarc(0,.55,1.45,Math.PI,0,!0),a.lineTo(1.45,-1.7),a.lineTo(1.05,-1.7),a.lineTo(1.05,.55),a.absarc(0,.55,1.05,0,Math.PI,!1),a.lineTo(-1.05,-1.7);let l=new ji(a,{depth:.5,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:48});o.add(ye(l,i,[0,0,-1.25])),o.add(ye(new Sn(1.75,1.75,.24,80),i,[0,-1.82,0]),ye(new Sn(1.2,1.2,.42,72),s,[-.05,-1.5,.2]));let c=ye(new Tn(.5,56,40),Ie(e?{color:"#e2772c",roughness:.08,clearcoat:1}:{color:"#ffb27a",transmission:.92,thickness:1.1,ior:1.42,roughness:.05,attenuationColor:new qt("#e0601a"),attenuationDistance:.55,clearcoat:1,envMapIntensity:1.5}));o.add(c);let h=ye(new Tn(.2,40,28),c.material,[1.12,-1.5,.95]);o.add(h);let d=e?80:140,u=8,p=tp(d,u),g=ye(p,new ni({color:"#e9dfc6",roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:new qt("#fff3da"),side:Ce}));return g.frustumCulled=!1,o.add(g),{spin:.95,sway:.36,tick(x){c.position.set(Math.cos(x*.35)*.25+.62,1+Math.sin(x*.8)*.1,-.35),h.position.y=-1.5+Math.abs(Math.sin(x*1.1))*.16;let m=p.attributes.position;for(let f=0;f<=d;f++){let y=f/d,v=-2.7+y*6.1,_=1.66+Math.sin(y*7+x)*.12,w=Math.cos(v)*_,b=Math.sin(v)*_*.86,E=.12-Math.sin(v)*1.36+(y-.5)*.7+Math.sin(y*9-x*1.4)*.12,T=.34*Math.pow(Math.sin(Math.PI*br(y,.004,.996)),.5),S=Math.sin(y*6+x*.8)*.9;for(let M=0;M<=u;M++){let P=(M/u-.5)*2*T,F=Math.sin(M*1.1+y*30+x*2)*.018;m.setXYZ(f*(u+1)+M,w+Math.cos(v)*P*Math.sin(S)+F,E+P*Math.cos(S),b+Math.sin(v)*P*Math.sin(S)+F)}}m.needsUpdate=!0,p.computeVertexNormals()}}},onex({hero:r,objs:t,lite:e}){let n=t[0],i=new ae;r.add(i),n.scale.setScalar(.92),n.position.set(.95,-.12,-.35),n.rotation.set(0,-.34,-.06);let s=eu("#fff"),o=e?5200:15e3,a=new Float32Array(o*3),l=[[np,.6],[ip,.24]],c=l.map(([y,v])=>[new rc(new he(y.toNonIndexed())).build(),v]),h=Le(),d=0;for(let[y,v]of c)for(let _=0;_<o*v&&d<o;_++,d++)y.sample(h),a.set([h.x,h.y,h.z],d*3);for(;d<o;d++){let y=Math.random()*6.283,v=[[-1.22,-.8],[-1.22,.8],[1.2,-.8],[1.2,.8]][d%4],_=.37*(Math.random()<.6?1:Math.random());a.set([v[0]+Math.cos(y)*_,.34+Math.sin(y)*_,v[1]+(Math.random()-.5)*.2],d*3)}let u=new fe;u.setAttribute("position",new Pe(a,3));let p=new Ue({transparent:!0,depthWrite:!1,blending:Ri,uniforms:{s:{value:0},k:{value:1},px:{value:e?2.2:2.7},T:{value:0}},vertexShader:"uniform float s,k,px,T;varying float b;void main(){vec3 p=position;float d=p.x-s;float done=smoothstep(.05,-.5,d);b=.26+done*.42+exp(-d*d*26.)*1.6;p+=normal*0.;p.y+=exp(-d*d*30.)*.06*sin(T*9.+p.z*20.);p*=k;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(16./-m.z)*(1.+exp(-d*d*26.)*.7);}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(.16,.52,1.),vec3(.85,.97,1.),clamp(b-.55,0.,1.)),b*(1.-r*1.2));}"}),g=new fs(u,p);g.frustumCulled=!1,i.add(g);let x=new he(new en(2.3,1.9),new Ue({transparent:!0,depthWrite:!1,side:Ce,blending:Ri,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 e=smoothstep(.5,.44,abs(u-.5));float edge=1.-min(1.,min(min(u.x,1.-u.x)*46.,min(u.y,1.-u.y)*38.));gl_FragColor=vec4(.3,.72,1.,(.1+edge*.9)*max(e.x*e.y,edge));}"}));x.rotation.y=Math.PI/2,x.position.y=.85,i.add(x);let m=new ae;for(let y of[1.55,2,2.45]){let v=ye(new ei(y,.009,6,120),new Te({color:"#4ea8ff",transparent:!0,opacity:.75-y*.2,toneMapped:!1}),null,!1);v.rotation.x=Math.PI/2,m.add(v)}i.add(m);let f=[[1.62,.72,.72],[-.6,.66,.88],[-1.86,.74,-.4]].map(y=>{let v=ye(new Tn(.06,20,14),new Te({color:"#ff8a2a",toneMapped:!1}),y,!1),_=ye(new rr(.1,.125,32),new Te({color:"#ff8a2a",transparent:!0,side:Ce,toneMapped:!1}),null,!1);return v.add(_),i.add(v),{m:v,h:_,x:y[0]}});return i.position.set(-.95,-.85,.75),i.scale.setScalar(.84),n.position.y=.12,{spin:.6,sway:.2,tick(y,v){let _=Math.cos(y*.62)*2.35;p.uniforms.s.value=_,p.uniforms.T.value=y,x.position.x=_,i.rotation.y=.62+y*.16,m.rotation.y=-y*.3,f.forEach(({m:w,h:b,x:E})=>{let T=br(1-Math.abs(E-_)*.8);b.scale.setScalar(1+((y*1.1+E)%1+1)%1*1.3),b.material.opacity=1-((y*1.1+E)%1+1)%1,b.rotation.y=-i.rotation.y,w.scale.setScalar(.85+T*.7)})}}},otoz({hero:r,objs:t,lite:e}){let n=eu("#1e7fe6"),i=new ae,s=ye(new Sn(1.02,1.06,.13,72),Ie({color:"#fff",roughness:.25,clearcoat:1})),o=ye(new ei(1.03,.018,10,96),new Te({color:"#2f8ff0",toneMapped:!1}),[0,.045,0],!1);return o.rotation.x=Math.PI/2,i.add(s,o),n.scale.setScalar(.42),n.position.y=.07,i.add(n),i.position.set(-1.22,-1.62,.95),r.add(i),{flat:!0,tick(a){i.rotation.y=a*.45,n.userData.wheels.forEach(l=>l.rotation.z=-a*2)}}},soknak({hero:r,objs:t,g:e,star:n,T:i}){t[0].visible=!1;let s=new ae;r.add(s);let o=1.7/3,a=Ie({color:"#0d0f0a",roughness:.5,clearcoat:.4}),l=Ie({color:"#c9e21c",roughness:.55}),c=[],h=new kn(o*.985,o*.985,o*.985,3,.035),d=[[0,1,0],[0,-1,0],[1,0,1],[-1,0,1],[1,2,2],[-1,2,2]],u=[["x",1,"soknak2"],["x",-1,"soknak2"],["y",1,"soknak2"],["y",-1,"soknak"],["z",1,"soknak"],["z",-1,"soknak"]],p={soknak:Ie({map:i.soknak,roughness:.6,clearcoat:.3}),soknak2:Ie({map:i.soknak2,roughness:.6,clearcoat:.3})};for(let M=-1;M<2;M++)for(let P=-1;P<2;P++)for(let F=-1;F<2;F++){let B=new ae;B.add(ye(h,(M+P+F)%2?a:l));let G={x:M,y:P,z:F};for(let[H,z,K]of u){if(G[H]!==z)continue;let N=new en(o*.93,o*.93),rt=N.attributes.uv,[yt,_t]=H==="z"?[M*z,P]:H==="x"?[-F*z,P]:[M,-F*z];for(let kt=0;kt<4;kt++)rt.setXY(kt,(yt+1+.035+rt.getX(kt)*.93)/3,(_t+1+.035+rt.getY(kt)*.93)/3);let vt=ye(N,p[K]);H==="z"?(vt.position.z=z*(o/2+.001),z<0&&(vt.rotation.y=Math.PI)):H==="x"?(vt.position.x=z*(o/2+.001),vt.rotation.y=z*Math.PI/2):(vt.position.y=z*(o/2+.001),vt.rotation.x=-z*Math.PI/2),B.add(vt)}B.position.set(M*o,P*o,F*o),s.add(B),c.push({q:B,p:Le(M,P,F),o:new Se})}let g=[["y",1,1],["x",1,-1],["z",-1,1],["y",-1,-1]],x=[...g,...g.map(([M,P,F])=>[M,P,-F]).reverse()],m={x:Le(1,0,0),y:Le(0,1,0),z:Le(0,0,1)},f=[],y=c.map(M=>M.p.clone()),v=c.map(()=>new Se);for(let[M,P,F]of x){f.push([y.map(G=>G.clone()),v.map(G=>G.clone())]);let B=new Se().setFromAxisAngle(m[M],F*Math.PI/2);y=y.map((G,H)=>Math.round(G[M])!==P?G:(v[H]=B.clone().multiply(v[H]),G.clone().applyQuaternion(B).round()))}let _=ye(n,Ie({color:"#11130c",roughness:.3,clearcoat:1}));_.scale.setScalar(4.1),_.position.set(-.2,.15,-2.3),r.add(_);let w=new Se,b=Le(),E=3.2,T=.62,S=E+x.length*T;return{spin:1.5,tick(M,P){let F=M%S-E,B=0,G=0;F>0&&(B=Math.min(x.length-1,Math.floor(F/T)),G=nu(br((F/T-B)*1.25)));let[H,z,K]=x[B],[N,rt]=f[B];w.setFromAxisAngle(m[H],K*Math.PI/2*G);let yt=1+Math.sin(G*Math.PI)*.07+Math.pow(Math.abs(P),1.5)*1.6;c.forEach((_t,vt)=>{let kt=Math.round(N[vt][H])===z;b.copy(N[vt]),_t.q.quaternion.copy(rt[vt]),kt&&(b.applyQuaternion(w),_t.q.quaternion.premultiply(w)),_t.q.position.copy(b).multiplyScalar(o*yt)}),_.rotation.z=M*.25}}},async karbaba({hero:r,objs:t,lite:e,base:n}){t[0].visible=!1;let i=await new Io().loadAsync(n+"tex/kb.svg"),s=new ae,o=new ae,a=Ie({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.2,roughness:.22,clearcoat:1,clearcoatRoughness:.06}),l=Ie({color:"#0aa277",roughness:.35,clearcoat:.8});for(let m of i.paths)for(let f of Io.createShapes(m))o.add(ye(new ji(f,{depth:62,bevelEnabled:!0,bevelSize:1.6,bevelThickness:2.4,bevelSegments:3,curveSegments:e?8:14}),[a,l]));let c=2.75/435.42;o.scale.set(c,-c,c),o.position.set(-2.75/2,257.9*c/2,-31*c),s.add(o),s.position.y=.18,r.add(s),o.traverse(m=>{if(m.isMesh)for(let f of m.material)f.side=Ce});let h=new ae,d=1.95,u=ye(new rr(d-.34,d+.34,120),Ie({color:"#0d1a16",roughness:.85,side:Ce}));u.rotation.x=-Math.PI/2,h.add(u);let p=new an(new en(.2,.035),new Te({color:"#fff",toneMapped:!1}),26),g=new We;for(let m=0;m<26;m++){let f=m/26*6.2832;g.position.set(Math.cos(f)*d,.006,Math.sin(f)*d),g.rotation.set(-Math.PI/2,0,-f+Math.PI/2),g.updateMatrix(),p.setMatrixAt(m,g.matrix)}h.add(p);for(let m of[d-.345,d+.345]){let f=ye(new ei(m,.014,8,140),new Te({color:"#ffcf24",toneMapped:!1}),null,!1);f.rotation.x=Math.PI/2,h.add(f)}h.position.y=-.92,r.add(h);let x=["#ffffff","#ffcf24","#e5352b"].slice(0,e?2:3).map((m,f)=>{let y=eu(m);return y.scale.setScalar(.25),h.add(y),{x:y,o:f*2.0944}});return{spin:1.1,sway:.3,pitch:.2,tick(m){for(let{x:f,o:y}of x){let v=-m*.62+y;f.position.set(Math.cos(v)*d,0,Math.sin(v)*d),f.rotation.y=-v+Math.PI/2,f.userData.wheels.forEach(_=>_.rotation.z=-m*7)}s.rotation.y=Math.sin(m*.5)*.18}}}};var rp=(r,t)=>new mt(r,t),Bi=(r,t=72)=>{r[0][1]>r.at(-1)[1]&&(r=[...r].reverse());let e=new Ei(r.map(n=>rp(n[0],n[1])),t);return e.computeVertexNormals(),e},Ui=(r,t=.06,e=5)=>{let n=[r[0]];for(let i=1;i<r.length-1;i++){let[s,o,a]=[r[i-1],r[i],r[i+1]].map(p=>rp(...p)),l=s.clone().sub(o),c=a.clone().sub(o),h=Math.min(t,l.length()/2.1,c.length()/2.1),d=o.clone().add(l.setLength(h)),u=o.clone().add(c.setLength(h));for(let p=0;p<=e;p++){let g=p/e;n.push([(1-g)*(1-g)*d.x+2*g*(1-g)*o.x+g*g*u.x,(1-g)*(1-g)*d.y+2*g*(1-g)*o.y+g*g*u.y])}}return n.push(r.at(-1)),n},me=r=>new ni({roughness:.45,metalness:0,envMapIntensity:1,...r}),Ne=(r,t,e=!0)=>{let n=new he(r,t);return n.castShadow=e,n.receiveShadow=!0,n},Cn=(()=>{let r={},t=(o,a,l,c=1,h=1)=>{let d=l,u=()=>(d=d*16807%2147483647)/2147483647,p=new Float32Array(o*o),g=1,x=0;for(let m=0;m<a;m++){let f=Math.min(o,4<<m),y=Math.max(2,Math.round(f*c)),v=Math.max(2,Math.round(f*h)),_=Float32Array.from({length:y*v},u);for(let w=0;w<o;w++)for(let b=0;b<o;b++){let E=b/o*y,T=w/o*v,S=E|0,M=T|0,P=E-S,F=T-M,B=P*P*(3-2*P),G=F*F*(3-2*F),H=(z,K)=>_[K%v*y+z%y];p[w*o+b]+=g*((H(S,M)*(1-B)+H(S+1,M)*B)*(1-G)+(H(S,M+1)*(1-B)+H(S+1,M+1)*B)*G)}x+=g,g*=.62}return p.map(m=>m/x)},e=(o,a,l)=>{let c=document.createElement("canvas");c.width=c.height=o;let h=c.getContext("2d"),d=h.createImageData(o,o);for(let p=0;p<o*o;p++){let[g,x,m]=a(p%o,p/o|0);d.data.set([g,x,m,255],p*4)}h.putImageData(d,0,0);let u=new ps(c);return u.wrapS=u.wrapT=Ys,u.repeat.set(...l),u.anisotropy=8,u},n=(o,a,l,c)=>e(a,(h,d)=>{let u=(m,f)=>o[(f+a)%a*a+(m+a)%a],p=(u(h-1,d)-u(h+1,d))*l,g=(u(h,d-1)-u(h,d+1))*l,x=Math.hypot(p,g,1);return[(p/x*.5+.5)*255,(g/x*.5+.5)*255,(1/x*.5+.5)*255]},c),i=(o,a,l,c,h)=>e(a,(d,u)=>{let p=(l+(c-l)*Math.min(1,Math.max(0,(o[u*a+d]-.3)*2.4)))*255;return[p,p,p]},h),s={paper:()=>{let o=t(256,7,11);return{normalMap:n(o,256,7,[3,3]),roughnessMap:i(o,256,.86,1,[3,3])}},kraft:()=>{let o=t(256,7,5,.35,2.4);return{normalMap:n(o,256,5,[2,2]),roughnessMap:i(o,256,.8,1,[2,2])}},powder:()=>({normalMap:n(t(256,7,23),256,9,[7,5])}),leather:()=>({normalMap:n(t(256,6,31),256,4.5,[9,3])}),smudge:()=>({roughnessMap:i(t(256,5,43),256,.55,1,[1.4,1.4])}),brushed:()=>({normalMap:n(t(256,6,57,.06,9),256,2.2,[1,1])})};return o=>r[o]??=s[o]()})();async function op(r,t){let e=new uo,n=["swigs","mawke","chol","aureh","karbaba","soknak","soknak2","phone0","phone1","phone2","phone3","phoneback","otozcup","otoz-home","otoz-sparky-speaking","otoz-sparky-welcome","otoz-listing","sparky"],i={};return await Promise.all(n.map(s=>e.loadAsync(`${r}${s}.webp`).then(o=>{o.colorSpace=qe,o.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),i[s]=o}))),i}var oc=(r,t,e,n=.5,i={})=>{let s=i.arc??Math.PI*2;delete i.arc;let o=new Sn(r,r,t,96,1,!0,-s*n,s),a=me({map:e,roughness:.5,clearcoat:.35,clearcoatRoughness:.35,...Cn("smudge"),...i});return Ne(o,a)};function ap(r,{lite:t=!1}={}){let e={};e.swigs=()=>{let l=new ae,c=Ui([[0,-1.62],[.4,-1.62],[.55,-1.5],[.55,-1.02],[.52,-.98],[.55,-.94],[.55,-.62],[.535,-.6],[.535,.12],[.55,.14],[.55,.5],[.5,.82],[.3,1.12],[.22,1.24],[.22,1.36],[0,1.36]],.07),h=me(t?{color:"#dff1f8",transparent:!0,opacity:.34,roughness:.04,clearcoat:1,envMapIntensity:1.5,depthWrite:!1}:{color:"#ffffff",roughness:.03,transmission:1,thickness:.5,ior:1.33,attenuationColor:new qt("#cfeaf6"),attenuationDistance:3.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.35}),d=Ne(Bi(c),h);d.renderOrder=2,l.add(d);let u=new he(Bi(Ui([[0,-1.56],[.38,-1.56],[.5,-1.45],[.5,.45],[.46,.74],[.36,.9],[0,.9]],.07)),me({color:"#bfe6f5",transparent:!0,opacity:.2,roughness:.02,depthWrite:!1,envMapIntensity:.7}));u.renderOrder=1,l.add(u);{let x=913,m=()=>(x=x*16807%2147483647)/2147483647,f=t?90:230,y=new an(i,me({color:"#f4fcff",roughness:.03,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:2.4,depthWrite:!1}),f),v=new se,_=new Se,w=new Y(0,1,0);for(let b=0;b<f;b++){let E=m()*6.283,T=m()<.45,S=T?-1.45+m()*.8:.16+m()*.42,M=.008+Math.pow(m(),3)*.03,P=.549;_.setFromUnitVectors(w,new Y(Math.cos(E),0,Math.sin(E))),v.compose(new Y(Math.cos(E)*P,S,Math.sin(E)*P),_,new Y(M,M*.55,M*(1+m()*.7))),y.setMatrixAt(b,v)}y.renderOrder=4,l.add(y)}let p=oc(.553,.7,r.swigs,.13);p.position.y=-.24,p.renderOrder=3,l.add(p);let g=Ne(Bi(Ui([[0,1.62],[.25,1.62],[.25,1.3],[.2,1.3]],.04)),me({color:"#121212",roughness:.42,clearcoat:.3,...Cn("leather"),normalScale:new mt(.25,.25)}));l.add(g);for(let x=0;x<36;x++){let m=x/36*Math.PI*2,f=Ne(s,g.material,!1);f.position.set(Math.cos(m)*.252,1.44,Math.sin(m)*.252),f.rotation.y=-m,l.add(f)}return l.userData={shape:["cyl",.56,3.24],href:"work/swigs-water.html",name:"SWIGS"},l};let n=new Si(.078,.2,6,16),i=new Tn(1,10,8,0,6.284,0,1.75),s=new tn(.012,.24,.016),o=new tn(.016,.36,.026),a=(l,c,h,d)=>()=>{let u=new ae,p=Ui([[0,-1.2],[.7,-1.2],[.8,-1.08],[.8,.72],[.72,.86],[.6,.86]],.12),g=Ne(Bi(p),me(t?{color:"#7a3208",transparent:!0,opacity:.62,roughness:.06,clearcoat:1,envMapIntensity:1.5,depthWrite:!1}:{color:"#ffffff",roughness:.05,transmission:1,thickness:.35,ior:1.5,attenuationColor:new qt("#a8480c"),attenuationDistance:.34,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.3}));g.renderOrder=2,u.add(g);let x=77,m=()=>(x=x*16807%2147483647)/2147483647,f=t?60:120,y=new an(n,me({color:"#eadfc4",roughness:.34,clearcoat:.8,clearcoatRoughness:.15}),f),v=new se,_=new Se,w=new Be;for(let H=0;H<f;H++){let z=H<f*.62,K=z?-1.08+m()*.26:.5+m()*.24,N=m()*6.283,rt=Math.sqrt(m())*.64;w.set(Math.PI/2+(m()-.5)*.9,m()*6.28,m()*6.28),_.setFromEuler(w),v.compose(new Y(Math.cos(N)*rt,K,Math.sin(N)*rt),_,new Y(1,1,1)),y.setMatrixAt(H,v)}y.receiveShadow=!0,u.add(y);let b=new he(new Sn(.6,.6,1.35,40),me({color:"#5a2a0c",roughness:.8}));b.position.y=-.15,u.add(b);let E=oc(.808,1.5,l,.5,{arc:5.44});E.position.y=-.09,E.renderOrder=3,u.add(E);let T=me({color:"#121211",side:Ce,roughness:.46,clearcoat:.25,clearcoatRoughness:.5,...Cn("leather"),normalScale:new mt(.35,.35)}),S=new ae;u.add(S),S.add(Ne(Bi(Ui([[0,1.32],[.78,1.32],[.8,1.28],[.8,.84],[.74,.84]],.05)),T));let M=80,P=new an(o,T,M),F=new se,B=new Se,G=new Y(0,1,0);for(let H=0;H<M;H++){let z=H/M*Math.PI*2;B.setFromAxisAngle(G,-z),F.compose(new Y(Math.cos(z)*.802,1.06,Math.sin(z)*.802),B,new Y(1,1,1)),P.setMatrixAt(H,F)}return S.add(P),u.userData={shape:["cyl",.81,2.52],href:h,name:d,lid:S},u};return e.mawke=a(r.mawke,"#3a1a08","work/mawke.html","MAWK\xC9 Butyrate"),e.chol=a(r.chol,"#3a1408","work/mawke.html","MAWK\xC9 Cholesterol"),e.aureh=()=>{let l=new ae,c=1.72,h=2.12,d=.74,u=new Xe,p=new mt(.55,.55),g=me({color:"#e9e0cf",...Cn("paper"),normalScale:p}),x=me({map:r.aureh,...Cn("paper"),normalScale:p}),m=me({color:"#cfc4ae",side:Ye,...Cn("kraft")}),f=new tn(c,h,d,2,8,2),y=f.attributes.position;for(let b=0;b<y.count;b++){let E=y.getX(b),T=y.getY(b),S=y.getZ(b);Math.abs(S)<.01&&Math.abs(Math.abs(E)-c/2)<.01&&y.setX(b,E*(1-.1*(T/h+.5))),T>0&&y.setZ(b,S*(1-.12*(T/h+0)))}f.computeVertexNormals();let v=new Te({visible:!1});l.add(Ne(f,[g,g,v,g,x,x]));let _=new he(f.clone().scale(.985,.985,.97),[m,m,v,m,m,m]);l.add(_);let w=me({color:"#2a2622",roughness:.95,...Cn("powder"),normalScale:new mt(1.4,1.4)});for(let b of[-1,1]){let E=new ms([[-.42,.9],[-.42,1.08],[-.34,1.5],[0,1.72],[.34,1.5],[.42,1.08],[.42,.9]].map(([T,S])=>new Y(T,S,b*(.34+(S>1.1?.06:0)))));l.add(Ne(new or(E,48,.032,10),w));for(let T of[-.42,.42]){let S=Ne(new ei(.055,.018,8,20),me({color:"#b99a62",metalness:1,roughness:.3}),!1);S.position.set(T,.9,b*.345),l.add(S)}}return l.userData={shape:["box",c,h,d],href:"work/aureh-skincare.html",name:"AUR\xC9H"},l},e.onex=(l={})=>{let c=new ae,h=1.34,d=2.8;c.add(Ne(new kn(h,d,.17,6,.082),me({color:l.frame||"#24377a",metalness:1,roughness:.3,clearcoat:.4,...Cn("brushed"),normalScale:new mt(.25,.25)})));let u=(y,v,_)=>{let w=new Xe,b=-y/2,E=-v/2;w.moveTo(b+_,E),w.lineTo(b+y-_,E),w.quadraticCurveTo(b+y,E,b+y,E+_),w.lineTo(b+y,E+v-_),w.quadraticCurveTo(b+y,E+v,b+y-_,E+v),w.lineTo(b+_,E+v),w.quadraticCurveTo(b,E+v,b,E+v-_),w.lineTo(b,E+_),w.quadraticCurveTo(b,E,b+_,E);let T=new ao(w,16),S=T.attributes.uv;for(let M=0;M<S.count;M++)S.setXY(M,(S.getX(M)+y/2)/y,(S.getY(M)+v/2)/v);return T},p=Ne(u(h-.05,d-.05,.17),me({color:"#050608",roughness:.2,clearcoat:1}),!1);p.position.z=.0862,c.add(p);let g=new he(u(h-.12,d-.12,.15),new Te({map:r.phone0,toneMapped:!1}));g.position.z=.0885,c.add(g),c.userData.screen=g.material;let x=new he(u(h-.05,d-.05,.17),me({color:"#000",transparent:!0,opacity:.07,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}));x.position.z=.0905,c.add(x);let m=Ne(u(h-.06,d-.06,.17),me({map:r.phoneback,roughness:.3,clearcoat:.8}),!1);m.rotation.y=Math.PI,m.position.z=-.0865,c.add(m);let f=Ne(new kn(.52,.52,.06,4,.03),me({color:"#16224c",metalness:.6,roughness:.3}),!1);f.position.set(.32,1.02,-.1),c.add(f);for(let[y,v]of[[-.12,.12],[.12,-.12]]){let _=Ne(new Sn(.095,.095,.06,32),me({color:"#050609",roughness:.08,clearcoat:1}),!1);_.rotation.x=Math.PI/2,_.position.set(.32+y,1.02+v,-.13),c.add(_)}return Object.assign(c.userData,{shape:["box",h,d,.2],href:"work/onex.html",name:"OneX"}),c},e.karbaba=()=>{let l=new ae,c=me({color:"#fbfaf7",roughness:.3,clearcoat:1,clearcoatRoughness:.05,...Cn("smudge")});l.add(Ne(Bi(Ui([[0,-.92],[.68,-.92],[.76,-.82],[.76,.9],[.73,.94],[.69,.9],[.69,-.74],[0,-.78]],.04)),c));let h=oc(.7625,1.5,r.karbaba,.25,{roughness:.2,clearcoat:1,clearcoatRoughness:.06});h.position.y=.04,l.add(h);let d=new ms([[.72,.56],[1.02,.6],[1.26,.36],[1.28,-.06],[1.08,-.42],[.72,-.5]].map(([g,x])=>new Y(g,x,0))),u=Ne(new or(d,60,.115,18),c);l.add(u);let p=new he(new Kr(.69,48),me({color:"#3b1d0c",roughness:.08,clearcoat:1}));return p.rotation.x=-Math.PI/2,p.position.y=.66,l.add(p),l.userData={shape:["cyl",.8,1.88],href:"work/karbaba.html",name:"KarBaba"},l},e.soknak=()=>{let l=new ae,c=new mt(.4,.4),h=me({map:r.soknak,...Cn("paper"),normalScale:c,clearcoat:.15}),d=me({map:r.soknak2,...Cn("paper"),normalScale:c,clearcoat:.15});return l.add(Ne(new kn(1.66,1.66,1.66,4,.05),[d,d,d,h,h,h])),l.userData={shape:["box",1.66,1.66,1.66],href:"work/soknak-media.html",name:"SOKNAK"},l},e.otoz=()=>{let l=new ae,c=Cn("powder");l.add(Ne(Bi(Ui([[0,-1.4],[.6,-1.4],[.66,-1.32],[.66,.72],[.6,.9],[.44,1.06],[0,1.06]],.09)),me({color:"#cde5f6",roughness:.6,metalness:.1,...c,normalScale:new mt(.13,.13)})));let h=oc(.6625,1.95,r.otozcup,.25,{roughness:.6,clearcoat:0,...c,normalScale:new mt(.13,.13)});h.position.y=-.29,l.add(h);let d=me({color:"#d9dde2",metalness:1,roughness:.24,...Cn("brushed"),normalScale:new mt(.5,.5)});l.add(Ne(Bi(Ui([[0,1.52],[.46,1.52],[.48,1.46],[.48,1.08],[.44,1.05]],.05)),d)),l.add(Ne(Bi(Ui([[0,-1.46],[.62,-1.46],[.64,-1.38],[.6,-1.36]],.03)),d));let u=Ne(new ei(.3,.05,12,40,Math.PI),d);return u.position.y=1.5,l.add(u),l.userData={shape:["cyl",.67,3],href:"work/otoz-ai.html",name:"Otoz.ai"},l},e.sparky=()=>{let l=new ae,c=e.onex({frame:"#c9ced6"}),h=c.userData.screen;h.map=r["otoz-home"],c.scale.setScalar(1.36),c.position.set(1.02,.02,-.35),c.rotation.set(0,-.2,.03),l.add(c),l.userData0=c;let d=r.sparky,u=40,p=8,g=Math.ceil(u/p);d.repeat.set(1/p,1/g),d.generateMipmaps=!1,d.minFilter=wn;let x=d.image.width/p/(d.image.height/g),m=2.75,f=new he(new en(m*x,m),new Te({map:d,transparent:!0,toneMapped:!1,depthWrite:!1}));return f.position.set(-1.2,.42,.75),f.renderOrder=6,l.add(f),l.userData={shape:["box",3,3,1],href:"work/otoz-ai.html",name:"Sparky",screen:h,screens:["otoz-home","otoz-sparky-welcome","otoz-sparky-speaking","otoz-listing"],flip:f,tick(y){let v=Math.floor(y*15)%u;d.offset.set(v%p/p,1-(Math.floor(v/p)+1)/g),f.position.y=.42+Math.sin(y*1.6)*.09}},l},e}function lp(r){let t=new wi;t.background=new qt("#5b5b5b");let e=(s,o,a,l,c,h,d="#fff")=>{let u=new he(new en(s,o),new Te({color:new qt(d).multiplyScalar(h),side:Ce}));u.position.set(a,l,c),u.lookAt(0,0,0),t.add(u)};e(9,6,0,9,2,7),e(3.2,9,-9,2,4,6),e(1.2,9,9,2,3,9),e(7,2,3,1,10,2.2),e(1,8,6,0,-8,5),e(12,12,0,-9,0,.7,"#d8d8d8");let n=new mr(r),i=n.fromScene(t,.025).texture;return n.dispose(),i}var lc=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),ac=(r,t,e)=>(e=lc((e-r)/(t-r)),e*e*(3-2*e)),iu=(r,t,e)=>r+(t-r)*e,su={black:{glow:"#4a4d57",mid:"#1c1d22",edge:"#060607",rim:"#dfe6ff",name:"#f5f3ee"},green:{glow:"#1c9a6c",mid:"#0a4a35",edge:"#03130e",rim:"#c9ffe6",name:"#f1f7ee"},blue:{glow:"#2f6bff",mid:"#10277a",edge:"#040a22",rim:"#cfe0ff",name:"#f2f5ff"}},is=[{id:"swigs",bg:"#a9d9ec",fg:"#101010",objs:["swigs"],tilt:-.12,scale:1.24,fx:"drops"},{id:"mawke",bg:"#c3d3b8",fg:"#101010",objs:["mawke","chol"],tilt:0,scale:1.12,fx:"caps"},{id:"aureh",bg:"#5c5a36",fg:"#ffffff",objs:["aureh"],tilt:0,scale:1.12,fx:"pearls"},{id:"onex",bg:"#0b1b63",fg:"#ffffff",objs:["onex"],tilt:0,scale:1.1,fx:"scan"},{id:"otoz",bg:"#bfe0fb",fg:"#0e2136",objs:["sparky"],tilt:0,scale:1.1,fx:"pixels"},{id:"soknak",bg:"#d5e32a",fg:"#101010",objs:["soknak"],tilt:.22,scale:1.42,fx:"stars"},{id:"karbaba",bg:"#037a5b",fg:"#ffffff",objs:["karbaba"],tilt:.03,scale:1.14,fx:"pins"}];async function cp(r,{base:t="",films:e={},hero:n="black",onProgress:i=()=>{}}={}){let s=matchMedia("(pointer: coarse)").matches,o=innerWidth<800,a=s||o,l=new gr({canvas:r,antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(devicePixelRatio,a?1.5:1.75)),l.toneMapping=Xa,l.toneMappingExposure=1.05,l.shadowMap.enabled=!0,l.shadowMap.type=Oa;let c=new wi,h=su[n]||su.black,d=new qt(h.edge);c.background=d,c.environment=lp(l),c.environmentIntensity=.95;let u=new Ge(28,1,.1,80),p=new xs("#fff",2.1);p.position.set(-5,10,7),p.castShadow=!0,p.shadow.mapSize.set(a?1024:2048,a?1024:2048),p.shadow.radius=7,p.shadow.blurSamples=16,p.shadow.bias=-4e-4,p.shadow.normalBias=.03,Object.assign(p.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:32}),c.add(p,p.target);let g=new xs(h.rim,5),x=new xs(h.rim,4.2);g.position.set(-9,3,-7),x.position.set(9,4,-6),c.add(g,x);let m={a:{value:new qt(h.glow)},b:{value:new qt(h.mid)},c:{value:new qt(h.edge)},ar:{value:1},k:{value:1},to:{value:d},m:{value:new mt}},f=new he(new en(2,2),new Ue({depthTest:!1,depthWrite:!1,uniforms:m,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b,c,to;uniform float ar,k;uniform vec2 m;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=(u-vec2(.5+m.x*.05,.40+m.y*.04))*vec2(min(ar,1.9),1.35);float d=length(p);vec3 g=mix(a,b,smoothstep(0.,.62,d));g=mix(g,c,smoothstep(.38,1.18,d));g=mix(to,g,k);gl_FragColor=vec4(g,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(h(gl_FragCoord.xy)-.5)/200.;}`}));f.frustumCulled=!1,f.renderOrder=-20,c.add(f);let y=await op(t+"tex/",l);i(.6);let v=ap(y,{lite:a}),_=new ae;c.add(_);let w=new ic({gravity:new I(0,-15,0),allowSleep:!0});w.broadphase=new ql(w),w.solver.iterations=14,w.defaultContactMaterial.friction=.35,w.defaultContactMaterial.restitution=.18,w.defaultContactMaterial.contactEquationStiffness=5e6,w.defaultContactMaterial.contactEquationRelaxation=4;let b=-2.72,E=6,T=3.7,S=(k,st,gt,St,q)=>{let $=new ee({type:ee.STATIC,shape:new ec});return $.position.set(k,st,gt),St&&$.quaternion.setFromAxisAngle(new I(...St),q),w.addBody($),$},M=S(0,b,0,[1,0,0],-Math.PI/2),P=S(-6,0,0,[0,1,0],Math.PI/2),F=S(6,0,0,[0,1,0],-Math.PI/2);S(0,0,-1.9),S(0,0,2.1,[0,1,0],Math.PI);let B=new he(new en(60,24),new lo({opacity:.55}));B.rotation.x=-Math.PI/2,B.position.y=b,B.receiveShadow=!0,_.add(B);let H=(a||innerWidth/innerHeight<1.25?["aureh","mawke","swigs","otoz","soknak","karbaba","chol","onex"]:["aureh","mawke","swigs","soknak","otoz","karbaba","chol","onex","swigs","aureh","soknak","otoz","karbaba","mawke"]).map(k=>{let st=v[k](),[gt,St,q,$]=st.userData.shape,at=new ee({mass:1,angularDamping:.35,linearDamping:.05,allowSleep:!0,sleepSpeedLimit:.18,sleepTimeLimit:.6});return at.addShape(gt==="cyl"?new tc(St,St,q,16):new Ao(new I(St/2,q/2,$/2))),w.addBody(at),_.add(st),st.traverse(dt=>dt.userData.item=st),st.userData.body=at,{m:st,b:at,n:k}}),z=!1,K=(k=0)=>{let st=a?3:5;H.forEach(({b:gt},St)=>{gt.wakeUp(),gt.allowSleep=!0,gt.collisionFilterMask=-1,gt.position.set(((St+k)%st-(st-1)/2)*(E*1.5/st)+(Math.random()-.5)*.5,4.6+Math.floor(St/st)*3.4+Math.random(),St%2?-.6:.7),gt.quaternion.setFromEuler((Math.random()-.5)*1.1,(Math.random()-.5)*.9,(Math.random()-.5)*1.3),gt.velocity.set(0,-3,0),gt.angularVelocity.set((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*3)}),M.collisionResponse=!0,N=!1,z=!0},N=!1,rt=()=>{N||(N=!0,M.collisionResponse=!1,H.forEach(({b:k})=>{k.wakeUp(),k.allowSleep=!1,k.collisionFilterMask=0,k.velocity.y-=1+Math.random()*2,k.angularVelocity.x+=(Math.random()-.5)*4}))};await Promise.race([document.fonts.load('700 200px "Host Grotesk"'),new Promise(k=>setTimeout(k,2500))]);let yt=k=>{let st=document.createElement("canvas"),gt=st.getContext("2d"),St=k.length>1?430:400,q=`700 ${St}px "Host Grotesk",Arial,sans-serif`;gt.font=q;try{gt.letterSpacing="-18px"}catch{}let $=Math.max(...k.map(Tt=>gt.measureText(Tt).width));st.width=$+40,st.height=St*(k.length*.84+.2),gt.font=q;try{gt.letterSpacing="-18px"}catch{}gt.fillStyle="#fff",k.forEach((Tt,zt)=>gt.fillText(Tt,20,St*(.8+zt*.84)));let at=new ps(st);at.anisotropy=8;let dt=new he(new en(st.width/st.height,1),new Te({map:at,color:h.name,transparent:!0,depthWrite:!1,toneMapped:!1}));return dt.userData.r=st.width/st.height,dt},_t=yt(["Noor Ahmad"]),vt=yt(["Noor","Ahmad"]);for(let k of[_t,vt])k.position.z=-3.2,k.renderOrder=-1,c.add(k);let kt=(()=>{let k=new Xe;for(let gt=0;gt<6;gt++){let St=gt*Math.PI/3,q=(Tt,zt)=>[Math.cos(St)*Tt-Math.sin(St)*zt,Math.sin(St)*Tt+Math.cos(St)*zt],$=St+Math.PI/6,at=[Math.cos($)*.085,Math.sin($)*.085],dt=[q(.34,-.095),q(.34,.095)];gt?k.lineTo(...dt[0]):k.moveTo(...dt[0]),k.lineTo(...dt[1]),k.lineTo(...at)}k.closePath();let st=new ji(k,{depth:.1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3});return st.center(),st})(),Z={drops:[new Tn(.15,28,20),{color:"#eafaff",roughness:.02,clearcoat:1,transparent:!0,opacity:.42,envMapIntensity:2}],caps:[new Si(.115,.3,8,24),{color:"#f3ecd9",roughness:.32,clearcoat:.7}],pearls:[new Tn(.2,32,24),{color:"#d8752a",roughness:.12,clearcoat:1}],scan:[new Tn(.05,16,12),{color:"#57b6ff",emissive:"#2a8cff",emissiveIntensity:1.4,roughness:.3}],pixels:[new tn(.2,.2,.2),{color:"#2f8ff0",roughness:.22,clearcoat:1}],stars:[kt,{color:"#0c0e0a",roughness:.35,clearcoat:.8}],pins:[new Ei([[0,-.24],[.03,-.2],[.1,-.05],[.15,.08],[.13,.18],[.07,.235],[0,.25]].map(k=>new mt(...k)),28),{color:"#ffffff",roughness:.25,clearcoat:1}]},V=(k=>()=>(k=k*16807%2147483647)/2147483647)(71),R=await Promise.all(is.map(async k=>{if(e[k.id]){let Ut=new ae;return Ut.visible=!1,c.add(Ut),{g:Ut,film:!0,c:k,col:new qt(k.bg)}}let st=new ae;st.visible=!1,c.add(st);let gt=new ae;st.add(gt);let St=k.objs.map(Ut=>{let bt=v[Ut]();return gt.add(bt),(Ut==="onex"||Ut==="sparky")&&(st.userData.phone=bt),bt});gt.scale.setScalar(k.scale);let q=await sp[k.id]({hero:gt,objs:St,g:st,lite:a,star:kt,T:y,base:t}),$=a?10:16,[at,dt]=Z[k.fx],Tt=new an(at,new ni(dt),$);Tt.castShadow=k.fx!=="drops",Tt.frustumCulled=!1,st.add(Tt);let zt=Array.from({length:$},()=>({x:(V()-.5)*13,y:(V()-.5)*10,z:-3.2+V()*6.4,s:.55+V()*1.5,r:[V()*6,V()*6,V()*6],w:.2+V()*.7,k:.75+V()*.9})).map(Ut=>(!o&&Ut.x<.6&&Ut.y<1.3&&(Ut.y=1.5+V()*3.6),o&&Ut.y<-.4&&(Ut.y=-.2+V()*2.6),Ut));return{g:st,hero:gt,I:Tt,P:zt,c:k,set:q,col:new qt(k.bg)}})),C=new se,nt=new Se,ft=new Be,Q=new Y,Mt=new Y,Ct=new qt(h.edge),U=k=>{let st=su[k];if(st){Ct.set(st.edge),m.a.value.set(st.glow),m.b.value.set(st.mid),m.c.value.set(st.edge),g.color.set(st.rim),x.color.set(st.rim);for(let gt of[_t,vt])gt.material.color.set(st.name)}},X={x:0,y:0,sx:0,sy:0,on:!1},j=new po,J=new ee({type:ee.KINEMATIC,shape:new Ql(.62)});J.position.set(0,50,0),w.addBody(J);let et=new Bn(new Y(0,0,1),-.5),W=new Y,D=new ee({mass:0,type:ee.KINEMATIC});D.collisionFilterGroup=0,w.addBody(D);let ut=null,At=null,Vt=0,O=0,A=null,it=k=>{let st=k.clientX/innerWidth*2-1,gt=1-k.clientY/innerHeight*2;O+=Math.abs(st-X.x)+Math.abs(gt-X.y),X.x=st,X.y=gt,X.on=!0},lt=()=>{j.setFromCamera(X,u);let k=j.intersectObjects(H.map(st=>st.m),!0).find(st=>st.object.userData.item);return k&&{m:k.object.userData.item,p:k.point}},xt="hero",ht,Nt=()=>xt==="hero"&&!N;addEventListener("pointermove",k=>{if(it(k),k.pointerType==="mouse"&&!At){let st=k.target,gt=st===r||st.closest?.("[data-through]"),St=Nt()&&gt?lt():null,q=St?St.m.userData:null;q!==A&&(A=q,ht.onHover?.(q))}},{passive:!0}),addEventListener("pointerdown",k=>{if(k.pointerType!=="mouse"||k.button||(it(k),O=0,Vt=performance.now(),!Nt()||k.target.closest?.("a,button,input")))return;let st=lt();if(!st)return;At=st.m;let gt=At.userData.body;gt.wakeUp(),et.constant=-st.p.z;let St=gt.pointToLocalFrame(new I(st.p.x,st.p.y,st.p.z));D.position.set(st.p.x,st.p.y,st.p.z),ut=new Zl(gt,St,D,new I,60),w.addConstraint(ut),gt.angularDamping=.9,document.documentElement.classList.add("grab"),k.preventDefault()}),addEventListener("pointerup",()=>{if(!At)return;let k=At,st=k.userData.body;w.removeConstraint(ut),ut=At=null,st.angularDamping=.35,st.velocity.scale(.8,st.velocity),document.documentElement.classList.remove("grab"),O<.02&&performance.now()-Vt<350&&ht.onOpen?.(k.userData)});let Et=null;addEventListener("touchstart",k=>{let st=k.touches[0];Et={x:st.clientX,y:st.clientY,t:performance.now()}},{passive:!0}),addEventListener("touchend",k=>{let st=k.changedTouches[0];if(!Et||!Nt()||performance.now()-Et.t>300||Math.hypot(st.clientX-Et.x,st.clientY-Et.y)>8||k.target.closest?.("a,button"))return;X.x=st.clientX/innerWidth*2-1,X.y=1-st.clientY/innerHeight*2;let gt=lt();gt&&ht.onOpen?.(gt.m.userData)});let Dt=()=>{let k=innerWidth,st=r.clientHeight||innerHeight;l.setSize(k,st,!1),u.aspect=k/st;let gt=u.aspect<.75?19:u.aspect<1.2?17:15.5;u.userData.z=gt,u.position.set(0,.5,gt),u.lookAt(0,-.05,0),u.updateProjectionMatrix(),T=Math.tan(u.fov*Math.PI/360)*gt,E=T*u.aspect,P.position.x=-E+.1,F.position.x=E-.1;let St=u.aspect<.95;_t.visible=!St,vt.visible=St;let q=(gt+3.2)/gt,$=St?vt:_t,at=E*2*q*(St?.9:.94),dt=at/$.userData.r;$.scale.set(dt,dt,1),$.position.y=St?T*q*.36:T*q*.26};Dt(),addEventListener("resize",Dt);let Bt=performance.now(),wt=0,Pt=-1,$t=0,Wt=!0,It=-1,Xt={heroOut:0,q:-1,cover:!1};return ht={state:Xt,drop:K,resize:Dt,setHero:U,CHAPTERS:is,renderer:l,get ready(){return z},frame(k){let st=Math.min(.05,(k-Bt)/1e3);if(Bt=k,Xt.cover)return;wt+=st,X.sx=iu(X.sx,X.x,1-Math.exp(-5*st)),X.sy=iu(X.sy,X.y,1-Math.exp(-5*st));let gt=Xt.q>-.62?"show":"hero";if(gt!==xt&&(gt==="hero"&&N&&K(1),xt=gt),(xt==="hero"&&Xt.heroOut>.3||xt==="show")&&rt(),xt==="hero"&&N&&Xt.heroOut<.12&&K(1),_.visible=xt!=="show"||H.some(at=>at.b.position.y>-9),_.visible){j.setFromCamera(X,u),At&&j.ray.intersectPlane(et,W)&&D.position.set(lc(W.x,-E+.4,E-.4),Math.max(W.y,b+.4),lc(W.z,-1,1.4)),et.constant=At?et.constant:-.5,!a&&X.on&&!At&&Nt()&&j.ray.intersectPlane(et,W)?(J.velocity.set((W.x-J.position.x)*6,(W.y-J.position.y)*6,(W.z-J.position.z)*6),J.position.y>20&&J.position.set(W.x,W.y,W.z),J.velocity.length()>.6&&H.forEach(({b:Tt})=>{Tt.position.distanceTo(J.position)<2.6&&Tt.wakeUp()})):J.position.y<20&&(J.position.set(0,50,0),J.velocity.set(0,0,0)),w.step(1/60,st,3);for(let{m:dt,b:Tt}of H)dt.position.copy(Tt.position),dt.quaternion.copy(Tt.quaternion),dt.visible=Tt.position.y>-14,Tt.position.y<-24&&(Tt.position.y=-24,Tt.velocity.set(0,0,0),Tt.sleep())}if(B.visible=!N,It=iu(It,Xt.q,1-Math.exp(-9*st)),xt==="hero"&&(It=Xt.q),xt==="show"||It>-1){let at=lc(It,-1,is.length-1),dt=Math.floor(at),Tt=ac(.3,.7,at-dt),zt=dt<0?Ct:R[dt].col,Ut=R[Math.min(dt+1,R.length-1)].col;d.copy(zt).lerp(Ut,Tt)}xt==="hero"&&It<=-1&&d.copy(Ct),m.ar.value=u.aspect,m.m.value.set(X.sx,X.sy),m.k.value=xt==="show"?1-ac(-.95,-.45,It):xt==="hero"?1-ac(-.95,-.45,Xt.q):1,f.visible=m.k.value>0,g.visible=x.visible=_.visible&&m.k.value>.02;let q=xt==="hero"?Xt.heroOut*3.6:9;for(let at of[_t,vt])at.material.opacity=xt==="hero"?1-ac(.25,.75,Xt.heroOut):0,at.userData.y??=0,at.position.x=X.sx*-.12;_t.visible=u.aspect>=.95&&xt==="hero",vt.visible=u.aspect<.95&&xt==="hero",u.position.x=X.sx*(a?0:.5),u.position.y=.5+X.sy*(a?0:.25),u.lookAt(0,-.05,0);let $=u.aspect>1.05;R.forEach((at,dt)=>{let Tt=It-dt,zt=xt==="show"&&Math.abs(Tt)<1.05;if(at.g.visible=zt,!zt||at.film)return;let Ut=Math.sign(Tt)*Math.pow(Math.abs(Tt),1.7)*(T*2+3.6),bt=$?1:Math.min(1,E/3.1)*.82;at.hero.scale.setScalar(at.c.scale*bt*($?1.1:1)),at.hero.position.set($?E*.4:0,($?-.1:T*.3)+Ut+Math.sin(wt*.9+dt)*.07,0);let rn=at.set;if(rn.flat?at.hero.rotation.set(.02,X.sx*.2-Tt*.9,0):at.hero.rotation.set((rn.pitch??.1)+X.sy*-.16+Tt*.3,-Tt*(rn.spin??2)+X.sx*.4+Math.sin(wt*.4)*(rn.sway??.12)+(at.c.id==="soknak"?-.62:0),at.c.tilt+Tt*.2),rn.tick(wt,Tt,X),at.P.forEach((te,He)=>{at.c.fx==="pins"?ft.set(0,wt*te.w,Math.sin(wt*te.w+He)*.16):ft.set(te.r[0]+wt*te.w*.6+Tt*2,te.r[1]+wt*te.w*.4,te.r[2]+Tt),nt.setFromEuler(ft);let $e=$?Math.hypot(te.x-0,te.y*.6)<1.9&&te.z>-1.4:0;Q.set(te.x+($?E*.32:0)+X.sx*-.25*te.k,te.y+Ut*te.k+Math.sin(wt*te.w+He)*.14,$e?te.z-3:te.z),C.compose(Q,nt,Mt.setScalar(te.s)),at.I.setMatrixAt(He,C)}),at.I.instanceMatrix.needsUpdate=!0,at.g.userData.phone){let te=at.g.userData.phone.userData,He=te.screens||["phone0","phone1","phone2","phone3"],$e=He[Math.floor(wt/2.4)%He.length];te.tick?.(wt),te.now!==$e&&(te.now=$e,te.screen.map=y[$e])}}),Xt.film&&xt==="show"&&!_.visible||l.render(c,u)}},R.forEach(k=>k.g.visible=!0),l.compile(c,u),R.forEach(k=>k.g.visible=!1),i(1),K(),ht}function hp(r){let t=h=>[...document.querySelectorAll(h)];document.addEventListener("error",h=>{let d=h.target;d.tagName!=="IMG"||(d._n=(d._n||0)+1)>3||setTimeout(()=>{d.removeAttribute("srcset"),d.src=d.src.split("?")[0]+"?r="+d._n},700*d._n)},!0);let e=t("video[controls]");e.forEach(h=>h.addEventListener("play",()=>e.forEach(d=>d!==h&&d.pause())));let n=new IntersectionObserver(h=>h.forEach(d=>{d.isIntersecting&&(d.target.classList.add("in"),n.unobserve(d.target))}),{rootMargin:"0px 0px -8% 0px"});t("[data-r]").forEach(h=>n.observe(h));let i=document.querySelector(".menu-btn");i?.addEventListener("click",()=>{let h=document.documentElement.classList.toggle("menu");i.setAttribute("aria-expanded",h),i.textContent=h?"Close":"Menu",h?r?.stop():r?.start()}),t(".menu a").forEach(h=>h.addEventListener("click",()=>{document.documentElement.classList.contains("menu")&&i.click()})),addEventListener("keydown",h=>{h.key==="Escape"&&document.documentElement.classList.contains("menu")&&i.click()});let s=t(".rows a");if(!s.length)return;let o=document.createElement("dialog");o.className="view",o.setAttribute("aria-label","Image viewer"),o.dataset.lenisPrevent="",o.innerHTML='<img alt=""><button class="p" aria-label="Previous image">\u2039</button><button class="n" aria-label="Next image">\u203A</button><button class="x" aria-label="Close">\xD7</button>',document.body.append(o);let a=o.querySelector("img"),l=0,c=h=>{l=(h+s.length)%s.length,a._n=0,a.src=s[l].href,a.alt=s[l].querySelector("img").alt};s.forEach((h,d)=>h.addEventListener("click",u=>{u.ctrlKey||u.metaKey||u.shiftKey||(u.preventDefault(),c(d),o.showModal(),r?.stop())})),o.addEventListener("click",h=>{let d=h.target.className;d==="p"?c(l-1):d==="n"?c(l+1):(h.target!==a||d==="x")&&o.close()}),o.addEventListener("keydown",h=>{h.key==="ArrowLeft"&&c(l-1),h.key==="ArrowRight"&&c(l+1)}),o.addEventListener("close",()=>{r?.start(),s[l].focus({preventScroll:!0})})}var up=(r,t=0,e=1)=>Math.min(e,Math.max(t,r));function dp(r,t,{base:e="",focus:n=.5,bg:i="#000",phoneHeight:s=1}={}){let o=r.getContext("2d"),a=innerWidth<800||navigator.connection?.saveData,l=t.n,c=Array(l).fill(null),h=new Map,d=new Set,u=0,p=0,g=-2,x=0,m=!1,f=()=>{let w=Math.min(devicePixelRatio,1.5);u=r.width=Math.max(1,Math.round(r.clientWidth*w)),p=r.height=Math.max(1,Math.round(r.clientHeight*w)),g=-2};f(),addEventListener("resize",f);let y=()=>{if(m)return;m=!0;let w=[],b=new Set;for(let T of[24,12,6,3,1])for(let S=0;S<l;S+=T)b.has(S)||(b.add(S),w.push(S));let E=async()=>{for(;w.length;){let T=0;for(let M=1;M<Math.min(w.length,40);M++)Math.abs(w[M]-x)<Math.abs(w[T]-x)-14&&(T=M);let S=w.splice(T,1)[0];try{let M=await fetch(`${e}m/${t.p}-${a?"s":"l"}-${String(S+1).padStart(3,"0")}.webp?${t.v}`);M.ok&&(c[S]=await M.blob(),g=-2)}catch{}}};for(let T=0;T<5;T++)E()},v=w=>{w<0||w>=l||!c[w]||h.has(w)||d.has(w)||d.size>3||(d.add(w),createImageBitmap(c[w]).then(b=>{if((w<x-4||w>x+10)&&h.size){b.close();return}h.set(w,b),g=-2}).catch(()=>{}).finally(()=>d.delete(w)))},_=(w,b)=>{for(let E=0;E<l;E++){if(b-E>=0&&w(b-E))return b-E;if(b+E<l&&w(b+E))return b+E}return-1};return{start:y,get ready(){return h.size>0},release(){h.forEach(w=>w.close()),h.clear(),g=-2},frame(w){y();let b=up(w)*(l-1),E=x=Math.floor(b),T=Math.round((b-E)*10)/10;for(let N of[...h.keys()])(N<E-3||N>E+8)&&h.size>3&&(h.get(N).close(),h.delete(N));v(_(N=>c[N],E));for(let N of[0,1,2,3,4,-1,5,6,-2])v(E+N);let S=_(N=>h.has(N),E),M=S===E&&T>0&&h.get(E+1),P=S+(M?T*.9:0);if(S<0||P===g)return;g=P;let F=h.get(S),B=F.width/F.height,G=p*(u/p<1?s:1),H=G*B;H<u&&(H=u,G=u/B),o.fillStyle=i,o.fillRect(0,0,u,p);let z=up(u*.5-H*n,u-H,0),K=u/p<1?0:(p-G)/2;o.drawImage(F,z,K,H,G),M&&(o.globalAlpha=T,o.drawImage(M,z,K,H,G),o.globalAlpha=1)}}}function fp(r,{calm:t=!1}={}){let e=r.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return{frame(){},pour(){},resize(){}};let n=(M,P)=>{let F=e.createShader(M);return e.shaderSource(F,P),e.compileShader(F),F},i=e.createProgram();e.attachShader(i,n(e.VERTEX_SHADER,"attribute vec4 a;uniform vec3 r;varying float k;void main(){k=a.w;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0.,1.);gl_PointSize=a.z*r.z;}")),e.attachShader(i,n(e.FRAGMENT_SHADER,"precision mediump float;varying float k;void main(){vec2 u=gl_PointCoord*2.-1.;float kind=fract(k)*4.,g=floor(k)*.7;float c=cos(g),s=sin(g);vec2 q=abs(mat2(c,-s,s,c)*u);float a;if(kind<1.)a=1.-smoothstep(.62,.74,length(u));else a=(1.-smoothstep(.2,.3,min(q.x,q.y)))*(1.-smoothstep(.8,.9,max(q.x,q.y)));vec3 col=kind>1.8?vec3(1.,.81,.14):vec3(1.);gl_FragColor=vec4(col*a,a);}")),e.linkProgram(i),e.useProgram(i);let s=e.getAttribLocation(i,"a"),o=e.getUniformLocation(i,"r");e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,4,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let a=0,l=0,c=1,h=0,d,u,p,g,x,m,f,y,v,_,w=0,b=-1,E=M=>l*(.66+.055*Math.sin(M/a*5.2+.6)+.03*Math.sin(M/a*11+2)),T=()=>{let M=r.clientWidth,P=r.clientHeight;if(!M||!P||M===a&&P===l)return;a=M,l=P,c=Math.min(devicePixelRatio,1.5),r.width=a*c,r.height=l*c,e.viewport(0,0,r.width,r.height);let F=a<800?11:Math.max(13,Math.sqrt(a*l*.36/5200)),B=[],G=Math.ceil(l*.34/(F*.88));for(let H=0;H<=G;H++)for(let z=H%2*F/2-F/2;z<a+F;z+=F){let K=E(z);B.push([z+(Math.random()-.5)*F*.3,K+(l-K)*H/G+(Math.random()-.5)*F*.3])}h=B.length,d=new Float32Array(h*4),[u,p,g,x,m,f,y,v]=Array.from({length:8},()=>new Float32Array(h)),_=new Uint8Array(h),B.forEach(([H,z],K)=>{m[K]=H,f[K]=z;let N=(z-E(H))/(l-E(H));y[K]=1-Math.min(1,N);let rt=Math.random()<.2;d[K*4+2]=F*(rt?.86:.62+Math.random()*.24),d[K*4+3]=Math.floor(Math.random()*9)+(rt?Math.random()<.22?.49:.3:.1)}),S(b<0&&!t)},S=(M=!0)=>{b=w;for(let P=0;P<h;P++)_[P]=M?0:2,g[P]=x[P]=0,u[P]=m[P],p[P]=f[P],v[P]=m[P]/a*1.25+y[P]*.75+Math.random()*.4,M&&(u[P]=m[P]-a*.16-Math.random()*70,p[P]=-20-Math.random()*l*.12,g[P]=a*.16,x[P]=60+Math.random()*120)};return T(),addEventListener("resize",T),{pour:S,resize:T,frame(M,P=-999,F=-999,B=0){if(!h)return T();w+=M;let G=w-b,H=Math.min(150,a*.2),z=H*H,K=l*2.6;for(let N=0;N<h;N++){let rt=N*4;if(!_[N]){if(G<v[N]){d[rt]=-99,d[rt+1]=-99;continue}_[N]=1}let yt=t?0:Math.sin(m[N]/a*7-w*1.1)*y[N]*l*.018+Math.sin(m[N]/a*3+w*.7)*y[N]*l*.014,_t=f[N]+yt;if(_[N]===1)x[N]+=K*M,g[N]+=((m[N]-u[N])*5-g[N])*Math.min(1,M*5),u[N]+=g[N]*M,p[N]+=x[N]*M,p[N]>=_t&&(p[N]=_t,x[N]*=-.16,_[N]=2);else{let vt=u[N]-P,kt=p[N]-F,Z=vt*vt+kt*kt;if(Z<z){let R=Math.sqrt(Z)||1,C=(1-R/H)*(3e3+B*90);g[N]+=vt/R*C*M,x[N]+=kt/R*C*M}g[N]+=(m[N]-u[N])*34*M,x[N]+=(_t-p[N])*34*M;let V=Math.exp(-6.5*M);g[N]*=V,x[N]*=V,u[N]+=g[N]*M,p[N]+=x[N]*M}d[rt]=u[N],d[rt+1]=p[N]}e.uniform3f(o,a,l,c),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bufferData(e.ARRAY_BUFFER,d,e.DYNAMIC_DRAW),e.drawArrays(e.POINTS,0,h)}}}var cn=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Rs=(r,t,e)=>(e=cn((e-r)/(t-r)),e*e*(3-2*e)),pp=(r,t,e)=>r+(t-r)*e,cc=[[0,9],[.5,14],[3,52],[4.6,80],[5.9,106],[6.2,110],[8.5,150],[9.2,160],[9.75,168]],YM=9.75,$M=r=>{for(let t=1;t<cc.length;t++)if(r<=cc[t][0]){let[e,n]=[cc[t-1],cc[t]];return pp(e[1],n[1],cn((r-e[0])/(n[0]-e[0])))}return 168},ZM={pen:[14,30,9.4,-24],hand:[88,46,8.6,14],apple:[8,66,8.8,-10],cmyk:[75,30,7.6,12],fan:[92,76,9.8,18],ruler:[25,18,9,-28],type:[78,83,8,-9],plane:[84,19,9.6,6],mug:[17,88,8.6,10],clap:[7,19,9.2,-12],layers:[96,25,8,8],bolt:[21,55,6.6,14],smile:[4,42,8.6,-8],dropper:[82,60,8,0],pill:[34,24,6.4,24],bottle:[28,86,8,-14],moon:[27,37,6.6,8],wand:[14,48,8,-6],undo:[69,88,6.4,12],wheel:[97,56,7,0]},jM=["pen","hand","apple","cmyk","fan","plane","clap","smile","bottle","bolt","pill","undo"],KM={pen:[14,31],hand:[87,64],apple:[13,79],cmyk:[50,17],fan:[84,82],plane:[24,20],clap:[82,21],smile:[89,51],bottle:[10,46],bolt:[66,78],pill:[12,60],undo:[34,86]};function mp(r,t=!1,{manual:e=!1,gems:n=null}={}){let i=(q,$=document)=>$.querySelector(q),s=(q,$=document)=>[...$.querySelectorAll(q)],o=document.documentElement,a=i(".en");if(!a)return{active:!1,frame(){}};let l=i(".ct",a),c=i(".fin",a),h=i(".ft",a),d=i(".kp",a),u=i(".jr",a),p=i(".top"),g=l.classList.contains("ct-night"),x=()=>innerWidth<=800;if(t||a.classList.add("en-on"),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&"empty"in h.dataset){let q=document.createElement("p");q.className="ft-dev",q.textContent="Add your email in src/contact.json",i(".ft-ask",h).append(q)}let m=i(".jr-run",a),f=i(".jr-stage",a),y=i(".tab",a),v=u&&i("canvas",y),_=u&&i(".tab-g",y),w=u?s(".cn",y):[],b=i(".jr-p",a),E=i(".fly",a),T=i(".jr-ui",a),S=u&&i(".jr-line b",a),M=u?s(".pls i",T):[],P=i(".jr-curve",a),F=v&&!t?dp(v,JSON.parse(v.dataset.strip),{base:v.dataset.base}):null,B=[],G=0,H=!1,z=0,K=()=>{if(!F)return;G=f.clientHeight;let q=innerWidth;B=s(".fl-w",E).map(($,at)=>{let dt=$.offsetLeft+$.offsetWidth/2,Tt=$.offsetTop+$.offsetHeight/2;return{el:$.lastElementChild,x:dt-q/2,y:Tt-G/2,k:.8+at*37%10/14}})},N=q=>{let $=m.getBoundingClientRect(),at=$.top<q*2.5&&$.bottom>-q*.5;if(H=!1,!at){F.ready&&($.top>q*4||$.bottom<-q*3)&&F.release();return}if(P){let un=cn((q*.95-u.getBoundingClientRect().top)/(q*.95));P.style.setProperty("--dr",(1-Rs(.12,.95,un)).toFixed(4))}let dt=-$.top,Tt=x(),zt=cn((dt+q*.42)/(q*1.42)),Ut=zt*zt*(3-2*zt),bt=Tt?.6:.47,rn=Math.pow(bt,1-Ut),te=innerWidth,He=Tt?0:-te*(.5-.47/2)+te*.055,$e=Tt?G*.13:-G*.17,Pn=1-Ut,Zn=Math.pow(Pn,1.9);y.style.transform=`perspective(${te*1.6}px) translate3d(${(He*Zn).toFixed(2)}px,${($e*Zn).toFixed(2)}px,0) scale(${rn.toFixed(5)}) rotateX(${(7*Pn).toFixed(3)}deg) rotateY(${(Tt?0:11*Pn).toFixed(3)}deg) rotateZ(${(-1.6*Pn).toFixed(3)}deg)`,_.style.opacity=Pn.toFixed(3),w.forEach(un=>un.style.scale=Pn.toFixed(4)),b.style.opacity=(1-Rs(.12,.5,Ut)).toFixed(3),b.style.transform=`translate3d(0,${(-Ut*160).toFixed(1)}px,0)`,H=Ut>.93;let yn=(dt-q)/q,Ze=yn<0?pp(1,9,cn((dt+q)/(q*2))):$M(yn);z=Ze,F.frame((Ze-1)/167);let hi=Ze>11&&Ze<54;if(E.classList.toggle("on",hi),hi){let un=Rs(12,19,Ze),Ln=Rs(17,40,Ze)*(Tt?.05:.16),ki=cn((Ze-27)/25);for(let je of B){let Ar=Math.pow(ki,1.7)*je.k,di=1/Math.max(.035,1-Ar*1.16),L=1+Ln*1.6,tt=je.x*(di*L-1),ct=je.y*(di*(1+Ln*1.2)-1)+(1-un)*46;je.el.style.opacity=(un*(1-Rs(7,16,di))).toFixed(3),je.el.style.transform=`translate3d(${tt.toFixed(1)}px,${ct.toFixed(1)}px,0) translate(-50%,-50%) scale(${(di/3).toFixed(4)})`}}T.style.opacity=(Rs(0,.4,yn)*(1-Rs(9.2,9.7,yn))*.9).toFixed(3),S.style.transform=`scaleY(${cn(yn/YM).toFixed(4)})`;let ui=yn*.5%1;M.forEach((un,Ln)=>{let ki=Ln%3-1,je=Ln<3?-1:1;un.style.transform=`translate3d(${(ki*ui*te*.09).toFixed(1)}px,${(je*ui*q*.09).toFixed(1)}px,0)`,un.style.opacity=Math.sin(ui*Math.PI).toFixed(3)})},rt=!1,yt=!1,_t=0,vt=!1,kt=0;if(F){let q=dt=>{dt>0?yt=!0:dt<0&&(yt=rt=!1)},$=()=>{yt=rt=!1},at=0;addEventListener("wheel",dt=>q(dt.deltaY),{passive:!0}),addEventListener("touchstart",dt=>{at=dt.touches[0].clientY,vt=!0},{passive:!0}),addEventListener("touchmove",dt=>{let Tt=dt.touches[0].clientY;Math.abs(Tt-at)>3&&(q(at-Tt),at=Tt)},{passive:!0});for(let dt of["touchend","touchcancel"])addEventListener(dt,()=>{vt=!1,kt=performance.now()+320},{passive:!0});addEventListener("keydown",dt=>{["ArrowUp","PageUp","Home","Escape","Tab"].includes(dt.key)||dt.key===" "&&dt.shiftKey?$():["ArrowDown","PageDown"," "].includes(dt.key)&&q(1)}),addEventListener("click",dt=>dt.target.closest?.("a,button")&&$(),!0),addEventListener("pointerdown",dt=>{dt.pointerType==="mouse"&&dt.clientX>document.documentElement.clientWidth-2&&$()})}let Z=(q,$)=>{let at=l.getBoundingClientRect().top,dt=at>2&&m.getBoundingClientRect().top<$*.12;if(rt=yt&&dt&&!vt&&performance.now()>kt,!rt){_t=0,!dt&&at<=2&&(yt=!1);return}let Tt=(z<50?.62:.88)*$*Math.min(1,.18+at/($*.7));_t+=(Tt-_t)*Math.min(1,q*2.2);let zt=Math.min(_t*q,at);r&&!r.isTouching&&!matchMedia("(pointer:coarse)").matches?r.scrollTo(Math.min(r.targetScroll+zt,scrollY+at),{lerp:.09,programmatic:!1}):scrollTo({top:scrollY+Math.max(1,Math.round(zt)),behavior:"instant"})};F&&(K(),addEventListener("resize",K),document.fonts?.ready.then(K));let V={x:-9999,y:-9999,vx:0,vy:0,sp:0,nx:0,ny:0};addEventListener("pointermove",q=>{q.pointerType==="touch"&&!U||(V.vx+=(q.clientX-V.x>900?0:q.clientX-V.x)*.4,V.vy+=(q.clientY-V.y>900?0:q.clientY-V.y)*.4,V.x=q.clientX,V.y=q.clientY,V.nx=q.clientX/innerWidth*2-1,V.ny=q.clientY/innerHeight*2-1)},{passive:!0}),document.addEventListener("pointerleave",()=>{V.x=V.y=-9999});let R=s(".lt",l).map(q=>({el:q,y:0,v:0,x:0,c:0})),C=null,nt={x:0,y:0,w:0,h:0},ft={x:0,y:0,w:0,h:0},Q=()=>{let q=l.getBoundingClientRect(),$=i(".ct-v",l).getBoundingClientRect();nt={x:$.left-q.left+$.width/2,y:$.top-q.top+$.height/2,w:$.width/2,h:$.height/2};let at=i(".ct-t p",l).getBoundingClientRect();ft={x:at.left-q.left+at.width/2,y:at.top-q.top+at.height/2,w:at.width/2+10,h:at.height/2+8},R.forEach(dt=>{let Tt=dt.el.parentElement.getBoundingClientRect();dt.x=Tt.left+dt.el.offsetLeft-dt.el.parentElement.offsetLeft+dt.el.offsetWidth/2,dt.c=Tt.top-q.top+Tt.height/2})},Mt=i("h2",l);Mt.addEventListener("pointerover",q=>{let $=q.target.closest(".lt");$&&(C=R.find(at=>at.el===$))}),Mt.addEventListener("pointerleave",()=>C=null);let Ct=(q,$)=>{let at=$*.055;for(let dt of R){let Tt=0;if(C&&Math.abs(dt.c-C.c)<10){let zt=(dt.x-C.x)/(at*2.2);Tt=-at*1.25*Math.exp(-zt*zt)}if(!Tt&&Math.abs(dt.y)<.05&&Math.abs(dt.v)<.5){dt.y&&(dt.y=dt.v=0,dt.el.style.transform="");continue}dt.v+=((Tt-dt.y)*190-dt.v*13)*q,dt.y+=dt.v*q,dt.el.style.transform=`translate3d(0,${dt.y.toFixed(2)}px,0) rotate(${(dt.y*.07).toFixed(2)}deg)`}},U=null,X=0,j=0,J=s(".st",l).map((q,$)=>{let[at,dt,Tt,zt]=ZM[q.dataset.n];return q.style.setProperty("--x",at),q.style.setProperty("--y",dt),{el:q,n:q.dataset.n,i:$,x:0,y:0,px:at,py:dt,w:Tt,r:zt,vx:0,vy:0,vr:0,ph:$*1.7,on:!0,R:50}}),et=q=>{let $=l.clientWidth,at=l.clientHeight;if(!q&&$===X&&Math.abs(at-j)<120)return;let dt=X||$,Tt=j||at;X=$,j=at;let zt=x();J.forEach(Ut=>{Ut.on=!zt||jM.includes(Ut.n),Ut.el.style.display=Ut.on?"":"none";let bt=zt&&KM[Ut.n]||[Ut.px,Ut.py],rn=zt?Ut.w*$*.0245:cn(Ut.w*$*.0118,84,230);Ut.R=rn*.42,Ut.el.style.setProperty("--w",rn.toFixed(0)+"px"),Ut.el.style.setProperty("--x",bt[0]),Ut.el.style.setProperty("--y",bt[1]),q?(Ut.x=bt[0]/100*$,Ut.y=bt[1]/100*at):(Ut.x*=$/dt,Ut.y*=at/Tt),t&&(Ut.el.style.transform=`rotate(${Ut.r}deg)`)}),Q()};J.forEach(q=>{if(!t){q.el.addEventListener("pointerdown",$=>{$.button||(U=q,q.gx=q.x-$.clientX,q.gy=q.y-$.clientY,V.x=$.clientX,V.y=$.clientY,V.vx=V.vy=0,q.el.setPointerCapture($.pointerId),$.pointerType==="mouse"&&$.preventDefault())});for(let $ of["pointerup","pointercancel","lostpointercapture"])q.el.addEventListener($,()=>{U===q&&(U=null,q.vx=cn(V.vx*34,-2200,2200),q.vy=cn(V.vy*34,-2200,2200),q.vr=cn(q.vx*.25,-260,260))})}});let W=(q,$,at,dt)=>{let Tt=V.x,zt=V.y-at,Ut=Math.min(1,V.sp/14);for(let bt of J){if(!bt.on)continue;if(bt===U){let te=V.x+bt.gx,He=V.y+bt.gy;bt.vx=(te-bt.x)/q,bt.vy=(He-bt.y)/q,bt.x=te,bt.y=He,bt.vr=cn(bt.vx*.05,-60,60)}else{bt.vx+=Math.cos($*.23+bt.ph)*7*q*4,bt.vy+=Math.sin($*.19+bt.ph*1.3)*7*q*4;let te=bt.x-Tt,He=bt.y-zt,$e=Math.hypot(te,He)||1,Pn=bt.R+70;if($e<Pn&&!U){let L=(1-$e/Pn)*(500+Ut*3600);bt.vx+=(te/$e*L+V.vx*Ut*40)*q,bt.vy+=(He/$e*L+V.vy*Ut*40)*q,bt.vr+=te/$e*Ut*320*q}let Zn=bt.x-nt.x,yn=bt.y-nt.y,Ze=nt.w+bt.R*1.12-Math.abs(Zn),hi=nt.h+bt.R*1.05-Math.abs(yn);if(Ze>0&&hi>0&&nt.w&&(Ze<hi*1.6||yn>0?bt.vx+=Math.sign(Zn||1)*Math.min(Ze,130)*7*q:bt.vy+=Math.sign(yn)*Math.min(hi,130)*7*q),ft.w){let L=bt.x-ft.x,tt=ft.w+bt.R-Math.abs(L),ct=ft.h+bt.R-Math.abs(bt.y-ft.y);tt>0&&ct>0&&(bt.vx+=Math.sign(L||1)*Math.min(tt,130)*7*q)}let ui=bt.x-X*.5,un=bt.y-j*.3,Ln=Math.hypot(ui,un)||1,ki=j*.14+bt.R;if(Ln<ki){let L=(ki-Ln)*7*q;bt.vx+=ui/Ln*L,bt.vy+=un/Ln*L}for(let L of J){if(L.i<=bt.i||!L.on)continue;let tt=bt.x-L.x,ct=bt.y-L.y,pt=bt.R+L.R,ot=tt*tt+ct*ct;if(ot<pt*pt&&ot>.01){let Rt=Math.sqrt(ot),Lt=(1-Rt/pt)*560*q;bt.vx+=tt/Rt*Lt,bt.vy+=ct/Rt*Lt,L!==U&&(L.vx-=tt/Rt*Lt,L.vy-=ct/Rt*Lt)}}let je=bt.R*.35;bt.x<je&&(bt.vx+=(je-bt.x)*9*q),bt.x>X-je&&(bt.vx-=(bt.x-X+je)*9*q);{let L=(X<=800?122:74)+bt.R;bt.y<L&&(bt.vy+=(L-bt.y)*7*q)}bt.y>j-je&&(bt.vy-=(bt.y-j+je)*9*q);let Ar=Math.hypot(bt.vx,bt.vy),di=Math.exp(-(Ar>90?1.5:.5)*q);bt.vx*=di,bt.vy*=di,bt.vr*=Math.exp(-.8*q),bt.x+=bt.vx*q,bt.y+=bt.vy*q}bt.r+=(bt.vr+Math.sin($*.3+bt.ph)*5)*q;let rn=(1-dt)*(140+bt.i%5*90);bt.el.style.transform=`translate3d(${bt.x.toFixed(1)}px,${(bt.y+rn).toFixed(1)}px,0) rotateY(${(Math.sin($*.5+bt.ph)*30).toFixed(1)}deg) rotateX(${(Math.cos($*.41+bt.ph*2)*20).toFixed(1)}deg) rotate(${bt.r.toFixed(1)}deg)`}},D=i(".ct-gl",l),ut=i(".mk",l),At=null,Vt=!1,O=!1,A=()=>{if(!Vt){Vt=!0;try{At=g?n?.(D,{calm:t}):fp(D,{calm:t})}catch(q){console.warn("no 3D for the ending",q)}}};t||addEventListener("load",()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{A(),At?.frame(.016,0,0,.5)}),3500)),et(!0),document.fonts?.ready.then(Q),addEventListener("resize",()=>{et(),requestAnimationFrame(Q)});let it=(q,$,at)=>{let dt=l.getBoundingClientRect(),Tt=h.getBoundingClientRect().top;dt.top<at*1.6&&dt.bottom>-at&&A();let zt=dt.top<at&&Tt>0;if(l.classList.toggle("live",zt),!zt){dt.top>at*1.2&&(O=!1,l.classList.remove("arr"));return}let Ut=cn(1-dt.top/at),bt=Ut*Ut*(3-2*Ut);Ut>.72&&l.classList.add("arr"),Ct(q,at),g?(W(q,$,dt.top,bt),ut&&(ut.style.transform=`translate3d(${(-V.nx*(V.x<-999?0:7)).toFixed(1)}px,${((1-bt)*at*.26).toFixed(1)}px,0)`),At?.frame(q,V.x<-999?0:V.nx,V.x<-999?0:V.ny,Ut)):At&&(!O&&Ut>.45&&(O=!0,At.pour()),O&&At.frame(q,V.x,V.y-dt.top,V.sp))},lt=0,xt=0,ht=!1,Nt=0,Et=0,Dt=!1,Bt=null,wt=()=>scrollY+innerHeight>=o.scrollHeight-3,Pt=()=>!t&&!Dt&&ht&&!o.classList.contains("menu")&&!document.querySelector("dialog[open]"),$t=q=>{Et=performance.now(),lt=cn(lt+q),lt>=1&&!Dt&&(Dt=!0,d.style.setProperty("--k",1),setTimeout(()=>{location.href=d.href},160))};addEventListener("wheel",q=>{if(!(q.ctrlKey||q.shiftKey)){if(ht||(Nt=performance.now()),q.deltaY<0){lt=0;return}if(Pt()){let $=q.deltaY*(q.deltaMode===1?33:1);$>6&&$t(Math.min($,110)/1050)}}},{passive:!0}),addEventListener("touchstart",q=>{Bt=q.touches.length===1?q.touches[0].clientY:null},{passive:!0}),addEventListener("touchmove",q=>{if(Bt===null)return;let $=q.touches[0].clientY,at=Bt-$;Bt=$,ht||(Nt=performance.now()),at<-2?lt=0:Pt()&&at>0&&$t(Math.min(at,30)/430)},{passive:!0}),addEventListener("touchend",()=>Bt=null,{passive:!0}),addEventListener("pageshow",q=>{q.persisted&&(Dt=ht=!1,lt=xt=0,d.style.setProperty("--k",0))});let Wt=q=>{let $=performance.now();wt()?(!ht&&!Nt&&(Nt=$),!ht&&$-Nt>260&&(ht=!0)):(ht=!1,Nt=0,Dt||(lt=0)),!Dt&&lt&&$-Et>420&&(lt=Math.max(0,lt-q*1.3)),Math.abs(lt-xt)>5e-4&&(xt+=(lt-xt)*(1-Math.exp(-12*q)),d.style.setProperty("--k",xt.toFixed(4)))},It=scrollY,Xt=!1,k={active:!1,frame:null},st=()=>{let q=a.getBoundingClientRect().top,$=scrollY;if(k.active=q<=44,p?.classList.toggle("ed",k.active),!k.active||!p){It=$;return}let at=Ut=>{let bt=Ut?.getBoundingClientRect();return bt&&bt.top<=44&&bt.bottom>44},dt=at(h)||at(u)&&!H,Tt=at(u)&&H&&z>105.5&&z<112.5;!dt||$<It-2?Xt=!1:$>It+2&&(Xt=!0),It=$,p.classList.toggle("away",Xt),p.classList.toggle("solid",dt&&!Xt),p.classList.toggle("on-lt",dt||Tt);let zt=dt||Tt?"#161616":"#ffffff";o.style.getPropertyValue("--fg")!==zt&&o.style.setProperty("--fg",zt)},gt=performance.now(),St=0;if(k.frame=q=>{let $=cn((q-gt)/1e3,.001,.05);gt=q;let at=innerHeight;if(a.getBoundingClientRect().top>at*2.6){k.active=!1;return}St+=$,V.x<-999?V.sp=0:V.sp=Math.hypot(V.vx,V.vy);let Tt=Math.exp(-14*$);F&&(N(at),Z($,at)),t||it($,St,at),Wt($),st(),V.vx*=Tt,V.vy*=Tt},t){A(),At?.pour?.(!1);let q=()=>{et(!0),At?.resize(),At?.frame(.016)};q(),addEventListener("resize",q)}if(!e){let q=$=>{k.frame($),requestAnimationFrame(q)};requestAnimationFrame(q)}return k}var Fe=(r=>()=>(r=r*16807%2147483647)/2147483647)(4021),li=(r,t,e)=>r+(t-r)*e;function gp(r,{calm:t=!1}={}){let e=innerWidth<800,n=e?34:74,i=new gr({canvas:r,antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.setClearColor("#000");let s=new wi,o=new Ge(38,1,.1,60);o.position.z=12;let a=new Ei([[0,-.92],[.5,-.42],[1,.12],[1,.2],[.8,.4],[.56,.5],[0,.5]].map(N=>new mt(...N)),9).toNonIndexed(),l=new oo(1,0);l.scale(.6,1.05,.6);let c=new Ue({side:Ce,vertexShader:"varying vec3 p,o;varying float s;void main(){o=position;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);p=q.xyz;s=float(gl_InstanceID);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 p,o;varying float s;
    float L(vec3 d){return smoothstep(.95,1.,abs(sin(d.x*4.3+d.y*2.6+s)))*.65+smoothstep(.93,1.,sin(d.y*7.-d.z*4.+s*2.))*1.1+pow(max(dot(d,normalize(vec3(.35,.8,.5))),0.),22.)*2.6+pow(max(dot(d,normalize(vec3(-.8,.1,.55))),0.),30.)*1.7;}
    void main(){vec3 v=normalize(p),n=normalize(cross(dFdx(p),dFdy(p)));float f=pow(1.-abs(dot(v,n)),2.6);vec3 c;
      for(int i=0;i<3;i++){vec3 r=refract(v,n,1./(1.6+float(i)*.11));vec3 k=floor(r*2.2+o*2.1+s)+.5;r=reflect(r,normalize(fract(sin(k*vec3(12.9,78.2,37.7)+k.yzx*4.1)*43.7)-.5));c[i]=L(r)+L(reflect(r,n))*.5;}c=c*c*1.25;
      vec3 tint=.55+.45*cos(6.283*(f*1.3+n.x*.5+vec3(0.,.33,.67)+s*.13));vec3 o=c*mix(vec3(1.),tint*1.7,.55)+tint*tint*f*.8+vec3(L(reflect(v,n)))*(.1+f*1.2)+vec3(.012,.01,.03);
      float fog=smoothstep(-27.,-7.,p.z);gl_FragColor=vec4(o*fog*fog,1.);
      #include <colorspace_fragment>
    }`}),h=[[a,Math.ceil(n*.7)],[l,n-Math.ceil(n*.7)]].map(([N,rt])=>{let yt=new an(N,c,rt);return yt.frustumCulled=!1,s.add(yt),yt}),d=Array.from({length:n},(N,rt)=>{let yt=rt%6===0;return{x:(Fe()-.5)*2,y:(Fe()-.5)*2,z:yt?li(-1,3,Fe()):li(-15,-1,Fe()),s:yt?li(.3,.5,Fe()):li(.26,.7,Fe()),a:Fe()*6,b:Fe()*6,w:li(.12,.5,Fe())*(Fe()<.5?-1:1),v:li(.12,.34,Fe()),k:Fe()*9}}),u=new fe,p=new Float32Array(n*3),g=new Float32Array(n);u.setAttribute("position",new Pe(p,3)),u.setAttribute("a",new Pe(g,1));let x={h:{value:800}},m=new fs(u,new Ue({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ri,uniforms:x,vertexShader:"attribute float a;uniform float h;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=a<.02?0.:h*(1.6+a*4.6)/-q.z;}",fragmentShader:"varying float v;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u),e=smoothstep(1.,.2,d);float x=exp(-abs(u.y)*70.)*exp(-abs(u.x)*3.2),y=exp(-abs(u.x)*80.)*exp(-abs(u.y)*5.),c=exp(-d*15.)*1.5;vec3 r=.7+.3*cos(6.283*(abs(u.x)*1.1+vec3(0.,.33,.67)));gl_FragColor=vec4((r*(x*.8+y*.6)+c+exp(-d*5.)*.09)*e*v,1.);}"}));m.frustumCulled=!1,s.add(m);let f=new fe;f.setAttribute("position",new Pe(new Float32Array([-.6,-.5,0,.7,-.25,0,-.1,.8,0]),3));let y=e?26:54,v=new an(f,new Te({side:Ce,transparent:!0,opacity:.62,blending:Ri,depthWrite:!1}),y),_=["#2447ff","#0f1f8c","#5b7bff","#0a1140","#1b2fb8"].map(N=>new qt(N)),w=Array.from({length:y},(N,rt)=>(v.setColorAt(rt,_[rt%5]),{x:(Fe()-.5)*2.3,y:Fe()*2.4,z:li(-6,5,Fe()),s:li(.14,.75,Fe()),sy:li(.4,1.5,Fe()),r:[Fe()*6,Fe()*6,Fe()*6],w:li(1,4,Fe())}));v.frustumCulled=!1,s.add(v);let b=0,E=0,T=()=>{let N=r.clientWidth,rt=r.clientHeight;!N||!rt||N===b&&rt===E||(b=N,E=rt,i.setSize(N,rt,!1),o.aspect=N/rt,o.updateProjectionMatrix(),x.h.value=rt*i.getPixelRatio()*.55)};T(),addEventListener("resize",T);let S=new se,M=new Se,P=new Be,F=new Y,B=new Y,G=N=>Math.tan(o.fov*Math.PI/360)*(o.position.z-N),H=0,z=0,K=0;return{resize:T,frame(N,rt=0,yt=0,_t=1){H+=t?0:N;let vt=1-Math.exp(-3*N);z+=(rt-z)*vt,K+=(yt-K)*vt,o.position.x=z*.8,o.position.y=-K*.5,o.lookAt(0,0,-4);let kt=[0,0];d.forEach((Z,V)=>{let R=G(Z.z)*1.2,C=R*o.aspect,nt=((Z.y*R+H*Z.v+R)%(2*R)+2*R)%(2*R)-R;F.set(Z.x*C+Math.sin(H*.2+Z.k)*.4,nt,Z.z),P.set(Z.a+H*Z.w,Z.b+H*Z.w*1.4,Math.sin(H*.3+Z.k)*.5),M.setFromEuler(P),S.compose(F,M,B.setScalar(Z.s));let ft=V<h[0].count?0:1;h[ft].setMatrixAt(kt[ft]++,S),F.toArray(p,V*3),g[V]=Math.pow(Math.abs(Math.sin(H*Z.w*1.7+Z.k)),14)*(Z.z<-9?.45:1)*(Z.z>1?.45:.9)}),h.forEach(Z=>Z.instanceMatrix.needsUpdate=!0),u.attributes.position.needsUpdate=u.attributes.a.needsUpdate=!0,v.visible=_t<1,v.visible&&w.forEach((Z,V)=>{let R=G(Z.z),C=_t*Z.w;F.set(Z.x*R*o.aspect*(.6+_t*.6),R*(Z.y+.2-_t*(2.6+Z.w*.55)),Z.z),P.set(Z.r[0]+C*2,Z.r[1]+C*1.4,Z.r[2]+C),M.setFromEuler(P),S.compose(F,M,B.set(Z.s,Z.s*Z.sy,1)),v.setMatrixAt(V,S)}),v.instanceMatrix.needsUpdate=!0,i.render(s,o)}}}var Sr=null,oe=(r,t=document)=>t.querySelector(r),sn=(r,t=document)=>[...t.querySelectorAll(r)],In=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),hn=matchMedia("(prefers-reduced-motion: reduce)").matches,Lo=document.documentElement,ci=hn?null:new Ru({lerp:.09,wheelMultiplier:1,anchors:{offset:0}});hp(ci);var ru=mp(ci,hn,{manual:!0,gems:gp}),jE=oe("#top"),JM=oe("#show"),yp=oe("#sheet"),QM=sn(".cap"),ou=oe(".tag"),gn=null,Tr=oe(".say p");Tr&&(Tr.innerHTML=Tr.textContent.trim().split(/\s+/).map(r=>`<span>${r}</span>`).join(" "));var au=Tr?sn("span",Tr):[],Cs=oe(".rail"),No=oe(".strip"),vu=()=>{Cs&&(matchMedia("(min-width:801px)").matches&&!hn?(Cs.style.height=innerHeight+No.scrollWidth-innerWidth+"px",Cs.classList.add("pin")):(Cs.style.height="",Cs.classList.remove("pin"),No.style.transform=""))};vu();addEventListener("resize",vu);addEventListener("load",vu);var zi=oe(".wall"),Oi=sn(".row",zi).map(r=>({el:r,run:r.firstElementChild,dir:+r.dataset.dir,x:0,v:0,w:1,hold:!1,drag:null,seen:!1}));if(zi){let r=JSON.parse(oe("#posts").textContent),t=0,e=()=>Oi.forEach(f=>{f.w=f.run.firstElementChild.offsetWidth,f.dir>0&&!f.x&&(f.x=-f.w*.5)});e(),addEventListener("resize",e);let n=new IntersectionObserver(f=>f.forEach(y=>{let v=Oi.find(_=>_.el===y.target);v.seen=y.isIntersecting,y.isIntersecting&&e()}),{rootMargin:"100px"});Oi.forEach(f=>n.observe(f.el));let i=new IntersectionObserver(f=>{f.some(y=>y.isIntersecting)&&(i.disconnect(),sn("img[loading=lazy]",zi).forEach(y=>y.loading="eager"))},{rootMargin:"1400px"});i.observe(zi);let s=f=>{let y=f.getBoundingClientRect();f.style.setProperty("--ox",y.left<y.width*.45?"0%":innerWidth-y.right<y.width*.45?"100%":"50%"),f.style.setProperty("--oy",f.closest(".row")===Oi[0].el?"25%":f.closest(".row")===Oi.at(-1).el?"88%":"50%"),sn(".b[data-src]",f).forEach(_=>{_.src=_.dataset.src,_.removeAttribute("data-src")}),f.classList.add("up"),zi.classList.add("busy");let v=f.querySelector("video");v&&!hn&&(v.src||(v.src=v.dataset.src),v.play().then(()=>f.classList.contains("up")&&v.classList.add("go")).catch(()=>{}))},o=f=>{f.classList.remove("up");let y=f.querySelector("video");y&&(y.pause(),y.classList.remove("go")),oe(".tile.up",zi)||zi.classList.remove("busy")};sn(".tile",zi).forEach(f=>{f.addEventListener("pointerenter",y=>y.pointerType==="mouse"&&s(f)),f.addEventListener("pointerleave",()=>o(f)),f.addEventListener("click",()=>{t<9&&m(+f.dataset.p,f)})}),Oi.forEach(f=>{f.el.addEventListener("pointerenter",y=>{y.pointerType==="mouse"&&(f.hold=!0)}),f.el.addEventListener("pointerleave",()=>f.hold=!1),f.el.addEventListener("focusin",y=>{y.target.matches(":focus-visible")&&(f.hold=!0,f.el.scrollLeft=0,f.x=Math.min(0,-y.target.offsetLeft+innerWidth*.3))}),f.el.addEventListener("focusout",()=>f.hold=!1),f.el.addEventListener("pointerdown",y=>{f.drag=y.clientX,t=0})}),addEventListener("pointermove",f=>Oi.forEach(y=>{if(y.drag===null)return;let v=f.clientX-y.drag;y.drag=f.clientX,t+=Math.abs(v),y.x+=v,y.v=v}),{passive:!0});for(let f of["pointerup","pointercancel"])addEventListener(f,()=>Oi.forEach(y=>y.drag=null));let a=document.createElement("dialog");a.className="pv",a.setAttribute("aria-label","Post"),a.innerHTML='<div class="pvs" data-lenis-prevent></div><button type="button" class="pvx">Close</button><div class="pvb"><b></b><span></span><button type="button" class="pp" aria-label="Previous slide">\u2190</button><button type="button" class="pn" aria-label="Next slide">\u2192</button><a>Open the project</a></div>',document.body.append(a);let l=oe(".pvs",a),c=oe(".pvb span",a),h=oe(".pp",a),d=oe(".pn",a),u=0,p=null,g=()=>{let f=[...l.children],y=l.scrollLeft+l.clientWidth/2;u=f.reduce((v,_,w)=>Math.abs(_.offsetLeft+_.offsetWidth/2-y)<Math.abs(f[v].offsetLeft+f[v].offsetWidth/2-y)?w:v,0),c.textContent=f.length>1?`${u+1} of ${f.length}`:"",h.disabled=!u,d.disabled=u===f.length-1},x=f=>{let y=l.children[f];y&&l.scrollTo({left:y.offsetLeft+y.offsetWidth/2-l.clientWidth/2,behavior:hn?"auto":"smooth"})},m=(f,y)=>{let v=r[f];p=y,l.innerHTML="",v.s.forEach((E,T)=>{let S=document.createElement("figure");S.style.cssText=`--r:${E.w/E.h};--i:${T};background-image:url("${E.l}")`;let M=document.createElement(E.v?"video":"img");E.v?(M.src=E.v,M.controls=!0,M.playsInline=!0,M.loop=!0,M.poster=E.f,M.setAttribute("aria-label",E.a)):(M.src=E.f,M.alt=E.a),S.append(M),l.append(S)}),oe("b",a).textContent=v.t;let _=oe(".pvb a",a);_.href=v.u;let w=v.s.length<2;h.hidden=d.hidden=w,a.classList.add("pre"),a.showModal(),ci?.stop();let b=l.firstChild.offsetWidth;l.style.setProperty("--pw",b+"px"),l.scrollLeft=0,requestAnimationFrame(()=>requestAnimationFrame(()=>{a.classList.remove("pre"),g()})),oe("video",l)?.play().catch(()=>{})};l.addEventListener("scroll",g,{passive:!0}),h.onclick=()=>x(u-1),d.onclick=()=>x(u+1),oe(".pvx",a).onclick=()=>a.close(),l.addEventListener("click",f=>{f.target===l&&a.close()}),a.addEventListener("keydown",f=>{f.key==="ArrowRight"&&(f.preventDefault(),x(u+1)),f.key==="ArrowLeft"&&(f.preventDefault(),x(u-1))}),a.addEventListener("close",()=>{sn("video",l).forEach(f=>f.pause()),l.innerHTML="",ci?.start(),p?.focus({preventScroll:!0})})}var du=oe(".webs"),uc=oe(".wstage"),dc=sn(".web"),tb=sn(".wbig span"),eb=sn(".wdots li"),xp=-1,lu=0,cu=0,Tp=0,Ap=0;du&&(uc.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&(Tp=r.clientX/innerWidth*2-1,Ap=r.clientY/innerHeight*2-1)},{passive:!0}),dc.forEach(r=>{let t=oe(".xr",r),e=oe(".xb",r);if(!t)return;let n=oe("video",r),i=()=>t.clientWidth*.17,s=()=>sn("img",t).forEach(c=>{c.src||(c.src=c.dataset.src)}),o=!1;r._load=s;let a=c=>{let h=t.getBoundingClientRect();t.style.setProperty("--lx",(c.clientX-h.left)/h.width*100+"%"),t.style.setProperty("--ly",(c.clientY-h.top)/h.height*100+"%")},l=()=>{o||(t.classList.remove("lit"),t.style.setProperty("--lr","0px"),r.classList.contains("on")&&!hn&&n.play().catch(()=>{}))};t.addEventListener("pointerenter",c=>{c.pointerType!=="mouse"||o||(s(),a(c),n.pause(),t.classList.add("lit"),t.style.setProperty("--lr",i()+"px"))}),t.addEventListener("pointermove",c=>{o||a(c)}),t.addEventListener("pointerleave",l),e.addEventListener("click",()=>{o=!o,s(),e.setAttribute("aria-pressed",o),e.textContent=o?"See the design":"See the build",o?(n.pause(),t.classList.add("lit"),t.style.setProperty("--lx","50%"),t.style.setProperty("--ly","50%"),requestAnimationFrame(()=>t.style.setProperty("--lr",t.clientWidth*.65+"px"))):l()}),r._reset=()=>{o&&(o=!1,e.setAttribute("aria-pressed",!1),e.textContent="See the build"),t.classList.remove("lit"),t.style.setProperty("--lr","0px")}}));var vp=r=>{r!==xp&&(xp=r,dc.forEach((t,e)=>{let n=oe("video",t),i=e===r;t.classList.toggle("on",i),eb[e].classList.toggle("on",i),i?(t._load?.(),n.src||(n.src=n.dataset.src),hn||n.play().catch(()=>{}),uc.style.background=t.dataset.c):(n.pause(),t._reset?.())}))},fu=oe(".reel"),nb=oe(".reel-box"),wr=oe(".reel-box video");wr&&!hn&&new IntersectionObserver(([r])=>{r.isIntersecting?(wr.src||(wr.src=wr.dataset.src),wr.play().catch(()=>{})):wr.pause()},{rootMargin:"30%"}).observe(fu);var ib=new IntersectionObserver(r=>r.forEach(({target:t,isIntersecting:e})=>{e&&!hn?(t.src||(t.src=t.dataset.src),t.play().catch(()=>{})):t.pause()}),{rootMargin:"120px"});sn(".motion video").forEach(r=>{ib.observe(r),r.addEventListener("ended",()=>setTimeout(()=>{let t=r.getBoundingClientRect();t.bottom>0&&t.top<innerHeight&&(r.currentTime=0,r.play().catch(()=>{}))},2600))});var _p=oe(".cine"),fc=sn(".fr"),Mp=-1,Fo=null,bp=r=>{r!==Mp&&(Mp=r,fc.forEach((t,e)=>{let n=t.querySelector("video"),i=e===r;t.classList.toggle("on",i),i?(n.src||(n.src=n.dataset.src),n.muted=Fo!==e,n.play().catch(()=>{})):(n.pause(),n.muted=!0,t.querySelector(".snd").textContent="Play with sound")}),Fo!==r&&(Fo=null))};fc.forEach((r,t)=>r.querySelector(".snd").addEventListener("click",e=>{let n=r.querySelector("video");n.muted?(n.muted=!1,n.currentTime=0,Fo=t,e.target.textContent="Mute",n.play()):(n.muted=!0,Fo=null,e.target.textContent="Play with sound")}));var sb=sn(".lane"),wp=oe(".phones"),Er=oe(".peek"),Rp=sn(".idx a"),hc=0,hu=0,pu=0,Cp=0,mu=!1;Er&&matchMedia("(hover:hover)").matches&&(Rp.forEach(r=>r.addEventListener("pointerenter",()=>{mu=!0,Er.style.backgroundImage=`url("${r.dataset.img}")`,Er.classList.add("on")})),oe(".idx").addEventListener("pointerleave",()=>{mu=!1,Er.classList.remove("on")}),addEventListener("pointermove",r=>{pu=r.clientX,Cp=r.clientY},{passive:!0}));var Sp=sn(".tabs button");Sp.forEach(r=>r.addEventListener("click",()=>{Sp.forEach(t=>t.setAttribute("aria-pressed",t===r)),Rp.forEach(t=>t.parentElement.hidden=r.dataset.s!=="all"&&t.dataset.s!==r.dataset.s),ci?.resize()}));var gu="",rb=r=>{r!==gu&&(gu=r,Lo.style.setProperty("--fg",r))},Ep=oe(".top"),uu=0,Po=!1,Ip=r=>{ci?.raf(r),ru.frame(r);let t=innerHeight,e=scrollY;if(!ru.active){let n=yp.getBoundingClientRect(),i=n.top<70&&n.bottom>90;i?e>uu+3?Po=!0:e<uu-3&&(Po=!1):Po=!1,uu=e,Ep.classList.toggle("away",Po),Ep.classList.toggle("solid",i&&!Po)}if(gn){let n=JM.getBoundingClientRect(),i=is.length,s=(n.height-t)/(i-1),o=n.top>0?-n.top/t:Math.min(i-1,-n.top/s),a=yp.getBoundingClientRect();if(gn.state.heroOut=In(e/t),gn.state.q=o,gn.state.cover=a.top<=0,Sr){let c=gn.state.sq=(gn.state.sq??o)+(o-(gn.state.sq??o))*.16,h=Math.round(c);Sr.frame(c,o>-.75&&a.top>-t*.1),gn.state.film=Sr.has(is[In(h,0,i-1)].id)&&Sr.ready(h)&&Math.abs(c-h)<.4&&c>-.4}let l=Math.round(o);QM.forEach((c,h)=>{let d=o-h;c.classList.toggle("on",Math.abs(d)<.36&&n.top<t*.4),c.style.setProperty("--t",d.toFixed(3))}),ru.active?gu="":rb(a.top<60?document.elementFromPoint(innerWidth/2,40)?.closest(".ink")?"#fff":"#161616":o<-.5?"#ffffff":is[In(l,0,i-1)].fg),gn.frame(r)}if(au.length){let n=Tr.getBoundingClientRect(),i=In((t*.86-n.top)/(n.height+t*.4))*au.length;au.forEach((s,o)=>s.style.opacity=In(i-o,.14,1))}if(Cs?.classList.contains("pin")){let n=Cs.getBoundingClientRect(),i=In(-n.top/(n.height-t)),s=-i*(No.scrollWidth-innerWidth),o=ci?In(ci.velocity*.09,-7,7):0;No.style.transform=`translate3d(${s}px,0,0)`,No.style.setProperty("--sk",o.toFixed(2)+"deg")}if(zi)for(let n of Oi){if(!n.seen)continue;let i=n.hold||n.drag!==null||hn?0:n.dir*.55;n.v*=.93,n.x+=i+(n.drag===null?n.v:0)+(ci&&!n.hold?ci.velocity*.1*n.dir:0),n.x=(n.x%n.w-n.w)%n.w,n.run.style.transform=`translate3d(${n.x.toFixed(2)}px,0,0)`}if(du&&!hn){let n=du.getBoundingClientRect();if(n.top<t&&n.bottom>0){let i=In(-n.top/(n.height-t))*(dc.length-1),s=Math.round(i),o=s+Math.sign(i-s)*Math.pow(Math.abs(i-s)*2,2.6)/2;lu+=(Tp-lu)*.08,cu+=(Ap-cu)*.08,uc.style.setProperty("--rx",lu.toFixed(4)),uc.style.setProperty("--ry",cu.toFixed(4)),dc.forEach((a,l)=>{let c=In(l-o,-1.1,1.1),h=a.style;a.classList.toggle("near",Math.abs(c)<1),h.setProperty("--d",c.toFixed(4)),h.setProperty("--a",Math.abs(c).toFixed(4)),h.zIndex=10+l,tb[l].style.setProperty("--d",c.toFixed(4))}),vp(n.top<t*.7&&n.bottom>t*.3?s:-1)}else vp(-1)}if(_p&&!hn){let n=_p.getBoundingClientRect();if(n.top<t&&n.bottom>0){let i=In(-n.top/(n.height-t))*(fc.length-1),s=Math.round(i),o=s+Math.sign(i-s)*Math.pow(Math.abs(i-s)*2,2.2)/2;fc.forEach((a,l)=>{let c=In(l-o,-2.4,2.4);a.style.setProperty("--d",c.toFixed(4)),a.style.setProperty("--a",Math.abs(c).toFixed(4)),a.style.zIndex=20-Math.round(Math.abs(c)*8)}),bp(n.top<t*.6&&n.bottom>t*.4?s:-1)}else bp(-1)}if(wp){let n=wp.getBoundingClientRect();if(n.top<t&&n.bottom>0){let i=(t-n.top)/(t+n.height);sb.forEach(s=>{let o=s.scrollHeight-n.height*.72;s.style.transform=`translate3d(0,${(s.dataset.lane>0?-i:-(1-i))*Math.max(0,o)}px,0)`})}}if(fu&&!hn){let n=fu.getBoundingClientRect(),i=In(-n.top/(n.height-t)*1.25),s=i*i*(3-2*i);nb.style.setProperty("--p",s.toFixed(4))}Er&&(hc+=(pu-hc)*.14,hu+=(Cp-hu)*.14,Er.style.transform=`translate3d(${hc}px,${hu}px,0) translate(-50%,-50%) rotate(${In((pu-hc)*.06,-9,9)}deg) scale(${mu?1:.6})`),requestAnimationFrame(Ip)};requestAnimationFrame(Ip);Lo.classList.add("js");var yu=oe(".load"),xu=JSON.parse(oe("#fm")?.dataset.films||"{}");Object.keys(xu).length&&(Sr=_u(oe("#fm"),xu,is,{calm:hn}),Sr.preload(0));try{gn=await cp(oe("#gl"),{base:document.body.dataset.base||"",films:xu,onProgress:r=>yu&&yu.style.setProperty("--l",r)}),gn.onHover=r=>{ou.textContent=r?`Open ${r.name}`:"",ou.classList.toggle("on",!!r),Lo.classList.toggle("over",!!r)},gn.onOpen=r=>{location.href=r.href},addEventListener("pointermove",r=>{ou.style.transform=`translate(${r.clientX+18}px,${r.clientY+20}px)`},{passive:!0}),window.__world=gn,Lo.classList.add("gl"),hn&&(gn.state.calm=!0)}catch(r){console.warn("3D is not available, showing pictures instead",r),Lo.classList.add("nogl")}yu?.remove();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
