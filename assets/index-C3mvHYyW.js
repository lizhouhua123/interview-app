var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function ne(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return ne(e.type,t,e.props)}function w(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function T(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?T(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(w(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var E=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},D={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!w(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=D,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ne(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return ne(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=w,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,E)}catch(e){E(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,w());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}var ee=!1,S=-1,C=5,te=-1;function ne(){return g?!0:!(e.unstable_now()-te<C)}function re(){if(g=!1,ee){var t=e.unstable_now();te=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?w():ee=!1}}}var w;if(typeof y==`function`)w=function(){y(re)};else if(typeof MessageChannel<`u`){var T=new MessageChannel,ie=T.port2;T.port1.onmessage=re,w=function(){ie.postMessage(null)}}else w=function(){_(re,0)};function ae(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,w()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),ne=Symbol.for(`react.suspense_list`),re=Symbol.for(`react.memo`),w=Symbol.for(`react.lazy`),T=Symbol.for(`react.activity`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=ae&&e[ae]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case te:return`Suspense`;case ne:return`SuspenseList`;case T:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case re:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case w:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function O(e,t){fe++,de[fe]=e.current,e.current=t}var he=pe(null),ge=pe(null),_e=pe(null),ve=pe(null);function ye(e,t){switch(O(_e,t),O(ge,e),O(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(he),O(he,e)}function be(){me(he),me(ge),me(_e)}function xe(e){e.memoizedState!==null&&O(ve,e);var t=he.current,n=Hd(t,e.type);t!==n&&(O(ge,e),O(he,n))}function Se(e){ge.current===e&&(me(he),me(ge)),ve.current===e&&(me(ve),Qf._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var k=Math.random().toString(36).slice(2),ht=`__reactFiber$`+k,gt=`__reactProps$`+k,_t=`__reactContainer$`+k,vt=`__reactEvents$`+k,yt=`__reactListeners$`+k,bt=`__reactHandles$`+k,xt=`__reactResources$`+k,St=`__reactMarker$`+k;function Ct(e){delete e[ht],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[ht];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ht])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[ht]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Dt(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ot(e){e[St]=!0}var kt=new Set,At={};function jt(e,t){Mt(e,t),Mt(e+`Capture`,t)}function Mt(e,t){for(At[e]=t,e=0;e<t.length;e++)kt.add(t[e])}var Nt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Pt={},Ft={};function It(e){return Ae.call(Ft,e)?!0:Ae.call(Pt,e)?!1:Nt.test(e)?Ft[e]=!0:(Pt[e]=!0,!1)}function Lt(e,t,n){if(It(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Rt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function zt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Bt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Vt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ht(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ut(e){if(!e._valueTracker){var t=Vt(e)?`checked`:`value`;e._valueTracker=Ht(e,t,``+e[t])}}function Wt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Vt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Gt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Kt=/[\n"\\]/g;function qt(e){return e.replace(Kt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Jt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Bt(t)):e.value!==``+Bt(t)&&(e.value=``+Bt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Xt(e,o,Bt(n)):Xt(e,o,Bt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Bt(s):e.removeAttribute(`name`)}function Yt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ut(e);return}n=n==null?``:``+Bt(n),t=t==null?n:``+Bt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ut(e)}function Xt(e,t,n){t===`number`&&Gt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Zt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Bt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Qt(e,t,n){if(t!=null&&(t=``+Bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Bt(n)}function $t(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Bt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ut(e)}function en(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var tn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function nn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||tn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function rn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&nn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&nn(e,o,t[o])}function an(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var on=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cn(e){return sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ln(){}var un=null;function dn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fn=null,pn=null;function mn(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Jt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+qt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));Jt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Wt(r)}break a;case`textarea`:Qt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Zt(e,!!n.multiple,t,!1)}}}var hn=!1;function gn(e,t,n){if(hn)return e(t,n);hn=!0;try{return e(t)}finally{if(hn=!1,(fn!==null||pn!==null)&&(bu(),fn&&(t=fn,e=pn,pn=fn=null,mn(t),e)))for(t=0;t<e.length;t++)mn(e[t])}}function _n(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var vn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),yn=!1;if(vn)try{var bn={};Object.defineProperty(bn,"passive",{get:function(){yn=!0}}),window.addEventListener(`test`,bn,bn),window.removeEventListener(`test`,bn,bn)}catch{yn=!1}var xn=null,Sn=null,Cn=null;function wn(){if(Cn)return Cn;var e,t=Sn,n=t.length,r,i=`value`in xn?xn.value:xn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Cn=i.slice(e,1<r?1-r:void 0)}function Tn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function En(){return!0}function Dn(){return!1}function On(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?En:Dn,this.isPropagationStopped=Dn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=En)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=En)},persist:function(){},isPersistent:En}),t}var kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},An=On(kn),jn=h({},kn,{view:0,detail:0}),Mn=On(jn),Nn,Pn,Fn,In=h({},jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Fn&&(Fn&&e.type===`mousemove`?(Nn=e.screenX-Fn.screenX,Pn=e.screenY-Fn.screenY):Pn=Nn=0,Fn=e),Nn)},movementY:function(e){return`movementY`in e?e.movementY:Pn}}),Ln=On(In),Rn=On(h({},In,{dataTransfer:0})),zn=On(h({},jn,{relatedTarget:0})),Bn=On(h({},kn,{animationName:0,elapsedTime:0,pseudoElement:0})),Vn=On(h({},kn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Hn=On(h({},kn,{data:0})),Un={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Wn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Gn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Kn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gn[e])?!!t[e]:!1}function qn(){return Kn}var Jn=On(h({},jn,{key:function(e){if(e.key){var t=Un[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Tn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Wn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qn,charCode:function(e){return e.type===`keypress`?Tn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Tn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Yn=On(h({},In,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Xn=On(h({},jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qn})),Zn=On(h({},kn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Qn=On(h({},In,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),$n=On(h({},kn,{newState:0,oldState:0})),er=[9,13,27,32],tr=vn&&`CompositionEvent`in window,nr=null;vn&&`documentMode`in document&&(nr=document.documentMode);var rr=vn&&`TextEvent`in window&&!nr,ir=vn&&(!tr||nr&&8<nr&&11>=nr),ar=` `,or=!1;function sr(e,t){switch(e){case`keyup`:return er.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function cr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var lr=!1;function ur(e,t){switch(e){case`compositionend`:return cr(t);case`keypress`:return t.which===32?(or=!0,ar):null;case`textInput`:return e=t.data,e===ar&&or?null:e;default:return null}}function dr(e,t){if(lr)return e===`compositionend`||!tr&&sr(e,t)?(e=wn(),Cn=Sn=xn=null,lr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ir&&t.locale!==`ko`?null:t.data;default:return null}}var fr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!fr[e.type]:t===`textarea`}function mr(e,t,n,r){fn?pn?pn.push(r):pn=[r]:fn=r,t=Ed(t,`onChange`),0<t.length&&(n=new An(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var hr=null,gr=null;function _r(e){yd(e,0)}function vr(e){if(Wt(Et(e)))return e}function yr(e,t){if(e===`change`)return t}var br=!1;if(vn){var xr;if(vn){var Sr=`oninput`in document;if(!Sr){var Cr=document.createElement(`div`);Cr.setAttribute(`oninput`,`return;`),Sr=typeof Cr.oninput==`function`}xr=Sr}else xr=!1;br=xr&&(!document.documentMode||9<document.documentMode)}function wr(){hr&&(hr.detachEvent(`onpropertychange`,Tr),gr=hr=null)}function Tr(e){if(e.propertyName===`value`&&vr(gr)){var t=[];mr(t,gr,e,dn(e)),gn(_r,t)}}function Er(e,t,n){e===`focusin`?(wr(),hr=t,gr=n,hr.attachEvent(`onpropertychange`,Tr)):e===`focusout`&&wr()}function Dr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return vr(gr)}function Or(e,t){if(e===`click`)return vr(t)}function kr(e,t){if(e===`input`||e===`change`)return vr(t)}function Ar(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var jr=typeof Object.is==`function`?Object.is:Ar;function Mr(e,t){if(jr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!jr(e[i],t[i]))return!1}return!0}function Nr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Pr(e,t){var n=Nr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Nr(n)}}function Fr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Fr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ir(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gt(e.document)}return t}function Lr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Rr=vn&&`documentMode`in document&&11>=document.documentMode,zr=null,Br=null,Vr=null,Hr=!1;function Ur(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Hr||zr==null||zr!==Gt(r)||(r=zr,`selectionStart`in r&&Lr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Vr&&Mr(Vr,r)||(Vr=r,r=Ed(Br,`onSelect`),0<r.length&&(t=new An(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=zr)))}function Wr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Gr={animationend:Wr(`Animation`,`AnimationEnd`),animationiteration:Wr(`Animation`,`AnimationIteration`),animationstart:Wr(`Animation`,`AnimationStart`),transitionrun:Wr(`Transition`,`TransitionRun`),transitionstart:Wr(`Transition`,`TransitionStart`),transitioncancel:Wr(`Transition`,`TransitionCancel`),transitionend:Wr(`Transition`,`TransitionEnd`)},Kr={},qr={};vn&&(qr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Gr.animationend.animation,delete Gr.animationiteration.animation,delete Gr.animationstart.animation),`TransitionEvent`in window||delete Gr.transitionend.transition);function A(e){if(Kr[e])return Kr[e];if(!Gr[e])return e;var t=Gr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qr)return Kr[e]=t[n];return e}var Jr=A(`animationend`),Yr=A(`animationiteration`),Xr=A(`animationstart`),Zr=A(`transitionrun`),Qr=A(`transitionstart`),j=A(`transitioncancel`),$r=A(`transitionend`),ei=new Map,ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ti.push(`scrollEnd`);function ni(e,t){ei.set(e,t),jt(t,[e])}var ri=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ii=[],ai=0,oi=0;function si(){for(var e=ai,t=oi=ai=0;t<e;){var n=ii[t];ii[t++]=null;var r=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&di(n,i,a)}}function ci(e,t,n,r){ii[ai++]=e,ii[ai++]=t,ii[ai++]=n,ii[ai++]=r,oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function li(e,t,n,r){return ci(e,t,n,r),fi(e)}function ui(e,t){return ci(e,null,null,t),fi(e)}function di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function fi(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var pi={};function mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(e,t,n,r){return new mi(e,t,n,r)}function gi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _i(e,t){var n=e.alternate;return n===null?(n=hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)gi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case T:return e=hi(31,n,t,a),e.elementType=T,e.lanes=o,e;case y:return bi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=hi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case te:return e=hi(13,n,t,a),e.elementType=te,e.lanes=o,e;case ne:return e=hi(19,n,t,a),e.elementType=ne,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case re:s=14;break a;case w:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=hi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function bi(e,t,n,r){return e=hi(7,e,r,t),e.lanes=n,e}function xi(e,t,n){return e=hi(6,e,null,t),e.lanes=n,e}function Si(e){var t=hi(18,null,null,0);return t.stateNode=e,t}function Ci(e,t,n){return t=hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wi=new WeakMap;function Ti(e,t){if(typeof e==`object`&&e){var n=wi.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},wi.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Ei=[],Di=0,Oi=null,ki=0,Ai=[],ji=0,Mi=null,Ni=1,Pi=``;function Fi(e,t){Ei[Di++]=ki,Ei[Di++]=Oi,Oi=e,ki=t}function Ii(e,t,n){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Mi=e;var r=Ni;e=Pi;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ni=1<<32-qe(t)+i|n<<i|r,Pi=a+e}else Ni=1<<a|n<<i|r,Pi=e}function Li(e){e.return!==null&&(Fi(e,1),Ii(e,1,0))}function Ri(e){for(;e===Oi;)Oi=Ei[--Di],Ei[Di]=null,ki=Ei[--Di],Ei[Di]=null;for(;e===Mi;)Mi=Ai[--ji],Ai[ji]=null,Pi=Ai[--ji],Ai[ji]=null,Ni=Ai[--ji],Ai[ji]=null}function zi(e,t){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Ni=t.id,Pi=t.overflow,Mi=e}var Bi=null,M=null,N=!1,Vi=null,Hi=!1,Ui=Error(i(519));function Wi(e){throw Xi(Ti(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ui}function Gi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ht]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Yt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),$t(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ln),t=!0):t=!1,t||Wi(e,!0)}function Ki(e){for(Bi=e.return;Bi;)switch(Bi.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:Bi=Bi.return}}function qi(e){if(e!==Bi)return!1;if(!N)return Ki(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&M&&Wi(e),Ki(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else t===27?(t=M,Zd(e.type)?(e=lf,lf=null,M=e):M=t):M=Bi?cf(e.stateNode.nextSibling):null;return!0}function Ji(){M=Bi=null,N=!1}function Yi(){var e=Vi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Vi=null),e}function Xi(e){Vi===null?Vi=[e]:Vi.push(e)}var Zi=pe(null),Qi=null,$i=null;function ea(e,t,n){O(Zi,t._currentValue),t._currentValue=n}function ta(e){e._currentValue=Zi.current,me(Zi)}function na(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ra(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),na(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),na(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ia(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;jr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ra(t,e,n,r),t.flags|=262144}function aa(e){for(e=e.firstContext;e!==null;){if(!jr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oa(e){Qi=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function sa(e){return la(Qi,e)}function ca(e,t){return Qi===null&&oa(e),la(e,t)}function la(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(i(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var ua=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},da=t.unstable_scheduleCallback,fa=t.unstable_NormalPriority,P={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pa(){return{controller:new ua,data:new Map,refCount:0}}function ma(e){e.refCount--,e.refCount===0&&da(fa,function(){e.controller.abort()})}var ha=null,ga=0,_a=0,va=null;function ya(e,t){if(ha===null){var n=ha=[];ga=0,_a=dd(),va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ga++,t.then(ba,ba),t}function ba(){if(--ga===0&&ha!==null){va!==null&&(va.status=`fulfilled`);var e=ha;ha=null,_a=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Sa=E.S;E.S=function(e,t){eu=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&ya(e,t),Sa!==null&&Sa(e,t)};var Ca=pe(null);function wa(){var e=Ca.current;return e===null?K.pooledCache:e}function Ta(e,t){t===null?O(Ca,Ca.current):O(Ca,t.pool)}function Ea(){var e=wa();return e===null?null:{parent:P._currentValue,pool:e}}var Da=Error(i(460)),Oa=Error(i(474)),ka=Error(i(542)),Aa={then:function(){}};function ja(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ma(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ln,ln),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e;default:if(typeof t.status==`string`)t.then(ln,ln);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e}throw Pa=t,Da}}function Na(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Pa=e,Da):e}}var Pa=null;function Fa(){if(Pa===null)throw Error(i(459));var e=Pa;return Pa=null,e}function Ia(e){if(e===Da||e===ka)throw Error(i(483))}var La=null,Ra=0;function za(e){var t=Ra;return Ra+=1,La===null&&(La=[]),Ma(La,e,t)}function Ba(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Va(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ha(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=_i(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===w&&Na(i)===t.type)?(t=a(t,n.props),Ba(t,n),t.return=e,t):(t=yi(n.type,n.key,n.props,null,e.mode,r),Ba(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ci(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=bi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=yi(t.type,t.key,t.props,null,e.mode,n),Ba(n,t),n.return=e,n;case v:return t=Ci(t,e.mode,n),t.return=e,t;case w:return t=Na(t),f(e,t,n)}if(le(t)||oe(t))return t=bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,za(t),n);if(t.$$typeof===S)return f(e,ca(e,t),n);Va(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case w:return n=Na(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,za(n),r);if(n.$$typeof===S)return p(e,t,ca(e,n),r);Va(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case w:return r=Na(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,za(r),i);if(r.$$typeof===S)return m(e,t,n,ca(t,r),i);Va(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&Fi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&Fi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&Fi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&Fi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&Fi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&Fi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===w&&Na(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ba(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=bi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=yi(o.type,o.key,o.props,null,e.mode,c),Ba(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Ci(o,e.mode,c),c.return=e,e=c}return s(e);case w:return o=Na(o),b(e,r,o,c)}if(le(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,za(o),c);if(o.$$typeof===S)return b(e,r,ca(e,o),c);Va(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=xi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ra=0;var i=b(e,t,n,r);return La=null,i}catch(t){if(t===Da||t===ka)throw t;var a=hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ua=Ha(!0),Wa=Ha(!1),Ga=!1;function Ka(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ya(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=fi(e),di(e,null,n),t}return ci(e,r,t,n),fi(e)}function Xa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Za(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Qa=!1;function $a(){if(Qa){var e=va;if(e!==null)throw e}}function eo(e,t,n,r){Qa=!1;var i=e.updateQueue;Ga=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===_a&&(Qa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ga=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function to(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function no(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)to(n[e],t)}var ro=pe(null),io=pe(0);function ao(e,t){e=Wl,O(io,e),O(ro,t),Wl=e|t.baseLanes}function oo(){O(io,Wl),O(ro,ro.current)}function so(){Wl=io.current,me(ro),me(io)}var co=pe(null),lo=null;function uo(e){var t=e.alternate;O(F,F.current&1),O(co,e),lo===null&&(t===null||ro.current!==null||t.memoizedState!==null)&&(lo=e)}function fo(e){O(F,F.current),O(co,e),lo===null&&(lo=e)}function po(e){e.tag===22?(O(F,F.current),O(co,e),lo===null&&(lo=e)):mo(e)}function mo(){O(F,F.current),O(co,co.current)}function ho(e){me(co),lo===e&&(lo=null),me(F)}var F=pe(0);function go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _o=0,I=null,L=null,R=null,vo=!1,yo=!1,bo=!1,xo=0,So=0,Co=null,wo=0;function z(){throw Error(i(321))}function To(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!jr(e[n],t[n]))return!1;return!0}function Eo(e,t,n,r,i,a){return _o=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?Hs:Us,bo=!1,a=n(r,i),bo=!1,yo&&(a=Oo(t,n,r,i)),Do(e),a}function Do(e){E.H=Vs;var t=L!==null&&L.next!==null;if(_o=0,R=L=I=null,vo=!1,So=0,Co=null,t)throw Error(i(300));e===null||V||(e=e.dependencies,e!==null&&aa(e)&&(V=!0))}function Oo(e,t,n,r){I=e;var a=0;do{if(yo&&(Co=null),So=0,yo=!1,25<=a)throw Error(i(301));if(a+=1,R=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Ws,o=t(n,r)}while(yo);return o}function ko(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?Fo(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function Ao(){var e=xo!==0;return xo=0,e}function jo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Mo(e){if(vo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}vo=!1}_o=0,R=L=I=null,yo=!1,So=xo=0,Co=null}function No(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return R===null?I.memoizedState=R=e:R=R.next=e,R}function B(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=R===null?I.memoizedState:R.next;if(t!==null)R=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},R===null?I.memoizedState=R=e:R=R.next=e}return R}function Po(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var t=So;return So+=1,Co===null&&(Co=[]),e=Ma(Co,e,t),t=I,(R===null?t.memoizedState:R.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?Hs:Us),e}function Io(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Fo(e);if(e.$$typeof===S)return sa(e)}throw Error(i(438,String(e)))}function Lo(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Po(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function Ro(e,t){return typeof t==`function`?t(e):t}function zo(e){return Bo(B(),L,e)}function Bo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(_o&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===_a&&(d=!0);else if((_o&p)===p){u=u.next,p===_a&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,Gl|=p;f=u.action,bo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!jr(o,e.memoizedState)&&(V=!0,d&&(n=va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vo(e){var t=B(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);jr(o,t.memoizedState)||(V=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ho(e,t,n){var r=I,a=B(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!jr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,V=!0),a=a.queue,ps(Go.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||R!==null&&R.memoizedState.tag&1){if(r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||_o&127||Uo(r,t,n)}return n}function Uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=Po(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wo(e,t,n,r){t.value=n,t.getSnapshot=r,Ko(t)&&qo(e)}function Go(e,t,n){return n(function(){Ko(t)&&qo(e)})}function Ko(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!jr(e,n)}catch{return!0}}function qo(e){var t=ui(e,2);t!==null&&hu(t,e,2)}function Jo(e){var t=No();if(typeof e==`function`){var n=e;if(e=n(),bo){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:e},t}function Yo(e,t,n,r){return e.baseState=n,Bo(e,L,typeof r==`function`?r:Ro)}function Xo(e,t,n,r,a){if(Rs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Zo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Zo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Qo(e,t,s)}catch(n){es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Qo(e,t,a)}catch(n){es(e,t,n)}}function Qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){$o(e,t,n)},function(n){return es(e,t,n)}):$o(e,t,n)}function $o(e,t,n){t.status=`fulfilled`,t.value=n,ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Zo(e,n)))}function es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ts(t),t=t.next;while(t!==r)}e.action=null}function ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ns(e,t){return t}function rs(e,t){if(N){var n=K.formState;if(n!==null){a:{var r=I;if(N){if(M){b:{for(var i=M,a=Hi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=cf(i.nextSibling),r=i.data===`F!`;break a}}Wi(r)}r=!1}r&&(t=n[0])}}return n=No(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:t},n.queue=r,n=Fs.bind(null,I,r),r.dispatch=n,r=Jo(!1),a=Ls.bind(null,I,!1,r.queue),r=No(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Xo.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function is(e){return as(B(),L,e)}function as(e,t,n){if(t=Bo(e,t,ns)[0],e=zo(Ro)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Fo(t)}catch(e){throw e===Da?ka:e}else r=t;t=B();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,cs(9,{destroy:void 0},os.bind(null,i,n),null)),[r,a,e]}function os(e,t){e.action=t}function ss(e){var t=B(),n=L;if(n!==null)return as(t,n,e);B(),t=t.memoizedState,n=B();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function cs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=Po(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ls(){return B().memoizedState}function us(e,t,n,r){var i=No();I.flags|=e,i.memoizedState=cs(1|t,{destroy:void 0},n,r===void 0?null:r)}function ds(e,t,n,r){var i=B();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&To(r,L.memoizedState.deps)?i.memoizedState=cs(t,a,n,r):(I.flags|=e,i.memoizedState=cs(1|t,a,n,r))}function fs(e,t){us(8390656,8,e,t)}function ps(e,t){ds(2048,8,e,t)}function ms(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=Po(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hs(e){var t=B().memoizedState;return ms({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gs(e,t){return ds(4,2,e,t)}function _s(e,t){return ds(4,4,e,t)}function vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ys(e,t,n){n=n==null?null:n.concat([e]),ds(4,4,vs.bind(null,t,e),n)}function bs(){}function xs(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&To(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ss(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&To(t,r[1]))return r[0];if(r=e(),bo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function Cs(e,t,n){return n===void 0||_o&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),I.lanes|=e,Gl|=e,n)}function ws(e,t,n,r){return jr(n,t)?n:ro.current===null?!(_o&42)||_o&1073741824&&!(J&261930)?(V=!0,e.memoizedState=n):(e=mu(),I.lanes|=e,Gl|=e,t):(e=Cs(e,n,r),jr(e,t)||(V=!0),e)}function Ts(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Ls(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Is(e,t,xa(c,r),pu(e)):Is(e,t,r,pu(e))}catch(n){Is(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function Es(){}function Ds(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Os(e).queue;Ts(e,a,t,ue,n===null?Es:function(){return ks(e),n(r)})}function Os(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ks(e){var t=Os(e);t.next===null&&(t=e.alternate.memoizedState),Is(e,t.next.queue,{},pu())}function As(){return sa(Qf)}function js(){return B().memoizedState}function Ms(){return B().memoizedState}function Ns(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ja(n);var r=Ya(t,e,n);r!==null&&(hu(r,t,n),Xa(r,t,n)),t={cache:pa()},e.payload=t;return}t=t.return}}function Ps(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rs(e)?zs(t,n):(n=li(e,t,n,r),n!==null&&(hu(n,e,r),Bs(n,t,r)))}function Fs(e,t,n){Is(e,t,n,pu())}function Is(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rs(e))zs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,jr(s,o))return ci(e,t,i,0),K===null&&si(),!1}catch{}if(n=li(e,t,i,r),n!==null)return hu(n,e,r),Bs(n,t,r),!0}return!1}function Ls(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Rs(e)){if(t)throw Error(i(479))}else t=li(e,n,r,2),t!==null&&hu(t,e,2)}function Rs(e){var t=e.alternate;return e===I||t!==null&&t===I}function zs(e,t){yo=vo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var Vs={readContext:sa,use:Io,useCallback:z,useContext:z,useEffect:z,useImperativeHandle:z,useLayoutEffect:z,useInsertionEffect:z,useMemo:z,useReducer:z,useRef:z,useState:z,useDebugValue:z,useDeferredValue:z,useTransition:z,useSyncExternalStore:z,useId:z,useHostTransitionStatus:z,useFormState:z,useActionState:z,useOptimistic:z,useMemoCache:z,useCacheRefresh:z};Vs.useEffectEvent=z;var Hs={readContext:sa,use:Io,useCallback:function(e,t){return No().memoizedState=[e,t===void 0?null:t],e},useContext:sa,useEffect:fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),us(4194308,4,vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return us(4194308,4,e,t)},useInsertionEffect:function(e,t){us(4,2,e,t)},useMemo:function(e,t){var n=No();t=t===void 0?null:t;var r=e();if(bo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=No();if(n!==void 0){var i=n(t);if(bo){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ps.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=No();return e={current:e},t.memoizedState=e},useState:function(e){e=Jo(e);var t=e.queue,n=Fs.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bs,useDeferredValue:function(e,t){return Cs(No(),e,t)},useTransition:function(){var e=Jo(!1);return e=Ts.bind(null,I,e.queue,!0,!1),No().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=No();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Uo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fs(Go.bind(null,r,o,e),[e]),r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,o,n,t),null),n},useId:function(){var e=No(),t=K.identifierPrefix;if(N){var n=Pi,r=Ni;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=wo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:As,useFormState:rs,useActionState:rs,useOptimistic:function(e){var t=No();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ls.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:Lo,useCacheRefresh:function(){return No().memoizedState=Ns.bind(null,I)},useEffectEvent:function(e){var t=No(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Us={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:zo,useRef:ls,useState:function(){return zo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){return ws(B(),L.memoizedState,e,t)},useTransition:function(){var e=zo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:is,useActionState:is,useOptimistic:function(e,t){return Yo(B(),L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Us.useEffectEvent=hs;var Ws={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:Vo,useRef:ls,useState:function(){return Vo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){var n=B();return L===null?Cs(n,e,t):ws(n,L.memoizedState,e,t)},useTransition:function(){var e=Vo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:ss,useActionState:ss,useOptimistic:function(e,t){var n=B();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Yo(n,L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Ws.useEffectEvent=hs;function Gs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ja(n);r.tag=2,t!=null&&(r.callback=t),t=Ya(e,r,n),t!==null&&(hu(t,e,n),Xa(t,e,n))}};function qs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Mr(n,r)||!Mr(i,a):!0}function Js(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function Ys(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Xs(e){ri(e)}function Zs(e){console.error(e)}function Qs(e){ri(e)}function $s(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function tc(e,t,n){return n=Ja(n),n.tag=3,n.payload={element:null},n.callback=function(){$s(e,t)},n}function nc(e){return e=Ja(e),e.tag=3,e}function rc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){ec(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ia(t,n,a,!0),n=co.current,n!==null){switch(n.tag){case 31:case 13:return lo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(N)return t=co.current,t===null?(r!==Ui&&(t=Error(i(423),{cause:r}),Xi(Ti(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ti(r,n),a=tc(e.stateNode,r,a),Za(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ui&&(e=Error(i(422),{cause:r}),Xi(Ti(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ti(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Ti(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=tc(n.stateNode,r,e),Za(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nc(a),rc(a,e,n,r),Za(n,a),!1}n=n.return}while(n!==null);return!1}var ac=Error(i(461)),V=!1;function oc(e,t,n,r){t.child=e===null?Wa(t,null,n,r):Ua(t,e.child,n,r)}function sc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return oa(t),r=Eo(e,t,n,o,a,i),s=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&s&&Li(t),t.flags|=1,oc(e,t,r,i),t.child)}function cc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,lc(e,t,a,r,i)):(e=yi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Mc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Mr:n,n(o,r)&&e.ref===t.ref)return jc(e,t,i)}return t.flags|=1,e=_i(a,r),e.ref=t.ref,e.return=t,t.child=e}function lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Mr(a,r)&&e.ref===t.ref)if(V=!1,t.pendingProps=r=a,Mc(e,i))e.flags&131072&&(V=!0);else return t.lanes=e.lanes,jc(e,t,i)}return _c(e,t,n,r,i)}function uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return fc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ta(t,a===null?null:a.cachePool),a===null?oo():ao(t,a),po(t);else return r=t.lanes=536870912,fc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ta(t,null),oo(),mo(t)):(Ta(t,a.cachePool),ao(t,a),mo(t),t.memoizedState=null);return oc(e,t,i,n),t.child}function dc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fc(e,t,n,r,i){var a=wa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ta(t,null),oo(),po(t),e!==null&&ia(e,t,r,!0),t.childLanes=i,null}function pc(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function mc(e,t,n){return Ua(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,ho(t),t.memoizedState=null,e}function hc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=pc(t,r),t.lanes=536870912,dc(null,e);if(fo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return t.lanes=536870912,null}return pc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(fo(t),a)if(t.flags&256)t.flags&=-257,t=mc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(V||ia(e,t,n,!1),a=(n&e.childLanes)!==0,V||a){if(r=K,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ui(e,s),hu(r,e,s),ac;Du(),t=mc(e,t,n)}else e=o.treeContext,M=cf(s.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=pc(t,r),t.flags|=4096;return t}return e=_i(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _c(e,t,n,r,i){return oa(t),n=Eo(e,t,n,r,void 0,i),r=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,i),t.child)}function vc(e,t,n,r,i,a){return oa(t),t.updateQueue=null,n=Oo(t,r,n,i),Do(e),r=Ao(),e!==null&&!V?(jo(e,t,a),jc(e,t,a)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,a),t.child)}function yc(e,t,n,r,i){if(oa(t),t.stateNode===null){var a=pi,o=n.contextType;typeof o==`object`&&o&&(a=sa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ks,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ka(t),o=n.contextType,a.context=typeof o==`object`&&o?sa(o):pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Gs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ks.enqueueReplaceState(a,a.state,null),eo(t,r,a,i),$a(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ys(n,s);a.props=c;var l=a.context,u=n.contextType;o=pi,typeof u==`object`&&u&&(o=sa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Js(t,a,r,o),Ga=!1;var f=t.memoizedState;a.state=f,eo(t,r,a,i),$a(),l=t.memoizedState,s||f!==l||Ga?(typeof d==`function`&&(Gs(t,n,d,r),l=t.memoizedState),(c=Ga||qs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,qa(e,t),o=t.memoizedProps,u=Ys(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=pi,typeof l==`object`&&l&&(c=sa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Js(t,a,r,c),Ga=!1,f=t.memoizedState,a.state=f,eo(t,r,a,i),$a();var p=t.memoizedState;o!==d||f!==p||Ga||e!==null&&e.dependencies!==null&&aa(e.dependencies)?(typeof s==`function`&&(Gs(t,n,s,r),p=t.memoizedState),(u=Ga||qs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,gc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ua(t,e.child,null,i),t.child=Ua(t,null,n,i)):oc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=jc(e,t,i),e}function bc(e,t,n,r){return Ji(),t.flags|=256,oc(e,t,n,r),t.child}var xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sc(e){return{baseLanes:e,cachePool:Ea()}}function Cc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function wc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(F.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(N){if(a?uo(t):mo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(mo(t),a=t.mode,c=Ec({mode:`hidden`,children:c},a),r=bi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(null,r)):(uo(t),Tc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(uo(t),t.flags&=-257,t=Dc(e,t,n)):t.memoizedState===null?(mo(t),c=r.fallback,a=t.mode,r=Ec({mode:`visible`,children:r.children},a),c=bi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ua(t,e.child,null,n),r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,t=dc(null,r)):(mo(t),t.child=e.child,t.flags|=128,t=null);else if(uo(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Xi({value:r,source:null,stack:null}),t=Dc(e,t,n)}else if(V||ia(e,t,n,!1),s=(n&e.childLanes)!==0,V||s){if(s=K,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ui(e,r),hu(s,e,r),ac;af(c)||Du(),t=Dc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,M=cf(c.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=Tc(t,r.children),t.flags|=4096);return t}return a?(mo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=_i(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=bi(c,a,n,null),c.flags|=2):c=_i(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,dc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Sc(n):(a=c.cachePool,a===null?a=Ea():(l=P._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(e.child,r)):(uo(t),n=e.child,e=n.sibling,n=_i(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Tc(e,t){return t=Ec({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=hi(22,e,null,t),e.lanes=0,e}function Dc(e,t,n){return Ua(t,e.child,null,n),e=Tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),na(e.return,t,n)}function kc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=F.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,O(F,o),oc(e,t,r,n),r=N?ki:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&go(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&go(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kc(t,!0,n,null,a,r);break;case`together`:kc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function jc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ia(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=_i(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_i(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&aa(e))):!0}function Nc(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),ea(t,P,e.memoizedState.cache),Ji();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(uo(t),e=jc(e,t,n),e===null?null:e.sibling):wc(e,t,n):(uo(t),t.flags|=128,null);uo(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ia(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),O(F,F.current),r)break;return null;case 22:return t.lanes=0,uc(e,t,n,t.pendingProps);case 24:ea(t,P,e.memoizedState.cache)}return jc(e,t,n)}function Pc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)V=!0;else{if(!Mc(e,n)&&!(t.flags&128))return V=!1,Nc(e,t,n);V=!!(e.flags&131072)}else V=!1,N&&t.flags&1048576&&Ii(t,ki,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Na(t.elementType),t.type=e,typeof e==`function`)gi(e)?(r=Ys(e,r),t.tag=1,t=yc(null,t,e,r,n)):(t.tag=0,t=_c(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=sc(null,t,e,r,n);break a}else if(a===re){t.tag=14,t=cc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return _c(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ys(r,t.pendingProps),yc(e,t,r,a,n);case 3:a:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,qa(e,t),eo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ea(t,P,r),r!==o.cache&&ra(t,[P],n,!0),$a(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=bc(e,t,r,n);break a}else if(r!==a){a=Ti(Error(i(424)),t),Xi(a),t=bc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=cf(e.firstChild),Bi=t,N=!0,Vi=null,Hi=!0,n=Wa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ji(),r===a){t=jc(e,t,n);break a}oc(e,t,r,n)}t=t.child}return t;case 26:return gc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(n=t.type,e=t.pendingProps,r=Bd(_e.current).createElement(n),r[ht]=t,r[gt]=e,Pd(r,n,e),Ot(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&N&&(r=t.stateNode=ff(t.type,t.pendingProps,_e.current),Bi=t,Hi=!0,a=M,Zd(t.type)?(lf=a,M=cf(r.firstChild)):M=a),oc(e,t,t.pendingProps.children,n),gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=tf(r,t.type,t.pendingProps,Hi),r===null?a=!1:(t.stateNode=r,Bi=t,M=cf(r.firstChild),Hi=!1,a=!0)),a||Wi(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Eo(e,t,ko,null,null,n),Qf._currentValue=a),gc(e,t),oc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=nf(n,t.pendingProps,Hi),n===null?e=!1:(t.stateNode=n,Bi=t,M=null,e=!0)),e||Wi(t)),null;case 13:return wc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ua(t,null,r,n):oc(e,t,r,n),t.child;case 11:return sc(e,t,t.type,t.pendingProps,n);case 7:return oc(e,t,t.pendingProps,n),t.child;case 8:return oc(e,t,t.pendingProps.children,n),t.child;case 12:return oc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,ea(t,t.type,r.value),oc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,oa(t),a=sa(a),r=r(a),t.flags|=1,oc(e,t,r,n),t.child;case 14:return cc(e,t,t.type,t.pendingProps,n);case 15:return lc(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return hc(e,t,n);case 22:return uc(e,t,n,t.pendingProps);case 24:return oa(t),r=sa(P),e===null?(a=wa(),a===null&&(a=K,o=pa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ka(t),ea(t,P,a)):((e.lanes&n)!==0&&(qa(e,t),eo(t,null,null,n),$a()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ea(t,P,r),r!==a.cache&&ra(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ea(t,P,r))),oc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Fc(e){e.flags|=4}function Ic(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Pa=Aa,Oa}else e.flags&=-16777217}function Lc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Pa=Aa,Oa}function Rc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,Yl|=t)}function zc(e,t){if(!N)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bc(e,t,n){var r=t.pendingProps;switch(Ri(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return H(t),null;case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ta(P),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(qi(t)?Fc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Yi())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Fc(t),o===null?(H(t),Ic(t,a,null,r,n)):(H(t),Lc(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(Fc(t),H(t),Lc(t,o)):(e=e.memoizedProps,e!==r&&Fc(t),H(t),Ic(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}e=he.current,qi(t)?Gi(t,e):(e=ff(a,r,n),t.stateNode=e,Fc(t))}return H(t),null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}if(o=he.current,qi(t))Gi(t,o);else{var s=Bd(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ht]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Fc(t)}}return H(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,qi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Bi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Wi(t,!0)}else e=Bd(e).createTextNode(r),e[ht]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=qi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ht]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ho(t),t):(ho(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=qi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ht]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ho(t),t):(ho(t),null)}return ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Rc(t,t.updateQueue),H(t),null);case 4:return be(),e===null&&Sd(t.stateNode.containerInfo),H(t),null;case 10:return ta(t.type),H(t),null;case 19:if(me(F),r=t.memoizedState,r===null)return H(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)zc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=go(e),o!==null){for(t.flags|=128,zc(r,!1),e=o.updateQueue,t.updateQueue=e,Rc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vi(n,e),n=n.sibling;return O(F,F.current&1|2),N&&Fi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>tu&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304)}else{if(!a)if(e=go(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Rc(t,e),zc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!N)return H(t),null}else 2*Fe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(H(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,n=F.current,O(F,a?n&1|2:n&1),N&&Fi(t,r.treeForkCount),e);case 22:case 23:return ho(t),so(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&Rc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(Ca),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ta(P),H(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Vc(e,t){switch(Ri(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ta(P),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(ho(t),t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(F),null;case 4:return be(),null;case 10:return ta(t.type),null;case 22:case 23:return ho(t),so(),e!==null&&me(Ca),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ta(P),null;case 25:return null;default:return null}}function Hc(e,t){switch(Ri(t),t.tag){case 3:ta(P),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&ho(t);break;case 13:ho(t);break;case 19:me(F);break;case 10:ta(t.type);break;case 22:case 23:ho(t),so(),e!==null&&me(Ca);break;case 24:ta(P)}}function Uc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Wc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Gc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{no(t,n)}catch(t){Z(e,e.return,t)}}}function Kc(e,t,n){n.props=Ys(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function qc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Jc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Yc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Xc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ln));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ht]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var nl=!1,U=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Ir(e),Lr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ys(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Uc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ys(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Gc(n),r&512&&qc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{no(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&tl(n);case 26:case 5:xl(e,n),t===null&&r&4&&Yc(n),r&512&&qc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||nl,!r){t=t!==null&&t.memoizedState!==null||U,i=nl;var a=U;nl=r,(U=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),nl=i,U=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:U||Jc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Jc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:U||Jc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Wc(2,n,t),U||Wc(4,n,t),ul(e,t,n);break;case 1:U||(Jc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Kc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,ul(e,t,n),U=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Wc(3,e,e.return),Uc(3,e),Wc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&64&&nl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[ht]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[ht]=e,Ot(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ht]=e,Ot(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Xc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),n!==null&&r&4&&Xc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),e.flags&32){a=e.stateNode;try{en(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Xc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Fe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=nl,d=U;if(nl=u||a,U=d||l,gl(t,e),U=d,nl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||nl||U||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Zc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;el(e,Qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(en(o,``),n.flags&=-33),el(e,Qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;$c(e,Qc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Wc(4,t,t.return),Sl(t);break;case 1:Jc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Kc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:Jc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Uc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)to(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Gc(a),qc(a,a.return);break;case 27:tl(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Yc(a),qc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),qc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ma(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Uc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Uc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Wc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Wc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=sa(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return sa(P).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:E.T===null?pt():dd()}function mu(){if(Jl===0)if(!(J&536870912)||N){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),Jl=e}else Jl=536870912;return e=co.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),ot(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||nt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Fe(),10<a)){if(yu(r,t,Jl,!Vl),tt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ln},Ml(t,a,d);var m=(a&62914560)===a?$l-Fe():(a&4194048)===a?eu-Fe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!jr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,$i=Qi=null,Mo(e),La=null,Ra=0,e=q;for(;e!==null;)Hc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=_i(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=nt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-qe(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,si(),n}function Cu(e,t){I=null,E.H=Vs,t===Da||t===ka?(t=Fa(),Y=3):t===Oa?(t=Fa(),Y=4):Y=t===ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,$s(e,Ti(t,e.current)))}function wu(){var e=co.current;return e===null?!0:(J&4194048)===J?lo===null:(J&62914560)===J||J&536870912?e===lo:!1}function Tu(){var e=E.H;return E.H=Vs,e===null?Vs:e}function Eu(){var e=E.A;return E.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&co.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:co.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,$i=Qi=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,si()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Fe()+500,Su(e,t)):Hl=nt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(ja(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:ja(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return $i=Qi=null,E.H=r,E.A=a,G=n,q===null?(K=null,J=0,si(),X):0}function ju(){for(;q!==null&&!Ne();)Mu(q)}function Mu(e){var t=Pc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=vc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=vc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Mo(t);default:Hc(n,t),t=q=vi(t,Wl),t=Pc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){$i=Qi=null,Mo(t),La=null,Ra=0;var i=t.return;try{if(ic(e,i,t,n,J)){X=1,$s(e,Ti(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,$s(e,Ti(n,e.current)),q=null;return}t.flags&32768?(N||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=co.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=Bc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Vc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=oi,st(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(ze,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,D.p=a,E.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Ir(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Fr(s.ownerDocument.documentElement,s)){if(c!==null&&Lr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Pr(s,h),v=Pr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,D.p=r,E.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Pe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ft(n),t=t.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ma(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ft(su),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,o)}catch{}return!0}finally{D.p=a,E.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ti(n,t),t=tc(e.stateNode,t,2),e=Ya(e,t,2),e!==null&&(ot(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ti(n,e),n=nc(2),r=Ya(t,n,2),r!==null&&(rc(n,r,t,e),ot(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Fe()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=it()),e=ui(e,t),e!==null&&(ot(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return je(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=tt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Fe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),ft(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=cd.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=tt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?je(Le,ad):od()})}function dd(){if(nd===0){var e=_a;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:cn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new An(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ds(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ds(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ti.length;hd++){var gd=ti[hd];ni(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ni(Jr,`onAnimationEnd`),ni(Yr,`onAnimationIteration`),ni(Xr,`onAnimationStart`),ni(`dblclick`,`onDoubleClick`),ni(`focusin`,`onFocus`),ni(`focusout`,`onBlur`),ni(Zr,`onTransitionRun`),ni(Qr,`onTransitionStart`),ni(j,`onTransitionCancel`),ni($r,`onTransitionEnd`),Mt(`onMouseEnter`,[`mouseout`,`mouseover`]),Mt(`onMouseLeave`,[`mouseout`,`mouseover`]),Mt(`onPointerEnter`,[`pointerout`,`pointerover`]),Mt(`onPointerLeave`,[`pointerout`,`pointerover`]),jt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),jt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),jt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),jt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,kt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!yn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}gn(function(){var r=a,i=dn(n),s=[];a:{var c=ei.get(e);if(c!==void 0){var l=An,u=e;switch(e){case`keypress`:if(Tn(n)===0)break a;case`keydown`:case`keyup`:l=Jn;break;case`focusin`:u=`focus`,l=zn;break;case`focusout`:u=`blur`,l=zn;break;case`beforeblur`:case`afterblur`:l=zn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Ln;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Rn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Xn;break;case Jr:case Yr:case Xr:l=Bn;break;case $r:l=Zn;break;case`scroll`:case`scrollend`:l=Mn;break;case`wheel`:l=Qn;break;case`copy`:case`cut`:case`paste`:l=Vn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Yn;break;case`toggle`:case`beforetoggle`:l=$n}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=_n(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==un&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Ln,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Yn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Et(l),h=u==null?c:Et(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Et(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=yr;else if(pr(c))if(br)v=kr;else{v=Dr;var y=Er}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&an(r.elementType)&&(v=yr):v=Or;if(v&&=v(e,r)){mr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Xt(c,`number`,c.value)}switch(y=r?Et(r):window,e){case`focusin`:(pr(y)||y.contentEditable===`true`)&&(zr=y,Br=r,Vr=null);break;case`focusout`:Vr=Br=zr=null;break;case`mousedown`:Hr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Hr=!1,Ur(s,n,i);break;case`selectionchange`:if(Rr)break;case`keydown`:case`keyup`:Ur(s,n,i)}var b;if(tr)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else lr?sr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(ir&&n.locale!==`ko`&&(lr||x!==`onCompositionStart`?x===`onCompositionEnd`&&lr&&(b=wn()):(xn=i,Sn=`value`in xn?xn.value:xn.textContent,lr=!0)),y=Ed(r,x),0<y.length&&(x=new Hn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=cr(n),b!==null&&(x.data=b)))),(b=rr?ur(e,n):dr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Hn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=_n(e,n),i!=null&&r.unshift(Td(e,i,a)),i=_n(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=_n(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=_n(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||en(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&en(e,``+r);break;case`className`:Rt(e,`class`,r);break;case`tabIndex`:Rt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Rt(e,n,r);break;case`style`:rn(e,r,o);break;case`data`:if(t!==`object`){Rt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=cn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=cn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ln);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=cn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Lt(e,`popover`,r);break;case`xlinkActuate`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Lt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=on.get(n)||n,Lt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:rn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?en(e,r):(typeof r==`number`||typeof r==`bigint`)&&en(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=ln);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!At.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Lt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Yt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Zt(e,!!r,n,!0):Zt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}$t(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(an(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Jt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Zt(e,!!n,n?[]:``,!1):Zt(e,!!n,t,!0)):Zt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Qt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(an(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?ks(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=qt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+qt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+qt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+qt(n.imageSizes)+`"]`)):i+=`[href="`+qt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+qt(r)+`"][href="`+qt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Ot(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Dt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Ot(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=_e.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Dt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Dt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Dt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+qt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Ot(t),e.head.appendChild(t))}function Pf(e){return`[src="`+qt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+qt(n.href)+`"]`);if(r)return t.instance=r,Ot(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ot(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Ot(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Ot(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Ot(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ot(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[ht]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ot(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Ot(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=hi(3,null,null,t),e.current=a,a.stateNode=e,t=pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ka(a),e}function tp(e){return e?(e=pi,e):pi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ja(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ya(e,r,t),n!==null&&(hu(n,e,t),Xa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=dt(t);var n=ui(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Fe()+500,id(0,!1))}}break;case 31:case 13:s=ui(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=dn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);un=r,n.target.dispatchEvent(r),un=null}else return t=Tt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,Ds(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{We=zp.inject(Rp),Ge=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Xs,s=Zs,c=Qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/interview-app/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=v(t,n),t=s(t),t in y)return;y[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:_,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),ee=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,S=/^[\\/]{2}/;function C(e,t){return t+e.replace(/\\/g,`/`)}var te=`popstate`;function ne(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function re(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=ce(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),oe(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:se(t))}function r(e,t){T(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return le(t,n,r,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ie(){return Math.random().toString(36).substring(2,10)}function ae(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function oe(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ce(t):t,state:n,key:t&&t.key||r||ie(),mask:i}}function se({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ce(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function le(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ne(e)?e:oe(h.location,e,t);n&&n(r,e),l=u()+1;let d=ae(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ne(e)?e:oe(h.location,e,t);n&&n(r,e),l=u();let i=ae(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return E(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(te,d),c=e,()=>{i.removeEventListener(te,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function E(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:se(t);return i=i.replace(/ $/,`%20`),!n&&S.test(i)&&(i=r+i),new URL(i,r)}function D(e,t,n=`/`){return ue(e,t,n,!1)}function ue(e,t,n,r,i){let a=ke((typeof t==`string`?ce(t):t).pathname||`/`,n);if(a==null)return null;let o=i??fe(e),s=null,c=Oe(a);for(let e=0;s==null&&e<o.length;++e)s=we(o[e],c,r);return s}function de(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function fe(e){let t=pe(e);return O(t),t}function pe(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Le([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),pe(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Se(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=De(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of me(e.path))a(e,t,!0,n)}),t}function me(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=me(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function O(e){e.sort((e,t)=>e.score===t.score?Ce(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var he=/^:[\w-]+$/,ge=3,_e=2,ve=1,ye=10,be=-2,xe=e=>e===`*`;function Se(e,t){let n=e.split(`/`),r=n.length;return n.some(xe)&&(r+=be),t&&(r+=_e),n.filter(e=>!xe(e)).reduce((e,t)=>e+(he.test(t)?ge:t===``?ve:ye),r)}function Ce(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function we(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Ee(u,l,s.matcher,s.compiledParams):Te(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Te({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Le([a,d.pathname]),pathnameBase:ze(Le([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Le([a,d.pathnameBase]))}return o}function Te(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=De(e.path,e.caseSensitive,e.end);return Ee(e,t,n,r)}function Ee(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function De(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Oe(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function ke(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ae(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ce(e):e,a;return n?(n=Ie(n),a=n.startsWith(`/`)?je(n.substring(1),`/`):je(n,t)):a=t,{pathname:a,search:Be(r),hash:Ve(i)}}function je(e,t){let n=Re(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Me(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ne(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Pe(e){let t=Ne(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Fe(e,t,n,r=!1){let i;typeof e==`string`?i=ce(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),Me(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),Me(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),Me(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ae(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ie=e=>e.replace(/[\\/]{2,}/g,`/`),Le=e=>Ie(e.join(`/`)),Re=e=>e.replace(/\/+$/,``),ze=e=>Re(e).replace(/^\/*/,`/`),Be=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ve=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,He=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ue(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function We(e){return Le(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ge=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ke(e,t){let n=e;if(typeof n!=`string`||!ee.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ge)try{let e=new URL(window.location.href),r=S.test(n)?new URL(C(n,e.protocol)):new URL(n),a=ke(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var qe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(qe);var Je=[`GET`,...qe];new Set(Je);var Ye=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Xe(e){try{return Ye.includes(new URL(e).protocol)}catch{return!1}}var Ze=x.createContext(null);Ze.displayName=`DataRouter`;var Qe=x.createContext(null);Qe.displayName=`DataRouterState`;var $e=x.createContext(!1);function et(){return x.useContext($e)}var tt=x.createContext({isTransitioning:!1});tt.displayName=`ViewTransition`;var nt=x.createContext(new Map);nt.displayName=`Fetchers`;var rt=x.createContext(null);rt.displayName=`Await`;var it=x.createContext(null);it.displayName=`Navigation`;var at=x.createContext(null);at.displayName=`Location`;var ot=x.createContext({outlet:null,matches:[],isDataRoute:!1});ot.displayName=`Route`;var st=x.createContext(null);st.displayName=`RouteError`;var ct=`REACT_ROUTER_ERROR`,lt=`REDIRECT`,ut=`ROUTE_ERROR_RESPONSE`;function dt(e){if(e.startsWith(`${ct}:${lt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ft(e){if(e.startsWith(`${ct}:${ut}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new He(t.status,t.statusText,t.data)}catch{}}function pt(e,{relative:t}={}){w(mt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(it),{hash:i,pathname:a,search:o}=bt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Le([n,a])),r.createHref({pathname:s,search:o,hash:i})}function mt(){return x.useContext(at)!=null}function k(){return w(mt(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(at).location}var ht=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function gt(e){x.useContext(it).static||x.useLayoutEffect(e)}function _t(){let{isDataRoute:e}=x.useContext(ot);return e?zt():vt()}function vt(){w(mt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(Ze),{basename:t,navigator:n}=x.useContext(it),{matches:r}=x.useContext(ot),{pathname:i}=k(),a=JSON.stringify(Pe(r)),o=x.useRef(!1);return gt(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(T(o.current,ht),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Fe(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Le([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}x.createContext(null);function yt(){let{matches:e}=x.useContext(ot);return e[e.length-1]?.params??{}}function bt(e,{relative:t}={}){let{matches:n}=x.useContext(ot),{pathname:r}=k(),i=JSON.stringify(Pe(n));return x.useMemo(()=>Fe(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function xt(e,t){return St(e,t)}function St(e,t,n){w(mt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(it),{matches:i}=x.useContext(ot),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Vt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=k(),d;if(t){let e=typeof t==`string`?ce(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):D(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=kt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Le([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Le([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(at.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Ct(){let e=Rt(),t=Ue(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var wt=x.createElement(Ct,null),Tt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ft(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement(ot.Provider,{value:this.props.routeContext},x.createElement(st.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(Dt,{error:e},t):t}};Tt.contextType=$e;var Et=new WeakMap;function Dt({children:e,error:t}){let{basename:n}=x.useContext(it);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=dt(t.digest);if(e){let r=Et.get(t);if(r)throw r;let i=Ke(e.location,n),a=i.absoluteURL||i.to;if(Xe(a))throw Error(`Invalid redirect location`);if(Ge&&!Et.get(t))if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Et.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function Ot({routeContext:e,match:t,children:n}){let r=x.useContext(Ze);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(ot.Provider,{value:e},n)}function kt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:We(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||wt,o&&(s<0&&c===0?(Vt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(Ot,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(Tt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function At(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function jt(e){let t=x.useContext(Ze);return w(t,At(e)),t}function Mt(e){let t=x.useContext(Qe);return w(t,At(e)),t}function Nt(e){let t=x.useContext(ot);return w(t,At(e)),t}function Pt(e){let t=Nt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ft(){return Pt(`useRouteId`)}function It(){let e=Mt(`useNavigation`);return x.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function Lt(){let{matches:e,loaderData:t}=Mt(`useMatches`);return x.useMemo(()=>e.map(e=>de(e,t)),[e,t])}function Rt(){let e=x.useContext(st),t=Mt(`useRouteError`),n=Pt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function zt(){let{router:e}=jt(`useNavigate`),t=Pt(`useNavigate`),n=x.useRef(!1);return gt(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{T(n.current,ht),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Bt={};function Vt(e,t,n){!t&&!Bt[e]&&(Bt[e]=!0,T(!1,n))}x.memo(Ht);function Ht({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return St(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Ut({to:e,replace:t,state:n,relative:r}){w(mt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=x.useContext(it);T(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=x.useContext(ot),{pathname:o}=k(),s=_t(),c=Fe(e,Pe(a),o,r===`path`),l=JSON.stringify(c);return x.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Wt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Gt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!mt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ce(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=x.useMemo(()=>{let e=ke(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(it.Provider,{value:c},x.createElement(at.Provider,{children:t,value:h}))}function Kt({children:e,location:t}){return xt(qt(e),t)}x.Component;function qt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,qt(e.props.children,i));return}w(e.type===Wt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=qt(e.props.children,i)),n.push(a)}),n}var Jt=`get`,Yt=`application/x-www-form-urlencoded`;function Xt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Zt(e){return Xt(e)&&e.tagName.toLowerCase()===`button`}function Qt(e){return Xt(e)&&e.tagName.toLowerCase()===`form`}function $t(e){return Xt(e)&&e.tagName.toLowerCase()===`input`}function en(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function tn(e,t){return e.button===0&&(!t||t===`_self`)&&!en(e)}var nn=null;function rn(){if(nn===null)try{new FormData(document.createElement(`form`),0),nn=!1}catch{nn=!0}return nn}var an=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function on(e){return e!=null&&!an.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Yt}"`),null):e}function sn(e,t){let n,r,i,a,o;if(Qt(e)){let o=e.getAttribute(`action`);r=o?ke(o,t):null,n=e.getAttribute(`method`)||Jt,i=on(e.getAttribute(`enctype`))||Yt,a=new FormData(e)}else if(Zt(e)||$t(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?ke(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Jt,i=on(e.getAttribute(`formenctype`))||on(o.getAttribute(`enctype`))||Yt,a=new FormData(o,e),!rn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Xt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Jt,r=null,i=Yt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var cn={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},ln=/[&><\u2028\u2029]/g;function un(e){return e.replace(ln,e=>cn[e])}function dn(e,t){if(e===!1||e==null)throw Error(t)}function fn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&ke(i.pathname,t)===`/`?i.pathname=`${Re(t)}/_root.${r}`:i.pathname=`${Re(i.pathname)}.${r}`,i}async function pn(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function mn(e){return e!=null&&typeof e.page==`string`}function hn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function gn(e,t,n){return xn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await pn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(hn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function _n(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function vn(e,t,{includeHydrateFallback:n}={}){return yn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function yn(e){return[...new Set(e)]}function bn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function xn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!mn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(bn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Sn(){let e=x.useContext(Ze);return dn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Cn(){let e=x.useContext(Qe);return dn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var wn=x.createContext(void 0);wn.displayName=`FrameworkContext`;function Tn(){let e=x.useContext(wn);return dn(e,`You must render this element inside a <HydratedRouter> element`),e}function En(e,t){let n=x.useContext(wn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Dn(s,p),onBlur:Dn(c,m),onMouseEnter:Dn(l,p),onMouseLeave:Dn(u,m),onTouchStart:Dn(d,p)}]:[a,f,{}]:[!1,f,{}]}function Dn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function On({page:e,...t}){let n=et(),{nonce:r}=Tn(),{router:i}=Sn(),a=x.useMemo(()=>D(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?x.createElement(An,{page:e,matches:a,...t}):x.createElement(jn,{page:e,matches:a,...t})):null}function kn(e){let{manifest:t,routeModules:n}=Tn(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return gn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function An({page:e,matches:t,...n}){let r=k(),{future:i}=Tn(),{basename:a}=Sn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=fn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function jn({page:e,matches:t,...n}){let r=k(),{future:i,manifest:a,routeModules:o}=Tn(),{basename:s}=Sn(),{loaderData:c,matches:l}=Cn(),u=x.useMemo(()=>_n(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>_n(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=fn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>vn(d,a),[d,a]),m=kn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Mn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Nn&&(window.__reactRouterVersion=`7.18.2`)}catch{}function Pn({basename:e,children:t,useTransitions:n,window:r}){let i=x.useRef();i.current??=re({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(Gt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function Fn({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(Gt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}Fn.displayName=`unstable_HistoryRouter`;var In=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=x.useContext(it),v=typeof l==`string`&&ee.test(l),y=Ke(l,h);l=y.to;let b=pt(l,{relative:r}),S=k(),C=null;if(o){let e=Fe(o,[],S.mask?S.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Le([h,e.pathname])),C=g.createHref(e)}let[te,ne,re]=En(n,p),w=Un(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function T(t){e&&e(t),t.defaultPrevented||w(t)}let ie=!(y.isExternal||i),ae=x.createElement(`a`,{...p,...re,href:(ie?C:void 0)||y.absoluteURL||b,onClick:ie?T:e,ref:Mn(m,ne),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return te&&!v?x.createElement(x.Fragment,null,ae,x.createElement(On,{page:b})):ae});In.displayName=`Link`;var Ln=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=bt(a,{relative:c.relative}),d=k(),f=x.useContext(Qe),{navigator:p,basename:m}=x.useContext(it),h=f!=null&&$n(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=ke(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,ee=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:ee,isTransitioning:h},C=b?e:void 0,te;te=typeof n==`function`?n(S):[n,b?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ne=typeof i==`function`?i(S):i;return x.createElement(In,{...c,"aria-current":C,className:te,ref:l,style:ne,to:a,viewTransition:o},typeof s==`function`?s(S):s)});Ln.displayName=`NavLink`;var Rn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Jt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=x.useContext(it),g=Kn(),_=qn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&ee.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Rn.displayName=`Form`;function zn({getKey:e,storageKey:t,...n}){let r=x.useContext(wn),{basename:i}=x.useContext(it),a=k(),o=Lt();Zn({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Xn(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return n.nonce==null&&r?.nonce&&(n.nonce=r.nonce),x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${un(JSON.stringify(t||Jn))}, ${un(JSON.stringify(s))})`}})}zn.displayName=`ScrollRestoration`;function Bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vn(e){let t=x.useContext(Ze);return w(t,Bn(e)),t}function Hn(e){let t=x.useContext(Qe);return w(t,Bn(e)),t}function Un(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=_t(),d=k(),f=bt(e,{relative:o});return x.useCallback(p=>{if(tn(p,t)){p.preventDefault();let t=n===void 0?se(d)===se(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Wn=0,Gn=()=>`__${String(++Wn)}__`;function Kn(){let{router:e}=Vn(`useSubmit`),{basename:t}=x.useContext(it),n=Ft(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=sn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Gn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function qn(e,{relative:t}={}){let{basename:n}=x.useContext(it),r=x.useContext(ot);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...bt(e||`.`,{relative:t})},o=k();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Le([n,a.pathname])),se(a)}var Jn=`react-router-scroll-positions`,Yn={};function Xn(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:ke(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Zn({getKey:e,storageKey:t}={}){let{router:n}=Vn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Hn(`useScrollRestoration`),{basename:a}=x.useContext(it),o=k(),s=Lt(),c=It();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Qn(x.useCallback(()=>{if(c.state===`idle`){let t=Xn(o,s,a,e);Yn[t]=window.scrollY}try{sessionStorage.setItem(t||Jn,JSON.stringify(Yn))}catch(e){T(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Jn);e&&(Yn=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Yn,()=>window.scrollY,e?(t,n)=>Xn(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{T(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Qn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function $n(e,{relative:t}={}){let n=x.useContext(tt);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Vn(`useViewTransitionState`),i=bt(e,{relative:t});if(!n.isTransitioning)return!1;let a=ke(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=ke(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Te(i.pathname,o)!=null||Te(i.pathname,a)!=null}var er=g(),tr={chapters:[{id:1,title:`基本素质`,sections:[{title:`说明人品的全真题`,intro:`或许有人会说在工作当中是不需要人品的考核的,既然是工作,只要拥有工作能力,能把工作做好即可,至于个人的人品又与公司何干呢?殊不知,个人的人品是直接影响了此人的做事方式的,如果是一个人品不正的人,在做事之时就难免会产生私心,就很难顾全大局,而任何一家企业都不希望因一个员工的不合作而影响了整体团队的效率。`},{title:`说明责任的全真题`,intro:`或许有人会说责任心只体现在家庭当中,其实工作当中更需要责任心,一个拥有责任心的人,不仅会全力以赴地把自己分内的事情做完,更会在事情遇到障碍时承担起不利的后果,总结经验,继续去克服困难。而一个没有责任心的员工,不但不能把分内的工作做完,对工作偷工减料,还会逃避责任,不面对困难,使得工作进程停滞不前。`},{title:`说明敬业的全真题`,intro:`敬业和责任有着相同之处,又有着稍许的区别。一个敬业的员工是不仅能够尽心尽责地把自己分内的工作做好,还能下意识地义务去帮助他人做一些分外的事情。一个拥有着敬业精神的员工，不仅把工作当做工作来做，还把工作当做事业来做，不仅把工作当做为他人打工，而且把工作看做是为自己做事！`},{title:`例题 3:你是如何理解`,intro:``},{title:`说明自信的全真题`,intro:`或许有些人会认为自信是个人的事情,与企业无关。殊不知,一个人的自信与否是能直接影响到他的工作效率的。一个自信的员工,无论面对着多么困难的工作,都能相信自己的能力,相信自己必定能完成它,有着这股信念,他就会全力以赴去克服种种困难。反之,一个没有自信的员工,只要稍微遇到一些工作中的困难,就会唉声叹气,不知所措。`},{title:`说明忠诚的全真题`,intro:`或许你会认为忠诚仅仅只是诚实的意思,忠诚与否就是会否偷拿公司的东西。其实,忠诚的含义并非仅仅如此,除了含有诚实正直之意外,切勿忘了“忠诚”的“忠”字,即是代表对企业的忠心!对企业忠心,即是能把企业当做自己的家来看待,一切都以大局为主,而不会为了私人利益而出卖企业的集体利益,或是因个人的爱恨而使得企业遭到严重的损失。`},{title:`说明正直的全真题`,intro:`正直不仅仅指的是为人诚实可靠,更含有敢作敢当、不畏强势的意思。一个正直的员工,是能够有着勇气来坚持自己的信念,坚持把事情做好,在遇到障碍的时候,也能够义无反顾,坚持自己所认为是正确的事情,而反对那些错误的事情,能够坚持正途,还能勇于反对强势。`}]},{id:2,title:`智商测试`,sections:[{title:`关于推理能力的全真题`,intro:`推理能力就是利用已知信息和已掌握的知识,通过分析、判断、归纳和总结等方法,得出结论,找到规律,抓住事物之间的关系,预测出事件的发展趋势,最终找到解决问题的途径和方法。`},{title:`关于反应能力的全真题`,intro:`一个人的反应能力指的是此人的大脑从接受信息、储存信息到分解信息，以至最后对此作出恰当的反应。任何一家企业都想招聘到拥有较强的反应能力的员工，此类员工心思细腻，头脑灵活，反应灵敏，能应对紧急事件，为企业带来强有力的、出乎意料的收获。 反应能力是一个人大脑接受信息、储存信息、计算信息再到发出指令的过程。因此，从一个人反应的快慢就可以看出其思维水平和相关阅历的程度。`},{title:`关于分析能力的全真题`,intro:`分析能力即是对已知的信息进行分析总结,得出规律,最终作出判断。任何一家企业都想招聘具有分析能力的员工,此类员工能够有效地利用已知信息,具有敏锐的目光,拥有独到的见解,不仅能提高团队的工作效率,还能够为企业提供灵感,开拓道路。`},{title:`关于数学能力的全真题`,intro:`从数学的水平能力中,可以看到对方的智力水平、计算能力以及逻辑思维能力,因此,考察求职者的数学能力也是500强企业不可或缺的一个环节,甚至可以说,数学能力在很大程度上决定了求职者能否成功进入世界500强企业。`},{title:`关于创造能力的全真题`,intro:`员工的创造能力指的是一个员工从已知的信息和知识当中获得灵感，从而产生了某些新奇、独特的想法，公司可以将这些想法实施化，最终生产出具有价值的产品。因此，一个具有创造能力的员工，往往能给公司带来更多的灵感，也能带动公司的创新精神。`},{title:`关于思维能力的全真题`,intro:`思维能力就是我们看问题、思考问题的方式,思维能力强的人看问题就会看得透彻深入,分析市场也能分析得全面周到、切中要点,最终能作出明确的判断。因而,企业自然希望能招入一些思维能力强的员工。`},{title:`关于逻辑分析能力的全真题`,intro:`逻辑分析能力是世界500企业对员工的一个重要的考察方面。`},{title:`关于记忆能力的全真题`,intro:`具备较强的记忆能力是世界500强企业对其员工的基本要求之一。`}]},{id:3,title:`工作能力`,sections:[{title:`考核领导能力的全真题`,intro:`或许你会认为你应聘的只是普通职业职位,不需要拥有领导能力,但是即便是普通职位,企业也希望你能拥有着号召力和说服别人的能力,更何况,企业都希望能拥有着积极上进的员工,希望拥有着具有领导潜能的员工,以便以后能从中提取出优秀的经理人来。`},{title:`考核沟通能力的全真题`,intro:`企业是一个集体的团队,而这个团队是由诸多性格不一的人组成的,如果大家都只是闭门造车、不互相沟通的话,只会造成 $1 + 1 < 2$ 的局面,因为或许你现在所从事的事情,或许别人也正在执行,如果互不透风的话,就会造成浪费人员资源,同样,或许另外一个部门没有完全理解你的意思,把事情办成了另外一样,就会面临返工的结果。种种的这些都会严重浪费企业的资源,影响企业的运营。`},{title:`考核学习能力的全真题`,intro:`社会在不断进步,人们的要求也在不断提高,在这个快速发展的社会里,如果你只愿意停滞不前的话,最终是会被淘汰的,所谓的不进则退就是如此。所以,一个员工只有有着不断学习的精神,才能跟企业发展的步伐一致,也才能给企业带来更多新鲜的事物和创新的灵感。`},{title:`考核计划能力的全真题`,intro:`作为一名白领,每天都会面临着诸多繁冗的事情,如果你没有很好的计划能力的话,只会让这些事情越积越多,以至让这些事情彻底压垮你。但是如果你有着很好的计划能力的话,你就能很有序地把事情分类,按序完成它!所以,作为一名优秀员工,你应该学会去有效地挨个解决问题,而不是让问题积少成多地压倒你!`},{title:`考核适应能力的全真题`,intro:`踏入一个新的企业,接触了新的人和新的物,面对着新的企业文化,员工必须以最快的速度适应这个新的环境,才能融合到新的工作运转当中,才能跟得上大家的步伐,如果和新环境格格不入的话,不仅不会给自己的工作带来提升,还会影响到整个集体的效率,给大家带来负担,影响到企业的运转。`},{title:`考核团队合作能力的全真题`,intro:`在任何一家企业里,协作精神都是最为重要的,也只有把 $1 + 1 > 2$ 的合作精神发挥到极致,工作才能达到最大的效率,企业也才能取得最大的效益。只要有一个员工不合作,就成为了团队的一个包袱,严重影响到整体的运转,是典型的“拖后腿”型人物!`},{title:`考核客户服务能力的全真题`,intro:`或许很多人都会认为, 客户服务仅仅是售后服务人员或服务型员工才应有的素质, 但是在当今随着竞争越来越激烈, 客户对产业的要求越来越高, 打造一流的客户服务能力也就成为了企业竞争的新焦点, 所以, 对面试人员有关于客户服务能力的考察也就越来越重视了。`},{title:`考核压力管理能力的全真题`,intro:`随着经济越来越快速,商业也运转得越来越快,工作的效率要求也越来越高,白领的压力也是越来越大,如果员工没有较强的抗压能力,面对这繁重的工作任务,就会产生逃避的心理,不仅使得自己的工作处在停滞的状态,也会影响到企业的整个运转。`},{title:`考核解决问题能力的全真题`,intro:`在这个快速发展的社会里,企业的运转更是一刻不能停,否则会带来严重的后果,但是在企业的运转过程中,肯定会遇到一些出乎意料的障碍和挫折,当问题接踵而至的时候,员工会如何处理?如何处理才能令事情在最短的时间内解决?这是影响工作效率的原因之一。所以解决问题的能力也成为世界500强企业对员工不可忽视的要求。`},{title:`考核高效工作能力的全真题`,intro:`只有提高了个人的工作效率,才能提升团队集体的工作效率,才能为企业带来更多的效益。思科公司董事长约翰·钱伯斯曾说过:一流的企业培育高效能员工;高效能员工造就一流的企业。由此可见,500强企业面试官很重视对求职者工作效率和方法的考查。`},{title:`考核人际公关能力的全真题`,intro:``}]},{id:4,title:`分类面试`,sections:[{title:`/第四章/ 世界 500 强企业分类面试全真题`,intro:`1. 说明个人优点的全真题 2. 说明个人成就失败的全真题 3. 说明个人发展规划的全真题 4. 说明学历背景的全真题 5. 说明工作经验的全真题 6. 说明相关职位理解的全真题 7. 说明兼职经验的全真题`},{title:`说明个人优点的全真题`,intro:``},{title:`例题1:你认为你最大的优点`,intro:``},{title:`例题 4:你为什么觉得自己能够在这个职位`,intro:``},{title:`说明个人成就失败的全真题`,intro:``},{title:`例题 2:你认为你在以往的工作经历中所获得的最大成就和失败`,intro:``},{title:`说明个人发展规划的全真题`,intro:``},{title:`说明学历背景的全真题`,intro:``},{title:`说明工作经验的全真题`,intro:``},{title:`说明相关职位理解的全真题`,intro:``},{title:`说明兼职经验的全真题`,intro:``},{title:`例题 3: 在校期间,你有过哪些社会实践经验`,intro:``}]},{id:5,title:`职位面试`,sections:[{title:`行政职位全真题`,intro:``},{title:`人力资源职位全真题`,intro:``},{title:`销售职位全真题`,intro:``},{title:`例题3:请问那你为什么会来应聘这个职位`,intro:``},{title:`技术职位全真题`,intro:``},{title:`市场职位全真题`,intro:``},{title:`编辑职位全真题`,intro:``}]},{id:6,title:`名企面试解析`,sections:[{title:`微软公司`,intro:`【微软公司介绍】

微软公司创建于 1975 年, 是目前全球最大的电脑软件提供商, 现有雇员 6.4 万人。

微软于 1992 年在中国北京设立了首个代表处,此外,相继在中国成立了微软中国研究开发中心、微软全球技术支持中心和微软亚洲研究院等科研、产品开发和技术支持服务机构。

【微软招聘的特点】

用户搜索

该企业喜欢在用户中检索人才。在微软公司的网站上，每月都有数万个用户登录,他们主要是检索资料。微软编有一个专用程序,专门负责统计出用户所使用的关键词,从统计结果可分析出该用户的兴趣爱好及技术水平(比如是否会使用C语言)。随之,企业将根据检索出来的结果列出招聘对象,然后打电话给对方邀请进行面试。

【电话交流】

一般情况下,微软的面试形式为面对面交谈,但是如果条件不允许的话,也会通过长途电话进行交谈。

【过五关斩六将】

微软招聘的时间较长,可谓为“马拉松面试”,求职者需要与部门工作人员、部门经理、副总裁、总裁等五六个人交谈,每次交谈约为一小时,交谈的内容天马行空。除回避信仰、民族歧视、性别歧视等敏感问题之外,其他问题皆都可能涉及。

【面试人员之间的“互相通气”】

每一轮面试完毕,此轮的面试人员都会给其他的面试人员就此轮面试的情况进行汇报,主要是通过电子邮件的形式,向其他的面试人员发表他对此求职者的赞赏、批评、疑问以及评估。评估均以四等列出:强烈赞成聘用;暂时可考虑聘用;不能聘用;绝对不能聘用。

【遇到两个“NO”即被淘汰】

在如此“长龙”般的面试环节当中,如果有两位面试人员对求职者说“NO”,即说明此求职者已被淘汰。

【微软招聘所关注的问题】

(1) 求职者的反应速度和应变能力。

(2)求职者的口才。口才是表达思维的通道,是交流感情的纽带,是沟通的基础。据说,比尔·盖茨每遇上口齿不灵的求职者,便会摆出满脸不耐

烦的样子。

(3)求职者的创新能力。对于微软来说,只是有经验而没有创新能力、只会墨守成规的工作方式,不是企业所提倡和需要的。

(4)求职者的技术背景。企业会因此而要求求职者当场进行编程。

(5)求职者的性格爱好和文化修养。此方面的考察,微软一般会通过与求职者共进午餐或闲谈进行考察。

专业工程师极有可能提出的问题

(1) 简单介绍一些做过或研究过的项目经历。

(2) 一个 MXN 矩阵 A, 要求: 由随即数形成大写字母构成的数组, 每个元素的字符个数由随机数产生, 范围为 1~7, 显示矩阵中最长的元素。

外方人员极有可能提出的英语测试

(1) 你的 C 语言如何?

(2) Function 怎么传递参数?

(3) heap 和 stack 有什么区别?

(4) 写一段 Function to reverse single link list。

微软分公司的老总极有可能提出的问题

(1) 怎么生成一些随机数, 从 0 到 52, 要求是没有重复的。

(2) Given a value $\\mathbf{a}$ . nd a binary search tree.

Print all the paths(if there exists more than one) which snm up to that value. It can be any path in the tree. It doesn't have to be from the root.

微软招聘总经理极有可能提出的问题

(1)某手机厂家由于设计失误,有可能造成电池寿命比原来设计的寿命短一半(不是冲放电时间),解决方案就是免费更换电池或给50元购买该厂家新手机的折换券。请给所有已购买的用户写信告诉其解决方案。

(2)一高层领导在参观某博物馆时,向博物馆馆员小王要了一块明代的城砖作为纪念,按国家规定,任何人不得将博物馆收藏品变为私有。博物馆馆长需要如何写信给这位领导将城砖取回。

(3) 营业员小姐由于工作失误, 将 2 万元的笔记本电脑以 1.2 万元错卖给李先生, 王小姐的经理怎么写信给李先生试图将钱要回来?

【成功面试微软公司的案例】

【周先生的故事】

记得那一次,微软打算在交通大学和复旦大学等名校招30个实习生,其中包括硕士生和博士生在内。虽然我在通用电气公司做过一段时间的兼职,技术水平也还行,但是就整体条件来说我并不占优势。

在面试之前,我就事先准备了一些有关微软的背景资料,比如微软在全世界总共有多少员工、微软的发展历程,还有比尔·盖茨提出的第一个远景目标等。

在面试过程中, 在宣讲会的这个环节上, 微软的 HR 摘了个“智力提问”, 其中有一个人问题是“微软的‘生日’是哪一天?”我立即举手回答, 奖品是件微软 T 恤衫。

在宣讲会这个环节之后是笔试,再接着是5轮面试。在考试间隙之间,我赶紧回到宿舍上网查资料,因为在之前面试上听到微软技术中心的总经理提到一种最新的编程语言XML。我对这个编程的概念很模糊,所以赶紧补补课。

我很快地浏览了一篇介绍 XML 的英文文章后,很快就跑到教室考试。考卷第一部分是排列组合和 IQ 题,还有一部分是 IT 概念题,比如微软在 net 之前还提出过什么概念。这些问题对于我来说都比较轻松,因为之前我经常会在《计算机世界报》上看到这种类型的题。中间一部分是编程题,我轻松解出第一道,但是对于另一道题却感到比较难解,只能凭借感觉答题。

晚上9点半,轮到我面试时,我刚一进门,就看到面试人员正在问一个毕业于计算机专业的女孩子有关“Windows NT系统的安全性”的问题,那位女孩子一无所知。轮到我面试时,我一开始就说道:“你刚才问的那个……我知道。”我就举手了,因为恰好这个问题我曾在一个惠普公司的讲座上听到过。听我论述了一遍,面试人员就告诉我:“你过了。”

第二轮面试时,面试人员问我的兴趣爱好是什么,我立即回答说:“我对XML很感兴趣!”我的回答顿时引来了面试人员的兴趣:“那你介绍介绍

XML。”很快地,我就把上次我在网上所看到的那篇英文文章大致“背”了出来,比如 XML 的原理、好处、应用前景等。面试人员听完了,就让我用 XML 写个算法,我只好实话实说:“我只知道原理,不知道具体怎么写。但是只要给我时间去学,我肯定能在最快的时间里学会。”

接下来的面试就不像之前那么轻松了,气氛很紧张。首先当场就让我们用 C 语言编一段程序。我先是画了 5 分钟草稿,面试人员觉得我的方法并不是特别好,就写了一段新的给我看。我很不服气,就跟他争执讨论了一下,直到他说得我心服口服了我才作罢。不过也许正是我的这点求知欲和执著精神给我加了不少的分。

在最后一轮的面试里,面试人员主要问的都是一些个人情况,我都很老实地回答了,比如曾在小学时就在少年宫学过编程,中学时也曾在中关村搞过电脑等。

后来我才知道,在那次招聘成功的个人中,只有我是非技术专业的。我想,可能是我当初那股热情、求知欲和闯劲吸引了微软……

【史蒂文斯的故事】

史蒂文斯曾经在一家软件公司里干过8年的程序员，在第八个年头，他的第三个儿子刚刚降生，正是人生当中最需要收入的时候。但是就是在这时候，公司却倒闭了，作为丈夫和父亲的他不得不为生计重新找工作，他四处找工作找了一年，都是一无所获。

正在他灰心沮丧的时候,无意中却看到微软公司招聘程序员的广告,待遇相当不错,史蒂文斯立即就被吸引了参加了应聘。凭着过硬的专业知识,他轻松通过了笔试,对两天后的面试,史蒂文斯也充满信心。

但是让他始料未及的是,在面试时,面试人员主要提出的问题都是关于软件未来发展方向方面的,关于这点,他从来没有思考过,所以他最终惨遭出局。

但是也正是通过这次面试,微软公司对软件产业的理解,让史蒂文斯深受启发,视野也顿时开阔了许多。经过几度思考,史蒂文斯满怀感情地给微软写了一封感谢信:“感谢贵公司花费人力、物力,为我提供笔试、面试的机会,虽然名落孙山,但通过这次应聘使得我大长见识,从中获益匪浅。感谢你们为之付出的劳动!特写此信表示感谢!”总裁比尔·盖茨亲自接收了这

封信。

三个月后，微软公司出现职位空缺，史蒂文斯收到了录用通知书。

十几年后，凭着出色的业绩，史蒂文斯成了微软公司的副总裁。

面试失败,难免会心情难受,但是却不能因面试失败而怨天尤人,反而应该学会感激,因为每次面试、每次失败都是一次经验,我们都是可以从中学习到一些东西的,我们应该为自己的所得而感激,而不要老是紧盯着自己的所失而痛哭。史蒂文斯正是因为他的这种大度和乐观,给微软留下了深刻的印象,所以当公司出现职位空缺时,微软首先想到的就是他。

【大专生的故事】

在 2004 年, 邓中专考上了一所软件职院的软件技术系。大学期间, 他不仅努力学好功课, 还经常参加学校的社团组织活动, 并且还多次获得过荣誉称号和奖学金。

在 2006 年的暑假,当时还在读大二的邓中专就被一家网络公司录用了。学校考虑到他的实际情况,还因此特批他边上班边上学。

在工作期间,邓中专不仅利用业余时间把学校的功课做好,更是努力认真地投入到工作当中,正是因为他的认真学习的态度、积极努力的表现和出色的业绩,让他很快就得到了公司上下人员的赏识。

在一次项目验收中,原本是要求他辅助同事给几百名客户演示自己开发的软件。但是在演示过程中,同事因紧张而表现失常,差点就要以演示失败告终了。此时,邓中专很快站了出来,以他流利的语言,用很清晰的思路又把项目的设计完整地阐述了一遍,顿时博得了在场人员的热烈掌声。也正是因为此次的表现,邓中专被破格提拔为项目主管。

进入微软工作一直都是邓中专的梦想。为了这个梦想，他毅然辞掉了已经干得很不错的工作，为此得到了周遭许多人的不解，但是邓中专丝毫不为所动。2007年5月中旬，他给微软亚洲研究院发出了求职信。

一周后，邓中专接到了微软亚洲研究院给他打来的电话。

6月11日,邓中专在上海的微软亚洲研究院参加了复试。他先是以流利的英语和面试人员进行交流,接着又用中文详细讲述自己在公司担任的项目角色、开发经验和技术技巧等。面试人员听完之后,在黑板上给他出了几道数据结构和算法的题目,他当场就给做了出来,答题时间仅为10分钟。

不出意料地，邓中专最终被微软正式聘用。

【(1)一定要自信】

面试中要忘记自己是普通的大学毕业生,心中要有一个信念:我是一流的,一定能进入一流公司。心情平静,没有紧张和不安,面对唐骏时也一样。

【(2) 注重英语的发音】

英语出色,发音纯正,答题速度快,态度积极主动,充分表现自我。

【(3) 切忌忘记带证书】

要拿到一些证书,比如 MCSE 证书,微软正需要懂这方面的技术支持。

【(4)体现活泼开朗的性格】

外向、开朗的性格符合微软对技术支持的要求，“运动型”而不是“书斋型”的外形也易博得面试官的好感。

【(5) 诚实地回答问题】

许多大学生往往仅注重技术的提高,而忽略人品的培养。如撰写论文时,一稿多投、引用别人学说不加注明、不给项目协作者署名等“小事”,常使大学生的人品遭受考验,但很多学生对此并未意识到。面试中,诚信是最好的对策,不夸大已经取得的成绩,当被问到一个不懂的难题时学会说“不”,这是面试者最明智的回答。

【(6) 精力充沛】

连续 6 小时作战状态良好,证明体力好、精力充沛,符合 500 强企业工作强度大的要求。

【原微软(中国)有限公司总裁唐骏】

一般来说,面试者进来之前我通常都会花两三分钟看一下他们的背景资料和简历,但是这也不是最重要的,因为他(她)的技术等专业知识,这些在前面的面试人员都已经考查过了。而我主要是通过一些细小的细节判断他的为人作风,比如他的一个眼神、一个动作、一个举止,甚至是他报出自己的手机号码的节奏等,都能透露出他平常的作风。我一般都是通过这些小细节来判断他到底适合不适合我们的公司和这个职位。

在我面试的求职者中,我曾遇到过一位复旦的学生,当我问她对微软了解多少时,她没有回答。我就说道,你不知道,那就随便编一点也行啊。其实,我从看她的第一眼就能看出她的学习成绩不是太好,并且她来应聘微软之前也一点都没准备,但最终我还是录取了她,为什么呢?因为我觉得她有一点灵气,或者说就是我所说的 SENSE 很好。这说明了什么呢?说明她学东西很快,只要你给她一个合适的环境,她就会做得很好。果然不出我所料,她现在已经是一个部门的经理了。

其实,不是所有的公司都需要科学家式的人才,我们所需要的就是普通人,只要这个“普通人”有灵气、有悟性、有可塑性,就是我们所需要的。

还有一位上海交大的女学生, 她每一年的学习成绩都是名列前茅。她走进办公室的第一件事情就是脱下外套, 放在沙发上, 然后问我该坐哪个椅子。通过她的这些小细节, 我总结出: 一、这个人习惯以自我为中心; 二、这个人自我感觉非常好; 三、这个人不拘小节、大大咧咧。原本, 这三点并非是大缺点, 微软也不是都排斥、苛求的, 但是她应聘的职位是客户服务部工程技术师, 这是一个要求严格规范, 服务性、技术性强的工作, 而她的这三点恰恰和这个职业的要求是有所冲突的, 因此我得出她不是很适合这个岗位。如果她应聘市场推广部会更合适。

我认为,当前大学生所普遍欠缺的就是沟通的问题。你看到一些学生很能说能讲,其实能说能讲并不表示他(她)会沟通,因为或许他所说的并不能抓住重点,或是他在讲述当中并不懂得顾及交流对象等。而真正的沟通,不光指的是言语的交流,还包括表情、内心等,这点在我的面试当中是很重视的。另外,有些大学生还欠缺规矩和规范。很多大学生不懂得基本的礼仪和规矩,虽然我从没有因为这个原因而拒绝他们,但是如果他们拥有一些礼仪和规矩方面的优点,无疑是会让我给他们加分的。

【原微软人力官戴维·普里查】

很多人喜欢在面试当中故意出难题来刁难求职者,故意营造紧张的气氛,我是很反对这种做法的。因为在面试中,求职者本来就是顶着很大的压力的,如果我们再营造出紧张的气氛,就给求职者带来更大的压力了。所以,我更倾向于在面试时营造轻松的气氛,让求职者自由发挥自己的才能,我们希望通过给他们一个轻松的气氛让他们能找到最好的解题方案,我们也可以从中看到对方到底能有多少的创造力。无论是对于我们来说还是对于他们来说,即使他们没有被聘用,最起码我们也给了他们一个获得成功的机会。

此外,我们也很重视求职者的理解能力和吸收能力,看他(她)是否具有很强的可塑性。所以我们常会在上午教给求职者一些新的知识,下午则提出相关的问题,看他(她)究竟掌握了多少。

在求职者所回答的答案当中,我认为“这真是一个愚蠢的问题!”这个回答并不是错误或是糟糕的,只要他(她)能说出他(她)这样回答的理由,我甚至会认为对方是很有创新精神的。至于最糟糕的回答,我认为是:“我不知道,我也不知道如何计算。”

我记得我应聘微软时,印象最深的是斯蒂文斯先生(微软公司执行副总裁)提的问题:“您对什么感兴趣?”现在,我在面试中也常提这个问题。因为当求职者谈到自己感兴趣的东西(或熟悉的业务)时,一般都很放松,心情也比较愉悦,我们就可以很自然地插入一些问题,面试也就变成了一种双向交流。在这个过程中,我就可看出他(她)是否精于此道,他(她)对该业务的前景有何见解等。

微软亚洲研究院高校教育与合作总监华先生

我曾面试过上千名毕业生。如果让我给毕业生们提建议的话,无非就是三点:自信、细节、执著。通俗一点来讲,那就是胆大、心细、脸皮厚!

我在面试过程中,很是重视求职者的眼神和声音的。我所面试的毕业生当中,其中有85%、90%的毕业生都是眼睛朝下的,显得非常不自信,而一位成功者的眼睛要么是平视对方,要么是向上倾斜15°。另外,声音还要足够大。

另外,同学们来面试时也要注意着装,我记得曾有位同学穿着新衣服来面试,西装上带着商标,衬衫上还有褶痕,这都不合适。还有一位同学刚进入唐骏的房间手机就响了,他立即就接起来:“我现在正在面试,今晚咱们的聚会还在陆家嘴某某地啊,菜不要多点啊……”他刚挂电话,准备重新投入面试,唐骏就说话了:“谢谢,今天的面试到此结束。”事后,唐骏对这位男生的评价是:“不专业!”

曾有位学生物的学生来应聘微软, 面试失败后, 他不甘心, 就缠上了面试人员, 面试人员没办法, 就丢给他一大本四五百页的《WINDOWS 2000 NT-SERVER》, 让他一周后再来。面试人员以为这位同学应该死心了吧? 因为这本四五百页的专业书籍即使是对计算机专业的毕业生来说也是比较难以消化的, 更何况是学生物出身的他? 但是一个星期后, 他如约而至, 答题还是有点磕磕绊绊。又过了一个星期, 他带着他妈来了。当听完家长的述说后, 微软人员立刻就被感动了, 原来这位同学几周来每天在家苦读手册 20 小时! 最后, 唐总亲自拍板要人。对于我们来说, “技术功底”不是最主要的, 而“执著精神”是最关键的。

【微软亚洲研究院亚太高校及商务总经理陈博士】

对于我来说,良好的品质是职业道德的基础。因此,我挑选员工的第一标准是求职者是否具有良好的品质。其次,求职者的解决问题能力也是很重要的,因为面对工作时肯定会有许多新问题和障碍需要我们去解决的,所以求职者在面对困难时是退缩还是勇往直前,就显得尤为重要。最后,我还要测试求职者有没有快速学习的能力,在这个快速发展的社会里,新科技日新月异,没有快速学习的能力最终是会被淘汰的。

另外,我们还会通过和求职者一起讨论一些问题,来判断他有没有团队精神、责任心及他的工作热情、创新精神和独立工作能力等。

我们国内的人才普遍拥有的优点是有雄心壮志,面对困难时比较坚强,编程能力强,能吃苦耐劳等。与此同时,我们国内的人才也拥有着一些普遍存在的缺点,那就是创新精神不足,做事缺乏主动,独立从事研究的能力弱,对很多事没有主见,而且有想法不直接说,对新知识了解不够,不善于与人交流,缺乏合作精神。

我们企业所需要的人才是:软件基础理论扎实;系统分析与设计能力较强;具有熟练的系统开发、系统测试与系统维护技术和管理技能;有较强的项目管理能力和交流与组织协调能力;在企业既能适应软件产品研发,又能适应项目管理岗位;具备独立工作能力和创新意识。研究人员还应有长远的眼光和富于冒险的精神。

此外,我给我们大学生的一些建议就是:大学生应该诚实,要懂得守信,答应的事情就要尽量去完成;不能贪小便宜,比如使用公司设备办私事之类的；还有做事要踏实，不要急功近利，不要只做表面文章。

【回答案例】

它们并不都是圆的,有些是方的。的确有些圆井盖,但我也看过方的、长方的。

【试题点评】

该求职者的回答巧妙之处在于敢于提出自己的看法,而不被面试人员的问题吓跑,不限于在面试人员的威逼之下走进死胡同。

例题2:你让工人为你工作7天,回报是一根金条,这个金条平分成相连的7段,你必须在每天结束的时候给他们一段金条。如果只允许你两次把金条弄断,你如何给你的工人付费?

【答案解析】

分成1、2、4三段，第一天给1，第二天给2取回1，第三天给1，第四天给4取回1、2，第五天给1，第六天给2取回1，第七天给1。

例题3:你有四个装药丸的罐子,每个药丸都有一定的重量,被污染的药丸是没被污染的药丸的重量+1。只称量一次,如何判断哪个罐子的药被污染了?

【答案解析】

四个罐子中分别取1、2、3、4颗药丸，称出比正常重多少，即可判断出哪个罐子的药被污染了。

![image](https://cdn-mineru.openxlab.org.cn/result/2026-07-29/41667636-a61c-4249-ab3b-19118a2b2670/b2d1ec5d3a429c014c605ebc401ae7541fd409179e591ac62ad6ec5f55e45b7a.jpg)

例题 4: 门外三个开关分别对应室内三盏灯, 线路良好, 在门外控制开关时候不能看到室内灯的情况, 现在只允许进门一次, 确定开关和灯的对应关系?

【答案解析】

三个开关分别: 关、开、开 10 分钟, 然后进屋, 暗且凉的为开关 1 控制的灯, 亮的为开关 2 控制的灯, 暗且热的为开关 3 控制的灯。

例题 5:有一辆火车以每小时 15 公里的速度离开北京直奔广州,同时另一辆火车以每小时 20 公里的速度从广州开往北京。如果有一只鸟,以每小时 30 公里的速度和两辆火车同时启动,从北京出发,碰到另一辆车后就向相反的方向返回去飞,就这样依次在两辆火车之间来回地飞,直到两辆火车相遇。请问,这只鸟共飞行了多长的距离?

【答案解析】

求出火车相遇时间,鸟速乘以时间就是鸟飞行的距离。`},{title:`IBM`,intro:`【喜欢招收毕业生】

自 1996 年以来, 在 IBM 里, 通过校园招聘进入 IBM 的人才已经占员工总人数的 30% ~ 40%。其中, IBM 最喜欢合作的招聘网站是中华英才网, 每年招聘应届毕业生的人数已经突破两位数。

【(1) 网上投递简历】

IBM 主要委托中华英才网来接收和筛选简历。

【(2) 见面会】

几乎每个提交简历的同学都会收到参加英才见面会的邀请函。见面会会安排在大城市举行，求职者可以根据自己的条件就近进行参加。求职者可以通过此环节了解 IBM 的企业文化，并据此做一些笔试和面试的准备工作，求职者也可以根据自己的了解来确定求职目标。但是，值得注意的是，此环节并不是筛选应聘者的步骤之一，只是一个给求职者一个更近距离地了解企业文化的机会。

【(3)笔试】

中华英才网将受 IBM 的委托从求职者中选出一批合适的毕业生进行笔试。笔试全部以英文形式进行,并且皆是选择题。笔试的内容如下:

第一部分:矩阵变换,时间为15分钟。

第二部分:数列推理,时间为4分钟。

第三部分:数学计算题,共12道,时间为15分钟。

一面

面试人员为代表 IBM 的中华英才网的人力资源顾问。面试问题基本是固定的,主要内容为:英语自我介绍、性格素质盘问、职业生涯规划等。

另外,如果应聘 IBM 技术类相关职位的求职者需要翻译一小段文章,还要接受英语口语水平测试。

由此可见，在此轮面试当中偶尔需要用英语回答一两个问题。但是由于面试人员并非全是技术人员，所以也不会在此涉及太多有关技术类问题。

此轮面试极有可能出现的问题：

(1)谈谈你对自己所申请职位的了解。

(2)你在以前的项目工作中,学到了哪些经验可以用于现在的工作?

(3)你想告诉我关于你其他的一些东西吗?

(4)你还有什么要问的吗？

【二面】

此环节的面试人员为2~3个部门经理。面试问题因人及因岗位需求而异，主要为技术类问题，考察求职者是否适合该部门的工作，此外，还会考察应聘者的思维方式、解决问题的能力和学习能力。

通过第二轮面试的求职者将在两周之内拿到 Offer。

此环节面试极有可能出现的问题：

(1)用英文介绍一下自己。

(2)请说一下在你所编写的程序中应用到的安全技术。

(3)你对哪些数据库比较了解?

(4) 请说一下数据库的第一、第二、第三、BC 范式的定义。

【成功面试IBM公司的案例】

张先生(北大国际 MBA)的故事

2004 年 4 月, IBM 开始了“青出于蓝计划”和“蓝色之路计划”实习生全国招募活动, 张先生从网上报了名。

在笔试和第一轮面试当中,张先生顺利通过了。等到最后一轮面试那天, 张先生特意选了一套深蓝色西服、白衬衣和蓝色领带, 想更加贴近“蓝色巨人”的主题。

面试人员是一男一女。张先生面对的第一个问题是：“你知道 IBM 吗？”

“当然知道了。”张先生面带微笑，很自信地回答道。

接着张先生又很自信地说出了他对 IBM 的了解, 比如他小时候在学校用的第一台电脑就是 IBM; 他上大学时, IBM 正在宣传“四海一家的解决之道”; 现在他参加工作了, IBM 又提出了电子商务 (E-business) 的概念; 而目前 IBM 则已经进入了随需应变业务 (On Demand Business) 的时代等。

面试人员听了张先生的讲述之后,愣了一下,笑着说:“看来你比我还了解 IBM 啊。”

接着面试人员又问道：“你为什么想来 IBM 实习？”

恰好张先生在面试前的一晚就准备好了一个故事,此刻就把这个故事讲解给面试人员听:“我一直非常喜欢 IBM 公司,读完郭士纳先生的《谁说大象不能跳舞》后,我了解到 IBM 是如何通过转型度过最困难的时期。在北大国际 MBA 读书时,有幸听到 IBM 业务咨询部时大鲲先生的演讲和邝懋功先生对 IBM 文化的介绍,这使我更加了解了 IBM。”

“哦, HR 的 Michael。”两位面试官面面相觑地说了一句。

张先生和面试人员的距离越拉越近,张先生就接着说:“我是读 MBA 的,对管理很感兴趣。我来 IBM 实习是想知道 IBM 如何运作,我对 IBM 长盛不衰的秘密很好奇。”

“那你简单介绍一下以前的工作经历吧！”

“你为什么要去读 MBA 呢？”

• • • • •

问题一个接着一个,张先生越谈越畅快,面试的气氛也越来越融洽。

“你以前做过数据分析工作吗？”面试人员穷追不舍地提出了这个问题。

恰好这个问题张先生没有准备好,但是张先生的大脑飞快地转动了一下,灵感一现,就想到了“战略—市场—数据分析”。

“我在读 MBA 的时候作过许多案例分析,经常需要大量数据分析为战略决策提供支持。”他特别加强了“数据分析”和“战略决策”的语气。“现在我们正在上市场营销的课,我们分为 5 个组,每组 5 个同学,在一款电脑游戏中模拟经营一家公司,最后以股票价格决定胜负。市场、财务、运营、服务,每个模块都需要看大量报表、报告，作大量分析，为战略和执行作出决策。”

“我培训时也玩过这种游戏，”面试官有些兴奋，“当时的一个竞争对手采用的是低价策略……”

当听完张先生的讲述之后,面试人员说道:“我们知道你报的是‘青出于蓝计划’,但我们战略发展部也需要MBA的暑期实习生,所以把你给调到这边来了。如果你还想去‘青出于蓝计划’,我们也可以给你安排那边的面试……”张先生立即表示:“到你们部门实习也很好,我喜欢你们的工作氛围。有机会和你们一起工作,我非常高兴。”

两周后张先生得到了 IBM 实习的 Offer。当张先生第一天上班时，主管就对他说：“Peter(那天的面试官)告诉我你是个很有激情的人，欢迎来 IBM 实习。”

【IBM 大中华区招聘经理张女士】

在面试当中,求职者的长相和身材绝对不是我们关注的重点,但是我们会尤为重视求职者的一些小细节。我们举个例子，我们在招聘销售人员时，会问到求职者的一些基本情况，如果他回答，“我的简历上都写着呢”，那这个求职者我们肯定不会聘用他的。尽管只是这么一句话，但它不由得会让我们联想到，如果有客户询问他公司报价的话，他很有可能会说“报价单上都写着呢”。

另外,求职者的简历的内容要比较清楚、段落分明,这样容易给人留下好的印象。我比较喜欢那些主题明确的简历,一看就知道求职者是在分析招聘启事以后,针对这个工作的性质和要求把自己的能力的重点写得突出一些。所以,当他提及自己曾经做过相关的工作时,不仅只说明做过什么工作,而是还要强调自己是怎样做到的,业绩又是如何。

而有的简历很多内容跟工作的要求相差甚远,比如会很详细地介绍自己的个人家庭情况,甚至还会附上照片,有的还是艺术照。这会让我们产生一种一封简历看完了,却没有看到什么实质性的东西的感觉。另外简历不必太长,把你最重要的东西讲给别人听,别人有兴趣让你来面试就够了。

初步筛选简历时,我们是根据岗位的性质和要求,针对求职者的学习成绩、在学校时参与的一些活动、专业方向、导师给过他的一些项目等进行一个综合的判断,然后作一个初步的筛选。在校园招聘中,很重要的一点是有一个笔试,从笔试结果来看,一些相对较好的学校的学生通过率较高。

在 IBM 的“高绩效文化”中,我们不大看重对方所毕业的学校、学历学位之类的,我们更为重视的是你真正为工作作出的贡献和你的热情。IBM 看重的是工作的结果,而不是你以前的背景。

通过面试希望了解求职者过去的经验或从事过的工作,以及他所具备的才能,以此来推断他将来可能会有的才能和能力。问题主要围绕工作的背景、具体的行动、得到的结果展开。

我个人觉得,不管做什么工作,良好的沟通能力都是必不可少的。

此外,忠诚度也是我们尤为重视的一点。比如说我们去大学招聘时,问学生将来有没有出国的打算,他们的回答有的很迂回,有的很直接,但是深问下去,都有出国的打算。但是不少大学生加入 IBM 之后会感受到,在 IBM 学到的东西不一定比出国少,他又可能不想出国了。

什么算有效的回答呢？我觉得求职者每面对一个问题时，应该很快地就反映出我们的这个问题是想考核他的哪方面能力，因此作出恰当的回答。比如问“你觉得你的同事是怎么看待你的？”我实际上是在问你跟别人的团队合作怎么样,有的人会回答“我的同事都觉得我挺好的,人挺随和的呀”。但有的人很快就会感觉到这是在问自己的团队合作,他就会很敏捷地讲一些例子来证明自己的团队合作精神。这一回答就回答到了点子上,立即让我们得到了我们想得到的回答。而面对那些反应比较慢的求职者,可能我们问了一大堆的问题,却仍然没得到一些实质性的答案。

【答案解析】

推论:假设有一只病狗,病狗的主人看到其他的狗都没有病,就会推算出是自家的狗是病狗,第一天就会听到枪声;假设有两只病狗,病狗的主人在第一天就会看到有一只病狗,但是由于第一天没有听到枪声,所以病狗的主人就会知道自家的狗也是病狗,所以第二天就会听到枪声……由此类推,可知总共有三只病狗。

例题 2:一个人买了一只鸡,花了8块钱,接着他以9块钱的价格把这只鸡卖掉了,但是他又觉得亏了,所以又花了10块钱把这只鸡买回来,再次以11块钱的价格把这只鸡卖掉了。请问,他赚了多少钱?

【答案解析】

你可以认为他赚了3元,因为他原本只有8元,后来有了11元,11-8=3;你也可以认为他赚了2元,因为他两次分别赚了1元;你也可以认为他赚了1元,因为他第一次买8卖9,赚了1元,可是他接着就卖9买10,亏了1元,最后是买10卖11,赚了1元,所以总共是赚了1元。

但是无论怎么说,从现在的1元钱的经济角度来看,金钱方面赚1元+耗费三次买卖的劳动费=0元甚至是负数。

例题 3:有两根长短不一的香,每根香烧完的时间都为一个小时,请问你如何根据烧香的时间来断定出 15 分钟?

【答案解析】

同时点着 A 香的两端和 B 香的其中一端, 当 A 烧尽时, 再点上 B 的另一端, 当 B 烧尽时即为 15 分钟。`},{title:`GE`,intro:`【GE招聘的人才】

(1) 具有职位所必需的专业知识和技能, 以及熟练的外语能力。

(2)个人价值观与企业价值观吻合,即诚信正直,喜欢变革和注重业绩。

(3)能够提升自我,具有从事其他更高级工作的潜能。

(4) 具有爱心, 富有社会责任心, 参加过社团活动或社区义工。

(5) 具有求知欲, 主动积极, 大方热情。

(6) 具有团队精神, 善于协调。

(7)善于利用资源,敢于担当责任。

【GE招聘的特点】

行为面试

比如,主考官会问你最具有成就感的事情是什么?为什么?

【团队面试】

以 4~6 人为一个小组,由主考官临时给一份资料,集体讨论 15 分钟,然后由一名代表回答。在讨论过程中,主考官会细心观察每一个求职者的反应,以此总结出每个人的性格。

【二面】

(1)你的专业是什么？

(2)你为什么想加入GE公司?

(3)你对 GE 公司有什么看法?

(4)你认为给你印象最深刻的领导是谁?

(5)你认为你最大的缺陷是什么？

(6)你认为最成功的政治家是谁?

【答案解析】

假设该球重于其他球的话,第一种方法:分三份,6-1,1,6-2,比较6-1,6-2,如果相等,1则是重球,取6-1和6-2的重者。

第二种方法: 将这 6 个球分两份, 3 - 1, 3 - 2, 比较 3 - 1, 3 - 2, 取其重者。

第三种方法:分为三份,1-1,1-2,1-3,比较1-1,1-3,如果相等,则1-2是重球;如果,1-1>1-3,则1-1是重球;如果,1-1<1-3,则1-3是重球。`},{title:`3M`,intro:`【3M 招聘的人才】

(1) 具有创新能力。

(2) 主动积极, 公平竞争。

(3) 具有潜力。

(4)自信自尊。

【3M 面试的特点】

分为三次面试,每一次的面试人员都不同,其中包括 HR 人员、部门主管、中心或分公司负责人等。

【(1)英文考察】

可能采取的形式:一是短文阅读或英文智力测试,二是通过聊天的形式

考察。

【(2)集体活动(英文)】

一组6个人,给30张A4纸、1卷透明胶带、2支签字笔、1把剪刀,要求在40分钟内搭建起一个尽量大的别墅。`},{title:`Google`,intro:`【Google 中国区总裁李开复】

很多大学生在开复学生网上留言说道,他们学习了平行计算、操作系统等技术,到头来却无用武之地,我说,那你们来 Google 工程研究院吧。如果你是一名计算机的毕业生,却不想去一个大公司做一个 IT 管理人员,而是要做一个改变世界的工程师的话,那么就来 Google 吧,这里将是你的乐土。

我心目中的优秀人才首先是必须是人品好,其次,他要认可我们 Google 的企业文化,即“不做不善良的事、要利众”。但这并不代表我们要招好好先生、听话的乖乖,我们不反对争论,更加强调创新,但是我们希望我们的争执讨论和畅所欲言是要建立在互相的尊重之上的。我们不重视求职者的外语和数学的成绩,我们更在乎的是他们对 IT 技术、算法及架构的理解和掌握。`},{title:`沃尔玛`,intro:`【沃尔玛面试所注重的方面】

(1) 尤为看重服务意识,尊重个人,以顾客为中心。

(2) 追求卓越。

(3) 数学能力。

(4) 反应能力。

(5)解决问题的能力。

【答案解析】

3 升装满, 倒入 5 升, 再装 3 升, 倒入 5 升的杯子里, 3 升杯子里还有 1 升, 把 5 升的杯子里的水倒了, 把 3 升杯子里的 1 升水倒进 5 升的杯子里, 再往 3 升的杯子里加满水, 就有 4 升了。

例题 2: 某顾客买了 9.9 元的牛肉丸, 但是部门同事将价格计成 10.9 元的虾丸, 其实顾客当场已发现, 但他在埋完单后到服务台投诉要求十倍赔偿。如果你是前台经理, 你会如何处理?

【答案解析】

如果我是前台经理,我首先会稳定住顾客的情绪,给他合理的解释,以诚恳的服务打动他,让他觉得他的事情受到了高度重视,如果他能同意退差额为最好。如他不同意,就要经主管同意之后,给以顾客十倍赔偿。但我在处理的时候会尽量缩短时间,不会让他以及其他的顾客认为我们的信誉不好。

例题 3: 某顾客购买肉松饼, 在食用之后发现其中有部分已发霉, 顾客感到非常气愤, 要求赔偿, 你如何处理?

【答案解析】

我会认真倾听顾客的讲述和要求，并自责工作中的失误，综合他的要求合理地赔偿。这让我想起了一件类似的事情，顾客是位老婆婆，买了有点发霉的袋装鱼干气得不得了，当班经理就很关心地问道：“身体有没有不舒服啊？来来来，我们这药品柜有位不错的医师，让她帮你看看，身体要

世界500强企业面试全程解析

紧。”到药品柜就给这位老婆婆测压检查，在检查过程中不知不觉地就和婆婆拉起家常来。后来，鱼干退了，送了点小赠品，婆婆还买了些保健药，一时成为店内的佳话。

例题 4: 你的同事工作懒散, 经常迟到, 影响到了整个部门, 你会怎么处理? 是否要与你的领导层沟通?

【答案解析】

我会先和同事进行沟通,如果无效的话,再跟主管进行沟通,我相信沃尔玛是不会让一个员工影响到其他人的工作。

例题 5:一位阿姨在前日购买了一盒榴莲,现在只剩下 1/2,并且将其放在冰箱里速冻,榴莲已变得硬邦邦的了。现在,这位阿姨前来服务台投诉其商品不熟无法吃,要求退货,你会如何处理?

【答案解析】

我先是会用专业的水果知识给这位阿姨讲解,如果她仍然要求退货,我会退货。因为毕竟出现像阿姨这样类似的情况属于少数,而顾客就是一个活广告,我们的信誉很多时候都在于顾客们的宣传,所以我宁愿给阿姨退货,而给顾客们留下一个好的印象。

例题6:如果你在夜班理货部工作得非常好,可是前台收银人手不够,常务副总要调你过去,你是否愿意?

【答案解析】

首先,我会提出我的想法,我相信管理层会考虑我的意见,把每个人放在最适合他的位置。

例题 7: 你的部门主管对你的工作不是很满意, 可是你认为你已经尽力了,恰好你又和你的主管在工作中发生了不愉快。此后,你一直觉得你的主管在其他工作当中打击报复你,你是否会跟你的更上一层的管理层提出对你主管的意见?

【答案解析】

我想我会跟更上一层的管理层反馈我的意见的,我相信更上一层的管理员会通过调查事情的真相而作出明智的决定的。

例题 8: 某日,一位顾客将挑选好的一大车商品放在收银机旁边,然后又上二楼去挑选其他的商品,等到她回来后发现自己已挑选好的那一大车商品不见了,因而大发雷霆,你会如何处理?

【答案解析】

我会帮她一起找,或是让她写下单子,再去帮她挑选她需要的商品。

例题 9:一位老人在菜市场买了两袋豆浆,然后来到我商场买药,想从入口进,被迎宾员拦住,劝其存包后再入。老人认为迎宾员的做法不合理,继而大吵大闹,你会如何处理?

【答案解析】

如果我是迎宾的话,我会建议这位老人要不要把豆浆先放在我这里,我帮你保管者,或是我找人来帮你去拿药也行。如果两个提议老人都仍不同意的话,我会用袋子把老人的豆浆封好,让她进去。

例题 10: 如果你是一位收银员, 而一位顾客不排队埋单, 却要求你给他服务, 否则就找经理投诉, 你会怎么办?

【答案解析】

如果劝说无效的话,我会将自己的钱屉锁上,亲自帮他排队,并让他知道我也很想帮他。`},{title:`家乐福`,intro:`【面试家乐福成功案例】

吴小姐(2003年某师范大学法语系毕业)的故事

在投简历前,我先收集了一些资料,还特意跑去了连锁店实地考察,并把自己所观察到的细节和真实感受都写进简历当中。几天后,他们来电话问我愿不愿意应聘人事经理助理职位。我同意了。

面试时,我提前到了20分钟,来填写报名表格,稳定情绪。这次面试分别要面对HR经理、收银区经理、销售经理和法国总监,一共四轮考验。

先是面对 HR 经理的面试。其中有一个问题是：“假设你在家请客，客人来后才发现某品牌红酒没有了,你会怎么办?有三种选择,第一是赶紧去附近便利店买其他品牌红酒替代,第二是找专卖店花高价买同一品牌红酒,第三是去大卖场排一个小时队买同一品牌红酒。你选择哪种?”我选择了第二种办法。HR经理解释道:“这道题其实是测试如果大卖场某种紧俏商品缺货,你会怎么办。选择第二种办法相当于到同行中购买,缺点是成本太高,说明你成本控制有点问题。”

接着是收银区经理的面试。其中的一个问题是“如果顾客和收银员产生矛盾,你怎么处理?”我十分自然地回答道:“当然是向顾客赔礼道歉,并给他一个改善服务质量的承诺。”“可是你都没有问究竟是谁对谁错!”他马上指出我的缺点。我也很快地辩解:“我们是服务性行业,顾客永远是对的。”另外,他还问了些工作的细节问题,我坦诚地告诉他:“因为自己缺乏经验,所以回答不周,但我以后会努力学习的。”

等到走进销售区域经理的办公室时,我看到地上有几个大纸团,我很自然地就捡起纸团扔进废纸篓里。销售经理的问题全是关于家乐福的,“你认为家乐福应该怎样和‘麦得龙’、‘中百’竞争?”因为我曾收集过家乐福的剪报,所以对公司是有一定的了解的,于是回答道:“家乐福的特色是服务人性化和购物环境舒适,关键是发扬优势,建设好特色区域……”刚答完,销售经理就爽快地在表格上打了钩。

中午11点多,我接受法国总监的英语面试。他开门见山:“Introduce yourself(介绍你自己)!”我努力回想着简历上的内容,生怕出错,由于紧张,英语说得不太流利。两分钟后总监看完简历,指着“期望月薪1200元”,“你为什么填这个数字?”我解释道:“我是参考了报纸上的有关报道,再结合了自己的情况,所以给出了这个数字的。”接着,我又赶紧问他,“您是否认为太高了?”他笑着说:“NO,NO!”最后,他又问了我很多实际的工作问题,我给出的回答都比较有针对性,他都记了下来。

两周后,我接到了二面通知,这次所面对的面试人员是店长。他先是从自己的经历谈起:“前任外籍店长走后,我和四位外国同事竞争这个职位。我想了个办法,在最短的时间内超过了他们。如果是你,你会怎么办?”我说:“我用最短的时间看到他们的优点,并在最短的时间内把他们的优点学到手!”

“你做得很对。你很有团队精神，明天来签约吧……”

面试中我在一般性细节问题上表现得并不完美,但我做得比较好的正是“提前研究公司情况,包括实地考察”,“面试时得体的表现”和关键时刻的“团队精神”。`},{title:`壳牌石油`,intro:`【壳牌石油面试的特点】

(1)本着“发现我未来的老板”的态度来实施招聘。

(2)会注重考察求职者的分析和思维能力,包括观察求职者对细枝末节的敏感度;是否能够举一反三,看问题高瞻远瞩;能否从各种纷繁信息中抓住最重要的,并对之进行分析、加工,获取有用信息,并得出结论等。

(3) 不重视学历和专业, 更在乎求职者的本质性能力。

(4)时长耗力(有时候需要花费6个小时)。

(5)开鸡尾酒会。`},{title:`雀巢`,intro:`【雀巢公司招聘的人才】

(1)具备职业发展的潜力,具有成为经理人的素质。

(2)为人热情,态度积极,善于沟通,服务到位。

(3) 忠诚可靠, 能对公司长期承诺。

(4) 具有广泛的兴趣、良好的教育背景。

(5) 具有应付压力的能力和学习能力。

(6) 具有创新精神, 开明民主, 具有灵活性。

(7)较高的英语水平。

(8) 独立工作的能力。

(9)热爱企业,具有团队精神。

【雀巢公司招聘的特点】

(1) 主要侧重于行为方面的考察。

(2)会根据求职者的情况和不同的职位提问题,比较灵活。

【圆桌互动】

圆桌上有每人的英文名，每人都有固定座位。

【介绍对方】

每人花3分钟时间与身边拍档用英文交流,然后到台上向大家介绍对方,此环节除了考察求职者的亲和力和英文水平之外,还考察求职者的记性和演讲能力。

【即兴演讲】

每人抽一份题,准备两分钟后上台,接受台下所有人的提问。

即兴演讲有可能出现的问题：

(1)你认为中国的考试制度应不应该取消?

(2)你认为家庭教育重要还是学校教育重要?

【小组讨论】

每 2~5 人一组, 讨论一个案例, 在分发的内容完全一致的表格中, 先填写、然后讨论, 再作记录, 没有面试官, 完全自由。

小组讨论有可能出现的问题：

一艘渔船遇海难即将沉没了,给出一堆海上生活必需品,需要按重要性进行排序,并给出理由。

一对一面试

每位面试人员考察固定的两位求职者,从微笑、肢体语言、眼神到仪容仪表,为求职者随时打分。`},{title:`花旗`,intro:`【花旗招聘的人才】

(1) 适应能力强。

(2)灵活应变。

(3) 诚实正直。

(4) 坚持不懈。

(5) 具有团队精神。

(6)关注客户,以客户为中心。

(7) 积极主动, 虚心向学。

【笔试】

主要是以英文形式出现的计算题、推理题或图表题等。

【小组讨论】

读一份一共四页外加一张地图的材料,阅读时间是15分。材料是让小组决定一架飞机的航程,里面需要考虑的内容包括燃油量、飞行时间、是否可以准点到达、乘客是否舒适(有个地方有沙尘暴,另一个地方有雷雨)、是否维修等。

一面极有可能出现的问题

(1)请先自我介绍一下。

(2)谈谈你的学习或实习经历。

(3)为什么应聘花旗银行?

(4) 对金融知识是否了解？

(5)你为什么选择金融业？

【花旗面试经典例题】

例题 1:你是怎样确定你找工作的行业和职位的?

答:我确定的是投资银行方向,因为我在学校做过兼职记者,接触了很多这个行业的人,大多是 manager,跟他们有非常多的交流。我发现我和他们有许多相似之处,我觉得我也应该成为这个圈子的人。另外,在学校我也听了很多投资银行、证券公司的讲座,了解了这个行业的知识,也向老师咨询了许多的内容,觉得自己很合适这个行业,也非常喜欢这个行业,所以决定投入其中。

例题 2:举例说明一下花旗的企业文化。

答:这道题没有固定的答案模式。求职者应当事先查看有关此企业的众多资料,在了解企业的基础上,融合自己的看法,既要说得不偏题,又要能表达出自己独特的看法。`},{title:`百事`,intro:`【百事公司招聘的人才】

(1)恪尽职守,尽心尽力,具有责任心;

(2)热爱企业,诚信可靠。

【百事公司面试的特点】

百事公司最大的文化特色是创新、挑战,所以,在面试过程中百事公司经常会出现一些充满挑战性的问题,求职者应该做好充分的思想准备。

【三面】

(1)你认为一个产品最重要的是什么？

(2) 如果你作为 ×× 品牌的品牌经理, 你将如何制订品牌推广工作计划?

【百事公司面试的例题】

(1)请描述到目前为止你所经历过的一个最困难的选择,你最终是如何选择的?为什么你会作出这样的选择?

(2)请罗列你对百事公司最了解的两点。

(3)在求职中,你最关注的两个问题是什么?`},{title:`汇丰`,intro:`【汇丰招聘的人才】

(1)以客户为中心,具有很强的服务意识;

(2) 心细慎重；

(3) 遵守纪律；

(4) 忠诚可靠, 善于做事处事;

(5)工作效率高。

【汇丰招聘的特点】

(1) 只选最合适的, 不选最优秀的。

(2)主要根据求职者的申请表或简历提问,重点考察求职者的分析能力、领导能力和交际能力。

(3)在每年年底的时候,汇丰都会在各大校园进行校园宣讲活动,同时进行新一轮的“银行家培训计划”招聘,有兴趣的毕业生可以通过登录汇丰的中国网站获取相关信息。

(4) 汇丰有一个“银行家培训计划”, 毕业生可以通过此了解企业每个部门的业务流程。另外, 企业不仅会给毕业生提供很多课堂培训相辅助, 还会给他们提供一个海外培训机会, 海外培训主要分布在香港和英国总部, 毕业生们可通过此来认识世界各地的同事, 更深入地了解企业。通过“银行家培训计划”, 如果企业和毕业生双方都互相满意的话, 求职者即可走上汇丰各个部门的管理岗位, 担当经理的职位。

【第一轮考试】

笔试。题型类似 KPMG 的英语与数学,但是全部以英文形式出现,或许你曾经做过此类型的题目,但是在此刻你还要拥有极大的准确性和速度方可过关。

【一面】

在此轮面试当中,面试人员主要考察求职者的忠诚度,因此求职者切忌不要提及自己会短时间内离开汇丰,但是也不要肯定地说自己一辈子都不会离开汇丰。因为你必须拥有值得信服的理由,否则会给面试人员一个你在说空话的印象。

第一轮面试极有可能会出现的问题：

(1)你对领导力的理解如何?

(2)你觉得什么样的人能做领导?

(3)你觉得做过的活动有哪些不足？如何改进？

【二面】

在此轮面试当中, 面试人员首先给求职者看一大堆的资料, 然后对此进行归纳分类总结。接着是一整天的 assessment center, 包括小组讨论 (需要表现 leadership, 但切记不要 aggressive) + presentation + final interview。

第二轮面试极有可能会出现的问题：

(1)与面试人员分别扮演两个竞争对手的经理,你打电话主动要求战略联盟,需要提出双方联盟对彼此的好处,时间为15分钟。

(2)需要扮演一个下属,向面试人员汇报一项业务扩展计划,需要作出详尽的盈亏分析,并回答面试官的提问。

(3)在“集体讨论”的环节当中极有可能出现的题型:根据提供的材料, 讨论如何制订一份竞标书。`},{title:`宝洁`,intro:`【宝洁公司招聘的特点】

(1)喜欢要求求职者举例；

(2)喜欢追问,所以求职者在举例子的时候切记要多加注意细节;

(3)经常会被问及是否曾参加过学校的活动或组织过哪些活动,而热心于社会活动的学生,宝洁会优先考虑聘用的;

(4) 在高校招聘主要采用经历背景面谈法, 即提出问题, 要求求职者不仅要回答, 还要用事例来加以说明, 从而考察求职者的综合素质和能力;

(5)一般来说,宝洁公司在校园的招聘时间大约持续两周,而从求职者参加校园招聘会到最后被通知录用大约有1个月的时间;

(6)在英语方面,公司要求求职者必须取得大学英语六级考试(CET-6)的合格证书;

(7)宝洁一般不采取试用制度,一旦面试通过,即可正式入职。

【一面】

由部门经理和求职者进行一对一的交流,一般使用中文进行。时长为30~45分钟。

【一面可能出现的问题：】

(1)你最骄傲的事情是什么?

(2)谈谈你以前的工作经历。

(3) 如何在面临有限的时间或资源的条件下, 就你需要完成的多个任务进行选择?

【二面】

由公司出资邀请求职者来至广州宝洁中国公司总部参加面试,公司提供免费往返机票,并且在广州最好的酒店或宝洁中国总部进行面试,面试时间大约为60分钟,面试人员在3位以上。

第一部分,互相自我介绍。

第二部分,交流信息。这是面试中的核心部分。首先会按照固定的8个问题(由宝洁公司的高级人力资源专家制订)进行面试,要求每一位求职者对每一个问题作出分析,并且拿出自己曾亲自经历过的事例进行加以说明,面试人员将对这些事例的每一个细节加以追问。因此这些事例无论是你编造的还是确实经历过的,从细节的追问当中都可以考察出你某方面的优点与缺陷。`}],companies:[{id:`c1`,name:`微软公司`,title:`微软公司面试全程解析`,intro:`【微软公司介绍】

微软公司创建于 1975 年, 是目前全球最大的电脑软件提供商, 现有雇员 6.4 万人。

微软于 1992 年在中国北京设立了首个代表处,此外,相继在中国成立了微软中国研究开发中心、微软全球技术支持中心和微软亚洲研究院等科研、产品开发和技术支持服务机构。

【微软招聘的特点】

用户搜索

该企业喜欢在用户中检索人才。在微软公司的网站上，每月都有数万个用户登录,他们主要是检索资料。微软编有一个专用程序,专门负责统计出用户所使用的关键词,从统计结果可分析出该用户的兴趣爱好及技术水平(比如是否会使用C语言)。随之,企业将根据检索出来的结果列出招聘对象,然后打电话给对方邀请进行面试。

【电话交流】

一般情况下,微软的面试形式为面对面交谈,但是如果条件不允许的话,也会通过长途电话进行交谈。

【过五关斩六将】

微软招聘的时间较长,可谓为“马拉松面试”,求职者需要与部门工作人员、部门经理、副总裁、总裁等五六个人交谈,每次交谈约为一小时,交谈的内容天马行空。除回避信仰、民族歧视、性别歧视等敏感问题之外,其他问题皆都可能涉及。

【面试人员之间的“互相通气”】

每一轮面试完毕,此轮的面试人员都会给其他的面试人员就此轮面试的情况进行汇报,主要是通过电子邮件的形式,向其他的面试人员发表他对此求职者的赞赏、批评、疑问以及评估。评估均以四等列出:强烈赞成聘用;暂时可考虑聘用;不能聘用;绝对不能聘用。

【遇到两个“NO”即被淘汰】

在如此“长龙”般的面试环节当中,如果有两位面试人员对求职者说“NO”,即说明此求职者已被淘汰。

【微软招聘所关注的问题】

(1) 求职者的反应速度和应变能力。

(2)求职者的口才。口才是表达思维的通道,是交流感情的纽带,是沟通的基础。据说,比尔·盖茨每遇上口齿不灵的求职者,便会摆出满脸不耐

烦的样子。

(3)求职者的创新能力。对于微软来说,只是有经验而没有创新能力、只会墨守成规的工作方式,不是企业所提倡和需要的。

(4)求职者的技术背景。企业会因此而要求求职者当场进行编程。

(5)求职者的性格爱好和文化修养。此方面的考察,微软一般会通过与求职者共进午餐或闲谈进行考察。

专业工程师极有可能提出的问题

(1) 简单介绍一些做过或研究过的项目经历。

(2) 一个 MXN 矩阵 A, 要求: 由随即数形成大写字母构成的数组, 每个元素的字符个数由随机数产生, 范围为 1~7, 显示矩阵中最长的元素。

外方人员极有可能提出的英语测试

(1) 你的 C 语言如何?

(2) Function 怎么传递参数?

(3) heap 和 stack 有什么区别?

(4) 写一段 Function to reverse single link list。

微软分公司的老总极有可能提出的问题

(1) 怎么生成一些随机数, 从 0 到 52, 要求是没有重复的。

(2) Given a value $\\mathbf{a}$ . nd a binary search tree.

Print all the paths(if there exists more than one) which snm up to that value. It can be any path in the tree. It doesn't have to be from the root.

微软招聘总经理极有可能提出的问题

(1)某手机厂家由于设计失误,有可能造成电池寿命比原来设计的寿命短一半(不是冲放电时间),解决方案就是免费更换电池或给50元购买该厂家新手机的折换券。请给所有已购买的用户写信告诉其解决方案。

(2)一高层领导在参观某博物馆时,向博物馆馆员小王要了一块明代的城砖作为纪念,按国家规定,任何人不得将博物馆收藏品变为私有。博物馆馆长需要如何写信给这位领导将城砖取回。

(3) 营业员小姐由于工作失误, 将 2 万元的笔记本电脑以 1.2 万元错卖给李先生, 王小姐的经理怎么写信给李先生试图将钱要回来?

【成功面试微软公司的案例】

【周先生的故事】

记得那一次,微软打算在交通大学和复旦大学等名校招30个实习生,其中包括硕士生和博士生在内。虽然我在通用电气公司做过一段时间的兼职,技术水平也还行,但是就整体条件来说我并不占优势。

在面试之前,我就事先准备了一些有关微软的背景资料,比如微软在全世界总共有多少员工、微软的发展历程,还有比尔·盖茨提出的第一个远景目标等。

在面试过程中, 在宣讲会的这个环节上, 微软的 HR 摘了个“智力提问”, 其中有一个人问题是“微软的‘生日’是哪一天?”我立即举手回答, 奖品是件微软 T 恤衫。

在宣讲会这个环节之后是笔试,再接着是5轮面试。在考试间隙之间,我赶紧回到宿舍上网查资料,因为在之前面试上听到微软技术中心的总经理提到一种最新的编程语言XML。我对这个编程的概念很模糊,所以赶紧补补课。

我很快地浏览了一篇介绍 XML 的英文文章后,很快就跑到教室考试。考卷第一部分是排列组合和 IQ 题,还有一部分是 IT 概念题,比如微软在 net 之前还提出过什么概念。这些问题对于我来说都比较轻松,因为之前我经常会在《计算机世界报》上看到这种类型的题。中间一部分是编程题,我轻松解出第一道,但是对于另一道题却感到比较难解,只能凭借感觉答题。

晚上9点半,轮到我面试时,我刚一进门,就看到面试人员正在问一个毕业于计算机专业的女孩子有关“Windows NT系统的安全性”的问题,那位女孩子一无所知。轮到我面试时,我一开始就说道:“你刚才问的那个……我知道。”我就举手了,因为恰好这个问题我曾在一个惠普公司的讲座上听到过。听我论述了一遍,面试人员就告诉我:“你过了。”

第二轮面试时,面试人员问我的兴趣爱好是什么,我立即回答说:“我对XML很感兴趣!”我的回答顿时引来了面试人员的兴趣:“那你介绍介绍

XML。”很快地,我就把上次我在网上所看到的那篇英文文章大致“背”了出来,比如 XML 的原理、好处、应用前景等。面试人员听完了,就让我用 XML 写个算法,我只好实话实说:“我只知道原理,不知道具体怎么写。但是只要给我时间去学,我肯定能在最快的时间里学会。”

接下来的面试就不像之前那么轻松了,气氛很紧张。首先当场就让我们用 C 语言编一段程序。我先是画了 5 分钟草稿,面试人员觉得我的方法并不是特别好,就写了一段新的给我看。我很不服气,就跟他争执讨论了一下,直到他说得我心服口服了我才作罢。不过也许正是我的这点求知欲和执著精神给我加了不少的分。

在最后一轮的面试里,面试人员主要问的都是一些个人情况,我都很老实地回答了,比如曾在小学时就在少年宫学过编程,中学时也曾在中关村搞过电脑等。

后来我才知道,在那次招聘成功的个人中,只有我是非技术专业的。我想,可能是我当初那股热情、求知欲和闯劲吸引了微软……

【史蒂文斯的故事】

史蒂文斯曾经在一家软件公司里干过8年的程序员，在第八个年头，他的第三个儿子刚刚降生，正是人生当中最需要收入的时候。但是就是在这时候，公司却倒闭了，作为丈夫和父亲的他不得不为生计重新找工作，他四处找工作找了一年，都是一无所获。

正在他灰心沮丧的时候,无意中却看到微软公司招聘程序员的广告,待遇相当不错,史蒂文斯立即就被吸引了参加了应聘。凭着过硬的专业知识,他轻松通过了笔试,对两天后的面试,史蒂文斯也充满信心。

但是让他始料未及的是,在面试时,面试人员主要提出的问题都是关于软件未来发展方向方面的,关于这点,他从来没有思考过,所以他最终惨遭出局。

但是也正是通过这次面试,微软公司对软件产业的理解,让史蒂文斯深受启发,视野也顿时开阔了许多。经过几度思考,史蒂文斯满怀感情地给微软写了一封感谢信:“感谢贵公司花费人力、物力,为我提供笔试、面试的机会,虽然名落孙山,但通过这次应聘使得我大长见识,从中获益匪浅。感谢你们为之付出的劳动!特写此信表示感谢!”总裁比尔·盖茨亲自接收了这

封信。

三个月后，微软公司出现职位空缺，史蒂文斯收到了录用通知书。

十几年后，凭着出色的业绩，史蒂文斯成了微软公司的副总裁。

面试失败,难免会心情难受,但是却不能因面试失败而怨天尤人,反而应该学会感激,因为每次面试、每次失败都是一次经验,我们都是可以从中学习到一些东西的,我们应该为自己的所得而感激,而不要老是紧盯着自己的所失而痛哭。史蒂文斯正是因为他的这种大度和乐观,给微软留下了深刻的印象,所以当公司出现职位空缺时,微软首先想到的就是他。

【大专生的故事】

在 2004 年, 邓中专考上了一所软件职院的软件技术系。大学期间, 他不仅努力学好功课, 还经常参加学校的社团组织活动, 并且还多次获得过荣誉称号和奖学金。

在 2006 年的暑假,当时还在读大二的邓中专就被一家网络公司录用了。学校考虑到他的实际情况,还因此特批他边上班边上学。

在工作期间,邓中专不仅利用业余时间把学校的功课做好,更是努力认真地投入到工作当中,正是因为他的认真学习的态度、积极努力的表现和出色的业绩,让他很快就得到了公司上下人员的赏识。

在一次项目验收中,原本是要求他辅助同事给几百名客户演示自己开发的软件。但是在演示过程中,同事因紧张而表现失常,差点就要以演示失败告终了。此时,邓中专很快站了出来,以他流利的语言,用很清晰的思路又把项目的设计完整地阐述了一遍,顿时博得了在场人员的热烈掌声。也正是因为此次的表现,邓中专被破格提拔为项目主管。

进入微软工作一直都是邓中专的梦想。为了这个梦想，他毅然辞掉了已经干得很不错的工作，为此得到了周遭许多人的不解，但是邓中专丝毫不为所动。2007年5月中旬，他给微软亚洲研究院发出了求职信。

一周后，邓中专接到了微软亚洲研究院给他打来的电话。

6月11日,邓中专在上海的微软亚洲研究院参加了复试。他先是以流利的英语和面试人员进行交流,接着又用中文详细讲述自己在公司担任的项目角色、开发经验和技术技巧等。面试人员听完之后,在黑板上给他出了几道数据结构和算法的题目,他当场就给做了出来,答题时间仅为10分钟。

不出意料地，邓中专最终被微软正式聘用。

【(1)一定要自信】

面试中要忘记自己是普通的大学毕业生,心中要有一个信念:我是一流的,一定能进入一流公司。心情平静,没有紧张和不安,面对唐骏时也一样。

【(2) 注重英语的发音】

英语出色,发音纯正,答题速度快,态度积极主动,充分表现自我。

【(3) 切忌忘记带证书】

要拿到一些证书,比如 MCSE 证书,微软正需要懂这方面的技术支持。

【(4)体现活泼开朗的性格】

外向、开朗的性格符合微软对技术支持的要求，“运动型”而不是“书斋型”的外形也易博得面试官的好感。

【(5) 诚实地回答问题】

许多大学生往往仅注重技术的提高,而忽略人品的培养。如撰写论文时,一稿多投、引用别人学说不加注明、不给项目协作者署名等“小事”,常使大学生的人品遭受考验,但很多学生对此并未意识到。面试中,诚信是最好的对策,不夸大已经取得的成绩,当被问到一个不懂的难题时学会说“不”,这是面试者最明智的回答。

【(6) 精力充沛】

连续 6 小时作战状态良好,证明体力好、精力充沛,符合 500 强企业工作强度大的要求。

【原微软(中国)有限公司总裁唐骏】

一般来说,面试者进来之前我通常都会花两三分钟看一下他们的背景资料和简历,但是这也不是最重要的,因为他(她)的技术等专业知识,这些在前面的面试人员都已经考查过了。而我主要是通过一些细小的细节判断他的为人作风,比如他的一个眼神、一个动作、一个举止,甚至是他报出自己的手机号码的节奏等,都能透露出他平常的作风。我一般都是通过这些小细节来判断他到底适合不适合我们的公司和这个职位。

在我面试的求职者中,我曾遇到过一位复旦的学生,当我问她对微软了解多少时,她没有回答。我就说道,你不知道,那就随便编一点也行啊。其实,我从看她的第一眼就能看出她的学习成绩不是太好,并且她来应聘微软之前也一点都没准备,但最终我还是录取了她,为什么呢?因为我觉得她有一点灵气,或者说就是我所说的 SENSE 很好。这说明了什么呢?说明她学东西很快,只要你给她一个合适的环境,她就会做得很好。果然不出我所料,她现在已经是一个部门的经理了。

其实,不是所有的公司都需要科学家式的人才,我们所需要的就是普通人,只要这个“普通人”有灵气、有悟性、有可塑性,就是我们所需要的。

还有一位上海交大的女学生, 她每一年的学习成绩都是名列前茅。她走进办公室的第一件事情就是脱下外套, 放在沙发上, 然后问我该坐哪个椅子。通过她的这些小细节, 我总结出: 一、这个人习惯以自我为中心; 二、这个人自我感觉非常好; 三、这个人不拘小节、大大咧咧。原本, 这三点并非是大缺点, 微软也不是都排斥、苛求的, 但是她应聘的职位是客户服务部工程技术师, 这是一个要求严格规范, 服务性、技术性强的工作, 而她的这三点恰恰和这个职业的要求是有所冲突的, 因此我得出她不是很适合这个岗位。如果她应聘市场推广部会更合适。

我认为,当前大学生所普遍欠缺的就是沟通的问题。你看到一些学生很能说能讲,其实能说能讲并不表示他(她)会沟通,因为或许他所说的并不能抓住重点,或是他在讲述当中并不懂得顾及交流对象等。而真正的沟通,不光指的是言语的交流,还包括表情、内心等,这点在我的面试当中是很重视的。另外,有些大学生还欠缺规矩和规范。很多大学生不懂得基本的礼仪和规矩,虽然我从没有因为这个原因而拒绝他们,但是如果他们拥有一些礼仪和规矩方面的优点,无疑是会让我给他们加分的。

【原微软人力官戴维·普里查】

很多人喜欢在面试当中故意出难题来刁难求职者,故意营造紧张的气氛,我是很反对这种做法的。因为在面试中,求职者本来就是顶着很大的压力的,如果我们再营造出紧张的气氛,就给求职者带来更大的压力了。所以,我更倾向于在面试时营造轻松的气氛,让求职者自由发挥自己的才能,我们希望通过给他们一个轻松的气氛让他们能找到最好的解题方案,我们也可以从中看到对方到底能有多少的创造力。无论是对于我们来说还是对于他们来说,即使他们没有被聘用,最起码我们也给了他们一个获得成功的机会。

此外,我们也很重视求职者的理解能力和吸收能力,看他(她)是否具有很强的可塑性。所以我们常会在上午教给求职者一些新的知识,下午则提出相关的问题,看他(她)究竟掌握了多少。

在求职者所回答的答案当中,我认为“这真是一个愚蠢的问题!”这个回答并不是错误或是糟糕的,只要他(她)能说出他(她)这样回答的理由,我甚至会认为对方是很有创新精神的。至于最糟糕的回答,我认为是:“我不知道,我也不知道如何计算。”

我记得我应聘微软时,印象最深的是斯蒂文斯先生(微软公司执行副总裁)提的问题:“您对什么感兴趣?”现在,我在面试中也常提这个问题。因为当求职者谈到自己感兴趣的东西(或熟悉的业务)时,一般都很放松,心情也比较愉悦,我们就可以很自然地插入一些问题,面试也就变成了一种双向交流。在这个过程中,我就可看出他(她)是否精于此道,他(她)对该业务的前景有何见解等。

微软亚洲研究院高校教育与合作总监华先生

我曾面试过上千名毕业生。如果让我给毕业生们提建议的话,无非就是三点:自信、细节、执著。通俗一点来讲,那就是胆大、心细、脸皮厚!

我在面试过程中,很是重视求职者的眼神和声音的。我所面试的毕业生当中,其中有85%、90%的毕业生都是眼睛朝下的,显得非常不自信,而一位成功者的眼睛要么是平视对方,要么是向上倾斜15°。另外,声音还要足够大。

另外,同学们来面试时也要注意着装,我记得曾有位同学穿着新衣服来面试,西装上带着商标,衬衫上还有褶痕,这都不合适。还有一位同学刚进入唐骏的房间手机就响了,他立即就接起来:“我现在正在面试,今晚咱们的聚会还在陆家嘴某某地啊,菜不要多点啊……”他刚挂电话,准备重新投入面试,唐骏就说话了:“谢谢,今天的面试到此结束。”事后,唐骏对这位男生的评价是:“不专业!”

曾有位学生物的学生来应聘微软, 面试失败后, 他不甘心, 就缠上了面试人员, 面试人员没办法, 就丢给他一大本四五百页的《WINDOWS 2000 NT-SERVER》, 让他一周后再来。面试人员以为这位同学应该死心了吧? 因为这本四五百页的专业书籍即使是对计算机专业的毕业生来说也是比较难以消化的, 更何况是学生物出身的他? 但是一个星期后, 他如约而至, 答题还是有点磕磕绊绊。又过了一个星期, 他带着他妈来了。当听完家长的述说后, 微软人员立刻就被感动了, 原来这位同学几周来每天在家苦读手册 20 小时! 最后, 唐总亲自拍板要人。对于我们来说, “技术功底”不是最主要的, 而“执著精神”是最关键的。

【微软亚洲研究院亚太高校及商务总经理陈博士】

对于我来说,良好的品质是职业道德的基础。因此,我挑选员工的第一标准是求职者是否具有良好的品质。其次,求职者的解决问题能力也是很重要的,因为面对工作时肯定会有许多新问题和障碍需要我们去解决的,所以求职者在面对困难时是退缩还是勇往直前,就显得尤为重要。最后,我还要测试求职者有没有快速学习的能力,在这个快速发展的社会里,新科技日新月异,没有快速学习的能力最终是会被淘汰的。

另外,我们还会通过和求职者一起讨论一些问题,来判断他有没有团队精神、责任心及他的工作热情、创新精神和独立工作能力等。

我们国内的人才普遍拥有的优点是有雄心壮志,面对困难时比较坚强,编程能力强,能吃苦耐劳等。与此同时,我们国内的人才也拥有着一些普遍存在的缺点,那就是创新精神不足,做事缺乏主动,独立从事研究的能力弱,对很多事没有主见,而且有想法不直接说,对新知识了解不够,不善于与人交流,缺乏合作精神。

我们企业所需要的人才是:软件基础理论扎实;系统分析与设计能力较强;具有熟练的系统开发、系统测试与系统维护技术和管理技能;有较强的项目管理能力和交流与组织协调能力;在企业既能适应软件产品研发,又能适应项目管理岗位;具备独立工作能力和创新意识。研究人员还应有长远的眼光和富于冒险的精神。

此外,我给我们大学生的一些建议就是:大学生应该诚实,要懂得守信,答应的事情就要尽量去完成;不能贪小便宜,比如使用公司设备办私事之类的；还有做事要踏实，不要急功近利，不要只做表面文章。

【回答案例】

它们并不都是圆的,有些是方的。的确有些圆井盖,但我也看过方的、长方的。

【试题点评】

该求职者的回答巧妙之处在于敢于提出自己的看法,而不被面试人员的问题吓跑,不限于在面试人员的威逼之下走进死胡同。

例题2:你让工人为你工作7天,回报是一根金条,这个金条平分成相连的7段,你必须在每天结束的时候给他们一段金条。如果只允许你两次把金条弄断,你如何给你的工人付费?

【答案解析】

分成1、2、4三段，第一天给1，第二天给2取回1，第三天给1，第四天给4取回1、2，第五天给1，第六天给2取回1，第七天给1。

例题3:你有四个装药丸的罐子,每个药丸都有一定的重量,被污染的药丸是没被污染的药丸的重量+1。只称量一次,如何判断哪个罐子的药被污染了?

【答案解析】

四个罐子中分别取1、2、3、4颗药丸，称出比正常重多少，即可判断出哪个罐子的药被污染了。

![image](https://cdn-mineru.openxlab.org.cn/result/2026-07-29/41667636-a61c-4249-ab3b-19118a2b2670/b2d1ec5d3a429c014c605ebc401ae7541fd409179e591ac62ad6ec5f55e45b7a.jpg)

例题 4: 门外三个开关分别对应室内三盏灯, 线路良好, 在门外控制开关时候不能看到室内灯的情况, 现在只允许进门一次, 确定开关和灯的对应关系?

【答案解析】

三个开关分别: 关、开、开 10 分钟, 然后进屋, 暗且凉的为开关 1 控制的灯, 亮的为开关 2 控制的灯, 暗且热的为开关 3 控制的灯。

例题 5:有一辆火车以每小时 15 公里的速度离开北京直奔广州,同时另一辆火车以每小时 20 公里的速度从广州开往北京。如果有一只鸟,以每小时 30 公里的速度和两辆火车同时启动,从北京出发,碰到另一辆车后就向相反的方向返回去飞,就这样依次在两辆火车之间来回地飞,直到两辆火车相遇。请问,这只鸟共飞行了多长的距离?

【答案解析】

求出火车相遇时间,鸟速乘以时间就是鸟飞行的距离。`,flow:`(1) 人品第一位。

(2) 拥有自信心, 心情平和, 没有紧张感和拘束感。

(3) 团队合作精神、交流能力、正直诚实、动机正确, 这都是人品好的体现。

(4) 聪明人。所谓的聪明人并不限于学习成绩优异或是计算机的专业知识, 微软更在意求职者的分析能力, 为此会提出一些比较刁钻古怪的题目。比如“美国有多少加油站?”“上海的出租车行业产值占上海总产值比列是多少?”等等。

(5) 具有丰富的想象力和敢于冒险的精神。

(6)英语要出色,发音纯正,态度积极主动,答题迅速,敢于表现自我。

(7) 精力充沛,精神状态良好。`,tips:[],questions:[{text:`例题1:为什么下水道的盖子是圆的?`,answer:``,comment:``}]},{id:`c2`,name:`IBM`,title:`IBM 面试全程解析`,intro:`【喜欢招收毕业生】

自 1996 年以来, 在 IBM 里, 通过校园招聘进入 IBM 的人才已经占员工总人数的 30% ~ 40%。其中, IBM 最喜欢合作的招聘网站是中华英才网, 每年招聘应届毕业生的人数已经突破两位数。

【(1) 网上投递简历】

IBM 主要委托中华英才网来接收和筛选简历。

【(2) 见面会】

几乎每个提交简历的同学都会收到参加英才见面会的邀请函。见面会会安排在大城市举行，求职者可以根据自己的条件就近进行参加。求职者可以通过此环节了解 IBM 的企业文化，并据此做一些笔试和面试的准备工作，求职者也可以根据自己的了解来确定求职目标。但是，值得注意的是，此环节并不是筛选应聘者的步骤之一，只是一个给求职者一个更近距离地了解企业文化的机会。

【(3)笔试】

中华英才网将受 IBM 的委托从求职者中选出一批合适的毕业生进行笔试。笔试全部以英文形式进行,并且皆是选择题。笔试的内容如下:

第一部分:矩阵变换,时间为15分钟。

第二部分:数列推理,时间为4分钟。

第三部分:数学计算题,共12道,时间为15分钟。

一面

面试人员为代表 IBM 的中华英才网的人力资源顾问。面试问题基本是固定的,主要内容为:英语自我介绍、性格素质盘问、职业生涯规划等。

另外,如果应聘 IBM 技术类相关职位的求职者需要翻译一小段文章,还要接受英语口语水平测试。

由此可见，在此轮面试当中偶尔需要用英语回答一两个问题。但是由于面试人员并非全是技术人员，所以也不会在此涉及太多有关技术类问题。

此轮面试极有可能出现的问题：

(1)谈谈你对自己所申请职位的了解。

(2)你在以前的项目工作中,学到了哪些经验可以用于现在的工作?

(3)你想告诉我关于你其他的一些东西吗?

(4)你还有什么要问的吗？

【二面】

此环节的面试人员为2~3个部门经理。面试问题因人及因岗位需求而异，主要为技术类问题，考察求职者是否适合该部门的工作，此外，还会考察应聘者的思维方式、解决问题的能力和学习能力。

通过第二轮面试的求职者将在两周之内拿到 Offer。

此环节面试极有可能出现的问题：

(1)用英文介绍一下自己。

(2)请说一下在你所编写的程序中应用到的安全技术。

(3)你对哪些数据库比较了解?

(4) 请说一下数据库的第一、第二、第三、BC 范式的定义。

【成功面试IBM公司的案例】

张先生(北大国际 MBA)的故事

2004 年 4 月, IBM 开始了“青出于蓝计划”和“蓝色之路计划”实习生全国招募活动, 张先生从网上报了名。

在笔试和第一轮面试当中,张先生顺利通过了。等到最后一轮面试那天, 张先生特意选了一套深蓝色西服、白衬衣和蓝色领带, 想更加贴近“蓝色巨人”的主题。

面试人员是一男一女。张先生面对的第一个问题是：“你知道 IBM 吗？”

“当然知道了。”张先生面带微笑，很自信地回答道。

接着张先生又很自信地说出了他对 IBM 的了解, 比如他小时候在学校用的第一台电脑就是 IBM; 他上大学时, IBM 正在宣传“四海一家的解决之道”; 现在他参加工作了, IBM 又提出了电子商务 (E-business) 的概念; 而目前 IBM 则已经进入了随需应变业务 (On Demand Business) 的时代等。

面试人员听了张先生的讲述之后,愣了一下,笑着说:“看来你比我还了解 IBM 啊。”

接着面试人员又问道：“你为什么想来 IBM 实习？”

恰好张先生在面试前的一晚就准备好了一个故事,此刻就把这个故事讲解给面试人员听:“我一直非常喜欢 IBM 公司,读完郭士纳先生的《谁说大象不能跳舞》后,我了解到 IBM 是如何通过转型度过最困难的时期。在北大国际 MBA 读书时,有幸听到 IBM 业务咨询部时大鲲先生的演讲和邝懋功先生对 IBM 文化的介绍,这使我更加了解了 IBM。”

“哦, HR 的 Michael。”两位面试官面面相觑地说了一句。

张先生和面试人员的距离越拉越近,张先生就接着说:“我是读 MBA 的,对管理很感兴趣。我来 IBM 实习是想知道 IBM 如何运作,我对 IBM 长盛不衰的秘密很好奇。”

“那你简单介绍一下以前的工作经历吧！”

“你为什么要去读 MBA 呢？”

• • • • •

问题一个接着一个,张先生越谈越畅快,面试的气氛也越来越融洽。

“你以前做过数据分析工作吗？”面试人员穷追不舍地提出了这个问题。

恰好这个问题张先生没有准备好,但是张先生的大脑飞快地转动了一下,灵感一现,就想到了“战略—市场—数据分析”。

“我在读 MBA 的时候作过许多案例分析,经常需要大量数据分析为战略决策提供支持。”他特别加强了“数据分析”和“战略决策”的语气。“现在我们正在上市场营销的课,我们分为 5 个组,每组 5 个同学,在一款电脑游戏中模拟经营一家公司,最后以股票价格决定胜负。市场、财务、运营、服务,每个模块都需要看大量报表、报告，作大量分析，为战略和执行作出决策。”

“我培训时也玩过这种游戏，”面试官有些兴奋，“当时的一个竞争对手采用的是低价策略……”

当听完张先生的讲述之后,面试人员说道:“我们知道你报的是‘青出于蓝计划’,但我们战略发展部也需要MBA的暑期实习生,所以把你给调到这边来了。如果你还想去‘青出于蓝计划’,我们也可以给你安排那边的面试……”张先生立即表示:“到你们部门实习也很好,我喜欢你们的工作氛围。有机会和你们一起工作,我非常高兴。”

两周后张先生得到了 IBM 实习的 Offer。当张先生第一天上班时，主管就对他说：“Peter(那天的面试官)告诉我你是个很有激情的人，欢迎来 IBM 实习。”

【IBM 大中华区招聘经理张女士】

在面试当中,求职者的长相和身材绝对不是我们关注的重点,但是我们会尤为重视求职者的一些小细节。我们举个例子，我们在招聘销售人员时，会问到求职者的一些基本情况，如果他回答，“我的简历上都写着呢”，那这个求职者我们肯定不会聘用他的。尽管只是这么一句话，但它不由得会让我们联想到，如果有客户询问他公司报价的话，他很有可能会说“报价单上都写着呢”。

另外,求职者的简历的内容要比较清楚、段落分明,这样容易给人留下好的印象。我比较喜欢那些主题明确的简历,一看就知道求职者是在分析招聘启事以后,针对这个工作的性质和要求把自己的能力的重点写得突出一些。所以,当他提及自己曾经做过相关的工作时,不仅只说明做过什么工作,而是还要强调自己是怎样做到的,业绩又是如何。

而有的简历很多内容跟工作的要求相差甚远,比如会很详细地介绍自己的个人家庭情况,甚至还会附上照片,有的还是艺术照。这会让我们产生一种一封简历看完了,却没有看到什么实质性的东西的感觉。另外简历不必太长,把你最重要的东西讲给别人听,别人有兴趣让你来面试就够了。

初步筛选简历时,我们是根据岗位的性质和要求,针对求职者的学习成绩、在学校时参与的一些活动、专业方向、导师给过他的一些项目等进行一个综合的判断,然后作一个初步的筛选。在校园招聘中,很重要的一点是有一个笔试,从笔试结果来看,一些相对较好的学校的学生通过率较高。

在 IBM 的“高绩效文化”中,我们不大看重对方所毕业的学校、学历学位之类的,我们更为重视的是你真正为工作作出的贡献和你的热情。IBM 看重的是工作的结果,而不是你以前的背景。

通过面试希望了解求职者过去的经验或从事过的工作,以及他所具备的才能,以此来推断他将来可能会有的才能和能力。问题主要围绕工作的背景、具体的行动、得到的结果展开。

我个人觉得,不管做什么工作,良好的沟通能力都是必不可少的。

此外,忠诚度也是我们尤为重视的一点。比如说我们去大学招聘时,问学生将来有没有出国的打算,他们的回答有的很迂回,有的很直接,但是深问下去,都有出国的打算。但是不少大学生加入 IBM 之后会感受到,在 IBM 学到的东西不一定比出国少,他又可能不想出国了。

什么算有效的回答呢？我觉得求职者每面对一个问题时，应该很快地就反映出我们的这个问题是想考核他的哪方面能力，因此作出恰当的回答。比如问“你觉得你的同事是怎么看待你的？”我实际上是在问你跟别人的团队合作怎么样,有的人会回答“我的同事都觉得我挺好的,人挺随和的呀”。但有的人很快就会感觉到这是在问自己的团队合作,他就会很敏捷地讲一些例子来证明自己的团队合作精神。这一回答就回答到了点子上,立即让我们得到了我们想得到的回答。而面对那些反应比较慢的求职者,可能我们问了一大堆的问题,却仍然没得到一些实质性的答案。

【答案解析】

推论:假设有一只病狗,病狗的主人看到其他的狗都没有病,就会推算出是自家的狗是病狗,第一天就会听到枪声;假设有两只病狗,病狗的主人在第一天就会看到有一只病狗,但是由于第一天没有听到枪声,所以病狗的主人就会知道自家的狗也是病狗,所以第二天就会听到枪声……由此类推,可知总共有三只病狗。

例题 2:一个人买了一只鸡,花了8块钱,接着他以9块钱的价格把这只鸡卖掉了,但是他又觉得亏了,所以又花了10块钱把这只鸡买回来,再次以11块钱的价格把这只鸡卖掉了。请问,他赚了多少钱?

【答案解析】

你可以认为他赚了3元,因为他原本只有8元,后来有了11元,11-8=3;你也可以认为他赚了2元,因为他两次分别赚了1元;你也可以认为他赚了1元,因为他第一次买8卖9,赚了1元,可是他接着就卖9买10,亏了1元,最后是买10卖11,赚了1元,所以总共是赚了1元。

但是无论怎么说,从现在的1元钱的经济角度来看,金钱方面赚1元+耗费三次买卖的劳动费=0元甚至是负数。

例题 3:有两根长短不一的香,每根香烧完的时间都为一个小时,请问你如何根据烧香的时间来断定出 15 分钟?

【答案解析】

同时点着 A 香的两端和 B 香的其中一端, 当 A 烧尽时, 再点上 B 的另一端, 当 B 烧尽时即为 15 分钟。`,flow:`国际商业机器公司(或万国商业机器公司)简称为 IBM,该企业于 1911 年创立于美国,是一家全球最大的信息技术和业务解决方案的公司,目前拥有 30 多万雇员,业务遍及 160 多个国家和地区。

(1)尤为重视诚信,要求每位员工都必须热爱企业,并且为人诚实正直和自信。

(2)积极向上,主动学习,接受新知识、新事物、新观念,适应能力强。

(3) 擅长沟通, 具有团队协调、解决问题的能力。

(4) 关注客户, 以客户为主。

(5) 具有计算机操作能力。

(6)英语口语和听力颇好,英语水平达至四、六级即可。

(7) 不限制专业。

注重逻辑思维能力和推理能力

由于 IBM 公司比较注重求职者的逻辑思维能力和推理能力, 因而在面试之前的笔试当中经常会出现一些数学题。比如: 已知两个数字为 1~30 之间的数字, 甲知道两数之和, 乙知道两数之积, 甲问乙: “你知道是哪两个数吗?” 乙说: “不知道。” 乙问甲: “你知道是哪两个数吗?” 甲说: “也不知道。” 于是, 乙说: “那我知道了。” 随后甲也说: “那我也知道了。” 这两个数是什么?

面试时,会针对应聘职位和简历进行提问

比如:你的简历当中写到,你曾经有过××的经历,在这些经历当中,你认为哪些经验可以用于现在的工作呢?

面试前的环节`,tips:[`IBM 中国公司人力资源部总监李先生

在第一轮面试中,我们首先拒绝的是那些穿着以及言谈举止不合时宜的求职者,比如穿拖鞋、牛仔裤,以及说话带脏字和颠三倒四、说话不着边际的求职者。如果一个求职者连话都说不清楚,我们会认为他的思维混乱、不清晰。总之,我们的基本原则是,我们希望来IBM的人,首先要有进取心,有工作热忱,对事物有积极的态度。其次要有团队精神。

其实,面谈是门艺术,我记得我曾经面试过一个非常优秀的学生,我们开始谈得也很不错,后来当我问他“你为什么考 GRE”时,他说他想出国,而在出国之前先找一个大公司干一段时间,会有利于出国。他说得很实在、很诚实,但我最终还是没有聘用他。因为对于他来说,我们公司就是他的一个跳板。我们辛辛苦苦培训了他,而他还没怎么为公司作点贡献就走了,这对于我们来说太得不偿失了。如果当时他是这么回答的话:我想出国之前先在一个公司好好干几年,积累一些经验,对我以后学习也有帮助,就是另一回事。

所以说,虽然我们坚决不要说谎的人,但这并不等于只要应聘者实话实说就够了,其实表达是需要一些技巧的。`],questions:[{text:`(1) How do you remove the virus with your script? Could you give me some details?

(2) Have you applied for any other companies?

(3) You said IBM is your first choice, why?

(4) What do you think of working overtime?

(5) Why IBM?

(6) Do you have any experience in linux?

(7) How do you check out the memory/CPU that your program uses?

(8) What is LS command, and what is LS—a command?

(9) How do you compile a program with gcc?`,answer:``,comment:``},{text:`例题1:有一个村子,里面住着50个村民,每个村民都养着一只狗,其中在这50只狗中有些狗是病狗(这种病不会传染)。村民们想把这些病狗找出来。每个村民可以观察其他的49只狗,判断它们是否生病,但是村民不能够看自己的狗,观察后得到的结果也不能交流,也不能通知病狗的主人。主人一旦推算出自家的狗是病狗就必须枪毙了它,而且村民们只有权力枪毙自家的狗。第一天,没有听到枪响。第二天,也没有听到枪响。第三天,传来了一阵枪声。请问,总共有几只病狗?`,answer:``,comment:``}]},{id:`c3`,name:`GE`,title:`GE 面试全程解析`,intro:`【GE招聘的人才】

(1) 具有职位所必需的专业知识和技能, 以及熟练的外语能力。

(2)个人价值观与企业价值观吻合,即诚信正直,喜欢变革和注重业绩。

(3)能够提升自我,具有从事其他更高级工作的潜能。

(4) 具有爱心, 富有社会责任心, 参加过社团活动或社区义工。

(5) 具有求知欲, 主动积极, 大方热情。

(6) 具有团队精神, 善于协调。

(7)善于利用资源,敢于担当责任。

【GE招聘的特点】

行为面试

比如,主考官会问你最具有成就感的事情是什么?为什么?

【团队面试】

以 4~6 人为一个小组,由主考官临时给一份资料,集体讨论 15 分钟,然后由一名代表回答。在讨论过程中,主考官会细心观察每一个求职者的反应,以此总结出每个人的性格。

【二面】

(1)你的专业是什么？

(2)你为什么想加入GE公司?

(3)你对 GE 公司有什么看法?

(4)你认为给你印象最深刻的领导是谁?

(5)你认为你最大的缺陷是什么？

(6)你认为最成功的政治家是谁?

【答案解析】

假设该球重于其他球的话,第一种方法:分三份,6-1,1,6-2,比较6-1,6-2,如果相等,1则是重球,取6-1和6-2的重者。

第二种方法: 将这 6 个球分两份, 3 - 1, 3 - 2, 比较 3 - 1, 3 - 2, 取其重者。

第三种方法:分为三份,1-1,1-2,1-3,比较1-1,1-3,如果相等,则1-2是重球;如果,1-1>1-3,则1-1是重球;如果,1-1<1-3,则1-3是重球。`,flow:`GE 是一家多元化的科技、媒体和金融服务公司, GE 的产品和服务范围广阔, 客户更是遍及全球 100 多个国家, 目前拥有 30 多万员工。

一面

(1) 自我介绍。

(2)介绍一下你做过的项目。

(3)你做没做过功率电路?

(4)你最有成就感的一件事是什么?

(5)你最有挫折感的一件事是什么？`,tips:[`原 GE(中国)人力资源总监韩女士

GE 会为大学生提供一定的实习岗位,而这个实习的过程当中,我们会考察你是不是我们所需要的人。我们不仅会考察你的工作能力,尤其是会考察你的人品,而要考察一个人的人品,就是要多加注意一些细节的问题。比如很多学生就不是很重视细小的事情。

有些人因为刚到实习单位, 不会用传真机, 但又不好意思问, 其实不会用传真机是很正常的事情, 但是或许是心里放不开, 或许是怕别人瞧不起自己, 就是不好意思问, 这就显得很不正常了, 我们会因此而觉得你不够谦虚或是不够大方。其实, 在实习单位, 很多事情我们不懂就要请教, 这不仅显得我们谦虚好学, 更重要的是, 很多时候, 我们要善于利用资源, 原本来公司实习也是一个学习的过程, 而最会利用资源的学生也是最聪明的。

当然,有些学生会认为发传真是一件小事情,不屑于去学,不会也就不会了,没在意。但是也就是他的这种自大、不好学最容易给公司留下差劲的印象。在 GE,很多小事都是需要自己去完成的,一个人做三四个人的事情是再正常不过的了。比如我们做人力资源总监的,也要自己订机票、贴发票,更何况是一位实习生呢?因此,从一件小事、一个小细节当中我们就可以考察一个人能不能用。实习生到了工作单位后,我们的负责人一般都会先分配一点工作给他做,其中就包括了复印、打印这样的小事情。或许对于那些实习生来说,这些都是些小事情,但是对我们来说,这些小事情一点都不简单,利用小事正是一个人创品牌的时机。

在 GE 工作,我最深刻的感受就是你永远都是年轻的,跟年轻人一起工作的感觉非常好。对于我来说,找工作的目的不是为了升官发财,而是要找到自己适合的、满意的、能让自己身心愉快的工作。而在 GE,和这么多朝气蓬勃的年轻人在一起,更加激发了我学习的欲望,因为我只有不断地更新自己的知识,才能生存下去。

另外, GE 有网上招聘。求职者可以把自己的简历投到 GE 网站上, 大家可以通过这个方式来向 GE 发送求职信, 这是用得比较多的一种方式。此外, GE 的许多新员工都是通过在实习生当中挑选出来的, 所以应届生可以经常关注 GE 网站上实习生招募的启事, 一般是在上半年, 如果你做得好的话, 公司会让你下半年继续, 同时还有很多的培训项目提供给新人。`],questions:[{text:`(1)谈谈你所知道的 GE 规范,侧重于你所了解和掌握的。

(2) 谈谈 MVC 架构、控制器和模型之间的关系。

(3)数据库中如何实现对树形结构的存储?

(4)你以前是否用到过多线程？谈谈你对多线程的了解。`,answer:``,comment:``},{text:`例题:有 13 个球,只有 1 个与其他的球质量不一样,要求用天平称 3 次把这个球找出来。`,answer:``,comment:``}]},{id:`c4`,name:`3M`,title:`3M 面试全程解析`,intro:`【3M 招聘的人才】

(1) 具有创新能力。

(2) 主动积极, 公平竞争。

(3) 具有潜力。

(4)自信自尊。

【3M 面试的特点】

分为三次面试,每一次的面试人员都不同,其中包括 HR 人员、部门主管、中心或分公司负责人等。

【(1)英文考察】

可能采取的形式:一是短文阅读或英文智力测试,二是通过聊天的形式

考察。

【(2)集体活动(英文)】

一组6个人,给30张A4纸、1卷透明胶带、2支签字笔、1把剪刀,要求在40分钟内搭建起一个尽量大的别墅。`,flow:`3M 的全称为明尼苏达矿物及制造业公司,于 1902 年在美国明尼苏达州成立,其开发生产的优质产品多达 5 万种。

1984 年,3M 公司的全资附属子公司——3M 中国有限公司在上海注册成立,至今,该公司的产品在中国已遍布 100 多个城市。

一面`,tips:[],questions:[{text:`(1)你最大的优点/缺点是什么？

(2)你为什么要加入3M公司?

(3)谈一下你的学习或工作经历。

(4)你对薪酬的期望等。`,answer:``,comment:``},{text:`(1)用英语介绍一下你的家乡。

(2)你有什么样的业余爱好？

(3)你有什么样的职业规划？

(4) 如果在 3M 公司待 15 年,你会成为什么样子?

(5)你是否有其他的问题？`,answer:``,comment:``}]},{id:`c5`,name:`Google`,title:`Google 面试全程解析`,intro:`【Google 中国区总裁李开复】

很多大学生在开复学生网上留言说道,他们学习了平行计算、操作系统等技术,到头来却无用武之地,我说,那你们来 Google 工程研究院吧。如果你是一名计算机的毕业生,却不想去一个大公司做一个 IT 管理人员,而是要做一个改变世界的工程师的话,那么就来 Google 吧,这里将是你的乐土。

我心目中的优秀人才首先是必须是人品好,其次,他要认可我们 Google 的企业文化,即“不做不善良的事、要利众”。但这并不代表我们要招好好先生、听话的乖乖,我们不反对争论,更加强调创新,但是我们希望我们的争执讨论和畅所欲言是要建立在互相的尊重之上的。我们不重视求职者的外语和数学的成绩,我们更在乎的是他们对 IT 技术、算法及架构的理解和掌握。`,flow:`Google 于 1998 年 9 月 7 日以私有股份公司的形式成立,2004 年 8 月 19 日,Google 公司的股票在纳斯达克上市,成为公有股份公司。

(1) 具有职业所需的技术。

(2) 具有创新能力。

(3) 平等待人, 客观看事, 具有平等客观的价值观。

(4) 人品不错, 具有内在素质。

(5)重视具有实干精神的人才,而不在乎过去的辉煌成绩,因此切忌夸口,或表现得自命清高。

(1)面试时间较长,必经数轮面试,少则数日,多则半年。

(2)会考察求职者说过的话。

(3) 不在乎外语与数学或是平常的成绩, 更在乎的是对 IT 技术、算法及架构的理解和掌握, 会通过求职者现场编写代码等方法进行考评。`,tips:[],questions:[{text:`(1)下面哪项不是链表优于数组的特点?
A. 方便删除 B. 方便插入 C. 长度可变 D. 存储空间小

(2) 计算 $\\mathrm{T}(\\mathbf{n}) = 25\\mathrm{T}(\\mathbf{n} / 5) + \\mathbf{n}'2$ 的时间复杂度。

(3) n 个顶点、m 条边的全连通图, 至少去掉几条边才能构成一棵树?

(4) 正则表达式(01 1 10 1 1001 1 0110) × 与下列哪个表达式一样?
A. (0 1 1) × B. (01 1 01) × C. (01 1 10) ×
D. (11 j 01) × E. (01 1 1) ×

(5)如何减少换页错误?
A. 进程倾向于占用 CPU
B. 访问局部性(locality of reference)满足进程要求
C. 进程倾向于占用 1/0
D. 使用基于最短剩余时间(shortest remaining time)的调度机制
E. 减少页大小`,answer:``,comment:``},{text:`(1)你所做过的项目中,哪个项目最具有挑战性?

(2) struct 和 class 的区别?

(3)有100阶楼梯,一个人从底往上爬,每次爬1阶或2阶,请编个算法说明一共多少种走法?

(4)你要如何实现类似 Google 的拼写检查(即纠正用户输入关键字中的错误单词)?

(5) 如果进入 Google 公司, 让你自由地选择一个课题, 你会做什么方面的?`,answer:``,comment:``},{text:`(1)一辆学校班车里面能装多少个高尔夫球?

(2)你被缩小到只有硬币厚度那么高(不是压扁,是按比例缩小),然后被扔到一个空的玻璃搅拌器中,搅拌刀片一分钟后就开始转动,你怎么办?

(3) 要是让你清洗整个西雅图的所有窗户,你会收取多少费用?

(4)你要向你8岁的侄子解释什么是数据库,请用三句话完成。

(5)你认为谷歌在中国如何才能打败百度？`,answer:``,comment:``},{text:`例题1:假设你缩小成镍电池那么大,但质量和密度都没变,然后你被扔到一个空的玻璃制搅拌器里,搅拌器的刀片将会在60秒内开始旋转,这时你会做什么?

例题 2:你需要从 A 地去 B 地,但你不知道能不能到,这时该怎么办?

例题 3: 好比你有一个衣橱, 里面塞满了各种衬衫, 你会怎么整理这些衬衫, 好让你以后找衬衫的时候容易些?

例题4:有个小镇有100对夫妇,每个丈夫都在欺骗他的妻子,妻子们都无法识破自己丈夫的谎言,但是她们却能知道其他任何一个男人是否在撒谎。镇上的法律规定不准通奸,妻子一旦证明丈夫不忠就应该立刻杀死他,镇上所有妇女都必须严格遵守这项法律。有一天,镇上的女王宣布,至少有一个丈夫是不忠的。这是怎么发生的呢?

例题5:在一个重男轻女的国家里,每个家庭都想生男孩,如果他们生的孩子是女孩,就再生一个,直到生下的是男孩为止。这样的国家,男女比例会是多少?

例题6:如果在高速公路上30分钟内到一辆车开过的概率是0.95,那么在10分钟内看到一辆车开过的概率是多少?(假设为常概率条件下)

例题 7: 如果你看到钟的时间是 3:15, 那一刻时针和分针的夹角是多少? (肯定不是 $0^{\\circ}$ !)

例题8:四个人晚上要穿过一座索桥回到他们的营地,可惜他们手上只有一支只能再坚持17分钟的手电筒。通过索桥必须要拿着手电,而且索桥每次只能撑得起两个人的分量。这四个人过索桥的速度都不一样,第一个走过索桥需要1分钟,第二个2分钟,第三个5分钟,最慢的那个要10分钟。他们怎样才能在17分钟内全部走过索桥?

例题9:你和朋友参加聚会,包括你们两人在内一共有10个人在场。你朋友想跟你打赌,说这里每有一个人生日和你相同,你就给他1元,每有一个人生日和你不同,他给你2元。你会接受吗?

例题 10: 全世界有多少个钢琴调音师?

例题 11:你有 8 个一样大小的球,其中 7 个的重量是一样的,另一个比

较重。怎样能够用天平仅称两次将那个重一些的球找出来。

例题 12:有 5 个海盗,按照等级从 5 到 1 排列。最大的海盗有权提议他们如何分享 100 枚金币。但其他人要对此表决,如果多数反对,那他就会被杀死。他应该提出怎样的方案,既让自己拿到尽可能多的金币又不会被杀死?（提示:有一个海盗能拿到 98% 的金币）

例题 13:你是如何牺牲个人,使得团队获胜的。`,answer:``,comment:``}]},{id:`c6`,name:`沃尔玛`,title:`沃尔玛面试全程解析`,intro:`【沃尔玛面试所注重的方面】

(1) 尤为看重服务意识,尊重个人,以顾客为中心。

(2) 追求卓越。

(3) 数学能力。

(4) 反应能力。

(5)解决问题的能力。

【答案解析】

3 升装满, 倒入 5 升, 再装 3 升, 倒入 5 升的杯子里, 3 升杯子里还有 1 升, 把 5 升的杯子里的水倒了, 把 3 升杯子里的 1 升水倒进 5 升的杯子里, 再往 3 升的杯子里加满水, 就有 4 升了。

例题 2: 某顾客买了 9.9 元的牛肉丸, 但是部门同事将价格计成 10.9 元的虾丸, 其实顾客当场已发现, 但他在埋完单后到服务台投诉要求十倍赔偿。如果你是前台经理, 你会如何处理?

【答案解析】

如果我是前台经理,我首先会稳定住顾客的情绪,给他合理的解释,以诚恳的服务打动他,让他觉得他的事情受到了高度重视,如果他能同意退差额为最好。如他不同意,就要经主管同意之后,给以顾客十倍赔偿。但我在处理的时候会尽量缩短时间,不会让他以及其他的顾客认为我们的信誉不好。

例题 3: 某顾客购买肉松饼, 在食用之后发现其中有部分已发霉, 顾客感到非常气愤, 要求赔偿, 你如何处理?

【答案解析】

我会认真倾听顾客的讲述和要求，并自责工作中的失误，综合他的要求合理地赔偿。这让我想起了一件类似的事情，顾客是位老婆婆，买了有点发霉的袋装鱼干气得不得了，当班经理就很关心地问道：“身体有没有不舒服啊？来来来，我们这药品柜有位不错的医师，让她帮你看看，身体要

世界500强企业面试全程解析

紧。”到药品柜就给这位老婆婆测压检查，在检查过程中不知不觉地就和婆婆拉起家常来。后来，鱼干退了，送了点小赠品，婆婆还买了些保健药，一时成为店内的佳话。

例题 4: 你的同事工作懒散, 经常迟到, 影响到了整个部门, 你会怎么处理? 是否要与你的领导层沟通?

【答案解析】

我会先和同事进行沟通,如果无效的话,再跟主管进行沟通,我相信沃尔玛是不会让一个员工影响到其他人的工作。

例题 5:一位阿姨在前日购买了一盒榴莲,现在只剩下 1/2,并且将其放在冰箱里速冻,榴莲已变得硬邦邦的了。现在,这位阿姨前来服务台投诉其商品不熟无法吃,要求退货,你会如何处理?

【答案解析】

我先是会用专业的水果知识给这位阿姨讲解,如果她仍然要求退货,我会退货。因为毕竟出现像阿姨这样类似的情况属于少数,而顾客就是一个活广告,我们的信誉很多时候都在于顾客们的宣传,所以我宁愿给阿姨退货,而给顾客们留下一个好的印象。

例题6:如果你在夜班理货部工作得非常好,可是前台收银人手不够,常务副总要调你过去,你是否愿意?

【答案解析】

首先,我会提出我的想法,我相信管理层会考虑我的意见,把每个人放在最适合他的位置。

例题 7: 你的部门主管对你的工作不是很满意, 可是你认为你已经尽力了,恰好你又和你的主管在工作中发生了不愉快。此后,你一直觉得你的主管在其他工作当中打击报复你,你是否会跟你的更上一层的管理层提出对你主管的意见?

【答案解析】

我想我会跟更上一层的管理层反馈我的意见的,我相信更上一层的管理员会通过调查事情的真相而作出明智的决定的。

例题 8: 某日,一位顾客将挑选好的一大车商品放在收银机旁边,然后又上二楼去挑选其他的商品,等到她回来后发现自己已挑选好的那一大车商品不见了,因而大发雷霆,你会如何处理?

【答案解析】

我会帮她一起找,或是让她写下单子,再去帮她挑选她需要的商品。

例题 9:一位老人在菜市场买了两袋豆浆,然后来到我商场买药,想从入口进,被迎宾员拦住,劝其存包后再入。老人认为迎宾员的做法不合理,继而大吵大闹,你会如何处理?

【答案解析】

如果我是迎宾的话,我会建议这位老人要不要把豆浆先放在我这里,我帮你保管者,或是我找人来帮你去拿药也行。如果两个提议老人都仍不同意的话,我会用袋子把老人的豆浆封好,让她进去。

例题 10: 如果你是一位收银员, 而一位顾客不排队埋单, 却要求你给他服务, 否则就找经理投诉, 你会怎么办?

【答案解析】

如果劝说无效的话,我会将自己的钱屉锁上,亲自帮他排队,并让他知道我也很想帮他。`,flow:`沃尔玛于 1962 年成立于阿肯色州, 如今, 沃尔玛公司已成为美国最大的私人雇主和世界上最大的连锁零售企业。截至 2009 年 5 月, 沃尔玛在全球开设了 7900 家商场, 员工人数总计 120 万人, 每周光临沃尔玛的顾客达 1.76 亿人。

笔试

主要为英语测验,题型包括名词解释、段落翻译、零售业以及沃尔玛相关知识。`,tips:[],questions:[{text:`(1)请作一下自我介绍。

(2)介绍一下你以前的工作。

(3)你为什么要来沃尔玛?

(4) 说说你有哪些弱点。

(5) Introduce your first job.

(6) Why did you leave the company?

(7) How do you think you are qualified for this position?

(8) Your expected salary.`,answer:``,comment:``},{text:`(1)你的履历看起来不错,你在原来公司做得很好,为什么要离开呢?

(2)你对我们有什么了解？

(3)你以前主要的工作职责是什么？

(4)你过去的工作中,最成功的事情是什么?

(5)你如何评价自己过去的职业生涯？

(6)如果来到我们公司,你的上司交给你一项任务,这项任务你以前从来没有接触过,这时候你该怎么办?

(7) How dou you manage your underlings?

(8) What are your main merits?

(9) What company do you want to work for?`,answer:``,comment:``},{text:`(1)请谈谈你对这个职位的理解。

(2)如果你被录用了,请问你将如何开展新工作?

(3)你的客户多次提出一些不合理的要求,你怎么处理?

(4)请告诉我,为什么你是这个职位最合适的人选?

(5)你如何进行内部沟通？部门与部门之间的冲突，你如何处理？

(6)我可以打这个电话向你的上司和总经理核实你的工作情况吗?

(7)你还有什么问题需要问我的吗？`,answer:``,comment:``},{text:`例题 1: 给你一个 3 升的杯子和一个 5 升的(杯子是没有刻度的), 要你取 4 升水来(水可以无限取), 请问该如何操作。`,answer:``,comment:``}]},{id:`c7`,name:`家乐福`,title:`家乐福面试全程解析`,intro:`【面试家乐福成功案例】

吴小姐(2003年某师范大学法语系毕业)的故事

在投简历前,我先收集了一些资料,还特意跑去了连锁店实地考察,并把自己所观察到的细节和真实感受都写进简历当中。几天后,他们来电话问我愿不愿意应聘人事经理助理职位。我同意了。

面试时,我提前到了20分钟,来填写报名表格,稳定情绪。这次面试分别要面对HR经理、收银区经理、销售经理和法国总监,一共四轮考验。

先是面对 HR 经理的面试。其中有一个问题是：“假设你在家请客，客人来后才发现某品牌红酒没有了,你会怎么办?有三种选择,第一是赶紧去附近便利店买其他品牌红酒替代,第二是找专卖店花高价买同一品牌红酒,第三是去大卖场排一个小时队买同一品牌红酒。你选择哪种?”我选择了第二种办法。HR经理解释道:“这道题其实是测试如果大卖场某种紧俏商品缺货,你会怎么办。选择第二种办法相当于到同行中购买,缺点是成本太高,说明你成本控制有点问题。”

接着是收银区经理的面试。其中的一个问题是“如果顾客和收银员产生矛盾,你怎么处理?”我十分自然地回答道:“当然是向顾客赔礼道歉,并给他一个改善服务质量的承诺。”“可是你都没有问究竟是谁对谁错!”他马上指出我的缺点。我也很快地辩解:“我们是服务性行业,顾客永远是对的。”另外,他还问了些工作的细节问题,我坦诚地告诉他:“因为自己缺乏经验,所以回答不周,但我以后会努力学习的。”

等到走进销售区域经理的办公室时,我看到地上有几个大纸团,我很自然地就捡起纸团扔进废纸篓里。销售经理的问题全是关于家乐福的,“你认为家乐福应该怎样和‘麦得龙’、‘中百’竞争?”因为我曾收集过家乐福的剪报,所以对公司是有一定的了解的,于是回答道:“家乐福的特色是服务人性化和购物环境舒适,关键是发扬优势,建设好特色区域……”刚答完,销售经理就爽快地在表格上打了钩。

中午11点多,我接受法国总监的英语面试。他开门见山:“Introduce yourself(介绍你自己)!”我努力回想着简历上的内容,生怕出错,由于紧张,英语说得不太流利。两分钟后总监看完简历,指着“期望月薪1200元”,“你为什么填这个数字?”我解释道:“我是参考了报纸上的有关报道,再结合了自己的情况,所以给出了这个数字的。”接着,我又赶紧问他,“您是否认为太高了?”他笑着说:“NO,NO!”最后,他又问了我很多实际的工作问题,我给出的回答都比较有针对性,他都记了下来。

两周后,我接到了二面通知,这次所面对的面试人员是店长。他先是从自己的经历谈起:“前任外籍店长走后,我和四位外国同事竞争这个职位。我想了个办法,在最短的时间内超过了他们。如果是你,你会怎么办?”我说:“我用最短的时间看到他们的优点,并在最短的时间内把他们的优点学到手!”

“你做得很对。你很有团队精神，明天来签约吧……”

面试中我在一般性细节问题上表现得并不完美,但我做得比较好的正是“提前研究公司情况,包括实地考察”,“面试时得体的表现”和关键时刻的“团队精神”。`,flow:`家乐福成立于1959年，是欧洲第一大零售商，世界第二大国际化零售连锁集团。家乐福于1060年开始进入国际市场，现拥有11000多家营运零售单位，业务范围遍及世界30个国家和地区。

(1)忌自大。

(2)忌自卑。

(3)忌谈薪水。

(4) 忌衣冠不整。

(5)忌不了解企业文化。

(6)注重基本素质,重视耐心、踏实、自信与有学习能力。`,tips:[`家乐福中西南区人力资源部主管祝女士

我觉得求职者大概可以分为四类:狂妄自大型、过分谦虚型、如实交代型、略带技巧型。我个人比较欣赏略带技巧型的面试者。记得我曾面试过两个女孩,那次我们人力资源部要招聘一位英语培训师。两个女孩当中,一个是学人力资源的,英语不错,专业背景又比较吻合;另一个是英语专业出身,但不知能否适应人力资源工作。

面试时,那个英语专业的女孩似乎看出了我的犹豫,马上主动上前自我介绍:“我是英语专业毕业的,相信我绝对更专业。”就在那一瞬间,我心中的天平开始倾斜。事实证明,这位女孩子的确很优秀,不到一年时间就晋升为部门主管。

另外,我们一般对于那些在面试时特别关心薪水的求职者不是很有好感。零售业工作比较辛苦,我们公司不少管理人员都是从基层做起的。我们的薪资制度是只要员工有热情的工作态度、良好的沟通能力,都有机会获得提升。而待遇其实是与个人能力紧密挂钩的,只要你有足够的能力就不用过于担心薪资,那些在面试时过多地要求薪资的求职者反倒会让我对他的工作能力产生质疑。

不同的公司会对求职者有不同的要求,最重要的是能迅速理解并认同用人单位的企业文化和行业特点。在面试中,我们更看好穿西服、打领带、指甲整齐、面带微笑的求职者。作为零售企业的员工,自己都不会装扮,如何使商品达到最佳的视觉效果呢?`],questions:[{text:`例题 1:你到食堂去吃饭,但是忽然发现前面有人插队,你会怎么办?

例题 2: 如果一个无理取闹的顾客在卖场中大吵大闹, 并阻止其他顾客选购商品, 你会怎么处理?

例题 3: 假如你在家里请客的时候, 等到客人来了之后, 你才发现某品牌的红酒喝完了,你会怎么做?有三个选择:第一,赶紧去专卖店花高价买回同一品牌的红酒;第二,赶紧去大卖场,花上一个小时排队买回同一品牌红酒;第三,赶紧去附近的便利店买其他品牌的红酒替代。你会如何选择?

例题 4:你认为家乐福应该如何和“麦德龙”、“中百”竞争?

例题 5: 如果前任店长走之后, 你和其他四位同事同时竞争这个职位, 你如何在最短的时间内超过他们?`,answer:``,comment:``}]},{id:`c8`,name:`壳牌石油`,title:`壳牌石油面试全程解析`,intro:`【壳牌石油面试的特点】

(1)本着“发现我未来的老板”的态度来实施招聘。

(2)会注重考察求职者的分析和思维能力,包括观察求职者对细枝末节的敏感度;是否能够举一反三,看问题高瞻远瞩;能否从各种纷繁信息中抓住最重要的,并对之进行分析、加工,获取有用信息,并得出结论等。

(3) 不重视学历和专业, 更在乎求职者的本质性能力。

(4)时长耗力(有时候需要花费6个小时)。

(5)开鸡尾酒会。`,flow:`壳牌石油成立于1907年,是一家世界著名的大型跨国石油公司,现在世界100多个国家和地区拥有2000多个子公司,现有员工10.1万人。

核心政策指导着我们业务经营方式。

致力于可持续发展的承诺。

健康、安全与环境。

多元化。

(1)有工作能力,能顺利完成工作任务。

(2)个人价值观与企业的价值观相吻合,包括对公司的经营准则要认同,对安全、环境、健康等方面的要求要有足够的关注,并且身体力行。

(3)有创新思维,能够与时俱进。

(4)敢于担当,有责任心。

(5)个人观念和企业的文化吻合,包括对公司的经营准则的认可,并且能够身体力行。

(6)具有主动性和勇气,有着提升的潜能。

(7) 具有良好的人际关系能力, 人际关系能力是指要懂得理解他人、尊重他人, 懂得倾听, 协调关系等。

(8)具有良好的分析能力,分析能力指的是对细心的敏感,在众多烦乱的信息当中抓住最重要的信息,对此进行分析加工,提取出最有用的信息,得出结论。

(9)具有强烈的成就欲,能抵住压力。

填表面试

这是公司对求职者的初步筛选,通过学生在校的学业及其他活动初步选出潜质较高的人群,其中,具有80%~90%的求职者在此环节被淘汰。

电话面试

时长为 15 ~ 20 分钟。

结构化面试

时长为 50 分钟。面试人员将对求职者就个人资料、教育背景、职业目标、已有成就、社会活动经历等进行了解。面试人员是来自公司各部门的高级经理，面试问题多为前面章节的“面试常见问题”。此轮的通过率为25%。

评估中心面试

为期为一天。其内容包括：

(1)小组讨论:主要由6~8个求职者一起就一个商业议题进行集体讨论。通常由人事部门人员主持,讨论话题一般比较普通,关键是评判求职者参与小组讨论的能力,看他们如何脱离书本、抓住问题的核心、灵活进行思考。求职者切忌在此保持沉默或是不积极参与,因为面试人员一直在留意关注求职者的反应。

(2)和面试人员午餐:这顿午餐主要是考察求职者的社交礼仪和餐桌礼节。在进行午餐的时候,观察求职者用餐时的举止谈吐。因此,求职者在用餐时切记不要出现大声嚷嚷、随地吐痰等不文明举止。另外,不宜吃得过饱,因为下午的面试回合要求会更高,吃得过饱会令你反应迟钝。

(3)议案:即由求职者就一个议题作一个陈述并接受质询。讲述时间为5分钟,讲述之后将接受面试评审团或其他面试者的提问,此环节主要考察的是求职者的陈述能力和演讲风度。

(4) 商业模拟: 即要求求职者处理成批的业务。求职者将浏览内容五花八门的会议记录和电子邮件, 其中内容涉及市场、销售、财务、审计、管理和人事, 求职者将对此进行分类处理, 并讲出自己以此分类的理由。此环节主要考察求职者的办事能力, 看求职者如何在不同的环境下, 背负着重大压力, 对于各种复杂的问题作出处理和决策。这是一项要求颇高的测试。

(5)鸡尾酒会:这是一场很轻松浪漫的鸡尾酒会,但是求职者也千万不能忘记了自己的身份,掉以轻心。你要知道,在这灯红酒绿的背后,正有着几双眼睛在偷偷观察着你的言谈举止。聪明的求职者,也可以利用这个机会,充分展现自己的优势和资质,给面试人员留下深刻的印象。此外,你也可以准备一些合适的问题,借此轻松的气氛适时地发问。

(6) 当评估中心的面试全部进行完毕之后, 将由最资深的经理对测试的结果进行评估。假使有幸通过此环节, 面试基本上算是成功了。`,tips:[],questions:[{text:`例题1:用五个字概括同班同学对你的评价。他们为什么这么评价你?

例题 2: 对你的新工作你如何学以致用?

例题 3:你喜爱的运动是什么?

例题 4:你对培训的概念是什么?

例题 5: 描述你独创的一项新活动、事件或机会, 并说明你在其中的作用。

例题6:你对成功的理解是什么?

例题 7:你对将来的计划是什么?

例题 8:你如何安排你的业余生活?

例题 9:请给出选择该职业的原因。

例题 10: 如果你与上司或同事合不来你会怎么做?

例题 11:你的生活观是什么?

例题 12:你将如何拓宽国外产品在中国的销路？最重要的策略是什么？

例题 13: 清楚简洁地说明你在过去工作和活动中的职责。

例题 14: 你在大学中是如何选择科目的?

例题 15: 谈谈你对所经历的特别的问题和挑战的解决方法, 你是如何实现你的解决方法的?

例题 16:你对未来 5 年你的工作如何看待?

例题 17: 在大学你最好的学科是什么?

例题 18: 在大学你最喜欢的学科是什么,为什么?

例题 19: 在大学你本可以学得更好吗?

例题 20:你的兴趣是什么?

例题 21:你的优缺点各是什么?

例题 22:你有否应聘其他公司?

例题 23:你在此职业上希望有什么收获?

例题 24:你怎样贯彻你的思想?

例题 25: 在壳牌, 我们经常在一种富有挑战性的环境中工作, 并会竭尽全力实现自己的目标。请描述你最突出的非学业成就并着重叙述为实现目

标而采用的方法。

例题 26: 壳牌是一个多种人才的聚合体, 很多时候组织中会有不同想法。所以接纳不同、创新沟通、达成共识、协力推进是非常重要的。请描述一个运用你的说服能力和协调能力而取得成功的事例。

例题 27:能源业务提供了一个日益变化的商务环境,我们的创新能力是保持竞争优势的关键。请描述由你发起的一项创新并叙述是怎样实现的。

例题 28: 由于我们所从事业务的复杂性,逻辑思维能力和分析能力是非常重要的。为帮助我们评估这些能力,请全面地分析环境保护所面临的挑战及其未来的发展趋势。(请陈述你个人的分析,我们并不要求你对这个领域进行专门研究)

例题 29: 我们假定你是壳牌公司零售业务部门业务发展经理。作为零售连锁业务策略的一部分, 公司计划开设一家便利超市。有两位业主(甲和乙)分别向你提供了可供租赁的一块场地。其中, 甲的场地所处位置人流量较大, 但要价较高; 乙的场地所处位置人流量较小, 但要价较低。

例题 30:你比较关注哪些妇女问题?

例题 31: 如果你有机会向国家主席提建议来改善中国妇女状况,你会提哪些建议?

例题 32: 计算机到底有什么好处?

例题 33:有什么坏处?

例题 34: 如何对付这些坏处?

例题 35: 计算机在未来的 10 年有什么新用途?

例题 36: 如何在中国推进计算机教育?

例题 37: 如何说服中国政府大规模采用计算机系统?

例题 38: 计算机对政府有什么用?`,answer:``,comment:``}]},{id:`c9`,name:`雀巢`,title:`雀巢面试全程解析`,intro:`【雀巢公司招聘的人才】

(1)具备职业发展的潜力,具有成为经理人的素质。

(2)为人热情,态度积极,善于沟通,服务到位。

(3) 忠诚可靠, 能对公司长期承诺。

(4) 具有广泛的兴趣、良好的教育背景。

(5) 具有应付压力的能力和学习能力。

(6) 具有创新精神, 开明民主, 具有灵活性。

(7)较高的英语水平。

(8) 独立工作的能力。

(9)热爱企业,具有团队精神。

【雀巢公司招聘的特点】

(1) 主要侧重于行为方面的考察。

(2)会根据求职者的情况和不同的职位提问题,比较灵活。

【圆桌互动】

圆桌上有每人的英文名，每人都有固定座位。

【介绍对方】

每人花3分钟时间与身边拍档用英文交流,然后到台上向大家介绍对方,此环节除了考察求职者的亲和力和英文水平之外,还考察求职者的记性和演讲能力。

【即兴演讲】

每人抽一份题,准备两分钟后上台,接受台下所有人的提问。

即兴演讲有可能出现的问题：

(1)你认为中国的考试制度应不应该取消?

(2)你认为家庭教育重要还是学校教育重要?

【小组讨论】

每 2~5 人一组, 讨论一个案例, 在分发的内容完全一致的表格中, 先填写、然后讨论, 再作记录, 没有面试官, 完全自由。

小组讨论有可能出现的问题：

一艘渔船遇海难即将沉没了,给出一堆海上生活必需品,需要按重要性进行排序,并给出理由。

一对一面试

每位面试人员考察固定的两位求职者,从微笑、肢体语言、眼神到仪容仪表,为求职者随时打分。`,flow:`雀巢公司年销售额达到477亿美元以上,其中大约95%来自食品的销售,因此雀巢可谓是世界上最大的食品制造商,也是最大的跨国公司之一。公司以生产巧克力棒和速溶咖啡闻名遐迩,目前拥有适合当地市场与文化的丰富的产品系列。

现今,雀巢在五大洲的60多个国家中共建有400多家工厂,所有产品的生产和销售由总部领导下的约200多个部门完成。雀巢销售额的98%来自国外,由此可见,雀巢不仅是世界上最大的食品制造商,也是最大的跨国公司之一。

我们最大的财富——人才！

集体面试

2~8个人一组，在闲聊中互相自我介绍。`,tips:[],questions:[{text:`(1)一个球掉进一根直径比球略大的钢管里,怎么才能取出来?提供的物品包括锯子、网球、一罐蜂蜜、一瓶未打开的红酒、一个起瓶器、一瓶软饮料、卫生纸、一根绳子、打印纸、一个软塑料帘子、两打鸡蛋。

(2)你为什么选择雀巢公司？

(3)介绍一下你的实习经历?

(4)评价一下你自己具有哪些优点和缺点？

(5)为什么说你是这个职位最合适的人选?

(6)宠物食品的消费者是谁?

(7)请列举出雀巢旗下的10个品牌。

(8)一个乒乓球放进一个口径比球略大的长筒里,长筒高30厘米,给你开瓶器、卫生纸、书写纸、网球、一团线、一瓶没开的酒、一副眼镜、钢笔、气球、蜂蜜等十几种工具,想出尽可能多的办法,在不把球和长筒弄坏的前提下把球弄出来。`,answer:``,comment:``}]},{id:`c10`,name:`花旗`,title:`花旗面试全程解析`,intro:`【花旗招聘的人才】

(1) 适应能力强。

(2)灵活应变。

(3) 诚实正直。

(4) 坚持不懈。

(5) 具有团队精神。

(6)关注客户,以客户为中心。

(7) 积极主动, 虚心向学。

【笔试】

主要是以英文形式出现的计算题、推理题或图表题等。

【小组讨论】

读一份一共四页外加一张地图的材料,阅读时间是15分。材料是让小组决定一架飞机的航程,里面需要考虑的内容包括燃油量、飞行时间、是否可以准点到达、乘客是否舒适(有个地方有沙尘暴,另一个地方有雷雨)、是否维修等。

一面极有可能出现的问题

(1)请先自我介绍一下。

(2)谈谈你的学习或实习经历。

(3)为什么应聘花旗银行?

(4) 对金融知识是否了解？

(5)你为什么选择金融业？

【花旗面试经典例题】

例题 1:你是怎样确定你找工作的行业和职位的?

答:我确定的是投资银行方向,因为我在学校做过兼职记者,接触了很多这个行业的人,大多是 manager,跟他们有非常多的交流。我发现我和他们有许多相似之处,我觉得我也应该成为这个圈子的人。另外,在学校我也听了很多投资银行、证券公司的讲座,了解了这个行业的知识,也向老师咨询了许多的内容,觉得自己很合适这个行业,也非常喜欢这个行业,所以决定投入其中。

例题 2:举例说明一下花旗的企业文化。

答:这道题没有固定的答案模式。求职者应当事先查看有关此企业的众多资料,在了解企业的基础上,融合自己的看法,既要说得不偏题,又要能表达出自己独特的看法。`,flow:`花旗集团是一全球性金融服务公司。截至1996年12月31日，该集团在全世界共拥有89400名雇员，在98个国家和地区约3200个网点为个人、企业、政府及金融机构提供各类金融服务。

目前,花旗集团的业务主要有两大范围:环球消费者业务以及环球企业银行业务。前者为消费者提供全球性的、全面的服务，下设分行和电子银行、信用卡及消费卡，以及私人银行业务；后者为各公司、金融机构、政府以及全世界资本市场其他成员提供服务。

(1) 内部招聘: 当某个职位出现空缺时, 花旗首先向内部公布消息, 有兴趣的员工可进行转职申请, 或是向企业推荐人才, 对于推荐成功的员工, 企业还给予一定的奖励。如果两个星期后, 仍然未招聘到合适的人才, 企业将通过广告、网络和校园向外部公布这些空缺岗位。

(2)与猎头公司的合作:对于高级人才,企业也会通过猎头寻找合适人选。

(3)企业在不同的地方,所侧重的招聘方式也会有所不同。该企业喜欢以各种不同的招聘招数和技巧向求职者进行考察。

(4)该企业不太注重毕业生的工作经验,更关注的是求职者的潜力。

(5)该企业招聘的专业侧重点在金融、财务、商务等领域。

简历筛选

主要选择专业和学历皆符合要求的求职者。`,tips:[`花旗中国区人事部门招聘经理于女士

我们可以作一个假设,如果你的简历是一个产品,而人事部的专业是你的客户的话,那你要记住一点,你的客户正在做一份非常辛苦的工作。她在看你的简历的时候,还有上百份的简历在等着她。通常的话,她只会在你的简历上停留8秒钟左右,她在你的简历上停留的时间越长,你被挑出的可能性就越大!那么如何让人事人员在我们的简历上停留的时间尽可能地长呢?

换位思考的思维方式在任何时候都是解决问题的首要考虑！假如我们自己已经正坐到10点，还有上百份的简历等着看的状态下，你会选自己的简历吗？你会给你的简历打多少分？然后再去改进你的简历。当我们换位思考之后，我们就知道了我们会喜欢看到哪种类型的简历，我们就会写出哪种类型的简历。

(1) 求职目标明确的简历。宁缺毋滥是我的原则。

(2) 一页纸的简历。在简历写作中, 推敲你的措辞, 围绕你的目标来写, 不要什么都写。

(3)让我感觉舒服的简历。这个要求较高,从字体到版面布局,从纸张到写作,我希望看到舒心的简历。`],questions:[{text:`(1)你做过的最后悔的事情是什么?

(2)你理想的工作是什么？标准是什么？

(3)有没有读过有关花旗的新闻或文章?`,answer:``,comment:``},{text:`(1)你认为自己最大的优点是什么？

(2)谈谈你对花旗的认识?

(3)你如何看待花旗要成为世界上最受尊重的金融机构这一愿景?

(4) 如果花旗拒绝了你, 你该怎么办?`,answer:``,comment:``}]},{id:`c11`,name:`百事`,title:`百事面试全程解析`,intro:`【百事公司招聘的人才】

(1)恪尽职守,尽心尽力,具有责任心;

(2)热爱企业,诚信可靠。

【百事公司面试的特点】

百事公司最大的文化特色是创新、挑战,所以,在面试过程中百事公司经常会出现一些充满挑战性的问题,求职者应该做好充分的思想准备。

【三面】

(1)你认为一个产品最重要的是什么？

(2) 如果你作为 ×× 品牌的品牌经理, 你将如何制订品牌推广工作计划?

【百事公司面试的例题】

(1)请描述到目前为止你所经历过的一个最困难的选择,你最终是如何选择的?为什么你会作出这样的选择?

(2)请罗列你对百事公司最了解的两点。

(3)在求职中,你最关注的两个问题是什么?`,flow:`百事公司(Pepsico., Inc.)是世界上最成功的消费品公司之一,在全球200多个国家和地区拥有14万雇员,2004年销售收入293亿美元,为全球第四大食品和饮料公司。在2004年公布的《财富》杂志全球500强排名中,百事公司位列第166位,并于最近连续两年被评为《财富》“全球最受赞赏的饮料公司”第一名。在2004年《福布斯》杂志“全美最有价值公司品牌”中百事公司位列在前十名。2003年8月《商业周刊》评选的全球最有价值品牌的排名中,百事公司旗下的百事可乐品牌排名在第二十三位。百事公司的前身百事可乐公司创建于1898年。百事可乐公司于1965年与世界休闲食品最大的制造与销售商菲多利(Frito-lay)公司合并,组成了百事公司。

一面

团队活动:六个人一组,用最短时间和最少的积木,搭建一个尽可能高的塔。

二面

(1)谈谈你以前的工作或学习经历。

(2) 皮鞋与鞋油有什么关系？

(3)如何进行一个新产品的市场运作?`,tips:[`广州百事招聘工作负责人麦先生

求职者在找工作时,首先不要盲目地乱投简历,而是要先学会了解自己、分析自己,明确自己的兴趣爱好和优缺点,然后有意识地去选择适合自己或是感兴趣的工作。

如果你只是一味地乱投简历的话,成功就如同大海捞针一般渺茫,因为每一家企业看到你的简历都会认为你不专业,毕竟你的简历不是针对此企业或此岗位所写的。再说,即使你十分幸运地找到了工作,也很有可能因为能力或兴趣问题而很快失去这份工作。

另外,在面试时不要包装自己,而是要把你最真实的一面展示给面试者。只要你在面试前做好充分的准备工作,了解你所应聘职位的工作内容和要求、公司情况等,你的回答就不至于出错得过于离谱。

在面试当中,我们经常会看到有不少年轻人在刚开始工作的前几年里频繁更换工作岗位,甚至还很自豪地告诉旁人“自己又成功地换了一份工作了”、“我觉得旧公司没东西学,老板只让我做一些简单的工作,大材小用”、“这份工作太辛苦了”……实际上,这些人也在频繁地换工作当中什么工作技能都没有学到,正如三天打鱼两天晒网一样,今后较难有好的发展。另外,这些人也会让人感觉不成熟,并且很浮躁,很难得到用人单位的青睐,甚至失去很多面试的机会。`],questions:[]},{id:`c12`,name:`汇丰`,title:`汇丰面试全程解析`,intro:`【汇丰招聘的人才】

(1)以客户为中心,具有很强的服务意识;

(2) 心细慎重；

(3) 遵守纪律；

(4) 忠诚可靠, 善于做事处事;

(5)工作效率高。

【汇丰招聘的特点】

(1) 只选最合适的, 不选最优秀的。

(2)主要根据求职者的申请表或简历提问,重点考察求职者的分析能力、领导能力和交际能力。

(3)在每年年底的时候,汇丰都会在各大校园进行校园宣讲活动,同时进行新一轮的“银行家培训计划”招聘,有兴趣的毕业生可以通过登录汇丰的中国网站获取相关信息。

(4) 汇丰有一个“银行家培训计划”, 毕业生可以通过此了解企业每个部门的业务流程。另外, 企业不仅会给毕业生提供很多课堂培训相辅助, 还会给他们提供一个海外培训机会, 海外培训主要分布在香港和英国总部, 毕业生们可通过此来认识世界各地的同事, 更深入地了解企业。通过“银行家培训计划”, 如果企业和毕业生双方都互相满意的话, 求职者即可走上汇丰各个部门的管理岗位, 担当经理的职位。

【第一轮考试】

笔试。题型类似 KPMG 的英语与数学,但是全部以英文形式出现,或许你曾经做过此类型的题目,但是在此刻你还要拥有极大的准确性和速度方可过关。

【一面】

在此轮面试当中,面试人员主要考察求职者的忠诚度,因此求职者切忌不要提及自己会短时间内离开汇丰,但是也不要肯定地说自己一辈子都不会离开汇丰。因为你必须拥有值得信服的理由,否则会给面试人员一个你在说空话的印象。

第一轮面试极有可能会出现的问题：

(1)你对领导力的理解如何?

(2)你觉得什么样的人能做领导?

(3)你觉得做过的活动有哪些不足？如何改进？

【二面】

在此轮面试当中, 面试人员首先给求职者看一大堆的资料, 然后对此进行归纳分类总结。接着是一整天的 assessment center, 包括小组讨论 (需要表现 leadership, 但切记不要 aggressive) + presentation + final interview。

第二轮面试极有可能会出现的问题：

(1)与面试人员分别扮演两个竞争对手的经理,你打电话主动要求战略联盟,需要提出双方联盟对彼此的好处,时间为15分钟。

(2)需要扮演一个下属,向面试人员汇报一项业务扩展计划,需要作出详尽的盈亏分析,并回答面试官的提问。

(3)在“集体讨论”的环节当中极有可能出现的题型:根据提供的材料, 讨论如何制订一份竞标书。`,flow:`汇丰集团总部设于伦敦,是全球规模最大的银行及金融机构之一,现共雇有232000名员工。在2008年度全球企业500强中第20位,其年收入达至1465亿美元,净利润为191.33亿美元。

目前, 汇丰银行在全球拥有超过 1.1 亿的顾客, 其中在欧洲、亚太地区、美洲、中东及非洲 76 个国家和地区拥有约 9500 间附属机构; 在伦敦、香港、纽约、巴黎及百慕大等证券交易所上市, 全球股东约有 20 万, 分布于 100 个国家和地区。

从本地到全球,满足您的银行业务需求!`,tips:[`汇丰中国总部人力资源部经理张女士

我们在招聘员工时,我们的目的是要选择最适合我们的人才,而不是最优秀的人才,但是什么样的人才是最适合我们的呢?我们首先考虑的会是他的诚信度。不管我们所招聘的是什么职位的员工,诚信度都是最为重要的!

其次,我们也很重视员工待人处世的能力,对外界环境的感知能力等方面。

另外,我们还要考察求职者的是服务意识。众所周知,银行是一个服务性行业,不仅前线员工需要每天直接面对客户,乃至后台的操作部门,比如supporting department,我们大家的服务对象全都是全球的客户,因此,无论你是应聘哪个岗位的,我们都会要求你要本着服务至上、客户至上的态度来完成工作。`],questions:[{text:`(1) 如果经理生病了, 而你作为他的助手, 要在两个小时内看一叠材料, 把事情按轻重缓急排个顺序。

(2)你为什么要选择 HSBC?

(3)你周围的人一般都如何评价你?

(4)除了学业以外,你认为你最大的成就是什么?为什么?

(5)你认为你申请该职位有什么优势？

(6) 当在小组讨论中出现了意见不同的情况,你会如何处理?`,answer:``,comment:``}]},{id:`c13`,name:`宝洁`,title:`宝洁面试全程解析`,intro:`【宝洁公司招聘的特点】

(1)喜欢要求求职者举例；

(2)喜欢追问,所以求职者在举例子的时候切记要多加注意细节;

(3)经常会被问及是否曾参加过学校的活动或组织过哪些活动,而热心于社会活动的学生,宝洁会优先考虑聘用的;

(4) 在高校招聘主要采用经历背景面谈法, 即提出问题, 要求求职者不仅要回答, 还要用事例来加以说明, 从而考察求职者的综合素质和能力;

(5)一般来说,宝洁公司在校园的招聘时间大约持续两周,而从求职者参加校园招聘会到最后被通知录用大约有1个月的时间;

(6)在英语方面,公司要求求职者必须取得大学英语六级考试(CET-6)的合格证书;

(7)宝洁一般不采取试用制度,一旦面试通过,即可正式入职。

【一面】

由部门经理和求职者进行一对一的交流,一般使用中文进行。时长为30~45分钟。

【一面可能出现的问题：】

(1)你最骄傲的事情是什么?

(2)谈谈你以前的工作经历。

(3) 如何在面临有限的时间或资源的条件下, 就你需要完成的多个任务进行选择?

【二面】

由公司出资邀请求职者来至广州宝洁中国公司总部参加面试,公司提供免费往返机票,并且在广州最好的酒店或宝洁中国总部进行面试,面试时间大约为60分钟,面试人员在3位以上。

第一部分,互相自我介绍。

第二部分,交流信息。这是面试中的核心部分。首先会按照固定的8个问题(由宝洁公司的高级人力资源专家制订)进行面试,要求每一位求职者对每一个问题作出分析,并且拿出自己曾亲自经历过的事例进行加以说明,面试人员将对这些事例的每一个细节加以追问。因此这些事例无论是你编造的还是确实经历过的,从细节的追问当中都可以考察出你某方面的优点与缺陷。`,flow:`宝洁公司创始于1837年,是目前世界最大的日用消费品公司之一,其中包括织物及家居护理、美发美容、婴儿及家庭护理、健康护理、食品及饮料等。目前宝洁公司全球雇员近10万,在全球80多个国家设有工厂及分公司,所经营的300多个品牌的产品畅销160多个国家和地区。

据 2003—2004 财政年度报告,宝洁公司全年销售额为 514 亿美元,在《财富》杂志最新评选出的全球 500 家最大工业/服务业企业中,排名第 86 位。

(1)宝洁公司重视用事实说话的人,喜欢诚实正直的求职者,能够按照宝洁公司的原则和信条来工作;

(2) 具有创新精神, 能够找到新的工作方法, 发现最佳的解决方案;

(3)有合作精神,能够领导一个集体取得最佳的成绩;

(4) 工作主动积极,能够克服困难完成任务;

(5) 具有分析能力, 能够全面地思考问题, 得出合理的结论;

(6) 表达能力较强,能够清楚地表达自己的想法,并且说服别人;

(7) 具有领导才能, 能领导及号召别人。

笔试

(1)解难能力测试:主要考察求职者的人才素质,其中包括:思维灵活(题目类型多样,需立即转换思维);承压能力(解题强度较大时间紧,需要承受很大的压力);自信心(对每个做过的题目有绝对的信心,因为根本没有时间检查修改);工作效率(题多时间少);心理状态(由于时间紧迫,答题之间根本没有时间预先预览)。

试题全为选择题,分为5个部分,共50小题,每题5个选项,限时65分钟。考试结果采用电脑计分,如果没通过就被淘汰了。

第一部分:读图题(约12题);

第二和第五部分:阅读理解(约15题);

第三部分: 计算题(约 12 题);

第四部分:读表题(约12题)。

(2)英文测试:主要考核求职者(母语不是英语的求职者)的英文能力。

考试时间为两个小时。45分钟的100道听力题，75分钟的阅读题，1个小时的阐述题，比如请用英文描述你某些经历或者某些思想的变化。

(3) 专业技能测试: 只针对部分求职者, 如应聘研究开发部门、信息技术部门和财务部门等具有专业限制的求职者。如应聘研发部门的求职者就需要对某些专题进行学术报告, 由公司资深科研人员评审, 以此考察其专业功底。`,tips:[],questions:[{text:`(1) Describe all instance where you're your sights on a high/demanding goal and saw it through completion.

举例说明,你如何制订了一个很高的目标,并且最终实现了它。

(2) Summarize a situation where you took the initiative to get others going on an important task or issue and played a leading role to achieve the results you wanted.

请举例说明你在一项团队活动中如何采取主动性,并且起到领导者的作用,最终获得你所希望的结果。

(3) Describe a situation where you had to seek out relevant information de-`,answer:``,comment:``}]}]}],questions:[{id:`q1_1`,chapterId:1,section:`说明人品的全真题`,text:`作为一名财务经理, 如果你的总经理要求你要在一年内逃税 100 万, 你会怎么办?`,answer:`我相信像贵公司这样的企业是不会做出这样违法的事情的,并且从长远来看,我相信只要贵公司遵纪守法,就能确保挣到更多的100万。`,comment:`求职者在面对这个问题时,要清楚面试人员不是要考察你的工作能力,而是要考察你如何解决公司利益和职业操守之间的矛盾,而无论是在外企还是在国企,遵纪守法都是一个员工最基本的职业素质。`},{id:`q1_2`,chapterId:1,section:`说明人品的全真题`,text:`你目前还在其他公司进行面试吗?`,answer:`在此之前,我也曾在其他几家公司进行了面试,但是一听说贵公司此刻正在进行招聘,我立即就报名参加了,因为我一直都对贵公司很感兴趣,如果能成为贵公司的一名员工,我将会感到非常的荣幸。`,comment:`面试人员提出这个问题,是为了考察求职者的诚实度。求职者在回答这个问题时,不要给考官留下缺乏诚意或隐瞒真相的印象。与此同时,也要强调出你对该公司的浓厚兴趣。`},{id:`q1_3`,chapterId:1,section:`说明人品的全真题`,text:`请谈谈你对本企业的看法。`,answer:`因为我一直以来都对贵公司比较感兴趣,所以也一直都在关注着贵公司的发展动态,尤其是这次在面试之前,收集了有关贵公司不少的资料,还因此写下一些自己的看法和建议(呈上自己的建议书)。`,comment:`相比那些只是一味地奉承该公司、讲公司好话的求职者，面试人员更倾向于那些能针对企业的不足之处提出中肯的建议的求职者，因为后者显得更关心企业的发展，更具责任心和事业心。`},{id:`q1_4`,chapterId:1,section:`说明人品的全真题`,text:`你有缺点吗?`,answer:`我认为我最大的缺点就是做事太认真了,以至于会忽略了一些业余活动,有时候也会让自己的身体吃不消,我以后会多加注意这方面,让自己能够劳逸结合。`,comment:`世界上没有无缺点的人,面试人员提出这个问题,就是考察求职者是否会说实话,面试人员不信任一个自称没有缺点的人,也不欣赏一个不敢承认自己缺点的人,而有些求职者恰恰为了给面试人员留下完美的印象,会回答说自己没有缺点,这不仅让面试人员认为你在撒谎,还会让面试人员认为你很自大! 与此同时,求职者在提到自己的缺点时,千万不要提及自己技术方面的缺点,否则会让面试人员认为你的能力不足。求职者所提及的缺点最好是能转化为优点的缺点。`},{id:`q1_5`,chapterId:1,section:`说明责任的全真题`,text:`在工作中,如果给你更大的责任,你愿意承担吗?为什么?`,answer:`我当然愿意承担更大的责任,一则,我喜欢挑战;二则,这样可以扩展自己的发展和提升自己的能力;三则,这样也可以为企业的发展奉献自己的一份力量。 与此同时,我也清醒地认识到,如果责任严重超过了我的能力承受范 围,不仅我无力承受,弄巧成拙,也会给公司带来不必要的麻烦。`,comment:`任何一家企业都希望找到一个敢于承担责任的员工,而不希望自己的员工都是在得过且过地混日子。但是,值得注意的是,在作出肯定的回答之后,也要给自己留有一定的余地,不要显得过于夸口。`},{id:`q1_6`,chapterId:1,section:`说明责任的全真题`,text:`当你在工作中遇到较为困难的任务时,你会如何处理?`,answer:`因为我是一个喜欢挑战的人,所以当我在工作中遇到比较困难的任务时,它首先会激发起我的冲劲和责任心,让我更加有激情地投入到工作当中。其次,我会调动所有的资源和力量全力以赴地去完成它,无论困难多大,我都决不言弃,因为我始终相信办法比困难多。`,comment:`工作当中,不可能没有遇到有困难的时候,企业不可能喜欢知难而退的员工的,都希望自己的员工拥有着往前冲的冲劲,所以,适当地表现出自己的激情和责任心,能给面试人员留下深刻的印象。`},{id:`q1_7`,chapterId:1,section:`说明责任的全真题`,text:`如果你的老板不在, 而你又不得不作出超过你权限的决定时, 你会选择怎么做?`,answer:`首先,我会尽量通过各种方式联系上老板,并征求他的意见。如果实在联系不上,我会依据事情的轻重来作出适当的选择,如果这件事情只是一般性的事情,我会愿意承担它的责任;如果是一件很重大但是又不是很急迫的事情,我会考虑等到老板回来之后再作决定;如果是一件很重大又很急迫的事情,我会与公司的其他负责人一起进行商量讨论之 后再作出决定。`,comment:`回答这个问题时,求职者一定要考虑周全,如果唯唯诺诺地不敢作决定,面试人员会认为你是一个不敢于承担责任并且不够果断的人;如果你盲目地就作出了决定,面试人员不仅会认为你行事鲁莽,还会认为你不善于解决问题,必然会给公司带来一些不必要的麻烦。`},{id:`q1_8`,chapterId:1,section:`说明责任的全真题`,text:`对于慈善事业,你是如何看待的?`,answer:`我认为慈善事业应该是人人都参与的一项事业,作为一个社会人,这是每个人都应该承担的责任,而不仅仅是个别有钱人或企业的专利,虽然我们的个人力量很小,但是我们可以有钱出钱,有力出力,献出自己的一份爱心是有着多种方式的。比如汶川大地震之后,我也奉献上了一份自己的爱心,虽然不是很多,但也传达了我的一份关怀和心意。`,comment:`同样,这道题目考察的是求职者的责任心,从一个员工对社会怀有的责任心也可以看出他对工作的态度。求职者在表达自己对于慈善事业的看法之后,最好能加上一些事例,不至于显得自己的话过于空洞无力。`},{id:`q1_9`,chapterId:1,section:`说明敬业的全真题`,text:`在工作中,你有没有做过一些分外的工作? 为什么要这么做?`,answer:`有一次,一个很重要的客户来访,恰好负责接待客户的工作人员外出了,我就自告奋勇地承担了负责接待客户的工作。由于我是公司的技术人员,对于产品比较熟悉,所以有关客户所提出的问题,我都回答得比较圆满,客户也很满意。 其实,我认为作为一名员工,是应该主动承担一些分外的工作,不仅对自己有利,能提升自己各方面的能力,还可以为企业分担一些压力。`,comment:`求职者在回答这个问题时需要注意几个方面:第一,千万不要把自己分内的工作说成是分外的事情,面试人员会认为你对工作不够认真、不够了解;第二,提到自己所做的分外工作,要有一个圆满的结局,别反倒给人一种“添乱”的感觉;第三,这份分外工作最好是自己主动要求的,不要给人一种“被逼无奈”的感觉;第四,提到自己为什么愿意承担这份分外工作时,最好体现出自己对于企业的敬业精神。`},{id:`q1_10`,chapterId:1,section:`说明敬业的全真题`,text:`如果有人当着你的面批评你的公司,你会怎么办?`,answer:`其实,敲钟是和尚的本职工作,或许对于我们来说,敲钟是一件再平凡乏味不过的事情了,但是对于和尚来说,那就是他的本职工作,一个员工只有把自己的本职工作做好才算是一个称职的员工,同样,和尚只有把钟敲好了才能算是称职的和尚,如果和尚连钟都敲不好,那这位和尚就是在玩忽职守! 其次, 任何一件伟大的事情都是由众多平凡的事情发展而来的, 敲钟固然无味, 但是如果和尚不敲钟的话, 或许一些虔诚的人就无法知道祷告的时间, 所以看似一件非常普通的事情, 也有着其意义所在, 也是在为社会和人们贡献一份力量。`,comment:`“当一天和尚敲一天钟”常常会被人理解为是“好吃懒做”、“不思进取”的代名词。如果求职者也如此理解的话，就显得过于陈旧，没有任何意义。所以，求职者完全可以换一个角度来理解这句话，比如如果谁都认为敲钟是不屑于做的事情，那么就不会有人来敲钟了，便会给社会和人们带来一定的不便利。`},{id:`q1_11`,chapterId:1,section:`例题 3:你是如何理解`,text:`你的职位很高, 但是有一天公司忽然把你调到另外一个部门, 让你从头做起, 你会怎么办?`,answer:`首先,我会感到很庆幸,因为我是一个喜欢挑战的人,如果把自己调到了另外一个部门,说明自己又能接触到另外一种工作性质,自己又多了一次学习的机会,对于自己的能力是有所提升的,对于自己今后的发展也是有所帮助的。并且,进入一个新的部门当然是应该从零开始,从最低级开始做起,只有谦虚向学才能学到真正的知识,如果只是一味好高骛远的话,不仅对自己毫无用处,还会给企业带来一些没必要的麻烦。`,comment:`这道题主要是考察求职者是否会因为自己的职位降低而感到不满,而求职者要让面试人员了解到自己注重的是全面提升自己的能力,是在为了提升自己的能力而工作,而不仅仅是在意自己的职位,为了升职而工作。`},{id:`q1_12`,chapterId:1,section:`例题 3:你是如何理解`,text:`如果你和一位同事发生了矛盾, 恰好又有一位客户来找他, 而他又不在你会怎么做?`,answer:`我会认为这是改善和同事之间的关系的一个机会。首先,我会把这位客户当做是自己的客户来看待,热情而友好地安顿好他,然后联系上同事,征求同事的意见,并且根据同事的交代来处理这件事情,最后我会替同事不能亲自来接待他表示歉意。`,comment:`一则,这道题主要考察求职者对待工作的态度,看求职者是否会公报私仇地把对同事的不满发泄在客户身上;二则,考察求职者对待同事的态度,看求职者是否愿意主动和同事改善关系。`},{id:`q1_13`,chapterId:1,section:`说明自信的全真题`,text:`你是应届生,没有工作经验,你如何让我们相信你有着胜任这份工作的能力?`,answer:`首先,在大学期间我曾多次做过兼职,为这份工作打下了基础;其次,我的最大优点就是学习能力较强,工作期间,我会谦虚、认真地向同事们学习,我还会利用业余时间,多阅读一些跟工作有关的书籍,不断给自己充电,以弥补自己的不足之处。`,comment:`作为求职者,当进入了这个面试环节,应该意识到公司已对自己有所好感,所以应当越发展现自己的自信,努力进行争取,不要被这道提及自己不足之处的面试题而吓倒,前功尽弃。这道题主要考察的也是求职者的自信心是否一冲即垮。`},{id:`q1_14`,chapterId:1,section:`说明自信的全真题`,text:`请举出三个说服我们非用你不可的理由。`,answer:`第一,我的学习能力很强,有着很强的求知欲,不仅学习成绩一直名列前茅,我对于各种课外书籍也很感兴趣,因为我希望我不仅拥有厚实的专业知识,还拥有着其他各种综合知识,我不仅要做一个“专”的人,还要做一个“全”的人。 第二,我的组织能力很强,在校期间曾组织过院级活动,并且多次组织过班级活动,属于班级的活跃分子。 第三,我喜欢挑战,对工作拥有着热情和冲劲!`,comment:`其实这道题回答的内容并不是最为重要的,重要的是求职者要有着相当的自信提出让对方非用你不可的理由,并且这三个理由要有着说服力。而如何才能让自己的理由有说服力呢?——还是自信!如果你是底气不足地说出三个理由,那么就会显得空洞无力,面试人员一击即垮!`},{id:`q1_15`,chapterId:1,section:`说明自信的全真题`,text:`在一桶 45 公斤的水里, 放进去一条 5 公斤的鱼, 但是鱼是浮在水面上的, 请问鱼和水总共多少公斤? 为什么?`,answer:`一共是50公斤,无论鱼是浮在水面上的,还是沉在水底的,我们都应该把鱼和桶看成是一个整体来思考。`,comment:`这道题考察的是求职者的自信心,面试人员故意把问题复杂化,以此来考验求职者对于自己的答案是否信心十足!`},{id:`q1_16`,chapterId:1,section:`说明自信的全真题`,text:`你读的是计算机专业,为什么想要来做审计工作?`,answer:`很多时候,外行人的眼光要比内行人的眼光敏锐,触觉更灵敏,思维很广阔,不会被一些条条框框的思维模式所束缚着,而是能海阔天空地发挥自己的想象力,可以给工作带来更多的灵感。 另外,我也是一个喜欢挑战的人,我希望能给自己一点压力和动力,让自己能学习到更多的东西。`,comment:`当面试人员提到一些自己不足的问题时,求职者首先不要被吓倒,一旦吓倒了就会被击垮;其次,不仅要表明自己也明知自己的这些不足,还要换一个角度来把自己的这些不足转化为优点,给面试人员一种底气十足的感觉。`},{id:`q1_17`,chapterId:1,section:`说明自信的全真题`,text:`我们凭什么聘用你?`,answer:`首先,我不仅拥有着自己的职业规划,还一步一步脚踏实地地在实现着我的梦想,刚进入大学我就以视××行业为我的职业发展方向,自那时起,我就一直在学习着有关这方面的知识,为今后的工作打下了基础;其次,我还拥有着缜密的逻辑思维和分析市场能力,我并不是一个好高骛远的人,我更在意的是实施性,我将认真对待我的每一项工作任务,就连这次面试,我也事先做了充分的准备,我不仅认真了解了贵公司的业务,还考察了我们的竞争对手的情况,并对此作了详细的分析报告,这就是我的分析报告表(奉上)。`,comment:`首先,求职者对于这个问题不能有丝毫的犹豫。如果连你自己都不知道别人凭什么聘用你,那别人还能怎么聘用你呢? 其次,求职者应该借这个机会把自己的优点和优势说出来,表明自己是多么适合这份工作,另外,求职者最好要用事例加以证明,更能显现出自己的实力。`},{id:`q1_18`,chapterId:1,section:`说明忠诚的全真题`,text:`如果你与部门经理发生了极大的矛盾,已经到了不可化解的地步,你会怎么办?`,answer:`首先,我会主动跟部门经理进行交流沟通,想方设法化解矛盾。如果仍然无效的话,我会向更上一级的领导报告我们的情况,我不希望因为我们的关系而影响到工作,我相信上一级的领导肯定会作出恰当的选择,让公司的气氛更加融洽。 另外,我不会因为任何人或是自己的情绪而改变对于公司和工作的态度。`,comment:`这是一道陷阱题,主要考察到当求职者在和公司的同事或上级发生矛盾时,是否会严重影响到自己的情绪,进而影响到自己对公司和工作的态度,采取弃之不管或是一走了之的行动。所以当求职者面对这样的问题时,一定要表明自己的态度,表明自己不会因为个人恩怨或是个人情绪而改变对公司和工作的态度。`},{id:`q1_19`,chapterId:1,section:`说明忠诚的全真题`,text:`当你进入我公司之后, 发现还有更好的工作机会, 你会怎么办?`,answer:`首先,我在和贵公司签合同之前,我就会对各方面条件进行权衡,慎重地作出决定,但是一旦我和贵公司签了合同,我就会对自己的选择负责到底。既然我选择了贵公司,肯定是贵公司有很多的地方吸引着我,能让我学习到更多的东西,而在我还没有开始学习之前,如果我就已经“一山望着一山高”了,那我的这个缺点也就注定了我永远不会学习到任何东西。`,comment:`这道题有一个前提条件,那就是“如果你进入了我公司之后”,也就是说如果你已经是我们公司的一员了。如果没有这个前提条件,你可以对两家不同的公司进行权衡分析,但是既然你已经和其中的一家公司签订合同了,君子之约重于泰山,你面对的就是一个忠诚与否的问题了。`},{id:`q1_20`,chapterId:1,section:`说明忠诚的全真题`,text:`对于跳槽,你是如何看待的?`,answer:`跳槽,可能会给个人带来一些小利益,但是对于个人的发展和公司的发展来说肯定是不利的!首先,频繁地跳槽,只会让自己三天打鱼两天晒网,什么东西都学不到;其次,如果员工跳槽的话,原来公司的工作就会被打断,进程就会被迫减慢,自然就造成了公司的损失。另外,员工跳槽也是一种不负责任的行为,既是对自己当初的选择不负责任,也是对公司的一种不负责!`,comment:`求职者在回答这个问题时需要注意一个问题,那就是要和实际相结合。如果自己本身就经常跳槽的话,还在那里痛骂跳槽的人,那就等于是“自己搬石头砸自己的脚”了,因此,如果自己的简历中已写明自己的跳槽经历,那么就要详细地解释自己跳槽的原因,还要表明自己对原公司是有着感情的。`},{id:`q1_21`,chapterId:1,section:`说明忠诚的全真题`,text:`你为什么离开了你现在的公司?`,answer:`其实,我对原公司是很有感情的,和同事相处得很愉快,公司气氛也很融洽,但是由于公司破产了,虽然我们当时一直在努力地想挽回局势,无奈公司还是无法逃脱厄运,我们只有被迫离开了。`,comment:`求职者在回答这个问题时,切忌说公司的坏话,包括同事或主管的坏话,这让求职者怀疑离职是你个人的原因,担心你来到本公司还是会产生同样的问题。所以,当求职者面对这个问题时,要让面试人员相信,自己离开之前那家公司是被迫无奈的,在这家公司是不会产生同样的问题的。`},{id:`q1_22`,chapterId:1,section:`说明忠诚的全真题`,text:`你是如何看待工作时间长度和忠诚度之间的关系的?`,answer:`衡量一个人对公司的忠诚度的标准是很多的,工作时间的长久只是其中的一项标准,并且也不是最为重要的一项,最重要的是一个人的敬业精神,如果一个人没有敬业精神,即使他在一家企业待的时间再久,他也只是 在那里混日子,得过且过,而不是真正地热爱公司和工作。`,comment:`求职者在回答这个问题时,要尽量加上自己对于“忠诚度”的理解和看法,并且让面试人员看到自己是一个对公司和工作很有感情的人。`},{id:`q1_23`,chapterId:1,section:`说明正直的全真题`,text:`假如你发现你的直接上司有着违反公司规章制度的行为,你会怎么做?`,answer:`首先我会与直接上司进行沟通,用比较婉转的方式向他提出我对他的这些行为的困惑,确定此事属实,而非误会。如果确实有此事,我会明确向他指出他的行为是有违于公司的规章制度的,并且给予自己的建议。如果上司仍然不以为然的话,我会进一步跟更高层领导进行沟通。`,comment:`求职者在回答这个问题时,既要表现出自己对直接上司的尊重,要婉转地向上司提出自己的困惑,以免产生不必要的误会,也要体现出自己公私分明,为了企业的整体利益着想。`},{id:`q1_24`,chapterId:1,section:`说明正直的全真题`,text:`那你不担心上司会因为此事而对你产生看法吗?`,answer:`我认为这是一个员工的诚信问题,作为一名员工,我会坚持企业的利益和规章制度,对于任何人和任何事,我都会公私分明,看事作出判断,而不是看人作出判断,否则就会违背我的职业道德。`,comment:`该求职者在回答这个问题时,表明了自己会看事行事,而非看人做事,给面试人员留下了正直、忠诚、拥有职业道德和能够维护企业利益的好印象。`},{id:`q1_25`,chapterId:1,section:`说明正直的全真题`,text:`你介意把你的隐私告诉我们吗?`,answer:`那要看是哪方面的隐私了,如果真的是很个人的私事,那我只能对大家说抱歉了。`,comment:`有些求职者为了讨好面试人员,回答说愿意。那只能适得其反,因为面试人员是很赞赏那些坚持自己的求职者的。面试人员会认为,那些有尊严、有个性的员工在工作上同样也能不受诱惑,坚持原则,以公司利益为主。而那些轻易就愿意“出卖”自己隐私的员工,面对诱惑或压力时,同样也能出卖公司和集体的利益。`},{id:`q1_26`,chapterId:1,section:`说明正直的全真题`,text:`你认为自己在学校属于好学生吗?`,answer:`我认为是不是一个好学生的标准是多元化的,不能单以学习成绩而论, 更重要的是人际关系和办事能力。我的学习成绩还可以，在其他方面我的表现也很突出，我曾参加过几个社团的活动，也曾参加过一些夏令营，这些都锻炼了我的团队合作精神和组织能力。`,comment:`面试人员提出这个问题其实是想考察求职者的诚实度,有些求职者为了让自己表现得尽善尽美,会十分肯定地强调自己是个好学生,首先,学习成绩的好坏面试人员是可以调查得到的;其次,求职者面对这个问题时应该表明一个态度,那就是是否是好学生绝对不是单单以学习成绩而论的。`},{id:`q2_example_1`,chapterId:2,section:`关于推理能力的全真题`,text:`5个海盗抢到了100颗价值不菲的宝石,每一颗宝石大小价值都一样。他们决定这么分: (1) 先抽签拿号 $(1,2,3,4,5)$ 。 (2)先由1号提出分配方案,接着大家进行表决,如果超过半数的人同意的话,大家执行他的方案,反之,他就被扔进大海里。 (3) 如果 1 号被扔进了大海, 就由 2 号提出分配方案, 同样, 如果剩下的 4 个人当中有超过一半的人表决同意时, 大家才能执行他的方案, 否则也被扔进大海。 (4) 以此类推, 直到找到最终的解决方案。 条件： 每个海盗都很聪明,都能权衡自己的利益,判断自己的得失,最终作出选择。 问题： 第一个海盗会提出怎样的方案使得自己的收益最大化？`,answer:`1号将提出(97,0,1,2,0)或(97,0,1,0,2)的方案。 大家可以采取从后向前推理的方法,如果前3位强盗都被扔进了大海,只剩下4号和5号的时候，5号肯定是反对4号的方案，然后独吞全部宝石。所以，4号只有支持3号才能保命。3号很清楚这一点，所以就会提(100,0,0)的分配方案，而4号即便一分不得也是会同意这个方案的，以免过后被5号扔进大海。但是，2号也能洞悉3号的心理，就会提出(98,0,1,1)的方案，因为他知道如果4号和5号不同意他的方案的话，就只能同意3号的方案，相对于3号的方案里自己一无所得，至少在2号的方案里，能分别得到1颗宝石，所以4号、5号都会通过2号的方案的，此时，即便3号再反对也是枉然。同样，1号也能洞悉2号的心思，因此他就会提出(97,0,1,2,0)或(97,0,1,0,2)的方案，他会给3号和4号（或5号）一颗宝石，而对于3号和4号（或5号）来说，此方案比2号的方案更有利于自己，因此他们都会投1号的票，此时，即便2号和4号（或5号）反对也是枉然，因此，包括上1号自己的赞同票，1号的方案始终是以3:2的比例通过。`,comment:``},{id:`q2_2`,chapterId:2,section:`关于推理能力的全真题`,text:`通过以上几行的数字找到规律,得出最后一行的数字。 1 1 1 2 1 1 2 1 1 1 1 1 2 2 1`,answer:`最后一行的数字是 312211。`,comment:``},{id:`q2_3`,chapterId:2,section:`关于推理能力的全真题`,text:`有一位老钟表匠,有一天为一座教堂装一口大钟。由于他年老眼花,一不小心就把长短针给装颠倒了,误把长针当做短针,把短针当做长针,短针行走的速度反而是长针的12倍。老钟表匠装配的时间是上午6点,他把短针指在“6”上,长针指在“12”上。老钟表匠装好就回家去了。人们看这钟一会儿7点,过了不一会儿就8点了,有点很奇怪,就去找老钟表匠。等老钟表匠过来时,恰好是下午的7点多钟,他掏出怀表来一看,教堂的时间是正 确的,他怀疑是人们有意捉弄他,一生气就回去了。但是教堂的钟还是8点、9点地跑,人们又去找钟表匠。老钟表匠第二天早晨8点多赶来教堂,拿怀表来一对,发现教堂大钟的时间仍然是对的。请问,老钟表匠第一次对表的时候是7点几分?第二次对表又是8点几分?`,answer:`分别是 7 点过 5 又 5/11 分、8 点过 10 又 10/11 分。`,comment:``},{id:`q2_4`,chapterId:2,section:`关于推理能力的全真题`,text:`23枚硬币放在桌上,10枚正面朝上,10枚反面朝上。假如蒙住你的眼睛,也不允许你用手摸硬币的正反面,请问,你如何把这些硬币分成两堆,每堆正面朝上的硬币枚数相同?`,answer:`先将硬币分为 10 枚一堆和 13 枚一堆, 然后翻转 10 枚硬币的那堆, 两堆硬币正面朝上的个数就相等了。`,comment:``},{id:`q2_5`,chapterId:2,section:`关于推理能力的全真题`,text:`抽屉里有16张扑克牌,分别是红桃A、Q、4;黑桃J、8、4、2、7、3;草花K、Q、5、4、6;方块A、5。A先生、B先生、C先生对此也知情。现在,约翰教授从这16张牌中挑出一张牌来,将这张牌的点数告诉B先生,花色告诉C先生。接着A先生就听到了约翰教授和B先生及C先生的一场对话,对话如下: B 先生: 我不知道这张牌。 C 先生:我知道你不知道这张牌。 B 先生:那现在我知道这张牌了。 C 先生:那我也知道了。 听完以上的对话，A先生想了一想，也正确地判断出了这张牌。 请问:这张牌是什么牌?`,answer:`从 B 先生的第一句话中可以排除掉黑桃 J、8、2、7、3，草花 K、6，因为这种点数只出现一次。从 C 先生的第一句话中就可以知道 B 所知道的花色中所有的点数都出现过两次或两次以上才能肯定 B 不知道是那一张牌。这样我们可以看出只有红桃和方块存在这种现象，所以必然是这两种花色之一。从 B 先生肯定自己知道是什么牌，可以知道这个点数在红桃和方块里肯定是唯一性的，所以可以排除红桃 A 和方块 A，还剩下红桃 Q、红桃 4 和方块 5 不能肯定了。但是 C 先生知道花色，所以从第四句话可以肯定就是方块 5 了，因为如果是红桃中的其中一个的话，C 先生是不能判断他知道的。`,comment:``},{id:`q2_6`,chapterId:2,section:`关于推理能力的全真题`,text:`新年到了, 老师为8个小朋友准备了32件礼物。小莲得到了4件礼物, 琳琳得到了3件礼物, 佳佳得到了2件礼物, 兰兰得到了1件礼物。明明得到的礼物是他妹妹的4倍, 小英得到的礼物是他妹妹的3倍, 小宇得到的礼物是他妹妹的2倍, 飞飞得到的礼物和他妹妹的一样多。请问: 小莲、琳琳、佳佳和兰兰分别是谁的妹妹?`,answer:`小莲是小宇的妹妹, 琳琳是飞飞的妹妹, 佳佳是明明的妹妹, 兰兰是小英的妹妹。 我们按照题意所述的倍数关系可通过下表说明： 由题意可知, 小莲、琳琳、佳佳和兰兰得到的礼物共是 10 件, 所以明明、小英、小宇和飞飞得到的礼物共有 22 件。 从上表中我们可以看出,充当哥哥的这4个人所得礼物的总和为22件的情况有多种,但符合题意(即4个数字不在同一横行和纵列上)的只有一种情况。 所以,小莲是小宇的妹妹,琳琳是飞飞的妹妹,佳佳是明明的妹妹,兰兰是小英的妹妹。`,comment:``},{id:`q2_7`,chapterId:2,section:`关于推理能力的全真题`,text:`一对小精灵姐妹住在森林里,姐姐会在上午说真话,到了下午就说假话,妹妹却恰好相反,上午说的是假话,下午说的是真话。 有一天一个猎人在森林里迷路了，遇到姐妹俩。 猎人就问：“你们中间谁是姐姐？” 高个子的回答：“是我。” 矮个子的也回答：“是我。” 猎人又问：“现在是什么时间了？” 高个子的回答：“现在是上午。” 矮个子的回答：“现在是下午。” 请你通过以上的对话,推理这时候的时间是上午还是下午,以及到底哪位是姐姐?`,answer:`可以推出时间为上午，高个子的是姐姐，矮个子的是妹妹。 推理:由于姐妹俩说话真假完全相反,并且每人在同一时间只能说性质一样的话(即不存在同一时间真话和假话共存的情况)。因此,我们可以使用假设的方法得出结论。 如果高个子是姐姐,那么姐姐说的就是真话,现在的时间是上午,而妹妹此时完全在说假话。此种情况正好符合题意。 如果高个子是妹妹,那么妹妹就在说假话,此时的时间应为上午,但妹妹接着又说“现在是上午”,这就说了真话,与已知条件相互矛盾,故排除此种情况。`,comment:``},{id:`q2_8`,chapterId:2,section:`关于推理能力的全真题`,text:`有一个岔路口分别通向诚实国和说谎国,在诚实国里人们永远说实话,在说谎国里人们说的永远是谎话。有一天,路上来了两个人,其中一个来自诚实国,另外一个来自说谎国。现在你要去说谎国,但不知道应该走哪条路,需要跟这两个问路。请问应该怎么问?`,answer:`哪一条路是不到你们国家的？`,comment:``},{id:`q2_9`,chapterId:2,section:`关于推理能力的全真题`,text:`小明、冬冬、小勇、小鹏、小三、小宇、飞飞、小帅 8 个人一起参加 800 米赛跑, 比赛结果如下: (1) 冬冬、小勇、小鹏 3 人中冬冬跑得最快, 小鹏跑得最慢, 但不是第八名; (2) 小宇的名次为小明、小勇名次的平均数，且小明比小勇的名次高； (3) 小宇比小三高 4 个名次； (4)飞飞跑了第四。 请根据以上的结果,排出他们的具体名次。`,answer:`我们先列一下图表： 由第二个条件我们可知,小宇可能的名次是二、三、四,又根据第四个条件,飞飞跑第四名,则小宇可能是第二名或第三名。假如小宇为第二名,则小明为第一名,小勇为第三名,这显然与第一个条件不符,因此,小宇为第三名。又根据第三个条件,可得出小三是第七名。小宇为第三名,则小明、小勇可能为第一、第五名或第二、第四名,显然后者与第四个条件不符。所以,小明为第一名,小勇为第五名。 因此,可得出下表: 根据第一个条件“冬冬、小勇、小鹏3人中冬冬最快，小鹏最慢”，可得： 冬冬跑了第二名，小鹏跑了第六名。 所以，剩下的小帅跑了第八名。`,comment:``},{id:`q2_10`,chapterId:2,section:`关于推理能力的全真题`,text:`根据以下已知的条件, 推出到底是谁养鱼。 (1)有5栋5种不同颜色的房子； (2)每一栋房子的主人国籍都不同； (3) 这 5 个人每人只喝一种饮料, 只抽一种牌子的香烟, 只养一种宠物; (4) 没有人有相同的宠物, 抽相同牌子的香烟, 喝相同的饮料。 提示： (1)英国人住在红房子里； (2)瑞典人养了一条狗； (3)丹麦人喝茶； (4) 绿房子在白房子左边； (5) 绿房子主人喝咖啡； (6) 抽 PALL MALL 烟的人养了一只鸟； (7) 黄房子主人抽 DUNHILL 烟； (8)住在中间的那间房子的人喝牛奶； (9) 挪威人住第一间房子； (10)抽混合烟的人住在养猫人的旁边； (11)养马人住在抽DUNHILL烟的人旁边； (12) 抽 BLUE MASTER 烟的人喝啤酒； (13) 德国人抽 PRINCE 烟； (14) 挪威人住在蓝房子旁边； (15) 抽混合烟的人的邻居喝矿泉水。`,answer:`德国人养鱼。`,comment:``},{id:`q2_11`,chapterId:2,section:`关于推理能力的全真题`,text:`一位逻辑学家误入某个部落,被酋长囚于牢狱,酋长对逻辑学家说:“今天有两门,一为自由,一为死亡,你可任意开启一门。现从两个战士中选择一人负责解答你所提的任何一个问题(Y/N),其中一个天性诚实,另一个说谎成性,今后生死任你选择。”逻辑学家沉思片刻,即向一个战士发问,然后开门从容离去。逻辑学家是如何发问的呢?`,answer:`逻辑学家指着一扇门问：“另一个人会告诉我这是通向自由之门吗？”如果回答为否定，就是通往自由之门；如果回答为肯定，则是通往死亡之门。 $$ 1 1. 5 ^ {5} - 4 = 3 1 2 1 $$`,comment:``},{id:`q2_12`,chapterId:2,section:`关于推理能力的全真题`,text:`有5只猴子在海边发现了一堆桃子,决定第二天来平分。第二天清晨,最先来到的那只猴子把桃子分来分去,发现总是不能分得平均,因此他就朝海里扔了一个,剩下的桃子恰好可以分5份,它拿上自己的那一份就走了。第二、三、四、五只猴子也遇到同样的问题,它们也都采取了同样的方法,就是扔掉一个桃子后,剩下的恰好可以平分成5份。问这堆桃子至少有多少个?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_13`,chapterId:2,section:`关于推理能力的全真题`,text:`明明和飞飞都是王老师的学生, 王老师的生日是 M 月 N 日, 两人都知道王老师的生日是下列 10 组日期中的一组。王老师把 M 值告诉了明明, 把 N 值告诉了飞飞, 王老师问他们知道他的生日是哪一天吗? 3月4日 3月5日 3月8日 6月4日 6月7日 9月1日 9月5日 12月1日 12月2日 12月8日 明明说:如果我不知道的话,飞飞肯定也不知道。 飞飞说:本来我也不知道,但是现在我知道了。 明明说:哦,那我也知道了。 请根据以上对话推断出王老师的生日是哪一天。`,answer:`9月1日。`,comment:``},{id:`q2_14`,chapterId:2,section:`关于推理能力的全真题`,text:`屋里有 3 盏灯, 屋外有相应的 3 个开关, 一个开关仅控制一盏灯, 人在屋外看不到屋里。如何能只进屋一次, 就知道哪个开关控制哪盏灯呢?`,answer:`先打开一盏灯, 过一段时间后关掉, 再打开另一盏。进屋看一下, 关着且灯泡发热的就是打开后又关闭的那一盏。`,comment:``},{id:`q2_15`,chapterId:2,section:`关于推理能力的全真题`,text:`有2位盲人,他们都分别买了2双黑袜和2双白袜,这4双袜子的布质、大小都一样,而每双袜子都有一张商标纸连着。可是两位盲人一不小心就将4双袜子混在了一起。请问他们现在应该怎样才能取回黑袜和白袜各2双?`,answer:`每双袜子各拿一只, 因为有商标连着, 所以最后一定是黑白各两双。`,comment:``},{id:`q2_16`,chapterId:2,section:`关于推理能力的全真题`,text:`东东、小郑和晓峰 3 人,由于小飞被谋杀而受到传讯。犯罪现场的证据表明,可能有一名律师参与了对小飞的谋杀。这 3 人中肯定有一名是谋杀者,每一名可疑对象所做的 2 条供词分别是: 东东:(1)我不是律师,(2)我没有谋杀小飞; 小郑:(3)我是个律师,(4)但是我没有杀小飞; 晓峰:(5)我不是律师,(6)有一个律师杀了小飞。 警察最后发现:(1)上诉6条供词中只有2条是实话;(2)这3个可疑对象中只有一个不是律师。 请问是谁杀害了小飞？`,answer:`(4)与(6)是实话,是东东杀了小飞。`,comment:``},{id:`q2_17`,chapterId:2,section:`关于推理能力的全真题`,text:`有 5 顶帽子,其中 3 顶为红色,2 顶为蓝色,在黑暗中给甲、乙、丙 3 个人的头上戴上帽子,然后将他们带到明亮处,因此他们能看到对方戴的帽子的颜色,却不知道自己戴的帽子的颜色。他们的任务是根据推理猜出自己所戴的帽子的颜色(他们之间不能进行任何沟通或者暗示,也不能摘下帽子)。 3 个人互相看着思考了几分钟。 甲说：“我不知道我戴的帽子的颜色。” 乙也摇了摇头说：“我不知道我戴的帽子的颜色。” 丙说：“那么我知道我帽子的颜色了……” 请问丙戴着什么颜色的帽子？他是如何推理的？`,answer:`丙戴着红帽子。 假如乙和丙都戴着蓝帽子,则甲能马上推出自己戴着红帽子;而甲不知道自己帽子的颜色,所以乙和丙至少有一人带着红帽子。 根据甲的回答,如果丙戴着蓝帽子,那么乙就能推出自己戴着红帽子,然而乙不知道自己戴的帽子的颜色,因此,丙可以推出自己戴着红帽子。`,comment:``},{id:`q2_18`,chapterId:2,section:`关于推理能力的全真题`,text:`某咨询公司要招聘一名高级主管, 要求智商高、情商高、财商高, 有 A、B、C、D 4 人前来应聘, 这 4 个人中只有 1 个人同时具备上述的“三高”要求。此外, 这 4 个人中: (1) 只有 3 个人是高智商, 只有 2 个人是高情商, 只有 1 个人是高财商; (2) 每个人至少具备高智商、高情商、高财商中的一样； (3) A 和 B 的情商一样高； (4) B 和 C 的智商一样高； (5) C 和 D 中只有一个人的智商高。 请问:谁符合条件,能被聘用?`,answer:`从题中可知, B 和 C 智商一样高, 所以他俩一定是高智商, 否则 4 个人中不会有 3 个高智商的。由于 C 是高智商, 可知 D 不是高智商, 从而推出 A 也是高智商。 已知 A 和 B 的情商一样高, 假设都是高情商, 那么 C 和 D 是低情商, 因此也就不能具备高财商(因为只有一个人同时具备“三高”, 所以不同时具备高智商和高情商的人, 不可能具备高财商)。这样, D 就成为“三高”中的“一高”也不具备者, 与条件相矛盾。因此, A 和 B 一定是低情商, 同时具备“三高”的人是 C。`,comment:``},{id:`q2_19`,chapterId:2,section:`关于推理能力的全真题`,text:`一群朋友带着各自的女儿参加一个聚会。 (1)这几个朋友的名字分别叫做约翰、凯文、雷恩、马尔和尼克,他们的年龄各不相同,但都不小于50岁,不大于54岁; (2) 他们的女儿的名字分别是艾利森、伊夫、贝蒂、戴安娜和卡罗尔, 她们的年龄也各不相同, 但都在 $17 \\sim 21$ 岁之间; (3) 约翰 52 岁, 他的女儿不叫伊夫; (4)雷恩有一个21岁的女儿； (5)贝蒂比伊夫大3岁； (6)凯文53岁,戴安娜19岁; (7)伊夫18岁； (8)尼克有一个女儿叫卡罗尔； (9)艾利森20岁,她的父亲叫约翰; (10)凯文有一个19岁的女儿； (11)马尔比尼克大3岁。 请你根据以上信息填写下表： 父亲的名字 父亲的年龄 女儿的名字 女儿的年龄`,answer:`父女的年龄如下表所示。`,comment:``},{id:`q2_20`,chapterId:2,section:`关于推理能力的全真题`,text:`美国硬币中有 1 美分、5 美分、10 美分、25 美分、50 美分和 1 美元这几种面值。一家小店刚开始营业，店堂中只有 3 位男顾客和 1 位女店主。当 3 位男士同时起来要求付账的时候，出现了以下情况： (1) 这 4 个人中每人都至少有 1 枚硬币, 但都不是面值为 1 美元或 1 美分的硬币; (2) 这 4 个人中没有 1 个人能够兑开任何 1 枚硬币； (3)一个叫卢的男士要付的账单款额最大,一位叫莫的男士要付的账单款额次之,一个叫内德的男士要付的账单款额最小; (4) 每个男士无论怎样用手中所持的硬币付账, 女店主都无法找清零钱; (5) 如果这 3 位男士相互之间等值掉换一下手中的硬币, 则每个人都可以付清自己的账单而无须找零; (6) 当这 3 位男士进行了 2 次等值掉换以后, 他们发现手中的硬币与各人自己原先所持的硬币没有一枚面值相同。 随着事情的进一步发展,又出现了如下的情况: 在付清了账单而且有2位男士离开以后，留下的男士又买了一些糖果。这位男士本来可以用他手中剩下的硬币付款，可是女店主却无法用她现在所持的硬币找清零钱。于是，这位男士用1美元的纸币付了糖果钱，但是现在女店主不得不把她的全部硬币都找给了他。 现在,请你不要管那天女店主怎么会在找零上屡屡遇到麻烦,只需回答这3位男士中谁用1美元的纸币付了糖果钱?`,answer:`我们可以通过题意得出以下的理解： (2) 中不能换开任何一枚硬币, 指的是如果任何一个人不能有 2 枚 5 分硬币, 否则他就能换 1 枚 10 分硬币。 (6)中指如果 A 和 B 换过,并且 A 和 C 换过,这就是 2 次交换。那么,至少有一组解:是内德用纸币。 卢开始有 $10 \\times 3 + 25$ ，账单为 50。 莫开始有 50, 账单为 25。内德开始有 $5 + 25$ , 账单为 10。 店主开始有10。 此时满足(1)(2)(3)(4)情况。 第一次掉换: 卢拿 $10 \\times 3$ 美分换内德的 $5 + 25$ 美分, 结果卢有 $5 + 25 \\times 2$ 美分, 内德有 $10 \\times 3$ 美分。 第二次掉换:卢拿 $25 \\times 2$ 美分换莫的 50 美分, 此时： 卢有 50 + 5 美分, 账单为 50 美分, 付完走人。 莫有 $25 \\times 2$ 美分, 账单为 25 美分, 付完走人。账单为 10 美分, 付完剩 20 美分, 要买 5 美分的糖。 内德有 $10 \\times 3$ 美分付账后，店主有 $50 + 25 + 10 \\times 2$ 美分，无法找开10美分，但硬币和为95美分，所以能找开纸币1美元。`,comment:``},{id:`q2_21`,chapterId:2,section:`关于反应能力的全真题`,text:`有三筐水果,第一筐装的全是苹果,第二筐装的全是橘子,第三筐是橘子和苹果混在一起。你是看不到里面的,而且筐上的标签都是骗人的。(比如,如果标签写的是橘子,那么可以肯定筐里不会只有橘子,可能还有苹果)你的任务是拿出其中一筐,从里面只拿一个水果,然后正确写出三筐水果的标签。`,answer:`首先可以选择从标有混合水果标签的筐里拿出一个水果。如果拿出的是橘子，则标有橘子的筐里装的一定是苹果，而另一个筐一定是混合水果；同理，如果拿出的是苹果，则标有苹果的筐里一定是橘子，而另一个筐里一定是混合水果。`,comment:``},{id:`q2_22`,chapterId:2,section:`关于反应能力的全真题`,text:`新德里郊区有个庄园主, 雇了两个小工为他种小麦。其中 A 是一个耕地能手, 但不擅长播种; 而 B 耕地很不熟练, 却是播种的能手。庄园主决定种 10 公亩地的小麦, 让他俩各包一半, 于是 A 从东头开始耕地, B 从西头开始耕。A 耕地一亩用 20 分钟, B 却用 40 分钟, 可是 B 播种的速度比 A 快 3 倍。耕播结束后, 庄园主根据他们的工作量给了他俩 100 卢比工钱。 他俩怎样分才合理呢？`,answer:`每人一半,各拿50卢比。因为不论每个人干活速度如何,庄园主早就决定他们两人“各包一半”。因此,他们二人的耕地、播种面积都是一样的,工钱当然也应各拿一半。`,comment:``},{id:`q2_23`,chapterId:2,section:`关于反应能力的全真题`,text:`有一个人在沙漠中, 头朝下死了, 身边散落着几个行李箱子, 而这个人手里紧紧地抓着半根火柴, 请推理这个人是怎么死的。`,answer:`几个人乘热气球旅游。到了沙漠上空，热气球突然漏气，情况十分危机。为了减轻重量，防止热气球坠毁，大家把行李全都扔下去了，但是气球仍在下坠，于是只要扔一个人下去。他们用抽签来决定：把半根火柴混在一把火柴里，谁抽到这半根火柴，就把谁丢下去。这个可怜的家伙抽到了那半根火柴，事情就是这样。`,comment:``},{id:`q2_24`,chapterId:2,section:`关于反应能力的全真题`,text:`六位朋友猜谜语, 看你能猜出多少个? (1) 红衣男士先问: 上周我关了卧房的灯, 可是我能在卧房黑暗之前就躺到床上。如果床离点灯的开关有 10 尺远, 那么我是怎么办到的? (2)蓝衣男士说:每次我阿姨来我的公寓看我时,她总是提早一层下电梯,然后一路走上来,你能告诉我为什么吗? (3) 绿衣男士说: 有什么字以“IS”起头, “ND”结尾, 有“LA”在中间? (4) 红衣女士说: 有天晚上我叔叔正在读一本有趣的书, 突然他太太把灯关掉了。虽然房间全黑了, 他还是继续读书。他是如何做到的? (5)绿衣女士说:今天早上我的一只耳环掉到了我的咖啡杯里头,虽然 杯子里装满了咖啡,但是耳环却没有湿,为什么? (6)蓝衣女士问了最后一个问题:昨天,我父亲赶上下雨,他没带伞也没带帽子,他的头上没有用任何东西遮雨,他的衣服全湿了,但是他头上没有一根头发是湿的,为什么?`,answer:`(1)因为是白天;(2)因为阿姨是侏儒症患者,够不到电梯上我那层楼的按钮;(3)这个字就是“ISLAND”;(4)因为叔叔是盲人;(5)这个杯子是装干咖啡的,不会弄湿耳环;(6)父亲是光头。`,comment:``},{id:`q2_25`,chapterId:2,section:`关于反应能力的全真题`,text:`一个聋哑人想买牙刷,他模仿刷牙的动作,成功地向店主表达,也完成了购买。现在如果一个盲人想买一副太阳眼镜,他要如何表达?`,answer:`只要开口说话就可以了, 因为盲人不是聋哑人。`,comment:``},{id:`q2_26`,chapterId:2,section:`关于反应能力的全真题`,text:`太阳总是从东边升起吗?`,answer:`不是,在极点就没有东方这个概念。`,comment:``},{id:`q2_27`,chapterId:2,section:`关于反应能力的全真题`,text:`一对企鹅夫妇带着 10 只小企鹅从水中的一块冰上经过,上岸之后这对企鹅夫妇一数,发现只剩 9 只小企鹅了,且并没有小企鹅掉入水中。这是怎么回事?`,answer:`因为企鹅夫妇不识数。`,comment:``},{id:`q2_28`,chapterId:2,section:`关于反应能力的全真题`,text:`为什么人民币只有1元、2元、5元、10元,而没有3元、4元、6元、7元、8元、9元?`,answer:`在 $1 \\sim 10$ 这 10 个自然数里, 有“重要数”和“非重要数”两种, 1、2、5、10 就是重要数。用这几个数就能以最少的加减组成另一些数。如 $1 + 2 = 3, 2 + 2 = 4, 1 + 5 = 6, 2 + 5 = 7, 10 - 1 = 9, 10 - 2 = 8$ 。如将 4 个“重要数”中任何一个数用“非重要数”代替, 那将出现有的数要经 2 次以上的加 减才能组成的烦琐现象。`,comment:``},{id:`q2_29`,chapterId:2,section:`关于反应能力的全真题`,text:`有两个盒子,每个盒子各有若干枚1元硬币和1角硬币,两个盒子共有50枚1元硬币、50枚1角硬币。 现在随机选出一个盒子,随机从中选取出一枚硬币,要使取出的是1元硬币的概率最大,一开始两个盒子应放多少枚1元硬币、多少枚1角硬币?得到1元硬币的准确率是多少?`,answer:`一个盒子放1枚1元硬币,一个盒子放49枚1元硬币和50枚1角硬币,这样得到1元硬币的概率最大,接近75%。`,comment:``},{id:`q2_30`,chapterId:2,section:`关于反应能力的全真题`,text:`20 秒答题： (1)一个人在什么情况下,才处于真正的任人宰割的地步? (2)什么东西越生气,它便越大? (3)什么东西愈是打破了,愈受人欢迎? (4)你正在参加赛跑,几经辛苦,终于超过第二位的健儿,你现在是第几位? (5) 在一次赛跑比赛中, 你超过了最后一名, 你现在是第几名?`,answer:`(1)手术台上;(2)脾气;(3)体育纪录;(4)第二名;(5)不确定,因为那个选手本来就是倒数第一,我一直在他前面。`,comment:``},{id:`q2_31`,chapterId:2,section:`关于反应能力的全真题`,text:`想象你在镜子前,请问,为什么镜子中的影像可以颠倒左右,却不能颠倒上下?`,answer:`因为人的影像与人是关于镜子对称的,而镜子是立着放的,所以镜子中的人就是颠倒左右,而颠倒上下只要将镜子横着放,人站在镜子上就是上下颠倒了。`,comment:``},{id:`q2_32`,chapterId:2,section:`关于反应能力的全真题`,text:`沙漠中的骆驼商队, 通常把体弱的骆驼夹在中间, 强壮的骆驼走在两头, 驼队排成一行按顺序前进。商人为了区别它们, 就在每一头骆驼身上盖上火印, 在给骆驼打火印时, 它们都要痛得叫喊 5 分钟。 问:若某个商队共有10头骆驼,盖火印时的叫喊声最少要听几分钟,假如叫声是不重叠在一起的。`,answer:`45 分钟。开始你也许会想到是 $5 \\times 10 = 50$ 。可是因为火印盖到第九头骆驼，剩下的一头，他们就不用盖了，因为不盖也能与其他的骆驼区分开来。`,comment:``},{id:`q2_33`,chapterId:2,section:`关于反应能力的全真题`,text:`请你把 9 匹马平均放到 10 个马圈里, 并让每个马圈里的马的数目都相同, 怎么分?`,answer:`把9匹马放在一个圈里,然后环绕着这个马圈再建9个马圈,这样每个马圈里都有9匹马。`,comment:``},{id:`q2_34`,chapterId:2,section:`关于分析能力的全真题`,text:`巧分飞机票 旅行社刚刚为三位旅客预定了飞机票。这三位旅客是荷兰人科尔、加拿大人伯托和英国人丹皮。他们三人一个去荷兰，一个去加拿大，一个去英国。据悉科尔不打算去荷兰，丹皮不打算去英国，伯托则既不去加拿大，也不去英国。 请问这三张飞机票分别应该是谁的？`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_35`,chapterId:2,section:`关于分析能力的全真题`,text:`白帽和黑帽 老师让6名学生围坐成一圈,另让1名学生坐在中央,并拿出7顶帽子,其中4顶白色、3顶黑色。然后蒙住7名学生的眼睛,并给坐在中央的学生戴1顶帽子,而只解开坐在圈上的6名学生的眼罩。这时,由于坐在中央的学生的阻挡,每个人只能看到5个人的帽子。老师说:“现在,你们7人猜一猜自己的头上戴的帽子的颜色。”大家静静地思索了好大一会儿。最后,坐在中央、被蒙住双眼的学生举手说:“我猜到了。” 请问中央的被蒙住双眼的学生戴的是什么颜色的帽子？他是怎样猜到的？`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_36`,chapterId:2,section:`关于分析能力的全真题`,text:`巧入房间 某地质勘探队有 12 名队员,他们同住在一栋楼的 12 个房间内。由于工作关系,资料不能集中,各人的房间内都有别人需要查对的资料。 这天,12位队员又要外出作业了。临行前,队长对大家说:“在外出作业期间,12个人一起回来是不可能的,如有队员回来查资料就困难了。现在咱们每个人都有打开自己门锁的两把钥匙,只准带走其中一把钥匙,余下的一把不准挂在门上,因为不安全,每个房间的门窗也必须关严,大家想一想,怎样才能使任何一个人回来都能打开12个房间呢?” 问:如果你是队员之一,你能想出办法来吗?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_37`,chapterId:2,section:`关于分析能力的全真题`,text:`巧接铁链 生产中需要一段铁链,库房中只有5截、每截只有3个铁环的铁链,这5截铁链连起来的长度正好是所需要的。 问:在只切断3个铁环的情况下,怎样将这5截3铁环连起来?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_38`,chapterId:2,section:`关于分析能力的全真题`,text:`找硬币 3个日本孩子翻衣兜,他们把兜里所有的钱都掏出来,看看一共有多少钱,结果一共有320日元。其中有2枚硬币是100日元的,2枚是50日元的,2枚是10日元的。每一个孩子所带的硬币中没有相同的。而且,没带100日元硬币的孩子也没带10日元的硬币,没带50日元硬币的孩子也没带100日元的硬币。你能弄清楚这3个日本孩子原来各自带了什么硬币吗?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_39`,chapterId:2,section:`关于分析能力的全真题`,text:`急中生智 有个农民挑了一对竹筐,赶集去买东西。当他来到一座独木桥上,对面来了个孩子,他想退回去让孩子先过桥,但是回身一看,后面也来了个孩子。正在进退两难之际,农民急中生智,想了个巧办法,使大家都顺利地通过了独木桥,而且三人之中谁也没有后退过一步。 请问农民是用的什么方法？`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_40`,chapterId:2,section:`关于分析能力的全真题`,text:`入睡与醒来 请问:从你生下来的那一刻起,你入睡和醒来的次数哪个多?多多少次?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_41`,chapterId:2,section:`关于分析能力的全真题`,text:`女儿的错 父亲打电话给女儿,要她替自己买一些生活用品,同时告诉她,钱放在书桌上的一个信封里。女儿找到信封,看见上面写着98,以为信封内有98元,就把钱拿出来,数也没数放进书包里。 在商店里,她买了90元的东西,付款时才发现,她不仅没有剩下8元,反而差了4元。 回到家里,她把这事告诉了父亲,怀疑父亲把钱点错了。父亲笑着说,他并没有数错,错在女儿身上。请问女儿在哪里出错了?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_42`,chapterId:2,section:`关于分析能力的全真题`,text:`戴维手里拿着火柴走到厨房, 这有一个煤气灶和一个酒精灯, 他如果想烧开水, 请问他应该先点燃什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_43`,chapterId:2,section:`关于分析能力的全真题`,text:`汽车在右转弯时, 哪只轮胎不转?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_44`,chapterId:2,section:`关于分析能力的全真题`,text:`什么书中毛病最多?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_45`,chapterId:2,section:`关于分析能力的全真题`,text:`托尼总是喜欢把家里的闹钟整坏, 妈妈为什么总是让不会修理钟表的爸爸代为修理?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_46`,chapterId:2,section:`关于分析能力的全真题`,text:`有对一模一样的双胞胎兄弟,哥哥的屁股有黑痣,而弟弟没有。但即使这对双胞胎穿着相同的服饰,仍然有人可立刻知道谁是哥哥,谁是弟 弟。究竟是为什么呢？`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_47`,chapterId:2,section:`关于分析能力的全真题`,text:`玛丽整天说个不停, 可有一个月她说得最少, 那是为什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_48`,chapterId:2,section:`关于分析能力的全真题`,text:`什么东西说“父亲”时不会相碰, 叫“爸爸”时却会碰到两次?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_49`,chapterId:2,section:`关于分析能力的全真题`,text:`制造日期与有效日期是同一天的产品是什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_50`,chapterId:2,section:`关于分析能力的全真题`,text:`时钟敲了 13 下, 请问现在该做什么呢?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_51`,chapterId:2,section:`关于分析能力的全真题`,text:`老师说蚯蚓切成两段仍能再生, 西恩照老师的话去做, 蚯蚓却死了, 为什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_52`,chapterId:2,section:`关于分析能力的全真题`,text:`为什么好马不吃回头草?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_53`,chapterId:2,section:`关于分析能力的全真题`,text:`生米不小心煮成熟饭时该怎么办?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_54`,chapterId:2,section:`关于分析能力的全真题`,text:`青春痘长在哪里,你比较不担心?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_55`,chapterId:2,section:`关于分析能力的全真题`,text:`农夫养 10 头牛, 只有 19 只角, 为什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_56`,chapterId:2,section:`关于分析能力的全真题`,text:`打什么东西既不花力气又舒服?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_57`,chapterId:2,section:`关于分析能力的全真题`,text:`戴夫走路从来脚不沾地, 这是为什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_58`,chapterId:2,section:`关于分析能力的全真题`,text:`在罗马数字中, 零该怎么写?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_59`,chapterId:2,section:`关于分析能力的全真题`,text:`家有家规, 国有国规, 那动物园里有啥规?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_60`,chapterId:2,section:`关于分析能力的全真题`,text:`先有男人, 还是先有女人?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_61`,chapterId:2,section:`关于分析能力的全真题`,text:`什么人每天靠运气赚钱?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_62`,chapterId:2,section:`关于数学能力的全真题`,text:`在一个平面上画 1999 条直线, 最多能将这一平面划分成多少个部分?`,answer:`首先明确,后来画的线和前面的线全部都相交,且交点不重复能使平面划分的部分最多! 第一条直线,平面分成2个部分;(多了2个部分) 第二条直线,平面分成4个部分;(产生1个交点,比以前多了2个部分) 第三条直线,平面分成7个部分;(产生2个交点,比以前多了3个部分) 第四条直线,平面分成11个部分;(产生3个交点,比以前多了4个部分) 第 N 条直线, 平面分成 $2 + (2 + 3 + 4 + 5 + 6 + 7 + \\cdots + N)$ 个部分。 (产生 N-1 个交点, 比以前多了 N 个部分) 当 N=1999 时, 平面分成 $2+(2+3+4+5+6+7\\cdots+1999)$ 个部分, (产生 1998 个交点, 比以前多了 1999 个部分) 由此可得: $2+(2+3+4+5+6+7+\\cdots+1999)=1+(1+2+3+4+5+6+7\\cdots+1999)=1+(1+1999)\\times1999/2=19999001$`,comment:``},{id:`q2_63`,chapterId:2,section:`关于数学能力的全真题`,text:`有 7 克、2 克砝码各 1 个, 天平 1 只, 如何只用这些物品 3 次将 140 克的盐分成 50 克、90 克各一份?`,answer:`第一步,天平一边放 $7 + 2 = 9$ 克砝码,另一边放 9 克盐。 第二步, 天平一边放 7 克砝码和刚才得到的 9 克盐, 另一边放 16 克盐。 第三步,天平一边放刚才得到的16克盐和此前得到的9克盐,另一边放25克盐。 这几次所得盐的总和是 $16 + 9 + 25 = 50$ 克，剩下的就是90克盐。`,comment:``},{id:`q2_64`,chapterId:2,section:`关于数学能力的全真题`,text:`有一家商店只有两个舀酒的勺子,分别能舀7两和11两酒。有一天,来了两个顾客,要求营业员卖给他2两酒,聪明的营业员毫不含糊,用这两个勺子在酒缸里舀酒,并倒来倒去,居然量出了2两酒。你知道这个营业员是如何做到的吗?`,answer:`第一步:连续用7两的勺子舀两次倒在11两的勺子里,在11两的勺子倒满时,7两勺子里剩3两。 第二步: 将 7 两勺子里的酒倒在 11 两的勺子里, 并再次舀满倒在 11 两的勺子里, 7 两勺子里剩 6 两。 第三步: 将 7 两勺子里的酒倒在 11 两的勺子里, 并再次舀满倒在 11 两的勺子里, 7 两勺子里剩 2 两。`,comment:``},{id:`q2_65`,chapterId:2,section:`关于数学能力的全真题`,text:`罗宾大学毕业后有A、B两家公司想聘请他去工作,除了下面两点不同之外,两家公司其余的条件完全一样,若以三年工作期的薪水高低来选 择,罗宾应选择哪家公司? A 公司: 年薪 100 万元, 每年加薪 20 万元。 B 公司: 半年薪 50 万元, 每半年加薪 5 万元。 A. 选择 A 公司 B. 选择 B 公司 C. 都一样`,answer:`B`,comment:``},{id:`q2_66`,chapterId:2,section:`关于数学能力的全真题`,text:`某城市发生了一起汽车撞人逃跑事件。 条件1:该城市只有两种颜色的车,蓝色车占15%,绿色车占85%。 条件 2:事发时有一个人在现场看见了,他指证是蓝车。 条件 3:但是根据专家的现场分析,当时那种条件能看清楚的可能性是 80%。 那么,肇事的车是蓝色车的概率到底是多少?`,answer:`肇事车是蓝车的概率为 12/29。 $15\\% \\times 80\\% \\div (85\\% \\times 20\\% + 15\\% \\times 80\\%)$`,comment:``},{id:`q2_67`,chapterId:2,section:`关于数学能力的全真题`,text:`每架飞机只有一个油箱,飞机之间可以相互加油(注意是相互,没有加油机),一箱油可供一架飞机绕地球飞半圈。问题:为使至少一架飞机绕地球一圈回到起飞时的飞机场,至少需要出动几架飞机?(所有飞机从同一机场起飞,而且必须安全返回机场,不允许中途降落,中间没有飞机场)`,answer:`3 架飞机同时从机场出发,飞行地球 1/8 周,各耗油 1/4。此时某架飞机给其余 2 架补满油,自己返回基地;另一架飞机和目标飞机相伴,飞至地球 1/4 周,给目标机加满油,自己返回。 目标飞机独自飞行地球半周，与从基地反向出发的一架飞机相遇，两架飞机将油平分，飞至最后1/8处，与从基地反向出发的另一架飞机相遇，各1/4的油，返回。`,comment:``},{id:`q2_68`,chapterId:2,section:`关于数学能力的全真题`,text:`在一个重男轻女的国家里, 每个家庭都想生男孩, 如果他们生的孩子是女孩, 就再生一个, 直到生下的是男孩为止。在这样的国家里, 男女比例会是多少?`,answer:`1:1 每个孩子出生的男女比例概率是 $50\\%$ ，所以每次出生的男女比例是相同的。`,comment:``},{id:`q2_69`,chapterId:2,section:`关于数学能力的全真题`,text:`有一个人有240公斤水,他想用马车运往干旱地区赚钱。他每次最多能携带60公斤水,并且每前进一公里马需要喝掉1公斤水(均匀耗水)。假设水的价格在出发地为0,以后的价格与运输路程成正比(即在10公里处为10元/公斤,在20公里处为20元/公斤……),又假设他必须安全返回,请问他最多可赚多少钱?`,answer:`当走到 15 公里处时, 客货的最大值为 450 元。 因此获利总和为 450 元 × 4 = 1800 元。`,comment:``},{id:`q2_70`,chapterId:2,section:`关于数学能力的全真题`,text:`有10罐药,其中有一罐已经变质……已知正常的药每粒为10g,变质的药每粒为9g,那么怎样才能只称一次就查出哪罐药变质了?`,answer:`第一个罐拿 1 个, 第二罐拿 2 个, 第三罐拿 3 个…第十罐拿 10 个, 称出来的重量, 比 55 小几, 就是第几罐变质了。`,comment:``},{id:`q2_71`,chapterId:2,section:`关于数学能力的全真题`,text:`一天, 有个年轻人来到汤姆的店里买了一双鞋, 这双鞋的成本是元,标价是21元。结果是这个年轻人掏出100元要买这双鞋,汤姆当时没有零钱,用那100元向街坊换了100元的零钱,找给年轻人79元。但是街坊后来发现那100元是假钞,汤姆无奈还了街坊100元。汤姆在这次交易中到底损失了多少钱?`,answer:`首先, 邻居一分钱都没损失; 其次, 年轻人白白得到了 79 元和一双价格为 21 元的鞋; 第三, 在这场交易中, 汤姆的损失就是年轻人的所得, 即汤姆损失了 $79 + 21 = 100$ 元。如果认成本计, 汤姆损失了 $79 + 18$ 元。`,comment:``},{id:`q2_72`,chapterId:2,section:`关于数学能力的全真题`,text:`一只蜗牛从井底爬向井口,每天白天蜗牛要睡觉,晚上才出来活动,一个晚上蜗牛可以向上爬3尺,但是白天睡觉的时候会往下滑2尺,井深10尺,问蜗牛几天可以爬出来?`,answer:`8天`,comment:``},{id:`q2_73`,chapterId:2,section:`关于数学能力的全真题`,text:`1 元钱一瓶汽水, 喝完后两个空瓶换一瓶汽水, 问: 你有 20 元钱, 最多可以喝到几瓶汽水?`,answer:`40 瓶。 $20 + 10 + 5 + 2 + 1 + 1 = 39$ ，这时还有一个空瓶子，先向店主借一个空瓶，换来一瓶汽水喝完后把空瓶还给店主。`,comment:``},{id:`q2_74`,chapterId:2,section:`关于数学能力的全真题`,text:`如果你看到钟的时间是 3:15, 那一刻时针和分针的夹角是多少?`,answer:`7.5度`,comment:``},{id:`q2_75`,chapterId:2,section:`关于数学能力的全真题`,text:`乔治比他弟弟重 120 磅,他俩的总体重为 140 磅。问:乔治的体重为多少磅?`,answer:`130磅`,comment:``},{id:`q2_76`,chapterId:2,section:`关于数学能力的全真题`,text:`兄弟三人分苹果, 每人所得的个数等于其三年前的年龄数, 而苹果共有 24 个。如果老三把所得的苹果半数平分给老大、老二, 然后老二把所得苹果的半数分给老大、老三, 最后老大把所得的苹果的半数平分给老二、老三, 则每人手里的苹果相等。请问: 兄弟三人年龄各是多少? A. 老大 12 岁, 老二 6 岁, 老三 3 岁 B. 老大 13 岁, 老二 7 岁, 老三 4 岁 C. 老大 16 岁, 老二 10 岁, 老三 7 岁 D. 老大 19 岁, 老二 13 岁, 老三 10 岁`,answer:`C`,comment:``},{id:`q2_77`,chapterId:2,section:`关于数学能力的全真题`,text:`经过训练的一只狗和一只猫进行跳跃比赛,要求它们各跳100尺后再返回到出发点。狗跳一次为3尺,猫跳一次只有2尺,但狗跳2次的时间,猫能跳3次。请问,在这次比赛中谁将获胜? A. 狗 B. 猫 C. 狗和猫并列冠军`,answer:`B 都跳到 $96(2 \\times 3 = 6$ 为100以内6的很大公倍数)米的时候，猫狗同时到达。接下来，猫跳3下，前面2下达到100米，第三跳，即往回跳。 在这 3 跳的时间中,狗跳 2 下,第一跳达到 99 米,第二跳超出 100 米达到 102 米,然后往回跳。`,comment:``},{id:`q2_78`,chapterId:2,section:`关于数学能力的全真题`,text:`每天中午从法国塞纳河河畔的勒阿佛有一艘轮船驶往美国纽约，在同一时刻纽约也有一艘轮船驶往勒阿佛。已知横渡一次的时间是 7 天 7 夜，轮船匀速航行，在同一航线，轮船近距离可见。 请问今天中午从勒阿佛开出的船会遇到几艘从纽约来的船？`,answer:`15 艘。`,comment:``},{id:`q2_79`,chapterId:2,section:`关于数学能力的全真题`,text:`烧一根不均匀的香需用一个小时, 如何用它来判断 15 分钟?`,answer:`第一根香从两端同时燃烧, 同时点燃第二根香的一端, 此时记为时间点 A, 当第一个根香烧完半个小时, 这时点燃第二根香的另一端, 此时记为时间点 B, 但第二根香烧完时, 此时记为时间点 C, 时间点 B 与时间点 C 之间为 15 分钟。`,comment:``},{id:`q2_80`,chapterId:2,section:`关于数学能力的全真题`,text:`算式 $2 + 7 - 2 + 7$ 全部为火柴根组成, 移动其中任何一根, 算式答案要求为 30。 (说明:因为书写问题作如下解释,2是由横折横三根火柴棍组成,7是由横折两根火柴棍组成。)`,answer:`将最后一个加号变成了“217”，将第一个加号变成“247”。`,comment:``},{id:`q2_81`,chapterId:2,section:`关于数学能力的全真题`,text:`怎样把 3、3、8、8 这四个数字用加、减、乘、除中任意的符号进行运算, 使最后结果等于 24。`,answer:`8 ÷ (3 - 8 ÷ 3) = 24`,comment:``},{id:`q2_82`,chapterId:2,section:`关于数学能力的全真题`,text:`有三个立方体无盖盒子,不计容器厚度,容积分别为 $1 \\times 1 \\times 1$ 、 $2 \\times 2 \\times 2$ 、 $3 \\times 3 \\times 3$ 。要求: 条件 1: 用此三个盒子装 13 的水; 条件 2: 每个杯子只能加水一次; 条件 3: 不能有水浪费掉。 请问有何方法？`,answer:`中盒与小盒并排在大盒中, 向中盒中注水, 漫出, 直至漫至大盒中水与小盒顶齐平。 中盒中水量: $2 \\times 2 \\times 2 = 8$ 小盒中水量: $1 \\times 1 \\times 1 = 1$ 大盒中水量: $3 \\times 3 \\times 1 - 2 \\times 2 \\times 1 - 1 \\times 1 \\times 1 \\times 1 = 4$ 共:8 + 1 + 4 = 13`,comment:``},{id:`q2_83`,chapterId:2,section:`关于数学能力的全真题`,text:`两个圆环, 半径分别是 1 和 2, 小圆在大圆内部绕大圆 1 周, 问小圆自身转了几周? 如果在大圆的外部, 小圆自身转了几周呢?`,answer:`小圆在内部是转了 1 周, 小圆在外部转了 3 周。`,comment:``},{id:`q2_84`,chapterId:2,section:`关于数学能力的全真题`,text:`4 个人晚上要穿过一座索桥回到他们的营地,可惜他们手上只有一把能再坚持 17 分钟的手电筒。通过索桥必须要拿着手电筒,而且索桥每次只能撑得起两个人的重量。这 4 个人过索桥的速度都不一样,第一个人走过索桥需要 1 分钟,第二个人需要 2 分钟,第三个人需要 5 分钟,最慢的那个人需要 10 分钟。他们怎样才能在 17 分钟内全部走过索桥?`,answer:`1 和 2 过桥, 2 回来, 5 和 10 过桥, 1 回来, 2 和 1 过桥。 $2 + 2 + 10 + 1 + 2 = 17$ 分钟`,comment:``},{id:`q2_85`,chapterId:2,section:`关于创造能力的全真题`,text:`5个1元硬币,大小相同,现在要求它们要两两接触,你会怎么摆?`,answer:`在一个平面上,先将1枚硬币放平,然后将另外2枚硬币平放在第一枚硬币的上面(这2枚硬币要相切),最好将剩下的2枚硬币分别竖放在第一枚硬币的上面,但是要将其嵌在中间的2枚硬币的切点两侧。`,comment:``},{id:`q2_86`,chapterId:2,section:`关于创造能力的全真题`,text:`你如何使得 4 棵树的任意 2 棵树之间的距离相等？ 答案解析 先建一个正四面体的小土山,然后在小土山的4个角上各种上一棵树。`,answer:`三个人轮流来分汤,但是分汤的那个人必须是最后一个来选汤的。`,comment:``},{id:`q2_87`,chapterId:2,section:`关于创造能力的全真题`,text:`有两个犯人关押在同一间囚房里,狱长每天都会给他们送去一罐汤,但是两个人面对着同一罐汤,总是经常发生争执,因为谁都认为自己喝少了,最后他们终于找到一个解决的方法,那就是先由一个人来分汤,然后让另外一个人来选汤,可是好景不长,囚房里又进来了一个犯人,现在三个人分一罐汤,你认为他们应该如何取得平衡呢?`,answer:`砖头可以用来盖房子、铺路、作为武器打人、砸东西、垫桌脚、铺路、画画、做雕刻的材料、投石问路、表演道具等。`,comment:``},{id:`q2_88`,chapterId:2,section:`关于创造能力的全真题`,text:`你认为一块砖头能有多少种的用处呢? (至少要说出 10 种)`,answer:`这道题没有固定的答案, 可以借鉴以下的几种答案: (1) 因为下水道本身就是圆的； (2) 因为圆形的盖不会掉下去, 如果是四方形的话, 就很容易掉下去。 (3) 因为圆形的盖可以滚动,便于搬运。`,comment:``},{id:`q2_89`,chapterId:2,section:`关于创造能力的全真题`,text:`为什么下水道的井盖是圆的?`,answer:`我每天晚上都可以看到地球的影子,那是我见过最大的影子。`,comment:``},{id:`q2_90`,chapterId:2,section:`关于创造能力的全真题`,text:`你见过谁的影子是最大的?`,answer:`这道题也没有固定的答案, 求职者大可大胆地发挥自己的想象力。可能大多数的人都会选择去有火星人居住的地方, 但是重要的是要回答出要去火星球干什么, 比如说去跟火星人探讨如何才能获得更强的创新能力, 这样就更能引起面试人员的注意了。`,comment:``},{id:`q2_91`,chapterId:2,section:`关于创造能力的全真题`,text:`如果让你离开地球一天,你会去哪里?为什么?`,answer:`将蛋糕切成六份, 其中一份留在蛋糕盒里, 然后将这六份蛋糕分别分给六个人, 其中留在蛋糕盒里的那份连盒一起分给对方。`,comment:``},{id:`q2_92`,chapterId:2,section:`关于创造能力的全真题`,text:`一盒蛋糕,切成六份,其中一份要留在蛋糕盒里,然后分给六个人,你会怎么分?`,answer:`这道题也没有固定的模式, 求职者大可自由地发挥自己的想象力, 比如可以说是水, 也可以说是煤, 或者说是太阳能等。`,comment:``},{id:`q2_93`,chapterId:2,section:`关于创造能力的全真题`,text:`你认为什么东西最有可能替代石油?`,answer:`把两个球从斜坡上滚下去, 滚得较慢的即是金球。`,comment:``},{id:`q2_94`,chapterId:2,section:`关于创造能力的全真题`,text:`有两个空心球,大小重量一样,并且两个球都涂了相同颜色的油漆,只是两个球当中有一个是金球,另外一个是铅球,请问,如何在不破坏油漆的情况之下辨别出这两个球?`,answer:`有两种情况可以让蚂蚁永远不相撞:一是蚂蚁之间一直顺时针朝着一个方向爬行;二是蚂蚁之间一直逆时针朝着同一个方向爬行。只要蚂蚁之间能保证互相朝着一个方向爬行的话,就不会相撞,但是如果蚂蚁的目标是随机的,当第一只蚂蚁开始爬行之后,第二只蚂蚁可以选择面向着第一只蚂蚁爬去,也可以选择背向着第一只蚂蚁爬去,因此第二只蚂蚁和第一只蚂蚁就有着1/2的概率相撞,同样,第三只的蚂蚁也有着1/2的概率和第一只蚂蚁相撞,因此,蚂蚁避免撞在一起的概率是1/4。`,comment:``},{id:`q2_95`,chapterId:2,section:`关于创造能力的全真题`,text:`在一个正三角形的地形中,正三角形的每个角上都停留着一只蚂蚁,现在蚂蚁要朝着另外一只蚂蚁直线走去,蚂蚁选择的目标是随机的,请问蚂蚁互不相撞的概率有多少?`,answer:`（以下为参考答案合集） 三个人轮流来分汤,但是分汤的那个人必须是最后一个来选汤的。 砖头可以用来盖房子、铺路、作为武器打人、砸东西、垫桌脚、铺路、画画、做雕刻的材料、投石问路、表演道具等。 这道题没有固定的答案, 可以借鉴以下的几种答案: (1) 因为下水道本身就是圆的； (2) 因为圆形的盖不会掉下去, 如果是四方形的话, 就很容易掉下去。 (3) 因为圆形的盖可以滚动,便于搬运。 我每天晚上都可以看到地球的影子,那是我见过最大的影子。 这道题也没有固定的答案, 求职者大可大胆地发挥自己的想象力。可能大多数的人都会选择去有火星人居住的地方, 但是重要的是要回答出要去火星球干什么, 比如说去跟火星人探讨如何才能获得更强的创新能力, 这样就更能引起面试人员的注意了。 将蛋糕切成六份, 其中一份留在蛋糕盒里, 然后将这六份蛋糕分别分给六个人, 其中留在蛋糕盒里的那份连盒一起分给对方。 这道题也没有固定的模式, 求职者大可自由地发挥自己的想象力, 比如可以说是水, 也可以说是煤, 或者说是太阳能等。 把两个球从斜坡上滚下去, 滚得较慢的即是金球。 有两种情况可以让蚂蚁永远不相撞:一是蚂蚁之间一直顺时针朝着一个方向爬行;二是蚂蚁之间一直逆时针朝着同一个方向爬行。只要蚂蚁之间能保证互相朝着一个方向爬行的话,就不会相撞,但是如果蚂蚁的目标是随机的,当第一只蚂蚁开始爬行之后,第二只蚂蚁可以选择面向着第一只蚂蚁爬去,也可以选择背向着第一只蚂蚁爬去,因此第二只蚂蚁和第一只蚂蚁就有着1/2的概率相撞,同样,第三只的蚂蚁也有着1/2的概率和第一只蚂蚁相撞,因此,蚂蚁避免撞在一起的概率是1/4。`,comment:``},{id:`q2_96`,chapterId:2,section:`关于思维能力的全真题`,text:`以下的四个图当中,其中有三个图是同一个箱子的不同面,请问哪张图是不属于同一个箱子的?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_97`,chapterId:2,section:`关于思维能力的全真题`,text:`请说出问号处的数字:11,21,33,45,55,?`,answer:`从前面的几个数字可以得知,它们是按照进制的顺序向前推移的,11的5进制是21,21的6进制是33,33的7进制是45……,以此类推,我们即可得出55的9进制是61。因此,正确答案为61。`,comment:``},{id:`q2_98`,chapterId:2,section:`关于思维能力的全真题`,text:`古筝、大鼓、小号、二胡、口琴、电子琴、腰鼓都有着什么共同特征？`,answer:`它们的共同特征就是它们都是乐器。`,comment:``},{id:`q2_99`,chapterId:2,section:`关于思维能力的全真题`,text:`请问,你认为第二组的图案当中哪个图案最适合放在第一组的空白处? ★★★★ ★★★◆ ★★◆◆★ ★◆◆◆ ★◆◆◆★★ ★★◆◆◆★ ★◆◆◆★★`,answer:`D`,comment:``},{id:`q2_100`,chapterId:2,section:`关于思维能力的全真题`,text:`请问哪个数字适合填入( )里? 9,1,4,3,40,( ) A.80 B.81 C.120 D.121`,answer:`D 2. C 3. D 4. 17, 28 5. 划掉“20”，以“54”代替之；划掉“27”，以“30”代替之 6. 翠绿 7. 狡猾 8. 无数 9. 60 10.`,comment:``},{id:`q2_101`,chapterId:2,section:`关于思维能力的全真题`,text:`请问哪个数字适合填入( )里? 1,2,36,( ) A. 108 B. 1296 C. 108 D. 648`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_102`,chapterId:2,section:`关于思维能力的全真题`,text:`请问哪个数字适合填入( )里? 431,325,( ),167,844,639 A. 123 B. 321 C. 642 D. 321`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_103`,chapterId:2,section:`关于思维能力的全真题`,text:`请问( )里适合填入什么数字? 第一组:29,25,21( ) 第二组:2,7,20( )`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_104`,chapterId:2,section:`关于思维能力的全真题`,text:`在( )外的五个数字当中,其中有一个数字影响了其他四个数字之间的规律,请将它找出来,并从( )里找出合适的数字来替代它。 第一组:42,20,18,48,24(54,45,10,21) 第二组:15,75,60,45,27(39,70,50,9)`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_105`,chapterId:2,section:`关于思维能力的全真题`,text:`在下面的词语里,哪个词语与其他的词语不属于同一类?银白、金黄、桃红、翠绿、瓦蓝`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_106`,chapterId:2,section:`关于思维能力的全真题`,text:`在下面的词语里,哪个词语与其他的词语不属于同一类?沉着、狡猾、聪明、勇敢、顽强`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_107`,chapterId:2,section:`关于思维能力的全真题`,text:`一个正方形,要分成形状和面积皆一致的四等份,一共有多少种`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_108`,chapterId:2,section:`关于思维能力的全真题`,text:`你能说出,在下图的立方体中的两条虚线之间的夹角是多少度吗?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_109`,chapterId:2,section:`关于思维能力的全真题`,text:`在下图中, 我们可以找出由四个黑三角连成的三条直线, 现在要求你移动两个黑三角, 使得在四个黑三角之间可以连成五条直线。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_110`,chapterId:2,section:`关于思维能力的全真题`,text:`请在以下 A、B、C、D 四个图当中,找出合适的一个图放在空白处。 A B C D`,answer:`B`,comment:``},{id:`q2_111`,chapterId:2,section:`关于思维能力的全真题`,text:`请在以下 A、B、C、D 四个图当中,找出合适的一个图放在空白处。 A B C D`,answer:`C`,comment:``},{id:`q2_112`,chapterId:2,section:`关于思维能力的全真题`,text:`请在以下 A、B、C、D 四个图当中,找出合适的一个图放在空白处。 A B C D`,answer:`D`,comment:``},{id:`q2_113`,chapterId:2,section:`关于思维能力的全真题`,text:`请在以下 A、B、C、D、E 五个图当中,找出两个合适的图放在空白处。 A B C D E`,answer:`D E`,comment:``},{id:`q2_114`,chapterId:2,section:`关于思维能力的全真题`,text:`你能看出在以下的图形中到底有多少个正方体吗? A. 56 个 B. 60 个 C. 58 个 D. 54 个 E. 55 个`,answer:`A`,comment:``},{id:`q2_115`,chapterId:2,section:`关于思维能力的全真题`,text:`在几个选项的图形中, 哪个图形不是由以下的图案折叠而成的? A B C D E`,answer:`B D`,comment:``},{id:`q2_116`,chapterId:2,section:`关于思维能力的全真题`,text:`请说出以下这个除法算式中各个符号所代表的数字。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_117`,chapterId:2,section:`关于思维能力的全真题`,text:`请说出以下这个图形中总共有多少个立方体。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_118`,chapterId:2,section:`关于思维能力的全真题`,text:`将一张正大方形的纸进行两边对折, 折成一个小正方形, 然后在这个小正方形上打三个孔 (如下图所示), 当小正方形铺展开来, 这张纸上面的孔会是怎样的? 请在 A、B、C、D 当中选出正确的答案。 A B C D`,answer:`（以下为参考答案合集） D 2. C 3. D 4. 17, 28 5. 划掉“20”，以“54”代替之；划掉“27”，以“30”代替之 6. 翠绿 7. 狡猾 8. 无数 9. 60 10. B C D D E A B D`,comment:``},{id:`q2_119`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`某个法官正在审一件盗窃案, 法官想, 一般讲真话的人都不会是小偷, 而真正的小偷因为做贼心虚, 肯定喜欢讲假话。因此, 法官认定了, 说假话的那个人肯定就是小偷。事实也证明, 法官的判断是正确的。 首先被审问的是一位外地人 A, 法官问他: “你为什么要偷东西? 从实招来!” 这位外地人叽里呱啦地说了一大堆, 由于他说的是方言, 法官一句都听不懂, 因此, 法官就问另外两位要被审问的人: “这个人在说什么?” B 回答道: “他说他不是小偷。” C 回答道: “他说东西就是他偷的!” 法官立马就断定了 C 就是真正的盗贼。 请问,法官是如何作出这样的判断的?另外,A到底是不是盗贼?`,answer:`首先,不管 A 是不是盗贼,依照法官的想法,A 的回答都是他不是盗贼,因为如果 A 不是盗贼的话,那么 A 必定会讲真话,即是说他不是盗贼;而如果 A 是盗贼的话,而喜欢讲假话的盗贼也必定会说他不是盗贼的。 正因为如此,所以可以断定出 B 讲的是真话,而 C 所讲的是假话,法官已断定 C 就是盗贼。 至于 A 是不是盗贼, 因为无论他是不是盗贼, 他都会说自己不是盗贼, 因而无法就此判断他到底是不是盗贼。`,comment:``},{id:`q2_120`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`警方正在审查一件珠宝盗窃案,警方已经查明盗贼就在 A、B、C、D 四个人当中。现在,他们的口供如下: A 说: 案发时间, 我正在乡下度假, 怎么可能是我! B 说: C 是真正的盗贼。 C 说: B 和我有着私仇, 所以诬蔑我! D 说: B 是真正的盗贼, 因为我看见过他转卖珠宝。 经调查,四个人当中只有一个人说的是实话,请问这个说实话的人是谁,并且请根据他们的供词而找出真正的盗贼。`,answer:`我们可以通过假设的方法得知 C 说的是实话，A 是真正的盗贼。`,comment:``},{id:`q2_121`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`甲说: “经常阅读会导致近视, 因为经常看近的东西, 看远的事物就会模糊。” 乙反驳道：“一般看远处的事物感到模糊的人才会选择看近处的事物，所以才会选择阅读。” 请问,乙是通过怎样的推理才反驳甲的? A: 甲的说法是自相矛盾的； B: 如果依照甲的说法进行推理下去将得到荒谬的结论； C: 甲的说法是模棱两可的； D:事物的形成原因其实就是事物的发展结果; E: 通过类比的方法,说明甲的说法是错误的。`,answer:`D`,comment:``},{id:`q2_122`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`甲说: “保护濒临灭绝的物种所付出的代价是很大的, 所以我建议在这些濒临灭绝的物种当中,我们应当优先考虑那些对人类最为有价值的物种。” 乙反驳道：“我不同意！一个物种的未来价值我们是无法预测的，况且目前还存在着许多表面看似对人类毫无价值，但实际上在间接中却对人类有着很大的价值的物种，而我们对这些物种的实际价值也是一无所知的。” 请问,乙是针对甲的哪个要点来进行回答的? A: 人类应该优先考虑那些对人类有着直接贡献的濒临灭绝的物种； B: 人类应当优先考虑保护那些人类可预测得到它们的价值的濒临灭绝的物种； C: 因为那些物种对于人类的价值是无可估算的, 所以无法从价值上对物种进行定义; D:由于经济能力有限,我们不可能保护所有的濒临灭绝的物种; E:即便人类知道了物种对于人类的价值,我们也不应当以此来判断哪些物种应当受到优先保护。`,answer:`C`,comment:``},{id:`q2_123`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`一名政治家发言道,大家都很同情那些无家可归者,希望政府能给予他们帮助,但是如果政府给这些无家可归者提供免费住房的话,就不得不提高税收。对此,政府提高税收是情有可原的。 请问,这个政治家的观点遵循了以下的哪个思维原则? A: 当某种措施能解决另外一个问题时,我们就应当采取此种措施; B: 只有当某种措施能解决一个问题时, 我们才能采取此种措施; C: 当解决一个问题需要采取某种措施时,我们就应当去采取这个措施; D: 当某种措施可以解决一个问题时, 此种措施的任何一个步骤我们都不应当遗漏; E: 当某种措施被要求用来解决一个问题时,我们就应当采取这个措施。`,answer:`A`,comment:``},{id:`q2_124`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`羌特勒是一种野生蘑菇, 它必须寄生在具有它所需的糖分的树木 (比如道格拉斯冷杉) 下面, 与此同时, 它不仅能分解这些糖分, 还可以为其树木提供水分和养分, 因此, 采掘此蘑菇, 会给其寄主带来一定的伤害。 请问,以下哪个论点给上面的结论提出了强有力的质疑? A: 许多野生蘑菇只能在原始森林里生存, 离开了那里的环境就无法 生存； B:越是采掘这些蘑菇,越是能促进它们以后的成长; C: 如果离开了这种蘑菇所提供的水分和养分, 那些寄主树木就会死掉; D: 最近几年, 采掘蘑菇的数量在与日俱增; E: 羌特勒蘑菇不仅能生长在道格拉斯冷杉下面, 同样, 也能生长在其他的树木下面。`,answer:`C`,comment:``},{id:`q2_125`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`一家飞机发动机制造商开发出了一种新的发动机,这种新的发动机所具备的安全性能是早期型号的发动机所缺乏的,而早期模型仍然在生产。在两种型号的发动机同时被销售的第一年,早期的型号的销量超过了新型号的销量;于是,该制造商认为安全性并非客户的首要考虑。 下面的哪个论点会最严重地削弱该制造商的结论？ A: 新型号的发动机可以适用于所有的旧型号发动机的飞机； B:新型发动机和旧型发动机之间的价格相差无几； C:无论是私人飞机主人还是商业航空公司都从此飞机发动机制造商那里购买发动机； D: 许多客户更认可旧型号的发动机, 因为他们更了解旧型号的发动机; E: 这个飞机发动机制造商的许多老客户也从别处购买发动机, 制造商在新型号发动机当中没有给以更多的安全性能。`,answer:`D`,comment:``},{id:`q2_126`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`环境科学家认为:在过去的10年中,虽然政府对保护湿地的投资增加了6倍,而同时需要这样保护的土地面积只增加了2倍(尽管这些区域在10年前已经很大了)。并且即便把通货膨胀考虑进去,今天的资金数额也至少是10年前的3倍。尽管如此,目前政府对保护湿地的投资仍然是不够的,政府应当进一步对湿地进行投资。 请问下面哪一项最有助于使环境科学家的结论与引用的证据相一致？ A:10年前,对保护湿地的投资几乎是不存在的; B: 经过 10 年的研究, 今天的科学已经有了在潮湿土地遭到严重破坏之前就把其列为需要保护对象的能力了; C:今天,无论是科学人员,还是非科学人员,都在为湿地的保护努力地工作着; D:10年间,那些保护湿地的科学家的薪水增长的速度比通货膨胀的速度还要快; E:负责保护和管理湿地的政府机构在过去的10年间,一直对湿地的保护管理不当,并且运行效率很低。`,answer:`A`,comment:``},{id:`q2_127`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`为了供独立顾问们进行安全检查,永久型赛马场的休闲用骑乘必须每年都要进行拆卸一次。因为流动型赛马场每个月迁移一次,所以可以在长达几年的时间里逃过安全检查网及独立检查,我们可以由此得出结论,在流动型赛马场骑马比在永久型赛马场骑马会更加危险。 请问,以下哪一项,最能削弱上面的论述? A: 对于流动型赛马场来说, 它们可用迁徙以寻找新的顾客, 建立安全方面的良好信誉对于他们而言不是特别重要; B: 流动型赛马场在每次迁移前, 管理员们都会为其拆卸骑乘, 检查并修复潜在的危险源, 如磨损的滚珠轴承; C: 流动型赛马场的经理们拥有的用于安全方面及维护骑乘的资金要少于永久型赛马场的经理们； D. 在流动型赛马场迁移时, 赛马场无法接收到来自它们的骑乘生产商的设备回收通知; E. 骑乘的管理员们经常忽视骑乘管理的操作指南。`,answer:`B`,comment:``},{id:`q2_128`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`欧洲的舞蹈批评家认为:由于有更多的欧洲人在美国教授芭蕾,所以美国的芭蕾水平才会提高得那么快。在美国的芭蕾教师中,在欧洲出生并接受训练的教师比例上升了,我知道这一点是因为在我去年去纽约时,我所遇见的欧洲来的芭蕾教师——在欧洲出生并接受训练——比从前要多。 下列哪一项指出了该舞蹈批评家在推理中所使用的一项有疑问的假设？ A:这位舞蹈批评家没有考虑到其他能使得美国的芭蕾水平提高的因素； B:该论述表明了一个问题,在欧洲出生并接受训练的芭蕾教师要比美国的芭蕾教师更具有天赋和才华; C:该论述忽视了一种可能,即美国的一些芭蕾教师也有可能出生在欧洲,但却是在美国接受的训练; D:该论述说明了,该批评家在其去年在纽约时遇见的教师群在这类教 师中具有典型代表性； E:该论述假设美国的芭蕾教学水平比欧洲的要高。`,answer:`D`,comment:``},{id:`q2_129`,chapterId:2,section:`关于逻辑分析能力的全真题`,text:`某人向裁缝厂经理提出了一项建议, 如果在机器上换上大号的缝纫线团, 就不用经常要停机来换线团了, 这样有利于减少劳动成本。 请问:这个建议预设了以下的哪一项? A: 工人在操作过程中是不得允许离开机器的； B: 说明了该工厂执行的是计时工资制度, 而不是计件工资制度; C: 说明了缝纫机是可以不用定期停机来进行维修和保养的； D: 说明了加快生产衣服的速度可以提高所生产的衣服的质量； E:说明了大号缝纫线团不如小号缝纫线团结实。`,answer:`B`,comment:``},{id:`q2_130`,chapterId:2,section:`关于记忆能力的全真题`,text:`下面有三行数字,每一行分别有12个数字,任选一行,在15秒钟内读完,然后把所记得的数字默写下来。 (1)27 45 67 42 39 85 53 62 79 32 74 93 (2)43 37 51 36 21 87 49 83 91 75 64 57 (3)63 79 25 54 32 89 40 38 47 91 59 81`,answer:`能准确无误地默写出12个数字,说明记忆力惊人,属于少数部分; 能够准确地写出8~9个数字,说明记忆力优秀; 能够准确地写出 4~7 个数字,说明记忆力一般; 仅能写出4个以下的数字,说明记忆力偏弱。`,comment:``},{id:`q2_131`,chapterId:2,section:`关于记忆能力的全真题`,text:`用 40 秒钟默读以下的数字, 然后按顺序把所有的数字默写出来。 1.28 2.37 3.81 4.69 5.43 6.52 7.41 8.39 9.67 10.26 11.77 12.58 13.47 14.59 15.33 16.46 17.32 18.89 19.95 20.82`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_132`,chapterId:2,section:`关于记忆能力的全真题`,text:`在下图中,每个数字都对应着一个符号,请在15秒钟内默读一遍,然后把数字所对应的符号记下来。 1 2 3 4 5 6 7 8 9 10 ○ ● △ ▲ ◎ ☆ ★ ◇ ▼ ■`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_133`,chapterId:2,section:`关于记忆能力的全真题`,text:`先用 1 分钟观看以下 8 个图。 1 2 3 4 5 6 7 8 请按以上的顺序把下列的图标出来。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q2_134`,chapterId:2,section:`关于记忆能力的全真题`,text:`请在 40 秒钟内默读以下的词语,然后按顺序把这些词语默写下来。 (1)英格兰人 (2)管理学 (3)米饭 (4)服装 (5)爱好 (6)血液 (7)爱情 (8)斧子 (9)面包 (10)豆油 (11)军人 (12)正直 (13)功夫 (14)灯泡 (15)土地 (16)出击 (17) 猫 (18) 历史 (19) 辞海 (20) 电脑`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_1`,chapterId:3,section:`考核领导能力的全真题`,text:`请说说你对管理的认识。`,answer:`我认为,合理的管理能提高工作效率,是员工做好工作最为重要的元素。作为一名经理,最主要的工作就是给员工提供一个积极愉快的工作环境,使员工能尽心尽力且心情愉悦地把工作做好。我也一直努力地做到这一点,我会公平地给员工分配工作,根据他们的工作表现来评价他们,不会戴着有色眼镜来看待他们,公平公正地对待他们,并且在最大的限度里给以他们自由,让他们发挥自己的创新能力和想象能力。我认为只有给以员工一定的自由空间,才能让他们尽情地发挥自己的才华,并且能心情愉悦地面对工作,也能尽心尽责地对待自己的工作。`,comment:`一般来说,面试人员需要的既不是固执专制的独裁者,也不是一个毫无原则的管理者。求职者应当抓住机会,表现出自己的管理能力,表现出自己能取得成功的能力。但是值得注意的是,不要表现得太急功近利,目的性过强。`},{id:`q3_2`,chapterId:3,section:`考核领导能力的全真题`,text:`假如让你担任一个团队的领导者, 你认为你最大的优势和劣势是什么?`,answer:`我最大的优势是稳重踏实,看问题全面周到,能把所有的问题都考虑到位,在分析问题的利弊得失之后,才作出最终的决定,而不是盲目地作决定,并且我认为我很具有实干精神和责任心,面对每一项任务我都会尽量地去把它做好。对于一些紧急的突发事件,我也能够沉稳冷静地面对和处理。 我的劣势是我不习惯于创新, 我不习惯创新并不等于我不会创新或不能创新, 我不习惯创新是说我更注重于实施性, 对于一些花里胡哨但是没有实际意义或是没有实行性的方案, 我都会一概否定掉。`,comment:`求职者要知道这个问题的前提是你是一位领导者,所以当你回答到自己的优势时,要把一个领导者所具备的特点说出来,而提及自己的劣势时,注意不要提及一些和领导素质相违背的缺点,最好能把自己的缺点换个角度来说明是优点。`},{id:`q3_3`,chapterId:3,section:`考核领导能力的全真题`,text:`如果你的一名下属违反了公司的行为规则, 并且涉及一些财务问题, 但是他个人和你的关系很要好, 并且平时工作表现也不错, 是你一直都很信任的一位员工。那么你会怎么处理?`,answer:`首先我会收集资料,进行调查,避免不必要的误会。事情经过核实之后,如果情况比较严重,触犯到了公司原则性的问题,我会依据公司的规定进行处理,甚至是开除他。但是如果情况不是很严重,或是其中出现特殊的情况,那么我会跟上级进行商讨,作出公正的决定。`,comment:`这道题是通过考察求职者对公司的诚信来判断其是否拥有着一个领导者的基本素质,面试人员肯定不希望招来的人员是一个习惯于公私不分的人,一般来说,公司总是希望员工能维护公司的原则,从公司的整体利益出发。`},{id:`q3_4`,chapterId:3,section:`考核领导能力的全真题`,text:`你的简历上写到, 你曾带领团队 200% 地完成了团队的销售指标, 请问你是怎么做到的?`,answer:`我认为这个成绩是属于大家的,是团队的成员们共同努力的结果。首先,我让团队成员知道必须完成原销售指标的200%,让员工们不会产生惰性,而是为了这个目标在努力奋斗着。 其次,我手把手地对员工进行指导,让大家感受到团队的温暖和团结的力量,让每个人都能付出百分百的努力,齐力努力着,达到最高的工作效果。 另外,我定期召开工作会议,让大家畅所欲言,分享自己的经验,成功者可以激励后来者,而失败者既能总结经验,也可以让大家避免重蹈覆辙。`,comment:`首先,求职者在回答这个问题时要思路清晰,不要给面试人员留下思维混乱的感觉;其次,求职者在回答这个问题时,最好强调这是团队合作的结果,不仅给面试人员留下谦虚的感觉,还让人感受到你的号召力和领导力。`},{id:`q3_5`,chapterId:3,section:`考核沟通能力的全真题`,text:`你是如何让别人接受你的观点或是看法的?`,answer:`很多时候, 很好的主意或是很伟大的观点, 却不大被别人认可。为什么呢? 其实表达观点的方式是很重要的, 如果你的表达方式很强硬, 就会容易引起别人的逆反心理, 或是你的表达很不清晰, 条理很不清楚, 让别人没能够完全地领会到你的意思。所以, 一般来说, 我在表达观点时, 都会事先从他人的角度来看待我的这个人观点, 弄清楚他们的顾虑和疑点, 这样就很容易找到说服他们的方法。`,comment:`求职者在面对这个问题时,应该清楚面试人员想知道的是你的说服力有多强,即便是面对不赞同你意见的人,你照样能说服他;另外,面试人员想知道你在说服别人时,是否能让人感觉到舒服,而不是采取了强硬的态度。`},{id:`q3_6`,chapterId:3,section:`考核沟通能力的全真题`,text:`当你被安排完成一项任务时, 主管和副主管的意见却发生了冲突, 你会听谁的?`,answer:`作为一名基层员工,我会服从上级的安排,并尽力做好。不管主管和副主管的意见多么向左,大家的出发点都是为了能把工作做好,而我本着对工作负责的态度,我会选择恰当的时间,分别在其中的一方传达出另外一方的看法,并且综合他们的意见,提出自己的看法和建议,让他们都能根据实际情况和对方的意见,更为全面周到地考虑问题,最终作出一致的判断和决定。`,comment:`求职者在回答这个问题时,切忌作出站在哪一方的判断,而是应该站在领导者的角度和本着对工作负责的态度来回答这个问题,这样才能给面试人员留下一个既有责任心、有头脑,又对工作负责、对上级服从的好印象。`},{id:`q3_7`,chapterId:3,section:`考核沟通能力的全真题`,text:`你是公司里的 HR,在一年前你招聘员工时,曾对他们承诺能在一年内给他们提供出国培训的机会,而一年过去了,你并没有实现自己的诺言,而这些同事也颇有微词,来到了你的办公室质问你。你会如何处理?`,answer:`首先,我会和颜悦色地请他们进来,给他们倒水,认真听完他们的话。接着,我会诚恳地承认我确实是作过这样的承诺,并且立即对培训的事情进行调查,看到底是哪个环节出现了问题,如果是培训人员出现了纰漏,我会跟他道歉,并且表示会立即向上级报告此事,尽快进行纠正处理。如果公司已取消了培训一事,我也会向同事表示道歉,为了没能及时把此事通知他们,并且把公司取消培训一事的理由详细解释给他们听,对他们进行安抚工作,希望他们能理解公司。`,comment:`求职者在回答这个问题时,切忌否定自己的承诺,也切忌对同事采取强硬的态度。`},{id:`q3_8`,chapterId:3,section:`考核沟通能力的全真题`,text:`如果上司每次都安排你做一些你不感兴趣的事情, 而对于你感兴趣的事情, 上司却不让你插手, 你会怎么办?`,answer:`如果上司经常安排我做一些我不感兴趣的事情,短期内我是能接受的,因为毕竟工作是第一位,不能凭自己的喜好来行事,并且即便是从事一些自己不感兴趣的事情,也能学习到一些知识和经验。但是如果长期如此,可能我就会综合进行思考,确定这份工作是不是符合自己,因为如果从事不适合自己的工作,是无法激发个人的激情和热忱,无法出色完成任务的,这不仅是对自己的不负责,也是对工作和对公司的不负责。`,comment:`求职者应当综合考虑诸多问题,既不要显得意气用事,也不要显得过于没有想法。`},{id:`q3_9`,chapterId:3,section:`考核学习能力的全真题`,text:`你对最近流行的事物知多少?`,answer:`我对电影、戏剧、音乐、消费、房产都挺感兴趣的，平常也经常浏览有关这方面的信息，不知道您想了解哪方面的流行事物？`,comment:`以上这位求职者在回答这个问题时,不仅暗示自己兴趣广泛,注意积累信息知识,还采取了主动出击的方法,是一个很不错的回答。`},{id:`q3_10`,chapterId:3,section:`考核学习能力的全真题`,text:`你平常喜欢读书吗？你都喜欢读哪些书？经济类的书读得多吗？你比较欣赏哪一类管理模式？`,answer:`我平常很喜欢读书,最喜欢读的就是经济类和管理类的书籍,有关经济类的书籍我接触得还是比较多的,我比较欣赏一些很有原则性但又不失人性化的管理模式。`,comment:`求职者面对这一连串的问题时,一定要按顺序来回答,但是并不一定每个问题都要回答,重要的是要通过这一连串的回答,凸显出自己的个性和优点。`},{id:`q3_11`,chapterId:3,section:`考核学习能力的全真题`,text:`为了这次面试,你都做了哪些准备?`,answer:`由于本人一直对贵公司都比较感兴趣,所以一直以来都还挺关注贵公司的发展动态的。为了这次的面试,我更是上网搜集了有关贵公司的许多背景资料,并且也总结了一些自己的看法(将自己的建议书呈上)。`,comment:`通过这个问题的回答,面试人员不仅能得知求职者对待此次面试的认真态度,还可从中了解到求职者是否是一个很喜欢学习、擅长准备资料的人。`},{id:`q3_12`,chapterId:3,section:`考核学习能力的全真题`,text:`怎样的事情或环境会导致你决定学习一些新的东西?`,answer:`首先,我本身就是一个很喜欢接触和吸收新鲜事物的人,所以很多时候,我都很乐意主动去学习一些新的东西。`,comment:`通过以上求职者的回答,面试人员可以看出此求职者是一个很积极主动去学习的人,而并非是一个非得要被环境所迫,才会无奈地去学习的人。`},{id:`q3_13`,chapterId:3,section:`考核计划能力的全真题`,text:`你通常是如何有效规划你的工作资源的? 回答案例 对于物质类的工作资源,我首先会了解它的数目和在不同的工作阶段的分配情况,对其使用情况作出明确的规划,最大限度地发挥资源的作用。同时,我会从成本角度出发,合理利用资源,杜绝资源和资金的浪费。 而对于时间、人员等资源,我会在最初就明确工作进度和计划,合理安排,严格按照计划来进行工作!杜绝因时间和人员配备上的问题而造成工作的延误。我认为只有有效地规划我的工作资源,才能使自己的工作更有条理,实现自我管理。`,answer:``,comment:`该求职者从合理规划工作资源入手,把工作资源分成了物质和时间、人员两部分,分别具体描述,使面试官相信该求职者是一名懂得规划自己工作和资源的员工。`},{id:`q3_14`,chapterId:3,section:`考核计划能力的全真题`,text:`假如现在给你 100 万, 你打算用来干什么?`,answer:`我想我会把它拿来投资,投资于各种项目,反正不会留在手里。`,comment:`这是一道考察求职者的计划能力的面试题,求职者切忌只把目光盯在眼前,只顾着花而不赚,比如说拿来旅游、买房、买车之类的。`},{id:`q3_15`,chapterId:3,section:`考核计划能力的全真题`,text:`请问在未来的一个月里,你会如何开展自己的工作?`,answer:`首先,我会跟同事进行沟通,了解一下工作内容等方面的信息,并就要解决的问题作一下记录,然后就此制订计划,并向领导汇报自己的想法和建议;在第二周里,我会开始着手于自己的工作,就该解决的问题按照计划进行,寻求解决方案,并制订下一步的工作计划;直至月底,我会就自己的工作作一个总结和探讨,并制订下一个月的工作计划。`,comment:`每一个人进入一个新的环境,都需要一个适应的过程。这道题就是考察求职者能否在短时间里适应新的工作,投入到工作角色当中。从该求职者的回答中,可看出其喜欢制订计划,能够有步骤地去解决工作当中所遇到的难题。`},{id:`q3_16`,chapterId:3,section:`考核计划能力的全真题`,text:`当你就一项工作执行了一段时间后, 明显感觉到无法按照计划完成, 你会怎么办?`,answer:`我认为出现这种情况可能是由三种原因引起的:一是计划制订得偏离实际情况;二是我们在执行的过程当中出现了问题;三是我们遇到了特殊情况或是遇到了不可抗力的障碍。我想我会具体分析到底是哪种原因造成了项目无法按计划完成,然后有针对性地进行补救。`,comment:`这道题主要是考察求职者在执行计划的过程当中遇到了障碍会如何处理,求职者切忌提出草率的更改计划的建议,而是应当根据具体情况进行分析解决。`},{id:`q3_17`,chapterId:3,section:`考核适应能力的全真题`,text:`你都参加过哪些竞争活动?`,answer:`我比较喜欢群体运动,我也一直都在参加着这些活动,比如打篮球、打排球等。`,comment:`这道题主要是考察求职者的竞争意识,通过求职者所经历过的竞争场景,可以看出求职者面对竞争的心态和对竞争环境的适应能力。`},{id:`q3_18`,chapterId:3,section:`考核适应能力的全真题`,text:`在你的工作经历当中, 你都遇到过哪些公司强加给你的改变, 而这些改变又是你不喜欢的?`,answer:`我是一个坚持今天的事情就要在今天完成,不能留到明天的人,平常并没有加班的习惯,但是随着经济的发展,竞争越来越激烈,公司的许多部门都开始加班,虽然一开始我并不是很能接受,但是我更明白,当公世界 500 强企业员工工作能力全真题 司需要大家付出更多的时候,我们应该无怨无悔地跟公司在一起共渡难关!`,comment:`这道题主要考察求职者在面对公司的变动时的反应能力和适应能力,求职者在回答问题时切忌说到自己采取的是一根筋、坚持到底、不为公司着想的态度。`},{id:`q3_19`,chapterId:3,section:`考核适应能力的全真题`,text:`请举出一个例子,说明你是如何面对变化的。`,answer:`我以前所从事的主要是售后服务的工作。有一次，公司推出一个新产品，由于时间比较仓促，公司还没来得及给我们提供技术培训，恰好有一位客户需要相应的售后服务支持，否则将在三天退货，我和另外一位同事，一边寻求总部技术人员的帮助，一边从相关技术文献当中寻找解决方案，经过三天的摸索，我们终于探索出了这款新产品的支持方案，最后得到了客户的好评。`,comment:`求职者在面对新的环境或是新的变化时,切忌乱了手脚,而是要尽快调整自己的心态,适应变化,把问题解决好。`},{id:`q3_20`,chapterId:3,section:`考核适应能力的全真题`,text:`你愿意经常加班或是出差吗?`,answer:`如果公司或工作有这方面的需求,那么我认为我们都应该义不容辞、尽心尽力地去完成它,我认为这是每一个员工的责任。`,comment:`这道题不仅是考察员工的适应能力,也反应出了求职者面对工作的认真态度和对工作的负责精神。`},{id:`q3_21`,chapterId:3,section:`考核团队合作能力的全真题`,text:`在过去的工作团队中,你扮演的是什么角色?`,answer:`在过去的团队里,我经常担任的是“诸葛亮”的角色,为大家出谋划策,因为我是一个很有创新精神的人,能站在不同的角度看待问题,产生许多新的解决方法。另外,在计划执行的过程中,我也担任协调人的角色,协调帮助每个人完成工作。`,comment:`该求职者在回答这个问题时,既说明了自己能针对同一个问题提出不同的解决方案,又说明了自己是一个有着协调能力的人,体现了自己的团队合作能力。`},{id:`q3_22`,chapterId:3,section:`考核团队合作能力的全真题`,text:`你认为一个好的团队成员应该是怎么样的?`,answer:`我认为一个好的团队成员应该具备以下三个要点:一是要有强烈的求知欲和学习欲望,这样才能保证和团队的步伐一致,不至于掉队;二是要有协调能力和合作精神,这样才不会和团队成员产生严重的矛盾和冲突;三是要有大局观,一切以大局的利益为主,不要因个人的原因把集体利益抛到一边。`,comment:`这道题同样是考察求职者的团队精神的,求职者在回答问题时,要尽可能以大局、以集体的利益为主,做到和集体共同进步。`},{id:`q3_23`,chapterId:3,section:`考核团队合作能力的全真题`,text:`你认为是团队协同工作的效率要高,还是一个人单独工作的效率要高?`,answer:`我认为团队协同工作的效率会更高。毕竟一个人的经验、知识是有限的，而团队合作的话，大家一起出谋划策，能给大家提供更多的灵感和方案，并且彼此可以分享自己的成功或失败的经验，让大家从中学习到更多的知识。另外，团队协同工作，可以让大家为一个目标共同奋斗，更能激发起大家的激情。`,comment:`求职者在面对这道题时回答得要尽量跟自身保持一致,如果你的工作性质是单独就可以完成的,那么你一定要讲出团队协同的效果更高的理由。`},{id:`q3_24`,chapterId:3,section:`考核团队合作能力的全真题`,text:`你认为应当如何进行有效的团队合作呢?`,answer:`我认为最重要的是要关注整体的目标,而不要只看到个人利益。并且大家都要愿意开诚布公地分享自己成功或失败的经验,让大家能避免走弯路,有效地进行合作,才能达到 $1+1>2$ 的效果。`,comment:`求职者应该提出自己对团队合作的认识,提出 $1+1>2$ 的概念。`},{id:`q3_25`,chapterId:3,section:`考核客户服务能力的全真题`,text:`假设一个客户几乎快接受了服务,但对价格仍然不满,而你给出的价格已经是公司所能够提供的最低价格,你该怎么办?`,answer:`首先,我依然会和颜悦色地对待客户。因为即便其他公司能够给出更低廉的价格,但一旦服务存在问题,势必留下大量的后遗症,反而得不偿失。 如果仍不能说服客户的话,我会看看财务上是否有变通的可能,或者让出一部分我个人的收益。如果实在不行,最后我采取的方式是,我不会立即给他答复。而是回去再为他争取。然后在一两天后,我会告诉他,我已经和我的上级沟通过了,谁都希望以更低的价格买到东西,但在我的职权范围内,这个价格已经是最低的了,他也可以参照一下其他公司的价格。如果不买也没有关系,我们可以交个朋友,如果他以后有什么问题,不妨打电话联系我。`,comment:`本题主要考查求职者面对公司利益和客户要求出现矛盾时所采取的态度。`},{id:`q3_26`,chapterId:3,section:`考核客户服务能力的全真题`,text:`你如何平衡客户需要与公司目标之间的关系?`,answer:`到现在为止,我都很幸运,因为大多数情况下我们客户的需要与公司目标并不矛盾。要知道我在客户方面和公司方面都承担一定的责任,所以我对客户提出的任何有违公司目标的要求都会深思熟虑。我需要考虑矛盾的严重程度以及该客户对我们公司的重要性。在需要决策时,如果一定要作出选择的话,我会向上级主管征求意见并且作出最有利于公司的选择,同时对这位客户保持高度的职业诚信。`,comment:`面试人员出这道题主要想知道你是否懂得维护客户需要与公司目标之间的平衡,这两者的思维方向不总是一致的。 以上该求职者的回答显得十分诚恳,说明求职者懂得如何权衡公司利益与客户利益,最后对客户保持诚信服务的承诺更起到了锦上添花的效果。`},{id:`q3_27`,chapterId:3,section:`考核客户服务能力的全真题`,text:`我觉得你太听话了, 恐怕不适合这个职位。要知道, 我们经常会遇到一些很难缠的客户。`,answer:`我显得内向是因为我善于倾听,愿意把发言机会多留给别人,但并不表示我不善言辞,需要时我也能侃侃而谈。`,comment:`求职者面对这道题时不要太沮丧,因为这或许是面试人员在刁难你、试探你,所以你要显得更为冷静,表现出自己是有涵养和信心的,是一个强者。 以上该求职者的回答就很具有参考性,能让主考官觉得你潜力无穷。`},{id:`q3_28`,chapterId:3,section:`考核客户服务能力的全真题`,text:`如果你在销售一种产品, 遇上一位客户一直抱怨你的售后服务很糟糕, 这时你会怎么办?`,answer:`我将向客户解释,我们的企业向来以产品质量和优质服务为荣,然后我将向客户保证,我会尽一切努力来改善这种状况。接下来我会倾听他的抱怨,并查找问题的根源,作出必要的改进来满足客户。`,comment:`面试人员想通过求职者对这个问题的回答来考察求职者如何应对一些难缠的客户,面试人员希望求职者不要显得那么容易屈服。`},{id:`q3_29`,chapterId:3,section:`考核客户服务能力的全真题`,text:`一位顾客考虑很久以后选购了一套衣服,第二天他拿来要退货,并说:“我太太不喜欢它。”你是该店铺的售货员,你会如何处理?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_30`,chapterId:3,section:`考核客户服务能力的全真题`,text:`试举出两种商品卖不出去的原因。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_31`,chapterId:3,section:`考核客户服务能力的全真题`,text:`如果客户不满,他们能接受的最大的不满程度是什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_32`,chapterId:3,section:`考核客户服务能力的全真题`,text:`在客户服务中, 公司的政策和规定起着什么样的作用?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_33`,chapterId:3,section:`考核客户服务能力的全真题`,text:`请给出一个你与客户发生冲突的例子。你是如何处理的？`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_34`,chapterId:3,section:`考核客户服务能力的全真题`,text:`如果统计表表明在19个客户中,只有1个客户会投诉,而其他18人尽管不满也不会说什么,但再也不会购买你的产品了。客户服务代表怎样鼓励沉默的客户发表看法?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_35`,chapterId:3,section:`考核客户服务能力的全真题`,text:`如果客户对所发生的事情的判断是完全错误的话,你该如何解决这个问题?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_36`,chapterId:3,section:`考核客户服务能力的全真题`,text:`请给出一个你满足消费者或客户需求变化的例子。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_37`,chapterId:3,section:`考核客户服务能力的全真题`,text:`许多人都把客户服务的重点放到处理客户投诉上,你认为这种策略的问题是什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_38`,chapterId:3,section:`考核客户服务能力的全真题`,text:`请举出一个你虽然遇到困难但仍然有效为客户解决问题的事例。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_39`,chapterId:3,section:`考核客户服务能力的全真题`,text:`你认为质量和客户服务的关系是什么?`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_40`,chapterId:3,section:`考核客户服务能力的全真题`,text:`请给一个你主动了解客户需求, 从而提供服务并获得认可的例子。`,answer:`（参考答案请查阅原书对应章节）`,comment:``},{id:`q3_41`,chapterId:3,section:`考核压力管理能力的全真题`,text:`如果在今天的面试当中,有一位面试官是你曾经的学长,并且他一直对你不是很满意,你认为这会对你的面试造成影响吗? 回答案例 首先, 我对自己充满信心, 能够通过残酷的笔试竞争进入面试环节, 是对我某个方面素质的一个肯定, 这次考试将是学长对我一个重新认识的过程。我将会用出色的面试表现给学长一个全新的印象, 用我的真诚、我的实力、我的热忱打动每位主考官, 包括我曾经的学长。 其次,我对学长充满信心,在这个特殊的考场上,相信学长一定会严格按照面试的程序和标准来给我恰当的分数。 再次,我对面试的制度和程序充满信心,现在的面试是结构化面试,面试的主考官总共7名,在记分规格上去掉一个最高分、去掉一个最低分,最终加权平均才是我的得分,这就完全避免了某一个人的人为主观因素对面试结果造成破坏性的影响,面试的得分也反应了求职者的真实实力和应试能力。 基于以上三点,虽然考官是曾经对我印象不佳的学长,但不会对我的面试造成负面影响,反而激励我以更加饱满的热情、更加出色的发挥、更加优秀的表现来赢得这次面试的成功。`,answer:``,comment:`求职者面对这道题,要以公平公正的态度来看待面试,相信无论遇到怎样的情况,都无法改变面试的公平公正,也无损于自己的实力。`},{id:`q3_42`,chapterId:3,section:`考核压力管理能力的全真题`,text:`请描述你上一次在工作中挨批评的情景。`,answer:`有一次我因为个人心情不好,对顾客略有微词,过后也觉得自己的态度不太好,因为这事我也挨到了上司的批评,我想我以后会尽量不把私人情绪带到工作当中来。`,comment:`这是考察求职者在既属于个人隐私又有很强专业性的领域里的沟通能力,考察求职者是否经得起批评,并了解他以前的工作环境和沟通状况。`},{id:`q3_43`,chapterId:3,section:`考核压力管理能力的全真题`,text:`很抱歉, 我们不能录用你!`,answer:`首先,虽然贵公司不能录用我,我还是很感谢贵公司给了我这样一个面试的机会;其次,请问我可以请教一下贵公司拒绝我的理由吗?因为我想因此而改正自己的缺点。`,comment:`当听到这样一句话,你千万别惊慌失措,或者情绪一落千丈、垂头丧气。因为除非公司有特别的安排,否则面试官是不太可能当场告知面试结果的。说这句话其实是在考察你对现场的控制能力、对自己的把握能力以及情绪的稳定性。 退一步来说,就算之前招聘方真的不想录用你,如果你在这一环节表现出色的话,说不定还能有转机。`},{id:`q3_44`,chapterId:3,section:`考核压力管理能力的全真题`,text:`对目前你所应聘的这项工作, 你有哪些可预见的困难?`,answer:`工作中难免会出现一些困难,但是只要有坚忍不拔的毅力、事前周密而充分的准备和良好的合作精神,我想任何困难都是可以克服的。`,comment:`求职者在面对这道面试题时,不宜直接说出具体的困难,否则可能令面试人员怀疑你的能力,你可以尝试迂回战术,表明自己面对困难时的态度。`},{id:`q3_45`,chapterId:3,section:`考核压力管理能力的全真题`,text:`你曾经遇到过最令你失望的事情是什么？你当时的反应如何？`,answer:`在我刚刚走出校门时,我认为自己能够在一家企业找到一份工作,并且这份工作可以维持一生。可直到进入人才市场后我才意识到,在一家合适的企业找到一份合适的工作并不那么容易。现在,人才市场的运作逐步规范,我认为我可以抓住机会了。好工作可能需要花费一点时间,但从长远看,认真一点儿是值得的。`,comment:`这个问题可以了解求职者作出决策时所依据的方式,通过这些方式能反映应聘者的成熟度。该求职者通过强调重视工作环境的质量,表达了一种成熟感,也说明自己对工作有深刻的理解。与此同时也证明了应聘者可以应付不确定性,这是一种重要的生存技能。`},{id:`q3_46`,chapterId:3,section:`考核解决问题能力的全真题`,text:`请估算一下东方明珠电视塔的重量。`,answer:`首先在纸上画出东方明珠的草图,然后快速估算支架和各个支柱的高度,以及球的半径,算出各部分体积,然后进行各部分密度运算,最后相加得出一个结果。`,comment:`据上海微软软件有限公司负责招聘考试的经理说：“其实，有同学认为这个题目刁钻古怪也在情理之中，毕竟这种类型的试题在国内还不太多。就东方明珠这道题来说，它和一般的谜语或智力题还是有区别的。这类题为快速估算题，主要考的是快速估算的能力，这是开发软件必备的能力之一。重要的是对考生得出这个结果的过程也就是方法的考察。” 其实,像这样的题目,包括一些推理题,考的都是人解决问题的能力。这类题目有不同的版本。比如说,估算一下长江里的水的质量,这是大的、宏观方面的问题;小的方面的试题,还会问你这一类题目:“估算一下一个行进在小雨中的人5分钟内身上淋到的雨的质量。”`},{id:`q3_47`,chapterId:3,section:`考核解决问题能力的全真题`,text:`你是怎样对一个重要的问题进行决策的?`,answer:`当我要作出一个重要的决策时,我注意征求别人的意见,将每一个因素纳入我的考虑范围之内。但我清楚,我是需要最终作出决定的人,你在管理层的位置越高,你所担负的责任就越大,你自己需要作出的决策就越多。`,comment:`面试前,求职者应该对所应聘的公司的企业文化有个大概的了解,面对此题时,可以根据其企业文化和职业素质相结合来回答。 例如,如果你想到一个财务服务公司工作,你最好不要将自己描绘成一个面对那些眼花缭乱的数据而干脆凭“勇气”决策的人。同样的,如果你想成为一名空中交通管制员,那你最好不要承认你是一个在你下定决心之前,喜欢将事情放到第二天处理的人。 从面试主考官最关心的方面来确定你的策略,你需要的是分析能力、创造力,还是那份不耻下问的谦虚? 如果你瞄准的目标是管理岗位,那你一定要利用这个机会让面试主考官相信你的处理人际关系的技巧将使你成为一个管理的人才——或者能够实现工作的目标。`},{id:`q3_48`,chapterId:3,section:`考核解决问题能力的全真题`,text:`当你遇到以下的情况时,你会如何跟客户进行沟通? (1) 营业员小姐由于工作失误, 将 2 万元的笔记本电脑以 1.2 万元错卖给李先生, 王小姐的经理怎么写信给李先生试图将钱要回来? (2)某手机厂家由于设计失误,有可能造成电池寿命比原来设计的寿命短一半(不是充放电时间),解决方案就是免费更换电池或给50元购买该厂家新手机的折换券。请给所有已购买的用户写信告诉解决方案。 (3)一高层领导在参观某博物馆时,向博物馆馆员小王要了一块明代的城砖作为纪念,按国家规定,任何人不得将博物馆收藏品变为私有。博物馆馆长需要如何写信给这位领导,将城砖取回? (1) 您好, 由于工作人员的失误, 误将一台样品机卖给您。为了您能够更好地使用我公司的产品, 我公司决定为您免费更换同等价位的笔记本一台。并且我们有性价比更加优越的笔记本电脑, 售价 20000 元人民币。如果您现在购买, 我们将会以 19000 元的优惠价格售出。 (2) 您好, 我公司为答谢广大顾客长时间以来的厚爱, 您可以持原电池免费更换使用寿命为原电池一倍的新型电池。或者可以持购买发票, 获得50元购买该厂家新手机的折换券。 (3)您好,我馆近期将展出一批珍贵文物,让更多的人能够真正地体会到中华民族文化悠久、灿烂。我们希望能将您所拥有的明代的城砖展出。我们将在博物馆内设置专栏,宣传您对中华民族悠久文化的保存所作出的巨大贡献,让更多的华夏子孙看到……`,answer:``,comment:`原微软(中国)有限公司总裁唐骏曾说过,这三道题他在很多场合都出过,很可惜的是到目前为止,还没有一个人能够完全答对,只有一个人答对了一题,所以他当上了我的助理。`},{id:`q3_49`,chapterId:3,section:`考核解决问题能力的全真题`,text:`给你一支气压计, 请测出这栋 30 层的大楼有多高?`,answer:`拿着气压计来到大楼管理处,对一位老者说:“大爷,这支气压计送给您。请您告诉我这大楼的高度。”`,comment:`这道题考察的就是求职者的解决问题能力,求职者应当灵活应变,不要以计算公式的方式来面对这道题。`},{id:`q3_50`,chapterId:3,section:`考核高效工作能力的全真题`,text:`你是如何保证自己稳定地处于一种高效的工作状态的? 回答案例 首先我加强了自己的时间观念。今日事今日毕,如果是一小时的工作量,我绝对不会用两小时来完成,这样就大大减少了工作时间的浪费。其次我制订了每天、每月甚至一年的工作计划,对时间和工作量进行合理的安排,确保我的目标明确,职责清晰,并对计划内的工作早作安排。一旦在计划内的工作项目,决不拖延,在时间和质量上决不含糊。最后,为了达到高效工作的目的,我会尽可能考虑周详,预料到更多的可能发生的状况,避免人力和物质资源上的短缺现象,保证工作不因外界因素而耽搁。`,answer:``,comment:`该求职者从自身经验出发,总结了保持高效率工作的要点,逻辑性强,表达清晰,能很好地感染面试官。`},{id:`q3_51`,chapterId:3,section:`考核高效工作能力的全真题`,text:`你总能把上司交代的任务按时完成吗?`,answer:`参考答案1:有一次生病了,为了不让关键任务受影响,我带病坚持工作了半天,最后实在坚持不住,为了不让自己因为精神恍惚反倒使得工作出现了疏忽或错误,所以就请了半天假,因此使得工作任务推迟完成。 参考答案2:有一次在我们出差时,遇到了航班取消,所以我们的工作进展只能往后推移,虽然问题的发生并不是任何人的错,但多少还是让我感到失望。 参考答案3:有一次电脑遇到了损坏,导致我们的工作进展推迟了几天。`,comment:`求职者最好试着去找一个例子说明在哪种情况下你不得不亲自出马才能保证预计目标的实现，并且解释你之所以要这么做的原因——如果你没有亲临现场，结果又会是怎样。注意，不要找例子去刻意说明哪些问题的产生是由于你的个人失误而造成的。另一个方面，也不要让自己表现得喜欢责备他人、推脱责任，这会让他们对你的印象大打折扣。所以，最好找一个不是因为任何人的原因，却是客观因素造成的理由。`},{id:`q3_52`,chapterId:3,section:`考核高效工作能力的全真题`,text:`你认为自己在什么样的条件下工作最有效?`,answer:`我认为在一个团结的团队里工作最有效, 只要大家同心协力, 再大的困难都能找到解决的方案的, 但是如果大家人心不一的话, 即便是一件很小的事情, 可能都要很费力地才能完成。`,comment:`这道题主要考察的是求职者对工作条件的要求。面试人员可以从中获取求职者的工作方式、影响工作效率的因素等信息，还可以知道求职者的缺点。 如果回答“不管在什么条件下,我都会努力把工作做得最好”,也并不是十分稳妥,有着喊口号的嫌疑,显得不够成熟。对于管理者和做人事工作的面试人员说,他很清楚任何一个员工在工作中都难免有产生情绪的时候。他想知道的是你的期望值和公司所能提供的条件的差异以及你对不满意的工作环境的承受能力。如果你对作风强横、听不进下属意见的上司实在不能忍受的话(假设你正是因为这个原因辞职),不妨举例直说,免得得到了这份工作才发现面对的又是这样的上司,那就非你本意了。为了对自己负责,你可以具体谈谈你期望的工作条件。当然,从另一方面来说,大多数的面试官都不肯承认自己的公司存在这样的管理者。`},{id:`q3_53`,chapterId:3,section:`考核高效工作能力的全真题`,text:`你对你的时间管理得好吗?`,answer:`参考答案1:我非常喜欢与同事们交流,但当某项工作需要我集中精力去完成时,我会对时间进行合理的安排,以使我能排除干扰,集中注意力,高效率地完成工作任务。 参考答案2:我是一个自觉的人,办事从不拖泥带水。一个好的员工能够确立自己努力的目标,能按各项任务的轻重缓急决定工作次序,并作出合理的时间安排。 参考答案3:我习惯于在每天早晨列一个任务清单,并随时间而增减事项。必要时,我会对任务的优先顺序进行重新排列。 参考答案4: 我很少不按期完成任务。当一些超出我控制的外界因素使我延误时,我就亡羊补牢,尽快把失去的时间弥补回来。`,comment:`求职者在肯定地回答之后,最好补充上自己管理时间的方式,这样才能显得更有说服力。`},{id:`q3_54`,chapterId:3,section:`考核人际公关能力的全真题`,text:`你的朋友们一般都是怎么评价你的?`,answer:`我的朋友们一直都认为我是一个性格随和、极易相处的人。这可能跟我的做人原则是有关系的。 第一,我的为人比较谦虚向学,不骄傲不清高,我认为每个人的身上都必有他的闪光点,都有需要我学习的地方,我的这个特点让我比较容易和人拉近距离,没有距离感。 第二,我的为人比较主动热情,对于陌生人,我一般都会主动上前交流沟通,并且会体谅对方,站在对方的角度考虑问题。 第三,我遵守诚信原则,我一直都相信人的感情是互相的,只有你真诚待人,别人才会真诚待你。`,comment:`求职者面对这样的一道题时,不仅要回答出朋友们对于自己的评价,还要总结出朋友们为什么会如此评价自己,这样才能显得更为生动有力。`},{id:`q3_55`,chapterId:3,section:`考核人际公关能力的全真题`,text:`你希望加入一个怎样的团体?`,answer:`我希望加入一个朝气蓬勃的团队,每个成员都互帮互助,大家都只有一个共同的目标,那就是把工作做好,把效率赶上去!每个员工都把企业的事情当做自己的事情,把公司的荣誉当做是自己的荣誉,共同去完成每一项任务,和企业一起成长。`,comment:`这道题没有固定的回答模式,但是求职者要根据自己的具体情况进行回答,不要犯下互相矛盾、前后不一致的错误。如果求职者本身就是一个内向的人,可以说希望加入一个沉稳、实干、踏实的团队;如果求职者是一个外向的人,可以说希望加入一个气氛轻松愉悦的团队等。`},{id:`q3_56`,chapterId:3,section:`考核人际公关能力的全真题`,text:`你以前的同事给你留下了哪些深刻的印象?`,answer:`我以前的同事给我留下最深刻的印象就是他们都很富有激情,对工作充满了干劲,我也被他们的这种激情感染着,大家一起互帮互助,共同努力去完成着每一项任务!`,comment:`这道题考察的是求职者为人处世的态度。因为一个人所看到的东西，必然是他所在意和所看重的东西。比如，上面的回答者答到他感受到了大家的激情，说明他本身就是一个对工作充满了热情的人，才会被大家所感染。所以，求职者在回答这道问题时，要尽量选择一些积极的方面，让面试人员感受到你是一个很在意团队精神的人。`},{id:`q3_57`,chapterId:3,section:`考核人际公关能力的全真题`,text:`在你共事的经理当中, 你可否遇到过难以相处或是待你不公的经理?`,answer:`很幸运的,我还没有遇到过这样的情况。不过,我认为每个经理人都有其一套行事方式和做人原则,我们不可能按照自己的标准去要求经理改变他们的作风和原则,我们唯有适应他们,我们在一起共事才能更有效率,才能为公司带来更大利润和效益。并且,当你熟悉和适应了一个人的做事风格之后,你也就不会有不舒适感,也就不会感到彼此之间难以相处了。`,comment:`这同样是一道陷阱题。如果你说出了你的经理的坏话，不仅不会得到面试人员的同情，反倒会让面试人员认为这是你的问题，并且担心你来到本公司之后，同样会发生这样的问题。所以，求职者要尽量安抚面试人员的心，让他们相信你是一个不仅极易相处，而且适应能力很强的员工，在人际方面不会给公司带来任何的干扰和麻烦。`},{id:`q3_58`,chapterId:3,section:`考核人际公关能力的全真题`,text:`你和以前的几位上司的关系如何?`,answer:`很幸运,我和上司的关系一直都很融洽,直到现在,虽然我已经离开了公司,但是我们还一直保持着联系。他们对于我来说,就是我的良师益友,我很感谢在我的工作当中遇到这么好的上司,不仅自己工作干练,还愿意耐心教导我,让我在工作的道路上少走了许多弯路,学习到了很多东西,至今我在这一领域取得的成绩,有很大的部分得归功于他们的悉心教导。`,comment:`同样,这道题也是考察求职者在工作当中的人际关系,所以求职者在回答这个问题时,千万不要出现反面案例,这会让面试人员担心你和他们之间今后的合作。所以,求职者要尽量安抚面试人员的心,让面试人员相信,你们之间今后的合作不会出现任何的不愉快。`},{id:`q4_1`,chapterId:4,section:`例题1:你认为你最大的优点`,text:`如果你担任一个团队的领导人, 你认为自己最大的优势是什么?`,answer:`我认为自己最大的优势是比较稳重踏实,有责任心和实干精神。对于任何一项工作,我都会全面考虑到位,分析它的利弊得失,对此有了充分的了解之后再去解决它。此外,作为一名团队的领导者,当出现一些突发的紧急情况时,我也能够沉重冷静地处理。`,comment:`求职者在面对这个问题时,首先要考虑的是作为一名领导者最需要的是哪些素质和工作能力,挖掘出自己一些符合作为领导者的优点,并且要准备几个具体事例来丰富自己的描述,增加可信度。`},{id:`q4_2`,chapterId:4,section:`例题1:你认为你最大的优点`,text:`你认为你能为企业带来什么?`,answer:`我认为这个职业非常适合我。一直以来，我都在研究这个领域并且关注贵公司，一直希望能有这样的面试机会。此外，我拥有着必备的技能，我相信我能做好这份工作。`,comment:`这个问题同样给求职者提供了一个展现自己优点的机会,求职者应该充分利用这个机会来重申自己的优点,并且自己的这些优点对于此职位是非常有用处的，以此来说服面试人。 以上的求职者不仅表明了自己拥有足够的技能和知识来完成这项工作,还表明了自己有着“做好这份工作”的愿望,以此证明自己具备对这份工作的热情和进取心。`},{id:`q4_3`,chapterId:4,section:`说明个人成就失败的全真题`,text:`你认为你在学习、生活、社团活动的最大的成就和失败是什么? 回答案例 我记得在大学期间,有一次我在“挑战杯”年度的创业计划大赛上获得了上海地区的二等奖。当时我是和另外三位同学组成了一个团队参加比赛的,我们的主题是“车载广告在实际生活当中的运用”。由于我是理科生,之前对经济管理学一无所知,所以在那段时间里是边学习边工作,付出了不少的努力,最终获得了上海地区的二等奖。 因为我是一个乐观的人,所以在我的人生词典里没有“失败”这两个字,有的只是遗憾。我认为我至今最大的遗憾就是在那次大赛中因为名额限制没有入围全国比赛,我认为我本可以做得更好的!`,answer:`我认为我最大的成就就是我的咨询解决方案帮助了一个民营企业扭亏为盈。作为一名咨询顾问，我主要的工作是负责为大学生进行就业指导和提供企业管理咨询服务的。当时有一家亏损的民营企业希望我们能为其进行管理咨询，使其能正常运作并赢利，我带领的团队主动接下了这个项目。我们在前期做了大量的信息收集工作，经过我们的了解发现，这家民营企业的主要问题在于人才的吸收和利用上。其用大量的资金引进了技术和人才，但是都没有真正发挥作用。我们根据这家企业的实际情况，为其进行了所有岗位的工作分析，明确了岗位职责，确立了人才引进和激励机制。通过这一系列的措施，这家企业在一年内重新赢利。虽然我在这之后也为许多企业进行管理咨询服务并获得成功，但是这是我在企业管理咨询方面的第一次成功，我把它认为是我至今最大的成功。 而最大的失败是有一次我对企业内部的一些实际情况没有考虑周全，在咨询方案的实施时，企业客户领导班子的内部因为一些问题出现分歧，我的团队的咨询方案没有被贯彻实施。从中我学习到，在咨询的前期要更加了解客户的实际情况，根据客户的实际情况来做出切实可行的咨询方案，这样才能真正使客户满意，也使自己的工作有效果。`,comment:`该求职者对于失败事例的选择十分聪明,既没有忽视自己的责任,但也不承担失败的全部责任,并在最后阐明了自己从中吸取的教训,这是很好的做法。`},{id:`q4_4`,chapterId:4,section:`例题 2:你认为你在以往的工作经历中所获得的最大成就和失败`,text:`你为什么离开之前的公司?`,answer:`我感觉在之前的公司里受到的束缚比较多,工作处处受限制,自己提出的许多新观点和新建议都会因为公司不敢尝试而被驳回,感觉比较难做事。我喜欢接受新的挑战,把自己所学的运用到更富有挑战性、更能发挥自己才能的岗位上。`,comment:`该求职者的回答可以看出,自己虽然在之前的公司里不是很“得志”,但同时也显现了求职者对工作的企图心,想被赋予更多的职责,同时,也凸显了求职者具有创新能力的优点。`},{id:`q4_5`,chapterId:4,section:`例题 2:你认为你在以往的工作经历中所获得的最大成就和失败`,text:`你的简历上写到, 你在一个公司已工作了很长时间, 而在职位、工资方面都无明显的晋升和提高, 你认为是为什么?`,answer:`我之前就职的那家公司发展比较慢,对于喜欢过清闲生活的人来说是一个很好的工作环境。但也正因为公司比较稳定,发展比较慢,所以在工作领域上,晋升也不会是那么迅速,而您提的问题正是我来此面试的原因,我有承担更多责任的技能和能力,能够更加充分发挥自己的才能。`,comment:`因为面试人员所提的这个问题是有着负面效应的,所以求职者只要回答错误或不能正确地回答都会使自己陷入困境。如果你在这道题上所花费的时间越多,面试人员就会越是追问原因,也就极有可能发现你更多的缺点。因此,你应该让自己的回答简洁明了,甚至是略带技巧的转换话题。`},{id:`q4_6`,chapterId:4,section:`说明个人发展规划的全真题`,text:`你在未来三到五年内的规划是怎样的？你希望五年后的自己是什么样子？`,answer:`我首先会选择进入一家著名的跨国外资企业,先从底层做起,打好坚实的基础,在三年后成为一名初级经理人,然后通过两年的锻炼,在五年后成为企业资深经理人。我希望五年后我的形象是一名外资企业、高薪的中层经理人,由一名成功的白领向金领进发。`,comment:`首先,求职者应该放低姿态,尤其是对应届生而言,要表现出自己希望毕业后加入到所到应聘的公司的意愿还是非常重要的,表明自己愿意通过努力达到自己的目标。其次,要表现是有目标的人,并且是有着踏实的计划的,而不是只是希望得过且过地混日子,或是好高骛远之人。`},{id:`q4_7`,chapterId:4,section:`说明个人发展规划的全真题`,text:`你未来的职业规划是怎样的？如果要给你的人生制订一个目标,你会如何制订?`,answer:`我希望花若干年时间在一个领域的岗位上工作,学习实际的工作技能,然后找到一个自己喜欢的确定的方向,根据实际情况选择全职或在职方式攻读研究生(或博士生)。在我40岁左右,我希望能够进入校园,成为一名大学讲师,把工作中实用的东西和学术的东西完美结合,更有效地传授知识。`,comment:`这位求职者的回答技巧在于他传递了这样一个信息:无论是希望成为职业经理人,还是要出国留学或其他,他都会在企业一天就为企业尽力工作一天。这样,就会给面试人员留下一个“真诚”的好印象。`},{id:`q4_8`,chapterId:4,section:`说明个人发展规划的全真题`,text:`你计划自己如何走向成功?`,answer:`我认为在通往成功的道路上最重要的是找到适合自己、能够充分发挥自己才能的工作，一旦找到，我会全心全意为公司工作。我相信只要付出努力，事业定会有所成就，成功也就成为一件水到渠成的事情了。`,comment:`面试人员主要想通过这道题来考察求职者的工作目标和志向。该求职者的回答表明了个人事业的成功与个人表现息息相关，只要自己干好了，成功自然就会到来，展现了求职者脚踏实地的优点。`},{id:`q4_9`,chapterId:4,section:`说明个人发展规划的全真题`,text:`出于工作晋升的考虑,你打算继续深造吗?`,answer:`从学习的角度出发,我当然愿意继续深造。但是,对于此事我还是会认真考虑的,我觉得很多人回学校学习是很盲目的。如果我发现自己所做的工作确实有价值,并且自己必须获得更多的教育才能在这一领域做得出色,我会毫不犹豫地去学习。`,comment:`以上求职者的回答不仅表明了自己非常重视学习的机会,也体现了求职者对于自己未来的选择和重大职业的决策还是很慎重,是有着自己的看法和明确的目的的,而非盲目地下决定的。`},{id:`q4_10`,chapterId:4,section:`说明个人发展规划的全真题`,text:`你希望何时得到晋升的机会?`,answer:`我认为晋升的机会和工作的业绩是息息相关的。如果我没有值得被提升的业绩,我不会希望有这样的机会。所以,我认为在晋升之前,我们首先要具备晋升的资本。而只要我拥有了骄人的业绩,我也同样相信贵公司的公平公正,自然会给以我相对的晋升的。`,comment:`面对晋升的话题,求职者没有表现出好高骛远,而是很实际地去看待这个问题,明白只要做好本分工作,晋升就是一件水到渠成的事情。`},{id:`q4_11`,chapterId:4,section:`说明学历背景的全真题`,text:`你的简历当中介绍你就读于××大学国际经济贸易系,能不能介绍一下该专业学习的内容、你的专业成绩,以及你认为大学专业教育的内容对未来工作有没有帮助?`,answer:`我的专业课程设置包括宏观经济学、微观经济学、国际贸易、国际金融、国际营销、证券投资学等,都是关于涉外经济贸易管理方面的课程。 我的成绩绩点是3.4,4.0是满分。我的成绩基本上位于班级前20%。`,comment:`这位求职者的回答的巧妙之处在于能够从百分比的角度说明自己3.4的绩点意味着什么,这比仅仅给出一个数字有力得多,实为上策。`},{id:`q4_12`,chapterId:4,section:`说明学历背景的全真题`,text:`在学校你最不喜欢的课程是什么？为什么？`,answer:`一开始的时候我对计算机不是特别感兴趣,但也正是因为此,我就花费了更多的时间去学习这门功课,通过学习,我也逐渐找到了一些小窍门,渐渐也对这门功课产生了兴趣,以至于到最后,计算机几乎成了我最为感兴趣的功课。`,comment:`面试人员不希望求职者直接回答“计算机”、“数学”、“化学”之类的具体课程，而不讲解理由，这表明了求职者对于自己所不感兴趣的东西绝对不会深究，更不会想到要改变现状，因而，面试人员会联想到，当求职者在工作当中遇到自己不感兴趣的事情时同样也会持有十分坚定的态度，而不会去改变现状。`},{id:`q4_13`,chapterId:4,section:`说明学历背景的全真题`,text:`很多人认为大学专业教育的内容对未来工作并没有什么帮助,你怎么看待这个问题?`,answer:`在我看来,这个问题没有绝对的答案,应该分两方面的情况来分析。 首先,对于一些特定的工作而言,例如信息技术、工程管理、研究发展等工作,大学专业教育的内容不但有帮助,而且是必需的,因为学习的内容是掌握未来工作的专业技术的基础。 而对于一些管理、文化等非技术类的工作而言，例如市场、销售、人力资源等方面的工作,大学专业教育最重要的作用在于培养学生思考问题、解决问题的能力以及学习知识、运用知识的能力。只要学生们能够通过专业学习培养这样一种能力,无论学习什么专业都可以从事这样一些工作。`,comment:`对此类问题应根据具体应聘的职位来回答。如果是专业技术性强的工作，应突出自己的专业背景和技术能力；对于一些专业壁垒不强的岗位，例如管理、销售等工作岗位，可以突出自己的能力素质，比如思维能力及学习能力。`},{id:`q4_14`,chapterId:4,section:`说明学历背景的全真题`,text:`你在简历中写到你在校期间曾获得过诸多奖项, 你认为你和你的同学相比有什么优势, 以至于能获得这么多奖项?`,answer:`我认为最主要是我自己的努力。在大学里，没有老师来监督你的学习，也没人来要求你学什么，自由度很大，因此很大程度上都要靠自己的自觉。如果你对自己没有具体要求，每天安于现状，混混也能毕业。但我是一个很有规划的人，我希望自己的未来能更进一步，而获得的那些奖项无疑是进入好的企业、找到好的工作的敲门砖。正是这样的想法和对未来的规划，激励我不断努力学习。`,comment:`求职者在回答这个问题时切忌显得过于自大,因而最好不要说是自己比别人更具有天赋、更聪明,而是要结合实际,显得既符合事实又能突显自己的优点。`},{id:`q4_15`,chapterId:4,section:`说明工作经验的全真题`,text:`你的简历中提及你曾在某大型制造业企业担任计算机系统管理专员,请问你的具体职责是什么?能否介绍一下你所承接的企业管理计算机化项目的具体工作内容? 回答案例 我的基本工作是维护企业计算机系统的正常运作并解决各类突发问题。同时,我还承接了企业管理计算机化的项目,实现了企业从半手工、半程序化的操作向计算机化的转变。首先,我有着非常明确的两点目标:第一,为企业配备优良的设备;第二,使员工最大程度地接受转变,并很快能够熟练运用计算机化的系统操作工作。 针对我的第一个目标,我首先进行了项目招标,最终指定了业内非常知名的一家计算机信息系统公司为我提供设备。针对我的第二个目标,我在企业中进行了广泛的调查,了解员工目前工作流程的操作现状以及需要改进的地方,并在调查中帮助员工更多地理解企业实施计算机化的益处。在员工调查的基础之上,我制订了一份“系统实施需求列表”,协调计算机信息系统公司有效地在企业推行相关系统,提高了员工工作效率。`,answer:``,comment:`该求职者的回答的巧妙之处在于在描述个人职责时,突出了自己的项目管理经验,而不是仅仅泛泛地描述一些一般性的职责,很好地引导了面试官来针对他擅长的领域和闪光点提问。 另外,该求职者描述项目具体内容时逻辑清晰,且有效地把握了工作目标,汇报了工作结果。`},{id:`q4_16`,chapterId:4,section:`说明工作经验的全真题`,text:`你在简历中提及曾经在某银行的信用卡业务部工作, 你觉得你对于所在部门的最大贡献是什么?`,answer:`事实上这样一家银行的业务流程和操作模式都是非常成熟的,而我在刚毕业就进入这样一家银行,主要是以学习为主。我认为我对所在部门最大的贡献就在于从一个刚离开校园不久的新员工的视角给出信用卡在校园推广的建议。学生虽然没有很大的购买力,但是长期来讲,他们将是一个巨大的信用卡潜在消费群体,因此如何把握学生的心理进行宣传和推广就是我最主要的贡献。`,comment:`该求职者能够正视自身在原先工作团队中所处的位置，并没有过分夸大自己的工作范围和成果，给了面试官诚实正直的初步印象。同时他也从独特的视角告诉了面试官自己的工作经验，既诚实可信又给人以耳目一新的感觉。对于很多应聘者来说，如何合理可信地描述自己的实习过程的同时，又能突出自己的闪光点，这种处理方式是很好的借鉴。`},{id:`q4_17`,chapterId:4,section:`说明工作经验的全真题`,text:`简历当中,你写到你曾经在某电子物流公司担任技术部助理,你的具体工作是做什么的呢?`,answer:`我主要的工作是帮助工程师进行样品申请,对技术部数据库的日常维护和更新、供应商处的项目登记以及会务安排和协调各个工程师之间的工作安排。 这份工作不仅要求员工做事时要相当认真细心,不容有疏忽的地方,还要求员工们要有一定的团队合作精神和沟通能力。 因此我在应聘贵公司时,不仅拥有了所应聘职位所要求的职业素质,还懂得了一些工作的基本流程,所以我对今天的面试相当有信心。`,comment:`当面试人员问及你之前的工作经验时,如果你之前的工作经历和现在所应聘的工作性质有所相似之处的话,你要详细地介绍此工作经验,并要着重讲明你之前的工作经验对当今工作所带来的有利之处。`},{id:`q4_18`,chapterId:4,section:`说明相关职位理解的全真题`,text:`你应聘的是审计员的职位,你认为你有能力胜任吗? 回答案例 我认为作为一名审计人员必须具备三种能力:一是分析能力和对数字的敏感性。如果人可以分为两种人,一种是能被表格和数字激发灵感,另一种是对图像和文字十分敏感,那我无疑属于前者。我十分喜爱和数字打交道,喜欢通过数字发现问题。二是沟通能力和团队合作精神。在我参加的社团和兼职中,我所担任的职位都需要广泛地与他人进行协作,进行沟通,所以在这方面我对自己有很大的信心。第三则是敬业精神。我认为审计是一份繁忙而消耗精力的工作,如果有10个人胜任这个职位,只有5个人能承受这种压力,所以敬业精神就十分重要,而我恰恰具备这样的敬业精神。`,answer:``,comment:`该求职者在回答问题时思路清晰,不仅十分明确回答了自己对该部门工作的认识,更主要是表明了自己具有胜任这个职位的能力,这是十分重要的。`},{id:`q4_19`,chapterId:4,section:`说明相关职位理解的全真题`,text:`你的简历上写到你曾担任行政秘书职位, 而你现在应聘的是市场管理部的职位, 能谈谈你对市场管理部工作的理解吗?`,answer:`我认为市场管理部门的工作就是通过市场信息来分析消费者的心理、偏好,使你的产品具有个性,与众不同,在同类产品中更具有竞争力,瞄准特定的客户群体,挖掘尚未完全开发的市场。虽然我过去担任的是行政秘书的职位,但是我在此期间也参与了市场部门的一些项目,对市场管理部的工作有一定的了解和认识。同时我具备一名市场管理人员所必须具备的很高的创新意识和分析能力,又能把担任行政秘书的细心、敏锐带到新的工作中去,而我曾经在市场部参与项目的经验和我良好的学习能力、适应能力,也使我能够快速投入到市场管理部的工作中去。`,comment:`在回答这类问题时,首先要明白,面试官不仅希望知道你对应聘职位的理解,更想了解你是否具有胜任这个职位的能力素质,所以你自然可以在回答中加入一些你针对这个职位的能力列举。还可以准备一些相关案例,以备面试官追问。`},{id:`q4_20`,chapterId:4,section:`说明兼职经验的全真题`,text:`你曾经在学校里的学生超市作勤工俭学,在这过程中有什么收获?`,answer:`首先,通过勤工俭学,加强了我的独立意识,培养了一种独立生活的能力;其次,学生超市在学校里也是社团的一种,我觉得加入这样一个组织,能和很多人一起共同努力，给了我很强的集体归宿感。`,comment:`很多学生都会有在学校一些实体或社团的经历,但不是每个人都能成为社团和实体的领导者。该求职者就是以学校里的学生超市一名普通成员的角度,很好地描述了自己的收获,强调了自己的独立意识,很能够打动面试官。`},{id:`q4_21`,chapterId:4,section:`说明兼职经验的全真题`,text:`在你的简历里,你说你曾在大学期间当过班长,那么在你组织过的活动和管理的事务中,哪一样是你最具有成就感的?`,answer:`我参加的社会实践经验还算是比较多的,印象最深刻的是有一次去帮姐姐促销衣服,因为之前没接触过社会,面子也比较薄,通过这次促销活动,让我学会了和顾客沟通,并且能够把在学校里所学的理论知识和现实相结合起来。`,comment:`面试人员是想通过你的社会实践经验考察你的分析能力、处理问题的能力、协调能力和领导能力等。所以求职者在回答这个问题时不要只罗列出自己所参加过的实践工作，主要的还要列举出自己从这些经验当中所获取的知识。`},{id:`q4_22`,chapterId:4,section:`例题 3: 在校期间,你有过哪些社会实践经验`,text:`在你组织的社团活动中, 你遇到的最大困难是什么? 是如何解决的?`,answer:`在我组织的社团活动当中,遇到最大的困难是周边的人的不理解。记得我第一次组织的社团活动是象棋比赛,许多同学都认为象棋很无趣,比不上打篮球、踢足球之类的比赛来得活跃,但是我通过不断的宣传和讲解,告诉同学们,象棋不仅是我国的国粹,还是一项充满乐趣的活动,是一项能够充分地激发大家的智慧的脑力运动,最终同学们都被我说服了,那次参与学习象棋和参加象棋活动的同学还不少。`,comment:`许多求职者在面对这道题时,都会谈起自己遇到的困难是多么的大,自己又是如何克服了困难,言辞之中颇是扬扬得意。切记:或许在主考官看来,这些困难并不见得真的很难。所以在这个问题里,他更想听的不是你个人能力如何,而是这件事给你带来多大的启发。`},{id:`q4_23`,chapterId:4,section:`例题 3: 在校期间,你有过哪些社会实践经验`,text:`你在简历里写到你曾经在宝洁公司的产品推广会上负责协调工作, 能具体介绍一下当时的工作内容吗?`,answer:`这是宝洁公司在我们学校组织的一次产品推广会。我的工作主要分为两方面:一方面,我组织了一些同学和社团成员来帮助推广会的协调工作;另一方面,我也与宝洁公司的人员有一些接触,了解他们的推广会主题和主要内容。因为我的工作起的是桥梁的作用,我必须向双方都传达有利的消息,所以我从中学习到了一些沟通的技巧。`,comment:`当面试人员问及自己的社团工作和兼职工作时,不仅要介绍工作性质,最好还要说明自己从中获取的知识和经验。`},{id:`q5_1`,chapterId:5,section:`行政职位全真题`,text:`请自我介绍一下,并说明你为什么要应聘行政职位。 回答案例 我叫××，毕业于××师范大学的行政管理专业。我之所以应聘行政管理这个职位是因为我觉得我很适合这种类型的工作，因为我是一个工作细致、态度严谨的人，而这个职位恰恰很需要这样的品质。并且，我也曾参加过这类工作的兼职和实习，从这些经历中我已经培养了许多行政秘书所必须具备的能力和素质，所以我对今天的面试非常有信心。`,answer:``,comment:`在自我介绍的时候,除了介绍自己的背景经历之外,还要说一下自己的优点以及自己的优点和与应聘的职位相吻合的地方,可以让面试人员知道你是有备而来,对职位很了解的。`},{id:`q5_2`,chapterId:5,section:`行政职位全真题`,text:`很多人对于行政秘书这一行的发展前景都有顾虑。因为如果你是一名销售助理, 若干年后, 你可能会升职为销售经理、销售总监, 但作为行政秘书, 就标准的发展路径来说, 你可能只能成为一名资深的秘书或者行政助理。就这一点你是如何看待的呢?`,answer:`我认为任何一份工作, 只要你认真做好, 就肯定会有所收获和有所发展, 行政秘书也是如此。只要我努力认真地去做, 同样我也能成为这一领域的专业人士, 我的市场价值也会很高, 也会被大家所认可, 也能得到老板和同事的认可, 我认为那就是最大的收获和成就。`,comment:`当面试人员考察你对职位的了解时,你不仅要说出自己的看法,还要表明自己的心态,表明自己会认真对待自己的工作,给面试人员留下脚踏实地的感觉。`},{id:`q5_3`,chapterId:5,section:`行政职位全真题`,text:`你所希望的老板是什么类型的,希望他对你的管理采取怎样的方式? 回答案例 我理想中的老板是既严厉又民主的一个人。严厉指的是他对我以及对工作的严格要求，他会严格要求我们完成每一项任务，带领我们认真对待工作；但是与此同时，他又不专制，而是能让大家畅所欲言，尽情发挥自己的创意和才能。`,answer:``,comment:`一般从你对老板和同事的要求上可以看出你所追求的工作方式,所以求职者在回答这个问题时,要切记综合自己的工作性质来回答。如果自己的工作性质要求工作者必须细心严谨的,求职者最好回答希望和严厉的老板合作;如果自己的工作性质是具有开放性的,求职者最好回答希望和具有亲和力的老板合作。`},{id:`q5_4`,chapterId:5,section:`人力资源职位全真题`,text:`如果你在制订招聘计划当中遇到了困难,你是如何解决的?`,answer:`在我之前的工作当中,校园招聘一直是我们比较重视的项目。因为我们所在的行业在国内相关企业并不是很多,相应的人才也就比较稀少,所以我们必须全力培养自己的人才。因此,怎样衡量和评估毕业生的能力是我们所遇到的一个难题。因为如果是面对有经验人士的话,我们可以通过考察对方的经验来考察他的能力,但是对于没有经验的学生来说这个标准就不存在了。因此,我首先向各个职能部门的经理了解一下他们对下属的要求以及他们所在的工作岗位所需要的必备能力。根据他们的期望和要求,我再总结了若干条主要的毕业生能力素质要求,以此来设计招聘计划。另外,针对毕业生不具备实际工作经验,很难反映工作中的能力表现的情况,我特别安排了一轮选拔方式是小组讨论,在讨论中穿插以公司实际工作为背景的案例,观察他们的实际表现情况,从而准确评估他们的潜力。`,comment:`该求职者不仅提到了在校园招聘中所遇到的困难,也讲到了如何解决这些困难。事例既切合实际,又充满智慧。`},{id:`q5_5`,chapterId:5,section:`人力资源职位全真题`,text:`你们之前的公司针对不同工作经验的员工招聘的渠道是怎样的?`,answer:`我们分为校园招聘、社会招聘和机构招聘三个渠道对员工进行招聘。在校园招聘这一块，每年我们会定期去三个定点的高校招聘应届毕业生，一般来讲，我们会分为笔试、面试和小组讨论三种不同的形式对求职者进行考核；在社会招聘这一块，我们主要是以定期在报纸上发布一些广告的这个形式进行招聘，一般来说，我们招聘级别在专员到主管之间的职位都是通过这一形式进行招聘的，考察的形式主要是以面试为主；在机构招聘这一块，我们主要是用来招聘经理以上级别的高级管理人员，通过机构的把关，再进行相关资历调查和能力测试，最后再以面试的形式进行考核。`,comment:`该求职者的回答思维清晰,条理清楚,使面试人员一听就一目了然。由此可见,此求职者拥有着很强的逻辑能力和分析能力。`},{id:`q5_6`,chapterId:5,section:`人力资源职位全真题`,text:`你的简历上写到你相比于同期加入公司的应届毕业生是晋升最快的一个,你觉得是什么让你与众不同?`,answer:`我认为这一切都是取决于我对于工作的态度吧。我一直都坚信态度可以决定一切。我认为只要你能够积极主动地去面对工作，那么面对再大的困难都能找到解决的方法。另外，我是一个目标性很强的人。事实上，人力资源管理的工作很难在短期之内看到成果和业绩，因此，你必须要拥有强大的目标性，才能激励自己去不断完成工作，否则很容易陷入过去的工作状态当中，日积月累，工作也就越堆积越多。`,comment:`这个问题看似简单,其实是很尖锐的,因为如果你说得过于自信的话,会折射出在说同事的缺点;但是如果你过于谦虚的话,又显得做作。所以最好切合实际,说出一些既符合事实又能突显自己优点的特点。`},{id:`q5_7`,chapterId:5,section:`人力资源职位全真题`,text:`你的日常工作覆盖了人力资源管理的方方面面,你本人对什么方面比较感兴趣?`,answer:`就我个人而言,我很喜欢招聘管理工作。我认为招聘是一项非常有意思的工作。首先,作为人力资源部门的成员,要招聘其他部门的职员,就必须了解相关职能工作的内容,了解职能工作所需要的主要知识技能,这不仅是一项挑战,同时我也能从中学习到各种职业的一些知识。其次,我认为在设计招聘流程这一块非常有意思,我们会针对招聘的不同人群和职位要求的不同而设计不同的招聘方式和渠道。最后,通过面试可以接触和了解到不同的人,我认为这也是比较有意思的,我们会针对个性不同的人采取不同的方式来挖掘出对方内心深处的想法,所以很多时候我们会在不经意之间已经对一个人完全了如指掌了。`,comment:`求职者不能只说出自己的兴趣爱好,还要具体说明自己为什么喜欢这类型的工作,这样就不会显得单调,也更令人信服。`},{id:`q5_8`,chapterId:5,section:`人力资源职位全真题`,text:`在未来的几年内, 你对于在人力资源这一行业有什么规划吗?`,answer:`我的目标分为长期目标和短期目标,短期目标是首先在世界500强企业里获得人力资源主管级别的职位,并且在2~3年之内获取升职为人力资源经理的机会。长期目标是希望能通过我不断的努力在将来成为此领域的专业人士。`,comment:`在提及自己的规划时最忌讳的就是好高骛远,而没有计划的求职者也是面试人员不喜欢的,他们会认为求职者得过且过,不会认真对待工作。`},{id:`q5_9`,chapterId:5,section:`销售职位全真题`,text:`在一起来应聘的诸多求职者当中, 你的学校并不是最好的, 请问你认为你有什么理由能够说服我, 你比他们更优秀、更适合这个职位呢?`,answer:`我承认我毕业的学校在全国的排名不是很好,但我认为,一个人适不适合这份工作并不在于他的学校,而是应当看重求职者多方面综合素质,比如学习能力、运用知识的能力以及见识的广博等。我认为在这些方面,我有着很强的能力。比如,在2002年中国杭州西湖博览会上,我有幸通过组委会的筛选成为博览会100名翻译的一员。在一次休息的时候,当时一位外国朋友对我们说道:“want to go to the John's.”这其实是美国的一种口语化的说法,是“我想去洗手间”的意思。但因为当时大家都对美国的口语化英语不是很了解,所以大家还以为他要见一位叫做John的人。当时在我们当中恰好有一位叫做John的人,他正好要跑过去,而我因为平常比较喜欢英语,对口语化的英语也比较了解,所以就解释给大家听。所以,我想一个人的教育背景、学校的好坏往往并不是最重要的,重要的是他在学校里学到了什么,是 否具备运用知识的能力。`,comment:`当求职者在面对这个问题时,切忌在自己的缺点上较真,或是不承认自己的缺点,最理智的做法是提出自己另外的一些优点来弥补自己的这些缺点,甚至可以从另外的一个角度把自己的这些缺点说成是优点。`},{id:`q5_10`,chapterId:5,section:`销售职位全真题`,text:`你的简历上写到你是学习财务管理的, 这是一门技术性较强、专业壁垒也相对比较高的专业, 你放弃它来做销售, 会不会感到遗憾?`,answer:`作为一名应届毕业生,我希望自己的第一份工作充满挑战,这样可以丰富自己的经历,而销售专员这个职位恰恰拥有着这样的特质。因为销售人员会遇到许多各种类型的、不同层面的人,由此可以磨炼自己。或许在开始工作时会遇到很多的挫折,但我相信,虽然选择保险业的销售专员这个职位比我选择自己专业的财务类工作要辛苦,但同时我也得到了更多的锻炼机会,对自己的未来成长也有好处。`,comment:`回答这个问题时,不仅要符合实际,还要表明自己的职业规划,不要让面试人员认为你来是因为找不到专业对口的工作所以才来这里碰运气的。`},{id:`q5_11`,chapterId:5,section:`例题3:请问那你为什么会来应聘这个职位`,text:`我认为你缺乏社会阅历、经验是事实, 但我想知道的是你性格或者能力素质中有哪些是会阻碍你很好地完成销售工作的?`,answer:`我想我的缺点在于我过于执著,因为我是一个坚持不懈,遇到困难反而会迎难而上的人。所以当我遇到一些没有机会的客户时,我可能也会不放弃,这或许会给某些顾客带来一些反感,我会注意这些问题的。`,comment:`当面试人员提及你的缺点时,切忌否定它,而是提出自己其他的优点来弥补自己的这些缺点,甚至可以换个角度来把自己的缺点说成是优点。`},{id:`q5_12`,chapterId:5,section:`例题3:请问那你为什么会来应聘这个职位`,text:`你对销售工作的职责等都有一定的了解,你认为你性格中哪些是最适合销售工作的,能推动你完成销售目标,又有哪些是会阻碍你从事销售工作的?`,answer:`首先,我认为我的优势是我有亲和力,和陌生人能够很快地熟悉起来,并且,我很坚强和乐观,就算在销售过程中遇到挫折,也不会被挫折打倒,我会很快站起来,重新面对问题,渡过难关。这些恰恰都是销售人员所必备的。至于阻碍因素,我想主要在于我缺乏历练和社会阅历,因为我是一个刚毕业的大学生,人际交往经验不多,但是这些也是可以通过时间来完善的。`,comment:`注意了,面试人员是在诱导你说出你的缺点,求职者切忌说自己没有缺点,因为没有人是没有缺点的;但是求职者也切忌坦诚地说出自己的缺点,尤其是那些和职位需求所发生冲突的缺点,这样会让面试人员怀疑你的工作能力。所以最明智的说法是提及到自己的缺点,与此同时又表明自己能克服自己的缺点。`},{id:`q5_13`,chapterId:5,section:`技术职位全真题`,text:`你在大学时有没有参加过跟这份工作性质差不多的兼职?`,answer:`去年,我曾经在一家国际乳品公司的研发部担任实习质量监控员。在那里,我主要从事质量监测的分析、评估与报告,当时领导我的经理对我的工作也比较满意。在此期间,我不仅熟悉了质量监控工作的流程和方法,也大致了解了研发部工作的内容和职责,并进一步培养了自己严谨的工作态度和科学分析的方法。`,comment:`求职者不仅要说出自己的有关工作经验,还要举例说明自己从中所获取的知识,而这些知识又恰恰是此工作岗位所需要的。`},{id:`q5_14`,chapterId:5,section:`技术职位全真题`,text:`你认为在大学里学习到了哪些知识是对现在这份工作十分有利的?`,answer:`首先,从知识的角度来讲,我学到了很多专业的知识;其次,由于我学的是理科,理科的思维方式让我学会了严谨的学习工作态度和周密的逻辑思维能力;另外,在校期间我也参加了不少的社团活动和兼职工作,这些实践经验也让我能把理论知识和实践相结合起来。`,comment:`首先,求职者不能回答学校里所学的知识对现实都是毫无用处的,会显得自己过于自大;其次,也不能全部一一地列举出自己所学到的东西,而是只要列举出一二,并且具体说到自己都从中收获到了什么。`},{id:`q5_15`,chapterId:5,section:`技术职位全真题`,text:`那能否谈谈你的特点,你为什么认为自己适合这份工作?`,answer:`我认为研发部的工作内容不仅仅是对产品配方的改进和创新,同时还包括了对产品受众意见和需求的搜集,以及产品成型后的消费者测试。 而我的优点是,首先我的专业成绩很优秀,由此可见我做研究工作是有一定基础的;其次,我拥有着严谨的工作态度和锐意创新的精神;另外,我在大学中曾有过担任学生干部的经历,这些经历培养了我很强的组织能力和领导能力,对于将来进行消费者调查和产品测试类的工作很有帮助;最后,从我个人角度来讲,我非常喜欢在研发部里面工作的角色。我觉得切身体验科技创新和产品创新给消费者带来的生活品质的改善,这是一件非常有成就感的事情。`,comment:`求职者不仅回答了自己的特点,还说出了自己对工作的理解,以及自己的特点和工作性质需求的相吻合之处,很是令人信服。`},{id:`q5_16`,chapterId:5,section:`技术职位全真题`,text:`我们的工作是需要非常严谨的态度的,你可以举个具体的例子来说明你具有这样的特点吗?`,answer:`我去年曾在实验室协助我的导师帮助一个化工厂设计一个产品的生产工艺。当时我们是根据工厂给我们提供的一些数据来设计的，为了做到万无一失，我主动去工厂抽了一些数据，结果发现工厂提供的数据有相当的误差。于是，我立即向上面汇报这件事情，最后经我的修正后，保证了整个项目的顺利进行，避免了不必要的后期修正。`,comment:`求职者在回答这个问题时,不要只是简单地举个例子,还要说明在自己的帮助之下事情所取得的成果。`},{id:`q5_17`,chapterId:5,section:`市场职位全真题`,text:`你认为你对什么样的工作最得心应手?`,answer:`我很喜欢接受挑战,所以越是复杂困难的工作,我越是愿意接受。面对复杂困难的工作时,我首先会按照事情各个部分的优先度加以划分,然后定下具体的时间表和相关人员,然后按计划进行完成。比如,有一次在学生会工作时,我负责关于中国象棋的宣传活动,我一方面要联系出席嘉宾,一方面要组织人员安排场地,还要进行海报制作的工作。面对错综复杂的工作,我就是通过优先级的排序和制订时间表及跟踪,最后很好地协调相关同学完成了活动。`,comment:`求职者在回答这个问题时,最好是结合自己所应聘的职业的性质需求来回答,如果你所应聘的职位是很强调团队精神的,你就不要回答你喜欢安静、喜欢一个人独自挑战完成工作之类的话。`},{id:`q5_18`,chapterId:5,section:`市场职位全真题`,text:`你认为你最有成就感的一次创意或想法是什么?`,answer:`我记得在大学期间我参与了学校学生会的宣传工作。有一次我发现在学生会中大家的工作比较杂乱，有些事情很多人都在重复做，而有些事情却无人问津，最终导致了工作效率的低下。后来我就推行了项目负责制度，在我的部门里，每件事都有专人负责，由他去负责协调他人共同完成。这样一来，我们的工作就开展得很好。后来我还把这种方法推广到了学生会其他部门。`,comment:`该求职者所举的这个例子不仅具有创意,还很有实施性。而许多求职者在回答有关创意的问题时,经常会犯下的一个错误就是自己所举的例子都只仅有创意而无法实施。`},{id:`q5_19`,chapterId:5,section:`市场职位全真题`,text:`你为什么想从事市场部的工作?`,answer:`首先,我觉得市场部的工作很有挑战性,同时市场部也是公司的核心部门之一,作为部门的成员,可以参与到很多项目,最大限度地发挥自己的能力。同时,我一直对商业抱有浓厚的兴趣,并且我是一个比较勇于创新的人,所以我想选择市场部助理作为我的第一份工作。`,comment:`许多求职者面对类似这样的问题时,都只会回答说“因为自己喜欢”,而该求职者在表明自己的兴趣之外,还将自己的优点结合在了一起,以此来表明自己能够胜任此工作。`},{id:`q5_20`,chapterId:5,section:`市场职位全真题`,text:`你为什么会认为你适合这份工作呢?`,answer:`首先,我对商业有着浓厚的兴趣,并且我有着对商业的兴趣和创新的意识;其次,我的领导力和协调能力很强,而市场部是公司的核心部门,每一个项目的开发都会涉及与许多其他部门的合作,领导力和协调能力恰恰是市场部门所需要的素质。我的简历上也写到,我在大学的时候,就参加了学生超市这样的团体,进行校园的商业活动。在担任学生超市营运部部长期间,我带领超市员工很好地完成了采购和销售计划,并定期组织团体活动,以增强团体的凝聚力,这些经历都会对进入市场部有着很大的帮助。`,comment:`该求职者在回答这个问题时,不仅罗列了自己的优点,还举例进行了说明,很令人信服。`},{id:`q5_21`,chapterId:5,section:`编辑职位全真题`,text:`你为什么要来应聘我们这样的新杂志呢? 回答案例 我是一个很喜欢接受挑战的人,正因为贵杂志是最近新崛起的时尚月刊,所以有更多的困难和挑战,也有更多的机遇。我希望自己能够通过不断的挑战学习到更多的东西,也以此来体现自己的价值。`,answer:``,comment:`求职者的回答要切合实际才能令人信服。比如以上的求职者所说的新刊会遇到更多的困难和挑战，同时也拥有更多的机遇，这都是很符合实际的。`},{id:`q5_22`,chapterId:5,section:`编辑职位全真题`,text:`你认为你相对于其他求职者的优势在哪里?`,answer:`首先,我对读者和市场的需求很敏锐。其实,杂志也是为读者提供一种服务,满足读者的需求,我们所刊登的应该是读者想看的。如果撇开读者的意愿和市场的需要,读者不买我们的杂志,我们的工作也是没有意义的。其次是我有很强的沟通能力。无论是针对上司、下属还是客户,我都能够在了解事实和数据的基础上,站在他人的角度为他人着想,针对不同的人采取不同的沟通方法,以达成有效的沟通。`,comment:`该求职者不仅单纯地说出自己的优势,还说出了自己的观点看法,条理清晰,令人信服。`},{id:`q5_23`,chapterId:5,section:`编辑职位全真题`,text:`你在简历里写到你曾担任过有关生活方面的编辑, 但我们是时尚月刊, 你能够适应吗?`,answer:`我认为我从事过的生活方面的书籍和贵公司的时尚月刊有着一个共同点,那就是我们的针对人群都是年轻人。我之前服务的××周报是一家定位在二三十岁年轻人的都市报,而贵杂志也是针对25岁左右白领女性的时尚月刊,在这点上是十分相似的。另外我的适应能力很强,我认为只要把握住共同点,我相信我很快就能进入工作状态。`,comment:`一般的求职者在面对此问题时,只会单调地强调“自己的适应能力很强”,但是该求职者还举例说明了两份工作的共同点,因而也让面试人员看到了求职者对于工作的了解。`},{id:`q5_24`,chapterId:5,section:`编辑职位全真题`,text:`在简历里,你写到你曾担任过首席生活编辑,那么作为首席生活编辑,你时时刻刻都面临很大的压力和很快的工作节奏,你会如何调节自己呢?`,answer:`我认为许多上班族认为压力很大,其实是来自自己的工作安排不当,当工作发生时,自己自然无从下手,自然而然就感到任务很重、压力很大。因此,只要自己妥善安排自己的工作,让工作井井有条地进行,自己也就能轻松地工作和生活了。 因为我是从事编辑工作, 所以我认为必须保证与其他编辑、客户之间的有效沟通, 保持我们之间的一种融洽的氛围, 这样也能够调节自己的工作压力。`,comment:`该求职者并没有讲到自己是通过业余活动来减轻自己的压力的,而是讲到自己是通过有效的工作来减轻压力的,不仅体现了该求职者的高效办事能力,还体现了该求职者积极乐观向上的心态。`},{id:`q5_25`,chapterId:5,section:`编辑职位全真题`,text:`你认为你做过的最成功的选题是什么?`,answer:`我认为最令我有成就感的一次选题就是“旅游书籍大集合”。因为在做这个选题时我遇到了很多困难，工作量也十分巨大，但我通过不懈的努力，投入了100%的心血和精力，最终克服了重重的困难，取得了广大读者的好评。这个选题在年终时被评为“年度最受读者欢迎的选题”，得到领导的嘉奖。`,comment:`求职者不仅回答出自己最成功的选题是什么,最后还举例说明此选题成功在哪里。而该求职者还讲述了自己为了选出此选题所付出的精力,更能令面试人员信服。`},{id:`q6_微软公司_1`,chapterId:6,section:`微软公司`,text:`例题1:为什么下水道的盖子是圆的?`,answer:``,comment:`来源：微软公司面试`},{id:`q6_IBM_1`,chapterId:6,section:`IBM`,text:`(1) How do you remove the virus with your script? Could you give me some details?

(2) Have you applied for any other companies?

(3) You said IBM is your first choice, why?

(4) What do you think of working overtime?

(5) Why IBM?

(6) Do you have any experience in linux?

(7) How do you check out the memory/CPU that your program uses?

(8) What is LS command, and what is LS—a command?

(9) How do you compile a program with gcc?`,answer:``,comment:`来源：IBM面试`},{id:`q6_IBM_2`,chapterId:6,section:`IBM`,text:`例题1:有一个村子,里面住着50个村民,每个村民都养着一只狗,其中在这50只狗中有些狗是病狗(这种病不会传染)。村民们想把这些病狗找出来。每个村民可以观察其他的49只狗,判断它们是否生病,但是村民不能够看自己的狗,观察后得到的结果也不能交流,也不能通知病狗的主人。主人一旦推算出自家的狗是病狗就必须枪毙了它,而且村民们只有权力枪毙自家的狗。第一天,没有听到枪响。第二天,也没有听到枪响。第三天,传来了一阵枪声。请问,总共有几只病狗?`,answer:``,comment:`来源：IBM面试`},{id:`q6_GE_1`,chapterId:6,section:`GE`,text:`(1)谈谈你所知道的 GE 规范,侧重于你所了解和掌握的。

(2) 谈谈 MVC 架构、控制器和模型之间的关系。

(3)数据库中如何实现对树形结构的存储?

(4)你以前是否用到过多线程？谈谈你对多线程的了解。`,answer:``,comment:`来源：GE面试`},{id:`q6_GE_2`,chapterId:6,section:`GE`,text:`例题:有 13 个球,只有 1 个与其他的球质量不一样,要求用天平称 3 次把这个球找出来。`,answer:``,comment:`来源：GE面试`},{id:`q6_3M_1`,chapterId:6,section:`3M`,text:`(1)你最大的优点/缺点是什么？

(2)你为什么要加入3M公司?

(3)谈一下你的学习或工作经历。

(4)你对薪酬的期望等。`,answer:``,comment:`来源：3M面试`},{id:`q6_3M_2`,chapterId:6,section:`3M`,text:`(1)用英语介绍一下你的家乡。

(2)你有什么样的业余爱好？

(3)你有什么样的职业规划？

(4) 如果在 3M 公司待 15 年,你会成为什么样子?

(5)你是否有其他的问题？`,answer:``,comment:`来源：3M面试`},{id:`q6_Google_1`,chapterId:6,section:`Google`,text:`(1)下面哪项不是链表优于数组的特点?
A. 方便删除 B. 方便插入 C. 长度可变 D. 存储空间小

(2) 计算 $\\mathrm{T}(\\mathbf{n}) = 25\\mathrm{T}(\\mathbf{n} / 5) + \\mathbf{n}'2$ 的时间复杂度。

(3) n 个顶点、m 条边的全连通图, 至少去掉几条边才能构成一棵树?

(4) 正则表达式(01 1 10 1 1001 1 0110) × 与下列哪个表达式一样?
A. (0 1 1) × B. (01 1 01) × C. (01 1 10) ×
D. (11 j 01) × E. (01 1 1) ×

(5)如何减少换页错误?
A. 进程倾向于占用 CPU
B. 访问局部性(locality of reference)满足进程要求
C. 进程倾向于占用 1/0
D. 使用基于最短剩余时间(shortest remaining time)的调度机制
E. 减少页大小`,answer:``,comment:`来源：Google面试`},{id:`q6_Google_2`,chapterId:6,section:`Google`,text:`(1)你所做过的项目中,哪个项目最具有挑战性?

(2) struct 和 class 的区别?

(3)有100阶楼梯,一个人从底往上爬,每次爬1阶或2阶,请编个算法说明一共多少种走法?

(4)你要如何实现类似 Google 的拼写检查(即纠正用户输入关键字中的错误单词)?

(5) 如果进入 Google 公司, 让你自由地选择一个课题, 你会做什么方面的?`,answer:``,comment:`来源：Google面试`},{id:`q6_Google_3`,chapterId:6,section:`Google`,text:`(1)一辆学校班车里面能装多少个高尔夫球?

(2)你被缩小到只有硬币厚度那么高(不是压扁,是按比例缩小),然后被扔到一个空的玻璃搅拌器中,搅拌刀片一分钟后就开始转动,你怎么办?

(3) 要是让你清洗整个西雅图的所有窗户,你会收取多少费用?

(4)你要向你8岁的侄子解释什么是数据库,请用三句话完成。

(5)你认为谷歌在中国如何才能打败百度？`,answer:``,comment:`来源：Google面试`},{id:`q6_Google_4`,chapterId:6,section:`Google`,text:`例题1:假设你缩小成镍电池那么大,但质量和密度都没变,然后你被扔到一个空的玻璃制搅拌器里,搅拌器的刀片将会在60秒内开始旋转,这时你会做什么?

例题 2:你需要从 A 地去 B 地,但你不知道能不能到,这时该怎么办?

例题 3: 好比你有一个衣橱, 里面塞满了各种衬衫, 你会怎么整理这些衬衫, 好让你以后找衬衫的时候容易些?

例题4:有个小镇有100对夫妇,每个丈夫都在欺骗他的妻子,妻子们都无法识破自己丈夫的谎言,但是她们却能知道其他任何一个男人是否在撒谎。镇上的法律规定不准通奸,妻子一旦证明丈夫不忠就应该立刻杀死他,镇上所有妇女都必须严格遵守这项法律。有一天,镇上的女王宣布,至少有一个丈夫是不忠的。这是怎么发生的呢?

例题5:在一个重男轻女的国家里,每个家庭都想生男孩,如果他们生的孩子是女孩,就再生一个,直到生下的是男孩为止。这样的国家,男女比例会是多少?

例题6:如果在高速公路上30分钟内到一辆车开过的概率是0.95,那么在10分钟内看到一辆车开过的概率是多少?(假设为常概率条件下)

例题 7: 如果你看到钟的时间是 3:15, 那一刻时针和分针的夹角是多少? (肯定不是 $0^{\\circ}$ !)

例题8:四个人晚上要穿过一座索桥回到他们的营地,可惜他们手上只有一支只能再坚持17分钟的手电筒。通过索桥必须要拿着手电,而且索桥每次只能撑得起两个人的分量。这四个人过索桥的速度都不一样,第一个走过索桥需要1分钟,第二个2分钟,第三个5分钟,最慢的那个要10分钟。他们怎样才能在17分钟内全部走过索桥?

例题9:你和朋友参加聚会,包括你们两人在内一共有10个人在场。你朋友想跟你打赌,说这里每有一个人生日和你相同,你就给他1元,每有一个人生日和你不同,他给你2元。你会接受吗?

例题 10: 全世界有多少个钢琴调音师?

例题 11:你有 8 个一样大小的球,其中 7 个的重量是一样的,另一个比

较重。怎样能够用天平仅称两次将那个重一些的球找出来。

例题 12:有 5 个海盗,按照等级从 5 到 1 排列。最大的海盗有权提议他们如何分享 100 枚金币。但其他人要对此表决,如果多数反对,那他就会被杀死。他应该提出怎样的方案,既让自己拿到尽可能多的金币又不会被杀死?（提示:有一个海盗能拿到 98% 的金币）

例题 13:你是如何牺牲个人,使得团队获胜的。`,answer:``,comment:`来源：Google面试`},{id:`q6_沃尔玛_1`,chapterId:6,section:`沃尔玛`,text:`(1)请作一下自我介绍。

(2)介绍一下你以前的工作。

(3)你为什么要来沃尔玛?

(4) 说说你有哪些弱点。

(5) Introduce your first job.

(6) Why did you leave the company?

(7) How do you think you are qualified for this position?

(8) Your expected salary.`,answer:``,comment:`来源：沃尔玛面试`},{id:`q6_沃尔玛_2`,chapterId:6,section:`沃尔玛`,text:`(1)你的履历看起来不错,你在原来公司做得很好,为什么要离开呢?

(2)你对我们有什么了解？

(3)你以前主要的工作职责是什么？

(4)你过去的工作中,最成功的事情是什么?

(5)你如何评价自己过去的职业生涯？

(6)如果来到我们公司,你的上司交给你一项任务,这项任务你以前从来没有接触过,这时候你该怎么办?

(7) How dou you manage your underlings?

(8) What are your main merits?

(9) What company do you want to work for?`,answer:``,comment:`来源：沃尔玛面试`},{id:`q6_沃尔玛_3`,chapterId:6,section:`沃尔玛`,text:`(1)请谈谈你对这个职位的理解。

(2)如果你被录用了,请问你将如何开展新工作?

(3)你的客户多次提出一些不合理的要求,你怎么处理?

(4)请告诉我,为什么你是这个职位最合适的人选?

(5)你如何进行内部沟通？部门与部门之间的冲突，你如何处理？

(6)我可以打这个电话向你的上司和总经理核实你的工作情况吗?

(7)你还有什么问题需要问我的吗？`,answer:``,comment:`来源：沃尔玛面试`},{id:`q6_沃尔玛_4`,chapterId:6,section:`沃尔玛`,text:`例题 1: 给你一个 3 升的杯子和一个 5 升的(杯子是没有刻度的), 要你取 4 升水来(水可以无限取), 请问该如何操作。`,answer:``,comment:`来源：沃尔玛面试`},{id:`q6_家乐福_1`,chapterId:6,section:`家乐福`,text:`例题 1:你到食堂去吃饭,但是忽然发现前面有人插队,你会怎么办?

例题 2: 如果一个无理取闹的顾客在卖场中大吵大闹, 并阻止其他顾客选购商品, 你会怎么处理?

例题 3: 假如你在家里请客的时候, 等到客人来了之后, 你才发现某品牌的红酒喝完了,你会怎么做?有三个选择:第一,赶紧去专卖店花高价买回同一品牌的红酒;第二,赶紧去大卖场,花上一个小时排队买回同一品牌红酒;第三,赶紧去附近的便利店买其他品牌的红酒替代。你会如何选择?

例题 4:你认为家乐福应该如何和“麦德龙”、“中百”竞争?

例题 5: 如果前任店长走之后, 你和其他四位同事同时竞争这个职位, 你如何在最短的时间内超过他们?`,answer:``,comment:`来源：家乐福面试`},{id:`q6_壳牌石油_1`,chapterId:6,section:`壳牌石油`,text:`例题1:用五个字概括同班同学对你的评价。他们为什么这么评价你?

例题 2: 对你的新工作你如何学以致用?

例题 3:你喜爱的运动是什么?

例题 4:你对培训的概念是什么?

例题 5: 描述你独创的一项新活动、事件或机会, 并说明你在其中的作用。

例题6:你对成功的理解是什么?

例题 7:你对将来的计划是什么?

例题 8:你如何安排你的业余生活?

例题 9:请给出选择该职业的原因。

例题 10: 如果你与上司或同事合不来你会怎么做?

例题 11:你的生活观是什么?

例题 12:你将如何拓宽国外产品在中国的销路？最重要的策略是什么？

例题 13: 清楚简洁地说明你在过去工作和活动中的职责。

例题 14: 你在大学中是如何选择科目的?

例题 15: 谈谈你对所经历的特别的问题和挑战的解决方法, 你是如何实现你的解决方法的?

例题 16:你对未来 5 年你的工作如何看待?

例题 17: 在大学你最好的学科是什么?

例题 18: 在大学你最喜欢的学科是什么,为什么?

例题 19: 在大学你本可以学得更好吗?

例题 20:你的兴趣是什么?

例题 21:你的优缺点各是什么?

例题 22:你有否应聘其他公司?

例题 23:你在此职业上希望有什么收获?

例题 24:你怎样贯彻你的思想?

例题 25: 在壳牌, 我们经常在一种富有挑战性的环境中工作, 并会竭尽全力实现自己的目标。请描述你最突出的非学业成就并着重叙述为实现目

标而采用的方法。

例题 26: 壳牌是一个多种人才的聚合体, 很多时候组织中会有不同想法。所以接纳不同、创新沟通、达成共识、协力推进是非常重要的。请描述一个运用你的说服能力和协调能力而取得成功的事例。

例题 27:能源业务提供了一个日益变化的商务环境,我们的创新能力是保持竞争优势的关键。请描述由你发起的一项创新并叙述是怎样实现的。

例题 28: 由于我们所从事业务的复杂性,逻辑思维能力和分析能力是非常重要的。为帮助我们评估这些能力,请全面地分析环境保护所面临的挑战及其未来的发展趋势。(请陈述你个人的分析,我们并不要求你对这个领域进行专门研究)

例题 29: 我们假定你是壳牌公司零售业务部门业务发展经理。作为零售连锁业务策略的一部分, 公司计划开设一家便利超市。有两位业主(甲和乙)分别向你提供了可供租赁的一块场地。其中, 甲的场地所处位置人流量较大, 但要价较高; 乙的场地所处位置人流量较小, 但要价较低。

例题 30:你比较关注哪些妇女问题?

例题 31: 如果你有机会向国家主席提建议来改善中国妇女状况,你会提哪些建议?

例题 32: 计算机到底有什么好处?

例题 33:有什么坏处?

例题 34: 如何对付这些坏处?

例题 35: 计算机在未来的 10 年有什么新用途?

例题 36: 如何在中国推进计算机教育?

例题 37: 如何说服中国政府大规模采用计算机系统?

例题 38: 计算机对政府有什么用?`,answer:``,comment:`来源：壳牌石油面试`},{id:`q6_雀巢_1`,chapterId:6,section:`雀巢`,text:`(1)一个球掉进一根直径比球略大的钢管里,怎么才能取出来?提供的物品包括锯子、网球、一罐蜂蜜、一瓶未打开的红酒、一个起瓶器、一瓶软饮料、卫生纸、一根绳子、打印纸、一个软塑料帘子、两打鸡蛋。

(2)你为什么选择雀巢公司？

(3)介绍一下你的实习经历?

(4)评价一下你自己具有哪些优点和缺点？

(5)为什么说你是这个职位最合适的人选?

(6)宠物食品的消费者是谁?

(7)请列举出雀巢旗下的10个品牌。

(8)一个乒乓球放进一个口径比球略大的长筒里,长筒高30厘米,给你开瓶器、卫生纸、书写纸、网球、一团线、一瓶没开的酒、一副眼镜、钢笔、气球、蜂蜜等十几种工具,想出尽可能多的办法,在不把球和长筒弄坏的前提下把球弄出来。`,answer:``,comment:`来源：雀巢面试`},{id:`q6_花旗_1`,chapterId:6,section:`花旗`,text:`(1)你做过的最后悔的事情是什么?

(2)你理想的工作是什么？标准是什么？

(3)有没有读过有关花旗的新闻或文章?`,answer:``,comment:`来源：花旗面试`},{id:`q6_花旗_2`,chapterId:6,section:`花旗`,text:`(1)你认为自己最大的优点是什么？

(2)谈谈你对花旗的认识?

(3)你如何看待花旗要成为世界上最受尊重的金融机构这一愿景?

(4) 如果花旗拒绝了你, 你该怎么办?`,answer:``,comment:`来源：花旗面试`},{id:`q6_汇丰_1`,chapterId:6,section:`汇丰`,text:`(1) 如果经理生病了, 而你作为他的助手, 要在两个小时内看一叠材料, 把事情按轻重缓急排个顺序。

(2)你为什么要选择 HSBC?

(3)你周围的人一般都如何评价你?

(4)除了学业以外,你认为你最大的成就是什么?为什么?

(5)你认为你申请该职位有什么优势？

(6) 当在小组讨论中出现了意见不同的情况,你会如何处理?`,answer:``,comment:`来源：汇丰面试`},{id:`q6_宝洁_1`,chapterId:6,section:`宝洁`,text:`(1) Describe all instance where you're your sights on a high/demanding goal and saw it through completion.

举例说明,你如何制订了一个很高的目标,并且最终实现了它。

(2) Summarize a situation where you took the initiative to get others going on an important task or issue and played a leading role to achieve the results you wanted.

请举例说明你在一项团队活动中如何采取主动性,并且起到领导者的作用,最终获得你所希望的结果。

(3) Describe a situation where you had to seek out relevant information de-`,answer:``,comment:`来源：宝洁面试`}],tips:[{id:`tip_1`,source:`IBM`,category:`名企支招`,content:`IBM 中国公司人力资源部总监李先生

在第一轮面试中,我们首先拒绝的是那些穿着以及言谈举止不合时宜的求职者,比如穿拖鞋、牛仔裤,以及说话带脏字和颠三倒四、说话不着边际的求职者。如果一个求职者连话都说不清楚,我们会认为他的思维混乱、不清晰。总之,我们的基本原则是,我们希望来IBM的人,首先要有进取心,有工作热忱,对事物有积极的态度。其次要有团队精神。

其实,面谈是门艺术,我记得我曾经面试过一个非常优秀的学生,我们开始谈得也很不错,后来当我问他“你为什么考 GRE”时,他说他想出国,而在出国之前先找一个大公司干一段时间,会有利于出国。他说得很实在、很诚实,但我最终还是没有聘用他。因为对于他来说,我们公司就是他的一个跳板。我们辛辛苦苦培训了他,而他还没怎么为公司作点贡献就走了,这对于我们来说太得不偿失了。如果当时他是这么回答的话:我想出国之前先在一个公司好好干几年,积累一些经验,对我以后学习也有帮助,就是另一回事。

所以说,虽然我们坚决不要说谎的人,但这并不等于只要应聘者实话实说就够了,其实表达是需要一些技巧的。`},{id:`tip_2`,source:`GE`,category:`名企支招`,content:`原 GE(中国)人力资源总监韩女士

GE 会为大学生提供一定的实习岗位,而这个实习的过程当中,我们会考察你是不是我们所需要的人。我们不仅会考察你的工作能力,尤其是会考察你的人品,而要考察一个人的人品,就是要多加注意一些细节的问题。比如很多学生就不是很重视细小的事情。

有些人因为刚到实习单位, 不会用传真机, 但又不好意思问, 其实不会用传真机是很正常的事情, 但是或许是心里放不开, 或许是怕别人瞧不起自己, 就是不好意思问, 这就显得很不正常了, 我们会因此而觉得你不够谦虚或是不够大方。其实, 在实习单位, 很多事情我们不懂就要请教, 这不仅显得我们谦虚好学, 更重要的是, 很多时候, 我们要善于利用资源, 原本来公司实习也是一个学习的过程, 而最会利用资源的学生也是最聪明的。

当然,有些学生会认为发传真是一件小事情,不屑于去学,不会也就不会了,没在意。但是也就是他的这种自大、不好学最容易给公司留下差劲的印象。在 GE,很多小事都是需要自己去完成的,一个人做三四个人的事情是再正常不过的了。比如我们做人力资源总监的,也要自己订机票、贴发票,更何况是一位实习生呢?因此,从一件小事、一个小细节当中我们就可以考察一个人能不能用。实习生到了工作单位后,我们的负责人一般都会先分配一点工作给他做,其中就包括了复印、打印这样的小事情。或许对于那些实习生来说,这些都是些小事情,但是对我们来说,这些小事情一点都不简单,利用小事正是一个人创品牌的时机。

在 GE 工作,我最深刻的感受就是你永远都是年轻的,跟年轻人一起工作的感觉非常好。对于我来说,找工作的目的不是为了升官发财,而是要找到自己适合的、满意的、能让自己身心愉快的工作。而在 GE,和这么多朝气蓬勃的年轻人在一起,更加激发了我学习的欲望,因为我只有不断地更新自己的知识,才能生存下去。

另外, GE 有网上招聘。求职者可以把自己的简历投到 GE 网站上, 大家可以通过这个方式来向 GE 发送求职信, 这是用得比较多的一种方式。此外, GE 的许多新员工都是通过在实习生当中挑选出来的, 所以应届生可以经常关注 GE 网站上实习生招募的启事, 一般是在上半年, 如果你做得好的话, 公司会让你下半年继续, 同时还有很多的培训项目提供给新人。`},{id:`tip_3`,source:`家乐福`,category:`名企支招`,content:`家乐福中西南区人力资源部主管祝女士

我觉得求职者大概可以分为四类:狂妄自大型、过分谦虚型、如实交代型、略带技巧型。我个人比较欣赏略带技巧型的面试者。记得我曾面试过两个女孩,那次我们人力资源部要招聘一位英语培训师。两个女孩当中,一个是学人力资源的,英语不错,专业背景又比较吻合;另一个是英语专业出身,但不知能否适应人力资源工作。

面试时,那个英语专业的女孩似乎看出了我的犹豫,马上主动上前自我介绍:“我是英语专业毕业的,相信我绝对更专业。”就在那一瞬间,我心中的天平开始倾斜。事实证明,这位女孩子的确很优秀,不到一年时间就晋升为部门主管。

另外,我们一般对于那些在面试时特别关心薪水的求职者不是很有好感。零售业工作比较辛苦,我们公司不少管理人员都是从基层做起的。我们的薪资制度是只要员工有热情的工作态度、良好的沟通能力,都有机会获得提升。而待遇其实是与个人能力紧密挂钩的,只要你有足够的能力就不用过于担心薪资,那些在面试时过多地要求薪资的求职者反倒会让我对他的工作能力产生质疑。

不同的公司会对求职者有不同的要求,最重要的是能迅速理解并认同用人单位的企业文化和行业特点。在面试中,我们更看好穿西服、打领带、指甲整齐、面带微笑的求职者。作为零售企业的员工,自己都不会装扮,如何使商品达到最佳的视觉效果呢?`},{id:`tip_4`,source:`花旗`,category:`名企支招`,content:`花旗中国区人事部门招聘经理于女士

我们可以作一个假设,如果你的简历是一个产品,而人事部的专业是你的客户的话,那你要记住一点,你的客户正在做一份非常辛苦的工作。她在看你的简历的时候,还有上百份的简历在等着她。通常的话,她只会在你的简历上停留8秒钟左右,她在你的简历上停留的时间越长,你被挑出的可能性就越大!那么如何让人事人员在我们的简历上停留的时间尽可能地长呢?

换位思考的思维方式在任何时候都是解决问题的首要考虑！假如我们自己已经正坐到10点，还有上百份的简历等着看的状态下，你会选自己的简历吗？你会给你的简历打多少分？然后再去改进你的简历。当我们换位思考之后，我们就知道了我们会喜欢看到哪种类型的简历，我们就会写出哪种类型的简历。

(1) 求职目标明确的简历。宁缺毋滥是我的原则。

(2) 一页纸的简历。在简历写作中, 推敲你的措辞, 围绕你的目标来写, 不要什么都写。

(3)让我感觉舒服的简历。这个要求较高,从字体到版面布局,从纸张到写作,我希望看到舒心的简历。`},{id:`tip_5`,source:`百事`,category:`名企支招`,content:`广州百事招聘工作负责人麦先生

求职者在找工作时,首先不要盲目地乱投简历,而是要先学会了解自己、分析自己,明确自己的兴趣爱好和优缺点,然后有意识地去选择适合自己或是感兴趣的工作。

如果你只是一味地乱投简历的话,成功就如同大海捞针一般渺茫,因为每一家企业看到你的简历都会认为你不专业,毕竟你的简历不是针对此企业或此岗位所写的。再说,即使你十分幸运地找到了工作,也很有可能因为能力或兴趣问题而很快失去这份工作。

另外,在面试时不要包装自己,而是要把你最真实的一面展示给面试者。只要你在面试前做好充分的准备工作,了解你所应聘职位的工作内容和要求、公司情况等,你的回答就不至于出错得过于离谱。

在面试当中,我们经常会看到有不少年轻人在刚开始工作的前几年里频繁更换工作岗位,甚至还很自豪地告诉旁人“自己又成功地换了一份工作了”、“我觉得旧公司没东西学,老板只让我做一些简单的工作,大材小用”、“这份工作太辛苦了”……实际上,这些人也在频繁地换工作当中什么工作技能都没有学到,正如三天打鱼两天晒网一样,今后较难有好的发展。另外,这些人也会让人感觉不成熟,并且很浮躁,很难得到用人单位的青睐,甚至失去很多面试的机会。`},{id:`tip_6`,source:`汇丰`,category:`名企支招`,content:`汇丰中国总部人力资源部经理张女士

我们在招聘员工时,我们的目的是要选择最适合我们的人才,而不是最优秀的人才,但是什么样的人才是最适合我们的呢?我们首先考虑的会是他的诚信度。不管我们所招聘的是什么职位的员工,诚信度都是最为重要的!

其次,我们也很重视员工待人处世的能力,对外界环境的感知能力等方面。

另外,我们还要考察求职者的是服务意识。众所周知,银行是一个服务性行业,不仅前线员工需要每天直接面对客户,乃至后台的操作部门,比如supporting department,我们大家的服务对象全都是全球的客户,因此,无论你是应聘哪个岗位的,我们都会要求你要本着服务至上、客户至上的态度来完成工作。`},{id:`tip_7`,source:`基本素质`,category:`章节导读`,content:`或许有人会说在工作当中是不需要人品的考核的,既然是工作,只要拥有工作能力,能把工作做好即可,至于个人的人品又与公司何干呢?殊不知,个人的人品是直接影响了此人的做事方式的,如果是一个人品不正的人,在做事之时就难免会产生私心,就很难顾全大局,而任何一家企业都不希望因一个员工的不合作而影响了整体团队的效率。`},{id:`tip_8`,source:`基本素质`,category:`章节导读`,content:`或许有人会说责任心只体现在家庭当中,其实工作当中更需要责任心,一个拥有责任心的人,不仅会全力以赴地把自己分内的事情做完,更会在事情遇到障碍时承担起不利的后果,总结经验,继续去克服困难。而一个没有责任心的员工,不但不能把分内的工作做完,对工作偷工减料,还会逃避责任,不面对困难,使得工作进程停滞不前。`},{id:`tip_9`,source:`基本素质`,category:`章节导读`,content:`敬业和责任有着相同之处,又有着稍许的区别。一个敬业的员工是不仅能够尽心尽责地把自己分内的工作做好,还能下意识地义务去帮助他人做一些分外的事情。一个拥有着敬业精神的员工，不仅把工作当做工作来做，还把工作当做事业来做，不仅把工作当做为他人打工，而且把工作看做是为自己做事！`},{id:`tip_10`,source:`基本素质`,category:`章节导读`,content:`或许有些人会认为自信是个人的事情,与企业无关。殊不知,一个人的自信与否是能直接影响到他的工作效率的。一个自信的员工,无论面对着多么困难的工作,都能相信自己的能力,相信自己必定能完成它,有着这股信念,他就会全力以赴去克服种种困难。反之,一个没有自信的员工,只要稍微遇到一些工作中的困难,就会唉声叹气,不知所措。`},{id:`tip_11`,source:`基本素质`,category:`章节导读`,content:`或许你会认为忠诚仅仅只是诚实的意思,忠诚与否就是会否偷拿公司的东西。其实,忠诚的含义并非仅仅如此,除了含有诚实正直之意外,切勿忘了“忠诚”的“忠”字,即是代表对企业的忠心!对企业忠心,即是能把企业当做自己的家来看待,一切都以大局为主,而不会为了私人利益而出卖企业的集体利益,或是因个人的爱恨而使得企业遭到严重的损失。`},{id:`tip_12`,source:`基本素质`,category:`章节导读`,content:`正直不仅仅指的是为人诚实可靠,更含有敢作敢当、不畏强势的意思。一个正直的员工,是能够有着勇气来坚持自己的信念,坚持把事情做好,在遇到障碍的时候,也能够义无反顾,坚持自己所认为是正确的事情,而反对那些错误的事情,能够坚持正途,还能勇于反对强势。`},{id:`tip_13`,source:`智商测试`,category:`章节导读`,content:`推理能力就是利用已知信息和已掌握的知识,通过分析、判断、归纳和总结等方法,得出结论,找到规律,抓住事物之间的关系,预测出事件的发展趋势,最终找到解决问题的途径和方法。`},{id:`tip_14`,source:`智商测试`,category:`章节导读`,content:`一个人的反应能力指的是此人的大脑从接受信息、储存信息到分解信息，以至最后对此作出恰当的反应。任何一家企业都想招聘到拥有较强的反应能力的员工，此类员工心思细腻，头脑灵活，反应灵敏，能应对紧急事件，为企业带来强有力的、出乎意料的收获。 反应能力是一个人大脑接受信息、储存信息、计算信息再到发出指令的过程。因此，从一个人反应的快慢就可以看出其思维水平和相关阅历的程度。`},{id:`tip_15`,source:`智商测试`,category:`章节导读`,content:`分析能力即是对已知的信息进行分析总结,得出规律,最终作出判断。任何一家企业都想招聘具有分析能力的员工,此类员工能够有效地利用已知信息,具有敏锐的目光,拥有独到的见解,不仅能提高团队的工作效率,还能够为企业提供灵感,开拓道路。`},{id:`tip_16`,source:`智商测试`,category:`章节导读`,content:`从数学的水平能力中,可以看到对方的智力水平、计算能力以及逻辑思维能力,因此,考察求职者的数学能力也是500强企业不可或缺的一个环节,甚至可以说,数学能力在很大程度上决定了求职者能否成功进入世界500强企业。`},{id:`tip_17`,source:`智商测试`,category:`章节导读`,content:`员工的创造能力指的是一个员工从已知的信息和知识当中获得灵感，从而产生了某些新奇、独特的想法，公司可以将这些想法实施化，最终生产出具有价值的产品。因此，一个具有创造能力的员工，往往能给公司带来更多的灵感，也能带动公司的创新精神。`},{id:`tip_18`,source:`智商测试`,category:`章节导读`,content:`思维能力就是我们看问题、思考问题的方式,思维能力强的人看问题就会看得透彻深入,分析市场也能分析得全面周到、切中要点,最终能作出明确的判断。因而,企业自然希望能招入一些思维能力强的员工。`},{id:`tip_19`,source:`智商测试`,category:`章节导读`,content:`逻辑分析能力是世界500企业对员工的一个重要的考察方面。`},{id:`tip_20`,source:`智商测试`,category:`章节导读`,content:`具备较强的记忆能力是世界500强企业对其员工的基本要求之一。`},{id:`tip_21`,source:`工作能力`,category:`章节导读`,content:`或许你会认为你应聘的只是普通职业职位,不需要拥有领导能力,但是即便是普通职位,企业也希望你能拥有着号召力和说服别人的能力,更何况,企业都希望能拥有着积极上进的员工,希望拥有着具有领导潜能的员工,以便以后能从中提取出优秀的经理人来。`},{id:`tip_22`,source:`工作能力`,category:`章节导读`,content:`企业是一个集体的团队,而这个团队是由诸多性格不一的人组成的,如果大家都只是闭门造车、不互相沟通的话,只会造成 $1 + 1 < 2$ 的局面,因为或许你现在所从事的事情,或许别人也正在执行,如果互不透风的话,就会造成浪费人员资源,同样,或许另外一个部门没有完全理解你的意思,把事情办成了另外一样,就会面临返工的结果。种种的这些都会严重浪费企业的资源,影响企业的运营。`},{id:`tip_23`,source:`工作能力`,category:`章节导读`,content:`社会在不断进步,人们的要求也在不断提高,在这个快速发展的社会里,如果你只愿意停滞不前的话,最终是会被淘汰的,所谓的不进则退就是如此。所以,一个员工只有有着不断学习的精神,才能跟企业发展的步伐一致,也才能给企业带来更多新鲜的事物和创新的灵感。`},{id:`tip_24`,source:`工作能力`,category:`章节导读`,content:`作为一名白领,每天都会面临着诸多繁冗的事情,如果你没有很好的计划能力的话,只会让这些事情越积越多,以至让这些事情彻底压垮你。但是如果你有着很好的计划能力的话,你就能很有序地把事情分类,按序完成它!所以,作为一名优秀员工,你应该学会去有效地挨个解决问题,而不是让问题积少成多地压倒你!`},{id:`tip_25`,source:`工作能力`,category:`章节导读`,content:`踏入一个新的企业,接触了新的人和新的物,面对着新的企业文化,员工必须以最快的速度适应这个新的环境,才能融合到新的工作运转当中,才能跟得上大家的步伐,如果和新环境格格不入的话,不仅不会给自己的工作带来提升,还会影响到整个集体的效率,给大家带来负担,影响到企业的运转。`},{id:`tip_26`,source:`工作能力`,category:`章节导读`,content:`在任何一家企业里,协作精神都是最为重要的,也只有把 $1 + 1 > 2$ 的合作精神发挥到极致,工作才能达到最大的效率,企业也才能取得最大的效益。只要有一个员工不合作,就成为了团队的一个包袱,严重影响到整体的运转,是典型的“拖后腿”型人物!`},{id:`tip_27`,source:`工作能力`,category:`章节导读`,content:`或许很多人都会认为, 客户服务仅仅是售后服务人员或服务型员工才应有的素质, 但是在当今随着竞争越来越激烈, 客户对产业的要求越来越高, 打造一流的客户服务能力也就成为了企业竞争的新焦点, 所以, 对面试人员有关于客户服务能力的考察也就越来越重视了。`},{id:`tip_28`,source:`工作能力`,category:`章节导读`,content:`随着经济越来越快速,商业也运转得越来越快,工作的效率要求也越来越高,白领的压力也是越来越大,如果员工没有较强的抗压能力,面对这繁重的工作任务,就会产生逃避的心理,不仅使得自己的工作处在停滞的状态,也会影响到企业的整个运转。`},{id:`tip_29`,source:`工作能力`,category:`章节导读`,content:`在这个快速发展的社会里,企业的运转更是一刻不能停,否则会带来严重的后果,但是在企业的运转过程中,肯定会遇到一些出乎意料的障碍和挫折,当问题接踵而至的时候,员工会如何处理?如何处理才能令事情在最短的时间内解决?这是影响工作效率的原因之一。所以解决问题的能力也成为世界500强企业对员工不可忽视的要求。`},{id:`tip_30`,source:`工作能力`,category:`章节导读`,content:`只有提高了个人的工作效率,才能提升团队集体的工作效率,才能为企业带来更多的效益。思科公司董事长约翰·钱伯斯曾说过:一流的企业培育高效能员工;高效能员工造就一流的企业。由此可见,500强企业面试官很重视对求职者工作效率和方法的考查。`},{id:`tip_31`,source:`分类面试`,category:`章节导读`,content:`1. 说明个人优点的全真题 2. 说明个人成就失败的全真题 3. 说明个人发展规划的全真题 4. 说明学历背景的全真题 5. 说明工作经验的全真题 6. 说明相关职位理解的全真题 7. 说明兼职经验的全真题`}],stats:{totalQuestions:288,totalTips:31,byChapter:{1:26,2:134,3:58,4:23,5:25,6:22}}},nr=(e,t)=>t.some(t=>e instanceof t),rr,ir;function ar(){return rr||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function or(){return ir||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var sr=new WeakMap,cr=new WeakMap,lr=new WeakMap;function ur(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(gr(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return lr.set(t,e),t}function dr(e){if(sr.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});sr.set(e,t)}var fr={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return sr.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return gr(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function pr(e){fr=e(fr)}function mr(e){return or().includes(e)?function(...t){return e.apply(_r(this),t),gr(this.request)}:function(...t){return gr(e.apply(_r(this),t))}}function hr(e){return typeof e==`function`?mr(e):(e instanceof IDBTransaction&&dr(e),nr(e,ar())?new Proxy(e,fr):e)}function gr(e){if(e instanceof IDBRequest)return ur(e);if(cr.has(e))return cr.get(e);let t=hr(e);return t!==e&&(cr.set(e,t),lr.set(t,e)),t}var _r=e=>lr.get(e);function vr(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=gr(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(gr(o.result),e.oldVersion,e.newVersion,gr(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var yr=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],br=[`put`,`add`,`delete`,`clear`],xr=new Map;function Sr(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(xr.get(t))return xr.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=br.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||yr.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return xr.set(t,a),a}pr(e=>({...e,get:(t,n,r)=>Sr(t,n)||e.get(t,n,r),has:(t,n)=>!!Sr(t,n)||e.has(t,n)}));var Cr=[`continue`,`continuePrimaryKey`,`advance`],wr={},Tr=new WeakMap,Er=new WeakMap,Dr={get(e,t){if(!Cr.includes(t))return e[t];let n=wr[t];return n||=wr[t]=function(...e){Tr.set(this,Er.get(this)[t](...e))},n}};async function*Or(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,Dr);for(Er.set(n,t),lr.set(n,_r(t));t;)yield n,t=await(Tr.get(n)||t.continue()),Tr.delete(n)}function kr(e,t){return t===Symbol.asyncIterator&&nr(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&nr(e,[IDBIndex,IDBObjectStore])}pr(e=>({...e,get(t,n,r){return kr(t,n)?Or:e.get(t,n,r)},has(t,n){return kr(t,n)||e.has(t,n)}}));var Ar=`interview-app`,jr=1,Mr=null;function Nr(){return Mr||=vr(Ar,jr,{upgrade(e){if(!e.objectStoreNames.contains(`questionStates`)){let t=e.createObjectStore(`questionStates`,{keyPath:`questionId`});t.createIndex(`mastery`,`mastery`),t.createIndex(`inWrongBook`,`inWrongBook`),t.createIndex(`favorited`,`favorited`)}e.objectStoreNames.contains(`practiceRecords`)||e.createObjectStore(`practiceRecords`,{keyPath:`id`,autoIncrement:!0}).createIndex(`questionId`,`questionId`),e.objectStoreNames.contains(`interviewReviews`)||e.createObjectStore(`interviewReviews`,{keyPath:`id`,autoIncrement:!0}),e.objectStoreNames.contains(`settings`)||e.createObjectStore(`settings`,{keyPath:`id`})}}),Mr}async function Pr(){return(await Nr()).getAll(`questionStates`)}async function Fr(e,t){let n=await Nr(),r=await n.get(`questionStates`,e)||{questionId:e,mastery:`unknown`,favorited:!1,inWrongBook:!1,updatedAt:0},i=t===`unknown`||t!==`mastered`&&r.inWrongBook;await n.put(`questionStates`,{...r,mastery:t,inWrongBook:i,updatedAt:Date.now()})}async function Ir(e){let t=await Nr(),n=await t.get(`questionStates`,e)||{questionId:e,mastery:`unknown`,favorited:!1,inWrongBook:!1,updatedAt:0};await t.put(`questionStates`,{...n,favorited:!n.favorited,updatedAt:Date.now()})}async function Lr(e){let t=await Nr(),n=await t.get(`questionStates`,e)||{questionId:e,mastery:`unknown`,favorited:!1,inWrongBook:!1,updatedAt:0};await t.put(`questionStates`,{...n,inWrongBook:!n.inWrongBook,updatedAt:Date.now()})}async function Rr(e,t){await(await Nr()).add(`practiceRecords`,{questionId:e,content:t,createdAt:Date.now()})}async function zr(e){return(await(await Nr()).getAllFromIndex(`practiceRecords`,`questionId`,e)).sort((e,t)=>t.createdAt-e.createdAt)}async function Br(e){await(await Nr()).delete(`practiceRecords`,e)}async function Vr(e,t){await(await Nr()).add(`interviewReviews`,{question:e,myAnswer:t,createdAt:Date.now()})}async function Hr(){return(await(await Nr()).getAll(`interviewReviews`)).sort((e,t)=>t.createdAt-e.createdAt)}async function Ur(e){await(await Nr()).delete(`interviewReviews`,e)}var Wr={id:`settings`,dailyCount:10,lastDailyDate:``,dailyQuestionIds:[]};async function Gr(){return await(await Nr()).get(`settings`,`settings`)||Wr}async function Kr(e){let t=await Nr(),n={...await Gr(),...e,id:`settings`};return await t.put(`settings`,n),n}var qr=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),A=o(((e,t)=>{t.exports=qr()}))(),Jr=tr,Yr=(0,x.createContext)(null);function Xr(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function Zr({children:e}){let[t,n]=(0,x.useState)({}),[r,i]=(0,x.useState)({id:`settings`,dailyCount:10,lastDailyDate:``,dailyQuestionIds:[]}),[a,o]=(0,x.useState)(!0),s=(0,x.useCallback)(async()=>{let e=await Pr(),t={};e.forEach(e=>t[e.questionId]=e),n(t)},[]);(0,x.useEffect)(()=>{(async()=>{let e=await Gr(),t=Xr();if(e.lastDailyDate!==t){let t=await c(e);i(t)}else i(e);await s(),o(!1)})()},[s]);let c=async e=>{let t=e.dailyCount||10,n=await Pr(),r={};n.forEach(e=>r[e.questionId]=e);let i=[],a=[],o=[],s=[];Jr.questions.forEach(e=>{let t=r[e.id];!t||t.mastery===`unknown`?t?i.push(e.id):s.push(e.id):t.mastery===`review`?a.push(e.id):t.mastery===`mastered`&&o.push(e.id)});let c=[...s,...i,...a,...o];for(let e=c.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[c[e],c[t]]=[c[t],c[e]]}let l=c.slice(0,t);return Kr({...e,lastDailyDate:Xr(),dailyQuestionIds:l})},l={book:Jr,states:t,settings:r,loading:a,setMastery:(0,x.useCallback)(async(e,t)=>{await Fr(e,t),await s()},[s]),toggleFavorite:(0,x.useCallback)(async e=>{await Ir(e),await s()},[s]),toggleWrongBook:(0,x.useCallback)(async e=>{await Lr(e),await s()},[s]),refreshStates:s,saveSettings:(0,x.useCallback)(async e=>{let t=await Kr(e);if(e.dailyCount!==void 0&&e.dailyCount!==r.dailyCount){let e=await c(t);i(e)}else i(t)},[r.dailyCount]),regenerateDaily:(0,x.useCallback)(async()=>{let e=await Gr(),t=await c(e);i(t),await s()},[s]),getQuestionById:(0,x.useCallback)(e=>Jr.questions.find(t=>t.id===e),[]),chapterStats:(0,x.useCallback)(e=>{let n=Jr.questions.filter(t=>t.chapterId===e),r=n.length,i=0,a=0,o=0;n.forEach(e=>{let n=t[e.id];!n||n.mastery===`unknown`?o++:n.mastery===`review`?a++:n.mastery===`mastered`&&i++});let s=r>0?Math.round(i/r*100):0;return{total:r,mastered:i,review:a,unknown:o,progress:s}},[t])};return(0,A.jsx)(Yr.Provider,{value:l,children:e})}function Qr(){let e=(0,x.useContext)(Yr);if(!e)throw Error(`useStore must be used within StoreProvider`);return e}var j=e=>({width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`,...e}),$r=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,A.jsx)(`path`,{d:`M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41`})]}),ei=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M4 19.5A2.5 2.5 0 0 1 6.5 17H20`}),(0,A.jsx)(`path`,{d:`M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z`})]}),ti=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M3 12a9 9 0 0 1 15-6.7L21 8`}),(0,A.jsx)(`path`,{d:`M21 3v5h-5`}),(0,A.jsx)(`path`,{d:`M21 12a9 9 0 0 1-15 6.7L3 16`}),(0,A.jsx)(`path`,{d:`M3 21v-5h5`})]}),ni=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2`}),(0,A.jsx)(`circle`,{cx:`12`,cy:`7`,r:`4`})]}),ri=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`}),(0,A.jsx)(`path`,{d:`m21 21-4.35-4.35`})]}),ii=e=>(0,A.jsx)(`svg`,{...j(e),children:(0,A.jsx)(`polygon`,{points:`12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2`})}),ai=e=>(0,A.jsx)(`svg`,{...j({fill:`currentColor`,stroke:`currentColor`,...e}),children:(0,A.jsx)(`polygon`,{points:`12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2`})}),oi=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M22 11.08V12a10 10 0 1 1-5.93-9.14`}),(0,A.jsx)(`polyline`,{points:`22 4 12 14.01 9 11.01`})]}),si=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),(0,A.jsx)(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`})]}),ci=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`line`,{x1:`19`,y1:`12`,x2:`5`,y2:`12`}),(0,A.jsx)(`polyline`,{points:`12 19 5 12 12 5`})]}),li=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`line`,{x1:`12`,y1:`5`,x2:`12`,y2:`19`}),(0,A.jsx)(`line`,{x1:`5`,y1:`12`,x2:`19`,y2:`12`})]}),ui=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`polyline`,{points:`3 6 5 6 21 6`}),(0,A.jsx)(`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`})]}),di=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M9 18h6`}),(0,A.jsx)(`path`,{d:`M10 22h4`}),(0,A.jsx)(`path`,{d:`M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14`})]}),fi=e=>(0,A.jsx)(`svg`,{...j(e),children:(0,A.jsx)(`polyline`,{points:`9 18 15 12 9 6`})}),pi=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z`}),(0,A.jsx)(`line`,{x1:`12`,y1:`9`,x2:`12`,y2:`13`}),(0,A.jsx)(`line`,{x1:`12`,y1:`17`,x2:`12.01`,y2:`17`})]}),mi=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}),(0,A.jsx)(`rect`,{x:`8`,y:`2`,width:`8`,height:`4`,rx:`1`,ry:`1`})]}),hi=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,A.jsx)(`circle`,{cx:`12`,cy:`12`,r:`6`}),(0,A.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`})]}),gi=e=>(0,A.jsxs)(`svg`,{...j(e),children:[(0,A.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,A.jsx)(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),_i=e=>(0,A.jsx)(`svg`,{...j(e),children:(0,A.jsx)(`path`,{d:`M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z`})}),vi=[{to:`/`,label:`每日推荐`,Icon:$r},{to:`/library`,label:`题库`,Icon:ei},{to:`/review`,label:`复盘`,Icon:ti},{to:`/profile`,label:`我的`,Icon:ni}];function yi(){return(0,A.jsx)(`nav`,{className:`fixed bottom-0 left-0 right-0 z-30 flex border-t border-gray-200 bg-white/95 backdrop-blur`,style:{paddingBottom:`var(--safe-bottom)`},children:vi.map(({to:e,label:t,Icon:n})=>(0,A.jsxs)(Ln,{to:e,end:e===`/`,className:({isActive:e})=>`flex flex-1 flex-col items-center gap-1 py-2 text-[11px] transition-colors ${e?`text-primary-600`:`text-gray-400`}`,children:[(0,A.jsx)(n,{width:22,height:22}),(0,A.jsx)(`span`,{children:t})]},e))})}var bi={mastered:{label:`已掌握`,cls:`bg-emerald-50 text-emerald-600`,Icon:oi},review:{label:`待复习`,cls:`bg-amber-50 text-amber-600`,Icon:pi},unknown:{label:`未掌握`,cls:`bg-rose-50 text-rose-500`,Icon:pi}};function xi({question:e,state:t,index:n}){let r=bi[t?.mastery??`unknown`],i=r.Icon,a=[`基本素质`,`智商测试`,`工作能力`,`分类面试`,`职位面试`,`名企面试解析`][e.chapterId-1],[o,s]=(0,x.useState)(!1),c=e.answer&&e.answer.length>0;return(0,A.jsxs)(`div`,{className:`rounded-2xl border border-gray-100 bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`div`,{className:`mb-2 flex items-center gap-2`,children:[n!==void 0&&(0,A.jsxs)(`span`,{className:`text-xs font-medium text-gray-300`,children:[`#`,n+1]}),(0,A.jsx)(`span`,{className:`rounded-full bg-primary-50 px-2 py-0.5 text-[11px] text-primary-600`,children:a}),e.section&&(0,A.jsx)(`span`,{className:`truncate text-[11px] text-gray-400`,children:e.section})]}),(0,A.jsx)(In,{to:`/question/${e.id}`,className:`block active:bg-gray-50`,children:(0,A.jsx)(`p`,{className:`line-clamp-3 text-[15px] leading-relaxed text-gray-800`,children:e.text})}),c&&(0,A.jsxs)(`div`,{className:`mt-2`,children:[(0,A.jsxs)(`button`,{type:`button`,onClick:()=>s(!o),className:`flex w-full items-center justify-between rounded-lg bg-emerald-50/60 px-3 py-1.5 text-[12px] font-medium text-emerald-700 active:bg-emerald-100`,children:[(0,A.jsx)(`span`,{children:o?`收起参考答案`:`查看参考答案`}),(0,A.jsx)(fi,{width:14,height:14,className:`text-emerald-600 transition-transform ${o?`rotate-90`:``}`})]}),o&&(0,A.jsxs)(`div`,{className:`mt-2 space-y-2`,children:[(0,A.jsx)(`p`,{className:`whitespace-pre-line rounded-lg bg-emerald-50/40 p-3 text-[13px] leading-relaxed text-gray-700`,children:e.answer}),e.comment&&(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`mb-1 px-1 text-[11px] text-gray-400`,children:`试题点评`}),(0,A.jsx)(`p`,{className:`whitespace-pre-line rounded-lg bg-amber-50/40 p-3 text-[12px] leading-relaxed text-gray-600`,children:e.comment})]})]})]}),(0,A.jsxs)(`div`,{className:`mt-3 flex items-center justify-between`,children:[(0,A.jsxs)(`span`,{className:`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${r.cls}`,children:[(0,A.jsx)(i,{width:13,height:13}),r.label]}),(0,A.jsx)(`span`,{className:`text-gray-300`,children:t?.favorited?(0,A.jsx)(ai,{width:16,height:16,className:`text-amber-400`}):(0,A.jsx)(ii,{width:16,height:16})})]})]})}function Si(){let{settings:e,states:t,getQuestionById:n,regenerateDaily:r}=Qr(),[i,a]=(0,x.useState)(!1),o=(0,x.useMemo)(()=>e.dailyQuestionIds.map(e=>n(e)).filter(Boolean).map(e=>e),[e.dailyQuestionIds,n]),s=new Date,c=`${s.getMonth()+1}月${s.getDate()}日`,l=[`日`,`一`,`二`,`三`,`四`,`五`,`六`][s.getDay()];return(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4`,style:{paddingTop:`calc(1rem + var(--safe-top))`},children:[(0,A.jsxs)(`div`,{className:`mb-5 flex items-center justify-between`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2 text-sm text-gray-400`,children:[(0,A.jsx)($r,{width:16,height:16,className:`text-amber-400`}),(0,A.jsxs)(`span`,{children:[`星期`,l]}),(0,A.jsx)(`span`,{children:`·`}),(0,A.jsx)(`span`,{children:c})]}),(0,A.jsx)(`h1`,{className:`mt-1 text-2xl font-bold text-gray-900`,children:`今日推荐`})]}),(0,A.jsx)(`button`,{type:`button`,onClick:async()=>{if(!i){a(!0);try{await r()}finally{a(!1)}}},disabled:i,className:`flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600 active:bg-primary-100 disabled:opacity-60`,"aria-label":`换一批`,children:(0,A.jsx)(ti,{width:20,height:20,className:i?`animate-spin`:``})})]}),(0,A.jsxs)(`div`,{className:`mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-4 text-white shadow-md`,children:[(0,A.jsxs)(`p`,{className:`text-sm opacity-90`,children:[`每天 `,e.dailyCount,` 题，优先推送未掌握的题目`]}),(0,A.jsxs)(`p`,{className:`mt-1 text-3xl font-bold`,children:[o.length,` 题`]}),(0,A.jsx)(`p`,{className:`mt-1 text-xs opacity-80`,children:`坚持每日练习，稳步提升面试能力`})]}),(0,A.jsx)(`div`,{className:`space-y-3 pb-4`,children:o.length===0?(0,A.jsx)(`div`,{className:`rounded-2xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-400`,children:`暂无推荐题目，点击右上角刷新`}):o.map((e,n)=>(0,A.jsx)(xi,{question:e,state:t[e.id],index:n},e.id))})]})}var Ci=[`1`,`2`,`3`,`4`,`5`,`6`],wi=[`from-rose-400 to-rose-500`,`from-violet-400 to-violet-500`,`from-sky-400 to-sky-500`,`from-emerald-400 to-emerald-500`,`from-amber-400 to-amber-500`,`from-indigo-400 to-indigo-500`];function Ti(){let{book:e,states:t,chapterStats:n}=Qr(),[r,i]=(0,x.useState)(``),[a,o]=(0,x.useState)(!1),s=(0,x.useMemo)(()=>{if(!r.trim())return[];let t=r.trim().toLowerCase();return e.questions.filter(e=>e.text.toLowerCase().includes(t)).slice(0,50)},[r,e.questions]);return(0,A.jsxs)(`div`,{className:`mx-auto max-w-md`,style:{paddingTop:`var(--safe-top)`},children:[(0,A.jsx)(`div`,{className:`sticky top-0 z-10 bg-[#f5f6f8] px-4 pb-3 pt-3`,children:(0,A.jsxs)(`div`,{className:`flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm ring-1 ring-gray-100`,children:[(0,A.jsx)(ri,{width:18,height:18,className:`text-gray-400`}),(0,A.jsx)(`input`,{value:r,onChange:e=>{i(e.target.value),o(!0)},onFocus:()=>o(!0),placeholder:`搜索题目...`,className:`flex-1 bg-transparent text-[15px] outline-none placeholder:text-gray-400`}),r&&(0,A.jsx)(`button`,{type:`button`,onClick:()=>{i(``)},className:`text-xs text-gray-400`,children:`清除`})]})}),(0,A.jsx)(`div`,{className:`px-4`,children:a&&r.trim()?(0,A.jsxs)(`div`,{className:`pb-4`,children:[(0,A.jsxs)(`p`,{className:`mb-3 text-xs text-gray-400`,children:[`找到 `,s.length,` 道相关题目`]}),s.length===0?(0,A.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-400`,children:[`未找到包含“`,r,`”的题目`]}):(0,A.jsx)(`div`,{className:`space-y-3`,children:s.map(e=>(0,A.jsx)(xi,{question:e,state:t[e.id]},e.id))})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`div`,{className:`mb-4 flex items-center gap-2`,children:[(0,A.jsx)(ei,{width:20,height:20,className:`text-primary-500`}),(0,A.jsx)(`h1`,{className:`text-xl font-bold text-gray-900`,children:`题库`}),(0,A.jsxs)(`span`,{className:`ml-auto text-xs text-gray-400`,children:[`共 `,e.stats.totalQuestions,` 题`]})]}),(0,A.jsx)(`div`,{className:`space-y-3 pb-4`,children:e.chapters.map((e,t)=>{let r=n(e.id);return(0,A.jsx)(In,{to:`/library/${e.id}`,className:`card-tap block overflow-hidden rounded-2xl bg-white shadow-sm active:bg-gray-50`,children:(0,A.jsxs)(`div`,{className:`flex items-stretch`,children:[(0,A.jsx)(`div`,{className:`flex w-16 shrink-0 items-center justify-center bg-gradient-to-br ${wi[t]} text-white`,children:(0,A.jsx)(`span`,{className:`text-2xl font-bold`,children:Ci[t]})}),(0,A.jsxs)(`div`,{className:`flex-1 p-4`,children:[(0,A.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,A.jsxs)(`h2`,{className:`font-semibold text-gray-900`,children:[`第`,e.id,`章 `,e.title]}),(0,A.jsx)(fi,{width:18,height:18,className:`text-gray-300`})]}),(0,A.jsxs)(`p`,{className:`mt-0.5 text-xs text-gray-400`,children:[r.total,` 题`]}),(0,A.jsxs)(`div`,{className:`mt-2 flex items-center gap-2`,children:[(0,A.jsx)(`div`,{className:`h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100`,children:(0,A.jsx)(`div`,{className:`h-full rounded-full bg-emerald-400 transition-all`,style:{width:`${r.progress}%`}})}),(0,A.jsxs)(`span`,{className:`text-[11px] font-medium text-gray-400`,children:[r.progress,`%`]})]})]})]})},e.id)})})]})})]})}function Ei({title:e,subtitle:t,right:n,back:r=!0}){let i=_t();return(0,A.jsxs)(`header`,{className:`sticky top-0 z-20 flex items-center gap-3 border-b border-gray-100 bg-white/95 px-4 py-3 backdrop-blur`,style:{paddingTop:`calc(0.75rem + var(--safe-top))`},children:[r&&(0,A.jsx)(`button`,{type:`button`,onClick:()=>i(-1),className:`-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-gray-600 active:bg-gray-100`,"aria-label":`返回`,children:(0,A.jsx)(ci,{width:22,height:22})}),(0,A.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,A.jsx)(`h1`,{className:`truncate text-lg font-semibold text-gray-900`,children:e}),t&&(0,A.jsx)(`p`,{className:`truncate text-xs text-gray-400`,children:t})]}),n]})}function Di(){let{chapterId:e}=yt(),t=_t(),{book:n,states:r}=Qr(),i=Number(e),a=n.chapters.find(e=>e.id===i);if(!a)return(0,A.jsxs)(`div`,{className:`p-4 text-center text-gray-400`,children:[(0,A.jsx)(`p`,{children:`章节不存在`}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>t(`/library`),className:`mt-2 text-primary-500`,children:`返回题库`})]});let o=n.questions.filter(e=>e.chapterId===i);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`第${a.id}章 ${a.title}`,subtitle:`共 ${o.length} 题`}),(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4 py-4`,children:[a.sections.length>0&&a.id!==6&&(0,A.jsx)(`div`,{className:`mb-4 -mx-4 overflow-x-auto no-scrollbar px-4`,children:(0,A.jsx)(`div`,{className:`flex gap-2`,children:a.sections.map((e,t)=>(0,A.jsx)(`a`,{href:`#sec-${t}`,className:`shrink-0 rounded-full bg-white px-3 py-1.5 text-xs text-gray-600 ring-1 ring-gray-100`,children:e.title},t))})}),a.id===6?(0,A.jsx)(`div`,{className:`space-y-6`,children:a.companies?.map(e=>{let t=o.filter(t=>t.section===e.name);return(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`h2`,{className:`mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700`,children:[(0,A.jsx)(`span`,{className:`h-4 w-1 rounded-full bg-indigo-400`}),e.name]}),e.flow&&(0,A.jsxs)(`details`,{className:`mb-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-600`,children:[(0,A.jsx)(`summary`,{className:`cursor-pointer font-medium text-gray-700`,children:`面试流程与特点`}),(0,A.jsx)(`p`,{className:`mt-2 whitespace-pre-line leading-relaxed`,children:e.flow})]}),t.length>0?(0,A.jsx)(`div`,{className:`space-y-3`,children:t.map((e,t)=>(0,A.jsx)(xi,{question:e,state:r[e.id],index:t},e.id))}):(0,A.jsx)(`p`,{className:`rounded-xl bg-gray-50 p-3 text-xs text-gray-400`,children:`该企业暂无结构化题目，可查看上方面试流程`})]},e.id)})}):(0,A.jsxs)(`div`,{className:`space-y-6`,children:[a.sections.map((e,t)=>{let n=o.filter(t=>t.section===e.title);return n.length===0?null:(0,A.jsxs)(`div`,{id:`sec-${t}`,children:[(0,A.jsxs)(`h2`,{className:`mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700`,children:[(0,A.jsx)(`span`,{className:`h-4 w-1 rounded-full bg-primary-400`}),e.title,(0,A.jsxs)(`span`,{className:`text-xs font-normal text-gray-400`,children:[`(`,n.length,`)`]})]}),e.intro&&(0,A.jsx)(`p`,{className:`mb-2 rounded-xl bg-primary-50/50 p-3 text-xs leading-relaxed text-gray-500`,children:e.intro}),(0,A.jsx)(`div`,{className:`space-y-3`,children:n.map((e,t)=>(0,A.jsx)(xi,{question:e,state:r[e.id],index:t},e.id))})]},t)}),o.filter(e=>!e.section||!a.sections.some(t=>t.title===e.section)).length>0&&(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`h2`,{className:`mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700`,children:[(0,A.jsx)(`span`,{className:`h-4 w-1 rounded-full bg-primary-400`}),`其他题目`]}),(0,A.jsx)(`div`,{className:`space-y-3`,children:o.filter(e=>!e.section||!a.sections.some(t=>t.title===e.section)).map((e,t)=>(0,A.jsx)(xi,{question:e,state:r[e.id],index:t},e.id))})]})]})]})]})}var Oi=[{value:`unknown`,label:`未掌握`,cls:`border-rose-200 bg-rose-50 text-rose-500`,Icon:si},{value:`review`,label:`待复习`,cls:`border-amber-200 bg-amber-50 text-amber-600`,Icon:pi},{value:`mastered`,label:`已掌握`,cls:`border-emerald-200 bg-emerald-50 text-emerald-600`,Icon:oi}];function ki(){let{id:e}=yt(),t=_t(),{book:n,states:r,setMastery:i,toggleFavorite:a}=Qr(),[o,s]=(0,x.useState)(``),[c,l]=(0,x.useState)([]),[u,d]=(0,x.useState)(!1),f=n.questions.find(t=>t.id===e),p=e?r[e]:void 0,m=(0,x.useCallback)(async()=>{if(!e)return;let t=await zr(e);l(t)},[e]);if((0,x.useEffect)(()=>{s(``),d(!1),m()},[e,m]),!f)return(0,A.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-center text-gray-400`,children:[(0,A.jsx)(`p`,{children:`题目不存在`}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>t(-1),className:`mt-2 text-primary-500`,children:`返回`})]});let h=[`基本素质`,`智商测试`,`工作能力`,`分类面试`,`职位面试`,`名企面试解析`][f.chapterId-1],g=p?.mastery??`unknown`,_=async()=>{!o.trim()||!e||(await Rr(e,o.trim()),s(``),await m())},v=async e=>{await Br(e),await m()},y=n.questions.filter(e=>e.chapterId===f.chapterId),b=y.findIndex(e=>e.id===f.id),ee=e=>{let n=y[b+e];n&&t(`/question/${n.id}`)};return(0,A.jsxs)(`div`,{className:`flex h-full flex-col bg-[#f5f6f8]`,children:[(0,A.jsxs)(`header`,{className:`flex items-center gap-2 border-b border-gray-100 bg-white px-3 py-2`,style:{paddingTop:`calc(0.5rem + var(--safe-top))`},children:[(0,A.jsx)(`button`,{type:`button`,onClick:()=>t(-1),className:`flex h-9 w-9 items-center justify-center rounded-full text-gray-600 active:bg-gray-100`,children:(0,A.jsx)(ci,{width:22,height:22})}),(0,A.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,A.jsxs)(`span`,{className:`rounded-full bg-primary-50 px-2 py-0.5 text-[11px] text-primary-600`,children:[`第`,f.chapterId,`章 `,h]})}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>e&&a(e),className:`flex h-9 w-9 items-center justify-center rounded-full active:bg-gray-100`,"aria-label":`收藏`,children:p?.favorited?(0,A.jsx)(ai,{width:22,height:22,className:`text-amber-400`}):(0,A.jsx)(ii,{width:22,height:22,className:`text-gray-400`})})]}),(0,A.jsx)(`div`,{className:`flex-1 overflow-y-auto no-scrollbar`,children:(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4 py-4`,children:[(0,A.jsxs)(`div`,{className:`rounded-2xl bg-white p-4 shadow-sm`,children:[f.section&&(0,A.jsx)(`p`,{className:`mb-2 text-xs text-gray-400`,children:f.section}),(0,A.jsx)(`h1`,{className:`text-[17px] font-semibold leading-relaxed text-gray-900`,children:f.text})]}),(0,A.jsxs)(`div`,{className:`mt-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`div`,{className:`mb-2 flex items-center justify-between`,children:[(0,A.jsx)(`h2`,{className:`text-sm font-semibold text-gray-700`,children:`我的作答`}),(0,A.jsxs)(`span`,{className:`text-xs text-gray-400`,children:[o.length,` 字`]})]}),(0,A.jsx)(`textarea`,{value:o,onChange:e=>s(e.target.value),placeholder:`在此输入你的回答，练习后可保存记录...`,className:`h-32 w-full resize-none rounded-xl bg-gray-50 p-3 text-[15px] leading-relaxed outline-none ring-1 ring-gray-100 focus:ring-primary-300`}),(0,A.jsx)(`button`,{type:`button`,onClick:_,disabled:!o.trim(),className:`mt-3 w-full rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white transition active:bg-primary-600 disabled:bg-gray-200 disabled:text-gray-400`,children:`保存练习记录`})]}),(0,A.jsxs)(`div`,{className:`mt-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsx)(`h2`,{className:`mb-3 text-sm font-semibold text-gray-700`,children:`掌握程度`}),(0,A.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:Oi.map(t=>(0,A.jsxs)(`button`,{type:`button`,onClick:()=>e&&i(e,t.value),className:`flex flex-col items-center gap-1 rounded-xl border-2 py-2.5 transition ${g===t.value?t.cls:`border-gray-100 text-gray-400`}`,children:[(0,A.jsx)(t.Icon,{width:20,height:20}),(0,A.jsx)(`span`,{className:`text-xs font-medium`,children:t.label})]},t.value))}),g===`unknown`&&(0,A.jsx)(`p`,{className:`mt-2 text-center text-[11px] text-rose-400`,children:`已自动加入错题本`})]}),(0,A.jsxs)(`div`,{className:`mt-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`button`,{type:`button`,onClick:()=>d(!u),className:`flex w-full items-center justify-between`,children:[(0,A.jsx)(`h2`,{className:`text-sm font-semibold text-gray-700`,children:`参考答案 / 回答案例`}),(0,A.jsx)(fi,{width:18,height:18,className:`text-gray-400 transition-transform ${u?`rotate-90`:``}`})]}),u&&(0,A.jsxs)(`div`,{className:`mt-3 space-y-3`,children:[(0,A.jsx)(`p`,{className:`rounded-xl bg-emerald-50/60 p-3 text-[14px] leading-relaxed text-gray-700`,children:f.answer}),f.comment&&(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`mb-1 text-xs font-medium text-gray-400`,children:`试题点评`}),(0,A.jsx)(`p`,{className:`rounded-xl bg-amber-50/50 p-3 text-[13px] leading-relaxed text-gray-600`,children:f.comment})]})]})]}),(0,A.jsxs)(`div`,{className:`mt-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`h2`,{className:`mb-3 flex items-center justify-between text-sm font-semibold text-gray-700`,children:[`练习记录`,(0,A.jsxs)(`span`,{className:`text-xs font-normal text-gray-400`,children:[`共 `,c.length,` 条`]})]}),c.length===0?(0,A.jsx)(`p`,{className:`py-4 text-center text-xs text-gray-400`,children:`暂无练习记录，输入回答后保存即可记录`}):(0,A.jsx)(`div`,{className:`space-y-3`,children:c.map(e=>(0,A.jsxs)(`div`,{className:`rounded-xl bg-gray-50 p-3`,children:[(0,A.jsxs)(`div`,{className:`mb-1 flex items-center justify-between`,children:[(0,A.jsx)(`span`,{className:`text-[11px] text-gray-400`,children:new Date(e.createdAt).toLocaleString(`zh-CN`,{month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`})}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>e.id&&v(e.id),className:`text-gray-300 active:text-rose-400`,"aria-label":`删除`,children:(0,A.jsx)(ui,{width:15,height:15})})]}),(0,A.jsx)(`p`,{className:`whitespace-pre-wrap text-[14px] leading-relaxed text-gray-700`,children:e.content})]},e.id))})]}),(0,A.jsx)(`div`,{className:`h-4`})]})}),(0,A.jsxs)(`div`,{className:`flex border-t border-gray-100 bg-white`,style:{paddingBottom:`var(--safe-bottom)`},children:[(0,A.jsxs)(`button`,{type:`button`,onClick:()=>ee(-1),disabled:b<=0,className:`flex flex-1 items-center justify-center gap-1 py-3 text-sm text-gray-600 disabled:text-gray-300`,children:[(0,A.jsx)(fi,{width:18,height:18,className:`rotate-180`}),`上一题`]}),(0,A.jsx)(`div`,{className:`w-px bg-gray-100`}),(0,A.jsxs)(`button`,{type:`button`,onClick:()=>ee(1),disabled:b>=y.length-1,className:`flex flex-1 items-center justify-center gap-1 py-3 text-sm text-primary-600 disabled:text-gray-300`,children:[`下一题`,(0,A.jsx)(fi,{width:18,height:18})]})]})]})}function Ai(){let{states:e,book:t}=Qr(),n=Object.values(e).filter(e=>e.favorited).length,r=Object.values(e).filter(e=>e.mastery===`review`).length,i=[{to:`/review/favorites`,title:`重点收藏夹`,desc:`收藏的重点题目`,count:n,Icon:ii,color:`bg-amber-50 text-amber-500`},{to:`/review/tips`,title:`面试技巧学习`,desc:`名企支招与章节导读卡片`,count:t.tips.length,Icon:di,color:`bg-violet-50 text-violet-500`},{to:`/review/interviews`,title:`真实面试复盘`,desc:`记录面试问题与你的回答`,Icon:_i,color:`bg-emerald-50 text-emerald-500`},{to:`/profile/wrongbook`,title:`错题本`,desc:`未掌握的题目集中复习`,count:r,Icon:mi,color:`bg-rose-50 text-rose-500`}];return(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4`,style:{paddingTop:`calc(1rem + var(--safe-top))`},children:[(0,A.jsx)(`h1`,{className:`mb-1 text-2xl font-bold text-gray-900`,children:`复盘`}),(0,A.jsx)(`p`,{className:`mb-5 text-sm text-gray-400`,children:`收藏重点、学习技巧、记录真实面试`}),(0,A.jsx)(`div`,{className:`space-y-3 pb-4`,children:i.map(e=>(0,A.jsxs)(In,{to:e.to,className:`card-tap flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm active:bg-gray-50`,children:[(0,A.jsx)(`div`,{className:`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${e.color}`,children:(0,A.jsx)(e.Icon,{width:24,height:24})}),(0,A.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`h2`,{className:`font-semibold text-gray-900`,children:e.title}),e.count!==void 0&&e.count>0&&(0,A.jsx)(`span`,{className:`rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-500`,children:e.count})]}),(0,A.jsx)(`p`,{className:`mt-0.5 text-xs text-gray-400`,children:e.desc})]}),(0,A.jsx)(fi,{width:20,height:20,className:`text-gray-300`})]},e.to))})]})}function ji(){let{book:e,states:t}=Qr(),n=e.questions.filter(e=>t[e.id]?.favorited);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`重点收藏夹`,subtitle:`已收藏 ${n.length} 题`}),(0,A.jsx)(`div`,{className:`mx-auto max-w-md px-4 py-4`,children:n.length===0?(0,A.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-gray-200 p-10 text-center`,children:[(0,A.jsx)(`p`,{className:`text-sm text-gray-400`,children:`还没有收藏的题目`}),(0,A.jsx)(`p`,{className:`mt-1 text-xs text-gray-300`,children:`在题目详情页点击星标即可收藏`})]}):(0,A.jsx)(`div`,{className:`space-y-3`,children:n.map((e,n)=>(0,A.jsx)(xi,{question:e,state:t[e.id],index:n},e.id))})})]})}var Mi={名企支招:`bg-violet-50 text-violet-600`,章节导读:`bg-sky-50 text-sky-600`};function Ni(){let{book:e}=Qr(),t=e.tips,[n,r]=(0,x.useState)(0),[i,a]=(0,x.useState)(!1);if(t.length===0)return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`面试技巧学习`}),(0,A.jsx)(`div`,{className:`p-10 text-center text-sm text-gray-400`,children:`暂无技巧卡片`})]});let o=t[n],s=n===t.length-1;return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`面试技巧学习`,subtitle:`${n+1} / ${t.length}`,right:(0,A.jsx)(`span`,{className:`rounded-full bg-gray-100 px-2.5 py-1 text-[11px] text-gray-500`,children:o.category})}),(0,A.jsxs)(`div`,{className:`mx-auto flex max-w-md flex-col px-4 py-6`,style:{minHeight:`calc(100vh - 8rem)`},children:[(0,A.jsx)(`div`,{className:`flip-card relative flex-1 cursor-pointer`,onClick:()=>a(!i),children:(0,A.jsxs)(`div`,{className:`flip-inner relative h-full min-h-[20rem] ${i?`flipped`:``}`,children:[(0,A.jsxs)(`div`,{className:`flip-face absolute inset-0 flex flex-col rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 p-6 text-white shadow-lg`,children:[(0,A.jsxs)(`div`,{className:`mb-4 flex items-center justify-between`,children:[(0,A.jsx)(`div`,{className:`flex h-10 w-10 items-center justify-center rounded-full bg-white/20`,children:(0,A.jsx)(di,{width:22,height:22})}),(0,A.jsx)(`span`,{className:`rounded-full px-2.5 py-1 text-[11px] ${Mi[o.category]||`bg-white/20`}`,children:o.category})]}),(0,A.jsxs)(`div`,{className:`flex flex-1 flex-col justify-center`,children:[(0,A.jsx)(`p`,{className:`text-xs uppercase tracking-wide opacity-70`,children:`来源`}),(0,A.jsx)(`p`,{className:`mb-3 text-lg font-semibold`,children:o.source}),(0,A.jsx)(`p`,{className:`text-[15px] leading-relaxed opacity-95 line-clamp-[8]`,children:o.content})]}),(0,A.jsx)(`p`,{className:`mt-4 text-center text-[11px] opacity-60`,children:`点击卡片查看全文`})]}),(0,A.jsxs)(`div`,{className:`flip-face flip-back absolute inset-0 flex flex-col overflow-y-auto no-scrollbar rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100`,children:[(0,A.jsxs)(`div`,{className:`mb-3 flex items-center gap-2`,children:[(0,A.jsx)(`span`,{className:`rounded-full px-2.5 py-1 text-[11px] ${Mi[o.category]||`bg-gray-100`}`,children:o.category}),(0,A.jsx)(`span`,{className:`text-xs text-gray-400`,children:o.source})]}),(0,A.jsx)(`p`,{className:`whitespace-pre-line text-[14px] leading-relaxed text-gray-700`,children:o.content}),(0,A.jsx)(`p`,{className:`mt-4 text-center text-[11px] text-gray-300`,children:`点击返回`})]})]})}),(0,A.jsxs)(`div`,{className:`mt-6 flex items-center justify-between`,children:[(0,A.jsx)(`button`,{type:`button`,onClick:()=>{a(!1),setTimeout(()=>r(e=>Math.max(e-1,0)),150)},disabled:n===0,className:`flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm disabled:opacity-30 active:bg-gray-50`,children:(0,A.jsx)(fi,{width:22,height:22,className:`rotate-180 text-gray-600`})}),(0,A.jsx)(`div`,{className:`flex items-center gap-1.5`,children:t.map((e,t)=>(0,A.jsx)(`button`,{type:`button`,onClick:()=>{a(!1),setTimeout(()=>r(t),150)},className:`h-1.5 rounded-full transition-all ${t===n?`w-5 bg-primary-500`:`w-1.5 bg-gray-300`}`},t))}),s?(0,A.jsx)(`button`,{type:`button`,onClick:()=>{a(!1),r(0)},className:`flex h-11 w-11 items-center justify-center rounded-full bg-primary-50 text-primary-600 active:bg-primary-100`,children:(0,A.jsx)(fi,{width:22,height:22,className:`rotate-[-90deg]`})}):(0,A.jsx)(`button`,{type:`button`,onClick:()=>{a(!1),setTimeout(()=>r(e=>Math.min(e+1,t.length-1)),150)},className:`flex h-11 w-11 items-center justify-center rounded-full bg-primary-500 text-white shadow-sm active:bg-primary-600`,children:(0,A.jsx)(fi,{width:22,height:22})})]})]})]})}function Pi(){let[e,t]=(0,x.useState)([]),[n,r]=(0,x.useState)(!1),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)(``),c=(0,x.useCallback)(async()=>{t(await Hr())},[]);(0,x.useEffect)(()=>{c()},[c]);let l=async()=>{i.trim()&&(await Vr(i.trim(),o.trim()),a(``),s(``),r(!1),await c())},u=async e=>{await Ur(e),await c()};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`真实面试复盘`,subtitle:`已记录 ${e.length} 条`,right:!n&&(0,A.jsxs)(`button`,{type:`button`,onClick:()=>r(!0),className:`flex h-9 items-center gap-1 rounded-full bg-primary-500 px-3 text-xs font-medium text-white active:bg-primary-600`,children:[(0,A.jsx)(li,{width:16,height:16}),`新增`]})}),(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4 py-4`,children:[n&&(0,A.jsxs)(`div`,{className:`mb-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsx)(`h2`,{className:`mb-3 text-sm font-semibold text-gray-700`,children:`记录一次面试问题`}),(0,A.jsx)(`input`,{value:i,onChange:e=>a(e.target.value),placeholder:`面试中被问到的问题`,className:`mb-3 w-full rounded-xl bg-gray-50 p-3 text-[15px] outline-none ring-1 ring-gray-100 focus:ring-primary-300`}),(0,A.jsx)(`textarea`,{value:o,onChange:e=>s(e.target.value),placeholder:`我当时是怎么回答的（可选）`,className:`h-24 w-full resize-none rounded-xl bg-gray-50 p-3 text-[15px] leading-relaxed outline-none ring-1 ring-gray-100 focus:ring-primary-300`}),(0,A.jsxs)(`div`,{className:`mt-3 flex gap-2`,children:[(0,A.jsx)(`button`,{type:`button`,onClick:()=>{r(!1),a(``),s(``)},className:`flex-1 rounded-xl bg-gray-100 py-2.5 text-sm text-gray-600 active:bg-gray-200`,children:`取消`}),(0,A.jsx)(`button`,{type:`button`,onClick:l,disabled:!i.trim(),className:`flex-1 rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white active:bg-primary-600 disabled:bg-gray-200`,children:`保存`})]})]}),e.length===0&&!n?(0,A.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-gray-200 p-10 text-center`,children:[(0,A.jsx)(_i,{width:32,height:32,className:`mx-auto mb-3 text-gray-300`}),(0,A.jsx)(`p`,{className:`text-sm text-gray-400`,children:`还没有面试复盘记录`}),(0,A.jsx)(`p`,{className:`mt-1 text-xs text-gray-300`,children:`点击右上角"新增"记录每次真实面试`})]}):(0,A.jsx)(`div`,{className:`space-y-3`,children:e.map(e=>(0,A.jsxs)(`div`,{className:`rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`div`,{className:`mb-2 flex items-start justify-between gap-2`,children:[(0,A.jsx)(`p`,{className:`flex-1 text-[15px] font-medium leading-relaxed text-gray-900`,children:e.question}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>e.id&&u(e.id),className:`shrink-0 text-gray-300 active:text-rose-400`,"aria-label":`删除`,children:(0,A.jsx)(ui,{width:16,height:16})})]}),e.myAnswer&&(0,A.jsxs)(`div`,{className:`rounded-xl bg-gray-50 p-3`,children:[(0,A.jsx)(`p`,{className:`mb-1 text-[11px] text-gray-400`,children:`我的回答`}),(0,A.jsx)(`p`,{className:`whitespace-pre-wrap text-[14px] leading-relaxed text-gray-600`,children:e.myAnswer})]}),(0,A.jsx)(`p`,{className:`mt-2 text-[11px] text-gray-300`,children:new Date(e.createdAt).toLocaleString(`zh-CN`,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`})})]},e.id))})]})]})}function Fi(){let{book:e,states:t}=Qr(),n=e.questions.filter(e=>t[e.id]?.inWrongBook);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ei,{title:`错题本`,subtitle:`${n.length} 道待攻克`}),(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4 py-4`,children:[(0,A.jsx)(`div`,{className:`mb-4 rounded-2xl bg-rose-50/60 p-3 text-xs leading-relaxed text-rose-500`,children:`标记为"未掌握"的题目会自动加入错题本；标记为"已掌握"后会自动移出。也可在题目详情页手动加入。`}),n.length===0?(0,A.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-gray-200 p-10 text-center`,children:[(0,A.jsx)(`p`,{className:`text-sm text-gray-400`,children:`错题本为空`}),(0,A.jsx)(`p`,{className:`mt-1 text-xs text-gray-300`,children:`继续练习，加油！`})]}):(0,A.jsx)(`div`,{className:`space-y-3`,children:n.map((e,n)=>(0,A.jsx)(xi,{question:e,state:t[e.id],index:n},e.id))})]})]})}var Ii=[5,10,15];function Li(){let{book:e,states:t,chapterStats:n,settings:r,saveSettings:i}=Qr(),a=e.questions.length,o=Object.values(t).filter(e=>e.mastery===`mastered`).length,s=Object.values(t).filter(e=>e.mastery===`review`).length,c=Object.values(t).filter(e=>e.inWrongBook).length,l=a>0?Math.round(o/a*100):0;return(0,A.jsxs)(`div`,{className:`mx-auto max-w-md px-4`,style:{paddingTop:`calc(1rem + var(--safe-top))`},children:[(0,A.jsx)(`h1`,{className:`mb-4 text-2xl font-bold text-gray-900`,children:`我的`}),(0,A.jsxs)(`div`,{className:`mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-5 text-white shadow-md`,children:[(0,A.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`text-sm opacity-90`,children:`总学习进度`}),(0,A.jsxs)(`p`,{className:`mt-1 text-3xl font-bold`,children:[l,`%`]})]}),(0,A.jsx)(hi,{width:48,height:48,className:`opacity-30`})]}),(0,A.jsx)(`div`,{className:`mt-3 h-2 overflow-hidden rounded-full bg-white/20`,children:(0,A.jsx)(`div`,{className:`h-full rounded-full bg-white transition-all`,style:{width:`${l}%`}})}),(0,A.jsxs)(`div`,{className:`mt-3 flex gap-4 text-xs`,children:[(0,A.jsxs)(`span`,{className:`flex items-center gap-1`,children:[(0,A.jsx)(oi,{width:14,height:14}),`已掌握 `,o]}),(0,A.jsxs)(`span`,{className:`opacity-80`,children:[`待复习 `,s]}),(0,A.jsxs)(`span`,{className:`opacity-80`,children:[`共 `,a,` 题`]})]})]}),(0,A.jsxs)(`div`,{className:`mb-4 rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsx)(`h2`,{className:`mb-3 text-sm font-semibold text-gray-700`,children:`章节进度`}),(0,A.jsx)(`div`,{className:`space-y-3`,children:e.chapters.map(e=>{let t=n(e.id);return(0,A.jsxs)(In,{to:`/library/${e.id}`,className:`flex items-center gap-3 active:opacity-60`,children:[(0,A.jsxs)(`div`,{className:`w-20 shrink-0`,children:[(0,A.jsxs)(`p`,{className:`truncate text-[13px] font-medium text-gray-700`,children:[`第`,e.id,`章 `,e.title]}),(0,A.jsxs)(`p`,{className:`text-[11px] text-gray-400`,children:[t.mastered,`/`,t.total]})]}),(0,A.jsx)(`div`,{className:`h-2 flex-1 overflow-hidden rounded-full bg-gray-100`,children:(0,A.jsx)(`div`,{className:`h-full rounded-full bg-emerald-400 transition-all`,style:{width:`${t.progress}%`}})}),(0,A.jsxs)(`span`,{className:`w-9 shrink-0 text-right text-[11px] font-medium text-gray-400`,children:[t.progress,`%`]})]},e.id)})})]}),(0,A.jsx)(`div`,{className:`mb-4 overflow-hidden rounded-2xl bg-white shadow-sm`,children:(0,A.jsxs)(In,{to:`/profile/wrongbook`,className:`flex items-center gap-3 border-b border-gray-50 px-4 py-3.5 active:bg-gray-50`,children:[(0,A.jsx)(`div`,{className:`flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-500`,children:(0,A.jsx)(mi,{width:20,height:20})}),(0,A.jsx)(`span`,{className:`flex-1 text-[15px] text-gray-800`,children:`错题本`}),c>0&&(0,A.jsx)(`span`,{className:`rounded-full bg-rose-50 px-2 py-0.5 text-[11px] text-rose-500`,children:c}),(0,A.jsx)(fi,{width:18,height:18,className:`text-gray-300`})]})}),(0,A.jsxs)(`div`,{className:`rounded-2xl bg-white p-4 shadow-sm`,children:[(0,A.jsxs)(`div`,{className:`mb-3 flex items-center gap-2`,children:[(0,A.jsx)(gi,{width:18,height:18,className:`text-gray-500`}),(0,A.jsx)(`h2`,{className:`text-sm font-semibold text-gray-700`,children:`设置`})]}),(0,A.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`text-[14px] text-gray-800`,children:`每日推荐题数`}),(0,A.jsx)(`p`,{className:`text-[11px] text-gray-400`,children:`每天推送的题目数量`})]}),(0,A.jsx)(`div`,{className:`flex gap-1.5`,children:Ii.map(e=>(0,A.jsx)(`button`,{type:`button`,onClick:()=>i({dailyCount:e}),className:`h-9 w-9 rounded-xl text-sm font-medium transition ${r.dailyCount===e?`bg-primary-500 text-white`:`bg-gray-100 text-gray-500 active:bg-gray-200`}`,children:e},e))})]})]}),(0,A.jsxs)(`div`,{className:`mt-4 pb-4 text-center`,children:[(0,A.jsx)(`p`,{className:`text-xs text-gray-400`,children:`基于《世界500强企业面试全真题》`}),(0,A.jsx)(`p`,{className:`mt-1 text-[11px] text-gray-300`,children:`数据存储于本机，无需联网 · PWA 离线可用`})]})]})}function Ri(){return(0,A.jsx)(`div`,{className:`flex h-full items-center justify-center text-gray-400`,children:(0,A.jsxs)(`div`,{className:`text-center`,children:[(0,A.jsx)(`div`,{className:`mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-primary-200 border-t-primary-500`}),(0,A.jsx)(`p`,{className:`text-sm`,children:`加载中...`})]})})}function zi(){let{loading:e}=Qr(),t=k().pathname.startsWith(`/question/`);return e?(0,A.jsx)(Ri,{}):(0,A.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,A.jsx)(`main`,{className:`flex-1 overflow-y-auto no-scrollbar`,style:{paddingBottom:t?0:`calc(4.5rem + var(--safe-bottom))`},children:(0,A.jsxs)(Kt,{children:[(0,A.jsx)(Wt,{path:`/`,element:(0,A.jsx)(Si,{})}),(0,A.jsx)(Wt,{path:`/library`,element:(0,A.jsx)(Ti,{})}),(0,A.jsx)(Wt,{path:`/library/:chapterId`,element:(0,A.jsx)(Di,{})}),(0,A.jsx)(Wt,{path:`/question/:id`,element:(0,A.jsx)(ki,{})}),(0,A.jsx)(Wt,{path:`/review`,element:(0,A.jsx)(Ai,{})}),(0,A.jsx)(Wt,{path:`/review/favorites`,element:(0,A.jsx)(ji,{})}),(0,A.jsx)(Wt,{path:`/review/tips`,element:(0,A.jsx)(Ni,{})}),(0,A.jsx)(Wt,{path:`/review/interviews`,element:(0,A.jsx)(Pi,{})}),(0,A.jsx)(Wt,{path:`/profile/wrongbook`,element:(0,A.jsx)(Fi,{})}),(0,A.jsx)(Wt,{path:`/profile`,element:(0,A.jsx)(Li,{})}),(0,A.jsx)(Wt,{path:`*`,element:(0,A.jsx)(Ut,{to:`/`,replace:!0})})]})}),!t&&(0,A.jsx)(yi,{})]})}function Bi(){return(0,A.jsx)(Zr,{children:(0,A.jsx)(zi,{})})}(0,er.createRoot)(document.getElementById(`root`)).render((0,A.jsx)(x.StrictMode,{children:(0,A.jsx)(Pn,{children:(0,A.jsx)(Bi,{})})}));