const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Editor-Sv6KM7HQ.js","./Editor-DjpsE8to.css"])))=>i.map(i=>d[i]);
var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ee(e,t){return D(e.type,t,e.props)}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var O=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function k(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,k(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),k(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=ee(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=k(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=k(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return k(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function A(e,t,n){if(e==null)return e;var r=[],i=0;return k(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var oe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function se(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,oe)}catch(e){oe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ce(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else se(ce.bind(null,e))}var le={map:A,forEach:function(e,t,n){A(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return A(e,function(){t++}),t},toArray:function(e){return A(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=se,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ee());else{var t=n(l);t!==null&&O(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&O(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ee():S=!1}}}var ee;if(typeof y==`function`)ee=function(){y(D)};else if(typeof MessageChannel<`u`){var te=new MessageChannel,ne=te.port2;te.port1.onmessage=D,ee=function(){ne.postMessage(null)}}else ee=function(){_(D,0)};function O(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,O(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ee()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,ee=Symbol.for(`react.element`),te=Symbol.for(`react.transitional.element`),ne=Symbol.for(`react.portal`),O=Symbol.for(`react.fragment`),re=Symbol.for(`react.strict_mode`),ie=Symbol.for(`react.profiler`),k=Symbol.for(`react.consumer`),A=Symbol.for(`react.context`),ae=Symbol.for(`react.forward_ref`),oe=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:(e=he&&e[he]||e[`@@iterator`],typeof e==`function`?e:null)}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case O:return`Fragment`;case ie:return`Profiler`;case re:return`StrictMode`;case oe:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ne:return`Portal`;case A:return e.displayName||`Context`;case k:return(e._context.displayName||`Context`)+`.Consumer`;case ae:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ce:return t=e.displayName||null,t===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,j=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],Se=-1;function Ce(e){return{current:e}}function we(e){0>Se||(e.current=xe[Se],xe[Se]=null,Se--)}function N(e,t){Se++,xe[Se]=e.current,e.current=t}var Te=Ce(null),Ee=Ce(null),De=Ce(null),Oe=Ce(null);function ke(e,t){switch(N(De,t),N(Ee,e),N(Te,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}we(Te),N(Te,e)}function Ae(){we(Te),we(Ee),we(De)}function je(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,N(Oe,e)),t=Te.current;var n=dp(t,e.type);t!==n&&(N(Ee,e),N(Te,n))}function Me(e){Ee.current===e&&(we(Te),we(Ee)),Oe.current===e&&(we(Oe),sh._currentValue=be)}var Ne,Pe;function Fe(e){if(Ne===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ne=t&&t[1]||``,Pe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ne+e+Pe}var Ie=!1;function Le(e,t){if(!e||Ie)return``;Ie=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ie=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Fe(n):``}function Re(e,t){switch(e.tag){case 26:case 27:case 5:return Fe(e.type);case 16:return Fe(`Lazy`);case 13:return e.child!==t&&t!==null?Fe(`Suspense Fallback`):Fe(`Suspense`);case 19:return Fe(`SuspenseList`);case 0:case 15:return Le(e.type,!1);case 11:return Le(e.type.render,!1);case 1:return Le(e.type,!0);case 31:return Fe(`Activity`);case 30:return Fe(`ViewTransition`);default:return``}}function ze(e){try{var t=``,n=null;do t+=Re(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Be=Object.prototype.hasOwnProperty,Ve=t.unstable_scheduleCallback,He=t.unstable_cancelCallback,Ue=t.unstable_shouldYield,We=t.unstable_requestPaint,Ge=t.unstable_now,Ke=t.unstable_getCurrentPriorityLevel,qe=t.unstable_ImmediatePriority,Je=t.unstable_UserBlockingPriority,Ye=t.unstable_NormalPriority,Xe=t.unstable_LowPriority,Ze=t.unstable_IdlePriority,Qe=t.log,$e=t.unstable_setDisableYieldValue,et=null,tt=null;function nt(e){if(typeof Qe==`function`&&$e(e),tt&&typeof tt.setStrictMode==`function`)try{tt.setStrictMode(et,e)}catch{}}var rt=Math.clz32?Math.clz32:ot,it=Math.log,at=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(it(e)/at|0)|0}var st=256,ct=262144,lt=4194304;function ut(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function dt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ut(n))):i=ut(o):i=ut(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ut(n))):i=ut(o)):i=ut(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ft(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-rt(n),i=1<<r;t|=e[r],n&=~i}return t}function mt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ht(){var e=lt;return lt<<=1,!(lt&62914560)&&(lt=4194304),e}function gt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _t(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-rt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&yt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function yt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-rt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function bt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-rt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function xt(e,t){var n=t&-t;return n=n&42?1:St(n),(n&(e.suspendedLanes|t))===0?n:0}function St(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Ct(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function wt(){var e=M.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Tt(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var Et=Math.random().toString(36).slice(2),Dt=`__reactFiber$`+Et,Ot=`__reactProps$`+Et,kt=`__reactContainer$`+Et,At=`__reactEvents$`+Et,P=`__reactListeners$`+Et,F=`__reactHandles$`+Et,jt=`__reactResources$`+Et,I=`__reactMarker$`+Et,Mt=`__reactLoad$`+Et;function Nt(e){delete e[Dt],delete e[Ot],delete e[P],delete e[F]}function Pt(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[kt]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Dt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ft(e){if(e=e[Dt]||e[kt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function It(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Lt(e){var t=e[jt];return t||=e[jt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Rt(e){e[I]=!0}function zt(e){e[Mt]=void 0}var Bt=new Set,Vt={};function Ht(e,t){L(e,t),L(e+`Capture`,t)}function L(e,t){for(Vt[e]=t,e=0;e<t.length;e++)Bt.add(t[e])}var Ut=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Wt={},Gt={};function Kt(e){return Be.call(Gt,e)?!0:Be.call(Wt,e)?!1:Ut.test(e)?Gt[e]=!0:(Wt[e]=!0,!1)}var R=!1;function qt(){var e=R;return R=!1,e}function Jt(e,t,n){if(Kt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Yt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Xt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function $t(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function en(e){if(!e._valueTracker){var t=Qt(e)?`checked`:`value`;e._valueTracker=$t(e,t,``+e[t])}}function tn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var nn=/[\n"\\]/g;function rn(e){return e.replace(nn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function an(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Zt(t)):e.value!==``+Zt(t)&&(e.value=``+Zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):sn(e,Zt(n)):o===`number`&&e.value==t?sn(e,Zt(e.value)):sn(e,Zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Zt(s):e.removeAttribute(`name`)}function on(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){en(e);return}n=n==null?``:``+Zt(n),t=t==null?n:``+Zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),en(e)}function sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function cn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ln(e,t,n){t!=null&&(t=``+Zt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Zt(n)}function un(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(ye(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),en(e)}function dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var fn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function pn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||fn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function mn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,R=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(pn(e,i,r),R=!0)}else for(var a in t)t.hasOwnProperty(a)&&pn(e,a,t[a])}function hn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var gn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),_n=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vn(e){return _n.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function yn(){}var bn=null;function xn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sn=null,Cn=null;function wn(e){var t=Ft(e);if(t&&(e=t.stateNode)){var n=e[Ot]||null;switch(e=t.stateNode,t.type){case`input`:if(an(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+rn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Ot]||null;if(!i)throw Error(s(90));an(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&tn(r)}break;case`textarea`:ln(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&cn(e,!!n.multiple,t,!1)}}}var z=!1;function Tn(e,t,n){if(z)return e(t,n);z=!0;try{return e(t)}finally{if(z=!1,(Sn!==null||Cn!==null)&&(zd(),Sn&&(t=Sn,e=Cn,Cn=Sn=null,wn(t),e)))for(t=0;t<e.length;t++)wn(e[t])}}function En(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ot]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Dn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,On=!1;if(Dn)try{var kn={};Object.defineProperty(kn,"passive",{get:function(){On=!0}}),window.addEventListener(`test`,kn,kn),window.removeEventListener(`test`,kn,kn)}catch{On=!1}var An=null,jn=null,Mn=null;function Nn(){if(Mn)return Mn;var e,t=jn,n=t.length,r,i=`value`in An?An.value:An.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Mn=i.slice(e,1<r?1-r:void 0)}function Pn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fn(){return!0}function In(){return!1}function Ln(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Fn:In,this.isPropagationStopped=In,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Fn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Fn)},persist:function(){},isPersistent:Fn}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zn=Ln(Rn),Bn=D({},Rn,{view:0,detail:0}),Vn=Ln(Bn),Hn,Un,Wn,Gn=D({},Bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Wn&&(Wn&&e.type===`mousemove`?(Hn=e.screenX-Wn.screenX,Un=e.screenY-Wn.screenY):Un=Hn=0,Wn=e),Hn)},movementY:function(e){return`movementY`in e?e.movementY:Un}}),Kn=Ln(Gn),qn=Ln(D({},Gn,{dataTransfer:0})),Jn=Ln(D({},Bn,{relatedTarget:0})),Yn=Ln(D({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0})),Xn=Ln(D({},Rn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Zn=Ln(D({},Rn,{data:0})),Qn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},$n={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},er={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function tr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=er[e])?!!t[e]:!1}function nr(){return tr}var rr=Ln(D({},Bn,{key:function(e){if(e.key){var t=Qn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Pn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?$n[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nr,charCode:function(e){return e.type===`keypress`?Pn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Pn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ir=Ln(D({},Gn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ar=Ln(D({},Rn,{submitter:0})),or=Ln(D({},Bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nr})),sr=Ln(D({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0})),cr=Ln(D({},Gn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lr=Ln(D({},Rn,{newState:0,oldState:0,source:0})),ur=[9,13,27,32],dr=Dn&&`CompositionEvent`in window,fr=null;Dn&&`documentMode`in document&&(fr=document.documentMode);var pr=Dn&&`TextEvent`in window&&!fr,mr=Dn&&(!dr||fr&&8<fr&&11>=fr),hr=` `,gr=!1;function _r(e,t){switch(e){case`keyup`:return ur.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function vr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var yr=!1;function br(e,t){switch(e){case`compositionend`:return vr(t);case`keypress`:return t.which===32?(gr=!0,hr):null;case`textInput`:return e=t.data,e===hr&&gr?null:e;default:return null}}function xr(e,t){if(yr)return e===`compositionend`||!dr&&_r(e,t)?(e=Nn(),Mn=jn=An=null,yr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return mr&&t.locale!==`ko`?null:t.data;default:return null}}var Sr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Sr[e.type]:t===`textarea`}function wr(e,t,n,r){Sn?Cn?Cn.push(r):Cn=[r]:Sn=r,t=Jf(t,`onChange`),0<t.length&&(n=new zn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Tr=null,Er=null;function Dr(e){Vf(e,0)}function Or(e){if(tn(It(e)))return e}function kr(e,t){if(e===`change`)return t}var Ar=!1;if(Dn){var jr;if(Dn){var Mr=`oninput`in document;if(!Mr){var Nr=document.createElement(`div`);Nr.setAttribute(`oninput`,`return;`),Mr=typeof Nr.oninput==`function`}jr=Mr}else jr=!1;Ar=jr&&(!document.documentMode||9<document.documentMode)}function Pr(){Tr&&(Tr.detachEvent(`onpropertychange`,Fr),Er=Tr=null)}function Fr(e){if(e.propertyName===`value`&&Or(Er)){var t=[];wr(t,Er,e,xn(e)),Tn(Dr,t)}}function Ir(e,t,n){e===`focusin`?(Pr(),Tr=t,Er=n,Tr.attachEvent(`onpropertychange`,Fr)):e===`focusout`&&Pr()}function Lr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Or(Er)}function Rr(e,t){if(e===`click`)return Or(t)}function zr(e,t){if(e===`input`||e===`change`)return Or(t)}function Br(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Vr=typeof Object.is==`function`?Object.is:Br;function Hr(e,t){if(Vr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Be.call(t,i)||!Vr(e[i],t[i]))return!1}return!0}function Ur(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Wr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gr(e,t){var n=Wr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wr(n)}}function Kr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Kr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ur(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ur(e.document)}return t}function Jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Yr=Dn&&`documentMode`in document&&11>=document.documentMode,Xr=null,Zr=null,Qr=null,$r=!1;function ei(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$r||Xr==null||Xr!==Ur(r)||(r=Xr,`selectionStart`in r&&Jr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qr&&Hr(Qr,r)||(Qr=r,r=Jf(Zr,`onSelect`),0<r.length&&(t=new zn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Xr)))}function ti(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ni={animationend:ti(`Animation`,`AnimationEnd`),animationiteration:ti(`Animation`,`AnimationIteration`),animationstart:ti(`Animation`,`AnimationStart`),transitionrun:ti(`Transition`,`TransitionRun`),transitionstart:ti(`Transition`,`TransitionStart`),transitioncancel:ti(`Transition`,`TransitionCancel`),transitionend:ti(`Transition`,`TransitionEnd`)},ri={},ii={};Dn&&(ii=document.createElement(`div`).style,`AnimationEvent`in window||(delete ni.animationend.animation,delete ni.animationiteration.animation,delete ni.animationstart.animation),`TransitionEvent`in window||delete ni.transitionend.transition);function ai(e){if(ri[e])return ri[e];if(!ni[e])return e;var t=ni[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ii)return ri[e]=t[n];return e}var oi=ai(`animationend`),si=ai(`animationiteration`),ci=ai(`animationstart`),li=ai(`transitionrun`),ui=ai(`transitionstart`),di=ai(`transitioncancel`),fi=ai(`transitionend`),pi=new Map,mi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);mi.push(`scrollEnd`);function hi(e,t){pi.set(e,t),Ht(t,[e])}var gi=0;function _i(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=gi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function vi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function yi(e,t){return e=vi(e),t=vi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var bi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},xi=[],Si=0,Ci=0;function wi(){for(var e=Si,t=Ci=Si=0;t<e;){var n=xi[t];xi[t++]=null;var r=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var a=xi[t];if(xi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Oi(n,i,a)}}function Ti(e,t,n,r){xi[Si++]=e,xi[Si++]=t,xi[Si++]=n,xi[Si++]=r,Ci|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ei(e,t,n,r){return Ti(e,t,n,r),ki(e)}function Di(e,t){return Ti(e,null,null,t),ki(e)}function Oi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-rt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ki(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ai={};function ji(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(e,t,n,r){return new ji(e,t,n,r)}function Ni(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pi(e,t){var n=e.alternate;return n===null?(n=Mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Fi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ii(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Ni(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Te.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=Mi(31,n,t,i),e.elementType=ue,e.lanes=a,e;case O:return Li(n.children,i,a,t);case re:o=8,i|=24;break;case ie:return e=Mi(12,n,t,i|2),e.elementType=ie,e.lanes=a,e;case oe:return e=Mi(13,n,t,i),e.elementType=oe,e.lanes=a,e;case se:return e=Mi(19,n,t,i),e.elementType=se,e.lanes=a,e;case de:case pe:return e=i|32,e=Mi(30,n,t,e),e.elementType=pe,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case A:o=10;break e;case k:o=9;break e;case ae:o=11;break e;case ce:o=14;break e;case le:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Mi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Li(e,t,n,r){return e=Mi(7,e,r,t),e.lanes=n,e}function Ri(e,t,n){return e=Mi(6,e,null,t),e.lanes=n,e}function zi(e){var t=Mi(18,null,null,0);return t.stateNode=e,t}function Bi(e,t,n){return t=Mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Vi=new WeakMap;function Hi(e,t){if(typeof e==`object`&&e){var n=Vi.get(e);return n===void 0?(t={value:e,source:t,stack:ze(t)},Vi.set(e,t),t):n}return{value:e,source:t,stack:ze(t)}}var Ui=[],Wi=0,Gi=null,Ki=0,qi=[],Ji=0,Yi=null,Xi=1,Zi=``;function Qi(e,t){Ui[Wi++]=Ki,Ui[Wi++]=Gi,Gi=e,Ki=t}function $i(e,t,n){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Yi=e;var r=Xi;e=Zi;var i=32-rt(r)-1;r&=~(1<<i),n+=1;var a=32-rt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Xi=1<<32-rt(t)+i|n<<i|r,Zi=a+e}else Xi=1<<a|n<<i|r,Zi=e}function ea(e){e.return!==null&&(Qi(e,1),$i(e,1,0))}function ta(e){for(;e===Gi;)Gi=Ui[--Wi],Ui[Wi]=null,Ki=Ui[--Wi],Ui[Wi]=null;for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Zi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null}function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Xi=t.id,Zi=t.overflow,Yi=e}var ra=null,B=null,V=!1,ia=null,aa=!1,oa=Error(s(519));function sa(e){throw pa(Hi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),oa}function ca(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Dt]=e,t[Ot]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),on(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),un(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=yn),t=!0):t=!1,t||sa(e,!0)}function la(e){for(ra=e.return;ra;)switch(ra.tag){case 5:case 31:case 13:aa=!1;return;case 27:case 3:aa=!0;return;default:ra=ra.return}}function ua(e){if(e!==ra)return!1;if(!V)return la(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&B&&sa(e),la(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else t===27?(t=B,Sp(e.type)?(e=um,um=null,B=e):B=t):B=ra?lm(e.stateNode.nextSibling):null;return!0}function da(){B=ra=null,V=!1}function fa(){var e=ia;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ia=null),e}function pa(e){ia===null?ia=[e]:ia.push(e)}var ma=Ce(null),ha=null,ga=null;function _a(e,t,n){N(ma,t._currentValue),t._currentValue=n}function va(e){e._currentValue=ma.current,we(ma)}function ya(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ba(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ya(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ya(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ya(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function xa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Vr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Oe.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&ba(t,e,n,r),t.flags|=262144,e!==null}function Sa(e){for(e=e.firstContext;e!==null;){if(!Vr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ca(e){ha=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wa(e){return Ea(ha,e)}function Ta(e,t){return ha===null&&Ca(e),Ea(e,t)}function Ea(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ga===null){if(e===null)throw Error(s(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return n}var Da=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Oa=t.unstable_scheduleCallback,ka=t.unstable_NormalPriority,Aa={$$typeof:A,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ja(){return{controller:new Da,data:new Map,refCount:0}}function Ma(e){e.refCount--,e.refCount===0&&Oa(ka,function(){e.controller.abort()})}function Na(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Pa=null;function Fa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ia=null,La=0,Ra=0,za=null;function Ba(e,t){if(Ia===null){var n=Ia=[];La=0,Ra=Pf(),za={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return La++,t.then(Va,Va),t}function Va(){if(--La===0&&(Pa=null,Ia!==null)){za!==null&&(za.status=`fulfilled`);var e=Ia;Ia=null,Ra=0,za=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ha(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ua=j.S;j.S=function(e,t){if(hd=Ge(),typeof t==`object`&&t&&typeof t.then==`function`&&Ba(e,t),Pa!==null)for(var n=bf;n!==null;)Na(n,Pa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Na(r,n),r=r.next;if(Ra!==0){r=Pa,r===null&&(r=Pa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ua!==null&&Ua(e,t)};var Wa=Ce(null);function Ga(){var e=Wa.current;return e===null?q.pooledCache:e}function Ka(e,t){t===null?N(Wa,Wa.current):N(Wa,t.pool)}function qa(){var e=Ga();return e===null?null:{parent:Aa._currentValue,pool:e}}var Ja=Error(s(460)),Ya=Error(s(474)),Xa=Error(s(542)),Za={then:function(){}};function Qa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function $a(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yn,yn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(yn,yn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e}throw to=t,Ja}}function eo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(to=e,Ja):e}}var to=null;function no(){if(to===null)throw Error(s(459));var e=to;return to=null,e}function ro(e){if(e===Ja||e===Xa)throw Error(s(483))}var io=null,ao=0;function oo(e){var t=ao;return ao+=1,io===null&&(io=[]),$a(io,e,t)}function so(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function co(e,t){throw t.$$typeof===ee?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function lo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Pi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ri(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===O?(e=d(e,t,n.props.children,r,n.key),so(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===le&&eo(a)===t.type)?(t=i(t,n.props),so(t,n),t.return=e,t):(t=Ii(n.type,n.key,n.props,null,e.mode,r),so(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Bi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Li(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ri(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case te:return n=Ii(t.type,t.key,t.props,null,e.mode,n),so(n,t),n.return=e,n;case ne:return t=Bi(t,e.mode,n),t.return=e,t;case le:return t=eo(t),f(e,t,n)}if(ye(t)||ge(t))return t=Li(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,oo(t),n);if(t.$$typeof===A)return f(e,Ta(e,t),n);co(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case te:return n.key===i?l(e,t,n,r):null;case ne:return n.key===i?u(e,t,n,r):null;case le:return n=eo(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,oo(n),r);if(n.$$typeof===A)return p(e,t,Ta(e,n),r);co(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case te:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ne:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=eo(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,oo(r),i);if(r.$$typeof===A)return m(e,t,n,Ta(t,r),i);co(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return V&&Qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Qi(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),V&&Qi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return V&&Qi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),V&&Qi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===O&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case te:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===O){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),so(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&eo(l)===r.type){n(e,r.sibling),c=i(r,a.props),so(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===O?(c=Li(a.props.children,e.mode,c,a.key),so(c,a),c.return=e,e=c):(c=Ii(a.type,a.key,a.props,null,e.mode,c),so(c,a),c.return=e,e=c)}return o(e);case ne:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Bi(a,e.mode,c),c.return=e,e=c}return o(e);case le:return a=eo(a),_(e,r,a,c)}if(ye(a))return h(e,r,a,c);if(ge(a)){if(l=ge(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,oo(a),c);if(a.$$typeof===A)return _(e,r,Ta(e,a),c);co(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ri(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{ao=0;var i=_(e,t,n,r);return io=null,i}catch(t){if(t===Ja||t===Xa)throw t;var a=Mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var uo=lo(!0),fo=lo(!1),po=!1;function mo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ho(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function go(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _o(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ki(e),Oi(e,null,n),t}return Ti(e,r,t,n),ki(e)}function vo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}function yo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var bo=!1;function xo(){if(bo){var e=za;if(e!==null)throw e}}function So(e,t,n,r){bo=!1;var i=e.updateQueue;po=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Ra&&(bo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:po=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function Co(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function wo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Co(n[e],t)}var To=Ce(null),Eo=Ce(0);function Do(e,t){e=id,N(Eo,e),N(To,t),id=e|t.baseLanes}function Oo(){N(Eo,id),N(To,To.current)}function ko(){id=Eo.current,we(To),we(Eo)}var Ao=Ce(null),jo=null;function Mo(e){var t=e.alternate;N(Lo,Lo.current&1),N(Ao,e),jo===null&&(t===null||To.current!==null||t.memoizedState!==null)&&(jo=e)}function No(e){N(Lo,Lo.current),N(Ao,e),jo===null&&(jo=e)}function Po(e){e.tag===22?(N(Lo,Lo.current),N(Ao,e),jo===null&&(jo=e)):Fo()}function Fo(){N(Lo,Lo.current),N(Ao,Ao.current)}function Io(e){we(Ao),jo===e&&(jo=null),we(Lo)}var Lo=Ce(0);function Ro(e,t){N(Ao,Ao.current),N(Lo,t)}function zo(e){we(Lo),we(Ao),jo===e&&(jo=null)}function Bo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vo=0,H=null,U=null,Ho=null,Uo=!1,Wo=!1,Go=!1,Ko=0,qo=0,Jo=null,Yo=0;function Xo(){throw Error(s(321))}function Zo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Vr(e[n],t[n]))return!1;return!0}function Qo(e,t,n,r,i,a){return Vo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?hc:gc,Go=!1,a=n(r,i),Go=!1,Wo&&(a=es(t,n,r,i)),$o(e),a}function $o(e){j.H=mc;var t=U!==null&&U.next!==null;if(Vo=0,Ho=U=H=null,Uo=!1,qo=0,Jo=null,t)throw Error(s(300));e===null||Nc||(e=e.dependencies,e!==null&&Sa(e)&&(Nc=!0))}function es(e,t,n,r){H=e;var i=0;do{if(Wo&&(Jo=null),qo=0,Wo=!1,25<=i)throw Error(s(301));if(i+=1,Ho=U=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}j.H=_c,a=t(n,r)}while(Wo);return a}function ts(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?cs(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function ns(){var e=Ko!==0;return Ko=0,e}function rs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function is(e){if(Uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uo=!1}Vo=0,Ho=U=H=null,Wo=!1,qo=Ko=0,Jo=null}function as(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e,Ho}function os(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=Ho===null?H.memoizedState:Ho.next;if(t!==null)Ho=t,U=e;else{if(e===null)throw H.alternate===null?Error(s(467)):Error(s(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e}return Ho}function ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cs(e){var t=qo;return qo+=1,Jo===null&&(Jo=[]),e=$a(Jo,e,t),t=H,(Ho===null?t.memoizedState:Ho.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?hc:gc),e}function ls(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cs(e);if(e.$$typeof===me)return;if(e.$$typeof===A)return wa(e)}throw Error(s(438,String(e)))}function us(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ss(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function ds(e,t){return typeof t==`function`?t(e):t}function fs(e){return ps(os(),U,e)}function ps(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Vo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ra&&(d=!0);else if((Vo&p)===p){u=u.next,p===Ra&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,H.lanes|=p,od|=p;f=u.action,Go&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,H.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Vr(a,e.memoizedState)&&(Nc=!0,d&&(n=za,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ms(e){var t=os(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Vr(a,t.memoizedState)||(Nc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function hs(e,t,n){var r=H,i=os(),a=V;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Vr((U||i).memoizedState,n);if(o&&(i.memoizedState=n,Nc=!0),i=i.queue,Bs(vs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Ho!==null&&!!(Ho.memoizedState.tag&1),Fs(e?9:8,{destroy:void 0},_s.bind(null,r,i,n,t),null),e){if(r.flags|=2048,q===null)throw Error(s(349));a||Vo&127||gs(r,t,n)}return n}function gs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=ss(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _s(e,t,n,r){t.value=n,t.getSnapshot=r,ys(t)&&bs(e)}function vs(e,t,n){return n(function(){ys(t)&&bs(e)})}function ys(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Vr(e,n)}catch{return!0}}function bs(e){var t=Di(e,2);t!==null&&Pd(t,e,2)}function xs(e){var t=as();if(typeof e==`function`){var n=e;if(e=n(),Go){nt(!0);try{n()}finally{nt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:e},t}function Ss(e,t,n,r){return e.baseState=n,ps(e,U,typeof r==`function`?r:ds)}function Cs(e,t,n,r,i){if(dc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};j.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,ws(t,a)):(a.next=n.next,t.pending=n.next=a)}}function ws(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};o.types=a===null?null:a.types,j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),Ts(e,t,s)}catch(n){Ds(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),Ts(e,t,a)}catch(n){Ds(e,t,n)}}function Ts(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Es(e,t,n)},function(n){return Ds(e,t,n)}):Es(e,t,n)}function Es(e,t,n){t.status=`fulfilled`,t.value=n,Os(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ws(e,n)))}function Ds(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Os(t),t=t.next;while(t!==r)}e.action=null}function Os(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ks(e,t){return t}function As(e,t){if(V){var n=q.formState;if(n!==null){e:{var r=H;if(V){if(B){t:{for(var i=B,a=aa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){B=lm(i.nextSibling),r=i.data===`F!`;break e}}sa(r)}r=!1}r&&(t=n[0])}}return n=as(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ks,lastRenderedState:t},n.queue=r,n=cc.bind(null,H,r),r.dispatch=n,r=xs(!1),a=uc.bind(null,H,!1,r.queue),r=as(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cs.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function js(e){return Ms(os(),U,e)}function Ms(e,t,n){if(t=ps(e,t,ks)[0],e=fs(ds)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cs(t)}catch(e){throw e===Ja?Xa:e}else r=t;t=os();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,Fs(9,{destroy:void 0},Ns.bind(null,i,n),null)),[r,a,e]}function Ns(e,t){e.action=t}function Ps(e){var t=os(),n=U;if(n!==null)return Ms(t,n,e);os(),t=t.memoizedState,n=os();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Fs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=ss(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Is(){return os().memoizedState}function Ls(e,t,n,r){var i=as();H.flags|=e,i.memoizedState=Fs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Rs(e,t,n,r){var i=os();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&Zo(r,U.memoizedState.deps)?i.memoizedState=Fs(t,a,n,r):(H.flags|=e,i.memoizedState=Fs(1|t,a,n,r))}function zs(e,t){Ls(8390656,8,e,t)}function Bs(e,t){Rs(2048,8,e,t)}function Vs(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=ss(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Hs(e){var t=os().memoizedState;return Vs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Us(e,t){return Rs(4,2,e,t)}function Ws(e,t){return Rs(4,4,e,t)}function Gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ks(e,t,n){n=n==null?null:n.concat([e]),Rs(4,4,Gs.bind(null,t,e),n)}function qs(){}function Js(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Zo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ys(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Zo(t,r[1]))return r[0];if(r=e(),Go){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r}function Xs(e,t,n){return n===void 0||Vo&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),H.lanes|=e,od|=e,n)}function Zs(e,t,n,r){return Vr(n,t)?n:To.current===null?!(Vo&106)||Vo&0x40000000&&!(Y&261930)?(Nc=!0,e.memoizedState=n):(e=Md(),H.lanes|=e,od|=e,t):(e=Xs(e,n,r),Vr(e,t)||(Nc=!0),e)}function Qs(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};s.types=o===null?null:o.types,j.T=s,uc(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?lc(e,t,Ha(c,r),jd(e)):lc(e,t,r,jd(e))}catch(n){lc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function $s(){}function ec(e,t,n,r){if(e.tag!==5)throw Error(s(476));Qs(e,tc(e).queue,t,be,n===null?$s:function(){return nc(e),n(r)})}function tc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function nc(e){var t=tc(e);t.next===null&&(t=e.alternate.memoizedState),lc(e,t.next.queue,{},jd())}function rc(){return wa(sh)}function ic(){return os().memoizedState}function ac(){return os().memoizedState}function oc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=go(n);var r=_o(t,e,n);r!==null&&(Pd(r,t,n),vo(r,t,n)),t={cache:ja()},e.payload=t;return}t=t.return}}function sc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dc(e)?fc(t,n):(n=Ei(e,t,n,r),n!==null&&(Pd(n,e,r),pc(n,t,r)))}function cc(e,t,n){lc(e,t,n,jd())}function lc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dc(e))fc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Vr(s,o))return Ti(e,t,i,0),q===null&&wi(),!1}catch{}if(n=Ei(e,t,i,r),n!==null)return Pd(n,e,r),pc(n,t,r),!0}return!1}function uc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dc(e)){if(t)throw Error(s(479))}else t=Ei(e,n,r,2),t!==null&&Pd(t,e,2)}function dc(e){var t=e.alternate;return e===H||t!==null&&t===H}function fc(e,t){Wo=Uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}var mc={readContext:wa,use:ls,useCallback:Xo,useContext:Xo,useEffect:Xo,useImperativeHandle:Xo,useLayoutEffect:Xo,useInsertionEffect:Xo,useMemo:Xo,useReducer:Xo,useRef:Xo,useState:Xo,useDebugValue:Xo,useDeferredValue:Xo,useTransition:Xo,useSyncExternalStore:Xo,useId:Xo,useHostTransitionStatus:Xo,useFormState:Xo,useActionState:Xo,useOptimistic:Xo,useMemoCache:Xo,useCacheRefresh:Xo,useEffectEvent:Xo},hc={readContext:wa,use:ls,useCallback:function(e,t){return as().memoizedState=[e,t===void 0?null:t],e},useContext:wa,useEffect:zs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ls(4194308,4,Gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ls(4194308,4,e,t)},useInsertionEffect:function(e,t){Ls(4,2,e,t)},useMemo:function(e,t){var n=as();t=t===void 0?null:t;var r=e();if(Go){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=as();if(n!==void 0){var i=n(t);if(Go){nt(!0);try{n(t)}finally{nt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=sc.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=as();return e={current:e},t.memoizedState=e},useState:function(e){e=xs(e);var t=e.queue,n=cc.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:qs,useDeferredValue:function(e,t){return Xs(as(),e,t)},useTransition:function(){var e=xs(!1);return e=Qs.bind(null,H,e.queue,!0,!1),as().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,i=as();if(V){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),q===null)throw Error(s(349));Y&127||gs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,zs(vs.bind(null,r,a,e),[e]),r.flags|=2048,Fs(9,{destroy:void 0},_s.bind(null,r,a,n,t),null),n},useId:function(){var e=as(),t=q.identifierPrefix;if(V){var n=Zi,r=Xi;n=(r&~(1<<32-rt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ko++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Yo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:rc,useFormState:As,useActionState:As,useOptimistic:function(e){var t=as();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=uc.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:us,useCacheRefresh:function(){return as().memoizedState=oc.bind(null,H)},useEffectEvent:function(e){var t=as(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},gc={readContext:wa,use:ls,useCallback:Js,useContext:wa,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:fs,useRef:Is,useState:function(){return fs(ds)},useDebugValue:qs,useDeferredValue:function(e,t){return Zs(os(),U.memoizedState,e,t)},useTransition:function(){var e=fs(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:js,useActionState:js,useOptimistic:function(e,t){return Ss(os(),U,e,t)},useMemoCache:us,useCacheRefresh:ac,useEffectEvent:Hs},_c={readContext:wa,use:ls,useCallback:Js,useContext:wa,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:ms,useRef:Is,useState:function(){return ms(ds)},useDebugValue:qs,useDeferredValue:function(e,t){var n=os();return U===null?Xs(n,e,t):Zs(n,U.memoizedState,e,t)},useTransition:function(){var e=ms(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){var n=os();return U===null?(n.baseState=e,[e,n.queue.dispatch]):Ss(n,U,e,t)},useMemoCache:us,useCacheRefresh:ac,useEffectEvent:Hs};function vc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var yc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=go(n);r.tag=2,t!=null&&(r.callback=t),t=_o(e,r,n),t!==null&&(Pd(t,e,n),vo(t,e,n))}};function bc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Hr(n,r)||!Hr(i,a):!0}function xc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&yc.enqueueReplaceState(t,t.state,null)}function Sc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Cc(e){bi(e)}function wc(e){console.error(e)}function Tc(e){bi(e)}function Ec(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Oc(e,t,n){return n=go(n),n.tag=3,n.payload={element:null},n.callback=function(){Ec(e,t)},n}function kc(e){return e=go(e),e.tag=3,e}function Ac(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Dc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Dc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function jc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&xa(t,n,i,!0),n=Ao.current,n!==null){switch(n.tag){case 31:case 13:case 19:return jo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(V)return t=Ao.current,t===null?(r!==oa&&(t=Error(s(423),{cause:r}),pa(Hi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Hi(r,n),i=Oc(e.stateNode,r,i),yo(e,i),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==oa&&(e=Error(s(422),{cause:r}),pa(Hi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Hi(a,n),dd===null?dd=[a]:dd.push(a),ad!==4&&(ad=2),t===null)return!0;r=Hi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Oc(n.stateNode,r,e),yo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(vd===null||!vd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=kc(i),Ac(i,e,n,r),yo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Mc=Error(s(461)),Nc=!1;function Pc(e,t,n,r){t.child=e===null?fo(t,null,n,r):uo(t,e.child,n,r)}function Fc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ca(t),r=Qo(e,t,n,o,a,i),s=ns(),e!==null&&!Nc?(rs(e,t,i),ll(e,t,i)):(V&&s&&ea(t),t.flags|=1,Pc(e,t,r,i),t.child)}function Ic(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ni(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Lc(e,t,a,r,i)):(e=Ii(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ul(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Hr:n,n(o,r)&&e.ref===t.ref)return ll(e,t,i)}return t.flags|=1,e=Pi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Hr(a,r)&&e.ref===t.ref){if(Nc=!1,t.pendingProps=r=a,ul(e,i))e.flags&131072&&(Nc=!0);else return t.lanes=e.lanes,ll(e,t,i)}}return Gc(e,t,n,r,i)}function Rc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Bc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ka(t,a===null?null:a.cachePool),a===null?Oo():Do(t,a),Po(t);else return r=t.lanes=536870912,Bc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ka(t,null),Oo(),Fo()):(Ka(t,a.cachePool),Do(t,a),Fo(),t.memoizedState=null);return Pc(e,t,i,n),t.child}function zc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Bc(e,t,n,r,i){var a=Ga();return a=a===null?null:{parent:Aa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ka(t,null),Oo(),Po(t),e!==null&&xa(e,t,r,!0),t.childLanes=i,null}function Vc(e,t){return t=el({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hc(e,t,n){return uo(t,e.child,null,n),e=Vc(t,t.pendingProps),e.flags|=2,Io(t),t.memoizedState=null,e}function Uc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=Vc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},zc(null,e);if(No(t),(e=B)?(e=am(e,aa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=536870912,null}return Vc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(No(t),i){if(t.flags&256)t.flags&=-257,t=Hc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Nc||xa(e,t,n,!1),i=(n&e.childLanes)!==0,Nc||i){if(To.current===null){if(r=q,r!==null&&(o=xt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Di(e,o),Pd(r,e,o),Mc;Kd()}t=Hc(e,t,n)}else e=a.treeContext,B=lm(o.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=Vc(t,r),t.flags|=0x8001000;return t}return e=Pi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Wc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Gc(e,t,n,r,i){return Ca(t),n=Qo(e,t,n,r,void 0,i),r=ns(),e!==null&&!Nc?(rs(e,t,i),ll(e,t,i)):(V&&r&&ea(t),t.flags|=1,Pc(e,t,n,i),t.child)}function Kc(e,t,n,r,i,a){return Ca(t),t.updateQueue=null,n=es(t,r,n,i),$o(e),r=ns(),e!==null&&!Nc?(rs(e,t,a),ll(e,t,a)):(V&&r&&ea(t),t.flags|=1,Pc(e,t,n,a),t.child)}function qc(e,t,n,r,i){if(Ca(t),t.stateNode===null){var a=Ai,o=n.contextType;typeof o==`object`&&o&&(a=wa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=yc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},mo(t),o=n.contextType,a.context=typeof o==`object`&&o?wa(o):Ai,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(vc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&yc.enqueueReplaceState(a,a.state,null),So(t,r,a,i),xo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Sc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ai,typeof u==`object`&&u&&(o=wa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&xc(t,a,r,o),po=!1;var f=t.memoizedState;a.state=f,So(t,r,a,i),xo(),l=t.memoizedState,s||f!==l||po?(typeof d==`function`&&(vc(t,n,d,r),l=t.memoizedState),(c=po||bc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ho(e,t),o=t.memoizedProps,u=Sc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ai,typeof l==`object`&&l&&(c=wa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&xc(t,a,r,c),po=!1,f=t.memoizedState,a.state=f,So(t,r,a,i),xo();var p=t.memoizedState;o!==d||f!==p||po||e!==null&&e.dependencies!==null&&Sa(e.dependencies)?(typeof s==`function`&&(vc(t,n,s,r),p=t.memoizedState),(u=po||bc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Sa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Wc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=uo(t,e.child,null,i),t.child=uo(t,null,n,i)):Pc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ll(e,t,i),e}function Jc(e,t,n,r){return da(),t.flags|=256,Pc(e,t,n,r),t.child}var Yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xc(e){return{baseLanes:e,cachePool:qa()}}function Zc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Qc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Lo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(i?Mo(t):Fo(),(e=B)?(e=am(e,aa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Fo(),i=t.mode,a=el({mode:`hidden`,children:a},i),r=Li(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Xc(n),r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(null,r)):(Mo(t),$c(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return nl(e,t,a,o,r,c,s,n)}return i?(Fo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Pi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Li(i,a,n,null),i.flags|=2):i=Pi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,zc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Xc(n):(a=i.cachePool,a===null?a=qa():(s=Aa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(e.child,r)):(Mo(t),n=e.child,e=n.sibling,n=Pi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function $c(e,t){return t=el({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function el(e,t){return e=Mi(22,e,null,t),e.lanes=0,e}function tl(e,t,n){return uo(t,e.child,null,n),e=$c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nl(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Mo(t),t.flags&=-257,tl(e,t,c)):t.memoizedState===null?(Fo(),a=i.fallback,o=t.mode,i=el({mode:`visible`,children:i.children},o),a=Li(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,uo(t,e.child,null,c),i=t.child,i.memoizedState=Xc(c),i.childLanes=Zc(e,r,c),t.memoizedState=Yc,zc(null,i)):(Fo(),t.child=e.child,t.flags|=128,null);if(Mo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,pa({value:i,source:null,stack:null})),tl(e,t,c)}if(Nc||xa(e,t,c,!1),r=(c&e.childLanes)!==0,Nc||r){if(To.current!==null)return tl(e,t,c);if(r=q,r!==null&&(i=xt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Di(e,i),Pd(r,e,i),Mc;return om(a)||Kd(),tl(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,B=lm(a.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=$c(t,i.children),t.flags|=0x8001000,t)}function rl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ya(e.return,t,n)}function il(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Bo(n)===null&&(t=e),e=e.sibling}return t}function al(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ol(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function sl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Lo.current;if(t.flags&128)return Ro(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ro(t,o),i===`backwards`&&e!==null?(ol(e),Pc(e,t,r,n),ol(e)):Pc(e,t,r,n),r=V?Ki:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rl(e,n,t);else if(e.tag===19)rl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ol(t)),al(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Bo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}al(t,!0,n,null,a,r);break;case`together`:al(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),al(t,!1,i,n,a,r)}return t.child}function cl(e,t,n){var r=t.pendingProps;return _a(t,t.type,r.value),Pc(e,t,r.children,n),t.child}function ll(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(xa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Pi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Pi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ul(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Sa(e)))}function dl(e,t,n){switch(t.tag){case 3:ke(t,t.stateNode.containerInfo),_a(t,Aa,e.memoizedState.cache),da();break;case 27:case 5:je(t);break;case 4:ke(t,t.stateNode.containerInfo);break;case 10:_a(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,No(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Mo(t),t.flags|=128,null;r=xa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Qc(e,t,n):(Mo(t),e=ll(e,t,n),e===null?null:e.sibling)}Mo(t);break;case 19:if(t.flags&128)return sl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(xa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return sl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ro(t,Lo.current),r)break;return null;case 22:return t.lanes=0,Rc(e,t,n,t.pendingProps);case 24:_a(t,Aa,e.memoizedState.cache)}return ll(e,t,n)}function fl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Nc=!0;else{if(!ul(e,n)&&!(t.flags&128))return Nc=!1,dl(e,t,n);Nc=!!(e.flags&131072)}}else Nc=!1,V&&t.flags&1048576&&$i(t,Ki,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=eo(t.elementType),t.type=e,typeof e==`function`)Ni(e)?(r=Sc(e,r),t.tag=1,t=qc(null,t,e,r,n)):(t.tag=0,t=Gc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ae){t.tag=11,t=Fc(null,t,e,r,n);break e}if(i===ce){t.tag=14,t=Ic(null,t,e,r,n);break e}if(i===A){t.tag=10,t.type=e,t=cl(null,t,n);break e}}throw t=ve(e)||e,Error(s(306,t,``))}}return t;case 0:return Gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Sc(r,t.pendingProps),qc(e,t,r,i,n);case 3:e:{if(ke(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,ho(e,t),So(t,r,null,n);var o=t.memoizedState;if(r=o.cache,_a(t,Aa,r),r!==a.cache&&ba(t,[Aa],n,!0),xo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Jc(e,t,r,n);break e}if(r!==i){i=Hi(Error(s(424)),t),pa(i),t=Jc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,B=lm(e.firstChild),ra=t,V=!0,ia=null,aa=!0,n=fo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(da(),r===i){t=ll(e,t,n);break e}Pc(e,t,r,n)}t=t.child}return t;case 26:return Wc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(t.stateNode=fp(t.type,t.pendingProps,De.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return je(t),e===null&&V&&(r=t.stateNode=hm(t.type,t.pendingProps,De.current),ra=t,aa=!0,i=B,Sp(t.type)?(um=i,B=lm(r.firstChild)):B=i),Pc(e,t,t.pendingProps.children,n),Wc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((i=r=B)&&(r=rm(r,t.type,t.pendingProps,aa),r===null?i=!1:(t.stateNode=r,ra=t,B=lm(r.firstChild),aa=!1,i=!0)),i||sa(t)),je(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Qo(e,t,ts,null,null,n),sh._currentValue=i),Wc(e,t),Pc(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=B)&&(n=im(n,t.pendingProps,aa),n===null?e=!1:(t.stateNode=n,ra=t,B=null,e=!0)),e||sa(t)),null;case 13:return Qc(e,t,n);case 4:return ke(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=uo(t,null,r,n):Pc(e,t,r,n),t.child;case 11:return Fc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Wc(e,t),Pc(e,t,r,n),t.child;case 8:case 12:return Pc(e,t,t.pendingProps.children,n),t.child;case 10:return cl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ca(t),i=wa(i),r=r(i),t.flags|=1,Pc(e,t,r,n),t.child;case 14:return Ic(e,t,t.type,t.pendingProps,n);case 15:return Lc(e,t,t.type,t.pendingProps,n);case 19:return sl(e,t,n);case 31:return Uc(e,t,n);case 22:return Rc(e,t,n,t.pendingProps);case 24:return Ca(t),r=wa(Aa),e===null?(i=Ga(),i===null&&(i=q,a=ja(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},mo(t),_a(t,Aa,i)):((e.lanes&n)!==0&&(ho(e,t),So(t,null,null,n),xo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,_a(t,Aa,r),r!==i.cache&&ba(t,[Aa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),_a(t,Aa,r))),Pc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:V&&ea(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Wc(e,t),Pc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function pl(e){e.flags|=4}function ml(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw to=Za,Ya}}else e.flags&=-16777217}function hl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw to=Za,Ya}}function gl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ht(),e.lanes|=t,ud|=t)}function _l(e,t){if(!V)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),va(Aa),Ae(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ua(t)?pl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,fa())),W(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(pl(t),a===null?(W(t),ml(t,i,null,r,n)):(W(t),hl(t,a))):a?a===e.memoizedState?(W(t),t.flags&=-16777217):(pl(t),W(t),hl(t,a)):(e=e.memoizedProps,e!==r&&pl(t),W(t),ml(t,i,e,r,n)),null;case 27:if(Me(t),n=De.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return W(t),t.subtreeFlags&=-33554433,null}e=Te.current,ua(t)?ca(t,e):(e=hm(i,r,n),t.stateNode=e,pl(t))}return W(t),t.subtreeFlags&=-33554433,null;case 5:if(Me(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return W(t),t.subtreeFlags&=-33554433,null}if(a=Te.current,ua(t))ca(t,a);else{var o=lp(De.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Dt]=t,a[Ot]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&pl(t)}}return W(t),t.subtreeFlags&=-33554433,ml(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=De.current,ua(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=ra,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||sa(t,!0)}else e=lp(e).createTextNode(r),e[Dt]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ua(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Dt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Io(t),t):(Io(t),null);if(t.flags&128)throw Error(s(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ua(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Dt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),i=!1}else i=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Io(t),t):(Io(t),null)}return Io(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gl(t,t.updateQueue),W(t),null);case 4:return Ae(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,W(t),null;case 10:return va(t.type),W(t),null;case 19:if(zo(t),r=t.memoizedState,r===null)return W(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)_l(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Bo(e),a!==null){for(t.flags|=128,_l(r,!1),e=a.updateQueue,t.updateQueue=e,gl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Fi(n,e),n=n.sibling;return Ro(t,Lo.current&1|2),V&&Qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ge()>gd&&(t.flags|=128,i=!0,_l(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Bo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,gl(t,e),_l(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!V)return W(t),null}else 2*Ge()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,i=!0,_l(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ge(),e.sibling=null,a=Lo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||V?Ro(t,a):(n=a,N(Ao,t),N(Lo,n),jo===null&&(jo=t)),V&&Qi(t,r.treeForkCount),e}return W(t),null;case 22:case 23:return Io(t),ko(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&gl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&we(Wa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),va(Aa),W(t),null;case 25:return null;case 30:return t.flags|=33554432,W(t),null}throw Error(s(156,t.tag))}function yl(e,t){switch(ta(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return va(Aa),Ae(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Me(t),null;case 31:if(t.memoizedState!==null){if(Io(t),t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Io(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return zo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ae(),null;case 10:return va(t.type),null;case 22:case 23:return Io(t),ko(),e!==null&&we(Wa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return va(Aa),null;default:return null}}function bl(e,t){switch(ta(t),t.tag){case 3:va(Aa),Ae();break;case 26:case 27:case 5:Me(t);break;case 4:Ae();break;case 31:t.memoizedState!==null&&Io(t);break;case 13:Io(t);break;case 19:zo(t);break;case 10:va(t.type);break;case 22:case 23:Io(t),ko(),e!==null&&we(Wa);break;case 24:va(Aa)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wo(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=Sc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=_i(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ot]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yn)),Dl(e,r),R=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),R=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Dt]=e,t[Ot]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ql(e.child,t),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=yi(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=_i(r,n),a=yi(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=yi(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=yi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode);t=yi(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=_i(n,r),a=yi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=qr(e),Jr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Sc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=_i(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=yi(i.default,i.update),i!==`none`&&Gl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Sc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{wo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,R=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break e;case 22:n.memoizedState===null&&vu(n,r);break e;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Nt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(tt&&typeof tt.onCommitFiberUnmount==`function`)try{tt.onCommitFiberUnmount(et,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),R=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),R=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(s(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break e}break;case 5:bu=l.stateNode,xu=!1;break e;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(bu===null)throw Error(s(160));Cu(o,c,a),bu=null,xu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Ou(t,e,n),ju(e),i&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ku,Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[I]||r[Dt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Dt]=e,Rt(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Dt]=e,Rt(r),t=r}e.stateNode=t}}else iu||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):i.count--,n===null?iu||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),r!==null&&i&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=au,au=!1,Ou(t,e,n),au=a,ju(e),i&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{dn(t,``),R=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),i&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,R=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(R=!1,Wm=null,a=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=a,ju(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),R=!1;break;case 4:i=au,au=iu,r=qt(),a=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=a,R&&uu&&(du=!0),R=r,au=i;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ge()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||a,au=u||a,G=l||o,Ou(t,e,n),G=l,au=u,iu=c,ju(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||iu||G||(t=o||G,n=iu,r=G,iu=a||iu,G=t,Iu(e,2),iu=n,G=r),!a&&au||gu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:i&512&&(G||r===null||El(r,r.return)),i=qt(),a=uu,o=(n&335544064)===n,c=e.memoizedProps,uu=o&&yi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),o&&r!==null&&R&&(e.flags|=4),uu=a,R=i;break;case 21:break;case 7:i&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(jl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Al(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(dn(l,``),n.flags&=-33),Ll(e,Fl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=_i(a,o),o=_i(n.memoizedProps,o);var s=yi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Co(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ma(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ma(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ma(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break}if(i!==null){i.return=a,cu=i;break}cu=a}}}var Qu={getCacheForType:function(e){var t=wa(Aa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return wa(Aa).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:j.T===null?wt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||V){var e=ct;ct<<=1,!(ct&3932160)&&(ct=262144),ld=e}else ld=536870912}return e=Ao.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(_i(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),_t(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ft(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=a,sd|=a,i=4;break e}a=fd,fd=i,a!==null&&(fd===null?fd=a:fd.push.apply(fd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=md+300-Ge(),10<i)){if(Rd(r,t,ld,!td),dt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,a,`Throttled`,-0,0),i);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yn},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ge():(a&4194048)===a?hd-Ge():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Vr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=pt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-rt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&yt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ga=ha=null,is(e),io=null,ao=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Pi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=ft(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=pt(e,t),wi(),n}function Hd(e,t){H=null,j.H=mc,t===Ja||t===Xa?(t=no(),X=3):t===Ya?(t=no(),X=4):X=t===Mc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Ec(e,Hi(t,e.current)))}function Ud(){var e=Ao.current;return e===null?!0:(Y&4194048)===Y?jo===null:(Y&62914560)===Y||Y&536870912?e===jo:!1}function Wd(){var e=j.H;return j.H=mc,e===null?mc:e}function Gd(){var e=j.A;return j.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Ao.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Ao.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ga=ha=null,K=r,j.H=i,j.A=a,J===null&&(q=null,Y=0,wi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),i=Gd();q!==e||Y!==t?(_d=null,gd=Ge()+500,Vd(e,t)):nd=ft(e,t);e:do try{if(X!==0&&J!==null){t=J;var a=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,a,1);break;case 2:case 9:if(Qa(a)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},a.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Qa(a)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,a,7));break;case 5:var o=null;switch(J.tag){case 26:o=J.memoizedState;case 5:case 27:var c=J;if(o?Ym(o):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,a,5);break;case 6:X=0,ed=null,$d(e,t,a,6);break;case 8:Bd(),ad=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ga=ha=null,j.H=r,j.A=i,K=n,J===null?(q=null,Y=0,wi(),ad):0}function Xd(){for(;J!==null&&!Ue();)Zd(J)}function Zd(e){var t=fl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Kc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Kc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:is(t);var r=t;r===ra&&(V?(la(r),r.tag===5&&r.stateNode!=null&&(B=r.stateNode)):(la(r),V=!0));default:bl(n,t),t=J=Fi(t,id),t=fl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ga=ha=null,is(t),io=null,ao=0;var i=t.return;try{if(jc(e,i,t,n,Y)){ad=1,Ec(e,Hi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Ec(e,Hi(n,e.current)),J=null;return}t.flags&32768?(V||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ci,vt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Fa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ye,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,M.p=i,j.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=j.T,j.T=null;var i=M.p;M.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=qr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Kr(s.ownerDocument.documentElement,s)){if(c!==null&&Jr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Gr(s,h),v=Gr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,M.p=i,j.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,M.p=r,j.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,We();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),Ct(r),n=n.stateNode,tt&&typeof tt.onCommitFiberRoot==`function`)try{tt.onCommitFiberRoot(et,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=j.T,a=M.p,M.p=2,j.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{j.T=n,M.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ma(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ct(Sd),r=j.T,i=M.p;try{M.p=32>n?32:n,j.T=null,n=wd,wd=null;var a=bd,o=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(s(331));var c=K;if(K|=4,Yu(a.current),Vu(a,a.current,o,n),K=c,Df(0,!1),tt&&typeof tt.onPostCommitFiberRoot==`function`)try{tt.onPostCommitFiberRoot(et,a)}catch{}return!0}finally{M.p=i,j.T=r,uf(e,t)}}function pf(e,t,n){t=Hi(n,t),t=Oc(e.stateNode,t,2),e=_o(e,t,2),e!==null&&(_t(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Hi(n,e),n=kc(2),r=_o(t,n,2),r!==null&&(Ac(n,r,t,e),_t(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Ge()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=ht()),e=Di(e,t),e!==null&&(_t(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ve(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-rt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=dt(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ft(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ge(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-rt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=mt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=dt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&He(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ft(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&He(r),Ct(n)){case 2:case 8:n=Je;break;case 32:n=Ye;break;case 268435456:n=Ze;break;default:n=Ye}return r=jf.bind(null,e),n=Ve(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&He(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=dt(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ge()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?Ve(qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ra;e===0&&(e=st,st<<=1,!(st&261888)&&(st=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:vn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ot]||null).action),o=r.submitter;o&&(t=(t=o[Ot]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new zn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ec(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ec(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<mi.length;Lf++){var Rf=mi[Lf];hi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}hi(oi,`onAnimationEnd`),hi(si,`onAnimationIteration`),hi(ci,`onAnimationStart`),hi(`dblclick`,`onDoubleClick`),hi(`focusin`,`onFocus`),hi(`focusout`,`onBlur`),hi(li,`onTransitionRun`),hi(ui,`onTransitionStart`),hi(di,`onTransitionCancel`),hi(fi,`onTransitionEnd`),L(`onMouseEnter`,[`mouseout`,`mouseover`]),L(`onMouseLeave`,[`mouseout`,`mouseover`]),L(`onPointerEnter`,[`pointerout`,`pointerover`]),L(`onPointerLeave`,[`pointerout`,`pointerover`]),Ht(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ht(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ht(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ht(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[At];n===void 0&&(n=t[At]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Bt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!On||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Pt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Tn(function(){var r=a,i=xn(n),o=[];e:{var s=pi.get(e);if(s!==void 0){var c=zn,u=e;switch(e){case`keypress`:if(Pn(n)===0)break e;case`keydown`:case`keyup`:c=rr;break;case`focusin`:u=`focus`,c=Jn;break;case`focusout`:u=`blur`,c=Jn;break;case`beforeblur`:case`afterblur`:c=Jn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Kn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=qn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=or;break;case oi:case si:case ci:c=Yn;break;case fi:c=sr;break;case`scroll`:case`scrollend`:c=Vn;break;case`wheel`:c=cr;break;case`copy`:case`cut`:case`paste`:c=Xn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=ir;break;case`submit`:c=ar;break;case`toggle`:case`beforetoggle`:c=lr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=En(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==bn&&(u=n.relatedTarget||n.fromElement)&&(Pt(u)||u[kt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Pt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Kn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ir,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:It(s),h=c==null?u:It(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Pt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?E(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?It(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=kr;else if(Cr(s)){if(Ar)_=zr;else{_=Lr;var v=Ir}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&hn(r.elementType)&&(_=kr):_=Rr;if(_&&=_(e,r)){wr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?It(r):window,e){case`focusin`:(Cr(v)||v.contentEditable===`true`)&&(Xr=v,Zr=r,Qr=null);break;case`focusout`:Qr=Zr=Xr=null;break;case`mousedown`:$r=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:$r=!1,ei(o,n,i);break;case`selectionchange`:if(Yr)break;case`keydown`:case`keyup`:ei(o,n,i)}var y;if(dr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else yr?_r(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(mr&&n.locale!==`ko`&&(yr||b!==`onCompositionStart`?b===`onCompositionEnd`&&yr&&(y=Nn()):(An=i,jn=`value`in An?An.value:An.textContent,yr=!0)),v=Jf(r,b),0<v.length&&(b=new Zn(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=vr(n),y!==null&&(b.data=y)))),(y=pr?br(e,n):xr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Zn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=En(e,n),i!=null&&r.unshift(qf(e,i,a)),i=En(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=En(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=En(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&dn(e,``+r);else return;break;case`className`:Yt(e,`class`,r);break;case`tabIndex`:Yt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Yt(e,n,r);break;case`style`:mn(e,r,a);return;case`data`:if(t!==`object`){Yt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=yn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=vn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Jt(e,`popover`,r);break;case`xlinkActuate`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Jt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=gn.get(n)||n,Jt(e,n,r);else return}R=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:mn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)dn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=yn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Ot]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}R=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Jt(e,n,r)}return}R=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}on(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&cn(e,!!r,n,!0):cn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}un(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(hn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(R=!0),a=m;break;case`name`:m!==f&&(R=!0),i=m;break;case`checked`:m!==f&&(R=!0),u=m;break;case`defaultChecked`:m!==f&&(R=!0),d=m;break;case`value`:m!==f&&(R=!0),o=m;break;case`defaultValue`:m!==f&&(R=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}an(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(R=!0),p=a;break;case`defaultValue`:a!==l&&(R=!0),c=a;break;case`multiple`:a!==l&&(R=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?cn(e,!!n,n?[]:``,!1):cn(e,!!n,t,!0)):cn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(R=!0),p=i;break;case`defaultValue`:i!==a&&(R=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}ln(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(R=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(hn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Dt]=r,n[Ot]=t,np(n,e,t),Rt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[I]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Pt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Nt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[I])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===yn&&(e.onclick=null),Nt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Nt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=M.d;M.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ft(e);t!==null&&t.tag===5&&t.type===`form`?nc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=rn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Rt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+rn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+rn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+rn(n.imageSizes)+`"]`)):i+=`[href="`+rn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Mt]=!0,o.onload=o.onerror=function(){zt(o)}),Rt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+rn(r)+`"][href="`+rn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Rt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Lt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Rt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=De.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Lt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Lt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Lt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+rn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Mt]){r.loading=1;return}}else t=e.createElement(`link`),t[Mt]=!0,t.onload=t.onerror=zt.bind(null,t),np(t,`link`,n),Rt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+rn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+rn(n.href)+`"]`);if(r)return t.instance=r,Rt(r),r;var i=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Rt(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Rt(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Rt(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Rt(i),i):(r=n,(i=vm.get(a))&&(r=D({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Rt(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[I]||a[Dt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Rt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Rt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:A,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gt(0),this.hiddenUpdates=gt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Mi(3,null,null,t),e.current=a,a.stateNode=e,t=ja(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},mo(a),e}function uh(e){return e?(e=Ai,e):Ai}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=go(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=_o(e,r,t),n!==null&&(Pd(n,e,t),vo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Di(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=St(t);var n=Di(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function vh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ft(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ut(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-rt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Ge()+500,Df(0,!1))}}break;case 31:case 13:s=Di(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=xn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Pt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ke()){case qe:return 2;case Je:return 8;case Ye:case Xe:return 32;case Ze:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ft(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Pt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bn=r,n.target.dispatchEvent(r),bn=null}else return t=Ft(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ft(n);a!==null&&(e.splice(t,3),t-=3,ec(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ot]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ot]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[kt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=wt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{et=Jh.inject(qh),tt=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Cc,a=wc,o=Tc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[kt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function u(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:l(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var d=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},f=e=>{let t=d(e);return t.charAt(0).toUpperCase()+t.slice(1)},p=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function h(e){return e!=null}function g(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??m.width,a=e.size??e.height??m.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?p(...c):p(`lucide`,...s,...c),u=t.strokeWidth??m[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??m.width)/Number(t.size??t.width??m.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(m).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&h(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&h(t.width)&&{[r(`width`)]:t.width},...`height`in t&&h(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function _(e,t={}){return g(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var v=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},y=n(),b=(0,y.createContext)({}),x=()=>(0,y.useContext)(b),S=(0,y.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:m=24,strokeWidth:h=2,absoluteStrokeWidth:g=!1,nonScalingStroke:b=!1,color:S=`currentColor`,className:C=``}=x()??{},w=v(d),[T,E,D=[]]=_(u,{color:e??S,width:n??t??m,height:r??t??m,strokeWidth:i??h,absoluteStrokeWidth:a??g,nonScalingStroke:o??b,className:p(C,s),hasA11yProp:w,attributes:d});return(0,y.createElement)(T,{ref:f,...E},[...D.map(([e,t])=>(0,y.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function C(e,t=[],n=[]){let r=typeof e==`string`?u(e,t,n):e,i=(0,y.forwardRef)(({className:e,...t},n)=>(0,y.createElement)(S,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=f(r.name)),i}var w={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};w.node;var T=C(w),E={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};E.node;var D=C(E),ee={name:`book`,size:24,node:[[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}]]};ee.node;var te=C(ee),ne={name:`box`,size:24,node:[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`,key:`hh9hay`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`,key:`g66t2b`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}]]};ne.node;var O=C(ne),re={name:`briefcase`,size:24,node:[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]};re.node;var ie=C(re),k={name:`calculator`,size:24,node:[[`rect`,{width:`16`,height:`20`,x:`4`,y:`2`,rx:`2`,key:`1nb95v`}],[`line`,{x1:`8`,x2:`16`,y1:`6`,y2:`6`,key:`x4nwl0`}],[`line`,{x1:`16`,x2:`16`,y1:`14`,y2:`18`,key:`wjye3r`}],[`path`,{d:`M16 10h.01`,key:`1m94wz`}],[`path`,{d:`M12 10h.01`,key:`1nrarc`}],[`path`,{d:`M8 10h.01`,key:`19clt8`}],[`path`,{d:`M12 14h.01`,key:`1etili`}],[`path`,{d:`M8 14h.01`,key:`6423bh`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}],[`path`,{d:`M8 18h.01`,key:`lrp35t`}]]};k.node;var A=C(k),ae={name:`chart-column`,size:24,node:[[`path`,{d:`M3 3v16a2 2 0 0 0 2 2h16`,key:`c24i48`}],[`path`,{d:`M18 17V9`,key:`2bz60n`}],[`path`,{d:`M13 17V5`,key:`1frdt8`}],[`path`,{d:`M8 17v-3`,key:`17ska0`}]],aliases:[`bar-chart-3`]};ae.node;var oe=C(ae),se={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};se.node;var ce=C(se),le={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};le.node;var ue=C(le),de={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};de.node;var fe=C(de),pe={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};pe.node;var me=C(pe),he={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]};he.node;var ge=C(he),_e={name:`dumbbell`,size:24,node:[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`,key:`9m4mmf`}],[`path`,{d:`m2.5 21.5 1.4-1.4`,key:`17g3f0`}],[`path`,{d:`m20.1 3.9 1.4-1.4`,key:`1qn309`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`,key:`1t2c92`}],[`path`,{d:`m9.6 14.4 4.8-4.8`,key:`6umqxw`}]]};_e.node;var ve=C(_e),ye={name:`flame`,size:24,node:[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]};ye.node;var j=C(ye),M={name:`folder-code`,size:24,node:[[`path`,{d:`M10 10.5 8 13l2 2.5`,key:`m4t9c1`}],[`path`,{d:`m14 10.5 2 2.5-2 2.5`,key:`14w2eb`}],[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z`,key:`1u1bxd`}]]};M.node;var be=C(M),xe={name:`git-branch`,size:24,node:[[`path`,{d:`M15 6a9 9 0 0 0-9 9V3`,key:`1cii5b`}],[`circle`,{cx:`18`,cy:`6`,r:`3`,key:`1h7g24`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}]]};xe.node;var Se=C(xe),Ce={name:`graduation-cap`,size:24,node:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]};Ce.node;var we=C(Ce),N={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};N.node;var Te=C(N),Ee={name:`keyboard`,size:24,node:[[`path`,{d:`M10 8h.01`,key:`1r9ogq`}],[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M14 8h.01`,key:`1primd`}],[`path`,{d:`M16 12h.01`,key:`1l6xoz`}],[`path`,{d:`M18 8h.01`,key:`emo2bl`}],[`path`,{d:`M6 8h.01`,key:`x9i8wu`}],[`path`,{d:`M7 16h10`,key:`wp8him`}],[`path`,{d:`M8 12h.01`,key:`czm47f`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`,key:`18n3k1`}]]};Ee.node;var De=C(Ee),Oe={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};Oe.node;var ke=C(Oe),Ae={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};Ae.node;var je=C(Ae),Me={name:`list`,size:24,node:[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]};Me.node;var Ne=C(Me),Pe={name:`map`,size:24,node:[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]};Pe.node;var Fe=C(Pe),Ie={name:`medal`,size:24,node:[[`path`,{d:`M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15`,key:`143lza`}],[`path`,{d:`M11 12 5.12 2.2`,key:`qhuxz6`}],[`path`,{d:`m13 12 5.88-9.8`,key:`hbye0f`}],[`path`,{d:`M8 7h8`,key:`i86dvs`}],[`circle`,{cx:`12`,cy:`17`,r:`5`,key:`qbz8iq`}],[`path`,{d:`M12 18v-2h-.5`,key:`fawc4q`}]]};Ie.node;var Le=C(Ie),Re={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Re.node;var ze=C(Re),Be={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};Be.node;var Ve=C(Be),He={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]};He.node;var Ue=C(He),We={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]};We.node;var Ge=C(We),Ke={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};Ke.node;var qe=C(Ke),Je={name:`repeat`,size:24,node:[[`path`,{d:`m17 2 4 4-4 4`,key:`nntrym`}],[`path`,{d:`M3 11v-1a4 4 0 0 1 4-4h14`,key:`84bu3i`}],[`path`,{d:`m7 22-4-4 4-4`,key:`1wqhfi`}],[`path`,{d:`M21 13v1a4 4 0 0 1-4 4H3`,key:`1rx37r`}]]};Je.node;var Ye=C(Je),Xe={name:`rocket`,size:24,node:[[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,key:`qeys4`}],[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09`,key:`u4xsad`}],[`path`,{d:`M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z`,key:`676m9`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05`,key:`92ym6u`}]]};Xe.node;var Ze=C(Xe),Qe={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};Qe.node;var $e=C(Qe),et={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};et.node;var tt=C(et),nt={name:`shield-exclamation-point`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]],aliases:[`shield-alert`]};nt.node;var rt=C(nt),it={name:`square-function`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`path`,{d:`M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3`,key:`m1af9g`}],[`path`,{d:`M9 11.2h5.7`,key:`3zgcl2`}]],aliases:[`function-square`]};it.node;var at=C(it),ot={name:`square-terminal`,size:24,node:[[`path`,{d:`m7 11 2-2-2-2`,key:`1lz0vl`}],[`path`,{d:`M11 13h4`,key:`1p7l4v`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}]],aliases:[`terminal-square`]};ot.node;var st=C(ot),ct={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};ct.node;var lt=C(ct),ut={name:`step-back`,size:24,node:[[`path`,{d:`M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`,key:`19qhus`}],[`path`,{d:`M21 20V4`,key:`cb8qj8`}]]};ut.node;var dt=C(ut),ft={name:`step-forward`,size:24,node:[[`path`,{d:`M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`,key:`1ystz2`}],[`path`,{d:`M3 4v16`,key:`1ph11n`}]]};ft.node;var pt=C(ft),mt={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};mt.node;var ht=C(mt),gt={name:`target`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]};gt.node;var _t=C(gt),vt={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]};vt.node;var yt=C(vt),bt={name:`trophy`,size:24,node:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`,key:`pwuv1l`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`,key:`1y54w1`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`,key:`e30mpu`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`,key:`i0yafy`}]]};bt.node;var xt=C(bt),St={name:`type`,size:24,node:[[`path`,{d:`M12 4v16`,key:`1654pz`}],[`path`,{d:`M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2`,key:`e0r10z`}],[`path`,{d:`M9 20h6`,key:`s66wpe`}]]};St.node;var Ct=C(St),wt={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};wt.node;var Tt=C(wt),Et={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Et.node;var Dt=C(Et),Ot={name:`zap`,size:24,node:[[`path`,{d:`M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`,key:`1ozidm`}]]};Ot.node;var kt=C(Ot),At=c();function P(e,t,n,r,i,a,o=``){return{title:e,ask:t,answer:n,hint:i,tip:a,start:typeof o==`string`?o:``,options:Array.isArray(o)?o:[],kind:Array.isArray(o)?`Собери программу`:o.includes(`___`)?`Заполни пропуск`:o?`Исправь ошибку`:`Напиши код`,tests:r.map(([e,t])=>({input:e,output:t}))}}var F=`n = int(input())
`,jt=`a = int(input())
b = int(input())
`,I=`s = input()
`,Mt=[P(`Сдача`,`Из суммы a вычти стоимость b. Вставь знак операции.`,`-`,[[`100
37`,`63`],[`15
15`,`0`],[`8
10`,`-2`]],`Стоимость уменьшает сумму.`,`Запиши разность в порядке ввода.`,jt+`print(a ___ b)`),P(`Три упаковки`,`Прочитай число штук в упаковке. Выведи количество в трёх упаковках.`,F+`total = n * 3
print(total)`,[[`5`,`15`],[`1`,`3`],[`0`,`0`]],`Сначала узнай размер упаковки.`,`До вывода нужно вычислить total.`,[`print(total)`,`total = n * 3`,`n = int(input())`]),P(`Средний балл`,`Исправь формулу среднего двух чисел.`,jt+`print((a + b) / 2)`,[[`2
8`,`5.0`],[`5
8`,`6.5`],[`-2
2`,`0.0`]],`Сейчас делится лишь второе число.`,`Сначала сгруппируй сумму скобками.`,jt+`print(a + b / 2)`),P(`Полные команды`,`Сколько полных команд по 4 человека получится из n участников? Вставь оператор.`,`//`,[[`11`,`2`],[`3`,`0`],[`12`,`3`]],`Неполная команда не считается.`,`Нужно целочисленное деление.`,F+`print(n ___ 4)`),P(`Лишние детали`,`Детали раскладывают по 6. Вставь оператор для числа оставшихся деталей.`,`%`,[[`16`,`4`],[`12`,`0`],[`2`,`2`]],`Не считай полные коробки.`,`Найди остаток от деления.`,F+`print(n ___ 6)`),P(`Квадрат числа`,`Исправь код, чтобы получить вторую степень n.`,F+`print(n ** 2)`,[[`3`,`9`],[`-4`,`16`],[`0`,`0`]],`Удвоить и возвести в квадрат — разные действия.`,`Умножь число на себя.`,F+`print(n * 2)`),P(`Периметр рамки`,`Даны стороны прямоугольника. Выведи периметр.`,jt+`print(2 * (a + b))`,[[`3
5`,`16`],[`1
1`,`4`],[`10
2`,`24`]],`У рамки четыре стороны.`,`Каждая длина встречается дважды.`),P(`Последняя цифра`,`Выведи последнюю цифру неотрицательного целого.`,F+`print(n % 10)`,[[`123`,`3`],[`40`,`0`],[`7`,`7`]],`Отдели полные десятки.`,`Остаток при делении на десять меньше десяти.`),P(`Куб`,`Выведи объём куба с целым ребром n.`,F+`print(n ** 3)`,[[`4`,`64`],[`1`,`1`],[`12`,`1728`]],`Объём равен длине, умноженной на ширину и высоту.`,`У куба все три измерения равны.`),P(`Таймер`,`Переведи n секунд в полные минуты и оставшиеся секунды. Выведи через пробел.`,F+`print(n // 60, n % 60)`,[[`125`,`2 5`],[`59`,`0 59`],[`3600`,`60 0`]],`В минуте 60 секунд.`,`Один делитель даст и целую часть, и остаток.`),P(`Круговая трасса`,`Старт на отметке a метров. Пройдено b метров по кругу длиной 400 м. Выведи новую отметку от 0 до 399.`,jt+`print((a + b) % 400)`,[[`390
20`,`10`],[`0
800`,`0`],[`5
7`,`12`]],`Полные круги ничего не меняют.`,`Сначала сложи расстояния, потом отбрось целые круги.`),P(`Цифра десятков`,`Найди цифру десятков неотрицательного числа. Для однозначного выведи 0.`,F+`print(n // 10 % 10)`,[[`372`,`7`],[`9`,`0`],[`105`,`0`]],`Мысленно убери последнюю цифру.`,`Теперь найди последнюю цифру получившегося числа.`),P(`Микроавтобусы`,`Сколько машин на 8 мест понадобится для n человек? Пустой группе нужно 0 машин.`,F+`print((n + 7) // 8)`,[[`0`,`0`],[`8`,`1`],[`9`,`2`],[`23`,`3`]],`Даже один лишний пассажир требует ещё одну машину.`,`Попробуй добавить на единицу меньше вместимости перед целочисленным делением.`),P(`Сумма цифр`,`Введено положительное трёхзначное число. Сложи его цифры.`,F+`print(n // 100 + n // 10 % 10 + n % 10)`,[[`123`,`6`],[`908`,`17`],[`400`,`4`]],`Разбери число на сотни, десятки, единицы.`,`Сотни — полные сотни, десятки бери из числа без единиц.`),P(`Электронные часы`,`С полуночи прошло n секунд, возможно больше суток. Выведи часы от 0 до 23, минуты и секунды через пробел без ведущих нулей.`,F+`print(n // 3600 % 24, n // 60 % 60, n % 60)`,[[`3661`,`1 1 1`],[`86400`,`0 0 0`],[`90065`,`1 1 5`],[`59`,`0 0 59`]],`Отдельно посчитай полные часы и полные минуты.`,`Часы обнуляются каждые 24, а минуты и секунды каждые 60.`)],Nt=[P(`Вход по возрасту`,`Вставь сравнение. С 14 лет включительно выводи Да, иначе Нет.`,`>=`,[[`13`,`Нет`],[`14`,`Да`],[`20`,`Да`]],`Проверь граничный возраст.`,`Подходят и равные, и большие значения.`,F+`if n ___ 14:
    print("Да")
else:
    print("Нет")`),P(`Код доступа`,`Сравни введённый текст с 007. Исправь ошибку.`,I+`if s == "007":
    print("Открыто")
else:
    print("Закрыто")`,[[`007`,`Открыто`],[`7`,`Закрыто`],[`123`,`Закрыто`]],`Один знак равенства присваивает значение.`,`Для сравнения используют два одинаковых знака.`,I+`if s = "007":
    print("Открыто")
else:
    print("Закрыто")`),P(`Мороз`,`Если n меньше нуля, выведи Мороз. При любой погоде затем выведи Готово.`,F+`if n < 0:
    print("Мороз")
print("Готово")`,[[`-1`,`Мороз
Готово`],[`0`,`Готово`],[`2`,`Готово`]],`Только сообщение о морозе относится к условию.`,`Команда без отступа должна завершать программу.`,[`    print("Мороз")`,`print("Готово")`,`if n < 0:`,`n = int(input())`]),P(`Вторая проверка`,`Вставь ключевое слово, чтобы различать три знака числа.`,`elif`,[[`-8`,`минус`],[`0`,`ноль`],[`6`,`плюс`]],`Вторая проверка нужна только после ложной первой.`,`Между if и else идёт ветка с условием.`,F+`if n < 0:
    print("минус")
___ n == 0:
    print("ноль")
else:
    print("плюс")`),P(`В пределах`,`Допустимы числа от 1 до 10 включительно. Исправь проверку.`,F+`print(n >= 1 and n <= 10)`,[[`0`,`False`],[`10`,`True`],[`11`,`False`],[`1`,`True`]],`Обе границы должны соблюдаться сразу.`,`Для одновременного выполнения условий используй and.`,F+`print(n >= 1 or n <= 10)`),P(`Выходной`,`Номер дня от 1 до 7. Вставь связку для выходных.`,`or`,[[`6`,`True`],[`7`,`True`],[`3`,`False`]],`Номер дня не может одновременно равняться 6 и 7.`,`Достаточно одного совпадения.`,F+`print(n == 6 ___ n == 7)`),P(`Чётность`,`Выведи Чётное или Нечётное для целого числа.`,F+`if n % 2 == 0:
    print("Чётное")
else:
    print("Нечётное")`,[[`0`,`Чётное`],[`-3`,`Нечётное`],[`8`,`Чётное`]],`Проверь делимость на два.`,`У чётного числа нет остатка.`),P(`Большее число`,`Прочитай два числа и выведи большее. При равенстве выведи одно из них.`,jt+`if a > b:
    print(a)
else:
    print(b)`,[[`3
5`,`5`],[`-2
-8`,`-2`],[`4
4`,`4`]],`Сравни первое со вторым.`,`Равные значения можно обработать в else.`),P(`Расстояние до нуля`,`Выведи расстояние от целого числа до нуля без знака минус.`,F+`if n < 0:
    n = -n
print(n)`,[[`-7`,`7`],[`0`,`0`],[`8`,`8`]],`Положительные числа уже подходят.`,`У отрицательного числа поменяй знак.`),P(`Светофор`,`Для красный выведи Стой, для жёлтый — Жди, для зелёный — Иди, иначе Ошибка.`,I+`if s == "красный":
    print("Стой")
elif s == "жёлтый":
    print("Жди")
elif s == "зелёный":
    print("Иди")
else:
    print("Ошибка")`,[[`красный`,`Стой`],[`жёлтый`,`Жди`],[`зелёный`,`Иди`],[`синий`,`Ошибка`]],`Проверяй строку по очереди.`,`Оставь else для неизвестного цвета.`),P(`Рейтинг`,`За 90 и более баллов выведи A, за 70–89 выведи B, ниже — C.`,F+`if n >= 90:
    print("A")
elif n >= 70:
    print("B")
else:
    print("C")`,[[`90`,`A`],[`89`,`B`],[`70`,`B`],[`69`,`C`]],`Сначала проверь высший порог.`,`После первой неудачи число точно меньше 90.`),P(`Доставка`,`Вводятся сумма покупки и статус VIP или обычный. Доставка бесплатна для VIP или от 1000 рублей. Иначе добавь 150. Выведи итог.`,F+`status = input()
if n < 1000 and status != "VIP":
    n = n + 150
print(n)`,[[`800
VIP`,`800`],[`999
обычный`,`1149`],[`1000
обычный`,`1000`]],`Подумай, когда придётся платить.`,`Добавь стоимость только при невыполнении обеих льгот.`),P(`Безопасное деление`,`Если b равно 0, выведи Нельзя. Иначе выведи результат обычного деления a на b.`,jt+`if b == 0:
    print("Нельзя")
else:
    print(a / b)`,[[`1
0`,`Нельзя`],[`7
2`,`3.5`],[`0
4`,`0.0`]],`Проверь делитель до вычислений.`,`Деление должно находиться только в разрешённой ветке.`),P(`Треугольник`,`Даны три положительные длины. Выведи Да, если каждая меньше суммы двух других, иначе Нет.`,jt+`c = int(input())
if a < b+c and b < a+c and c < a+b:
    print("Да")
else:
    print("Нет")`,[[`3
4
5`,`Да`],[`1
1
2`,`Нет`],[`9
1
1`,`Нет`],[`1
7
2`,`Нет`]],`Неизвестно, какая сторона самая длинная.`,`Объедини три строгих неравенства через and.`),P(`Високосный год`,`Год високосный, если делится на 400 или делится на 4, но не на 100. Выведи Да или Нет.`,F+`if n % 400 == 0 or (n % 4 == 0 and n % 100 != 0):
    print("Да")
else:
    print("Нет")`,[[`2000`,`Да`],[`1900`,`Нет`],[`2024`,`Да`],[`2025`,`Нет`]],`Начни с исключения для четырёхсотлетий.`,`Объедини две проверки про 4 и 100 в скобках.`)],Pt=[P(`Повтори сигнал`,`Вставь имя функции, чтобы вывести ОК ровно n раз.`,`range`,[[`1`,`ОК`],[`3`,`ОК
ОК
ОК`],[`0`,``]],`Нужна последовательность из n чисел.`,`Функция начинает счёт с нуля.`,F+`for i in ___(n):
    print("ОК")`),P(`Номера мест`,`Исправь границы, чтобы вывести номера от 1 до n включительно по одному на строке.`,F+`for i in range(1, n+1):
    print(i)`,[[`3`,`1
2
3`],[`1`,`1`],[`0`,``]],`Правая граница не включается.`,`Передвинь конец на единицу вправо.`,F+`for i in range(1, n):
    print(i)`),P(`Чётные шаги`,`Выведи 0, 2, 4 и так далее до n включительно. Вставь шаг.`,`2`,[[`5`,`0
2
4`],[`0`,`0`],[`2`,`0
2`]],`Разность соседних чисел постоянна.`,`Третий аргумент задаёт прибавку.`,F+`for i in range(0,n+1,___):
    print(i)`),P(`Копилка`,`Сложи числа от 1 до n и выведи сумму один раз.`,F+`total = 0
for i in range(1,n+1):
    total = total + i
print(total)`,[[`4`,`10`],[`1`,`1`],[`0`,`0`]],`До начала цикла сумма равна нулю.`,`Строка с отступом идёт сразу после for.`,[`print(total)`,`    total = total + i`,`for i in range(1,n+1):`,`total = 0`,`n = int(input())`]),P(`Убывающий счётчик`,`Исправь цикл. Выведи числа от n до 1 по одному на строке.`,F+`while n > 0:
    print(n)
    n = n - 1`,[[`3`,`3
2
1`],[`1`,`1`],[`0`,``]],`Счётчик должен приближаться к нулю.`,`Уменьшай его после каждого вывода.`,F+`while n > 0:
    print(n)
    n = n - 2`),P(`До сигнала`,`Читай целые числа до первого нуля. Вставь слово, которое завершит цикл при нуле. Выведи число ненулевых значений.`,`break`,[[`3
4
0`,`2`],[`0`,`0`],[`-1
0
4`,`1`]],`Сигнал не должен увеличивать счётчик.`,`Нужно немедленно выйти из цикла.`,`count = 0
while True:
    x = int(input())
    if x == 0:
        ___
    count = count + 1
print(count)`),P(`Квадраты по порядку`,`Для чисел от 1 до n выведи их квадраты на отдельных строках.`,F+`for i in range(1,n+1):
    print(i ** 2)`,[[`4`,`1
4
9
16`],[`1`,`1`],[`0`,``]],`Возводи в квадрат текущий номер.`,`Вывод нужен внутри цикла.`),P(`Обратный отсчёт ракеты`,`Отсчитай от n до 1, затем выведи Пуск. Каждое сообщение с новой строки.`,F+`for i in range(n,0,-1):
    print(i)
print("Пуск")`,[[`3`,`3
2
1
Пуск`],[`0`,`Пуск`],[`1`,`1
Пуск`]],`Можно задать отрицательный шаг.`,`Пуск печатается один раз после цикла.`),P(`Факториал`,`Перемножь числа от 1 до n. Для n = 0 результат равен 1.`,F+`p = 1
for i in range(1,n+1):
    p = p * i
print(p)`,[[`0`,`1`],[`4`,`24`],[`6`,`720`]],`Храни накопленное произведение.`,`Умножение с нуля всегда оставит ноль. Начни с единицы.`),P(`Тренировки`,`Первое число n задаёт количество следующих строк с минутами занятий. Выведи сумму минут.`,F+`total = 0
for i in range(n):
    total = total + int(input())
print(total)`,[[`3
15
0
25`,`40`],[`1
50`,`50`],[`0`,`0`]],`Первое число не входит в сумму.`,`Читай очередную длительность внутри цикла.`),P(`Тёплые дни`,`Прочитай n, затем n температур. Сколько из них строго выше нуля?`,F+`count = 0
for i in range(n):
    t = int(input())
    if t > 0:
        count = count + 1
print(count)`,[[`4
0
2
-1
3`,`2`],[`2
-2
0`,`0`],[`1
12`,`1`]],`Считай дни, а не градусы.`,`Увеличивай счётчик на один только внутри if.`),P(`Первое удвоение`,`Начни с 1. Сколько удвоений нужно, чтобы получить число не меньше положительного n?`,F+`x = 1
k = 0
while x < n:
    x = x * 2
    k = k + 1
print(k)`,[[`1`,`0`],[`8`,`3`],[`9`,`4`],[`100`,`7`]],`Храни число и количество действий отдельно.`,`При равенстве цели цикл уже не нужен.`),P(`Сумма до нуля`,`Сложи целые числа до первого нуля, который обязательно есть во вводе. Всё после него игнорируй.`,`total = 0
while True:
    x = int(input())
    if x == 0:
        break
    total = total + x
print(total)`,[[`2
-1
0
9`,`1`],[`0`,`0`],[`10
20
0`,`30`]],`Заранее неизвестно число строк.`,`Каждый раз читай число и проверяй сигнал остановки.`),P(`Сумма всех цифр`,`Сложи цифры неотрицательного числа любой длины, используя арифметику.`,F+`total = 0
while n > 0:
    total = total + n % 10
    n = n // 10
print(total)`,[[`0`,`0`],[`10507`,`13`],[`9999`,`36`]],`Бери крайнюю правую цифру.`,`После прибавления остатка от деления на 10 удали цифру целочисленным делением.`),P(`Проверка простоты`,`Для целого n от 1 до 1000 выведи Да, если оно больше 1 и делится без остатка только на 1 и себя. Иначе Нет.`,F+`prime = n > 1
for i in range(2,n):
    if n % i == 0:
        prime = False
        break
if prime:
    print("Да")
else:
    print("Нет")`,[[`1`,`Нет`],[`2`,`Да`],[`9`,`Нет`],[`17`,`Да`],[`49`,`Нет`]],`Ищи хотя бы один делитель между 2 и n без самого n.`,`Сохрани результат в логической переменной и выведи после цикла.`)],Ft=[P(`Длина сообщения`,`Вставь имя функции, которая считает символы вместе с пробелами.`,`len`,[[`Код`,`3`],[`а б`,`3`],[``,`0`]],`Строка состоит из отдельных символов.`,`Нужна функция длины.`,I+`print(___(s))`),P(`Первая буква`,`Исправь индекс первого символа непустой строки.`,I+`print(s[0])`,[[`Код`,`К`],[`Я`,`Я`],[`123`,`1`]],`Нумерация начинается раньше единицы.`,`У второго символа индекс 1.`,I+`print(s[1])`),P(`Конец слова`,`Вставь индекс последнего символа непустой строки.`,`-1`,[[`Код`,`д`],[`А`,`А`],[`hello`,`o`]],`Можно считать с конца.`,`Последний символ на один шаг левее конца.`,I+`print(s[___])`),P(`Префикс`,`Выведи первые три символа или всю строку, если она короче. Исправь срез.`,I+`print(s[:3])`,[[`Питон`,`Пит`],[`да`,`да`],[`1234`,`123`]],`Правая граница не включается.`,`Нужны индексы 0, 1, 2.`,I+`print(s[:2])`),P(`Очистка имени`,`Убери пробелы по краям и переведи результат в нижний регистр.`,I+`clean = s.strip()
name = clean.lower()
print(name)`,[[`  ПаША `,`паша`],[`A B `,`a b`],[`  `,``]],`Сначала получи исходную строку.`,`Переменные появляются в порядке s, clean, name.`,[`print(name)`,`name = clean.lower()`,`s = input()`,`clean = s.strip()`]),P(`Объявление`,`Вставь название метода, переводящего буквы в верхний регистр.`,`upper`,[[`старт`,`СТАРТ`],[`a1Б`,`A1Б`],[`!`,`!`]],`Этот метод вызывают через точку.`,`Скобки уже есть, нужна английская команда для верхнего регистра.`,I+`print(s.___())`),P(`Середина`,`Убери первый и последний символы строки длиной не меньше двух.`,I+`print(s[1:-1])`,[[`[код]`,`код`],[`12`,``],[`abc`,`b`]],`Используй срез с двумя границами.`,`Начни со второго символа и остановись перед последним.`),P(`Зеркало`,`Выведи текст в обратном порядке, сохранив пробелы.`,I+`print(s[::-1])`,[[`abc`,`cba`],[`Я тут`,`тут Я`],[``,``]],`Для движения назад нужен отрицательный шаг.`,`Оставь обе границы среза пустыми.`),P(`Адрес страницы`,`Убери пробелы по краям, переведи в нижний регистр и замени каждый внутренний пробел дефисом.`,I+`print(s.strip().lower().replace(" ","-"))`,[[`  Мой Блог `,`мой-блог`],[`A  B`,`a--b`],[`X`,`x`]],`Удаляй крайние пробелы до замены.`,`Метод replace получает старый и новый фрагмент.`),P(`Поиск слова`,`Прочитай текст и искомый фрагмент. Выведи Да, если фрагмент есть в тексте без учёта регистра, иначе Нет.`,I+`word = input()
if word.lower() in s.lower():
    print("Да")
else:
    print("Нет")`,[[`Код Python
PY`,`Да`],[`Река
лес`,`Нет`],[`ДОМ
дом`,`Да`]],`Сделай регистр одинаковым у обеих строк.`,`Слева от in стоит искомый фрагмент.`),P(`Счётчик букв`,`Сколько раз русская буква а встречается в строке в любом регистре?`,I+`print(s.lower().count("а"))`,[[`Анапа`,`3`],[`код`,`0`],[`ААа`,`3`]],`Сначала приведи буквы к одному регистру.`,`Используй count с кириллической буквой.`),P(`Каждый второй`,`Выведи символы с индексами 0, 2, 4 и далее.`,I+`print(s[::2])`,[[`abcdef`,`ace`],[`12345`,`135`],[``,``]],`Начни с самого начала.`,`В срезе шаг указывают после второго двоеточия.`),P(`Только цифры`,`Оставь из текста только цифры от 0 до 9 в исходном порядке. Сохрани ведущие нули.`,I+`out = ""
for ch in s:
    if ch in "0123456789":
        out = out + ch
print(out)`,[[`тел. 01-23`,`0123`],[`нет`,``],[`42`,`42`]],`Начни с пустой строки и обойди текст по символам.`,`Принадлежность строке из десяти цифр проверь через in.`),P(`Гласные`,`Посчитай русские гласные в любом регистре. Учитывай а, е, ё, и, о, у, ы, э, ю, я.`,I+`k = 0
for ch in s.lower():
    if ch in "аеёиоуыэюя":
        k = k + 1
print(k)`,[[`Ёжик`,`2`],[`РИТМ`,`1`],[`брр`,`0`],[`Юлия`,`3`]],`Перебери буквы после смены регистра.`,`Увеличивай счётчик при совпадении с любой гласной.`),P(`Палиндром`,`Игнорируя пробелы и регистр, проверь, читается ли фраза одинаково в обе стороны. Выведи Да или Нет.`,I+`text = s.lower().replace(" ","")
if text == text[::-1]:
    print("Да")
else:
    print("Нет")`,[[`А роза упала на лапу Азора`,`Да`],[`Дом`,`Нет`],[`Аа`,`Да`],[`а б в`,`Нет`]],`Сначала нормализуй фразу.`,`Сравни очищенную строку с её перевёрнутой копией.`)],It=[P(`Калькулятор`,`Прочитай целое a, знак операции и целое b с отдельных строк. Для +, -, *, / выведи результат. При делении на ноль выведи Нельзя, для другого знака — Ошибка.`,`a = int(input())
op = input()
b = int(input())
if op == "+":
    print(a+b)
elif op == "-":
    print(a-b)
elif op == "*":
    print(a*b)
elif op == "/" and b == 0:
    print("Нельзя")
elif op == "/":
    print(a/b)
else:
    print("Ошибка")`,[[`2
+
3`,`5`],[`3
-
8`,`-5`],[`4
*
0`,`0`],[`7
/
2`,`3.5`],[`4
/
0`,`Нельзя`],[`4
?
1`,`Ошибка`]],`Знак оставь строкой, числа преобразуй.`,`Случай деления на ноль разбери раньше обычного деления.`),P(`Угадай число`,`Первая строка — секретное целое число от ведущего. Затем идут до трёх догадок игрока. Для каждой печатай Больше, если секрет больше догадки, Меньше, если меньше, или Угадал и сразу остановись. После трёх промахов добавь Конец.`,`secret = int(input())
won = False
for i in range(3):
    guess = int(input())
    if guess == secret:
        print("Угадал")
        won = True
        break
    elif guess < secret:
        print("Больше")
    else:
        print("Меньше")
if won == False:
    print("Конец")`,[[`4
4`,`Угадал`],[`8
2
9
8`,`Больше
Меньше
Угадал`],[`5
8
5
0`,`Меньше
Угадал`],[`10
1
2
3`,`Больше
Больше
Больше
Конец`]],`Секрет читается один раз до цикла.`,`Запоминай победу в bool и завершай цикл через break.`),P(`Конвертер величин`,`Прочитай целое расстояние и единицу cm, m или km. Выведи расстояние в метрах как float. При неизвестной единице выведи Ошибка.`,F+`unit = input()
if unit == "cm":
    print(n / 100)
elif unit == "m":
    print(float(n))
elif unit == "km":
    print(float(n * 1000))
else:
    print("Ошибка")`,[[`125
cm`,`1.25`],[`2
km`,`2000.0`],[`3
m`,`3.0`],[`8
mm`,`Ошибка`]],`В метре сто сантиметров, а в километре тысяча метров.`,`Для целых результатов явно используй float.`),P(`Генератор таблицы умножения`,`Введи число a и высоту b от 1 до 10. Для каждого i от 1 до b напечатай строку вида 3 * 2 = 6 с пробелами.`,jt+`for i in range(1,b+1):
    print(a, "*", i, "=", a*i)`,[[`3
2`,`3 * 1 = 3
3 * 2 = 6`],[`0
1`,`0 * 1 = 0`],[`-2
3`,`-2 * 1 = -2
-2 * 2 = -4
-2 * 3 = -6`]],`Сохраняй множитель a неизменным.`,`Передай в print пять аргументов. Знаки умножения и равенства напиши в кавычках.`),P(`Текстовая викторина`,`Выведи три вопроса по одному на строке. После каждого считай ответ, игнорируя регистр и крайние пробелы. Вопросы и верные ответы по порядку — Столица России? (Москва), Сколько будет 6 * 7? (42), Язык курса? (Python). В конце напечатай Баллы и число верных ответов через пробел.`,`score = 0
print("Столица России?")
if input().strip().lower() == "москва":
    score = score + 1
print("Сколько будет 6 * 7?")
if input().strip() == "42":
    score = score + 1
print("Язык курса?")
if input().strip().lower() == "python":
    score = score + 1
print("Баллы", score)`,[[` МОСКВА 
42
Python`,`3`],[`Анапа
42
JS`,`1`],[`Москва
0
PYTHON `,`2`],[`нет
41
C`,`0`]].map(([e,t])=>[e,`Столица России?
Сколько будет 6 * 7?
Язык курса?
Баллы `+t]),`Счёт начинается с нуля. Каждый правильный ответ приносит один балл.`,`Используй три независимых if. Вопросы печатай отдельно от input().`)],Lt=[P(`Две строки`,`Напечатай Код и готов на разных строках.`,`print("Код")
print("готов")`,[[``,`Код
готов`]],`В каждом вызове одно слово.`,`Проверь регистр и порядок.`),P(`Запас жизней`,`Создай lives с целым значением 3 и выведи его.`,`lives = 3
print(lives)`,[[``,`3`]],`Сначала дай числу имя.`,`Выведи переменную без кавычек.`),P(`Число из текста`,`Преобразуй строку "21" в целое x и выведи x + 1.`,`x = int("21")
print(x+1)`,[[``,`22`]],`Нужен тип int.`,`Сначала преобразуй текст, затем складывай.`),P(`Двойное эхо`,`Прочитай строку и выведи её дважды через пробел.`,I+`print(s,s)`,[[`А`,`А А`],[`007`,`007 007`]],`Прочитай только один раз.`,`Передай одно имя дважды через запятую.`),P(`Дюжины`,`Сколько полных дюжин и отдельных яиц в количестве n? В дюжине 12 штук. Выведи два числа через пробел.`,F+`print(n//12,n%12)`,[[`26`,`2 2`],[`6`,`0 6`],[`12`,`1 0`]],`Используй деление с остатком.`,`Делитель в обоих действиях одинаковый.`),P(`Бесплатный билет`,`Вход бесплатный для детей младше 7 и людей от 65 лет. По возрасту выведи Бесплатно или Платно.`,F+`if n < 7 or n >= 65:
    print("Бесплатно")
else:
    print("Платно")`,[[`6`,`Бесплатно`],[`7`,`Платно`],[`64`,`Платно`],[`65`,`Бесплатно`]],`Проверь крайние возрасты.`,`Достаточно одного из двух условий.`),P(`Сумма чётных`,`Найди сумму положительных чётных чисел до n включительно.`,F+`total = 0
for i in range(2,n+1,2):
    total = total + i
print(total)`,[[`1`,`0`],[`6`,`12`],[`9`,`20`]],`Шаг между чётными равен двум.`,`Начни с двух, закончи перед n + 1.`),P(`Инициалы`,`Прочитай имя и фамилию на разных строках. Выведи первые буквы заглавными без пробелов.`,I+`last = input()
print(s[0].upper()+last[0].upper())`,[[`павел
иванов`,`ПИ`],[`John
smith`,`JS`]],`Нужен первый символ каждой строки.`,`Соедини буквы через +, чтобы между ними не было пробела.`)];Lt[1].tests[0].check=`type(lives) is int and lives == 3`,Lt[2].tests[0].check=`type(x) is int and x == 21`;var Rt=[{title:`Письмо из файла`,ask:`Исправь режим и напечатай весь data.txt через один print.`,hint:`Не обнуляй файл.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    print(f.read())`,kind:`Исправь ошибку`,options:[],start:`with open("data.txt","w",encoding="utf8") as f:
    print(f.read())`,tests:[{input:``,output:`Юг
море`,files:{"data.txt":`Юг
море`}},{input:``,output:`чай`,files:{"data.txt":`чай`}},{input:``,output:``,files:{"data.txt":``}},{input:``,output:`Сок

чай
`,files:{"data.txt":`Сок

чай
`}},{input:``,output:`а б в`,files:{"data.txt":`а б в`}}]},{title:`Заголовок новости`,ask:`Напечатай первую строку без переноса или пустую строку. Файл data.txt.`,hint:`Не потеряй пробелы.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    print(f.readline().rstrip("\\n"))`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`Юг`,files:{"data.txt":`Юг
море`}},{input:``,output:`чай`,files:{"data.txt":`чай`}},{input:``,output:``,files:{"data.txt":``}},{input:``,output:`Сок`,files:{"data.txt":`Сок

чай
`}},{input:``,output:`а б в`,files:{"data.txt":`а б в`}}]},{title:`Размер сообщения`,ask:`Посчитай символы вместе с переносами. Файл data.txt.`,hint:`Прочитай всё сразу.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    print(len(f.read()))`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`7`,files:{"data.txt":`Юг
море`}},{input:``,output:`3`,files:{"data.txt":`чай`}},{input:``,output:`0`,files:{"data.txt":``}},{input:``,output:`9`,files:{"data.txt":`Сок

чай
`}},{input:``,output:`5`,files:{"data.txt":`а б в`}}]},{title:`Журнал смен`,ask:`Выведи число непустых строк, игнорируя пробельные. Файл data.txt.`,hint:`Очисти края каждой строки.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    n=0
    for line in f:
        if line.strip()!="":
            n+=1
    print(n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`2`,files:{"data.txt":`Юг
море`}},{input:``,output:`1`,files:{"data.txt":`чай`}},{input:``,output:`0`,files:{"data.txt":``}},{input:``,output:`2`,files:{"data.txt":`Сок

чай
`}},{input:``,output:`1`,files:{"data.txt":`а б в`}},{input:``,output:`1`,files:{"data.txt":` 
 да`}}]},{title:`Редактор статьи`,ask:`Выведи число слов. Файл data.txt.`,hint:`Разбей по любым пробелам.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    print(len(f.read().split()))`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`2`,files:{"data.txt":`Юг
море`}},{input:``,output:`1`,files:{"data.txt":`чай`}},{input:``,output:`0`,files:{"data.txt":``}},{input:``,output:`2`,files:{"data.txt":`Сок

чай
`}},{input:``,output:`3`,files:{"data.txt":`а б в`}}]},{title:`Выручка за смену`,ask:`Выведи сумму целых через пробелы или переносы. Файл data.txt.`,hint:`Начни с нуля.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    n=0
    for x in f.read().split():
        n+=int(x)
    print(n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`0`,files:{"data.txt":`2 -5
3`}},{input:``,output:`7`,files:{"data.txt":`7`}},{input:``,output:`16`,files:{"data.txt":`12 4`}},{input:``,output:`0`,files:{"data.txt":``}}]},{title:`Фильтр событий`,ask:`Из data.txt напечатай только строки с подстрокой из input.`,hint:`Проверь вхождение до печати.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`k=input()
with open("data.txt",encoding="utf8") as f:
    for x in f:
        if k in x:
            print(x.rstrip("\\n"))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`err`,output:`err1
err2`,files:{"data.txt":`err1
ok
err2`}},{input:`b`,output:``,files:{"data.txt":`a`}},{input:`Ю`,output:`Юг`,files:{"data.txt":`Юг`}}]},{title:`Новый статус`,ask:`Замени data.txt строкой ввода без переноса. При записи ничего не печатай, если не указано иначе.`,hint:`Используй режим замены.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt","w",encoding="utf8") as f:
    f.write(input())`,kind:`Напиши код`,options:[],start:``,tests:[{input:`Юг`,output:``,files:{"data.txt":`старый`},save:{"data.txt":`Юг`}},{input:`да`,output:``,files:{"data.txt":`старый`},save:{"data.txt":`да`}},{input:``,output:``,files:{"data.txt":`старый`},save:{"data.txt":``}}]},{title:`Дневник тренировок`,ask:`Добавь в конец data.txt строку ввода и перенос.`,hint:`Используй режим добавления.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt","a",encoding="utf8") as f:
    f.write(input()+"\\n")`,kind:`Напиши код`,options:[],start:``,tests:[{input:`зал`,output:``,files:{},save:{"data.txt":`зал
`}},{input:`зал`,output:``,files:{"data.txt":`бег
`},save:{"data.txt":`бег
зал
`}},{input:`зал`,output:``,files:{"data.txt":``},save:{"data.txt":`зал
`}}]},{title:`Путь по станциям`,ask:`Запиши слова из input в data.txt по одному на строку без последнего переноса.`,hint:`Соедини слова через перенос.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt","w",encoding="utf8") as f:
    f.write("\\n".join(input().split()))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`А Б В`,output:``,files:{"data.txt":`старое`},save:{"data.txt":`А
Б
В`}},{input:`Юг`,output:``,files:{"data.txt":`старое`},save:{"data.txt":`Юг`}},{input:``,output:``,files:{"data.txt":`старое`},save:{"data.txt":``}}]},{title:`Копия договора`,ask:`Скопируй data.txt в copy.txt без изменений.`,hint:`Сначала прочитай оригинал.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`with open("data.txt",encoding="utf8") as f:
    s=f.read()
with open("copy.txt","w",encoding="utf8") as f:
    f.write(s)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:``,files:{"data.txt":`Юг
море`},save:{"data.txt":`Юг
море`,"copy.txt":`Юг
море`}},{input:``,output:``,files:{"data.txt":`чай`},save:{"data.txt":`чай`,"copy.txt":`чай`}},{input:``,output:``,files:{"data.txt":``},save:{"data.txt":``,"copy.txt":``}},{input:``,output:``,files:{"data.txt":`Сок

чай
`},save:{"data.txt":`Сок

чай
`,"copy.txt":`Сок

чай
`}},{input:``,output:``,files:{"data.txt":`а б в`},save:{"data.txt":`а б в`,"copy.txt":`а б в`}}]},{title:`Резервная настройка`,ask:`Выведи очищенное по краям содержимое data.txt или Авто, если файл отсутствует.`,hint:`Пустой файл тоже существует.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`try:
    with open("data.txt",encoding="utf8") as f:
        print(f.read().strip())
except FileNotFoundError:
    print("Авто")`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`Авто`,files:{}},{input:``,output:`Тихо`,files:{"data.txt":` Тихо
`}},{input:``,output:``,files:{"data.txt":``}}]},{title:`Датчик температуры`,ask:`В data.txt измерение на каждой строке. Выведи максимум целых или Нет. Пропусти ошибки.`,hint:`Учитывай отрицательные числа.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`a=[]
with open("data.txt",encoding="utf8") as f:
    for x in f:
        try:
            a.append(int(x))
        except ValueError:
            continue
if len(a)>0:
    print(max(a))
else:
    print("Нет")`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`-2`,files:{"data.txt":`-2
x
-5`}},{input:``,output:`Нет`,files:{"data.txt":`о`}},{input:``,output:`9`,files:{"data.txt":`3
9`}}]},{title:`Имя профиля`,ask:`Выведи поле name из data.json или Гость при отсутствии ключа.`,hint:`Используй get.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
with open("data.json",encoding="utf8") as f:
    d=json.load(f)
print(d.get("name","Гость"))`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`Ира`,files:{"data.json":`{"name":"Ира"}`}},{input:``,output:`Гость`,files:{"data.json":`{}`}},{input:``,output:``,files:{"data.json":`{"name":""}`}}]},{title:`Доставка заказов`,ask:`В data.json список заказов с целым полем price. Выведи сумму.`,hint:`Каждый элемент — словарь.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
with open("data.json",encoding="utf8") as f:
    d=json.load(f)
s=0
for x in d:
    s+=x["price"]
print(s)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`0`,files:{"data.json":`[]`}},{input:``,output:`12`,files:{"data.json":`[{"price":4},{"price":8}]`}},{input:``,output:`7`,files:{"data.json":`[{"price":7}]`}}]},{title:`Настройки игрока`,ask:`Имя и целый уровень на отдельных строках. Создай data.json с name и level.`,hint:`Уровень должен остаться числом.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
d={"name":input(),"level":int(input())}
with open("data.json","w",encoding="utf8") as f:
    json.dump(d,f)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`Паша
0`,output:``,files:{},save:{"data.json":{name:`Паша`,level:0}}},{input:`А
1`,output:``,files:{},save:{"data.json":{name:`А`,level:1}}},{input:`X
2`,output:``,files:{},save:{"data.json":{name:`X`,level:2}}}]},{title:`Награда за день`,ask:`Добавь целое из input к score в data.json, сохрани остальные поля. Отсутствующий score равен 0.`,hint:`Читай перед перезаписью.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
with open("data.json",encoding="utf8") as f:
    d=json.load(f)
d["score"]=d.get("score",0)+int(input())
with open("data.json","w",encoding="utf8") as f:
    json.dump(d,f)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`3`,output:``,files:{"data.json":`{}`},save:{"data.json":{score:3}}},{input:`3`,output:``,files:{"data.json":`{"score": 5, "name": "\\u042f"}`},save:{"data.json":{score:8,name:`Я`}}},{input:`3`,output:``,files:{"data.json":`{"score": -1}`},save:{"data.json":{score:2}}}]},{title:`Проверка резервной копии`,ask:`Выведи длину списка data.json. При отсутствии выведи Нет файла, при порче — Ошибка.`,hint:`Раздели два исключения.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
try:
    import json
    with open("data.json",encoding="utf8") as f:
        d=json.load(f)
    print(len(d))
except FileNotFoundError:
    print("Нет файла")
except json.JSONDecodeError:
    print("Ошибка")`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`Нет файла`,files:{}},{input:``,output:`Ошибка`,files:{"data.json":`[`}},{input:``,output:`2`,files:{"data.json":`[1,2]`}}]},{title:`Список гостей`,ask:`В data.csv заголовок name,n. Выведи имена по порядку, каждое отдельно. В имени возможна запятая.`,hint:`Пропусти заголовок.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import csv
with open("data.csv",newline="",encoding="utf8") as f:
    for row in csv.DictReader(f):
        print(row["name"])`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`А, Б
Я`,files:{"data.csv":`name,n
"А, Б",2
Я,3`}},{input:``,output:``,files:{"data.csv":`name,n
`}},{input:``,output:`Ира`,files:{"data.csv":`name,n
Ира,7`}}]},{title:`Заполненные места`,ask:`В data.csv с заголовком name,n сложи целые n и выведи сумму.`,hint:`Преобразуй строку в число.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`n=0
import csv
with open("data.csv",newline="",encoding="utf8") as f:
    for row in csv.DictReader(f):
        n+=int(row["n"])
print(n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`5`,files:{"data.csv":`name,n
"А, Б",2
Я,3`}},{input:``,output:`0`,files:{"data.csv":`name,n
`}},{input:``,output:`7`,files:{"data.csv":`name,n
Ира,7`}}]},{title:`План поставки`,ask:`В data.csv заголовок item,qty. Напечатай названия с qty меньше порога из input по одному в строке.`,hint:`Проверь строгое сравнение.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`limit=int(input())
import csv
with open("data.csv",newline="",encoding="utf8") as f:
    for row in csv.DictReader(f):
        if int(row["qty"])<limit:
            print(row["item"])`,kind:`Напиши код`,options:[],start:``,tests:[{input:`3`,output:`б`,files:{"data.csv":`item,qty
а,3
б,2`}},{input:`4`,output:``,files:{"data.csv":`item,qty
в,10`}},{input:`2`,output:`м
к`,files:{"data.csv":`item,qty
м,1
к,0`}}]},{title:`Выдача пропуска`,ask:`Запиши в data.csv заголовок name,id и одну запись. Имя и код поступают по строкам. Сохрани нули.`,hint:`Код — строка.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import csv
with open("data.csv","w",newline="",encoding="utf8") as f:
    out=csv.writer(f)
    out.writerow(["name","id"])
    out.writerow([input(),input()])`,kind:`Напиши код`,options:[],start:``,tests:[{input:`Мир
007`,output:``,files:{},save:{"data.csv":[[`name`,`id`],[`Мир`,`007`]]}},{input:`А, Б
007`,output:``,files:{},save:{"data.csv":[[`name`,`id`],[`А, Б`,`007`]]}},{input:`"Юг"
007`,output:``,files:{},save:{"data.csv":[[`name`,`id`],[`"Юг"`,`007`]]}}]},{title:`Фильтр брака`,ask:`data.csv с заголовком day,value. Выведи сумму целых value и число некорректных значений через пробел.`,hint:`Обрабатывай исключение для каждой строки.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`s=0
bad=0
import csv
with open("data.csv",newline="",encoding="utf8") as f:
    for row in csv.DictReader(f):
        try:
            s+=int(row["value"])
        except ValueError:
            bad+=1
print(s,bad)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`4 1`,files:{"data.csv":`day,value
пн,4
вт,x`}},{input:``,output:`-2 0`,files:{"data.csv":`day,value
пн,-2`}},{input:``,output:`0 2`,files:{"data.csv":`day,value
а,
б,?`}}]},{title:`Счётчик запусков`,ask:`Увеличь целое из data.json на один, сохрани в JSON и напечатай. При отсутствии начинай с нуля.`,hint:`Отличай первый запуск от остальных.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
try:
    import json
    with open("data.json",encoding="utf8") as f:
        d=json.load(f)
except FileNotFoundError:
    d=0
d+=1
with open("data.json","w",encoding="utf8") as f:
    json.dump(d,f)
print(d)`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`1`,files:{},save:{"data.json":1}},{input:``,output:`4`,files:{"data.json":`3`},save:{"data.json":4}},{input:``,output:`100`,files:{"data.json":`99`},save:{"data.json":100}}]},{title:`Отчёт по отделам`,ask:`data.csv содержит team,points. Сложи целые баллы по командам, игнорируя нечисловые. Сохрани словарь в data.json и напечатай число команд с баллами.`,hint:`Добавляй команду только после успешного int.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`import json
d={}
import csv
with open("data.csv",newline="",encoding="utf8") as f:
    for row in csv.DictReader(f):
        try:
            n=int(row["points"])
        except ValueError:
            continue
        k=row["team"]
        d[k]=d.get(k,0)+n
with open("data.json","w",encoding="utf8") as f:
    json.dump(d,f)
print(len(d))`,kind:`Напиши код`,options:[],start:``,tests:[{input:``,output:`1`,files:{"data.csv":`team,points
А,2
А,4
Б,?`},save:{"data.json":{А:6}}},{input:``,output:`0`,files:{"data.csv":`team,points
`},save:{"data.json":{}}},{input:``,output:`2`,files:{"data.csv":`team,points
X,0
Y,-1`},save:{"data.json":{X:0,Y:-1}}}]},{title:`Пропуск в клуб`,ask:`Member(name) хранит name в одноимённом поле. Исправь инициализацию. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Локальное имя исчезает после вызова. Сохрани значение в поле объекта.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Member:
    def __init__(self,name): self.name=name`,kind:`Исправь ошибку`,options:[],start:`class Member:
    def __init__(self,name): name=name`,tests:[{input:`print(Member('Ян').name)`,output:`Ян`,probe:`print(Member('Ян').name)`},{input:`print(Member('Аня').name)`,output:`Аня`,probe:`print(Member('Аня').name)`},{input:`print(Member('Лев').name)`,output:`Лев`,probe:`print(Member('Лев').name)`}]},{title:`Два питомца`,ask:`Pet(name) хранит name в одноимённом поле. Имена разных питомцев независимы. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Проверь, что у каждого экземпляра своё имя.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Pet:
    def __init__(self,name): self.name=name`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Pet('Ян')
b=Pet("Кит")
b.name="Мур"
print(a.name)`,output:`Ян`,probe:`a=Pet('Ян')
b=Pet("Кит")
b.name="Мур"
print(a.name)`},{input:`a=Pet('Аня')
b=Pet("Кит")
b.name="Мур"
print(a.name)`,output:`Аня`,probe:`a=Pet('Аня')
b=Pet("Кит")
b.name="Мур"
print(a.name)`},{input:`a=Pet('Лев')
b=Pet("Кит")
b.name="Мур"
print(a.name)`,output:`Лев`,probe:`a=Pet('Лев')
b=Pet("Кит")
b.name="Мур"
print(a.name)`}]},{title:`Приветствие участника`,ask:`User(name) хранит name в одноимённом поле. greet() возвращает имя после «Привет, ». Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Имя нужно прочитать из текущего объекта.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class User:
    def __init__(self,name): self.name=name
    def greet(self): return "Привет, "+self.name`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(User('Ян').greet())`,output:`Привет, Ян`,probe:`print(User('Ян').greet())`},{input:`print(User('Аня').greet())`,output:`Привет, Аня`,probe:`print(User('Аня').greet())`},{input:`print(User('Лев').greet())`,output:`Привет, Лев`,probe:`print(User('Лев').greet())`}]},{title:`Билет на матч`,ask:`Ticket(price) хранит price в одноимённом поле. cost(n) возвращает цену n мест. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Цена одного места хранится в объекте, число мест приходит в метод.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Ticket:
    def __init__(self,price): self.price=price
    def cost(self,n): return self.price*n`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(Ticket(2).cost(3))`,output:`6`,probe:`print(Ticket(2).cost(3))`},{input:`print(Ticket(5).cost(3))`,output:`15`,probe:`print(Ticket(5).cost(3))`},{input:`print(Ticket(11).cost(3))`,output:`33`,probe:`print(Ticket(11).cost(3))`}]},{title:`Рамка фотографии`,ask:`Frame(w,h) хранит стороны, area() даёт площадь, perimeter() — периметр. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Для обоих методов нужны те же две стороны.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Frame:
    def __init__(self,w,h):
        self.w=w
        self.h=h
    def area(self): return self.w*self.h
    def perimeter(self): return 2*(self.w+self.h)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`f=Frame(2,4)
print(f.area(),f.perimeter())`,output:`8 12`,probe:`f=Frame(2,4)
print(f.area(),f.perimeter())`},{input:`f=Frame(5,4)
print(f.area(),f.perimeter())`,output:`20 18`,probe:`f=Frame(5,4)
print(f.area(),f.perimeter())`},{input:`f=Frame(11,4)
print(f.area(),f.perimeter())`,output:`44 30`,probe:`f=Frame(11,4)
print(f.area(),f.perimeter())`}]},{title:`Шагомер`,ask:`Steps(count) хранит count в одноимённом поле. walk(n) прибавляет n к count. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Сложи новое число шагов с прежним.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Steps:
    def __init__(self,count): self.count=count
    def walk(self,n): self.count+=n`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Steps(2)
s.walk(2)
s.walk(3)
print(s.count)`,output:`7`,probe:`s=Steps(2)
s.walk(2)
s.walk(3)
print(s.count)`},{input:`s=Steps(5)
s.walk(2)
s.walk(3)
print(s.count)`,output:`10`,probe:`s=Steps(5)
s.walk(2)
s.walk(3)
print(s.count)`},{input:`s=Steps(11)
s.walk(2)
s.walk(3)
print(s.count)`,output:`16`,probe:`s=Steps(11)
s.walk(2)
s.walk(3)
print(s.count)`}]},{title:`Батарея`,ask:`Battery(level) хранит level в одноимённом поле. charge(n) повышает заряд до максимума 100. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Выбери меньшее из полной ёмкости и нового уровня.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Battery:
    def __init__(self,level): self.level=level
    def charge(self,n): self.level=min(100,self.level+n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Battery(2)
s.charge(95)
print(s.level)`,output:`97`,probe:`s=Battery(2)
s.charge(95)
print(s.level)`},{input:`s=Battery(5)
s.charge(95)
print(s.level)`,output:`100`,probe:`s=Battery(5)
s.charge(95)
print(s.level)`},{input:`s=Battery(11)
s.charge(95)
print(s.level)`,output:`100`,probe:`s=Battery(11)
s.charge(95)
print(s.level)`}]},{title:`Термостат`,ask:`Heat(target) хранит target в одноимённом поле. warm(x) возвращает True, если x ниже цели, иначе False. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Сравнение уже возвращает логическое значение.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Heat:
    def __init__(self,target): self.target=target
    def warm(self,x): return x<self.target`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(Heat(2).warm(5))`,output:`False`,probe:`print(Heat(2).warm(5))`},{input:`print(Heat(5).warm(5))`,output:`False`,probe:`print(Heat(5).warm(5))`},{input:`print(Heat(11).warm(5))`,output:`True`,probe:`print(Heat(11).warm(5))`}]},{title:`Остаток поездок`,ask:`Pass(rides) хранит rides в одноимённом поле. use() списывает одну поездку и возвращает True, при нуле возвращает False. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Проверь остаток до списания.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Pass:
    def __init__(self,rides): self.rides=rides
    def use(self):
        if self.rides==0: return False
        self.rides-=1
        return True`,kind:`Напиши код`,options:[],start:``,tests:[{input:`p=Pass(0)
print(p.use(),p.rides)`,output:`False 0`,probe:`p=Pass(0)
print(p.use(),p.rides)`},{input:`p=Pass(1)
print(p.use(),p.rides)`,output:`True 0`,probe:`p=Pass(1)
print(p.use(),p.rides)`},{input:`p=Pass(6)
print(p.use(),p.rides)`,output:`True 5`,probe:`p=Pass(6)
print(p.use(),p.rides)`}]},{title:`Лифт`,ask:`Lift(floor) хранит floor в одноимённом поле. move(n) смещает этаж на n, минимум 1. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Ограничь снизу результат сложения.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Lift:
    def __init__(self,floor): self.floor=floor
    def move(self,n): self.floor=max(1,self.floor+n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`l=Lift(2)
l.move(-4)
print(l.floor)`,output:`1`,probe:`l=Lift(2)
l.move(-4)
print(l.floor)`},{input:`l=Lift(5)
l.move(-4)
print(l.floor)`,output:`1`,probe:`l=Lift(5)
l.move(-4)
print(l.floor)`},{input:`l=Lift(11)
l.move(-4)
print(l.floor)`,output:`7`,probe:`l=Lift(11)
l.move(-4)
print(l.floor)`}]},{title:`Плейлист`,ask:`Playlist() создаёт пустой список items. add(x) добавляет песню. У каждого экземпляра свой список. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Создавай коллекцию в конструкторе каждого экземпляра.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Playlist:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Playlist()
b=Playlist()
a.add('Ян')
print(*a.items,len(b.items))`,output:`Ян 0`,probe:`a=Playlist()
b=Playlist()
a.add('Ян')
print(*a.items,len(b.items))`},{input:`a=Playlist()
b=Playlist()
a.add('Аня')
print(*a.items,len(b.items))`,output:`Аня 0`,probe:`a=Playlist()
b=Playlist()
a.add('Аня')
print(*a.items,len(b.items))`},{input:`a=Playlist()
b=Playlist()
a.add('Лев')
print(*a.items,len(b.items))`,output:`Лев 0`,probe:`a=Playlist()
b=Playlist()
a.add('Лев')
print(*a.items,len(b.items))`}]},{title:`Оценки ученика`,ask:`Pupil(grades) хранит grades в одноимённом поле. average() даёт среднее, для пустого списка 0. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Перед делением проверь количество оценок.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Pupil:
    def __init__(self,grades): self.grades=grades
    def average(self):
        if len(self.grades)==0: return 0
        return sum(self.grades)/len(self.grades)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(Pupil([2, 3]).average())`,output:`2.5`,probe:`print(Pupil([2, 3]).average())`},{input:`print(Pupil([]).average())`,output:`0`,probe:`print(Pupil([]).average())`},{input:`print(Pupil([4]).average())`,output:`4.0`,probe:`print(Pupil([4]).average())`}]},{title:`Личная корзина`,ask:`Cart() создаёт пустую корзину. add(x) добавляет цену, total() возвращает сумму. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Сохраняй повторяющиеся покупки.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Cart:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)
    def total(self): return sum(self.items)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`c=Cart()
c.add(2)
c.add(4)
print(c.total(),Cart().total())`,output:`6 0`,probe:`c=Cart()
c.add(2)
c.add(4)
print(c.total(),Cart().total())`},{input:`c=Cart()
c.add(5)
c.add(4)
print(c.total(),Cart().total())`,output:`9 0`,probe:`c=Cart()
c.add(5)
c.add(4)
print(c.total(),Cart().total())`},{input:`c=Cart()
c.add(11)
c.add(4)
print(c.total(),Cart().total())`,output:`15 0`,probe:`c=Cart()
c.add(11)
c.add(4)
print(c.total(),Cart().total())`}]},{title:`Единый тариф`,ask:`Taxi(km) хранит km в одноимённом поле. Общий rate=5. price() умножает km на текущий тариф. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Обращайся к общей ставке в момент вызова.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Taxi:
    def __init__(self,km): self.km=km
    rate=5
    def price(self): return self.km*Taxi.rate`,kind:`Напиши код`,options:[],start:``,tests:[{input:`t=Taxi(2)
print(t.price())
Taxi.rate=7
print(t.price())`,output:`10
14`,probe:`t=Taxi(2)
print(t.price())
Taxi.rate=7
print(t.price())`},{input:`t=Taxi(5)
print(t.price())
Taxi.rate=7
print(t.price())`,output:`25
35`,probe:`t=Taxi(5)
print(t.price())
Taxi.rate=7
print(t.price())`},{input:`t=Taxi(11)
print(t.price())
Taxi.rate=7
print(t.price())`,output:`55
77`,probe:`t=Taxi(11)
print(t.price())
Taxi.rate=7
print(t.price())`}]},{title:`Ученик и наставник`,ask:`Person(name) хранит name. Наследник Student возвращает из badge() имя с префиксом «Ученик ». Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Оставь конструктор в родителе.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Person:
    def __init__(self,name): self.name=name
class Student(Person):
    def badge(self): return "Ученик "+self.name`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Student('Ян')
assert isinstance(s,Person)
print(s.badge())`,output:`Ученик Ян`,probe:`s=Student('Ян')
assert isinstance(s,Person)
print(s.badge())`},{input:`s=Student('Аня')
assert isinstance(s,Person)
print(s.badge())`,output:`Ученик Аня`,probe:`s=Student('Аня')
assert isinstance(s,Person)
print(s.badge())`},{input:`s=Student('Лев')
assert isinstance(s,Person)
print(s.badge())`,output:`Ученик Лев`,probe:`s=Student('Лев')
assert isinstance(s,Person)
print(s.badge())`}]},{title:`Карта сотрудника`,ask:`Person(name) хранит name. Наследник Worker(name,job) также хранит job. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Передай имя в конструктор родителя, должность запиши в наследнике.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Person:
    def __init__(self,name): self.name=name
class Worker(Person):
    def __init__(self,name,job):
        super().__init__(name)
        self.job=job`,kind:`Напиши код`,options:[],start:``,tests:[{input:`w=Worker('Ян',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`,output:`Ян врач`,probe:`w=Worker('Ян',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`},{input:`w=Worker('Аня',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`,output:`Аня врач`,probe:`w=Worker('Аня',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`},{input:`w=Worker('Лев',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`,output:`Лев врач`,probe:`w=Worker('Лев',"врач")
assert isinstance(w,Person)
print(w.name,w.job)`}]},{title:`Семейный тариф`,ask:`Plan(price) хранит price и возвращает её в cost(). Наследник Family удваивает cost(). Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Измени только метод вычисления цены.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Plan:
    def __init__(self,price): self.price=price
    def cost(self): return self.price
class Family(Plan):
    def cost(self): return super().cost()*2`,kind:`Напиши код`,options:[],start:``,tests:[{input:`assert issubclass(Family,Plan)
print(Plan(2).cost(),Family(2).cost())`,output:`2 4`,probe:`assert issubclass(Family,Plan)
print(Plan(2).cost(),Family(2).cost())`},{input:`assert issubclass(Family,Plan)
print(Plan(5).cost(),Family(5).cost())`,output:`5 10`,probe:`assert issubclass(Family,Plan)
print(Plan(5).cost(),Family(5).cost())`},{input:`assert issubclass(Family,Plan)
print(Plan(11).cost(),Family(11).cost())`,output:`11 22`,probe:`assert issubclass(Family,Plan)
print(Plan(11).cost(),Family(11).cost())`}]},{title:`Подписка с доплатой`,ask:`Plan(price) хранит price и возвращает её в cost(). Наследник Plus(price,extra) прибавляет extra в cost(). Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Не смешивай базовую цену и доплату.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Plan:
    def __init__(self,price): self.price=price
    def cost(self): return self.price
class Plus(Plan):
    def __init__(self,price,extra):
        super().__init__(price)
        self.extra=extra
    def cost(self): return super().cost()+self.extra`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Plus(2,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`,output:`2 5`,probe:`a=Plus(2,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`},{input:`a=Plus(5,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`,output:`5 8`,probe:`a=Plus(5,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`},{input:`a=Plus(11,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`,output:`11 14`,probe:`a=Plus(11,3)
assert isinstance(a,Plan)
print(a.price,a.cost())`}]},{title:`Продление абонемента`,ask:`Plan(price) хранит price и возвращает её в cost(). Annual наследует Plan и берёт цену 10 месяцев в cost(). StudentYear наследует Annual и возвращает половину целым числом. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Второй уровень наследования обращается к годовому плану.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Plan:
    def __init__(self,price): self.price=price
    def cost(self): return self.price
class Annual(Plan):
    def cost(self): return self.price*10
class StudentYear(Annual):
    def cost(self): return super().cost()//2`,kind:`Напиши код`,options:[],start:``,tests:[{input:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(2).cost(),StudentYear(2).cost())`,output:`20 10`,probe:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(2).cost(),StudentYear(2).cost())`},{input:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(5).cost(),StudentYear(5).cost())`,output:`50 25`,probe:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(5).cost(),StudentYear(5).cost())`},{input:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(11).cost(),StudentYear(11).cost())`,output:`110 55`,probe:`assert issubclass(StudentYear,Annual) and issubclass(Annual,Plan)
print(Annual(11).cost(),StudentYear(11).cost())`}]},{title:`Склад без минуса`,ask:`Stock(n) хранит остаток _n, left() возвращает его. take(k) уменьшает запас только при 0 < k ≤ остатку. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Проверь обе границы до изменения остатка.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Stock:
    def __init__(self,n): self._n=n
    def left(self): return self._n
    def take(self,k):
        if k>0 and k<=self._n: self._n-=k`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Stock(5)
s.take(2)
print(s.left(),s._n)`,output:`3 3`,probe:`s=Stock(5)
s.take(2)
print(s.left(),s._n)`},{input:`s=Stock(5)
s.take(5)
print(s.left(),s._n)`,output:`0 0`,probe:`s=Stock(5)
s.take(5)
print(s.left(),s._n)`},{input:`s=Stock(5)
s.take(7)
print(s.left(),s._n)`,output:`5 5`,probe:`s=Stock(5)
s.take(7)
print(s.left(),s._n)`},{input:`s=Stock(5)
s.take(-1)
print(s.left(),s._n)`,output:`5 5`,probe:`s=Stock(5)
s.take(-1)
print(s.left(),s._n)`}]},{title:`Очки без перезаписи`,ask:`Score() задаёт внутреннее __points равным нулю. earn(n) прибавляет положительные n. read() возвращает очки. Внешнее присваивание points не влияет на них. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Отдели внутреннее имя с двумя подчёркиваниями от внешнего.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Score:
    def __init__(self): self.__points=0
    def earn(self,n):
        if n>0: self.__points+=n
    def read(self): return self.__points`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Score()
s.earn(2)
s.points=99
s.earn(-1)
print(s.read())`,output:`2`,probe:`s=Score()
s.earn(2)
s.points=99
s.earn(-1)
print(s.read())`},{input:`s=Score()
s.earn(5)
s.points=99
s.earn(-1)
print(s.read())`,output:`5`,probe:`s=Score()
s.earn(5)
s.points=99
s.earn(-1)
print(s.read())`},{input:`s=Score()
s.earn(11)
s.points=99
s.earn(-1)
print(s.read())`,output:`11`,probe:`s=Score()
s.earn(11)
s.points=99
s.earn(-1)
print(s.read())`}]},{title:`Копия истории`,ask:`History() создаёт пустую историю. add(x) добавляет событие. events() возвращает независимую копию списка. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Возвращай копию списка, иначе внешние изменения затронут историю.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class History:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)
    def events(self): return self.items.copy()`,kind:`Напиши код`,options:[],start:``,tests:[{input:`h=History()
h.add('Ян')
a=h.events()
a.clear()
print(*h.events())`,output:`Ян`,probe:`h=History()
h.add('Ян')
a=h.events()
a.clear()
print(*h.events())`},{input:`h=History()
h.add('Аня')
a=h.events()
a.clear()
print(*h.events())`,output:`Аня`,probe:`h=History()
h.add('Аня')
a=h.events()
a.clear()
print(*h.events())`},{input:`h=History()
h.add('Лев')
a=h.events()
a.clear()
print(*h.events())`,output:`Лев`,probe:`h=History()
h.add('Лев')
a=h.events()
a.clear()
print(*h.events())`}]},{title:`Ценник со скидкой`,ask:`Sale(price) хранит price в одноимённом поле. Свойство final даёт 80% текущей цены с округлением вниз. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Умножай до целочисленного деления.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Sale:
    def __init__(self,price): self.price=price
    @property
    def final(self): return self.price*80//100`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Sale(0)
s.price=2
assert isinstance(Sale.final,property)
print(s.final)`,output:`1`,probe:`s=Sale(0)
s.price=2
assert isinstance(Sale.final,property)
print(s.final)`},{input:`s=Sale(0)
s.price=5
assert isinstance(Sale.final,property)
print(s.final)`,output:`4`,probe:`s=Sale(0)
s.price=5
assert isinstance(Sale.final,property)
print(s.final)`},{input:`s=Sale(0)
s.price=11
assert isinstance(Sale.final,property)
print(s.final)`,output:`8`,probe:`s=Sale(0)
s.price=11
assert isinstance(Sale.final,property)
print(s.final)`}]},{title:`Громкость плеера`,ask:`Sound(n) имеет свойство volume. При создании и присваивании ограничь значение от 0 до 10. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`При создании объекта тоже воспользуйся setter.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Sound:
    def __init__(self,n): self.volume=n
    @property
    def volume(self): return self._v
    @volume.setter
    def volume(self,n): self._v=max(0,min(10,n))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`s=Sound(-1)
print(s.volume)
s.volume=10--1
print(s.volume)`,output:`0
10`,probe:`s=Sound(-1)
print(s.volume)
s.volume=10--1
print(s.volume)`},{input:`s=Sound(4)
print(s.volume)
s.volume=10-4
print(s.volume)`,output:`4
6`,probe:`s=Sound(4)
print(s.volume)
s.volume=10-4
print(s.volume)`},{input:`s=Sound(12)
print(s.volume)
s.volume=10-12
print(s.volume)`,output:`10
0`,probe:`s=Sound(12)
print(s.volume)
s.volume=10-12
print(s.volume)`}]},{title:`Каналы связи`,ask:`Mail и SMS имеют send(text), возвращающий текст с префиксом «Почта » и «СМС » соответственно. notify(channel,text) возвращает вызов send. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Функция notify находится вне классов.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Mail:
    def send(self,text): return "Почта "+text
class SMS:
    def send(self,text): return "СМС "+text
def notify(channel,text): return channel.send(text)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(notify(Mail(),'Ян'),notify(SMS(),'Ян'))`,output:`Почта Ян СМС Ян`,probe:`print(notify(Mail(),'Ян'),notify(SMS(),'Ян'))`},{input:`print(notify(Mail(),'Аня'),notify(SMS(),'Аня'))`,output:`Почта Аня СМС Аня`,probe:`print(notify(Mail(),'Аня'),notify(SMS(),'Аня'))`},{input:`print(notify(Mail(),'Лев'),notify(SMS(),'Лев'))`,output:`Почта Лев СМС Лев`,probe:`print(notify(Mail(),'Лев'),notify(SMS(),'Лев'))`}]},{title:`Площадь выставки`,ask:`Square(a) и Rect(a,b) возвращают площадь через area(). Функция space(items) суммирует площади произвольных объектов с area(). Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Не проверяй тип фигуры, вызывай её метод.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Square:
    def __init__(self,a): self.a=a
    def area(self): return self.a**2
class Rect:
    def __init__(self,a,b):
        self.a=a
        self.b=b
    def area(self): return self.a*self.b
def space(items):
    s=0
    for x in items: s+=x.area()
    return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(space([Square(2),Rect(2,2)]),space([]))`,output:`8 0`,probe:`print(space([Square(2),Rect(2,2)]),space([]))`},{input:`print(space([Square(5),Rect(5,2)]),space([]))`,output:`35 0`,probe:`print(space([Square(5),Rect(5,2)]),space([]))`},{input:`print(space([Square(11),Rect(11,2)]),space([]))`,output:`143 0`,probe:`print(space([Square(11),Rect(11,2)]),space([]))`}]},{title:`Конвейер строк`,ask:`Upper и Trim имеют apply(s), возвращающий строку в верхнем регистре и строку без крайних пробелов соответственно. transform(s,steps) последовательно применяет список таких объектов. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Результат каждого шага становится входом следующего.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Upper:
    def apply(self,s): return s.upper()
class Trim:
    def apply(self,s): return s.strip()
def transform(s,steps):
    for step in steps: s=step.apply(s)
    return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(transform(" "+'Ян'+" ",[Trim(),Upper()]))`,output:`ЯН`,probe:`print(transform(" "+'Ян'+" ",[Trim(),Upper()]))`},{input:`print(transform(" "+'Аня'+" ",[Trim(),Upper()]))`,output:`АНЯ`,probe:`print(transform(" "+'Аня'+" ",[Trim(),Upper()]))`},{input:`print(transform(" "+'Лев'+" ",[Trim(),Upper()]))`,output:`ЛЕВ`,probe:`print(transform(" "+'Лев'+" ",[Trim(),Upper()]))`}]},{title:`Почасовая оплата`,ask:`Fixed(n) возвращает n из pay(hours). Hourly(n) возвращает n за каждый час. payroll(staff,hours) складывает выплаты. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Один вызов pay подходит обоим классам.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Fixed:
    def __init__(self,n): self.n=n
    def pay(self,hours): return self.n
class Hourly(Fixed):
    def pay(self,hours): return self.n*hours
def payroll(staff,hours):
    s=0
    for x in staff: s+=x.pay(hours)
    return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(payroll([Fixed(7),Hourly(3)],2))`,output:`13`,probe:`print(payroll([Fixed(7),Hourly(3)],2))`},{input:`print(payroll([Fixed(7),Hourly(3)],5))`,output:`22`,probe:`print(payroll([Fixed(7),Hourly(3)],5))`},{input:`print(payroll([Fixed(7),Hourly(3)],11))`,output:`40`,probe:`print(payroll([Fixed(7),Hourly(3)],11))`}]},{title:`Адрес доставки`,ask:`Address(city) хранит city. Order(address) хранит объект address. Метод destination() заказа возвращает текущий город. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Храни адрес целиком, поскольку город может измениться.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Address:
    def __init__(self,city): self.city=city
class Order:
    def __init__(self,address): self.address=address
    def destination(self): return self.address.city`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Address("Х")
o=Order(a)
a.city='Ян'
print(o.destination())`,output:`Ян`,probe:`a=Address("Х")
o=Order(a)
a.city='Ян'
print(o.destination())`},{input:`a=Address("Х")
o=Order(a)
a.city='Аня'
print(o.destination())`,output:`Аня`,probe:`a=Address("Х")
o=Order(a)
a.city='Аня'
print(o.destination())`},{input:`a=Address("Х")
o=Order(a)
a.city='Лев'
print(o.destination())`,output:`Лев`,probe:`a=Address("Х")
o=Order(a)
a.city='Лев'
print(o.destination())`}]},{title:`Заряд робота`,ask:`Cell(n) хранит n. Robot(n) создаёт внутри себя объект Cell в поле cell. step() расходует единицу, пока она есть. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Меняй поле вложенного объекта батареи.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Cell:
    def __init__(self,n): self.n=n
class Robot:
    def __init__(self,n): self.cell=Cell(n)
    def step(self):
        if self.cell.n>0: self.cell.n-=1`,kind:`Напиши код`,options:[],start:``,tests:[{input:`r=Robot(0)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`,output:`0`,probe:`r=Robot(0)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`},{input:`r=Robot(1)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`,output:`0`,probe:`r=Robot(1)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`},{input:`r=Robot(5)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`,output:`3`,probe:`r=Robot(5)
assert isinstance(r.cell,Cell)
r.step()
r.step()
print(r.cell.n)`}]},{title:`Команда на турнир`,ask:`Player(name) хранит name. Team() ведёт список items. add(p) добавляет игрока. names() возвращает список имён в порядке добавления. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Запоминай игроков, а список имён строй при запросе.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Player:
    def __init__(self,name): self.name=name
class Team:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)
    def names(self):
        a=[]
        for p in self.items: a.append(p.name)
        return a`,kind:`Напиши код`,options:[],start:``,tests:[{input:`t=Team()
t.add(Player('Ян'))
t.add(Player("Ю"))
print(*t.names())`,output:`Ян Ю`,probe:`t=Team()
t.add(Player('Ян'))
t.add(Player("Ю"))
print(*t.names())`},{input:`t=Team()
t.add(Player('Аня'))
t.add(Player("Ю"))
print(*t.names())`,output:`Аня Ю`,probe:`t=Team()
t.add(Player('Аня'))
t.add(Player("Ю"))
print(*t.names())`},{input:`t=Team()
t.add(Player('Лев'))
t.add(Player("Ю"))
print(*t.names())`,output:`Лев Ю`,probe:`t=Team()
t.add(Player('Лев'))
t.add(Player("Ю"))
print(*t.names())`}]},{title:`Стоимость отправки`,ask:`Box(kg) хранит вес kg. Parcel(boxes) хранит список boxes. fee(rate) возвращает суммарный вес, умноженный на ставку. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Посчитай вес всех коробок до умножения на ставку.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Box:
    def __init__(self,kg): self.kg=kg
class Parcel:
    def __init__(self,boxes): self.boxes=boxes
    def fee(self,rate):
        s=0
        for b in self.boxes: s+=b.kg
        return s*rate`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(Parcel([Box(3),Box(2)]).fee(2))`,output:`10`,probe:`print(Parcel([Box(3),Box(2)]).fee(2))`},{input:`print(Parcel([Box(3),Box(5)]).fee(2))`,output:`16`,probe:`print(Parcel([Box(3),Box(5)]).fee(2))`},{input:`print(Parcel([Box(3),Box(11)]).fee(2))`,output:`28`,probe:`print(Parcel([Box(3),Box(11)]).fee(2))`}]},{title:`Этикетка полки`,ask:`Shelf(name) хранит name в одноимённом поле. При печати выводится «Полка » и имя. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Метод представления возвращает строку без print.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Shelf:
    def __init__(self,name): self.name=name
    def __str__(self): return "Полка "+self.name`,kind:`Напиши код`,options:[],start:``,tests:[{input:`print(Shelf('Ян'))`,output:`Полка Ян`,probe:`print(Shelf('Ян'))`},{input:`print(Shelf('Аня'))`,output:`Полка Аня`,probe:`print(Shelf('Аня'))`},{input:`print(Shelf('Лев'))`,output:`Полка Лев`,probe:`print(Shelf('Лев'))`}]},{title:`Размер рюкзака`,ask:`Pack() изначально пуст. add(x) добавляет предмет, len объекта возвращает количество предметов. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Метод длины возвращает число элементов внутреннего списка.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Pack:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)
    def __len__(self): return len(self.items)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`p=Pack()
for i in range(2): p.add(i)
print(len(p))`,output:`2`,probe:`p=Pack()
for i in range(2): p.add(i)
print(len(p))`},{input:`p=Pack()
for i in range(5): p.add(i)
print(len(p))`,output:`5`,probe:`p=Pack()
for i in range(5): p.add(i)
print(len(p))`},{input:`p=Pack()
for i in range(11): p.add(i)
print(len(p))`,output:`11`,probe:`p=Pack()
for i in range(11): p.add(i)
print(len(p))`}]},{title:`Очередь печати`,ask:`Job(pages) хранит pages. Printer() принимает задания методом add(x). next_job() возвращает и удаляет первое задание или None. pages() даёт сумму ожидающих страниц. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Удаляй самое старое задание, остальные оставь в очереди.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Job:
    def __init__(self,pages): self.pages=pages
class Printer:
    def __init__(self): self.items=[]
    def add(self,x): self.items.append(x)
    def next_job(self):
        if len(self.items)>0: return self.items.pop(0)
        return None
    def pages(self):
        n=0
        for j in self.items: n+=j.pages
        return n`,kind:`Напиши код`,options:[],start:``,tests:[{input:`p=Printer()
print(p.next_job())
p.add(Job(2))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`,output:`None
6 2 4`,probe:`p=Printer()
print(p.next_job())
p.add(Job(2))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`},{input:`p=Printer()
print(p.next_job())
p.add(Job(5))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`,output:`None
9 5 4`,probe:`p=Printer()
print(p.next_job())
p.add(Job(5))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`},{input:`p=Printer()
print(p.next_job())
p.add(Job(11))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`,output:`None
15 11 4`,probe:`p=Printer()
print(p.next_job())
p.add(Job(11))
p.add(Job(4))
print(p.pages(),p.next_job().pages,p.pages())`}]},{title:`Перевод между кошельками`,ask:`Wallet(balance) хранит balance в одноимённом поле. send(other,n) переводит положительную доступную сумму другому кошельку, возвращает True при успехе и False при отказе. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`До изменения обоих полей проверь сумму и доступный остаток.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Wallet:
    def __init__(self,balance): self.balance=balance
    def send(self,other,n):
        if n<=0 or n>self.balance: return False
        self.balance-=n
        other.balance+=n
        return True`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,2),a.balance,b.balance)`,output:`True 3 3`,probe:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,2),a.balance,b.balance)`},{input:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,5),a.balance,b.balance)`,output:`True 0 6`,probe:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,5),a.balance,b.balance)`},{input:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,11),a.balance,b.balance)`,output:`False 5 1`,probe:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,11),a.balance,b.balance)`},{input:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,-1),a.balance,b.balance)`,output:`False 5 1`,probe:`a=Wallet(5)
b=Wallet(1)
print(a.send(b,-1),a.balance,b.balance)`}]},{title:`Чек со скидкой`,ask:`Plan(price) хранит price и возвращает её в cost(). Promo наследует Plan и снижает цену на 3 до минимума 0. Receipt(items) суммирует cost() в total(). Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Ограничивай скидку отдельно для каждой позиции.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Plan:
    def __init__(self,price): self.price=price
    def cost(self): return self.price
class Promo(Plan):
    def cost(self): return max(0,self.price-3)
class Receipt:
    def __init__(self,items): self.items=items
    def total(self):
        s=0
        for p in self.items: s+=p.cost()
        return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(2)]).total())`,output:`5`,probe:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(2)]).total())`},{input:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(5)]).total())`,output:`7`,probe:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(5)]).total())`},{input:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(11)]).total())`,output:`13`,probe:`assert issubclass(Promo,Plan)
print(Receipt([Plan(5),Promo(11)]).total())`}]},{title:`Места в зале`,ask:`Hall(n) имеет n мест от 1. reserve(k) возвращает True только для свободного места в диапазоне, занимая его. Свойство free даёт число свободных мест. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Храни занятые номера отдельно от вместимости.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Hall:
    def __init__(self,n):
        self.n=n
        self.taken=[]
    def reserve(self,k):
        if k<1 or k>self.n or k in self.taken: return False
        self.taken.append(k)
        return True
    @property
    def free(self): return self.n-len(self.taken)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`h=Hall(3)
print(h.reserve(0),h.reserve(0),h.free)`,output:`False False 3`,probe:`h=Hall(3)
print(h.reserve(0),h.reserve(0),h.free)`},{input:`h=Hall(3)
print(h.reserve(3),h.reserve(3),h.free)`,output:`True False 2`,probe:`h=Hall(3)
print(h.reserve(3),h.reserve(3),h.free)`},{input:`h=Hall(3)
print(h.reserve(4),h.reserve(4),h.free)`,output:`False False 3`,probe:`h=Hall(3)
print(h.reserve(4),h.reserve(4),h.free)`},{input:`h=Hall(3)
print(h.reserve(1),h.reserve(1),h.free)`,output:`True False 2`,probe:`h=Hall(3)
print(h.reserve(1),h.reserve(1),h.free)`}]},{title:`Поезд дальнего следования`,ask:`Coach(n) имеет n мест в поле free. Наследник Double имеет вдвое больше. Train(cars) хранит вагоны. book() занимает одно место в первом непустом вагоне и возвращает его индекс от 0, либо -1. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`Возвращай индекс сразу после уменьшения числа свободных мест.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Coach:
    def __init__(self,n): self.free=n
class Double(Coach):
    def __init__(self,n): super().__init__(2*n)
class Train:
    def __init__(self,cars): self.cars=cars
    def book(self):
        for i in range(len(self.cars)):
            if self.cars[i].free>0:
                self.cars[i].free-=1
                return i
        return -1`,kind:`Напиши код`,options:[],start:``,tests:[{input:`assert issubclass(Double,Coach)
a=Coach(0)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`,output:`1 1 -1 0 0`,probe:`assert issubclass(Double,Coach)
a=Coach(0)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`},{input:`assert issubclass(Double,Coach)
a=Coach(1)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`,output:`0 1 1 0 0`,probe:`assert issubclass(Double,Coach)
a=Coach(1)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`},{input:`assert issubclass(Double,Coach)
a=Coach(3)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`,output:`0 0 0 0 2`,probe:`assert issubclass(Double,Coach)
a=Coach(3)
b=Double(1)
t=Train([a,b])
print(t.book(),t.book(),t.book(),a.free,b.free)`}]},{title:`Парк проката`,ask:`Bike(n) хранит n свободных велосипедов. Fleet(bikes) объединяет станции. rent() списывает велосипед с самой заполненной станции и возвращает True, при отсутствии — False. Равенство решай в пользу первой. Определи классы без ввода и вывода. Проверка сама вызывает методы.`,hint:`При равенстве не меняй выбранную станцию.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Bike:
    def __init__(self,n): self.n=n
class Fleet:
    def __init__(self,bikes): self.bikes=bikes
    def rent(self):
        best=None
        for b in self.bikes:
            if b.n>0 and (best is None or b.n>best.n): best=b
        if best is None: return False
        best.n-=1
        return True`,kind:`Напиши код`,options:[],start:``,tests:[{input:`a=Bike(0)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`,output:`True 0 1 False`,probe:`a=Bike(0)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`},{input:`a=Bike(2)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`,output:`True 1 2 False`,probe:`a=Bike(2)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`},{input:`a=Bike(4)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`,output:`True 3 2 False`,probe:`a=Bike(4)
b=Bike(2)
f=Fleet([a,b])
print(f.rent(),a.n,b.n,Fleet([]).rent())`}]},{title:`Потерянный ключ`,ask:`Напиши функцию find(a,x). Исправь поиск индекса первого x, при отсутствии -1. Верни результат без печати.`,hint:`Ранний отказ пропускает оставшиеся элементы.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def find(a,x):
    for i in range(len(a)):
        if a[i]==x: return i
    return -1`,kind:`Исправь ошибку`,options:[],start:`def find(a,x):
    for i in range(len(a)):
        if a[i]==x:return i
        return -1`,tests:[{input:`find([1, 3, 3, 7], 3)`,output:`1`,fn:`find`,args:[[1,3,3,7],3],expected:1},{input:`find([], 2)`,output:`-1`,fn:`find`,args:[[],2],expected:-1},{input:`find([1, 2], 3)`,output:`-1`,fn:`find`,args:[[1,2],3],expected:-1},{input:`find([5], 5)`,output:`0`,fn:`find`,args:[[5],5],expected:0},{input:`find([-4, 0, 3, 7, 8], 7)`,output:`3`,fn:`find`,args:[[-4,0,3,7,8],7],expected:3},{input:`find([2, 4], 1)`,output:`-1`,fn:`find`,args:[[2,4],1],expected:-1}]},{title:`Последний рейс`,ask:`Напиши функцию last(a,x). Последний индекс x или -1. Верни результат без печати.`,hint:`Запоминай каждую находку.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def last(a,x):
    k=-1
    for i in range(len(a)):
        if a[i]==x:k=i
    return k`,kind:`Напиши код`,options:[],start:``,tests:[{input:`last([1, 3, 3, 7], 3)`,output:`2`,fn:`last`,args:[[1,3,3,7],3],expected:2},{input:`last([], 2)`,output:`-1`,fn:`last`,args:[[],2],expected:-1},{input:`last([1, 2], 3)`,output:`-1`,fn:`last`,args:[[1,2],3],expected:-1},{input:`last([5], 5)`,output:`0`,fn:`last`,args:[[5],5],expected:0},{input:`last([-4, 0, 3, 7, 8], 7)`,output:`3`,fn:`last`,args:[[-4,0,3,7,8],7],expected:3},{input:`last([2, 4], 1)`,output:`-1`,fn:`last`,args:[[2,4],1],expected:-1}]},{title:`Первый перегрев`,ask:`Напиши функцию hot(a,x). Индекс первого значения выше x или -1. Верни результат без печати.`,hint:`Равенство допустимо.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def hot(a,x):
    for i in range(len(a)):
        if a[i]>x:return i
    return -1`,kind:`Напиши код`,options:[],start:``,tests:[{input:`hot([1, 3, 3, 7], 3)`,output:`3`,fn:`hot`,args:[[1,3,3,7],3],expected:3},{input:`hot([], 2)`,output:`-1`,fn:`hot`,args:[[],2],expected:-1},{input:`hot([1, 2], 3)`,output:`-1`,fn:`hot`,args:[[1,2],3],expected:-1},{input:`hot([5], 5)`,output:`-1`,fn:`hot`,args:[[5],5],expected:-1},{input:`hot([-4, 0, 3, 7, 8], 7)`,output:`4`,fn:`hot`,args:[[-4,0,3,7,8],7],expected:4},{input:`hot([2, 4], 1)`,output:`0`,fn:`hot`,args:[[2,4],1],expected:0}]},{title:`Лучший круг`,ask:`Напиши функцию best(a). Первый индекс минимального времени. Для пустого списка -1. Верни результат без печати.`,hint:`При равенстве не меняй лидера.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def best(a):
    if len(a)==0:return -1
    k=0
    for i in range(1,len(a)):
        if a[i]<a[k]:k=i
    return k`,kind:`Напиши код`,options:[],start:``,tests:[{input:`best([3, 1, 2, 1])`,output:`1`,fn:`best`,args:[[3,1,2,1]],expected:1},{input:`best([])`,output:`-1`,fn:`best`,args:[[]],expected:-1},{input:`best([-2, 5, -2])`,output:`0`,fn:`best`,args:[[-2,5,-2]],expected:0},{input:`best([7])`,output:`0`,fn:`best`,args:[[7]],expected:0},{input:`best([2, 2, 2])`,output:`0`,fn:`best`,args:[[2,2,2]],expected:0}]},{title:`Непрерывная серия`,ask:`Напиши функцию streak(a). Наибольшее число подряд идущих положительных элементов. Верни результат без печати.`,hint:`Храни текущую серию и рекорд.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def streak(a):
    n=0
    best=0
    for x in a:
        if x>0:
            n+=1
            best=max(n,best)
        else:n=0
    return best`,kind:`Напиши код`,options:[],start:``,tests:[{input:`streak([3, 1, 2, 1])`,output:`4`,fn:`streak`,args:[[3,1,2,1]],expected:4},{input:`streak([])`,output:`0`,fn:`streak`,args:[[]],expected:0},{input:`streak([-2, 5, -2])`,output:`1`,fn:`streak`,args:[[-2,5,-2]],expected:1},{input:`streak([7])`,output:`1`,fn:`streak`,args:[[7]],expected:1},{input:`streak([2, 2, 2])`,output:`3`,fn:`streak`,args:[[2,2,2]],expected:3},{input:`streak([1, 0, 1, 1])`,output:`2`,fn:`streak`,args:[[1,0,1,1]],expected:2}]},{title:`Сколько сравнений`,ask:`Напиши функцию pairs(n). Для n участников найди число пар i < j за O(1). Верни результат без печати.`,hint:`Каждая пара учтена дважды в n*(n-1).`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def pairs(n):
    return n*(n-1)//2`,kind:`Напиши код`,options:[],start:``,tests:[{input:`pairs(0)`,output:`0`,fn:`pairs`,args:[0],expected:0},{input:`pairs(1)`,output:`0`,fn:`pairs`,args:[1],expected:0},{input:`pairs(5)`,output:`10`,fn:`pairs`,args:[5],expected:10},{input:`pairs(10000)`,output:`49995000`,fn:`pairs`,args:[1e4],expected:49995e3}]},{title:`Цена вложенного цикла`,ask:`Напиши функцию work(n,m). Сначала выполняется n проверок. Затем для каждого из n заказов проверяют все m полей. Сколько проверок всего? Верни результат без печати.`,hint:`Сложи работу двух этапов.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def work(n,m):
    return n+n*m`,kind:`Напиши код`,options:[],start:``,tests:[{input:`work(2, 3)`,output:`8`,fn:`work`,args:[2,3],expected:8},{input:`work(0, 5)`,output:`0`,fn:`work`,args:[0,5],expected:0},{input:`work(3, 0)`,output:`3`,fn:`work`,args:[3,0],expected:3}]},{title:`Товар по номеру`,ask:`Напиши функцию binary(a,x). Бинарным поиском в возрастающем списке без повторов найди индекс x или -1. Верни результат без печати.`,hint:`Убери середину из проверяемой части.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def binary(a,x):
    lo=0
    hi=len(a)-1
    while lo<=hi:
        m=(lo+hi)//2
        if a[m]==x:return m
        if a[m]<x:lo=m+1
        else:hi=m-1
    return -1`,kind:`Напиши код`,options:[],start:``,tests:[{input:`binary([], 2)`,output:`-1`,fn:`binary`,args:[[],2],expected:-1},{input:`binary([1, 2], 3)`,output:`-1`,fn:`binary`,args:[[1,2],3],expected:-1},{input:`binary([5], 5)`,output:`0`,fn:`binary`,args:[[5],5],expected:0},{input:`binary([-4, 0, 3, 7, 8], 7)`,output:`3`,fn:`binary`,args:[[-4,0,3,7,8],7],expected:3},{input:`binary([2, 4], 1)`,output:`-1`,fn:`binary`,args:[[2,4],1],expected:-1}]},{title:`Место для вставки`,ask:`Напиши функцию lower(a,x). В неубывающем списке бинарным поиском найди первую позицию ≥ x или длину. Верни результат без печати.`,hint:`При равенстве продолжай слева.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def lower(a,x):
    lo=0
    hi=len(a)-1
    while lo<=hi:
        m=(lo+hi)//2
        if a[m]<x:lo=m+1
        else:hi=m-1
    return lo`,kind:`Напиши код`,options:[],start:``,tests:[{input:`lower([1, 3, 3, 7], 3)`,output:`1`,fn:`lower`,args:[[1,3,3,7],3],expected:1},{input:`lower([], 2)`,output:`0`,fn:`lower`,args:[[],2],expected:0},{input:`lower([1, 2], 3)`,output:`2`,fn:`lower`,args:[[1,2],3],expected:2},{input:`lower([5], 5)`,output:`0`,fn:`lower`,args:[[5],5],expected:0},{input:`lower([-4, 0, 3, 7, 8], 7)`,output:`3`,fn:`lower`,args:[[-4,0,3,7,8],7],expected:3},{input:`lower([2, 4], 1)`,output:`0`,fn:`lower`,args:[[2,4],1],expected:0}]},{title:`За равными ценами`,ask:`Напиши функцию upper(a,x). Для неубывающего a бинарным поиском найди первый индекс со значением больше x или длину. Верни результат без печати.`,hint:`Равные оставь слева.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def upper(a,x):
    lo=0
    hi=len(a)-1
    while lo<=hi:
        m=(lo+hi)//2
        if a[m]<=x:lo=m+1
        else:hi=m-1
    return lo`,kind:`Напиши код`,options:[],start:``,tests:[{input:`upper([1, 3, 3, 7], 3)`,output:`3`,fn:`upper`,args:[[1,3,3,7],3],expected:3},{input:`upper([], 2)`,output:`0`,fn:`upper`,args:[[],2],expected:0},{input:`upper([1, 2], 3)`,output:`2`,fn:`upper`,args:[[1,2],3],expected:2},{input:`upper([5], 5)`,output:`1`,fn:`upper`,args:[[5],5],expected:1},{input:`upper([-4, 0, 3, 7, 8], 7)`,output:`4`,fn:`upper`,args:[[-4,0,3,7,8],7],expected:4},{input:`upper([2, 4], 1)`,output:`0`,fn:`upper`,args:[[2,4],1],expected:0}]},{title:`Диапазон оценок`,ask:`Напиши функцию copies(a,x). Сколько раз x встречается в неубывающем a? Найди две границы бинарным поиском. Верни результат без печати.`,hint:`Вычти позиции вставки до и после равных.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def copies(a,x):
    lo=0
    hi=len(a)-1
    while lo<=hi:
        m=(lo+hi)//2
        if a[m]<x:lo=m+1
        else:hi=m-1
    first=lo
    lo=0
    hi=len(a)-1
    while lo<=hi:
        m=(lo+hi)//2
        if a[m]<=x:lo=m+1
        else:hi=m-1
    return lo-first`,kind:`Напиши код`,options:[],start:``,tests:[{input:`copies([1, 3, 3, 7], 3)`,output:`2`,fn:`copies`,args:[[1,3,3,7],3],expected:2},{input:`copies([], 2)`,output:`0`,fn:`copies`,args:[[],2],expected:0},{input:`copies([1, 2], 3)`,output:`0`,fn:`copies`,args:[[1,2],3],expected:0},{input:`copies([5], 5)`,output:`1`,fn:`copies`,args:[[5],5],expected:1},{input:`copies([-4, 0, 3, 7, 8], 7)`,output:`1`,fn:`copies`,args:[[-4,0,3,7,8],7],expected:1},{input:`copies([2, 4], 1)`,output:`0`,fn:`copies`,args:[[2,4],1],expected:0}]},{title:`Бюджет поиска`,ask:`Напиши функцию budget(n). Сколько шагов потребуется, чтобы целое n ≥ 0 стало нулём при повторном делении на 2 нацело? Верни результат без печати.`,hint:`Считай и переход от 1 к 0.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def budget(n):
    k=0
    while n>0:
        n=n//2
        k+=1
    return k`,kind:`Напиши код`,options:[],start:``,tests:[{input:`budget(0)`,output:`0`,fn:`budget`,args:[0],expected:0},{input:`budget(1)`,output:`1`,fn:`budget`,args:[1],expected:1},{input:`budget(7)`,output:`3`,fn:`budget`,args:[7],expected:3},{input:`budget(8)`,output:`4`,fn:`budget`,args:[8],expected:4},{input:`budget(1024)`,output:`11`,fn:`budget`,args:[1024],expected:11}]},{title:`Один проход`,ask:`Напиши функцию sweep(a). Сделай один проход пузырька слева направо по копии a. Верни результат без печати.`,hint:`Последняя пара начинается с предпоследней позиции.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def sweep(a):
    b=a.copy()
    for end in [len(b)-1]:
        for i in range(end):
            if b[i]>b[i+1]:
                b[i],b[i+1]=b[i+1],b[i]
    return b`,kind:`Напиши код`,options:[],start:``,tests:[{input:`sweep([3, 1, 2, 1])`,output:`[1, 2, 1, 3]`,fn:`sweep`,args:[[3,1,2,1]],expected:[1,2,1,3]},{input:`sweep([])`,output:`[]`,fn:`sweep`,args:[[]],expected:[]},{input:`sweep([-2, 5, -2])`,output:`[-2, -2, 5]`,fn:`sweep`,args:[[-2,5,-2]],expected:[-2,-2,5]},{input:`sweep([7])`,output:`[7]`,fn:`sweep`,args:[[7]],expected:[7]},{input:`sweep([2, 2, 2])`,output:`[2, 2, 2]`,fn:`sweep`,args:[[2,2,2]],expected:[2,2,2]}]},{title:`Пузырьковая сортировка`,ask:`Напиши функцию bubble(a). Отсортируй копию соседними обменами по возрастанию без sort и sorted. Верни результат без печати.`,hint:`Сокращай правую границу.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def bubble(a):
    b=a.copy()
    for end in range(len(b)-1,0,-1):
        for i in range(end):
            if b[i]>b[i+1]:
                b[i],b[i+1]=b[i+1],b[i]
    return b`,kind:`Напиши код`,options:[],start:``,tests:[{input:`bubble([3, 1, 2, 1])`,output:`[1, 1, 2, 3]`,fn:`bubble`,args:[[3,1,2,1]],expected:[1,1,2,3],manualSort:!0},{input:`bubble([])`,output:`[]`,fn:`bubble`,args:[[]],expected:[],manualSort:!0},{input:`bubble([-2, 5, -2])`,output:`[-2, -2, 5]`,fn:`bubble`,args:[[-2,5,-2]],expected:[-2,-2,5],manualSort:!0},{input:`bubble([7])`,output:`[7]`,fn:`bubble`,args:[[7]],expected:[7],manualSort:!0},{input:`bubble([2, 2, 2])`,output:`[2, 2, 2]`,fn:`bubble`,args:[[2,2,2]],expected:[2,2,2],manualSort:!0}]},{title:`Обмены на ленте`,ask:`Напиши функцию swaps(a). Сколько обменов делает пузырёк при сортировке по возрастанию? Равные не меняй. Верни результат без печати.`,hint:`Увеличивай счётчик внутри условия.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def swaps(a):
    n=0
    b=a.copy()
    for end in range(len(b)-1,0,-1):
        for i in range(end):
            if b[i]>b[i+1]:
                n+=1
                b[i],b[i+1]=b[i+1],b[i]
    return n`,kind:`Напиши код`,options:[],start:``,tests:[{input:`swaps([3, 1, 2, 1])`,output:`4`,fn:`swaps`,args:[[3,1,2,1]],expected:4},{input:`swaps([])`,output:`0`,fn:`swaps`,args:[[]],expected:0},{input:`swaps([-2, 5, -2])`,output:`1`,fn:`swaps`,args:[[-2,5,-2]],expected:1},{input:`swaps([7])`,output:`0`,fn:`swaps`,args:[[7]],expected:0},{input:`swaps([2, 2, 2])`,output:`0`,fn:`swaps`,args:[[2,2,2]],expected:0}]},{title:`Выбор минимума`,ask:`Напиши функцию select_sort(a). Отсортируй копию выбором по возрастанию без sorted и sort. Верни результат без печати.`,hint:`Обмен делай после внутреннего цикла.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def select_sort(a):
    b=a.copy()
    for i in range(len(b)):
        k=i
        for j in range(i+1,len(b)):
            if b[j]<b[k]:k=j
        b[i],b[k]=b[k],b[i]
    return b`,kind:`Напиши код`,options:[],start:``,tests:[{input:`select_sort([3, 1, 2, 1])`,output:`[1, 1, 2, 3]`,fn:`select_sort`,args:[[3,1,2,1]],expected:[1,1,2,3],manualSort:!0},{input:`select_sort([])`,output:`[]`,fn:`select_sort`,args:[[]],expected:[],manualSort:!0},{input:`select_sort([-2, 5, -2])`,output:`[-2, -2, 5]`,fn:`select_sort`,args:[[-2,5,-2]],expected:[-2,-2,5],manualSort:!0},{input:`select_sort([7])`,output:`[7]`,fn:`select_sort`,args:[[7]],expected:[7],manualSort:!0},{input:`select_sort([2, 2, 2])`,output:`[2, 2, 2]`,fn:`select_sort`,args:[[2,2,2]],expected:[2,2,2],manualSort:!0}]},{title:`Сортировка вставками`,ask:`Напиши функцию insert_sort(a). Отсортируй копию вставками без sort и sorted от большего к меньшему. Верни результат без печати.`,hint:`Сдвигай меньшие значения вправо.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def insert_sort(a):
    b=a.copy()
    for i in range(1,len(b)):
        x=b[i]
        j=i
        while j>0 and b[j-1]<x:
            b[j]=b[j-1]
            j-=1
        b[j]=x
    return b`,kind:`Напиши код`,options:[],start:``,tests:[{input:`insert_sort([3, 1, 2, 1])`,output:`[3, 2, 1, 1]`,fn:`insert_sort`,args:[[3,1,2,1]],expected:[3,2,1,1],manualSort:!0},{input:`insert_sort([])`,output:`[]`,fn:`insert_sort`,args:[[]],expected:[],manualSort:!0},{input:`insert_sort([-2, 5, -2])`,output:`[5, -2, -2]`,fn:`insert_sort`,args:[[-2,5,-2]],expected:[5,-2,-2],manualSort:!0},{input:`insert_sort([7])`,output:`[7]`,fn:`insert_sort`,args:[[7]],expected:[7],manualSort:!0},{input:`insert_sort([2, 2, 2])`,output:`[2, 2, 2]`,fn:`insert_sort`,args:[[2,2,2]],expected:[2,2,2],manualSort:!0}]},{title:`Объединение расписаний`,ask:`Напиши функцию merge(a,b). Слей два неубывающих списка за линейное время, сохрани повторы. Верни результат без печати.`,hint:`Храни два индекса.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def merge(a,b):
    i=0
    j=0
    out=[]
    while i<len(a) and j<len(b):
        if a[i]<=b[j]:
            out.append(a[i])
            i+=1
        else:
            out.append(b[j])
            j+=1
    return out+a[i:]+b[j:]`,kind:`Напиши код`,options:[],start:``,tests:[{input:`merge([1, 4], [1, 2])`,output:`[1, 1, 2, 4]`,fn:`merge`,args:[[1,4],[1,2]],expected:[1,1,2,4]},{input:`merge([], [3])`,output:`[3]`,fn:`merge`,args:[[],[3]],expected:[3]},{input:`merge([4], [])`,output:`[4]`,fn:`merge`,args:[[4],[]],expected:[4]}]},{title:`Проверка порядка`,ask:`Напиши функцию ordered(a). Проверь за проход, упорядочены ли числа по неубыванию. Пустой подходит. Верни результат без печати.`,hint:`Достаточно одной неправильной пары.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def ordered(a):
    for i in range(1,len(a)):
        if a[i]<a[i-1]:return False
    return True`,kind:`Напиши код`,options:[],start:``,tests:[{input:`ordered([3, 1, 2, 1])`,output:`False`,fn:`ordered`,args:[[3,1,2,1]],expected:!1},{input:`ordered([])`,output:`True`,fn:`ordered`,args:[[]],expected:!0},{input:`ordered([-2, 5, -2])`,output:`False`,fn:`ordered`,args:[[-2,5,-2]],expected:!1},{input:`ordered([7])`,output:`True`,fn:`ordered`,args:[[7]],expected:!0},{input:`ordered([2, 2, 2])`,output:`True`,fn:`ordered`,args:[[2,2,2]],expected:!0}]},{title:`Устойчивая очередь`,ask:`Напиши функцию by_length(a). Расположи слова от коротких к длинным. При одинаковой длине сохрани порядок. Верни результат без печати.`,hint:`Равные длины не меняй местами.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def by_length(a):
    b=a.copy()
    for end in range(len(b)-1,0,-1):
        for i in range(end):
            if len(b[i])>len(b[i+1]):
                b[i],b[i+1]=b[i+1],b[i]
    return b`,kind:`Напиши код`,options:[],start:``,tests:[{input:`by_length(['бб', 'аа', 'к'])`,output:`['к', 'бб', 'аа']`,fn:`by_length`,args:[[`бб`,`аа`,`к`]],expected:[`к`,`бб`,`аа`]},{input:`by_length([])`,output:`[]`,fn:`by_length`,args:[[]],expected:[]},{input:`by_length(['день', 'я', 'ты'])`,output:`['я', 'ты', 'день']`,fn:`by_length`,args:[[`день`,`я`,`ты`]],expected:[`я`,`ты`,`день`]}]},{title:`Стопка книг`,ask:`Напиши функцию unload(a). Книги кладут по порядку из списка a. Верни список в порядке снятия со стека. Верни результат без печати.`,hint:`Снимай с конца, пока есть книги.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def unload(a):
    s=a.copy()
    out=[]
    while len(s)>0:out.append(s.pop())
    return out`,kind:`Напиши код`,options:[],start:``,tests:[{input:`unload([3, 1, 2, 1])`,output:`[1, 2, 1, 3]`,fn:`unload`,args:[[3,1,2,1]],expected:[1,2,1,3]},{input:`unload([])`,output:`[]`,fn:`unload`,args:[[]],expected:[]},{input:`unload([-2, 5, -2])`,output:`[-2, 5, -2]`,fn:`unload`,args:[[-2,5,-2]],expected:[-2,5,-2]},{input:`unload([7])`,output:`[7]`,fn:`unload`,args:[[7]],expected:[7]},{input:`unload([2, 2, 2])`,output:`[2, 2, 2]`,fn:`unload`,args:[[2,2,2]],expected:[2,2,2]}]},{title:`Отмена в редакторе`,ask:`Напиши функцию undo(a). Сохрани слова в списке. Каждая команда - отменяет последнее оставшееся слово, если оно есть. Верни результат без печати.`,hint:`Минус не попадает в стек.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def undo(a):
    s=[]
    for x in a:
        if x=="-":
            if len(s)>0:s.pop()
        else:s.append(x)
    return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`undo(['а', 'б', '-'])`,output:`['а']`,fn:`undo`,args:[[`а`,`б`,`-`]],expected:[`а`]},{input:`undo(['-', 'я'])`,output:`['я']`,fn:`undo`,args:[[`-`,`я`]],expected:[`я`]},{input:`undo([])`,output:`[]`,fn:`undo`,args:[[]],expected:[]}]},{title:`Круглые скобки`,ask:`Напиши функцию balanced(s). Строка состоит из ( и ). Проверь правильность вложенности. Пустая строка верна. Верни результат без печати.`,hint:`В конце стек должен быть пуст.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def balanced(s):
    a=[]
    for x in s:
        if x=="(":a.append(x)
        elif len(a)==0:return False
        else:a.pop()
    return len(a)==0`,kind:`Напиши код`,options:[],start:``,tests:[{input:`balanced('(())')`,output:`True`,fn:`balanced`,args:[`(())`],expected:!0},{input:`balanced('())(')`,output:`False`,fn:`balanced`,args:[`())(`],expected:!1},{input:`balanced(')(')`,output:`False`,fn:`balanced`,args:[`)(`],expected:!1},{input:`balanced('(')`,output:`False`,fn:`balanced`,args:[`(`],expected:!1},{input:`balanced('')`,output:`True`,fn:`balanced`,args:[``],expected:!0}]},{title:`Два типа скобок`,ask:`Напиши функцию braces(s). Проверь правильность пар круглых и квадратных скобок, других символов нет. Верни результат без печати.`,hint:`У каждой закрывающей проверь верх стека.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def braces(s):
    a=[]
    p={")":"(","]":"["}
    for x in s:
        if x in "([":a.append(x)
        elif len(a)==0 or a.pop()!=p[x]:return False
    return len(a)==0`,kind:`Напиши код`,options:[],start:``,tests:[{input:`braces('([])')`,output:`True`,fn:`braces`,args:[`([])`],expected:!0},{input:`braces('([)]')`,output:`False`,fn:`braces`,args:[`([)]`],expected:!1},{input:`braces('[]()')`,output:`True`,fn:`braces`,args:[`[]()`],expected:!0},{input:`braces(']')`,output:`False`,fn:`braces`,args:[`]`],expected:!1},{input:`braces('')`,output:`True`,fn:`braces`,args:[``],expected:!0}]},{title:`Окно выдачи`,ask:`Напиши функцию waiting(a,k). Первые k клиентов обслужены, k ≥ 0. Верни список ожидающих. Верни результат без печати.`,hint:`Клиентов может быть меньше, чем мест.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def waiting(a,k):
    from collections import deque
    q=deque(a)
    for i in range(min(k,len(q))):q.popleft()
    return list(q)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`waiting([1, 3, 3, 7], 3)`,output:`[7]`,fn:`waiting`,args:[[1,3,3,7],3],expected:[7]},{input:`waiting([], 2)`,output:`[]`,fn:`waiting`,args:[[],2],expected:[]},{input:`waiting([1, 2], 3)`,output:`[]`,fn:`waiting`,args:[[1,2],3],expected:[]},{input:`waiting([5], 5)`,output:`[]`,fn:`waiting`,args:[[5],5],expected:[]},{input:`waiting([-4, 0, 3, 7, 8], 7)`,output:`[]`,fn:`waiting`,args:[[-4,0,3,7,8],7],expected:[]},{input:`waiting([2, 4], 1)`,output:`[4]`,fn:`waiting`,args:[[2,4],1],expected:[4]}]},{title:`Передача хода`,ask:`Напиши функцию rotate(a,k). Передвинь первого в конец k раз. Для пустого списка верни пустой. k ≥ 0. Верни результат без печати.`,hint:`Полный круг ничего не меняет.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def rotate(a,k):
    from collections import deque
    q=deque(a)
    if len(q)>0:
        for i in range(k%len(q)):q.append(q.popleft())
    return list(q)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`rotate([1, 3, 3, 7], 3)`,output:`[7, 1, 3, 3]`,fn:`rotate`,args:[[1,3,3,7],3],expected:[7,1,3,3]},{input:`rotate([], 2)`,output:`[]`,fn:`rotate`,args:[[],2],expected:[]},{input:`rotate([1, 2], 3)`,output:`[2, 1]`,fn:`rotate`,args:[[1,2],3],expected:[2,1]},{input:`rotate([5], 5)`,output:`[5]`,fn:`rotate`,args:[[5],5],expected:[5]},{input:`rotate([-4, 0, 3, 7, 8], 7)`,output:`[3, 7, 8, -4, 0]`,fn:`rotate`,args:[[-4,0,3,7,8],7],expected:[3,7,8,-4,0]},{input:`rotate([2, 4], 1)`,output:`[4, 2]`,fn:`rotate`,args:[[2,4],1],expected:[4,2]}]},{title:`Электронная очередь`,ask:`Напиши функцию served(a). Имена поступают в очередь. Символ ! вызывает первого, если он есть. Верни список вызванных. Верни результат без печати.`,hint:`Очередь и ответ различаются.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def served(a):
    from collections import deque
    q=deque()
    out=[]
    for x in a:
        if x=="!":
            if len(q)>0:out.append(q.popleft())
        else:q.append(x)
    return out`,kind:`Напиши код`,options:[],start:``,tests:[{input:`served(['А', 'Б', '!', '!'])`,output:`['А', 'Б']`,fn:`served`,args:[[`А`,`Б`,`!`,`!`]],expected:[`А`,`Б`]},{input:`served(['!', 'Я'])`,output:`[]`,fn:`served`,args:[[`!`,`Я`]],expected:[]},{input:`served(['К', '!', 'Т'])`,output:`['К']`,fn:`served`,args:[[`К`,`!`,`Т`]],expected:[`К`]}]},{title:`Пик нагрузки`,ask:`Напиши функцию peak(a). 1 означает приход клиента, 0 — обслуживание одного, если есть. Найди максимальную длину очереди. Верни результат без печати.`,hint:`Не уходи ниже нуля.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def peak(a):
    n=0
    m=0
    for event in a:
        if event==1:n+=1
        else:n=max(0,n-1)
        m=max(m,n)
    return m`,kind:`Напиши код`,options:[],start:``,tests:[{input:`peak([0, 1, 1, 0])`,output:`2`,fn:`peak`,args:[[0,1,1,0]],expected:2},{input:`peak([])`,output:`0`,fn:`peak`,args:[[]],expected:0},{input:`peak([1, 0, 1])`,output:`1`,fn:`peak`,args:[[1,0,1]],expected:1}]},{title:`Уникальные гости`,ask:`Напиши функцию visitors(a). Число разных посетителей по идентификаторам. Верни результат без печати.`,hint:`Повторы не учитываются.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def visitors(a):
    return len(set(a))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`visitors([3, 1, 2, 1])`,output:`3`,fn:`visitors`,args:[[3,1,2,1]],expected:3},{input:`visitors([])`,output:`0`,fn:`visitors`,args:[[]],expected:0},{input:`visitors([-2, 5, -2])`,output:`2`,fn:`visitors`,args:[[-2,5,-2]],expected:2},{input:`visitors([7])`,output:`1`,fn:`visitors`,args:[[7]],expected:1},{input:`visitors([2, 2, 2])`,output:`1`,fn:`visitors`,args:[[2,2,2]],expected:1}]},{title:`Общие кружки`,ask:`Напиши функцию common(a,b). Общие номера кружков по возрастанию без повторов. Верни результат без печати.`,hint:`Отсортируй пересечение.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def common(a,b):
    return sorted(set(a)&set(b))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`common([1, 2, 2], [2, 3])`,output:`[2]`,fn:`common`,args:[[1,2,2],[2,3]],expected:[2]},{input:`common([], [3])`,output:`[]`,fn:`common`,args:[[],[3]],expected:[]},{input:`common([7, 4], [])`,output:`[]`,fn:`common`,args:[[7,4],[]],expected:[]},{input:`common([3, 1], [1, 3])`,output:`[1, 3]`,fn:`common`,args:[[3,1],[1,3]],expected:[1,3]}]},{title:`Пропуски занятий`,ask:`Напиши функцию missing(a,b). В a номера учеников, в b присутствующие. Верни отсутствующих по возрастанию без повторов. Верни результат без печати.`,hint:`Порядок списков имеет значение.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def missing(a,b):
    return sorted(set(a)-set(b))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`missing([1, 2, 2], [2, 3])`,output:`[1]`,fn:`missing`,args:[[1,2,2],[2,3]],expected:[1]},{input:`missing([], [3])`,output:`[]`,fn:`missing`,args:[[],[3]],expected:[]},{input:`missing([7, 4], [])`,output:`[4, 7]`,fn:`missing`,args:[[7,4],[]],expected:[4,7]},{input:`missing([3, 1], [1, 3])`,output:`[]`,fn:`missing`,args:[[3,1],[1,3]],expected:[]}]},{title:`База контактов`,ask:`Напиши функцию contacts(a,b). Все номера из обоих списков по возрастанию без повторов. Верни результат без печати.`,hint:`Оставь номера из обеих групп.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def contacts(a,b):
    return sorted(set(a).union(b))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`contacts([1, 2, 2], [2, 3])`,output:`[1, 2, 3]`,fn:`contacts`,args:[[1,2,2],[2,3]],expected:[1,2,3]},{input:`contacts([], [3])`,output:`[3]`,fn:`contacts`,args:[[],[3]],expected:[3]},{input:`contacts([7, 4], [])`,output:`[4, 7]`,fn:`contacts`,args:[[7,4],[]],expected:[4,7]},{input:`contacts([3, 1], [1, 3])`,output:`[1, 3]`,fn:`contacts`,args:[[3,1],[1,3]],expected:[1,3]}]},{title:`Чистая лента`,ask:`Напиши функцию unique(a). Убери повторы, сохранив первые появления. Верни результат без печати.`,hint:`Нужны и множество, и список.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def unique(a):
    seen=set()
    out=[]
    for n in a:
        if n not in seen:
            seen.add(n)
            out.append(n)
    return out`,kind:`Напиши код`,options:[],start:``,tests:[{input:`unique([3, 1, 2, 1])`,output:`[3, 1, 2]`,fn:`unique`,args:[[3,1,2,1]],expected:[3,1,2]},{input:`unique([])`,output:`[]`,fn:`unique`,args:[[]],expected:[]},{input:`unique([-2, 5, -2])`,output:`[-2, 5]`,fn:`unique`,args:[[-2,5,-2]],expected:[-2,5]},{input:`unique([7])`,output:`[7]`,fn:`unique`,args:[[7]],expected:[7]},{input:`unique([2, 2, 2])`,output:`[2]`,fn:`unique`,args:[[2,2,2]],expected:[2]}]},{title:`Пара для покупки`,ask:`Напиши функцию pair(a,target). Можно ли выбрать две позиции с суммой target? Используй множество просмотренных чисел. Верни результат без печати.`,hint:`Ищи дополнение до добавления текущей цены.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def pair(a,target):
    seen=set()
    for x in a:
        if target-x in seen:return True
        seen.add(x)
    return False`,kind:`Напиши код`,options:[],start:``,tests:[{input:`pair([3], 6)`,output:`False`,fn:`pair`,args:[[3],6],expected:!1},{input:`pair([3, 3], 6)`,output:`True`,fn:`pair`,args:[[3,3],6],expected:!0},{input:`pair([1, -2, 7], 5)`,output:`True`,fn:`pair`,args:[[1,-2,7],5],expected:!0},{input:`pair([], 0)`,output:`False`,fn:`pair`,args:[[],0],expected:!1}]},{title:`Перестановки`,ask:`Напиши функцию fact(n). Рекурсивно вычисли факториал n ≥ 0. Это произведение от 1 до n, для 0 оно равно 1. Верни результат без печати.`,hint:`Отдели последний множитель.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def fact(n):
    if n==0:return 1
    return n*fact(n-1)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`fact(0)`,output:`1`,fn:`fact`,args:[0],expected:1,recursive:!0},{input:`fact(1)`,output:`1`,fn:`fact`,args:[1],expected:1,recursive:!0},{input:`fact(3)`,output:`6`,fn:`fact`,args:[3],expected:6,recursive:!0},{input:`fact(5)`,output:`120`,fn:`fact`,args:[5],expected:120,recursive:!0}]},{title:`Сумма цифр кода`,ask:`Напиши функцию digit_sum(n). Для n ≥ 0 рекурсивно найди сумму десятичных цифр. Верни результат без печати.`,hint:`Отбрасывай цифру целым делением.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def digit_sum(n):
    if n<10:return n
    return n%10+digit_sum(n//10)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`digit_sum(0)`,output:`0`,fn:`digit_sum`,args:[0],expected:0,recursive:!0},{input:`digit_sum(105)`,output:`6`,fn:`digit_sum`,args:[105],expected:6,recursive:!0},{input:`digit_sum(999)`,output:`27`,fn:`digit_sum`,args:[999],expected:27,recursive:!0}]},{title:`Зеркальная надпись`,ask:`Напиши функцию reverse(s). Разверни строку рекурсивно. Верни результат без печати.`,hint:`Первый символ поставь после перевёрнутого хвоста.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def reverse(s):
    if s=="":return ""
    return reverse(s[1:])+s[0]`,kind:`Напиши код`,options:[],start:``,tests:[{input:`reverse('')`,output:``,fn:`reverse`,args:[``],expected:``,recursive:!0},{input:`reverse('Аня')`,output:`янА`,fn:`reverse`,args:[`Аня`],expected:`янА`,recursive:!0},{input:`reverse('12!')`,output:`!21`,fn:`reverse`,args:[`12!`],expected:`!21`,recursive:!0}]},{title:`Быстрая степень`,ask:`Напиши функцию power(a,n). Рекурсивно вычисли a в степени n ≥ 0. Вычисляй половинную степень один раз, возведи её в квадрат и учти нечётность. Степень 0 равна 1. Верни результат без печати.`,hint:`При нечётном показателе нужен ещё один множитель a.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def power(a,n):
    if n==0:return 1
    p=power(a,n//2)
    if n%2==1:return p*p*a
    return p*p`,kind:`Напиши код`,options:[],start:``,tests:[{input:`power(2, 10)`,output:`1024`,fn:`power`,args:[2,10],expected:1024,recursive:!0},{input:`power(-3, 3)`,output:`-27`,fn:`power`,args:[-3,3],expected:-27,recursive:!0},{input:`power(0, 0)`,output:`1`,fn:`power`,args:[0,0],expected:1,recursive:!0},{input:`power(1, 10000)`,output:`1`,fn:`power`,args:[1,1e4],expected:1,recursive:!0}]},{title:`Вложенные расходы`,ask:`Напиши функцию tree_sum(x). Рекурсивно сложи целые числа во вложенных списках. Одинокое число допустимо. Верни результат без печати.`,hint:`Суммируй результаты для каждого элемента.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def tree_sum(x):
    if not isinstance(x,list):return x
    s=0
    for part in x:s+=tree_sum(part)
    return s`,kind:`Напиши код`,options:[],start:``,tests:[{input:`tree_sum([1, [2, [-3], 5]])`,output:`5`,fn:`tree_sum`,args:[[1,[2,[-3],5]]],expected:5,recursive:!0},{input:`tree_sum([])`,output:`0`,fn:`tree_sum`,args:[[]],expected:0,recursive:!0},{input:`tree_sum(7)`,output:`7`,fn:`tree_sum`,args:[7],expected:7,recursive:!0}]},{title:`Папки архива`,ask:`Напиши функцию depth(x). Глубина вложенности списков. Для числа 0, для пустого списка 1, для непустого — 1 плюс максимальная глубина элемента. Верни результат без печати.`,hint:`Ищи самую длинную ветку.`,tip:`Сверь результат с примером и проверь крайний случай. Проверь, где заканчивается цикл и что возвращается.`,answer:`def depth(x):
    if not isinstance(x,list):return 0
    best=0
    for part in x:best=max(best,depth(part))
    return 1+best`,kind:`Напиши код`,options:[],start:``,tests:[{input:`depth([1, [2, [3]]])`,output:`3`,fn:`depth`,args:[[1,[2,[3]]]],expected:3,recursive:!0},{input:`depth([])`,output:`1`,fn:`depth`,args:[[]],expected:1,recursive:!0},{input:`depth(5)`,output:`0`,fn:`depth`,args:[5],expected:0,recursive:!0},{input:`depth([[], []])`,output:`2`,fn:`depth`,args:[[[],[]]],expected:2,recursive:!0}]},{title:`Менеджер заметок`,ask:`Прочитай одну команду. «добавить текст» добавляет строку, «очистить» удаляет все записи, «список» ничего не меняет. Сохрани notes.txt без конечного переноса, выведи записи через запятую с пробелом или Пусто. Отсутствие файла означает пустой список.`,hint:`Обработай первый запуск.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь имя файла, режим открытия и переносы строк.`,answer:`try:
    with open("notes.txt",encoding="utf8") as f:
        a=f.read().splitlines()
except FileNotFoundError:
    a=[]
s=input()
if s=="очистить":
    a=[]
elif s!="список":
    a.append(s[9:])
with open("notes.txt","w",encoding="utf8") as f:
    f.write("\\n".join(a))
if len(a)>0:
    print(", ".join(a))
else:
    print("Пусто")`,kind:`Напиши код`,options:[],start:``,tests:[{input:`добавить Мой план`,output:`Мой план`,files:{},save:{"notes.txt":`Мой план`}},{input:`добавить Б`,output:`Я, Б`,files:{"notes.txt":`Я`},save:{"notes.txt":`Я
Б`}},{input:`очистить`,output:`Пусто`,files:{"notes.txt":`а`},save:{"notes.txt":``}},{input:`список`,output:`а, б`,files:{"notes.txt":`а
б`},save:{"notes.txt":`а
б`}}]},{title:`Система управления библиотекой`,ask:`Сначала уникальные названия через пробел, затем число команд и сами команды «взять имя» или «вернуть имя». На каждую выведи Да при успешном изменении или Нет, если книга неизвестна или уже в нужном состоянии. В конце выведи число доступных книг.`,hint:`Раздели каталог и выдачи.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь порядок чтения и формат вывода.`,answer:`books=input().split()
out=[]
for i in range(int(input())):
    p=input().split()
    k=p[1]
    if k in books and p[0]=="взять" and k not in out:
        out.append(k)
        print("Да")
    elif p[0]=="вернуть" and k in out:
        out.remove(k)
        print("Да")
    else:
        print("Нет")
print(len(books)-len(out))`,kind:`Напиши код`,options:[],start:``,tests:[{input:`Код Мир
2
взять Код
взять Код`,output:`Да
Нет
1`},{input:`А
2
взять А
вернуть А`,output:`Да
Да
1`},{input:`А
1
вернуть Б`,output:`Нет
1`}]},{title:`Симулятор банковского счёта`,ask:`Начальный баланс и строка целых операций. Плюс — пополнение, минус — снятие. Не допускай отрицательного остатка. Выведи баланс и число отказов через пробел.`,hint:`Проверяй будущий баланс до изменения.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь порядок чтения и формат вывода.`,answer:`b=int(input())
n=0
for s in input().split():
    x=int(s)
    if b+x<0:
        n+=1
    else:
        b+=x
print(b,n)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`10
-11 5 -4`,output:`11 1`},{input:`0
-2 -3`,output:`0 2`},{input:`2
-2`,output:`0 0`}]},{title:`Система учёта товаров`,ask:`Сначала число операций, затем строки «товар изменение» с целым изменением. Исходные остатки нулевые. Игнорируй списания в минус. Выведи положительные остатки по алфавиту, по паре товар и количество на строке.`,hint:`Сортируй ключи после всех операций.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь порядок чтения и формат вывода.`,answer:`d={}
for i in range(int(input())):
    p=input().split()
    k=p[0]
    n=d.get(k,0)+int(p[1])
    if n>=0:
        d[k]=n
for k in sorted(d):
    if d[k]>0:
        print(k,d[k])`,kind:`Напиши код`,options:[],start:``,tests:[{input:`3
чай 2
сок 1
чай -1`,output:`сок 1
чай 1`},{input:`2
а 3
а -4`,output:`а 3`},{input:`2
а 2
а -2`,output:``}]},{title:`Анализатор CSV-данных`,ask:`Дано число строк и затем CSV без заголовка, две колонки — название и целая сумма. Пропускай нечисловые суммы. Выведи число верных строк, сумму и максимум через пробел. Если нет верных, выведи Нет.`,hint:`Собери корректные значения.`,tip:`Сверь результат с примером и проверь крайний случай. Сверь порядок чтения и формат вывода.`,answer:`import csv
a=[]
for i in range(int(input())):
    a.append(input())
v=[]
for row in csv.reader(a):
    try:
        v.append(int(row[1]))
    except ValueError:
        continue
if len(v)>0:
    print(len(v),sum(v),max(v))
else:
    print("Нет")`,kind:`Напиши код`,options:[],start:``,tests:[{input:`3
"А, Б",5
В,x
Г,3`,output:`2 8 5`},{input:`1
а,-3`,output:`1 -3 -3`},{input:`1
К,х`,output:`Нет`}]},{title:`RPG «Башня маяка»`,ask:`Создай Hero(hp) с полем hp и методом hit(n), уменьшающим здоровье до минимума 0. Герой начинает с 10, враг с 8. Команды одной строки — удар снимает врагу 4, отдых лечит героя на 2 до 10. После каждого хода живой враг наносит 3. При гибели сразу остановись. Выведи Победа, Поражение или Пауза и через пробел здоровье героя.`,hint:`Проверяй победу до ответного удара.`,tip:`Сверь результат с примером и проверь крайний случай. Обрати внимание на порядок вызовов и поля self.`,answer:`class Hero:
    def __init__(self,hp):
        self.hp=hp
    def hit(self,n):
        self.hp=max(0,self.hp-n)
a=Hero(10)
b=Hero(8)
state="Пауза"
for c in input().split():
    if c=="удар":
        b.hit(4)
    else:
        a.hp=min(10,a.hp+2)
    if b.hp==0:
        state="Победа"
        break
    a.hit(3)
    if a.hp==0:
        state="Поражение"
        break
print(state,a.hp)`,kind:`Напиши код`,options:[],start:``,tests:[{input:`удар удар`,output:`Победа 7`,check:`isinstance(Hero,type) and Hero(5).hp==5 and (lambda h: (h.hit(9),h.hp)[1]==0)(Hero(3))`},{input:`отдых удар`,output:`Пауза 4`,check:`isinstance(Hero,type) and Hero(5).hp==5 and (lambda h: (h.hit(9),h.hp)[1]==0)(Hero(3))`},{input:`отдых отдых отдых отдых отдых отдых отдых отдых отдых `,output:`Поражение 0`,check:`isinstance(Hero,type) and Hero(5).hp==5 and (lambda h: (h.hit(9),h.hp)[1]==0)(Hero(3))`},{input:`удар отдых удар`,output:`Победа 6`,check:`isinstance(Hero,type) and Hero(5).hp==5 and (lambda h: (h.hit(9),h.hp)[1]==0)(Hero(3))`}]}],zt={218:[`Виртуальный файл хранит текст под именем. open открывает его, encoding задаёт кодировку. with даёт ему имя после as и закрывает при выходе. Режим r читает, w заменяет или создаёт, a дописывает. read возвращает текст. write не добавляет перенос автоматически. Каждый тест получает свежий каталог. В примерах n += 1 сокращает n = n + 1, а n -= 1 уменьшает на единицу.`,`with open("day.txt","w",encoding="utf8") as f:
    f.write("Пт")
with open("day.txt","r",encoding="utf8") as f:
    print(f.read())`],219:[`readline() читает одну строку вместе с переносом. rstrip("\\n") удаляет перенос справа. splitlines() разбивает текст на строки. for line in f читает их по очереди.`,`print("а\\nб\\n".splitlines())`],229:[`Отсутствие файла при чтении вызывает FileNotFoundError. Для повреждённой строки обрабатывай ValueError внутри цикла, чтобы продолжить чтение.`,`try:
    with open("нет.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("Нет")`],231:[`JSON хранит списки и словари. В JSON ключи — строки в двойных кавычках. import json подключает модуль. json.load(f) читает объект, json.dump(d,f) записывает. Для строк есть loads и dumps. Повреждение вызывает json.JSONDecodeError.`,`import json
d=json.loads('{"city":"Анапа"}')
print(d["city"])
print(json.dumps(d,ensure_ascii=False))`],236:[`CSV хранит таблицу. Открой файл с newline="", чтобы модуль csv обрабатывал переносы. csv.reader(f) выдаёт списки строк с учётом кавычек, csv.DictReader(f) выдаёт словари по заголовку. csv.writer(f).writerow(список) записывает строку. Числа преобразуй через int.`,`import csv
for row in csv.reader(['"Ян, Юг",7']):
    print(row[0],int(row[1]))`],241:[`Новый Worker начинает с временной файловой системы. Песочница переносит data.txt, data.json, data.csv и notes.txt через хранилище браузера после успешного запуска. Оценочные тесты получают независимые копии. Запусти пример дважды в песочнице.`,`with open("data.txt","a",encoding="utf8") as f:
    f.write("+")
with open("data.txt",encoding="utf8") as f:
    print(f.read())`],243:[`class задаёт класс — описание объектов. __init__ вызывается при создании. self — текущий объект, подставляется автоматически. self.name сохраняет имя как атрибут объекта. Метод — функция внутри класса, вызываемая через точку. В примерах проверок assert проверяет условие, isinstance проверяет тип, issubclass — наследование.`,`class Cat:
    def __init__(self,name):
        self.name=name
    def greet(self):
        return "Мяу "+self.name
pet=Cat("Мур")
print(pet.greet())`],248:[`Метод может изменить поле self. Оно сохраняется до следующего вызова. Если метод ничего не возвращает явно, результат равен None. Запись x is None проверяет отсутствие значения. Внутри объекта можно хранить и список. Создавай его внутри __init__, чтобы у каждого экземпляра была своя коллекция.`,`class Bag:
    def __init__(self):
        self.items=[]
    def put(self,x):
        self.items.append(x)
b=Bag()
b.put("ключ")
print(b.items)`],256:[`Атрибут вне методов общий для класса. При наследовании class B(A) получает методы A. Переопределение заменяет метод родителя. super() даёт доступ к его реализации, включая super().__init__(...) без явного self.`,`class Bird:
    legs=2
    def voice(self): return "звук"
class Duck(Bird):
    def voice(self): return "кря"
print(Duck.legs,Duck().voice())`],262:[`Инкапсуляция помогает управлять изменением данных через методы. _n обозначает внутреннее поле по договорённости. У __n Python меняет имя, чтобы избежать случайного совпадения у наследников. Это не защита секретов.`,`class Meter:
    def __init__(self): self._n=0
    def add(self,n):
        if n>0: self._n+=n
    def read(self): return self._n
print(Meter().read())`],265:[`Декоратор @property перед методом позволяет читать вычисляемое значение как атрибут без скобок. @имя.setter задаёт обработку присваивания. Без setter присваивание вызывает AttributeError.`,`class Box:
    @property
    def size(self): return self._n
    @size.setter
    def size(self,n): self._n=max(0,n)
b=Box()
b.size=-1
print(b.size)`],267:[`Полиморфизм означает, что одна команда подходит разным объектам. Вызывай общий метод без проверки типа. Общий родитель необязателен.`,`class Alarm:
    def sound(self): return "звон"
class Drum:
    def sound(self): return "бум"
for x in [Alarm(),Drum()]: print(x.sound())`],271:[`Композиция — сборка объекта из более простых объектов. Целое хранит часть в своём поле и обращается к её методам. При передаче готового объекта обе переменные ссылаются на одну часть.`,`class Motor:
    def run(self): return "Пуск"
class Car:
    def __init__(self): self.motor=Motor()
    def start(self): return self.motor.run()
print(Car().start())`],275:[`Специальные методы вызываются обычными командами языка. str(obj) и print(obj) обращаются к __str__, который возвращает строку. len(obj) вызывает __len__ и ждёт целое число от нуля.`,`class Row:
    def __init__(self,s): self.s=s
    def __str__(self): return self.s.upper()
    def __len__(self): return len(self.s)
r=Row("кот")
print(r,len(r))`],283:[`Линейный поиск проверяет элементы по очереди. range(len(a)) даёт все индексы. Если подходящего нет, верни -1 после цикла.`,`def first_negative(a):
    for i in range(len(a)):
        if a[i]<0: return i
    return -1
print(first_negative([0,2,-1]))`],288:[`Big O описывает рост работы при увеличении n. Чтение по индексу — O(1), проход — O(n), два полных вложенных прохода — O(n²). Отбрасывание половины на каждом шаге даёт O(log n). Удвоение длины добавляет примерно один такой шаг.`,`for n in [2,4,8]:
    print(n,n*n)`],290:[`Бинарный поиск работает на отсортированном массиве. Для включённых границ lo и hi середина равна (lo+hi)//2. Значение меньше цели — сдвинь lo за середину. Больше — сдвинь hi перед ней. Когда lo>hi, кандидатов нет. Для первой позиции продолжи слева при равенстве.`,`a=[1,4,7,9]
lo=0
hi=len(a)-1
mid=(lo+hi)//2
if a[mid]<7: lo=mid+1
print(lo,hi)`],295:[`Пузырьковая сортировка сравнивает соседей и меняет местами, если левый больше. a,b=b,a одновременно переставляет значения. После прохода максимум справа. Сортировка выбором ищет минимум остатка и ставит слева. Вставки сдвигают элементы вправо, освобождая место очередному. В худшем случае все три требуют O(n²) сравнений.`,`a=[4,2,3]
for i in range(len(a)-1):
    if a[i]>a[i+1]: a[i],a[i+1]=a[i+1],a[i]
print(a)`],300:[`Два указателя — индексы, движущиеся каждый по своему списку. Чтобы слить две упорядоченные очереди, забирай меньшую голову, а в конце добавь оставшийся хвост. Время O(n+m).`,`a=[1,5]
b=[2,4]
i=0
j=0
if a[i]<b[j]: i+=1
print(a[i],b[j])`],303:[`Стек работает по правилу «последним пришёл — первым вышел». append кладёт значение сверху, pop() снимает верхнее, a[-1] смотрит на него. Проверяй длину перед снятием.`,`s=[]
s.append("карандаш")
s.append("ластик")
print(s.pop())`],307:[`Очередь обслуживает первого пришедшего. У deque добавление справа append и снятие слева popleft обычно занимают O(1), а pop(0) у списка сдвигает остальные элементы. list(q) возвращает список оставшихся.`,`from collections import deque
q=deque(["Аня","Лев"])
q.append("Ян")
print(q.popleft())
print(list(q))`],311:[`Множество set хранит уникальные элементы без заданного порядка. set() создаёт пустое множество. add добавляет элемент. Пересечение a & b оставляет общие, объединение a | b берёт все, разность a - b исключает элементы b. Метод union объединяет множества. Поиск через in в среднем O(1). sorted возвращает список.`,`a=set([2,4,2])
a.add(5)
b={4,7}
print(sorted(a & b))`],317:[`Рекурсия — вызов функцией самой себя на меньшей задаче. Базовый случай возвращает результат сразу. Остальные вызовы ждут на стеке, затем завершаются в обратном порядке. Без приближения к базе возникает RecursionError.`,`def steps(n):
    if n==0: return 0
    return 1+steps(n-1)
print(steps(3))`],321:[`Вложенный список — дерево. isinstance(x,list) проверяет тип. Для числа ответ готов, для списка обрабатывай каждого потомка. У каждого вызова свой накопитель.`,`def count(x):
    if not isinstance(x,list):return 1
    n=0
    for part in x:n+=count(part)
    return n
print(count([1,[2,3]]))`],323:[`Пробный запуск заметок переносит notes.txt между запусками отдельно от песочницы. Оценочные тесты получают независимые файлы. Сохраняй строки через перенос, используй splitlines для чтения.`,`print("Купить хлеб\\nБег".splitlines())`],324:[`Для проектов с командами считай количество, затем разбирай каждую строку через split. Храни состояние вне цикла. Все команды вводятся заранее.`,`for line in ["взять Код","вернуть Код"]:
    parts=line.split()
    print(parts[0],parts[1])`],327:[`Вместо файла передай таблицу строками. csv.reader принимает список строк. Первый столбец может содержать запятую в кавычках.`,`import csv
print(list(csv.reader(['"Юг, А",4'])))`],328:[`Модель героя отделяет правила игры от разбора команд. Экземпляр помнит здоровье между ходами.`,`class Unit:
    def __init__(self): self.hp=5
u=Unit()
u.hp-=1
print(u.hp)`]},Bt=[{title:`Слова в строке`,ask:`Вставь метод, разбивающий строку на список слов по пробелам. Выведи число слов.`,answer:`split`,start:`words=input().___()
print(len(words))`,hint:`Пробелов подряд может быть несколько.`,tip:`Вызови метод строки без аргументов.`,kind:`Заполни пропуск`,options:[],tests:[{input:`а б в`,output:`3`},{input:`код`,output:`1`},{input:`   `,output:`0`}]},{title:`Второй пассажир`,ask:`Исправь индекс. Даны хотя бы два имени через пробел. Выведи второе.`,answer:`a=input().split()
print(a[1])`,start:`a=input().split()
print(a[2])`,hint:`Начни нумерацию с нуля.`,tip:`Проверь, какой номер идёт сразу после 0.`,kind:`Исправь ошибку`,options:[],tests:[{input:`Аня Боря Вера`,output:`Боря`},{input:`Кот Пёс`,output:`Пёс`},{input:`А Б В Г`,output:`Б`}]},{title:`Концы маршрута`,ask:`Из непустого списка станций выведи первую и последнюю через пробел.`,answer:`a=input().split()
print(a[0],a[-1])`,start:``,hint:`У одного элемента обе роли.`,tip:`Отрицательный индекс отсчитывается с конца.`,kind:`Напиши код`,options:[],tests:[{input:`А Б В`,output:`А В`},{input:`Сочи`,output:`Сочи Сочи`},{input:`К Л`,output:`К Л`}]},{title:`Пополнение`,ask:`Вторая строка содержит новое слово. Вставь метод добавления в конец и выведи список через пробел.`,answer:`append`,start:`a=input().split()
a.___(input())
print(" ".join(a))`,hint:`Меняй существующий список.`,tip:`Метод принимает один новый элемент.`,kind:`Заполни пропуск`,options:[],tests:[{input:`кот пёс
ёж`,output:`кот пёс ёж`},{input:`
я`,output:`я`},{input:`раз
два`,output:`раз два`}]},{title:`Замена капитана`,ask:`В первой строке непустая команда, во второй имя нового капитана. Замени первое имя и выведи команду через пробел.`,answer:`a=input().split()
a[0]=input()
print(" ".join(a))`,start:``,hint:`Размер команды не меняется.`,tip:`Присвой значение в ячейку с индексом ноль.`,kind:`Напиши код`,options:[],tests:[{input:`Ира Лев
Юля`,output:`Юля Лев`},{input:`А
Б`,output:`Б`},{input:`а б в
г`,output:`г б в`}]},{title:`Первая тройка`,ask:`Из строки слов выведи до трёх первых через пробел.`,answer:`a=input().split()
print(" ".join(a[:3]))`,start:``,hint:`Срез сам остановится на конце.`,tip:`Правая граница в срез не входит.`,kind:`Напиши код`,options:[],tests:[{input:`а б в г`,output:`а б в`},{input:`один`,output:`один`},{input:`а б`,output:`а б`}]},{title:`Очередь`,ask:`Из непустой очереди слов удали первое и выведи остальные через пробел. Если никого нет, оставь пустую строку.`,answer:`a=input().split()
a.pop(0)
print(" ".join(a))`,start:``,hint:`Нужна очередь после удаления.`,tip:`Не выводи само значение pop.`,kind:`Напиши код`,options:[],tests:[{input:`А Б В`,output:`Б В`},{input:`Я`,output:``},{input:`один два`,output:`два`}]},{title:`Новая остановка`,ask:`После первой станции непустого маршрута вставь станцию со второй строки. Выведи маршрут через пробел.`,answer:`a=input().split()
a.insert(1,input())
print(" ".join(a))`,start:``,hint:`Старые станции должны остаться.`,tip:`Метод insert сдвигает элементы вправо.`,kind:`Напиши код`,options:[],tests:[{input:`А В
Б`,output:`А Б В`},{input:`А
Г`,output:`А Г`},{input:`1 2 3
X`,output:`1 X 2 3`}]},{title:`Без первого повтора`,ask:`Удали первое вхождение слова из второй строки, если оно есть в первой. Выведи оставшиеся слова через пробел.`,answer:`a=input().split()
x=input()
if x in a:
    a.remove(x)
print(" ".join(a))`,start:``,hint:`Не удаляй все совпадения.`,tip:`Перед remove проверь наличие через in.`,kind:`Напиши код`,options:[],tests:[{input:`a b a
a`,output:`b a`},{input:`x y
z`,output:`x y`},{input:`а
а`,output:``}]},{title:`Сколько голосов`,ask:`В первой строке имена через пробел, во второй имя кандидата. Выведи число его упоминаний с учётом регистра.`,answer:`a=input().split()
print(a.count(input()))`,start:``,hint:`Сравнивай слова целиком.`,tip:`Список поддерживает метод count.`,kind:`Напиши код`,options:[],tests:[{input:`А А Б
А`,output:`2`},{input:`Катя
катя`,output:`0`},{input:`Ира Юля
Юля`,output:`1`}]},{title:`Номер места`,ask:`Выведи позицию первого совпадения со словом второй строки, считая с 1. Если совпадений нет, выведи 0.`,answer:`a=input().split()
x=input()
if x in a:
    print(a.index(x)+1)
else:
    print(0)`,start:``,hint:`Человеческий номер на один больше индекса.`,tip:`Прежде чем звать index, проверь наличие.`,kind:`Напиши код`,options:[],tests:[{input:`а б а
а`,output:`1`},{input:`к м
м`,output:`2`},{input:`x y
z`,output:`0`}]},{title:`Сбор за день`,ask:`Прочитай целые числа через пробел. Выведи их сумму. Для пустой строки выведи 0.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
print(sum(b))`,start:``,hint:`После split получаются строки.`,tip:`Преобразуй каждое значение в int.`,kind:`Напиши код`,options:[],tests:[{input:`3 4 5`,output:`12`},{input:`-3 2`,output:`-1`},{input:``,output:`0`}]},{title:`Размах температур`,ask:`Для непустой строки целых чисел найди разность наибольшего и наименьшего.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
print(max(b)-min(b))`,start:``,hint:`Сравнивай числа, а не строки.`,tip:`Нужны два крайних значения.`,kind:`Напиши код`,options:[],tests:[{input:`3 -5 10`,output:`15`},{input:`4`,output:`0`},{input:`-9 -2`,output:`7`}]},{title:`Рейтинг по возрастанию`,ask:`Отсортируй целые числа по возрастанию. Выведи через пробел с повторами.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
b.sort()
print(*b)`,start:``,hint:`Лексикографическая сортировка даст иной порядок.`,tip:`Сначала преобразуй числа, затем сортируй список.`,kind:`Напиши код`,options:[],tests:[{input:`11 2 -1`,output:`-1 2 11`},{input:`3 3 2`,output:`2 3 3`},{input:`0`,output:`0`}]},{title:`Подиум`,ask:`Выведи до трёх наибольших целых результатов в порядке убывания, сохраняя повторы.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
b.sort()
print(*b[::-1][:3])`,start:``,hint:`Сортировка даёт нужные элементы в конце.`,tip:`Разверни результат перед срезом.`,kind:`Напиши код`,options:[],tests:[{input:`5 7 3 9`,output:`9 7 5`},{input:`1 2`,output:`2 1`},{input:`8 8 6 2`,output:`8 8 6`}]},{title:`Отбор в команду`,ask:`Первая строка содержит баллы, вторая — проходной балл. Выведи все баллы не ниже проходного в исходном порядке через пробел.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
limit=int(input())
out=[]
for x in b:
    if x>=limit:
        out.append(x)
print(*out)`,start:``,hint:`Не сортируй результаты.`,tip:`Добавляй только прошедшие значения в новый список.`,kind:`Напиши код`,options:[],tests:[{input:`12 9 10
10`,output:`12 10`},{input:`2 3
4`,output:``},{input:`7 7
7`,output:`7 7`}]},{title:`Две группы`,ask:`Объедини две строки слов в одну. Выведи слова через пробел, не меняя порядок.`,answer:`a=input().split()
b=input().split()
print(*(a+b))`,start:``,hint:`Плюс объединяет списки.`,tip:`Сначала раздели обе строки на слова.`,kind:`Напиши код`,options:[],tests:[{input:`а б
в г`,output:`а б в г`},{input:`
один`,output:`один`},{input:`х
х`,output:`х х`}]},{title:`Копия маршрута`,ask:`Сохрани исходный список слов. На первой строке выведи его, на второй — копию в обратном порядке. Слова разделяй пробелами.`,answer:`a=input().split()
b=a.copy()
b.reverse()
print(*a)
print(*b)`,start:``,hint:`Присваивание b = a не копирует список.`,tip:`Копируй до изменения или используй срез.`,kind:`Напиши код`,options:[],tests:[{input:`а б в`,output:`а б в
в б а`},{input:`1`,output:`1
1`},{input:`а б`,output:`а б
б а`}]},{title:`Без дублей`,ask:`Оставь только первое появление каждого слова, сохрани порядок. Выведи через пробел.`,answer:`a=input().split()
out=[]
for x in a:
    if x not in out:
        out.append(x)
print(*out)`,start:``,hint:`Накопи уже встреченные слова.`,tip:`Проверяй новый список, а не исходный.`,kind:`Напиши код`,options:[],tests:[{input:`б а б в а`,output:`б а в`},{input:`x x`,output:`x`},{input:`A a`,output:`A a`}]},{title:`Накопленный счёт`,ask:`Для каждой позиции выведи сумму целых чисел от начала до неё включительно через пробел.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
out=[]
total=0
for x in b:
    total=total+x
    out.append(total)
print(*out)`,start:``,hint:`После каждого шага сохраняй промежуточный итог.`,tip:`Сначала прибавь число, потом дополни список.`,kind:`Напиши код`,options:[],tests:[{input:`2 3 -1`,output:`2 5 4`},{input:`9`,output:`9`},{input:`0 -3 3`,output:`0 -3 0`}]},{title:`Смена высоты`,ask:`Выведи через пробел изменения высоты между соседними целыми замерами, новый минус предыдущий. Для одного замера вывод пуст.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
out=[]
for i in range(1,len(b)):
    out.append(b[i]-b[i-1])
print(*out)`,start:``,hint:`У первого замера нет предыдущего.`,tip:`Начни перебор с индекса 1.`,kind:`Напиши код`,options:[],tests:[{input:`4 9 3`,output:`5 -6`},{input:`2`,output:``},{input:`7 7 8`,output:`0 1`}]},{title:`Сдвиг влево`,ask:`Сдвинь непустой список слов влево на k позиций по кругу. k — неотрицательное целое во второй строке. Выведи через пробел.`,answer:`a=input().split()
k=int(input())%len(a)
print(*(a[k:]+a[:k]))`,start:``,hint:`Полный оборот ничего не меняет.`,tip:`Остаток от деления подскажет границу двух срезов.`,kind:`Напиши код`,options:[],tests:[{input:`а б в
4`,output:`б в а`},{input:`я
7`,output:`я`},{input:`x y z
0`,output:`x y z`}]},{title:`Второй результат`,ask:`Выведи второе по величине различное целое или Нет, если различных значений меньше двух.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
out=[]
for x in b:
    if x not in out:
        out.append(x)
out.sort()
if len(out)<2:
    print("Нет")
else:
    print(out[-2])`,start:``,hint:`Два одинаковых максимума занимают одно место.`,tip:`Удали повторы до сортировки.`,kind:`Напиши код`,options:[],tests:[{input:`7 7 5 2`,output:`5`},{input:`2 2`,output:`Нет`},{input:`-8 -3 -5`,output:`-5`}]},{title:`Рекордная серия`,ask:`Выведи длину самого длинного непрерывного отрезка строго возрастающих целых чисел. Вход непустой.`,answer:`a=input().split()
b=[]
for x in a:
    b.append(int(x))
best=1
length=1
for i in range(1,len(b)):
    if b[i]>b[i-1]:
        length=length+1
    else:
        length=1
    best=max(best,length)
print(best)`,start:``,hint:`При равенстве серия прерывается.`,tip:`Держи отдельно длину текущей серии и рекорд.`,kind:`Напиши код`,options:[],tests:[{input:`1 2 2 4 6`,output:`3`},{input:`5 4 3`,output:`1`},{input:`2 3 4 0`,output:`3`},{input:`9`,output:`1`}]},{title:`Суммы рядов`,ask:`Первая строка — количество рядов. Затем в каждой строке ряд целых чисел. Выведи суммы рядов через пробел.`,answer:`rows=[]
for i in range(int(input())):
    row=[]
    for x in input().split():
        row.append(int(x))
    rows.append(row)
out=[]
for row in rows:
    out.append(sum(row))
print(*out)`,start:``,hint:`Каждая строка превращается в отдельный список.`,tip:`Собери суммы рядов и выведи одной командой.`,kind:`Напиши код`,options:[],tests:[{input:`2
1 2
3 4`,output:`3 7`},{input:`1
-5 2`,output:`-3`},{input:`3
1
2
3`,output:`1 2 3`}]},{title:`Главная диагональ`,ask:`Прочитай размер n и n строк квадратной таблицы целых чисел. Выведи сумму чисел, у которых индекс строки равен индексу столбца.`,answer:`total=0
for i in range(int(input())):
    row=input().split()
    total=total+int(row[i])
print(total)`,start:``,hint:`В каждой строке нужна только одна ячейка.`,tip:`Индекс для среза не нужен, возьми один элемент по номеру ряда.`,kind:`Напиши код`,options:[],tests:[{input:`2
1 3
4 5`,output:`6`},{input:`1
-2`,output:`-2`},{input:`3
1 0 0
4 2 5
7 8 3`,output:`6`}]},{title:`Первая карточка`,ask:`Создай словарь d с ключом name и введённым именем. Выведи значение по ключу.`,answer:`d={"name":input()}
print(d["name"])`,start:`d={"name":input()}
print(d[name])`,hint:`Ключ — строка.`,tip:`Между ключом и значением ставится двоеточие.`,kind:`Исправь ошибку`,options:[],tests:[{input:`Паша`,output:`Паша`,check:`d == {"name":"Паша"}`},{input:`Кира`,output:`Кира`,check:`d == {"name":"Кира"}`},{input:`A B`,output:`A B`,check:`d == {"name":"A B"}`}]},{title:`Профиль`,ask:`Прочитай имя и город с разных строк. Сохрани в словаре d под ключами name, city. Выведи город, затем имя через пробел.`,answer:`d={}
d["name"]=input()
d["city"]=input()
print(d["city"],d["name"])`,start:``,hint:`Заполнение и вывод могут идти в разном порядке.`,tip:`При выводе обратись сначала к city.`,kind:`Напиши код`,options:[],tests:[{input:`Аня
Тула`,output:`Тула Аня`,check:`isinstance(d,dict) and "city" in d and "name" in d`},{input:`Ира
Омск`,output:`Омск Ира`,check:`isinstance(d,dict) and "city" in d and "name" in d`},{input:`A
B`,output:`B A`,check:`isinstance(d,dict) and "city" in d and "name" in d`}]},{title:`Обновление счёта`,ask:`Прочитай текущий счёт, затем прибавку. Запиши итог в d по ключу score и выведи его.`,answer:`d={"score":int(input())}
d["score"]=d["score"]+int(input())
print(d["score"])`,start:``,hint:`Обновление ключа заменит старое значение.`,tip:`Для вычислений нужны числа.`,kind:`Напиши код`,options:[],tests:[{input:`4
3`,output:`7`,check:`isinstance(d,dict) and type(d["score"]) is int`},{input:`5
-7`,output:`-2`,check:`isinstance(d,dict) and type(d["score"]) is int`},{input:`0
1`,output:`1`,check:`isinstance(d,dict) and type(d["score"]) is int`}]},{title:`Расписание`,ask:`Пн — Код, Вт — Спорт. Для введённого дня выведи занятие или Отдых. Вставь имя метода.`,answer:`get`,start:`d={"Пн":"Код","Вт":"Спорт"}
print(d.___(input(),"Отдых"))`,hint:`У неизвестного дня нет ключа.`,tip:`Нужен метод со значением по умолчанию.`,kind:`Заполни пропуск`,options:[],tests:[{input:`Пн`,output:`Код`},{input:`Ср`,output:`Отдых`},{input:`Вт`,output:`Спорт`}]},{title:`Проверка доступа`,ask:`Имена из первой строки — участники. Для имени со второй строки выведи Да или Нет, проверяя наличие ключа в словаре.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=True
if input() in d:
    print("Да")
else:
    print("Нет")`,start:``,hint:`Проверяй имя целиком.`,tip:`Оператор in для словаря проверяет ключи.`,kind:`Напиши код`,options:[],tests:[{input:`Ира Лев
Лев`,output:`Да`},{input:`Вася
вася`,output:`Нет`},{input:`Маша
Ма`,output:`Нет`}]},{title:`Число разных слов`,ask:`Сколько различных слов в строке? Регистр важен.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
print(len(d))`,start:``,hint:`Повторный ключ не увеличивает словарь.`,tip:`Посчитай длину заполненного словаря.`,kind:`Напиши код`,options:[],tests:[{input:`кот кот пёс`,output:`2`},{input:``,output:`0`},{input:`А а А А Б`,output:`3`}]},{title:`Голоса за игрока`,ask:`Первая строка — голоса через пробел, вторая — имя. Выведи число голосов за него.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
print(d.get(input(),0))`,start:``,hint:`При первом появлении счёт равен нулю.`,tip:`Увеличивай значение по ключу на единицу.`,kind:`Напиши код`,options:[],tests:[{input:`А А Б
А`,output:`2`},{input:`Лев
Макс`,output:`0`},{input:`Оля Аня
Оля`,output:`1`}]},{title:`Таблица частот`,ask:`Выведи каждое слово и его частоту через пробел на новой строке в порядке первого появления.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
for x in d:
    print(x,d[x])`,start:``,hint:`Словарь сохраняет порядок добавления ключей.`,tip:`Сначала посчитай всё, затем выведи.`,kind:`Напиши код`,options:[],tests:[{input:`б а б`,output:`б 2
а 1`},{input:`да да`,output:`да 2`},{input:`в`,output:`в 1`}]},{title:`Цены в магазине`,ask:`Прочитай n, затем n строк вида товар цена. Последняя цена заменяет предыдущую. По последней строке с названием выведи цену или Нет.`,answer:`d={}
for i in range(int(input())):
    pair=input().split()
    d[pair[0]]=int(pair[1])
print(d.get(input(),"Нет"))`,start:``,hint:`Название — ключ, цена — число.`,tip:`Сначала обработай ровно n строк, потом запрос.`,kind:`Напиши код`,options:[],tests:[{input:`2
чай 40
чай 45
чай`,output:`45`},{input:`0
сок`,output:`Нет`},{input:`1
сок 15
сок`,output:`15`}]},{title:`Общая стоимость`,ask:`Прочитай n строк после числа n. В каждой — товар и целая цена. Сложи последние цены разных товаров.`,answer:`d={}
for i in range(int(input())):
    pair=input().split()
    d[pair[0]]=int(pair[1])
print(sum(d.values()))`,start:``,hint:`Старые цены не входят в сумму.`,tip:`Складывай значения после обработки всех строк.`,kind:`Напиши код`,options:[],tests:[{input:`3
а 1
б 2
а 4`,output:`6`},{input:`0`,output:`0`},{input:`1
х 20`,output:`20`}]},{title:`Отмена заказа`,ask:`Сначала n, затем n строк товар цена, затем название для удаления. Выведи сумму оставшихся последних цен. Отсутствующий товар игнорируй.`,answer:`d={}
for i in range(int(input())):
    pair=input().split()
    d[pair[0]]=int(pair[1])
d.pop(input(),0)
print(sum(d.values()))`,start:``,hint:`Удаляй по ключу, а не по цене.`,tip:`Укажи запасное значение для pop.`,kind:`Напиши код`,options:[],tests:[{input:`2
а 2
б 1
а`,output:`1`},{input:`1
а 5
б`,output:`5`},{input:`0
а`,output:`0`}]},{title:`Сортировка словаря`,ask:`По строке слов выведи различные слова по алфавиту через пробел. Все слова в нижнем регистре.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
print(*sorted(d))`,start:``,hint:`Собери разные ключи.`,tip:`Функция sorted возвращает список ключей.`,kind:`Напиши код`,options:[],tests:[{input:`в а б а`,output:`а б в`},{input:`кот кот`,output:`кот`},{input:`я а`,output:`а я`}]},{title:`Рекордсмен`,ask:`В строке имена с повторами. Выведи самое частое. При равенстве — появившееся раньше. Строка непустая.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
best=words[0]
for x in d:
    if d[x]>d[best]:
        best=x
print(best)`,start:``,hint:`Сравнивай частоты, а не имена.`,tip:`Меняй лидера только при строгом превосходстве.`,kind:`Напиши код`,options:[],tests:[{input:`б а а б`,output:`б`},{input:`а б б`,output:`б`},{input:`Ира`,output:`Ира`}]},{title:`Первая уникальная буква`,ask:`Найди первый символ строки, который встретился один раз. Если его нет, выведи Нет.`,answer:`s=input()
d={}
for ch in s:
    d[ch]=d.get(ch,0)+1
answer="Нет"
for ch in s:
    if d[ch]==1:
        answer=ch
        break
print(answer)`,start:``,hint:`Сначала посчитай частоты символов.`,tip:`Второй проход прерви на первом совпадении.`,kind:`Напиши код`,options:[],tests:[{input:`топот`,output:`п`},{input:`абба`,output:`Нет`},{input:`абв`,output:`а`}]},{title:`Слова по длине`,ask:`Для каждой длины выведи длину и количество слов через пробел. По строке на длину, от меньшей к большей.`,answer:`words=input().split()
d={}
for x in words:
    k=len(x)
    d[k]=d.get(k,0)+1
for k in sorted(d):
    print(k,d[k])`,start:``,hint:`Ключом может быть целое число.`,tip:`Используй длину как ключ счётчика.`,kind:`Напиши код`,options:[],tests:[{input:`дом я кот`,output:`1 1
3 2`},{input:`он мы`,output:`2 2`},{input:`книга`,output:`5 1`}]},{title:`Суммы по категориям`,ask:`Сначала n, затем n строк категория сумма. Выведи категории в порядке появления, каждую с общей суммой через пробел на своей строке.`,answer:`d={}
for i in range(int(input())):
    p=input().split()
    d[p[0]]=d.get(p[0],0)+int(p[1])
for k in d:
    print(k,d[k])`,start:``,hint:`Одна категория может появляться несколько раз.`,tip:`Добавляй сумму к прежнему значению.`,kind:`Напиши код`,options:[],tests:[{input:`3
еда 2
дом 6
еда 5`,output:`еда 7
дом 6`},{input:`1
такси 9`,output:`такси 9`},{input:`0`,output:``}]},{title:`Обратный указатель`,ask:`Прочитай n, затем n строк имя номер с уникальными номерами. По введённому затем номеру выведи имя или Нет. Не теряй нули.`,answer:`d={}
for i in range(int(input())):
    p=input().split()
    d[p[1]]=p[0]
print(d.get(input(),"Нет"))`,start:``,hint:`Телефонный номер — текст.`,tip:`Ключом станет второе поле.`,kind:`Напиши код`,options:[],tests:[{input:`2
Ян 01
Макс 1
01`,output:`Ян`},{input:`0
0`,output:`Нет`},{input:`1
Ира 99
99`,output:`Ира`}]},{title:`Общие слова`,ask:`Даны две строки. Выведи через пробел слова из первой, встречающиеся во второй, без повторов в порядке первой строки.`,answer:`words=input().split()
d={}
for x in words:
    d[x]=d.get(x,0)+1
b=input().split()
out=[]
for k in d:
    if k in b:
        out.append(k)
print(*out)`,start:``,hint:`Ключи первой строки уже уникальны.`,tip:`Перебирай их и проверяй присутствие во второй.`,kind:`Напиши код`,options:[],tests:[{input:`а а б в
в а`,output:`а в`},{input:`я
ты`,output:``},{input:`x y
x y`,output:`x y`}]},{title:`Анаграммы`,ask:`Содержат ли два слова одинаковые буквы в одинаковом количестве? Игнорируй регистр. Выведи Да или Нет.`,answer:`a={}
b={}
for ch in input().lower():
    a[ch]=a.get(ch,0)+1
for ch in input().lower():
    b[ch]=b.get(ch,0)+1
if a==b:
    print("Да")
else:
    print("Нет")`,start:``,hint:`Порядок букв не важен, повторы важны.`,tip:`Сравни два словаря частот.`,kind:`Напиши код`,options:[],tests:[{input:`Кот
ток`,output:`Да`},{input:`ааб
абб`,output:`Нет`},{input:`дом
мода`,output:`Нет`}]},{title:`Группы по первой букве`,ask:`Для каждой первой буквы в порядке появления выведи её и все слова группы через пробел. Каждая группа на новой строке.`,answer:`words=input().split()
d={}
for x in words:
    k=x[0]
    if k not in d:
        d[k]=[]
    d[k].append(x)
for k in d:
    print(k,*d[k])`,start:``,hint:`По одному ключу можно хранить целый список.`,tip:`Перед первым append создай пустую группу.`,kind:`Напиши код`,options:[],tests:[{input:`кот дом кит`,output:`к кот кит
д дом`},{input:`а а`,output:`а а а`},{input:`мир`,output:`м мир`}]},{title:`Склад`,ask:`Вводится n и затем n строк товар изменение с целыми числами. Накопи изменения и выведи только положительные остатки по алфавиту в формате товар число, каждый на новой строке. Если их нет, выведи Пусто.`,answer:`d={}
for i in range(int(input())):
    p=input().split()
    d[p[0]]=d.get(p[0],0)+int(p[1])
found=False
for k in sorted(d):
    if d[k]>0:
        print(k,d[k])
        found=True
if not found:
    print("Пусто")`,start:``,hint:`Учитывай и отрицательные изменения.`,tip:`Флаг поможет понять, был ли хоть один вывод.`,kind:`Напиши код`,options:[],tests:[{input:`3
чай 8
вода 2
чай -5`,output:`вода 2
чай 3`},{input:`2
а 1
а -1`,output:`Пусто`},{input:`2
а -1
б 4`,output:`б 4`}]},{title:`Первый возврат`,ask:`Напиши функцию double(x). Удвой целое число. Исправь вывод внутри функции. Верни результат через return, без input и print.`,answer:`def double(x):
    return x * 2`,start:`def double(x):
    print(x * 2)`,hint:`Печать не передаёт ответ обратно.`,tip:`Вместо команды вывода верни выражение.`,kind:`Исправь ошибку`,options:[],tests:[{input:`double(2)`,output:`4`,fn:`double`,args:[2],expected:4},{input:`double(0)`,output:`0`,fn:`double`,args:[0],expected:0},{input:`double(-4)`,output:`-8`,fn:`double`,args:[-4],expected:-8}]},{title:`Обращение`,ask:`Напиши функцию hello(name). Составь строку Привет, имя! Верни результат через return, без input и print.`,answer:`def hello(name):
    return "Привет, " + name + "!"`,start:``,hint:`Параметр уже содержит строку.`,tip:`Соедини начало, имя и восклицательный знак.`,kind:`Напиши код`,options:[],tests:[{input:`hello("Лев")`,output:`"Привет, Лев!"`,fn:`hello`,args:[`Лев`],expected:`Привет, Лев!`},{input:`hello("Ира")`,output:`"Привет, Ира!"`,fn:`hello`,args:[`Ира`],expected:`Привет, Ира!`},{input:`hello("Анна Ли")`,output:`"Привет, Анна Ли!"`,fn:`hello`,args:[`Анна Ли`],expected:`Привет, Анна Ли!`}]},{title:`Площадь поля`,ask:`Напиши функцию area(width, height). Вычисли площадь прямоугольника. Верни результат через return, без input и print.`,answer:`def area(width, height):
    return width * height`,start:``,hint:`Функция принимает две длины.`,tip:`Перемножь параметры.`,kind:`Напиши код`,options:[],tests:[{input:`area(3, 5)`,output:`15`,fn:`area`,args:[3,5],expected:15},{input:`area(0, 8)`,output:`0`,fn:`area`,args:[0,8],expected:0},{input:`area(4, 4)`,output:`16`,fn:`area`,args:[4,4],expected:16}]},{title:`Разница очков`,ask:`Напиши функцию gap(a, b). Верни неотрицательную разницу двух целых. Верни результат через return, без input и print.`,answer:`def gap(a, b):
    if a >= b:
        return a-b
    return b-a`,start:``,hint:`Ответ не зависит от порядка чисел.`,tip:`Вычитай меньшее из большего.`,kind:`Напиши код`,options:[],tests:[{input:`gap(2, 7)`,output:`5`,fn:`gap`,args:[2,7],expected:5},{input:`gap(3, 3)`,output:`0`,fn:`gap`,args:[3,3],expected:0},{input:`gap(8, -1)`,output:`9`,fn:`gap`,args:[8,-1],expected:9}]},{title:`Признак чётности`,ask:`Напиши функцию even(n). Результатом должно быть логическое значение, показывающее, чётно ли n. Верни результат через return, без input и print.`,answer:`def even(n):
    return n % 2 == 0`,start:``,hint:`Не возвращай текст в кавычках.`,tip:`Само сравнение уже даёт bool.`,kind:`Напиши код`,options:[],tests:[{input:`even(0)`,output:`True`,fn:`even`,args:[0],expected:!0},{input:`even(-3)`,output:`False`,fn:`even`,args:[-3],expected:!1},{input:`even(8)`,output:`True`,fn:`even`,args:[8],expected:!0}]},{title:`Ограничитель`,ask:`Напиши функцию clamp(x, low, high). Если x вне диапазона, верни ближайшую границу. Иначе верни x. low не больше high. Верни результат через return, без input и print.`,answer:`def clamp(x, low, high):
    if x<low:
        return low
    if x>high:
        return high
    return x`,start:``,hint:`Рассмотри три положения на оси.`,tip:`После return остальные строки не выполняются.`,kind:`Напиши код`,options:[],tests:[{input:`clamp(5, 1, 7)`,output:`5`,fn:`clamp`,args:[5,1,7],expected:5},{input:`clamp(-1, 0, 9)`,output:`0`,fn:`clamp`,args:[-1,0,9],expected:0},{input:`clamp(14, 2, 9)`,output:`9`,fn:`clamp`,args:[14,2,9],expected:9}]},{title:`Баллы за раунд`,ask:`Напиши функцию award(score, bonus=10). Прибавь бонус к счёту. Если бонус не передан, используй 10. Верни результат через return, без input и print.`,answer:`def award(score, bonus=10):
    return score+bonus`,start:``,hint:`Нулевой бонус тоже может быть передан.`,tip:`Значение по умолчанию указывается в заголовке.`,kind:`Напиши код`,options:[],tests:[{input:`award(1)`,output:`11`,fn:`award`,args:[1],expected:11},{input:`award(3, 0)`,output:`3`,fn:`award`,args:[3,0],expected:3},{input:`award(20, 5)`,output:`25`,fn:`award`,args:[20,5],expected:25}]},{title:`Повтор фразы`,ask:`Напиши функцию repeat(text, times=2). Повтори текст указанное число раз без разделителей. Число повторов неотрицательно. Верни результат через return, без input и print.`,answer:`def repeat(text, times=2):
    return text*times`,start:``,hint:`Пустая строка — допустимый ответ.`,tip:`Умножение строки даёт её повторение.`,kind:`Напиши код`,options:[],tests:[{input:`repeat("да")`,output:`"дада"`,fn:`repeat`,args:[`да`],expected:`дада`},{input:`repeat("а", 3)`,output:`"ааа"`,fn:`repeat`,args:[`а`,3],expected:`ааа`},{input:`repeat("x", 0)`,output:`""`,fn:`repeat`,args:[`x`,0],expected:``}]},{title:`Инициалы с точками`,ask:`Напиши функцию initials(first, last). Верни заглавные инициалы двух непустых имён с точками, например А.С. Верни результат через return, без input и print.`,answer:`def initials(first, last):
    return first[0].upper()+"."+last[0].upper()+"."`,start:``,hint:`Используй только первые символы.`,tip:`Добавь точку и после второго инициала.`,kind:`Напиши код`,options:[],tests:[{input:`initials("иван", "сидоров")`,output:`"И.С."`,fn:`initials`,args:[`иван`,`сидоров`],expected:`И.С.`},{input:`initials("П", "К")`,output:`"П.К."`,fn:`initials`,args:[`П`,`К`],expected:`П.К.`},{input:`initials("ann", "Li")`,output:`"A.L."`,fn:`initials`,args:[`ann`,`Li`],expected:`A.L.`}]},{title:`Нормализация`,ask:`Напиши функцию clean(text). Убери лишние пробелы, оставив один между словами. Приведи текст к нижнему регистру. Верни результат через return, без input и print.`,answer:`def clean(text):
    return " ".join(text.lower().split())`,start:``,hint:`У split без аргументов особое поведение с пробелами.`,tip:`Собери слова с одним пробелом.`,kind:`Напиши код`,options:[],tests:[{input:`clean("  А   Б ")`,output:`"а б"`,fn:`clean`,args:[`  А   Б `],expected:`а б`},{input:`clean("     ")`,output:`""`,fn:`clean`,args:[`     `],expected:``},{input:`clean("КоД")`,output:`"код"`,fn:`clean`,args:[`КоД`],expected:`код`}]},{title:`Цена со скидкой`,ask:`Напиши функцию discount(price, percent). Верни целую цену после скидки. Округляй итог вниз. Процент от 0 до 100. Верни результат через return, без input и print.`,answer:`def discount(price, percent):
    return price*(100-percent)//100`,start:``,hint:`Вычисли долю цены, которую надо заплатить.`,tip:`Выполни деление после умножения.`,kind:`Напиши код`,options:[],tests:[{input:`discount(99, 10)`,output:`89`,fn:`discount`,args:[99,10],expected:89},{input:`discount(200, 100)`,output:`0`,fn:`discount`,args:[200,100],expected:0},{input:`discount(23, 0)`,output:`23`,fn:`discount`,args:[23,0],expected:23}]},{title:`Метка времени`,ask:`Напиши функцию minutes(hours, mins=0). Переведи часы и минуты в общее количество минут. Верни результат через return, без input и print.`,answer:`def minutes(hours, mins=0):
    return hours*60+mins`,start:``,hint:`Переведи оба слагаемых в одни единицы.`,tip:`Значение второго параметра может отсутствовать.`,kind:`Напиши код`,options:[],tests:[{input:`minutes(2)`,output:`120`,fn:`minutes`,args:[2],expected:120},{input:`minutes(1, 5)`,output:`65`,fn:`minutes`,args:[1,5],expected:65},{input:`minutes(0, 42)`,output:`42`,fn:`minutes`,args:[0,42],expected:42}]},{title:`Знак числа`,ask:`Напиши функцию sign(n). Верни -1 для отрицательного, 0 для нуля и 1 для положительного числа. Верни результат через return, без input и print.`,answer:`def sign(n):
    if n<0:
        return -1
    if n>0:
        return 1
    return 0`,start:``,hint:`Выбери одно из трёх значений.`,tip:`Обработай крайние случаи раньше нуля.`,kind:`Напиши код`,options:[],tests:[{input:`sign(-3)`,output:`-1`,fn:`sign`,args:[-3],expected:-1},{input:`sign(0)`,output:`0`,fn:`sign`,args:[0],expected:0},{input:`sign(88)`,output:`1`,fn:`sign`,args:[88],expected:1}]},{title:`Защита от пустоты`,ask:`Напиши функцию first(items, fallback). Верни первый элемент списка. Если список пуст, верни fallback. Верни результат через return, без input и print.`,answer:`def first(items, fallback):
    if len(items)==0:
        return fallback
    return items[0]`,start:``,hint:`Нулевой первый элемент не означает пустоту.`,tip:`Проверь длину до чтения индекса.`,kind:`Напиши код`,options:[],tests:[{input:`first([], 7)`,output:`7`,fn:`first`,args:[[],7],expected:7},{input:`first([0,4], 9)`,output:`0`,fn:`first`,args:[[0,4],9],expected:0},{input:`first(["да"], "нет")`,output:`"да"`,fn:`first`,args:[[`да`],`нет`],expected:`да`}]},{title:`Сумма положительных`,ask:`Напиши функцию positive_sum(nums). Сложи только положительные числа списка. Пустая сумма равна нулю. Верни результат через return, без input и print.`,answer:`def positive_sum(nums):
    total=0
    for n in nums:
        if n>0:
            total=total+n
    return total`,start:``,hint:`Заведи локальный накопитель.`,tip:`Поставь return после цикла.`,kind:`Напиши код`,options:[],tests:[{input:`positive_sum([-1,2,4])`,output:`6`,fn:`positive_sum`,args:[[-1,2,4]],expected:6},{input:`positive_sum([])`,output:`0`,fn:`positive_sum`,args:[[]],expected:0},{input:`positive_sum([-9])`,output:`0`,fn:`positive_sum`,args:[[-9]],expected:0}]},{title:`Отбор слов`,ask:`Напиши функцию long_words(words, size). Верни новый список слов длиной не меньше size в исходном порядке. Верни результат через return, без input и print.`,answer:`def long_words(words, size):
    out=[]
    for w in words:
        if len(w)>=size:
            out.append(w)
    return out`,start:``,hint:`Верни список, не строку.`,tip:`Добавляй в результат только подходящие слова.`,kind:`Напиши код`,options:[],tests:[{input:`long_words(["кот","я","дом"], 3)`,output:`["кот","дом"]`,fn:`long_words`,args:[[`кот`,`я`,`дом`],3],expected:[`кот`,`дом`]},{input:`long_words([], 0)`,output:`[]`,fn:`long_words`,args:[[],0],expected:[]},{input:`long_words(["да"], 4)`,output:`[]`,fn:`long_words`,args:[[`да`],4],expected:[]}]},{title:`Чистый список`,ask:`Напиши функцию without_zero(nums). Верни новый список без нулей. Не изменяй исходный список. Верни результат через return, без input и print.`,answer:`def without_zero(nums):
    out=[]
    for n in nums:
        if n!=0:
            out.append(n)
    return out`,start:``,hint:`Удаление во время обхода сбивает индексы.`,tip:`Начни с отдельного пустого списка.`,kind:`Напиши код`,options:[],tests:[{input:`without_zero([0,1,-1,0])`,output:`[1,-1]`,fn:`without_zero`,args:[[0,1,-1,0]],expected:[1,-1],copy:!0},{input:`without_zero([0])`,output:`[]`,fn:`without_zero`,args:[[0]],expected:[],copy:!0},{input:`without_zero([1,2])`,output:`[1,2]`,fn:`without_zero`,args:[[1,2]],expected:[1,2],copy:!0}]},{title:`Частота символов`,ask:`Напиши функцию freq(text). Верни словарь количества символов, включая пробелы. Регистр важен. Верни результат через return, без input и print.`,answer:`def freq(text):
    d={}
    for x in text:
        d[x]=d.get(x,0)+1
    return d`,start:``,hint:`Ключом будет один символ.`,tip:`Значение нового ключа начинай с нуля.`,kind:`Напиши код`,options:[],tests:[{input:`freq("тут")`,output:`{"т":2,"у":1}`,fn:`freq`,args:[`тут`],expected:{т:2,у:1}},{input:`freq("")`,output:`{}`,fn:`freq`,args:[``],expected:{}},{input:`freq("А а")`,output:`{"А":1," ":1,"а":1}`,fn:`freq`,args:[`А а`],expected:{А:1," ":1,а:1}}]},{title:`Ценник`,ask:`Напиши функцию lookup(prices, item, default=0). Верни цену товара из словаря или default, если товара нет. Верни результат через return, без input и print.`,answer:`def lookup(prices, item, default=0):
    return prices.get(item,default)`,start:``,hint:`Нулевая цена допустима.`,tip:`Используй второй аргумент метода get.`,kind:`Напиши код`,options:[],tests:[{input:`lookup({"чай":30}, "чай")`,output:`30`,fn:`lookup`,args:[{чай:30},`чай`],expected:30},{input:`lookup({}, "x")`,output:`0`,fn:`lookup`,args:[{},`x`],expected:0},{input:`lookup({"x":0}, "x", 2)`,output:`0`,fn:`lookup`,args:[{x:0},`x`,2],expected:0},{input:`lookup({}, "y", 9)`,output:`9`,fn:`lookup`,args:[{},`y`,9],expected:9}]},{title:`Счёт в корзине`,ask:`Напиши функцию cart(prices, names). Сложи цены названий из списка names по словарю prices. Неизвестные товары пропусти, повторы учитывай. Верни результат через return, без input и print.`,answer:`def cart(prices, names):
    total=0
    for x in names:
        total=total+prices.get(x,0)
    return total`,start:``,hint:`Важен порядок обхода списка покупок, а не ключей.`,tip:`Неизвестный товар добавляет ноль.`,kind:`Напиши код`,options:[],tests:[{input:`cart({"a":2,"b":5}, ["a","b","a"])`,output:`9`,fn:`cart`,args:[{a:2,b:5},[`a`,`b`,`a`]],expected:9},{input:`cart({}, ["x"])`,output:`0`,fn:`cart`,args:[{},[`x`]],expected:0},{input:`cart({"k":8}, ["q","k"])`,output:`8`,fn:`cart`,args:[{k:8},[`q`,`k`]],expected:8}]},{title:`Обмен соседей`,ask:`Напиши функцию swap_ends(items). Верни копию списка, в которой первый и последний элементы поменялись местами. Пустой и одноэлементный списки скопируй как есть. Верни результат через return, без input и print.`,answer:`def swap_ends(items):
    out=items.copy()
    if len(out)>1:
        temp=out[0]
        out[0]=out[-1]
        out[-1]=temp
    return out`,start:``,hint:`Нужно не потерять старое первое значение.`,tip:`Сохрани его во временной переменной.`,kind:`Напиши код`,options:[],tests:[{input:`swap_ends([1,2,3,4])`,output:`[4,2,3,1]`,fn:`swap_ends`,args:[[1,2,3,4]],expected:[4,2,3,1],copy:!0},{input:`swap_ends([])`,output:`[]`,fn:`swap_ends`,args:[[]],expected:[],copy:!0},{input:`swap_ends(["x"])`,output:`["x"]`,fn:`swap_ends`,args:[[`x`]],expected:[`x`],copy:!0}]},{title:`Количество делителей`,ask:`Напиши функцию divisors(n). Для положительного целого n верни число положительных делителей, включая n. Верни результат через return, без input и print.`,answer:`def divisors(n):
    count=0
    for i in range(1,n+1):
        if n%i==0:
            count=count+1
    return count`,start:``,hint:`Делитель даёт нулевой остаток.`,tip:`Проверь все варианты от единицы до n.`,kind:`Напиши код`,options:[],tests:[{input:`divisors(1)`,output:`1`,fn:`divisors`,args:[1],expected:1},{input:`divisors(7)`,output:`2`,fn:`divisors`,args:[7],expected:2},{input:`divisors(12)`,output:`6`,fn:`divisors`,args:[12],expected:6}]},{title:`Общий делитель`,ask:`Напиши функцию gcd(a, b). Для положительных целых найди наибольшее число, на которое оба делятся без остатка. Верни результат через return, без input и print.`,answer:`def gcd(a, b):
    for i in range(min(a,b),0,-1):
        if a%i==0 and b%i==0:
            return i`,start:``,hint:`Ответ не превышает меньшее число.`,tip:`Иди вниз и верни первое совпадение.`,kind:`Напиши код`,options:[],tests:[{input:`gcd(18, 12)`,output:`6`,fn:`gcd`,args:[18,12],expected:6},{input:`gcd(5, 7)`,output:`1`,fn:`gcd`,args:[5,7],expected:1},{input:`gcd(8, 8)`,output:`8`,fn:`gcd`,args:[8,8],expected:8}]},{title:`Две функции`,ask:`Напиши функцию square_sum(a, b). Также определи отдельную функцию square(x), возвращающую квадрат. Используй её для суммы квадратов a и b. Верни результат через return, без input и print.`,answer:`def square_sum(a, b):
    return square(a)+square(b)

def square(x):
    return x*x`,start:``,hint:`Обе функции объяви на одном уровне.`,tip:`Имя помощника вызывай отдельно для каждого аргумента.`,kind:`Напиши код`,options:[],tests:[{input:`square_sum(2, 3)`,output:`13`,fn:`square_sum`,args:[2,3],expected:13,helper:`square`},{input:`square_sum(0, 5)`,output:`25`,fn:`square_sum`,args:[0,5],expected:25,helper:`square`},{input:`square_sum(-4, 1)`,output:`17`,fn:`square_sum`,args:[-4,1],expected:17,helper:`square`}]},{title:`Сравнение фраз`,ask:`Напиши функцию same(a, b). Напиши также функцию normalize(text), которая убирает пробелы и переводит текст в нижний регистр. Сравни результаты двух её вызовов и верни bool. Верни результат через return, без input и print.`,answer:`def same(a, b):
    return normalize(a)==normalize(b)

def normalize(text):
    return text.lower().replace(" ","")`,start:``,hint:`Вынеси одинаковую обработку в отдельную функцию.`,tip:`Сравни две строки после очистки.`,kind:`Напиши код`,options:[],tests:[{input:`same("А Б", "аб")`,output:`True`,fn:`same`,args:[`А Б`,`аб`],expected:!0,helper:`normalize`},{input:`same("дом", "том")`,output:`False`,fn:`same`,args:[`дом`,`том`],expected:!1,helper:`normalize`},{input:`same("", " ")`,output:`True`,fn:`same`,args:[``,` `],expected:!0,helper:`normalize`}]},{title:`Баланс скобок`,ask:`Напиши функцию balanced(text). Строка состоит из круглых скобок. Верни True, если каждая открывающая скобка закрыта в правильном порядке. Пустая строка допустима. Верни результат через return, без input и print.`,answer:`def balanced(text):
    depth=0
    for x in text:
        if x=="(":
            depth=depth+1
        else:
            depth=depth-1
        if depth<0:
            return False
    return depth==0`,start:``,hint:`Закрывающих не должно становиться больше, чем открывающих.`,tip:`Счётчик не должен быть отрицательным и должен закончить на нуле.`,kind:`Напиши код`,options:[],tests:[{input:`balanced("(())()")`,output:`True`,fn:`balanced`,args:[`(())()`],expected:!0},{input:`balanced(")(")`,output:`False`,fn:`balanced`,args:[`)(`],expected:!1},{input:`balanced("(()")`,output:`False`,fn:`balanced`,args:[`(()`],expected:!1},{input:`balanced("")`,output:`True`,fn:`balanced`,args:[``],expected:!0}]},{title:`Общие интересы`,ask:`Напиши функцию common(a, b). Верни список общих слов без повторов в порядке появления в первом списке. Верни результат через return, без input и print.`,answer:`def common(a, b):
    out=[]
    for x in a:
        if x in b and x not in out:
            out.append(x)
    return out`,start:``,hint:`Порядок определяет первый список.`,tip:`Проверяй и второй список, и уже собранный ответ.`,kind:`Напиши код`,options:[],tests:[{input:`common(["б","а","б"], ["а","б"])`,output:`["б","а"]`,fn:`common`,args:[[`б`,`а`,`б`],[`а`,`б`]],expected:[`б`,`а`]},{input:`common([], ["я"])`,output:`[]`,fn:`common`,args:[[],[`я`]],expected:[]},{input:`common(["x"], ["y"])`,output:`[]`,fn:`common`,args:[[`x`],[`y`]],expected:[]}]},{title:`Карта позиций`,ask:`Напиши функцию positions(text). Верни словарь. Для каждого символа укажи список всех его индексов с нуля. Верни результат через return, без input и print.`,answer:`def positions(text):
    d={}
    for i in range(len(text)):
        x=text[i]
        if x not in d:
            d[x]=[]
        d[x].append(i)
    return d`,start:``,hint:`В значении должен быть список, даже если индекс один.`,tip:`Перебирай номера, а символ бери по индексу.`,kind:`Напиши код`,options:[],tests:[{input:`positions("аба")`,output:`{"а":[0,2],"б":[1]}`,fn:`positions`,args:[`аба`],expected:{а:[0,2],б:[1]}},{input:`positions("")`,output:`{}`,fn:`positions`,args:[``],expected:{}},{input:`positions("xx")`,output:`{"x":[0,1]}`,fn:`positions`,args:[`xx`],expected:{x:[0,1]}}]},{title:`Пары с суммой`,ask:`Напиши функцию pairs(nums, target). Посчитай пары разных позиций i < j, сумма значений на которых равна target. Верни результат через return, без input и print.`,answer:`def pairs(nums, target):
    k=0
    for i in range(len(nums)):
        for j in range(i+1,len(nums)):
            if nums[i]+nums[j]==target:
                k=k+1
    return k`,start:``,hint:`Элементы могут повторяться.`,tip:`Внутренний цикл начинай справа от текущей позиции.`,kind:`Напиши код`,options:[],tests:[{input:`pairs([1,2,3,4], 5)`,output:`2`,fn:`pairs`,args:[[1,2,3,4],5],expected:2},{input:`pairs([2,2,2], 4)`,output:`3`,fn:`pairs`,args:[[2,2,2],4],expected:3},{input:`pairs([], 0)`,output:`0`,fn:`pairs`,args:[[],0],expected:0}]},{title:`Окно наблюдения`,ask:`Напиши функцию window(nums, k). Найди наибольшую сумму k соседних чисел. Гарантировано 1 ≤ k ≤ длина списка. Верни результат через return, без input и print.`,answer:`def window(nums, k):
    best=sum(nums[:k])
    for i in range(1,len(nums)-k+1):
        best=max(best,sum(nums[i:i+k]))
    return best`,start:``,hint:`Суммы могут быть отрицательными.`,tip:`Начни с первого среза длины k.`,kind:`Напиши код`,options:[],tests:[{input:`window([2,1,8,2], 2)`,output:`10`,fn:`window`,args:[[2,1,8,2],2],expected:10},{input:`window([-4,-2,-3], 2)`,output:`-5`,fn:`window`,args:[[-4,-2,-3],2],expected:-5},{input:`window([3], 1)`,output:`3`,fn:`window`,args:[[3],1],expected:3}]},{title:`Сжатие серий`,ask:`Напиши функцию compress(text). Замени каждую группу одинаковых соседних букв буквой и числом повторов. Например, аааб превратится в а3б1. Верни результат через return, без input и print.`,answer:`def compress(text):
    out=""
    i=0
    while i<len(text):
        j=i+1
        while j<len(text) and text[j]==text[i]:
            j=j+1
        out=out+text[i]+str(j-i)
        i=j
    return out`,start:``,hint:`Нужны соседние группы, а не общая частота.`,tip:`Найди конец группы и вычти её начало.`,kind:`Напиши код`,options:[],tests:[{input:`compress("aaabbc")`,output:`"a3b2c1"`,fn:`compress`,args:[`aaabbc`],expected:`a3b2c1`},{input:`compress("аба")`,output:`"а1б1а1"`,fn:`compress`,args:[`аба`],expected:`а1б1а1`},{input:`compress("")`,output:`""`,fn:`compress`,args:[``],expected:``}]},{title:`Сводка оценок`,ask:`Напиши функцию report(scores). Для списка оценок верни словарь с ключами count, total и passed. Укажи количество оценок, сумму и количество оценок от 3 включительно. Верни результат через return, без input и print.`,answer:`def report(scores):
    passed=0
    for x in scores:
        if x>=3:
            passed=passed+1
    return {"count":len(scores),"total":sum(scores),"passed":passed}`,start:``,hint:`Подготовь три отдельные величины.`,tip:`Собери их в один словарь после цикла.`,kind:`Напиши код`,options:[],tests:[{input:`report([2,3,5])`,output:`{"count":3,"total":10,"passed":2}`,fn:`report`,args:[[2,3,5]],expected:{count:3,total:10,passed:2}},{input:`report([])`,output:`{"count":0,"total":0,"passed":0}`,fn:`report`,args:[[]],expected:{count:0,total:0,passed:0}},{input:`report([4,4])`,output:`{"count":2,"total":8,"passed":2}`,fn:`report`,args:[[4,4]],expected:{count:2,total:8,passed:2}}]},{title:`Первая попытка`,ask:`Исправь тип исключения. Для целого числа выведи его удвоенное значение, для другого ввода — Ошибка.`,answer:`try:
    x=int(input())
    print(x*2)
except ValueError:
    print("Ошибка")`,start:`try:
    x=int(input())
    print(x*2)
except KeyError:
    print("Ошибка")`,hint:`Ошибка возникает при преобразовании строки.`,tip:`Проверь, какое исключение вызывает int. `,kind:`Исправь ошибку`,options:[],tests:[{input:`5`,output:`10`},{input:`кот`,output:`Ошибка`},{input:`-3`,output:`-6`}]},{title:`Деление с защитой`,ask:`Даны два целых на отдельных строках. Верни на экран частное или Ноль при нулевом делителе.`,answer:`try:
    a=int(input())
    b=int(input())
    print(a/b)
except ZeroDivisionError:
    print("Ноль")`,start:``,hint:`Защити деление, а не печать сообщения.`,tip:`Перехвати ZeroDivisionError.`,kind:`Напиши код`,options:[],tests:[{input:`8
2`,output:`4.0`},{input:`1
0`,output:`Ноль`},{input:`3
2`,output:`1.5`}]},{title:`Нет позиции`,ask:`Первая строка — слова, вторая — целый индекс, включая отрицательный. Выведи слово или Нет при выходе за границы.`,answer:`a=input().split()
try:
    print(a[int(input())])
except IndexError:
    print("Нет")`,start:``,hint:`Отрицательные индексы допустимы до определённой границы.`,tip:`Перехвати IndexError при чтении элемента.`,kind:`Напиши код`,options:[],tests:[{input:`а б
1`,output:`б`},{input:`а
2`,output:`Нет`},{input:`м н
-1`,output:`н`},{input:`
0`,output:`Нет`}]},{title:`Переводчик`,ask:`Для ключа ru выведи Привет, для en — Hello, для остальных — Нет языка. Используй словарь.`,answer:`d={"ru":"Привет","en":"Hello"}
try:
    print(d[input()])
except KeyError:
    print("Нет языка")`,start:``,hint:`Ошибка обращения по ключу отличается от ошибки индекса.`,tip:`При неизвестном ключе возникает KeyError.`,kind:`Напиши код`,options:[],tests:[{input:`ru`,output:`Привет`},{input:`en`,output:`Hello`},{input:`es`,output:`Нет языка`}]},{title:`Два исхода ошибки`,ask:`Две строки должны содержать целые числа. Выведи частное, Формат при неверных данных или Ноль при делении на ноль.`,answer:`try:
    a=int(input())
    b=int(input())
    print(a/b)
except ValueError:
    print("Формат")
except ZeroDivisionError:
    print("Ноль")`,start:``,hint:`Не смешивай ошибку числа с ошибкой деления.`,tip:`После одного try поставь два разных except.`,kind:`Напиши код`,options:[],tests:[{input:`6
3`,output:`2.0`},{input:`x
0`,output:`Формат`},{input:`1
0`,output:`Ноль`},{input:`1
x`,output:`Формат`}]},{title:`Квадрат при успехе`,ask:`Если ввод целый, выведи квадрат, иначе выведи Не число. Применяй else после except.`,answer:`try:
    x=int(input())
except ValueError:
    print("Не число")
else:
    print(x**2)`,start:``,hint:`В try достаточно разобрать ввод.`,tip:`Ветка else выполнится после успешного преобразования.`,kind:`Напиши код`,options:[],tests:[{input:`-6`,output:`36`},{input:`1.4`,output:`Не число`},{input:`0`,output:`0`}]},{title:`Конец сеанса`,ask:`Выведи целое из строки или Ошибка. Независимо от исхода напечатай Конец на новой строке.`,answer:`try:
    x=int(input())
    print(x)
except ValueError:
    print("Ошибка")
finally:
    print("Конец")`,start:``,hint:`Заключительное действие общее для обеих веток.`,tip:`Блок finally сработает даже после исключения.`,kind:`Напиши код`,options:[],tests:[{input:`7`,output:`7
Конец`},{input:`я`,output:`Ошибка
Конец`},{input:`007`,output:`7
Конец`}]},{title:`Пустой поток`,ask:`Читай целые числа по одному на строке до конца ввода. Гарантировано хотя бы одно число. Выведи их сумму.`,answer:`total=0
while True:
    try:
        total=total+int(input())
    except EOFError:
        break
print(total)`,start:``,hint:`Конец ввода отличается от нуля.`,tip:`Перехвати EOFError и выйди из цикла.`,kind:`Напиши код`,options:[],tests:[{input:`1
2
-3`,output:`0`},{input:`9`,output:`9`},{input:`7
4`,output:`11`}]},{title:`Отсев мусора`,ask:`В строке вперемешку слова и целые. Сложи только целые, неверные части пропускай.`,answer:`total=0
for x in input().split():
    try:
        total=total+int(x)
    except ValueError:
        continue
print(total)`,start:``,hint:`Ошибка одного слова не должна останавливать весь цикл.`,tip:`Помести try внутрь for.`,kind:`Напиши код`,options:[],tests:[{input:`3 кот -1`,output:`2`},{input:`нет`,output:`0`},{input:`2.5 4`,output:`4`}]},{title:`Проверка возраста`,ask:`Выведи введённый возраст как целое от 0 до 120 включительно или Ошибка для любого другого ввода. Для выхода за границы вызови ValueError.`,answer:`try:
    x=int(input())
    if x<0 or x>120:
        raise ValueError("Возраст")
    print(x)
except ValueError:
    print("Ошибка")`,start:``,hint:`У корректного числа может быть недопустимое значение.`,tip:`Проверь границы до печати и вызови raise.`,kind:`Напиши код`,options:[],tests:[{input:`0`,output:`0`},{input:`120`,output:`120`},{input:`-1`,output:`Ошибка`},{input:`121`,output:`Ошибка`},{input:`нет`,output:`Ошибка`}]},{title:`Повторный ввод`,ask:`Дано до трёх строк. Напечатай первое корректное целое и остановись. Если все три строки неверны, выведи Нет. Ввод заканчивается после успеха или третьей ошибки.`,answer:`found=False
for i in range(3):
    try:
        x=int(input())
    except ValueError:
        continue
    print(x)
    found=True
    break
if not found:
    print("Нет")`,start:``,hint:`Нельзя читать данные после успеха.`,tip:`При ошибке переходи к следующей попытке, при успехе выходи.`,kind:`Напиши код`,options:[],tests:[{input:`abc
09`,output:`9`},{input:`1`,output:`1`},{input:`а
б
в`,output:`Нет`},{input:`ф
х
-1`,output:`-1`}]},{title:`Проверка записи`,ask:`В строке ожидается товар и целое количество через пробел. Если полей не два, выведи Поля. Если второе поле не целое, выведи Число. Иначе выведи товар и количество через пробел.`,answer:`p=input().split()
if len(p)!=2:
    print("Поля")
else:
    try:
        print(p[0],int(p[1]))
    except ValueError:
        print("Число")`,start:``,hint:`Сначала проверь структуру строки.`,tip:`Защити int после проверки длины списка.`,kind:`Напиши код`,options:[],tests:[{input:`чай 03`,output:`чай 3`},{input:`сок`,output:`Поля`},{input:`а б в`,output:`Поля`},{input:`соль x`,output:`Число`}]},{title:`Среднее без сбоя`,ask:`В строке слова и целые числа. Вычисли среднее только целых обычным делением. При отсутствии чисел выведи Нет данных.`,answer:`a=[]
for x in input().split():
    try:
        a.append(int(x))
    except ValueError:
        continue
try:
    print(sum(a)/len(a))
except ZeroDivisionError:
    print("Нет данных")`,start:``,hint:`Знаменатель — число успешно прочитанных значений.`,tip:`Обработай пустой результат отдельно.`,kind:`Напиши код`,options:[],tests:[{input:`3 а 4`,output:`3.5`},{input:`нет`,output:`Нет данных`},{input:`-2 2`,output:`0.0`}]},{title:`Безопасная позиция`,ask:`Даны строка слов и строка с индексом. Выведи слово или Неверно для нецелого индекса либо выхода за границу.`,answer:`a=input().split()
try:
    print(a[int(input())])
except (ValueError, IndexError):
    print("Неверно")`,start:``,hint:`Один ответ относится к двум разным исключениям.`,tip:`Перечисли нужные типы в скобках после except.`,kind:`Напиши код`,options:[],tests:[{input:`а б
0`,output:`а`},{input:`а
x`,output:`Неверно`},{input:`а
3`,output:`Неверно`},{input:`да нет
-1`,output:`нет`}]},{title:`Корректные цены`,ask:`Вводятся n и затем n строк. Каждая должна содержать неотрицательную целую цену. Выведи сумму верных цен и количество отклонённых строк через пробел.`,answer:`total=0
bad=0
for i in range(int(input())):
    try:
        x=int(input())
        if x<0:
            raise ValueError()
    except ValueError:
        bad=bad+1
    else:
        total=total+x
print(total,bad)`,start:``,hint:`Две причины отказа имеют одинаковые последствия.`,tip:`Раздели накопление суммы и подсчёт ошибок.`,kind:`Напиши код`,options:[],tests:[{input:`4
7
кот
-1
3`,output:`10 2`},{input:`0`,output:`0 0`},{input:`2
0
4`,output:`4 0`}]},{title:`Устойчивый расчёт`,ask:`После n следуют n строк с двумя целыми числами через пробел. Для каждой выведи целочисленное частное, Ошибка при неверном формате или Ноль при нулевом делителе. В конце выведи число успешных операций.`,answer:`ok=0
for i in range(int(input())):
    p=input().split()
    try:
        if len(p)!=2:
            raise ValueError()
        print(int(p[0])//int(p[1]))
    except ValueError:
        print("Ошибка")
    except ZeroDivisionError:
        print("Ноль")
    else:
        ok=ok+1
print(ok)`,start:``,hint:`Защити обработку каждой строки отдельно.`,tip:`При неверном числе полей вызови исключение, счётчик меняй в else.`,kind:`Напиши код`,options:[],tests:[{input:`3
7 2
4 0
x 1`,output:`3
Ноль
Ошибка
1`},{input:`2
4
-5 2`,output:`Ошибка
-3
1`},{input:`0`,output:`0`},{input:`1
1 2 3`,output:`Ошибка
0`}]},{title:`Список задач`,ask:`Прочитай n, затем n команд. «добавить текст» ставит задачу в конец, «готово номер» удаляет её по текущему номеру с 1, «список» выводит задачи по порядку через запятую с пробелом или Пусто. Неверный номер даёт Нет задачи. Успешные изменения ничего не печатают.`,answer:`todo=[]
for i in range(int(input())):
    p=input().split()
    if p[0]=="добавить":
        todo.append(" ".join(p[1:]))
    elif p[0]=="готово":
        try:
            k=int(p[1])
            if k<1:
                raise IndexError()
            todo.pop(k-1)
        except (ValueError, IndexError):
            print("Нет задачи")
    elif p[0]=="список":
        if len(todo)==0:
            print("Пусто")
        else:
            print(", ".join(todo))`,start:``,hint:`Сохраняй задачи в порядке появления.`,tip:`При удалении вычти единицу из номера. Не принимай ноль.`,kind:`Напиши код`,options:[],tests:[{input:`5
добавить Читать книгу
добавить Бег
список
готово 1
список`,output:`Читать книгу, Бег
Бег`},{input:`2
готово 0
список`,output:`Нет задачи
Пусто`},{input:`3
добавить А
готово x
список`,output:`Нет задачи
А`},{input:`3
добавить код
готово 1
список`,output:`Пусто`}]},{title:`Телефонная книга`,ask:`Сначала n, затем n команд. «запись имя номер» создаёт или обновляет запись. «найти имя» печатает номер или Нет. «удалить имя» удаляет запись, если она есть. «все» выводит имена по алфавиту через пробел или Пусто. Имена без пробелов. Номера храни как текст.`,answer:`book={}
for i in range(int(input())):
    p=input().split()
    if p[0]=="запись":
        book[p[1]]=p[2]
    elif p[0]=="найти":
        print(book.get(p[1],"Нет"))
    elif p[0]=="удалить":
        book.pop(p[1],None)
    elif p[0]=="все":
        if len(book)==0:
            print("Пусто")
        else:
            print(*sorted(book))`,start:``,hint:`Отдели изменение данных от команд вывода.`,tip:`Методы get и pop принимают запасное значение.`,kind:`Напиши код`,options:[],tests:[{input:`4
запись Ян 001
запись Аня 42
все
найти Ян`,output:`Аня Ян
001`},{input:`4
запись Лев 2
удалить Лев
найти Лев
все`,output:`Нет
Пусто`},{input:`3
запись А 1
запись А 002
найти А`,output:`002`}]},{title:`Учёт личных расходов`,ask:`Сначала целый бюджет, затем число записей n и n строк вида категория сумма. Учитывай только строки из двух полей с целой неотрицательной суммой. Выведи категории и суммы по алфавиту по одной на строку через пробел. Потом строки «Остаток число» и «Ошибок число».`,answer:`budget=int(input())
d={}
bad=0
for i in range(int(input())):
    p=input().split()
    try:
        if len(p)!=2:
            raise ValueError()
        x=int(p[1])
        if x<0:
            raise ValueError()
        d[p[0]]=d.get(p[0],0)+x
    except ValueError:
        bad=bad+1
for k in sorted(d):
    print(k,d[k])
print("Остаток",budget-sum(d.values()))
print("Ошибок",bad)`,start:``,hint:`Создай словарь итогов и счётчик пропусков.`,tip:`Из бюджета вычти сумму всех значений словаря.`,kind:`Напиши код`,options:[],tests:[{input:`100
4
еда 25
дом 20
еда 5
брак x`,output:`дом 20
еда 30
Остаток 50
Ошибок 1`},{input:`5
2
еда 7
дом -1`,output:`еда 7
Остаток -2
Ошибок 1`},{input:`10
1
ошибка`,output:`Остаток 10
Ошибок 1`}]},{title:`Генератор паролей`,ask:`Прочитай строку. Для целой длины от 12 до 64 включительно каждый раз создавай новый случайный пароль из латинских букв и цифр. Используй secrets.choice. Обязательны хотя бы одна строчная буква, заглавная и цифра. Для неверного ввода выведи Ошибка.`,answer:`import secrets
import string
try:
    n=int(input())
    if n<12 or n>64:
        raise ValueError()
    while True:
        password=""
        small=False
        big=False
        digit=False
        for i in range(n):
            ch=secrets.choice(string.ascii_letters+string.digits)
            password=password+ch
            if ch in string.ascii_lowercase:
                small=True
            elif ch in string.ascii_uppercase:
                big=True
            else:
                digit=True
        if small and big and digit:
            break
    print(password)
except ValueError:
    print("Ошибка")`,start:``,hint:`Отдельно проверь длину и формат ввода.`,tip:`Повторяй выбор символов, пока в результате не окажутся все три группы.`,kind:`Напиши код`,options:[],tests:[{input:`12`,output:`12 случайных символов`,password:12},{input:`16`,output:`16 случайных символов`,password:16},{input:`64`,output:`64 случайных символа`,password:64},{input:`11`,output:`Ошибка`},{input:`65`,output:`Ошибка`},{input:`x`,output:`Ошибка`}]},{title:`Анализатор текста`,ask:`Прочитай строку. Слово — часть между пробелами. Убери с краёв каждого слова символы .,!?:; и приведи к нижнему регистру. Пропусти пустые фрагменты. Выведи число слов и число разных слов через пробел. На следующей строке выведи самое частое слово и частоту. При равенстве выбери первое по алфавиту. Если слов нет, вторая строка — Пусто.`,answer:`freq={}
for word in input().lower().split():
    word=word.strip(".,!?:;")
    if word!="":
        freq[word]=freq.get(word,0)+1
print(sum(freq.values()),len(freq))
if len(freq)==0:
    print("Пусто")
else:
    best=""
    count=0
    for word in sorted(freq):
        if freq[word]>count:
            best=word
            count=freq[word]
    print(best,count)`,start:``,hint:`После очистки некоторые слова исчезнут.`,tip:`При переборе по алфавиту меняй лидера только на строго более частое слово.`,kind:`Напиши код`,options:[],tests:[{input:`Код, код! Мир.`,output:`3 2
код 2`},{input:`б а; ...`,output:`2 2
а 1`},{input:`?! ...`,output:`0 0
Пусто`}]},{title:`Игра с инвентарём`,ask:`После n поступят n команд. «взять предмет» добавляет одну штуку. «использовать предмет» расходует одну, при отсутствии выведи Нет. «рюкзак» выводит все предметы с повторами по алфавиту через пробел или Пусто. Команда «дверь» с ключом и факелом даёт Победа и сразу завершает игру. Иначе выведи Закрыто. Если команды закончились без победы, выведи Конец. Предметы называются одним словом.`,answer:`bag=[]
won=False
for i in range(int(input())):
    p=input().split()
    if p[0]=="взять":
        bag.append(p[1])
    elif p[0]=="использовать":
        if p[1] in bag:
            bag.remove(p[1])
        else:
            print("Нет")
    elif p[0]=="рюкзак":
        if len(bag)==0:
            print("Пусто")
        else:
            print(*sorted(bag))
    elif p[0]=="дверь":
        if "ключ" in bag and "факел" in bag:
            print("Победа")
            won=True
            break
        print("Закрыто")
if not won:
    print("Конец")`,start:``,hint:`Храни инвентарь между командами.`,tip:`При победе установи флаг и прерви цикл. Проверяй флаг прежде чем печатать Конец.`,kind:`Напиши код`,options:[],tests:[{input:`4
взять ключ
взять факел
дверь
рюкзак`,output:`Победа`},{input:`3
рюкзак
использовать ключ
дверь`,output:`Пусто
Нет
Закрыто
Конец`},{input:`5
взять факел
взять ключ
взять ключ
использовать ключ
рюкзак`,output:`ключ факел
Конец`}]},{title:`Практика срезов`,ask:`Введены слова через пробел. Выведи последние два слова в исходном порядке или все, если их меньше двух.`,answer:`a=input().split()
print(*a[-2:])`,start:``,hint:`Считай границу с конца.`,tip:`Оставь правую границу открытой.`,kind:`Напиши код`,options:[],tests:[{input:`а б в`,output:`б в`},{input:`один`,output:`один`},{input:`1 2`,output:`1 2`}]},{title:`Практика частот`,ask:`Выведи число разных букв в слове без учёта регистра.`,answer:`d={}
for x in input().lower():
    d[x]=1
print(len(d))`,start:``,hint:`Повторное присваивание ключу не создаёт новый ключ.`,tip:`Приведи буквы к одному регистру до обхода.`,kind:`Напиши код`,options:[],tests:[{input:`Аа`,output:`1`},{input:`код`,output:`3`},{input:`топот`,output:`3`}]},{title:`Практика параметров`,ask:`Напиши функцию triple(x). Утрой число. Верни результат через return, без input и print.`,answer:`def triple(x):
    return 3*x`,start:``,hint:`Значение поступит при вызове.`,tip:`Верни произведение числа на три.`,kind:`Напиши код`,options:[],tests:[{input:`triple(2)`,output:`6`,fn:`triple`,args:[2],expected:6},{input:`triple(-1)`,output:`-3`,fn:`triple`,args:[-1],expected:-3},{input:`triple(0)`,output:`0`,fn:`triple`,args:[0],expected:0}]},{title:`Практика исключений`,ask:`Преобразуй строку в целое число и выведи его или 0 при ошибке.`,answer:`try:
    print(int(input()))
except ValueError:
    print(0)`,start:``,hint:`Неверные цифры вызывают исключение.`,tip:`Только преобразование строки нуждается в защите.`,kind:`Напиши код`,options:[],tests:[{input:`x`,output:`0`},{input:`-4`,output:`-4`},{input:`003`,output:`3`}]}],Vt=[`Первая программа`,`Переменные`,`Типы данных`,`Ввод данных`,`Арифметические операции`,`Условия`,`Циклы`,`Строки`,`Списки`,`Словари`,`Функции`,`Обработка ошибок`,`Работа с файлами`,`Основы ООП`,`Алгоритмы`,`Итоговые проекты`];function Ht(e,t,n,r,i,a){return{title:e,ask:t,options:n,answer:n[r],hint:i,tip:a,kind:`Выбор ответа`,start:``,tests:[]}}function L(e,t,n,r,i,a,o=``,s){return{title:e,ask:t,answer:n,hint:i,tip:a,kind:Array.isArray(o)?`Собери программу`:o.includes(`___`)?`Заполни пропуск`:o?`Исправь ошибку`:`Напиши код`,start:typeof o==`string`?o:``,options:Array.isArray(o)?o:[],tests:(typeof r==`string`?[[``,r]]:r).map(([e,t])=>({input:e,output:t,check:s}))}}var Ut=[Ht(`Привет, Python!`,`Что появится на экране?
print("Привет!")`,[`"Привет!"`,`Привет!`,`print`,`Ничего`],1,`Кавычки отмечают границы текста.`,`В вывод попадает только содержимое кавычек.`),L(`Первая команда`,`Вставь имя команды, которая выведет Старт.`,`print`,`Старт`,`Нужна функция вывода.`,`Её имя пишется строчными латинскими буквами.`,`___("Старт")`),L(`Пара кавычек`,`Исправь вывод слова Луна.`,`print("Луна")`,`Луна`,`Сравни начало и конец строки.`,`Используй две одинаковые кавычки.`,`print("Луна')`),L(`Обратный отсчёт`,`Выведи 3, 2 и 1 на отдельных строках в порядке убывания.`,`print(3)
print(2)
print(1)`,`3
2
1`,`Команды выполняются сверху вниз.`,`Начни с наибольшего числа.`,[`print(1)`,`print(3)`,`print(2)`]),Ht(`Между словами`,`Какой результат даст команда?
print("Код", "готов")`,[`Кодготов`,`Код, готов`,`Код готов`],2,`Запятая отделяет аргументы.`,`По умолчанию между ними появляется один пробел.`),L(`Имя и номер`,`Заполни пропуск, чтобы получить Агент 7.`,`7`,`Агент 7`,`Число можно вывести без кавычек.`,`Пробел после слова добавится сам.`,`print("Агент", ___)`),L(`Скобки`,`Исправь программу. Она должна вывести Ура!`,`print("Ура!")`,`Ура!`,`Проверь парные символы.`,`После текста закрой вызов функции.`,`print("Ура!"`),L(`Вывеска`,`Выведи строку Python 3.`,`print("Python 3")`,`Python 3`,`Используй команду вывода.`,`Можно взять всю фразу в кавычки.`),L(`Пустая строка`,`Выведи А и Б на разных строках, оставив между ними пустую строку.`,`print("А")
print()
print("Б")`,`А

Б`,`Вызов без аргументов переводит строку.`,`Поставь пустой вызов между буквами.`,[`print("Б")`,`print("А")`,`print()`]),L(`Билет на Марс`,`Напечатай билет в две строки без лишних пробелов.
Марс
Место 12`,`print("Марс")
print("Место", 12)`,`Марс
Место 12`,`Сколько строк, столько и команд вывода.`,`Число можно отделить запятой от слова.`),Ht(`Знакомство с именами`,`Что выведет программа?
city = "Анапа"
print(city)`,[`city`,`Анапа`,`Ошибка`],1,`Имя без кавычек указывает на значение.`,`Посмотри, что стоит справа от =.`),L(`Счёт`,`Присвой переменной score целое число 15.`,`15`,`15`,`Значение пишут справа.`,`Число запиши без кавычек.`,`score = ___
print(score)`,`type(score) is int and score == 15`),L(`Регистр`,`Исправь имя в print, сохрани переменную hero.`,`hero = "Лис"
print(hero)`,`Лис`,`Python различает большие и маленькие буквы.`,`Сверь первую букву имени.`,`hero = "Лис"
print(Hero)`,`hero == "Лис"`),L(`Новый уровень`,`Создай level со значением 1, увеличь на 1 и выведи результат.`,`level = 1
level = level + 1
print(level)`,`2`,`Сначала нужно начальное значение.`,`Обнови переменную до вывода.`,[`print(level)`,`level = level + 1`,`level = 1`],`level == 2`),Ht(`Перезапись`,`Что будет на экране?
x = 5
x = 9
print(x)`,[`5`,`14`,`9`],2,`Второе присваивание заменяет первое.`,`Здесь нет операции сложения.`),L(`Бонус`,`Увеличь coins на 5, используя текущее значение.`,`coins + 5`,`13`,`В правой части можно читать старое значение.`,`Для сложения используй +.`,`coins = 8
coins = ___
print(coins)`,`coins == 13`),L(`Имя игрока`,`Создай переменную player со строкой Ника и выведи её.`,`player = "Ника"
print(player)`,`Ника`,`Ника — текст.`,`При выводе имя переменной пишется без кавычек.`,``,`player == "Ника"`),L(`Копия`,`Сохрани начальный x в old до изменения и выведи old и x.`,`x = 4
old = x
x = 8
print(old, x)`,`4 8`,`Копируй после первого присваивания.`,`Изменение x не меняет число в old.`,[`old = x`,`print(old, x)`,`x = 8`,`x = 4`],`old == 4 and x == 8`),L(`Цена покупки`,`Исправь вычисление total. Нужно умножить цену на количество и получить 60.`,`price = 20
count = 3
total = price * count
print(total)`,`60`,`Знак + складывает два числа.`,`Знак умножения в Python — звёздочка.`,`price = 20
count = 3
total = price + count
print(total)`,`total == price * count == 60`),L(`Табло`,`Создай team со строкой Сокол и points с целым числом 25. Выведи их через пробел.`,`team = "Сокол"
points = 25
print(team, points)`,`Сокол 25`,`Используй два присваивания.`,`Передай в print два имени через запятую.`,``,`team == "Сокол" and type(points) is int and points == 25`),Ht(`Цифры в кавычках`,`Какой тип у значения "42"?`,[`int`,`str`,`float`,`bool`],1,`Смотри на оформление значения.`,`Кавычки превращают цифры в текст.`),L(`Целое число`,`Преобразуй строку в целое число.`,`int`,`12`,`Нужна функция преобразования.`,`Её имя совпадает с типом целых чисел.`,`n = ___("12")
print(n)`,`type(n) is int and n == 12`),L(`Дробная часть`,`Исправь запись дроби, чтобы получить число 2.5.`,`x = 2.5
print(x)`,`2.5`,`Запятая разделяет значения.`,`Дробную часть в Python отделяет точка.`,`x = 2,5
print(x)`,`type(x) is float and x == 2.5`),Ht(`Склейка`,`Что выведет print("2" + "3")?`,[`5`,`23`,`Ошибка`],1,`Оба значения — строки.`,`Оператор + соединяет строки подряд.`),L(`Логический флаг`,`Запиши в ready логическое значение «истина».`,`True`,`True`,`Есть два логических значения.`,`Английское слово «истина» начинается с заглавной T.`,`ready = ___
print(ready)`,`ready is True`),L(`Из текста в сумму`,`Получишь строку 9. Преврати её в число и прибавь 1.`,`s = "9"
n = int(s)
print(n + 1)`,`10`,`Сначала определи s.`,`Сложение идёт после преобразования.`,[`print(n + 1)`,`n = int(s)`,`s = "9"`]),L(`Номер рейса`,`Исправь сложение типов и выведи Рейс-8, сохранив n числом.`,`n = 8
print("Рейс-" + str(n))`,`Рейс-8`,`К тексту можно присоединить другой текст.`,`Оборачивай n в str() внутри print.`,`n = 8
print("Рейс-" + n)`,`type(n) is int and n == 8`),L(`Измерение`,`Создай mass из текста "3.5" как float и выведи удвоенную массу.`,`mass = float("3.5")
print(mass * 2)`,`7.0`,`Дробное число требует float.`,`Умножь mass на 2 при выводе.`,``,`type(mass) is float and mass == 3.5`),Ht(`Проверка типа`,`Что покажет print(type(False))?`,[`<class 'str'>`,`<class 'int'>`,`<class 'bool'>`],2,`False без кавычек — логическое значение.`,`Тип логических значений называется bool.`),L(`Карточка товара`,`Создай qty как целое 3 и price как дробное 4.5. Выведи их произведение.`,`qty = 3
price = 4.5
print(qty * price)`,`13.5`,`У чисел разные типы.`,`В print используй оператор *.`,``,`type(qty) is int and qty == 3 and type(price) is float and price == 4.5`),Ht(`Что приходит на вход`,`Пользователь ввёл 8. Какой тип у x после x = input()?`,[`float`,`int`,`str`],2,`input читает строку.`,`Даже цифры нужно преобразовать для расчётов.`),L(`Эхо`,`Прочитай и выведи строку без изменений.`,`input`,[[`Привет`,`Привет`],[`007`,`007`],[`два слова`,`два слова`]],`Вспомни функцию чтения.`,`Скобки уже есть.`,`text = ___()
print(text)`),L(`Приветствие`,`Прочитай имя и напечатай Привет, имя. Например, Привет, Лев`,`name = input()
print("Привет,", name)`,[[`Лев`,`Привет, Лев`],[`Мия`,`Привет, Мия`]],`Запятая после приветствия — часть строки.`,`Передай имя вторым аргументом.`),L(`Через год`,`Исправь программу. Выведи возраст через год.`,`age = int(input())
print(age + 1)`,[[`14`,`15`],[`9`,`10`],[`20`,`21`]],`Складывать текст и число нельзя.`,`Преврати результат input() в int.`,`age = input()
print(age + 1)`),L(`Обратный порядок`,`Прочитай две строки и выведи вторую перед первой через пробел.`,`a = input()
b = input()
print(b, a)`,[[`А
Б`,`Б А`],[`42
7`,`7 42`]],`Первый вызов читает верхнюю строку.`,`Порядок вывода уже задан в print.`,[`b = input()`,`print(b, a)`,`a = input()`]),L(`Двойной счёт`,`Прочитай целое число и выведи его удвоенное значение.`,`int(input())`,[[`7`,`14`],[`-3`,`-6`],[`0`,`0`]],`Строка, умноженная на 2, повторяется.`,`Вложи чтение в преобразование к целому.`,`x = ___
print(x * 2)`),L(`Сумма`,`Прочитай два целых числа с разных строк и выведи сумму.`,`a = int(input())
b = int(input())
print(a + b)`,[[`2
8`,`10`],[`-4
3`,`-1`],[`12
0`,`12`]],`Читай два раза.`,`Преобразуй каждую строку в int отдельно.`),L(`Половина пути`,`На входе дробное расстояние. Исправь код и напечатай половину. Оператор / делит числа.`,`d = float(input())
print(d / 2)`,[[`5.5`,`2.75`],[`10`,`5.0`]],`int не читает дробь с точкой.`,`Выбери тип float.`,`d = int(input())
print(d / 2)`),L(`Площадь`,`Введи длину и ширину прямоугольника, обе целые. Выведи площадь.`,`a = int(input())
b = int(input())
print(a*b)`,[[`4
6`,`24`],[`3
9`,`27`],[`10
2`,`20`]],`Площадь равна произведению сторон.`,`Прочитай два числа и используй *.`),L(`Касса`,`Вводятся название товара, целая цена и количество, каждое с новой строки. Выведи название и общую стоимость через пробел.`,`item = input()
p = int(input())
n = int(input())
print(item, p*n)`,[[`Сок
50
2`,`Сок 100`],[`Зелёный чай
75
3`,`Зелёный чай 225`],[`Хлеб
42
1`,`Хлеб 42`]],`Оставь название строкой, два других значения преобразуй.`,`В print передай название и произведение двух чисел.`),...Mt,...Nt,...Pt,...Ft,...It,...Lt,...Bt,...Rt];function Wt(e){return e.kind===`Заполни пропуск`?e.start.replace(`___`,()=>e.answer):e.answer}var Gt={113:[`Список хранит несколько значений в заданном порядке. Запиши элементы через запятую в квадратных скобках. [] — пустой список. Метод split() делит строку по пробелам, пропуская лишние. Элементы остаются строками. len считает элементы. В этом разделе слова или числа одной последовательности вводятся через пробел в одну строку.`,`a = "чай  сок вода".split()
print(a)  # ['чай', 'сок', 'вода']
print(len(a))  # 3`],114:[`Индексы работают как у строк. Первый — 0, последний — -1. К несуществующей ячейке обращаться нельзя. Срез a[1:3] берёт элементы с индексами 1 и 2. Срез может быть пустым.`,`a = ["юг", "запад", "север"]
print(a[0], a[-1])  # юг север
print(a[1:])  # ['запад', 'север']`],116:[`Список можно менять. Присваивание по индексу заменяет элемент. append добавляет элемент в конец. Метод " ".join соединяет строки одним пробелом. В print(*a) звёздочка передаёт элементы как отдельные аргументы. Так можно выводить даже числа.`,`a = ["мир"]
a.append("код")
a[0] = "мой"
print(" ".join(a))  # мой код
print(*a)  # мой код`],119:[`pop(i) возвращает элемент с индексом i и удаляет его, а insert(i, x) вставляет x перед позицией i. remove(x) удаляет первое совпавшее значение. Сначала убедись, что позиция или значение есть в списке. Следующие индексы сдвинутся.`,`a = [3, 5]
a.insert(1, 4)
print(a.pop(0))  # 3
a.remove(5)
print(a)  # [4]`],122:[`count(x) сообщает число совпадений, index(x) — первый индекс. Если элемента нет, index вызовет ошибку. Условия x in a и x not in a означают присутствие и отсутствие.`,`a = [2, 4, 2]
print(a.count(2))  # 2
if 4 in a:
    print(a.index(4))  # 1`],124:[`Чтобы считать числа, пройди по словам и преобразуй каждое через int. sum складывает числа, min и max ищут крайние значения непустой последовательности. max(a, b) выбирает большее из двух чисел.`,`nums = []
for word in "8 2".split():
    nums.append(int(word))
print(sum(nums), min(nums), max(nums))  # 10 2 8`],126:[`sort() упорядочивает исходный список, reverse() разворачивает его. Не присваивай их результат переменной. sorted(a) создаёт новый отсортированный список. Два списка можно соединить через +.`,`a = [4, 1, 3]
a.sort()
print(*a)  # 1 3 4
print(*a[::-1])  # 4 3 1`],130:[`После b = a оба имени указывают на один список. Метод copy() или срез [:] создаёт независимую копию верхнего уровня. Для вложенных списков внутренние объекты остаются общими.`,`a = [7, 9]
b = a.copy()
b[0] = 2
print(a[0], b[0])  # 7 2`],137:[`Внутри списка можно хранить другие списки. Сначала выбери строку по её индексу, потом элемент строки. Вложенный цикл — обычный цикл, который запускается на каждом шаге внешнего.`,`grid = [[1, 2], [3, 4]]
print(grid[1][0])  # 3
for row in grid:
    for x in row:
        print(x)`],139:[`Словарь связывает ключ со значением. Пустой словарь записывают как {}. Ключи уникальны, ими могут быть строки и числа. Между ключом и значением ставят двоеточие. Запись d[key] = value создаёт или обновляет запись. Строковый ключ заключай в кавычки.`,`d = {"город": "Анапа"}
d["год"] = 2027
print(d["город"])  # Анапа`],142:[`Чтение d[k] отсутствующего ключа вызывает ошибку. d.get(k, запасное) безопасно возвращает запасное значение. Без него получишь None — специальное значение «нет результата». k in d проверяет ключи. len(d) считает записи.`,`d = {"сок": 3}
print(d.get("чай", 0))  # 0
print("сок" in d)  # True`],145:[`Для подсчёта храни число встреч в значении ключа. Перебор for key in d идёт по ключам в порядке первого добавления. Значение читается как d[key].`,`counts = {}
for x in "аба":
    counts[x] = counts.get(x, 0) + 1
for key in counts:
    print(key, counts[key])
# а 2, затем б 1`],148:[`values() даёт значения словаря, sorted(d) — отсортированные ключи. pop(k, запасное) удаляет запись и возвращает значение. Если записи нет, вернёт запасное. Словари равны, если совпадают все пары ключей и значений независимо от их порядка.`,`d = {"б": 2, "а": 4}
print(*sorted(d))  # а б
print(sum(d.values()))  # 6
d.pop("в", None)`],158:[`Значением ключа может быть список. Для каждой группы создавай свой пустой список. not меняет логический результат на противоположный. Например, not found означает, что ничего не найдено.`,`groups = {}
for name in ["Лев", "Лена"]:
    key = name[0]
    if key not in groups:
        groups[key] = []
    groups[key].append(name)
print(*groups["Л"])  # Лев Лена`],160:[`Функция — именованная часть программы. После def запиши имя, параметры в скобках и двоеточие. Тело начинается с отступа. При вызове переданные значения (аргументы) попадают в параметры. return завершает вызов и отдаёт результат. print только печатает. Без return получится None. Здесь тренажёр сам вызовет функцию с разными данными. Отправляй только определение функции.`,`def plus_one(number):
    return number + 1

answer = plus_one(4)
print(answer)  # 5`],162:[`Параметры получают аргументы по порядку. Созданные внутри переменные локальны — следующий вызов начинает заново. Можно написать несколько return, но выполнится только первый достигнутый.`,`def larger(a, b):
    if a > b:
        return a
    return b

print(larger(2, 7))  # 7`],166:[`После обязательных параметров можно записать необязательные. В заголовке знак = задаёт значение на случай пропуска аргумента. Переданный ноль не считается пропуском.`,`def cost(price, count=1):
    return price * count

print(cost(8), cost(8, 3))  # 8 24`],173:[`В функцию передают и списки, и словари. Изменение такого параметра может затронуть исходные данные. Если нужна новая коллекция, собери её отдельно. В условиях return можно использовать сравнение — получится True или False.`,`def add_end(items):
    result = items.copy()
    result.append("конец")
    return result

print(add_end(["старт"]))`],183:[`Одна функция может вызывать другую. Обе запиши без отступа перед def. Помощник должен быть определён к моменту вызова. Возвращаемое значение можно сразу использовать в вычислении.`,`def twice(x):
    return x * 2

def next_even(n):
    return twice(n + 1)

print(next_even(3))  # 8`],192:[`Исключение сообщает, что операция не удалась. В try ставят рискованное действие. При ошибке оставшиеся команды try пропускаются. Подходящий except обрабатывает исключение, затем программа продолжается. ValueError возникает, если значение не подходит, ZeroDivisionError — при делении на ноль.`,`try:
    x = int("мяч")
    print(x)
except ValueError:
    print("Нужны цифры")
print("Конец")`],194:[`IndexError означает, что позиция не существует. KeyError означает отсутствие ключа. Для разных реакций можно написать несколько except подряд. Если реакция одинакова, перечисли типы через запятую в скобках.`,`try:
    a = [5]
    print(a[2])
except (IndexError, KeyError):
    print("Нет данных")`],197:[`После except можно поставить else — он работает только при успехе try. Блок finally выполняется и после ошибки, и при успехе.`,`try:
    x = int("12")
except ValueError:
    print("Ошибка")
else:
    print(x + 1)  # 13
finally:
    print("Готово")`],199:[`Когда строки заканчиваются, следующий input() вызывает EOFError. В цикле break завершает весь цикл, а continue пропускает остаток текущего шага. Если ошибка касается только одного элемента, размести try внутри цикла.`,`for s in ["2", "а", "4"]:
    try:
        n = int(s)
    except ValueError:
        continue
    print(n)  # 2 и 4`],201:[`Иногда преобразование удалось, а значение нарушает правило задачи. Команда raise позволяет вызвать исключение самостоятельно. Строка в скобках объясняет причину.`,`try:
    count = -2
    if count < 0:
        raise ValueError("Отрицательное количество")
except ValueError:
    print("Проверь количество")`],208:[`Программа читает команды по одной. split() делит строку на части, первая часть — действие. Список или словарь создавай до цикла. Для пробного запуска введи сразу все команды, каждую с новой строки.`,`items = []
for i in range(2):
    parts = input().split()
    if parts[0] == "плюс":
        items.append(" ".join(parts[1:]))
print(*items)`],211:[`import подключает модуль. В string есть готовые строки ascii_lowercase, ascii_uppercase, ascii_letters и digits. secrets.choice выбирает один случайный символ из непустой строки. Выбирай каждый символ заново и проверь группы. Это учебная задача. Не вводи реальные пароли.`,`import string
import secrets
alphabet = string.ascii_letters + string.digits
symbol = secrets.choice(alphabet)
print(symbol)`],212:[`strip с аргументом удаляет с обоих краёв любые символы, перечисленные в аргументе. Середина остаётся прежней.`,`print("!кот...".strip("!."))  # кот
print("а-б".strip("-"))  # а-б`]},Kt=[...Vt.slice(0,8),`Мини-проекты`,`Дополнительная практика`,...Vt.slice(8,12),`Практические проекты`,...Vt.slice(12)],R=(e,t)=>Array.from({length:t},(t,n)=>e+n),qt=[...Array.from({length:4},(e,t)=>R(t*10,10)),...Array.from({length:4},(e,t)=>R(40+t*15,15)),R(100,5),[...R(105,8),...R(214,4)],R(113,26),R(139,21),R(160,32),R(192,16),R(208,6),R(218,25),R(243,40),R(283,40),R(323,6)],Jt=qt.map(e=>e.length),Yt=[0,1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,9],Xt=Yt.flatMap(e=>qt[e]),Zt=e=>e===8?`После раздела 8`:e===9?`По темам`:e===14?`После раздела 12`:e===18?`После раздела 15`:e>=15?`Раздел `+(e-2):`Раздел `+(e<8?e+1:e-1),Qt=e=>qt.findIndex(t=>t.includes(e)),$t=e=>qt[Qt(e)]?.indexOf(e)??-1;function en(e){let t=Qt(e);return t===9?[0,1,2,3,4,5,6,7,10,11,12,13][$t(e)]:t===8?[5,6,5,6,7][$t(e)]:t===14?[10,11,13,12,11,10][$t(e)]:t===18?[15,16,16,17,15,16][$t(e)]:t}function tn(e){let t=Qt(e),n=$t(e);return t===8||t===18||t===14?`Мини-проект`:t===9?`Закрепление`:n===Jt[t]-1?`Проверка знаний`:n>=Jt[t]-(t<4?2:3)?`Повышенная сложность`:Ut[e].kind===`Напиши код`?`Самостоятельная работа`:`Упражнение`}var nn={...Gt,...zt,0:[`Программа — это последовательность команд. Python выполняет их сверху вниз. Набирай имена команд латинскими буквами. print() выводит то, что стоит в скобках. Текст пиши в парных кавычках, числа можно писать без них. Через запятую передают несколько значений, между ними появится пробел. Пустая команда print() оставляет пустую строку. В примерах знак # отмечает комментарий — Python его пропускает.`,`print("Игрок", 1)  # Игрок 1
print()
print("Вперёд!")`],10:[`Переменная хранит значение под именем. Сначала вычисляется правая часть, затем = связывает результат с именем слева. Регистр важен. В имени можно использовать буквы, цифры и знак _, но нельзя начинать с цифры. Без кавычек имя даёт значение, в кавычках это просто текст. Знак + складывает числа, * умножает.`,`coins = 2
coins = coins + 1
print(coins * 2)  # 6`],20:[`Целые числа имеют тип int, дробные с точкой — float, текст — str. Логические значения True и False относятся к типу bool. type показывает тип. int(), str() и float() меняют представление. Знак + соединяет две строки или складывает два числа. Смешивать текст с числом при сложении нельзя.`,`print("1" + "2")  # 12
print(int("1") + 2)  # 3
print(type(2.5))  # <class 'float'>`],30:[`input() берёт одну строку текста. Вызывай его отдельно для каждой строки. int(input()) читает целое, float(input()) — дробное число. Для вычислений пригодятся + для суммы, * для умножения и / для деления. В заданиях ввод уже подготовлен. Не печатай приглашение к вводу.`,`name = input()
score = int(input())
print(name, score + 1)
# Ввод: Лена, затем 4
# Вывод: Лена 5`],40:[`Числа можно складывать (+), вычитать (-), умножать (*) и делить (/). Обычное деление даёт дробный тип даже для целого результата. Сначала выполняются действия в скобках, затем умножение и деление, потом сложение и вычитание. Отрицательные числа ниже нуля.`,`print(2 + 3 * 4)  # 14
print((2 + 3) * 4)  # 20
print(9 / 3)  # 3.0`],43:[`Пусть есть 17 яблок и пакеты по 5. Оператор // округляет частное вниз, а % даёт остаток. На ноль делить нельзя. Две звёздочки ** возводят в степень.`,`print(17 // 5)  # 3 пакета
print(17 % 5)  # 2 яблока
print(2 ** 3)  # 2 * 2 * 2 = 8`],55:[`Сравнения возвращают True (истина) или False (ложь). Знаки > и < означают «больше» и «меньше», >= и <= включают равенство. Для сравнения на равенство используй ==, для неравенства !=. После if ставят условие и двоеточие. В редакторе клавиша Tab вставляет отступ. Если оно истинно, выполняется блок с отступом в четыре пробела. Необязательный else срабатывает в остальных случаях.`,`price = 50
if price <= 60:
    print("Хватит")
else:
    print("Дорого")
print("Расчёт окончен")`],58:[`Если вариантов больше двух, добавь elif с новой проверкой. Выполнится только первая подходящая ветка. and требует истинности обоих условий, or — хотя бы одного. Группируй проверки скобками.`,`x = 7
if x < 0:
    print("Ниже")
elif x >= 0 and x <= 5:
    print("Внутри")
else:
    print("Выше")  # Выше`],70:[`Цикл for повторяет блок для каждого значения. В записи for i in range(3) переменная i по очереди получает числа из диапазона. range(3) даёт 0, 1, 2. В range(начало, конец, шаг) начало входит, конец не входит. По умолчанию шаг равен 1, отрицательный шаг ведёт назад. Строки с отступом повторяются. Строка без отступа выполняется после цикла.`,`for i in range(2, 7, 2):
    print(i)  # 2, затем 4, затем 6
print("Конец")`],73:[`Накопитель хранит промежуточный результат. Создай его до цикла и обновляй внутри. У вложенного if свой отступ ещё на четыре пробела.`,`total = 0
for i in range(5):
    if i > 2:
        total = total + i
print(total)  # 3 + 4 = 7`],74:[`while проверяет условие перед каждым повтором. Если оно сразу ложно, блок пропускается. Меняй значение в условии, иначе цикл может не закончиться. while True повторяется до явного выхода. Команда break сразу прерывает ближайший цикл. В примере второй цикл сразу завершится, потому что после первого x равен 5.`,`x = 1
while x < 5:
    print(x)  # 1, 2, 3, 4
    x = x + 1
while True:
    if x == 5:
        break
    x = x + 1`],85:[`Строка — последовательность символов. len считает и буквы, и пробелы. В квадратных скобках указывают позицию, начиная с нуля. Отрицательные позиции считают справа. У пустой строки нет первого символа.`,`word = "Маяк"
print(len(word))  # 4
print(word[0])  # М
print(word[-1])  # к`],88:[`Срез s[начало:конец:шаг] извлекает часть текста. Правая граница не входит. Если пропустить границы, Python возьмёт всю строку. Отрицательный шаг меняет направление.`,`s = "abcdef"
print(s[1:4])  # bcd
print(s[::2])  # ace
print(s[::-1])  # fedcba`],89:[`Метод — команда для конкретного значения. Ставь после строки точку, имя метода и скобки. strip убирает пробелы по краям, lower переводит в нижний регистр, upper — в верхний. replace заменяет все вхождения. Возвращается новая строка, её можно передать следующему методу.`,`s = "  ДоМ  "
print(s.strip().lower())  # дом
print(s.strip().upper())  # ДОМ
print("кот".replace("к","р"))  # рот`],94:[`Оператор in проверяет, есть ли фрагмент в строке. Метод count считает непересекающиеся вхождения. for может идти прямо по символам. Пустая строка "" подходит для накопления текста.`,`word = "котик"
print("от" in word)  # True
print(word.count("к"))  # 2
out = ""
for ch in word:
    if ch in "ои":
        out = out + ch
print(out)  # ои`]};function rn(e){let t=en(e),n=Qt(e)===t?e:qt[t].at(-1);if(Qt(e)===18)return[zt[e]||zt[324]];if(e>=218){let t=Qt(e);return Object.entries(zt).filter(([n])=>+n<=e&&Qt(+n)===t).map(([,e])=>e).reverse()}return Qt(e)===14?[Gt[208],...Gt[e]&&e!==208?[Gt[e]]:[],...Object.entries(nn).filter(([e])=>Qt(+e)===t).map(([,e])=>e)]:Object.entries(nn).filter(([e])=>+e<=n&&Qt(+e)===t).map(([,e])=>e)}function an(e){let t=Ut[e];return t.kind===`Выбор ответа`?`Выполни пример мысленно по одной строке. Обрати внимание на кавычки и тип результата.`:t.kind===`Собери программу`?`Для каждой строки определи, какие значения к этому моменту уже должны существовать.`:t.kind===`Исправь ошибку`?`Сравни действие каждой строки с условием. Найди первую строку, где результат расходится с ожидаемым.`:[`Сколько отдельных строк должно получиться?`,`Какие имена нужны и что каждое должно хранить?`,`Определи тип каждого значения до вычисления.`,`Посчитай строки ввода. Что должно остаться текстом?`,`Попробуй решить пример на бумаге и выпиши действия по порядку.`,`Раздели входные данные на случаи и проверь значения на границах.`,`Что меняется при каждом повторе и когда нужно остановиться?`,`Реши, нужно ли изменить строку целиком или перебрать её символы.`,``,``,`Представь список как ряд пронумерованных ячеек. Какие из них нужны?`,`Определи ключ и значение для одной записи.`,`Что получит функция и какой тип она должна вернуть?`,`Какая операция может прервать программу и что должно произойти дальше?`,``,`Что должно остаться в файле после закрытия?`,`Какие данные принадлежат конкретному объекту?`,`Пройди вручную самый короткий пример.`][en(e)]}var on={schedule:{},name:`Паша`,goal:10,light:!1,done:[],review:[],errors:{},seconds:{},days:[]};function sn(e=0){let t=new Date;return t.setDate(t.getDate()+e),[t.getFullYear(),String(t.getMonth()+1).padStart(2,`0`),String(t.getDate()).padStart(2,`0`)].join(`-`)}function cn(e){let t=+!e.days.includes(sn()),n=0;for(;e.days.includes(sn(-t++));)n++;return n}function ln(e,t,n,r=sn()){let i={...e.schedule},a=i[t];return n?!e.done.includes(t)||e.review.includes(t)?i[t]={step:0,date:mn(r,1)}:a&&a.date<=r&&(a.step===3?delete i[t]:i[t]={step:a.step+1,date:mn(r,[2,4,7][a.step])}):delete i[t],n?{...e,schedule:i,days:[...new Set([...e.days,r])],review:e.review.filter(e=>e!==t),done:[...new Set([...e.done,t])]}:{...e,schedule:i,review:[...new Set([...e.review,t])],errors:{...e.errors,[t]:(e.errors[t]||0)+1}}}function un(e){let t=e=>Number.isInteger(e)&&e>=0&&e<Ut.length,n=e=>/^\d{4}-\d\d-\d\d$/.test(e)&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e,r=(e,t)=>Array.isArray(e)&&e.every(t)&&new Set(e).size===e.length,i=(e,t)=>e&&e.constructor===Object&&Object.entries(e).every(([e,n])=>t(e)&&Number.isSafeInteger(n)&&n>=0&&n<=1e7);if(typeof e.name!=`string`||!e.name.trim()||e.name.length>24||![10,20,30].includes(e.goal)||typeof e.light!=`boolean`||!r(e.done,t)||!r(e.review,t)||!r(e.days,e=>typeof e==`string`&&n(e))||!i(e.seconds,n)||!i(e.errors,e=>String(+e)===e&&t(+e)))throw Error();if(e.schedule===void 0){let t={};for(let n of e.done)e.review.includes(n)||(t[n]={step:0,date:sn(1)});e={...e,schedule:t}}if(!e.schedule||e.schedule.constructor!==Object||!Object.entries(e.schedule).every(([r,i])=>t(+r)&&String(+r)===r&&e.done.includes(+r)&&!e.review.includes(+r)&&i&&Number.isInteger(i.step)&&i.step>=0&&i.step<4&&typeof i.date==`string`&&n(i.date)))throw Error();return Object.fromEntries(Object.keys(on).map(t=>[t,e[t]]))}var dn=()=>new Promise((e,t)=>{let n=indexedDB.open(`CodeQuest`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`user`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),fn;async function pn(e){let t=await(fn??=dn());return new Promise((n,r)=>{let i=t.transaction(`user`,e?`readwrite`:`readonly`),a=i.objectStore(`user`),o=e?a.put(e,`progress`):a.get(`progress`);i.oncomplete=()=>n(o.result??on),i.onabort=()=>r(i.error)})}function mn(e,t){return new Date(Date.parse(e)+t*864e5).toISOString().slice(0,10)}function hn(e,t=sn()){return[...new Set([...e.review,...Object.entries(e.schedule).filter(([,e])=>e.date<=t).sort((e,t)=>e[1].date.localeCompare(t[1].date)).map(([e])=>+e)])]}function gn(e,t=sn()){return Object.values(e.schedule).map(e=>e.date).filter(e=>e>t).sort()[0]}function _n(e){let t=Array(18).fill(0);for(let[n,r]of Object.entries(e.errors))t[en(+n)]+=r;return t.map((t,n)=>({id:n>=15?qt[n].find(t=>!e.done.includes(t)&&!e.review.includes(t))??-1:qt[9][n<8?n:n-2],score:t})).filter(t=>t.id>=0&&t.score>0&&!e.done.includes(t.id)&&!e.review.includes(t.id)).sort((e,t)=>t.score-e.score).slice(0,3).map(e=>e.id)}var vn=`import json, io, contextlib, traceback, copy, string\r
\r
class Output(io.StringIO):\r
    def write(self, text):\r
        if self.tell()+len(text)>10000:\r
            raise OverflowError("Слишком много вывода (лимит 10 000 символов)")\r
        return super().write(text)\r
\r
def problem(prefix, detail):\r
    return {"ok":False,"message":prefix+detail}\r
\r
def call_function(env, test):\r
    name=test["fn"]\r
    fn=env.get(name)\r
    if not callable(fn):\r
        return "Не найдена функция " + name + ". Проверь имя и def."\r
    if test.get("manualSort") or test.get("recursive"):\r
        import ast\r
        tree=ast.parse(env["__cq_source"])\r
        if test.get("manualSort") and any(isinstance(n,ast.Call) and (getattr(n.func,"id","")=="sorted" or getattr(n.func,"attr","")=="sort") for n in ast.walk(tree)):\r
            return "В этой задаче нужно выполнить сортировку без готового sort или sorted."\r
        if test.get("recursive"):\r
            def recursive(node):\r
                for call in ast.walk(node):\r
                    if not isinstance(call, ast.Call):\r
                        continue\r
                    target = getattr(call.func, "id", "")\r
                    if target == node.name:\r
                        return True\r
                    if target in ("map", "filter", "reduce") and call.args:\r
                        if getattr(call.args[0], "id", "") == node.name:\r
                            return True\r
                return False\r
            if not any(recursive(n) for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)):\r
                return "Проверь рекурсию. Нужен вызов функции из её собственного тела."\r
    args=copy.deepcopy(test["args"])\r
    value=fn(*args)\r
    expected=test["expected"]\r
    if value is None:\r
        return "Функция вернула None. Передай результат через return, а не через print."\r
    if type(value) is not type(expected) or value!=expected:\r
        return f"Ожидалось {expected!r} ({type(expected).__name__})\\nВернулось {repr(value)[:180]} ({type(value).__name__})"\r
    if test.get("copy") and (args!=test["args"] or value is args[0]):\r
        return "Верни новый список, не изменяя исходный."\r
    helper=test.get("helper")\r
    if helper:\r
        other=env.get(helper)\r
        if not callable(other):\r
            return "Проверь отдельную функцию "+helper\r
        samples=[-4,0,3] if helper=="square" else ["А Б"," Кот "]\r
        for x in samples:\r
            if other(x)!=(x*x if helper=="square" else x.lower().replace(" ","")):\r
                return "Проверь результат "+helper+" для "+repr(x)\r
\r
def specific(source,env,actual,expected):\r
    import ast\r
    tree=ast.parse(source)\r
    for line in tree.body:\r
        if not isinstance(line,ast.Expr) or not isinstance(line.value,ast.Call):continue\r
        call=line.value\r
        if not isinstance(call.func,ast.Name) or call.func.id!="print" or len(call.args)!=1 or call.keywords:continue\r
        arg=call.args[0]\r
        if isinstance(arg,ast.Constant) and type(arg.value) is str and arg.value.isidentifier():\r
            key=arg.value\r
            if key in env and type(env[key]) in (str,int,float,bool) and actual==key and str(env[key])==expected:\r
                return f'Строка {line.lineno}. Кавычки превращают имя в буквальный текст. В конце программы значение переменной совпадает с нужным выводом.\\nprint("{key}") → {key}\\nprint({key}) → {expected}'\r
    if actual=="" and expected and not any(isinstance(n,ast.Call) and getattr(n.func,"id","")=="print" for n in ast.walk(tree)):\r
        return "Вывод пуст. В коде нет прямого вызова print. Присваивание само по себе ничего не печатает."\r
    return ""\r
\r
def execute(source, cases):\r
    for i, test in enumerate(cases, 1):\r
        output = Output()\r
        def read(prompt=""):\r
            print(prompt, end="")\r
            try:\r
                return next(lines)\r
            except StopIteration:\r
                raise EOFError()\r
        label="Вызов" if "fn" in test or "probe" in test else "Ввод"\r
        prefix = "" if "output" not in test else f"Тест {i}" + (f" · {label}\\n{test['input']}" if test["input"] else "") + "\\n"\r
        previous=None\r
        for attempt in range(2 if test.get("password") else 1):\r
            lines=iter([] if "fn" in test else test["input"].splitlines() or [""])\r
            env={"input":read,"__name__":"__main__"}\r
            output=Output()\r
            try:\r
                with contextlib.redirect_stdout(output),contextlib.redirect_stderr(output):\r
                    exec(compile(source,"main.py","exec"),env)\r
                    if "probe" in test:\r
                        if output.getvalue():return problem(prefix,"Убери печать вне методов.")\r
                        exec(test["probe"],env)\r
                    if "fn" in test:\r
                        error=call_function(dict(env,__cq_source=source),test)\r
                        if error:\r
                            return problem(prefix,error)\r
            except BaseException as e:\r
                frames=[f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename=="main.py"]\r
                n=getattr(e,"lineno",None) or (frames[-1] if frames else "?")\r
                why={AssertionError:"Проверь связи между классами и состояние объекта.",AttributeError:"Проверь имя метода и создание атрибута в __init__.",RecursionError:"Проверь базовый случай и уменьшение задачи.",FileNotFoundError:"Проверь имя файла и случай первого запуска.",SyntaxError:"Проверь скобки, кавычки и знаки.",IndentationError:"Проверь отступы.",NameError:"Имя не определено. Проверь написание и порядок строк.",TypeError:"Проверь типы и число аргументов.",ValueError:"Проверь формат значения перед преобразованием.",EOFError:"Закончились строки ввода. Проверь число вызовов input().",ZeroDivisionError:"На ноль делить нельзя.",IndexError:"Позиция вне границ списка или строки.",KeyError:"Такого ключа нет в словаре.",MemoryError:"Не удалось выделить память. Уменьши размер данных."}\r
                detail=""\r
                if isinstance(e,NameError) and e.name:\r
                    near=next((k for k in env if k.lower()==e.name.lower() and k!=e.name),None)\r
                    if near: detail=f"Есть имя {near}, а написано {e.name}. Для Python это разные имена."\r
                    elif e.name.lower()=="print":detail="Команда print пишется строчными латинскими буквами."\r
                    else:detail=f"Имя {e.name} сейчас недоступно. Если это текст, заключи его в кавычки. Если переменная, проверь присваивание выше."\r
                if isinstance(e,SyntaxError):\r
                    if "unterminated string" in e.msg:detail="Строка текста не закрыта. Сверь открывающую и закрывающую кавычки. Они должны совпадать."\r
                    elif "was never closed" in e.msg:detail="Открытая скобка осталась без пары. Проверь конец команды."\r
                if isinstance(e,TypeError) and "concatenate str" in str(e):\r
                    detail="Python пытается склеить строку и значение другого типа. Для суммы чисел преобразуй числовой текст в int или float. Для надписи преобразуй вторую часть в str."\r
                if isinstance(e,ValueError) and "invalid literal for int" in str(e):\r
                    detail="int не смог прочитать целое число. Проверь ввод. Для строки с десятичной точкой подходит float."\r
                if detail:why[type(e)]=detail\r
                return problem(prefix, output.getvalue()+f"Строка {n} · {type(e).__name__}\\n"+why.get(type(e),"")+"\\n"+str(e)[:400])\r
            actual=output.getvalue().removesuffix("\\n")\r
            if test.get("password"):\r
                if len(actual)!=test["password"] or not actual.isascii() or not actual.isalnum() or not all(any(ch in group for ch in actual) for group in [string.ascii_lowercase,string.ascii_uppercase,string.digits]):\r
                    return problem(prefix,"Проверь длину и наличие строчных, заглавных латинских букв и цифр.")\r
                if actual==previous:\r
                    return problem(prefix,"Два запуска дали одинаковый результат. Используй случайный выбор.")\r
                previous=actual\r
            elif "fn" in test:\r
                if output.getvalue():\r
                    return problem(prefix,"Функция не должна печатать результат. Убери лишний print.")\r
                actual=test["input"]+" → "+test["output"]\r
            elif "output" in test and actual!=test["output"]:\r
                detail=specific(source,env,actual,test["output"])\r
                if detail:return problem(prefix,detail)\r
                return problem(prefix,f"Ожидалось {test['output']!r}\\nПолучилось {actual!r}\\nСверь значения, пробелы и переносы строк.")\r
            if test.get("check"):\r
                try:\r
                    if not eval(test["check"],env):\r
                        raise ValueError()\r
                except Exception:\r
                    return problem(prefix,"Вывод верный. Проверь имена, значения и типы переменных из условия.")\r
    return {"ok":True,"message":actual}\r
\r
import os,tempfile,csv,stat\r
from pathlib import Path\r
allowed={"data.txt","data.csv","data.json","notes.txt","copy.txt"}\r
def run(source,cases):\r
    if not any("files" in t or "persist" in t for t in cases) and "open(" not in source:\r
        return execute(source,cases)\r
    for i,t in enumerate(cases,1):\r
        previous=os.getcwd()\r
        with tempfile.TemporaryDirectory() as folder:\r
            try:\r
                os.chdir(folder)\r
                for name,text in t.get("files",{}).items():\r
                    if name not in allowed or not isinstance(text,str) or len(text)>32768:\r
                        return problem("","Недопустимый учебный файл")\r
                    Path(name).write_text(text,encoding="utf8")\r
                result=execute(source,[t])\r
                if not result["ok"]:\r
                    result["message"]=result["message"].replace("Тест 1",f"Тест {i}",1)\r
                    return result\r
                os.chdir(folder)\r
                saved={}\r
                for name in set(t.get("save",{})) | set(t.get("persist",[])):\r
                    p=Path(name)\r
                    if name not in allowed or p.is_symlink():return problem("","Недопустимый файл")\r
                    if not p.exists():\r
                        if name in t.get("save",{}):return problem(f"Тест {i} · ","Нет файла "+name)\r
                        continue\r
                    if not stat.S_ISREG(p.lstat().st_mode) or p.stat().st_size>32768:\r
                        return problem("","Допустим обычный файл до 32 КиБ")\r
                    raw=p.read_text(encoding="utf8")\r
                    if name in t.get("save",{}):\r
                        value=json.loads(raw) if name.endswith(".json") else list(csv.reader(io.StringIO(raw))) if name.endswith(".csv") else raw\r
                        if json.dumps(value,sort_keys=True)!=json.dumps(t["save"][name],sort_keys=True):\r
                            return problem(f"Тест {i} · ","Проверь содержимое "+name+" и формат записи.")\r
                    saved[name]=raw\r
                if "persist" in t:result["files"]=saved\r
            except (OSError,ValueError,csv.Error) as e:\r
                return problem("Проверь файл и кодировку UTF-8. ",str(e)[:160])\r
            finally:\r
                os.chdir(previous)\r
    return result\r
\r
def evaluate(payload):\r
    data=json.loads(payload)\r
    return json.dumps(run(data["source"],data["cases"]))\r
\r
`,yn={box:[`data.txt`,`data.json`,`data.csv`,`notes.txt`],notes:[`notes.txt`]};function bn(e,t){if(!t||Array.isArray(t)||typeof t!=`object`||Object.entries(t).some(([t,n])=>!yn[e].includes(t)||typeof n!=`string`||new TextEncoder().encode(n).length>32768))throw Error();return t}function xn(e,t,n,r){let i;try{i=new Worker(`./python.js`)}catch{return n({system:!0,message:`Браузер не смог создать Web Worker. Обнови страницу.`}),()=>{}}let a=!1,o=()=>{a=!0,clearTimeout(c),i.terminate()},s=e=>{a||(o(),n(e))},c=setTimeout(()=>s({system:!0,message:`Загрузка Python заняла больше 60 секунд. Перезагрузи страницу.`}),6e4);if(i.onmessage=({data:e})=>{if(!a){if(e===`ready`)clearTimeout(c),c=setTimeout(()=>s({message:`Прошло 3 секунды. Программа остановлена. Проверь, есть ли выход из цикла.`}),3e3);else{if(r&&e?.ok)try{localStorage.setItem(`cq-files-`+r,JSON.stringify(bn(r,e.files)))}catch{return s({message:`Не удалось сохранить файлы в браузере.`})}s(e)}}},i.onmessageerror=i.onerror=()=>s({system:!0,message:`Ошибка загрузки Web Worker. Перезагрузи страницу.`}),r)try{let n=bn(r,JSON.parse(localStorage.getItem(`cq-files-`+r)||`{}`));i.postMessage({source:e,script:vn,cases:[{...t[0],files:n,persist:yn[r]}]})}catch{s({message:`Не удалось открыть хранилище файлов.`})}else i.postMessage({source:e,cases:t,script:vn});return o}var Sn=[{title:`Как показать сообщение`,rule:`Представь табло на стадионе. Python читает наши команды. Слово print просит показать что-то на экране. В круглых скобках указываем что, а парные кавычки отмечают границы текста.`,example:{src:`print("Гол!")`,input:``,output:`Гол!`},other:{src:`print("Старт!")`,input:``,output:`Старт!`},gap:`print`,notes:[`print пишем маленькими латинскими буквами. Между ( и ) лежит текст. Кавычки на экран не попадают.`],partial:`___("Привет!")`,explain:[`В скобках написано «Привет!». На экран попадают только эти буквы и восклицательный знак.`],action:`показать`},{title:`Имя команды`,rule:`Как кнопка «Печать» у принтера, print запускает действие. Большие и маленькие буквы для Python различаются.`,example:{src:`print("Поехали")`,input:``,output:`Поехали`},other:{src:`print("Финиш")`,input:``,output:`Финиш`},gap:`print`,notes:[`Вначале стоит команда, за ней пара скобок. Внутри — текст для вывода.`],partial:`p____("Старт")`,explain:[`В пропуске нужно только название print. Кавычки и скобки в строке уже есть.`],action:`команда`},{title:`Две границы текста`,rule:`Кавычки похожи на две одинаковые обложки. Открыл текст знаком " — закрой таким же. Можно использовать и пару одинарных кавычек. Типографские «ёлочки» в коде не подходят.`,example:{src:`print("Земля")`,input:``,output:`Земля`},other:{src:`print("Солнце")`,input:``,output:`Солнце`},gap:`"Земля"`,notes:[`Первая двойная кавычка открывает текст, вторая завершает. Скобка закрывает вызов print.`],partial:`print("Луна___)`,explain:[`После последней буквы нужна такая же двойная кавычка, как перед Л. Одинарная её не закрывает.`],action:`снять кавычки`},{title:`Порядок команд`,rule:`Программа похожа на список дел. Python идёт сверху вниз. Числа можно писать без кавычек. После каждого print курсор переходит на новую строку.`,example:{src:`print(5)
print(4)`,input:``,output:`5
4`},other:{src:`print(6)
print(4)`,input:``,output:`6
4`},gap:`5`,notes:[`Сначала покажи верхнее число.`,`Затем на новой строке покажи 4.`],partial:`print(3)
___
print(1)`,explain:[`Начни с самого большого числа 3.`,`Продолжи обратный отсчёт числом 2.`,`Заверши отдельной строкой с 1.`],action:`по очереди`},{title:`Два слова в одной строке`,rule:`Представь два слова на одной вывеске. Запятая между ними внутри print разделяет части команды. На экране между частями автоматически появится один пробел.`,example:{src:`print("Мяч", "здесь")`,input:``,output:`Мяч здесь`},other:{src:`print("Мяч", "там")`,input:``,output:`Мяч там`},gap:`,`,notes:[`Внутри скобок два текста. Запятая вне кавычек соединяет их при выводе через пробел.`],partial:`print("Код" ___ "готов")`,explain:[`Оба слова выводятся без кавычек. Запятая между ними даёт пробел, поэтому получится «Код готов».`],action:`пробел`},{title:`Текст рядом с числом`,rule:`На билете есть слово и номер. Слово берём в кавычки, номер можно оставить числом.`,example:{src:`print("Ряд", 8)`,input:``,output:`Ряд 8`},other:{src:`print("Ряд", 12)`,input:``,output:`Ряд 12`},gap:`8`,notes:[`Запятая отделяет текст от числа. print ставит между ними пробел.`],partial:`print("Агент", ___)`,explain:[`После запятой укажи число 7. Слово и пробел уже обеспечены первой частью команды.`],action:`текст и число`},{title:`Закрываем скобки`,rule:`У вызова команды есть начало и конец, как у тоннеля. Сначала заверши текст кавычкой, потом закрой скобку.`,example:{src:`print("Есть!")`,input:``,output:`Есть!`},other:{src:`print("Да!")`,input:``,output:`Да!`},gap:`)`,notes:[`Сверяй снаружи внутрь. Одна пара круглых скобок окружает пару кавычек.`],partial:`print("Ура!"___`,explain:[`Кавычки уже образуют пару. Последняя ) сообщает Python, что команда закончена.`],action:`закрыть вызов`},{title:`Пробел внутри текста`,rule:`В надписи на футболке и буквы, и цифры, и пробел могут быть частью одного текста. Python сохранит их как есть.`,example:{src:`print("Клуб 5")`,input:``,output:`Клуб 5`},other:{src:`print("Клуб 9")`,input:``,output:`Клуб 9`},gap:`"Клуб 5"`,notes:[`Пробел между словом и номером находится внутри кавычек. Он останется на экране.`],partial:`print("___")`,explain:[`Внутри кавычек нужна вся надпись Python 3 с одним пробелом. Цифра здесь часть названия.`],action:`как написано`},{title:`Пустая строка`,rule:`Как клавиша Enter на пустой строке, print() без содержимого просто переносит курсор ниже.`,example:{src:`print("Верх")
print()
print("Низ")`,input:``,output:`Верх

Низ`},other:{src:`print("Шапка")
print()
print("Низ")`,input:``,output:`Шапка

Низ`},gap:`print()`,notes:[`Печатаем первое слово.`,`Пустые скобки оставляют свободную строку.`,`Последнее слово оказывается на третьей строке.`],partial:`print("А")
___
print("Б")`,explain:[`На первой строке появится А.`,`Пустой print оставит вторую строку пустой.`,`На третьей появится Б.`],action:`перенос`},{title:`Собираем билет`,rule:`У билета две строки. Перед написанием кода посчитай, сколько отдельных строк нужно показать.`,example:{src:`print("Юг")
print("Ряд", 4)`,input:``,output:`Юг
Ряд 4`},other:{src:`print("Юг")
print("Ряд", 6)`,input:``,output:`Юг
Ряд 6`},gap:`,`,notes:[`Отдельная команда печатает направление.`,`Вторая выводит слово и номер с пробелом.`],partial:`print("___")
print("Место", ___)`,explain:[`Первая команда печатает Марс и переходит на новую строку.`,`Вторая выводит Место и 12, разделяя их пробелом.`],action:`две строки`},{title:`Имя и значение`,rule:`Представь ячейку с наклейкой city. Внутри лежит название города. Переменная — имя, по которому Python находит значение. Знак = связывает имя слева со значением справа.`,example:{src:`city = "Тула"
print(city)`,input:``,output:`Тула`},other:{src:`city = "Омск"
print(city)`,input:``,output:`Омск`},gap:`city`,notes:[`Справа текст в кавычках. Имя city слева получает этот текст. Пока ничего не печатается.`,`В скобках имя без кавычек. Python ищет его значение и показывает название города.`],partial:`city = "Анапа"
print(___)`,explain:[`Имя city теперь связано с текстом «Анапа».`,`print читает значение по имени. Кавычек вокруг city нет, поэтому видно название города.`],action:`найти city`},{title:`Записываем очки`,rule:`У счётчика есть название и показание. Чтобы сохранить целое число, поставь имя слева от =, а число без кавычек справа.`,example:{src:`score = 8
print(score)`,input:``,output:`8`},other:{src:`score = 20
print(score)`,input:``,output:`20`},gap:`8`,notes:[`Сохраняем число под именем score.`,`Показываем текущее число очков.`],partial:`score = ___
print(score)`,explain:[`Запись score = 15 сохраняет число. "15" было бы текстом.`,`Печатается текущее значение score.`],action:`запомнить`},{title:`Большая буква важна`,rule:`Как два разных номера шкафчиков, hero и Hero ведут к разным именам. Пиши имя точно так же, как при создании.`,example:{src:`pet = "Кит"
print(pet)`,input:``,output:`Кит`},other:{src:`pet = "Барс"
print(pet)`,input:``,output:`Барс`},gap:`pet`,notes:[`Запоминаем кличку под именем pet.`,`Вторая строка использует те же три строчные буквы.`],partial:`hero = "Лис"
print(h___)`,explain:[`Текст Лис сохранён под именем hero.`,`Hero с заглавной буквы не создавалось. Используй hero.`],action:`то же имя`},{title:`Прибавляем единицу`,rule:`Представь переход на следующий уровень. Python сначала считает правую часть, где + складывает числа, потом сохраняет результат под именем слева.`,example:{src:`step = 4
step = step + 1
print(step)`,input:``,output:`5`},other:{src:`step = 7
step = step + 1
print(step)`,input:``,output:`8`},gap:`+`,notes:[`Запоминаем стартовое число.`,`Берём старое значение step, прибавляем 1 и записываем новое.`,`Печатаем уже обновлённое число.`],partial:`level = 1
level = ___ + 1
print(level)`,explain:[`Уровень начинается с 1.`,`Справа 1 + 1 даёт 2. Слева level получает 2.`,`Показываем новый уровень 2.`],action:`плюс один`},{title:`Новое значение`,rule:`Запись маркером на доске можно стереть и заменить. Повторное присваивание меняет значение, доступное по имени.`,example:{src:`n = 2
n = 6
print(n)`,input:``,output:`6`},other:{src:`n = 2
n = 8
print(n)`,input:``,output:`8`},gap:`6`,notes:[`Сначала n хранит 2.`,`Следующее присваивание заменяет число.`,`Показываем только последнее значение.`],partial:`x = 5
x = ___
print(x)`,explain:[`Первая строка сохраняет 5.`,`Вторая заменяет 5 на 9.`,`К моменту печати x хранит 9.`],action:`заменить`},{title:`Бонус к балансу`,rule:`При пополнении кошелька нужны две величины — старый остаток и прибавка. Справа от = можно записать их сумму.`,example:{src:`gold = 3
gold = gold + 2
print(gold)`,input:``,output:`5`},other:{src:`gold = 3
gold = gold + 6
print(gold)`,input:``,output:`9`},gap:`gold + 2`,notes:[`Начальное значение равно 3.`,`Читаем gold, прибавляем бонус и сохраняем сумму.`,`Показываем новый баланс.`],partial:`coins = 8
coins = ___ + ___
print(coins)`,explain:[`В начале у тебя 8 монет.`,`В пропуске выражение coins + 5. Оно даёт 13.`,`Команда показывает 13.`],action:`пополнить`},{title:`Текст или имя`,rule:`Представь бейдж с надписью player и карточку с именем игрока под ним. Кавычки велят прочитать надпись буквально. Без них Python ищет значение по имени.`,example:{src:`player = "Лев"
print(player)`,input:``,output:`Лев`},other:{src:`player = "Мира"
print(player)`,input:``,output:`Мира`},gap:`player`,notes:[`В кавычках кличка игрока. Слева от = имя переменной player.`,`Без кавычек player означает сохранённую кличку. С кавычками получилось бы само слово player.`],partial:`player = "___"
print(___)`,explain:[`Первая строка связывает имя player с текстом «Ника».`,`Вторая просит показать значение переменной. print("player") показал бы шесть букв player.`],action:`найти игрока`},{title:`Запоминаем прошлое`,rule:`Как фотография счётчика, второе имя может сохранить прежнее число. Позднее изменение первого имени не меняет этот снимок.`,example:{src:`a = 3
saved = a
a = 6
print(saved, a)`,input:``,output:`3 6`},other:{src:`a = 3
saved = a
a = 9
print(saved, a)`,input:``,output:`3 9`},gap:`saved = a`,notes:[`Начинаем с 3.`,`Имя saved получает текущее число 3.`,`Только a получает новое значение.`,`Слева в выводе снимок, справа текущее число.`],partial:`x = 4
old = ___
x = 8
print(old, x)`,explain:[`У x значение 4.`,`Сохраняем 4 под именем old до замены.`,`У x теперь 8.`,`Печатаются 4 и 8 через пробел.`],action:`снимок`},{title:`Цена за несколько штук`,rule:`Если в каждом пакете по три яблока, общее количество можно получить умножением. В Python знак умножения — звёздочка *.`,example:{src:`bags = 2
size = 3
all_fruit = bags * size
print(all_fruit)`,input:``,output:`6`},other:{src:`bags = 4
size = 3
all_fruit = bags * size
print(all_fruit)`,input:``,output:`12`},gap:`*`,notes:[`Сохраняем число пакетов.`,`Сохраняем количество в одном пакете.`,`Умножаем две величины. Символ _ соединяет части имени.`,`Показываем общее количество.`],partial:`price = 20
count = 3
total = price ___ count
print(total)`,explain:[`Цена одной штуки равна 20.`,`Берём 3 штуки.`,`Умножаем 20 на 3 и сохраняем 60.`,`Показываем стоимость всей покупки.`],action:`умножить`},{title:`Два имени на табло`,rule:`Табло хранит название команды отдельно от её очков. Для вывода обоих значений укажи их имена через запятую.`,example:{src:`club = "Маяк"
score = 7
print(club, score)`,input:``,output:`Маяк 7`},other:{src:`club = "Маяк"
score = 10
print(club, score)`,input:``,output:`Маяк 10`},gap:`score`,notes:[`Берём название в кавычки.`,`Сохраняем очки числом.`,`Печатаем два значения с пробелом.`],partial:`team = "___"
points = ___
print(___, ___)`,explain:[`team получает текст Сокол.`,`points получает целое число 25.`,`В print передаём оба имени без кавычек.`],action:`два значения`},{title:`Число на вывеске`,rule:`Номер дома на табличке можно прочитать как текст. Тип — это вид значения. Строка текста называется str, целое число — int. Кавычки делают даже цифры текстом.`,example:{src:`print("70")`,input:``,output:`70`},other:{src:`print("41")`,input:``,output:`41`},gap:`"70"`,notes:[`Кавычки отмечают текст. На экране цифры выглядят так же, как при печати числа.`],partial:`"42" → ___`,explain:[`Кавычки вокруг 42 задают строку. Короткое имя этого типа — str.`],action:`склеить`},{title:`Из текста в число`,rule:`Кассиру нужно сначала распознать цену на ценнике. int превращает строку с целыми цифрами в число, с которым можно считать.`,example:{src:`n = int("8")
print(n + 1)`,input:``,output:`9`},other:{src:`n = int("12")
print(n + 1)`,input:``,output:`13`},gap:`int`,notes:[`Сначала выполняется int в правой части, n получает целое.`,`Теперь плюс прибавляет единицу.`],partial:`n = ___("12")
print(n)`,explain:[`int("12") создаёт целое число 12. В пропуске нужно только int.`,`Печатается число, которое хранится в n.`],action:`в число`},{title:`Десятичная точка`,rule:`На кухонных весах бывает дробное значение. В коде между целой и дробной частью ставят точку. Такой тип называется float. Запятая разделяет значения.`,example:{src:`weight = 1.5
print(weight)`,input:``,output:`1.5`},other:{src:`weight = 3.5
print(weight)`,input:``,output:`3.5`},gap:`1.5`,notes:[`Справа записано одно дробное число.`,`Показываем его с точкой.`],partial:`x = 2___5
print(x)`,explain:[`Через точку записано одно число 2.5. Запятая дала бы пару значений.`,`print показывает значение x.`],action:`одно число`},{title:`Плюс у текста`,rule:`Две наклейки с цифрами можно расположить рядом. Плюс между строками склеивает их без пробела. Между числами он складывает.`,example:{src:`print("4" + "5")`,input:``,output:`45`},other:{src:`print("4" + "1")`,input:``,output:`41`},gap:`+`,notes:[`Оба значения в кавычках. Второй символ дописывается к первому.`],partial:`print("2" ___ "3")`,explain:[`Текст «2» и текст «3» соединяются в «23». Числа без кавычек дали бы 5.`],action:`склеить`},{title:`Да или нет`,rule:`Как выключатель, логическое значение имеет два состояния. True означает истину, False — ложь. Это тип bool. Оба слова начинаются с заглавной буквы и пишутся без кавычек.`,example:{src:`online = False
print(online)`,input:``,output:`False`},other:{src:`online = True
print(online)`,input:``,output:`True`},gap:`False`,notes:[`Сохраняем состояние в online.`,`Печатаем логическое значение.`],partial:`ready = ___
print(ready)`,explain:[`В ready сохраняется True без кавычек, поэтому это логическое значение.`,`Печатается слово True.`],action:`состояние`},{title:`Сначала преобразуй`,rule:`На билете номер записан текстом. Для следующего номера сначала преврати текст в целое, потом прибавь один.`,example:{src:`s = "6"
n = int(s)
print(n + 1)`,input:``,output:`7`},other:{src:`s = "8"
n = int(s)
print(n + 1)`,input:``,output:`9`},gap:`int`,notes:[`В s хранится текст.`,`В n сохраняется число, s остаётся прежней строкой.`,`Плюс складывает два числа.`],partial:`s = "9"
n = ___(s)
print(n + 1)`,explain:[`В s текст «9».`,`После int в n целое 9.`,`Сумма 9 и 1 равна 10.`],action:`преобразовать`},{title:`Число в названии`,rule:`У маршрута есть номер. Чтобы приклеить его к тексту без пробела, сделай текстовую версию с помощью str. Исходное число останется прежним.`,example:{src:`n = 4
print("Дом-" + str(n))`,input:``,output:`Дом-4`},other:{src:`n = 10
print("Дом-" + str(n))`,input:``,output:`Дом-10`},gap:`str`,notes:[`Число хранится без кавычек.`,`Внутри скобок str делает текст, затем плюс склеивает строки.`],partial:`n = 8
print("Рейс-" + ___(n))`,explain:[`n сохраняет целое 8.`,`str(n) даёт текст «8», поэтому его можно присоединить к «Рейс-».`],action:`в текст`},{title:`Вес с ценника`,rule:`Строку с дробной массой нужно прочитать как дробное число. Для этого используют float, а для целых — int.`,example:{src:`kg = float("1.5")
print(kg * 2)`,input:``,output:`3.0`},other:{src:`kg = float("2.5")
print(kg * 2)`,input:``,output:`5.0`},gap:`float`,notes:[`float превращает текст с точкой в число.`,`Умножаем вес на два.`],partial:`mass = ___("3.5")
print(mass ___ 2)`,explain:[`mass получает дробное число 3.5.`,`Двойная масса равна 7.0.`],action:`в дробное`},{title:`Узнать тип`,rule:`Как этикетка на упаковке, type показывает вид значения. В записи <class …> смотри на короткое имя внутри одинарных кавычек.`,example:{src:`print(type(True))`,input:``,output:`<class 'bool'>`},other:{src:`print(type(5))`,input:``,output:`<class 'int'>`},gap:`type`,notes:[`Сначала type узнаёт вид значения. Затем внешний print показывает полученную этикетку.`],partial:`print(___(False))`,explain:[`False — логическое значение. type возвращает его тип, а print выводит <class 'bool'>.`],action:`узнать тип`},{title:`Смешиваем числа`,rule:`Количество порций бывает целым, цена — дробной. При их умножении результат здесь тоже дробного типа.`,example:{src:`count = 2
cost = 2.5
print(count * cost)`,input:``,output:`5.0`},other:{src:`count = 3
cost = 2.5
print(count * cost)`,input:``,output:`7.5`},gap:`*`,notes:[`В count целое число.`,`В cost дробное число с точкой.`,`Умножаем количество на цену.`],partial:`qty = ___
price = ___
print(qty ___ price)`,explain:[`В qty целое число 3.`,`В price дробное 4.5.`,`Умножение даёт 13.5.`],action:`стоимость`},{title:`Откуда приходит ввод`,rule:`Представь анкету с одним полем. input() забирает одну введённую строку без конца строки. Даже введённые цифры приходят текстом. В тренажёре ввод заранее подготовлен.`,example:{src:`x = input()
print(x + "!")`,input:`7`,output:`7!`},other:{src:`x = input()
print(x + "!")`,input:`12`,output:`12!`},gap:`input`,notes:[`Сначала input() читает ответ. Затем x получает строку.`,`К строке можно приклеить восклицательный знак.`],partial:`x = ___()`,explain:[`input() возвращает «8» как текст. Его тип str, пока мы сами не преобразуем его в число.`],action:`ввод → текст`},{title:`Эхо`,rule:`Как диктофон, программа сначала получает сообщение, потом воспроизводит. input читает, print показывает.`,example:{src:`msg = input()
print(msg)`,input:`Алло`,output:`Алло`},other:{src:`msg = input()
print(msg)`,input:`Салют`,output:`Салют`},gap:`input`,notes:[`Прочитанная строка сохраняется в msg.`,`В print указываем имя msg без кавычек.`],partial:`text = ___()
print(text)`,explain:[`В пропуске имя input. Скобки уже есть. В text попадёт строка.`,`Показываем то же содержимое.`],action:`повторить`},{title:`Персональная открытка`,rule:`Напечатай неизменную часть в кавычках, а полученное имя подставь из переменной. Запятая внутри кавычек видна в тексте, снаружи она разделяет части команды.`,example:{src:`guest = input()
print("Пока,", guest)`,input:`Ира`,output:`Пока, Ира`},other:{src:`guest = input()
print("Пока,", guest)`,input:`Миша`,output:`Пока, Миша`},gap:`guest`,notes:[`Считываем имя без кавычек во входных данных.`,`Первая запятая относится к слову, вторая даёт пробел перед именем.`],partial:`name = ___()
print("Привет,", ___)`,explain:[`Сохраняем введённую строку в name.`,`Приветствие заканчивается запятой внутри кавычек. После него print подставляет имя.`],action:`подставить`},{title:`Введённый возраст`,rule:`Если из анкеты пришли цифры, для расчётов их надо превратить в число. Во вложенных скобках сначала выполняется внутренняя команда.`,example:{src:`n = int(input())
print(n + 2)`,input:`10`,output:`12`},other:{src:`n = int(input())
print(n + 2)`,input:`15`,output:`17`},gap:`int`,notes:[`input читает строку, внешний int превращает её в число.`,`К числу можно прибавить два.`],partial:`age = ___(input())
print(age + 1)`,explain:[`Внутри input получает возраст как текст. int делает его целым числом.`,`Возраст через год на 1 больше.`],action:`сначала input`},{title:`Две строки по порядку`,rule:`Представь очередь у кассы. Каждый вызов input() забирает следующую строку. Напечатать их потом можно в любом порядке.`,example:{src:`first = input()
last = input()
print(last, first)`,input:`Аня
Мир`,output:`Мир Аня`},other:{src:`first = input()
last = input()
print(last, first)`,input:`Лев
Мир`,output:`Мир Лев`},gap:`last, first`,notes:[`В first попадает первая строка.`,`В last попадает следующая.`,`Первым в print идёт последнее прочитанное слово.`],partial:`a = input()
b = ___()
print(___, ___)`,explain:[`Первая строка остаётся в a.`,`Вторая хранится в b.`,`Чтобы поменять порядок, сначала напечатай b, затем a.`],action:`поменять`},{title:`Удвоение`,rule:`Две одинаковые коробки весят вдвое больше одной. Если число оставить текстом, умножение на 2 повторит текст дважды.`,example:{src:`n = int(input())
print(n * 2)`,input:`6`,output:`12`},other:{src:`n = int(input())
print(n * 2)`,input:`9`,output:`18`},gap:`int(input())`,notes:[`Внутри получаем строку, снаружи делаем из неё целое число.`,`Звёздочка удваивает число.`],partial:`x = ___(input())
print(x * 2)`,explain:[`В пропуске нужны оба действия — чтение и преобразование в целое.`,`Число умножается на два. Текст «6» дал бы «66».`],action:`удвоить`},{title:`Считаем общий результат`,rule:`Команда сыграла два матча. Чтобы сложить очки, каждую введённую строку переведи в число отдельно.`,example:{src:`x = int(input())
y = int(input())
print(x + y)`,input:`5
3`,output:`8`},other:{src:`x = int(input())
y = int(input())
print(x + y)`,input:`10
3`,output:`13`},gap:`+`,notes:[`Читаем и преобразуем первый результат.`,`Повторяем для второго.`,`Складываем два числа.`],partial:`a = int(input())
b = ___(input())
print(a ___ b)`,explain:[`Первый ввод становится целым a.`,`Из следующей строки получаем целое b.`,`Печатаем сумму чисел, без склейки текста.`],action:`сложить`},{title:`Половина пути`,rule:`Дробную длину читаем через float. Знак / делит левое число на правое. Результат обычного деления в Python имеет тип float.`,example:{src:`km = float(input())
print(km / 2)`,input:`5.0`,output:`2.5`},other:{src:`km = float(input())
print(km / 2)`,input:`7.5`,output:`3.75`},gap:`/`,notes:[`Введённую строку с точкой превращаем в дробное число.`,`Делим на 2 и показываем половину.`],partial:`d = ___(input())
print(d / 2)`,explain:[`Для текстовой записи дроби нужен float. int не примет «2.5».`,`Полученное число делится на два.`],action:`разделить`},{title:`Площадь прямоугольника`,rule:`Разложи плитки в несколько рядов. Число плиток в ряду умножь на число рядов. Так же вычисляется площадь по двум сторонам.`,example:{src:`rows = int(input())
cols = int(input())
print(rows * cols)`,input:`3
4`,output:`12`},other:{src:`rows = int(input())
cols = int(input())
print(rows * cols)`,input:`6
4`,output:`24`},gap:`*`,notes:[`Получаем число рядов.`,`Читаем количество плиток в ряду.`,`Перемножаем два целых.`],partial:`a = int(input())
b = ___(input())
print(a ___ b)`,explain:[`Сохраняем первую сторону числом.`,`Сохраняем вторую сторону числом.`,`Площадь равна произведению сторон.`],action:`площадь`},{title:`Печатаем чек`,rule:`Как кассир, сохрани название текстом, а цену и количество числами. Подсчитай стоимость до вывода.`,example:{src:`title = input()
cost = int(input())
count = int(input())
print(title, cost * count)`,input:`Мяч
5
3`,output:`Мяч 15`},other:{src:`title = input()
cost = int(input())
count = int(input())
print(title, cost * count)`,input:`Книга
5
3`,output:`Книга 15`},gap:`cost * count`,notes:[`Первый ответ — текст.`,`Второй — цена в целых единицах.`,`Третий — количество.`,`Сначала вычисляется стоимость, затем печатаются название и результат.`],partial:`item = input()
p = ___(input())
n = ___(input())
print(item, ___)`,explain:[`Название товара остаётся строкой.`,`Цену p превращаем в число.`,`Количество n тоже превращаем в число.`,`После названия через пробел показываем p, умноженное на n.`],action:`чек`}],Cn=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),wn=e(((e,t)=>{t.exports=Cn()})),z=wn();function Tn({cells:e,focus:t,caption:n}){let r=Math.max(1,e.length),i=340/r;return(0,z.jsxs)(`svg`,{className:`cqGraph`,viewBox:`0 0 360 112`,role:`img`,"aria-label":n+`. `+e.join(` → `),children:[r>1&&(0,z.jsxs)(`g`,{children:[(0,z.jsx)(`path`,{d:`M`+(10+i/2)+` 101H`+(350-i/2),stroke:`var(--line)`,strokeWidth:`2`,strokeDasharray:`4 4`}),e.map((e,t)=>(0,z.jsx)(`circle`,{cx:10+(t+.5)*i,cy:`101`,r:`3`,fill:`var(--line)`},t))]}),e.map((e,n)=>{let r=e.split(`
`),a=r.at(-1),o=r.length>1?r[0]:``;return(0,z.jsxs)(`g`,{transform:`translate(`+(10+n*i)+` 0)`,children:[(0,z.jsx)(`rect`,{x:`4`,y:`24`,width:i-8,height:`66`,rx:`11`,stroke:t===n?`var(--green)`:`var(--line)`,fill:t===n?`#22c55e19`:`var(--card)`,strokeWidth:`1.5`}),o&&(0,z.jsx)(`text`,{x:i/2,y:`44`,textAnchor:`middle`,fill:`var(--soft)`,fontSize:Math.min(11,(i-16)/Math.max(1,o.length)*1.6),children:o}),(0,z.jsx)(`text`,{className:`cqValue`,x:i/2,y:o?69:62,fontSize:Math.min(16,(i-18)/Math.max(1,a.length)*1.55),textAnchor:`middle`,fill:n===t?`var(--green)`:`var(--text)`,children:a})]},n+`-`+e)}),(0,z.jsxs)(`g`,{className:`cqCursor`,transform:`translate(`+(10+(t+.5)*i)+` 0)`,children:[(0,z.jsx)(`path`,{d:`M-5 9H5L0 16Z`,fill:`var(--green)`}),(0,z.jsx)(`circle`,{cy:`101`,r:`3`,fill:`var(--green)`})]})]})}for(var En=[`Как меняется значение`,[`points = 4`,`points = points + 3`,`print(points)`],[[0,`Создаём имя points и сохраняем число 4.`,[`points = 4`]],[1,`Сначала вычисляем правую часть со старым значением.`,[`4 + 3 = 7`]],[1,`Теперь заменяем значение слева.`,[`points = 7`]],[2,`Печать не меняет переменную.`,[`points = 7`,`вывод → 7`]]]],Dn=[`Ячейки и индексы`,[`a = ["чай", "сок", "вода"]`,`a[1] = "морс"`,`print(a[-1])`],[[0,`Первый индекс равен нулю.`,[`чай`,`сок`,`вода`],0],[1,`Индекс 1 указывает на вторую ячейку.`,[`чай`,`сок`,`вода`],1],[1,`Меняется только выделенная ячейка.`,[`чай`,`морс`,`вода`],1],[2,`Индекс −1 ведёт в конец. Вывод — вода.`,[`чай`,`морс`,`вода`],2]]],On=[`Как работает цикл`,[`total = 0`,`for i in range(1, 4):`,`    total = total + i`,`print(total)`],[[0,`До первого шага сумма равна нулю.`,[`total = 0`]],[1,`Начинаем с единицы.`,[`i = 1`,`total = 0`]],[2,`Первое сложение.`,[`i = 1`,`total = 0 + 1 = 1`]],[1,`Берём следующее число.`,[`i = 2`,`total = 1`]],[2,`Сохраняем новую сумму.`,[`i = 2`,`total = 1 + 2 = 3`]],[1,`Последнее значение перед границей 4.`,[`i = 3`,`total = 3`]],[2,`Последнее сложение.`,[`i = 3`,`total = 3 + 3 = 6`]],[3,`Четвёрка не входит в диапазон. Выходим из цикла.`,[`вывод → 6`]]]],kn=[`От аргументов до return`,[`def cost(price, count):`,`    return price * count`,`bill = cost(7, 3)`,`print(bill)`],[[0,`Объявляем функцию. Тело пока не выполняется.`,[`cost готова`]],[2,`Вызываем cost с двумя аргументами.`,[`7 → price`,`3 → count`]],[0,`Параметры получают значения по порядку.`,[`price = 7`,`count = 3`]],[1,`Вычисляем результат внутри функции.`,[`7 × 3 = 21`]],[2,`return передаёт 21 на место вызова. Локальные параметры больше не нужны.`,[`bill = 21`]],[3,`Значение выводится только сейчас.`,[`вывод → 21`]]]],An=[`Куда переходит выполнение`,[`try:`,`    n = int("три")`,`    print(n)`,`except ValueError:`,`    print("Нужны цифры")`,`print("Конец")`],[[0,`Входим в защищённый блок.`,[`try`]],[1,`Преобразование не удалось. Переменная n не создана.`,[`ValueError`]],[3,`Пропускаем print(n) и ищем подходящий обработчик.`,[`ValueError → except`]],[4,`Исключение обработано.`,[`вывод → Нужны цифры`]],[5,`Программа продолжает работу.`,[`вывод → Конец`]]]],jn=[`Как меняется словарь`,[`d = {"чай": 2}`,`d["чай"] = d["чай"] + 1`,`d["сок"] = 1`],[[0,`Добавили ключ и значение.`,[`чай → 2`]],[1,`Читаем текущее количество.`,[`чай → 2`,`2 + 1`]],[1,`Существующий ключ обновлён.`,[`чай → 3`]],[2,`Новый ключ добавляет отдельную запись.`,[`чай → 3`,`сок → 1`]]]],Mn=[`Объект и метод`,[`class Pet:`,`    def __init__(self,name):`,`        self.name=name`,`    def rename(self,x):`,`        self.name=x`,`a=Pet("Кит")`,`a.rename("Рыж")`],[[5,`Создаём отдельный экземпляр Pet.`,[`a → Pet`]],[1,`Python подставляет новый объект вместо self.`,[`self → a`,`name = Кит`]],[2,`Запоминаем имя в объекте.`,[`a.name = Кит`]],[6,`Метод получает объект и новое имя.`,[`self → a`,`x = Рыж`]],[4,`Ссылка остаётся той же, меняется поле.`,[`a.name = Рыж`]]]],Nn=[`Бинарный поиск числа 7`,[`a=[1,4,6,7,12,15]`,`lo=0`,`hi=len(a)-1`,`while lo<=hi:`,`    m=(lo+hi)//2`,`    if a[m]==7: break`,`    if a[m]<7: lo=m+1`,`    else: hi=m-1`],[]],Pn=[1,4,6,7,12,15],Fn=0,In=Pn.length-1;Fn<=In;){let e=Math.floor((Fn+In)/2),t=Pn.map((e,t)=>t<Fn||t>In?`×`:String(e));if(Nn[2].push([4,`Границы `+Fn+`…`+In+`. Середина имеет индекс `+e+`.`,t,e]),Pn[e]===7){Nn[2].push([5,`Нашли 7. Ответ — индекс `+e+`.`,t,e]);break}Pn[e]<7?(Fn=e+1,Nn[2].push([6,`Оставляем только правую часть.`,t,e])):(In=e-1,Nn[2].push([7,`Оставляем только левую часть.`,t,e]))}var Ln=[`Сортировка соседними обменами`,[`a=[4,2,3,1]`,`for end in range(3,0,-1):`,`    for i in range(end):`,`        if a[i]>a[i+1]:`,`            a[i],a[i+1]=a[i+1],a[i]`],[]],Rn=[4,2,3,1];for(let e=3;e>0;e--){for(let t=0;t<e;t++)Ln[2].push([3,`Сравниваем `+Rn[t]+` и `+Rn[t+1]+`.`,Rn.map(String),t]),Rn[t]>Rn[t+1]&&([Rn[t],Rn[t+1]]=[Rn[t+1],Rn[t]],Ln[2].push([4,`Больший элемент сместился вправо.`,Rn.map(String),t+1]));Ln[2].push([1,e===1?`Массив отсортирован.`:`Справа на своих местах уже `+(4-e)+`.`,Rn.map(String),e])}function zn(e){return[e?`Стек · последний выходит первым`:`Очередь · первый выходит первым`,[e?`a=[]`:`from collections import deque
a=deque()`,`a.append("А")`,`a.append("Б")`,`a.append("В")`,e?`x=a.pop()`:`x=a.popleft()`],[[0,`Пока пусто.`,[`∅`]],[1,`Добавляем А.`,[`А`]],[2,`Добавляем Б справа.`,[`А`,`Б`]],[3,e?`Снимаем последний справа.`:`Обслуживаем первого слева.`,[`А`,`Б`,`В`],e?2:0],[4,e?`Сняли В.`:`Вышел А.`,e?[`А`,`Б`]:[`Б`,`В`]]]]}var Bn=[`Стек вызовов`,[`def fact(n):`,`    if n==0: return 1`,`    return n*fact(n-1)`,`print(fact(3))`],[[3,`Начинаем с 3.`,[`fact(3)`]],[2,`Умножение ждёт ответа.`,[`3 ×`,`fact(2)`]],[2,`Спускаемся глубже.`,[`3 ×`,`2 ×`,`fact(1)`]],[1,`База останавливает спуск.`,[`3 ×`,`2 ×`,`1 ×`,`fact(0) = 1`]],[2,`Возвращаемся к n = 1.`,[`3 ×`,`2 ×`,`1`]],[2,`Возвращаемся к n = 2.`,[`3 ×`,`2`]],[3,`Печатаем результат.`,[`6`]]]];function Vn({id:e}){let[t,n]=(0,y.useState)(0),[r,i]=(0,y.useState)(!1),a={1:En,4:[`Цена покупки`,[`price = 6`,`n = 3`,`total = price * n`,`print(total)`],[[0,`Цена одной ручки`,[`price = 6`]],[1,`Берём три ручки.`,[`6`,`6`,`6`]],[2,`Умножаем цену на количество.`,[`6 × 3`,`18`]],[3,`Показываем итог.`,[`total → 18`]]]],5:[`Две ветки`,[`score = 7`,`if score >= 5:`,`    print("Прошёл")`,`else:`,`    print("Повтори")`],[[0,`Сохраняем число очков.`,[`score = 7`]],[1,`Проверяем, набрано ли хотя бы пять.`,[`7 ≥ 5`,`Да`]],[2,`Выполняется первая ветка. Вторая пропускается.`,[`Прошёл`,`Повтори`],0]]],6:On,10:Dn,11:jn,12:kn,13:An,16:Mn,17:e>=317&&e<=322?Bn:e>=307&&e<=310?zn(!1):e>=303&&e<=306?zn(!0):e>=295&&e<=302?Ln:e>=290&&e<=294?Nn:void 0}[en(e)];if(!a)return null;let[o,s,c]=a;en(e)===5&&r&&(s[0]=`score = 3`,c[0]=[0,`Сохраняем другое число.`,[`score = 3`]],c[1]=[1,`Условие ложно.`,[`3 ≥ 5`,`Нет`]],c[2]=[4,`Срабатывает только ветка else.`,[`Прошёл`,`Повтори`],1]);let[l,u,d,f]=c[t];return(0,z.jsxs)(`details`,{className:`panel`,children:[(0,z.jsxs)(`summary`,{children:[`По шагам · `,o]}),(0,z.jsxs)(`div`,{className:`stack mt-4`,children:[(0,z.jsx)(`pre`,{children:s.map((e,t)=>(0,z.jsxs)(`span`,{className:l===t?`traceLine activeLine`:`traceLine`,children:[l===t?`▶ `:`  `,e,`
`]},t))}),(0,z.jsxs)(`div`,{"aria-live":`polite`,className:`stack`,children:[en(e)===5&&(0,z.jsxs)(`button`,{className:`chip`,onClick:()=>{i(!r),n(0)},children:[`Поставить `,r?`7 очков`:`3 очка`]}),(0,z.jsx)(Tn,{cells:d.map((t,n)=>en(e)===10?`Индекс `+n+`
`+t:t),focus:f??d.length-1,caption:u}),(0,z.jsx)(`p`,{children:u})]}),(0,z.jsx)(`progress`,{value:t+1,max:c.length}),(0,z.jsxs)(`div`,{className:`between flex-wrap`,children:[(0,z.jsx)(`button`,{className:`link`,disabled:!t,onClick:()=>n(t-1),children:`Назад`}),(0,z.jsxs)(`b`,{children:[t+1,` / `,c.length]}),(0,z.jsx)(`button`,{className:`link`,onClick:()=>n((t+1)%c.length),children:t===c.length-1?`С начала`:`Следующий шаг`})]})]})]})}var Hn=[[{lines:[`print("Гол!")`],frames:[{line:0,to:``,refs:[],value:`Гол!`,read:[],memory:{},out:`Гол!`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Старт!")`],frames:[{line:0,to:``,refs:[],value:`Старт!`,read:[],memory:{},out:`Старт!`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print("Поехали")`],frames:[{line:0,to:``,refs:[],value:`Поехали`,read:[],memory:{},out:`Поехали`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Финиш")`],frames:[{line:0,to:``,refs:[],value:`Финиш`,read:[],memory:{},out:`Финиш`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print("Земля")`],frames:[{line:0,to:``,refs:[],value:`Земля`,read:[],memory:{},out:`Земля`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Солнце")`],frames:[{line:0,to:``,refs:[],value:`Солнце`,read:[],memory:{},out:`Солнце`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print(5)`,`print(4)`],frames:[{line:0,to:``,refs:[],value:`5`,read:[],memory:{},out:`5`,note:`На экране появится 5.`},{line:1,to:``,refs:[],value:`4`,read:[],memory:{},out:`5
4`,note:`На экране появится 4.`}]},{lines:[`print(6)`,`print(4)`],frames:[{line:0,to:``,refs:[],value:`6`,read:[],memory:{},out:`6`,note:`На экране появится 6.`},{line:1,to:``,refs:[],value:`4`,read:[],memory:{},out:`6
4`,note:`На экране появится 4.`}]}],[{lines:[`print("Мяч", "здесь")`],frames:[{line:0,to:``,refs:[],value:`Мяч здесь`,read:[],memory:{},out:`Мяч здесь`,note:`Показываем части через пробел. Получится «Мяч здесь».`}]},{lines:[`print("Мяч", "там")`],frames:[{line:0,to:``,refs:[],value:`Мяч там`,read:[],memory:{},out:`Мяч там`,note:`Показываем части через пробел. Получится «Мяч там».`}]}],[{lines:[`print("Ряд", 8)`],frames:[{line:0,to:``,refs:[],value:`Ряд 8`,read:[],memory:{},out:`Ряд 8`,note:`Показываем части через пробел. Получится «Ряд 8».`}]},{lines:[`print("Ряд", 12)`],frames:[{line:0,to:``,refs:[],value:`Ряд 12`,read:[],memory:{},out:`Ряд 12`,note:`Показываем части через пробел. Получится «Ряд 12».`}]}],[{lines:[`print("Есть!")`],frames:[{line:0,to:``,refs:[],value:`Есть!`,read:[],memory:{},out:`Есть!`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Да!")`],frames:[{line:0,to:``,refs:[],value:`Да!`,read:[],memory:{},out:`Да!`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print("Клуб 5")`],frames:[{line:0,to:``,refs:[],value:`Клуб 5`,read:[],memory:{},out:`Клуб 5`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Клуб 9")`],frames:[{line:0,to:``,refs:[],value:`Клуб 9`,read:[],memory:{},out:`Клуб 9`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print("Верх")`,`print()`,`print("Низ")`],frames:[{line:0,to:``,refs:[],value:`Верх`,read:[],memory:{},out:`Верх`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`},{line:1,to:``,refs:[],value:``,read:[],memory:{},out:`Верх
`,note:`В скобках пусто. Оставляем свободную строку.`},{line:2,to:``,refs:[],value:`Низ`,read:[],memory:{},out:`Верх

Низ`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("Шапка")`,`print()`,`print("Низ")`],frames:[{line:0,to:``,refs:[],value:`Шапка`,read:[],memory:{},out:`Шапка`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`},{line:1,to:``,refs:[],value:``,read:[],memory:{},out:`Шапка
`,note:`В скобках пусто. Оставляем свободную строку.`},{line:2,to:``,refs:[],value:`Низ`,read:[],memory:{},out:`Шапка

Низ`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`print("Юг")`,`print("Ряд", 4)`],frames:[{line:0,to:``,refs:[],value:`Юг`,read:[],memory:{},out:`Юг`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`},{line:1,to:``,refs:[],value:`Ряд 4`,read:[],memory:{},out:`Юг
Ряд 4`,note:`Показываем части через пробел. Получится «Ряд 4».`}]},{lines:[`print("Юг")`,`print("Ряд", 6)`],frames:[{line:0,to:``,refs:[],value:`Юг`,read:[],memory:{},out:`Юг`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`},{line:1,to:``,refs:[],value:`Ряд 6`,read:[],memory:{},out:`Юг
Ряд 6`,note:`Показываем части через пробел. Получится «Ряд 6».`}]}],[{lines:[`city = "Тула"`,`print(city)`],frames:[{line:0,to:`city`,refs:[],value:`"Тула"`,read:[],memory:{city:`"Тула"`},out:``,note:`Кладём "Тула" в ячейку с именем city. Экран пока пуст.`},{line:1,to:``,refs:[`city`],value:`Тула`,read:[],memory:{city:`"Тула"`},out:`Тула`,note:`Кавычек нет. Заглядываем в city и показываем Тула.`}]},{lines:[`city = "Омск"`,`print(city)`],frames:[{line:0,to:`city`,refs:[],value:`"Омск"`,read:[],memory:{city:`"Омск"`},out:``,note:`Кладём "Омск" в ячейку с именем city. Экран пока пуст.`},{line:1,to:``,refs:[`city`],value:`Омск`,read:[],memory:{city:`"Омск"`},out:`Омск`,note:`Кавычек нет. Заглядываем в city и показываем Омск.`}]},{lines:[`city = "Тула"`,`print("city")`],frames:[{line:0,to:`city`,refs:[],value:`"Тула"`,read:[],memory:{city:`"Тула"`},out:``,note:`Кладём "Тула" в ячейку с именем city. Экран пока пуст.`},{line:1,to:``,refs:[],value:`city`,read:[],memory:{city:`"Тула"`},out:`city`,note:`Есть кавычки. Печатаем само слово city. В ячейку даже не заглядываем.`}]},{lines:[`city = "Омск"`,`print("city")`],frames:[{line:0,to:`city`,refs:[],value:`"Омск"`,read:[],memory:{city:`"Омск"`},out:``,note:`Кладём "Омск" в ячейку с именем city. Экран пока пуст.`},{line:1,to:``,refs:[],value:`city`,read:[],memory:{city:`"Омск"`},out:`city`,note:`Есть кавычки. Печатаем само слово city. В ячейку даже не заглядываем.`}]}],[{lines:[`score = 8`,`print(score)`],frames:[{line:0,to:`score`,refs:[],value:`8`,read:[],memory:{score:`8`},out:``,note:`Кладём 8 в ячейку с именем score. Экран пока пуст.`},{line:1,to:``,refs:[`score`],value:`8`,read:[],memory:{score:`8`},out:`8`,note:`Кавычек нет. Заглядываем в score и показываем 8.`}]},{lines:[`score = 20`,`print(score)`],frames:[{line:0,to:`score`,refs:[],value:`20`,read:[],memory:{score:`20`},out:``,note:`Кладём 20 в ячейку с именем score. Экран пока пуст.`},{line:1,to:``,refs:[`score`],value:`20`,read:[],memory:{score:`20`},out:`20`,note:`Кавычек нет. Заглядываем в score и показываем 20.`}]}],[{lines:[`pet = "Кит"`,`print(pet)`],frames:[{line:0,to:`pet`,refs:[],value:`"Кит"`,read:[],memory:{pet:`"Кит"`},out:``,note:`Кладём "Кит" в ячейку с именем pet. Экран пока пуст.`},{line:1,to:``,refs:[`pet`],value:`Кит`,read:[],memory:{pet:`"Кит"`},out:`Кит`,note:`Кавычек нет. Заглядываем в pet и показываем Кит.`}]},{lines:[`pet = "Барс"`,`print(pet)`],frames:[{line:0,to:`pet`,refs:[],value:`"Барс"`,read:[],memory:{pet:`"Барс"`},out:``,note:`Кладём "Барс" в ячейку с именем pet. Экран пока пуст.`},{line:1,to:``,refs:[`pet`],value:`Барс`,read:[],memory:{pet:`"Барс"`},out:`Барс`,note:`Кавычек нет. Заглядываем в pet и показываем Барс.`}]}],[{lines:[`step = 4`,`step = step + 1`,`print(step)`],frames:[{line:0,to:`step`,refs:[],value:`4`,read:[],memory:{step:`4`},out:``,note:`Кладём 4 в ячейку с именем step. Экран пока пуст.`},{line:1,to:`step`,refs:[`step`],value:`5`,read:[],memory:{step:`5`},out:``,note:`У step было 4. Теперь там 5.`},{line:2,to:``,refs:[`step`],value:`5`,read:[],memory:{step:`5`},out:`5`,note:`Кавычек нет. Заглядываем в step и показываем 5.`}]},{lines:[`step = 7`,`step = step + 1`,`print(step)`],frames:[{line:0,to:`step`,refs:[],value:`7`,read:[],memory:{step:`7`},out:``,note:`Кладём 7 в ячейку с именем step. Экран пока пуст.`},{line:1,to:`step`,refs:[`step`],value:`8`,read:[],memory:{step:`8`},out:``,note:`У step было 7. Теперь там 8.`},{line:2,to:``,refs:[`step`],value:`8`,read:[],memory:{step:`8`},out:`8`,note:`Кавычек нет. Заглядываем в step и показываем 8.`}]}],[{lines:[`n = 2`,`n = 6`,`print(n)`],frames:[{line:0,to:`n`,refs:[],value:`2`,read:[],memory:{n:`2`},out:``,note:`Кладём 2 в ячейку с именем n. Экран пока пуст.`},{line:1,to:`n`,refs:[],value:`6`,read:[],memory:{n:`6`},out:``,note:`У n было 2. Теперь там 6.`},{line:2,to:``,refs:[`n`],value:`6`,read:[],memory:{n:`6`},out:`6`,note:`Кавычек нет. Заглядываем в n и показываем 6.`}]},{lines:[`n = 2`,`n = 8`,`print(n)`],frames:[{line:0,to:`n`,refs:[],value:`2`,read:[],memory:{n:`2`},out:``,note:`Кладём 2 в ячейку с именем n. Экран пока пуст.`},{line:1,to:`n`,refs:[],value:`8`,read:[],memory:{n:`8`},out:``,note:`У n было 2. Теперь там 8.`},{line:2,to:``,refs:[`n`],value:`8`,read:[],memory:{n:`8`},out:`8`,note:`Кавычек нет. Заглядываем в n и показываем 8.`}]}],[{lines:[`gold = 3`,`gold = gold + 2`,`print(gold)`],frames:[{line:0,to:`gold`,refs:[],value:`3`,read:[],memory:{gold:`3`},out:``,note:`Кладём 3 в ячейку с именем gold. Экран пока пуст.`},{line:1,to:`gold`,refs:[`gold`],value:`5`,read:[],memory:{gold:`5`},out:``,note:`У gold было 3. Теперь там 5.`},{line:2,to:``,refs:[`gold`],value:`5`,read:[],memory:{gold:`5`},out:`5`,note:`Кавычек нет. Заглядываем в gold и показываем 5.`}]},{lines:[`gold = 3`,`gold = gold + 6`,`print(gold)`],frames:[{line:0,to:`gold`,refs:[],value:`3`,read:[],memory:{gold:`3`},out:``,note:`Кладём 3 в ячейку с именем gold. Экран пока пуст.`},{line:1,to:`gold`,refs:[`gold`],value:`9`,read:[],memory:{gold:`9`},out:``,note:`У gold было 3. Теперь там 9.`},{line:2,to:``,refs:[`gold`],value:`9`,read:[],memory:{gold:`9`},out:`9`,note:`Кавычек нет. Заглядываем в gold и показываем 9.`}]}],[{lines:[`player = "Лев"`,`print(player)`],frames:[{line:0,to:`player`,refs:[],value:`"Лев"`,read:[],memory:{player:`"Лев"`},out:``,note:`Кладём "Лев" в ячейку с именем player. Экран пока пуст.`},{line:1,to:``,refs:[`player`],value:`Лев`,read:[],memory:{player:`"Лев"`},out:`Лев`,note:`Кавычек нет. Заглядываем в player и показываем Лев.`}]},{lines:[`player = "Мира"`,`print(player)`],frames:[{line:0,to:`player`,refs:[],value:`"Мира"`,read:[],memory:{player:`"Мира"`},out:``,note:`Кладём "Мира" в ячейку с именем player. Экран пока пуст.`},{line:1,to:``,refs:[`player`],value:`Мира`,read:[],memory:{player:`"Мира"`},out:`Мира`,note:`Кавычек нет. Заглядываем в player и показываем Мира.`}]},{lines:[`player = "Лев"`,`print("player")`],frames:[{line:0,to:`player`,refs:[],value:`"Лев"`,read:[],memory:{player:`"Лев"`},out:``,note:`Кладём "Лев" в ячейку с именем player. Экран пока пуст.`},{line:1,to:``,refs:[],value:`player`,read:[],memory:{player:`"Лев"`},out:`player`,note:`Есть кавычки. Печатаем само слово player. В ячейку даже не заглядываем.`}]},{lines:[`player = "Мира"`,`print("player")`],frames:[{line:0,to:`player`,refs:[],value:`"Мира"`,read:[],memory:{player:`"Мира"`},out:``,note:`Кладём "Мира" в ячейку с именем player. Экран пока пуст.`},{line:1,to:``,refs:[],value:`player`,read:[],memory:{player:`"Мира"`},out:`player`,note:`Есть кавычки. Печатаем само слово player. В ячейку даже не заглядываем.`}]}],[{lines:[`a = 3`,`saved = a`,`a = 6`,`print(saved, a)`],frames:[{line:0,to:`a`,refs:[],value:`3`,read:[],memory:{a:`3`},out:``,note:`Кладём 3 в ячейку с именем a. Экран пока пуст.`},{line:1,to:`saved`,refs:[`a`],value:`3`,read:[],memory:{a:`3`,saved:`3`},out:``,note:`Берём a = 3. Результат 3 запоминаем в saved.`},{line:2,to:`a`,refs:[],value:`6`,read:[],memory:{a:`6`,saved:`3`},out:``,note:`У a было 3. Теперь там 6.`},{line:3,to:``,refs:[`saved`,`a`],value:`3 6`,read:[],memory:{a:`6`,saved:`3`},out:`3 6`,note:`Показываем части через пробел. Получится «3 6».`}]},{lines:[`a = 3`,`saved = a`,`a = 9`,`print(saved, a)`],frames:[{line:0,to:`a`,refs:[],value:`3`,read:[],memory:{a:`3`},out:``,note:`Кладём 3 в ячейку с именем a. Экран пока пуст.`},{line:1,to:`saved`,refs:[`a`],value:`3`,read:[],memory:{a:`3`,saved:`3`},out:``,note:`Берём a = 3. Результат 3 запоминаем в saved.`},{line:2,to:`a`,refs:[],value:`9`,read:[],memory:{a:`9`,saved:`3`},out:``,note:`У a было 3. Теперь там 9.`},{line:3,to:``,refs:[`saved`,`a`],value:`3 9`,read:[],memory:{a:`9`,saved:`3`},out:`3 9`,note:`Показываем части через пробел. Получится «3 9».`}]}],[{lines:[`bags = 2`,`size = 3`,`all_fruit = bags * size`,`print(all_fruit)`],frames:[{line:0,to:`bags`,refs:[],value:`2`,read:[],memory:{bags:`2`},out:``,note:`Кладём 2 в ячейку с именем bags. Экран пока пуст.`},{line:1,to:`size`,refs:[],value:`3`,read:[],memory:{bags:`2`,size:`3`},out:``,note:`Кладём 3 в ячейку с именем size. Экран пока пуст.`},{line:2,to:`all_fruit`,refs:[`bags`,`size`],value:`6`,read:[],memory:{bags:`2`,size:`3`,all_fruit:`6`},out:``,note:`Берём bags = 2, size = 3. Результат 6 запоминаем в all_fruit.`},{line:3,to:``,refs:[`all_fruit`],value:`6`,read:[],memory:{bags:`2`,size:`3`,all_fruit:`6`},out:`6`,note:`Кавычек нет. Заглядываем в all_fruit и показываем 6.`}]},{lines:[`bags = 4`,`size = 3`,`all_fruit = bags * size`,`print(all_fruit)`],frames:[{line:0,to:`bags`,refs:[],value:`4`,read:[],memory:{bags:`4`},out:``,note:`Кладём 4 в ячейку с именем bags. Экран пока пуст.`},{line:1,to:`size`,refs:[],value:`3`,read:[],memory:{bags:`4`,size:`3`},out:``,note:`Кладём 3 в ячейку с именем size. Экран пока пуст.`},{line:2,to:`all_fruit`,refs:[`bags`,`size`],value:`12`,read:[],memory:{bags:`4`,size:`3`,all_fruit:`12`},out:``,note:`Берём bags = 4, size = 3. Результат 12 запоминаем в all_fruit.`},{line:3,to:``,refs:[`all_fruit`],value:`12`,read:[],memory:{bags:`4`,size:`3`,all_fruit:`12`},out:`12`,note:`Кавычек нет. Заглядываем в all_fruit и показываем 12.`}]}],[{lines:[`club = "Маяк"`,`score = 7`,`print(club, score)`],frames:[{line:0,to:`club`,refs:[],value:`"Маяк"`,read:[],memory:{club:`"Маяк"`},out:``,note:`Кладём "Маяк" в ячейку с именем club. Экран пока пуст.`},{line:1,to:`score`,refs:[],value:`7`,read:[],memory:{club:`"Маяк"`,score:`7`},out:``,note:`Кладём 7 в ячейку с именем score. Экран пока пуст.`},{line:2,to:``,refs:[`club`,`score`],value:`Маяк 7`,read:[],memory:{club:`"Маяк"`,score:`7`},out:`Маяк 7`,note:`Показываем части через пробел. Получится «Маяк 7».`}]},{lines:[`club = "Маяк"`,`score = 10`,`print(club, score)`],frames:[{line:0,to:`club`,refs:[],value:`"Маяк"`,read:[],memory:{club:`"Маяк"`},out:``,note:`Кладём "Маяк" в ячейку с именем club. Экран пока пуст.`},{line:1,to:`score`,refs:[],value:`10`,read:[],memory:{club:`"Маяк"`,score:`10`},out:``,note:`Кладём 10 в ячейку с именем score. Экран пока пуст.`},{line:2,to:``,refs:[`club`,`score`],value:`Маяк 10`,read:[],memory:{club:`"Маяк"`,score:`10`},out:`Маяк 10`,note:`Показываем части через пробел. Получится «Маяк 10».`}]}],[{lines:[`print("70")`],frames:[{line:0,to:``,refs:[],value:`70`,read:[],memory:{},out:`70`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]},{lines:[`print("41")`],frames:[{line:0,to:``,refs:[],value:`41`,read:[],memory:{},out:`41`,note:`Показываем только то, что между кавычками. Сами кавычки остаются в коде.`}]}],[{lines:[`n = int("8")`,`print(n + 1)`],frames:[{line:0,to:`n`,refs:[],value:`8`,read:[],memory:{n:`8`},out:``,note:`Кладём 8 в ячейку с именем n. Экран пока пуст.`},{line:1,to:``,refs:[`n`],value:`9`,read:[],memory:{n:`8`},out:`9`,note:`8 + 1 → 9. Показываем результат.`}]},{lines:[`n = int("12")`,`print(n + 1)`],frames:[{line:0,to:`n`,refs:[],value:`12`,read:[],memory:{n:`12`},out:``,note:`Кладём 12 в ячейку с именем n. Экран пока пуст.`},{line:1,to:``,refs:[`n`],value:`13`,read:[],memory:{n:`12`},out:`13`,note:`12 + 1 → 13. Показываем результат.`}]}],[{lines:[`weight = 1.5`,`print(weight)`],frames:[{line:0,to:`weight`,refs:[],value:`1.5`,read:[],memory:{weight:`1.5`},out:``,note:`Кладём 1.5 в ячейку с именем weight. Экран пока пуст.`},{line:1,to:``,refs:[`weight`],value:`1.5`,read:[],memory:{weight:`1.5`},out:`1.5`,note:`Кавычек нет. Заглядываем в weight и показываем 1.5.`}]},{lines:[`weight = 3.5`,`print(weight)`],frames:[{line:0,to:`weight`,refs:[],value:`3.5`,read:[],memory:{weight:`3.5`},out:``,note:`Кладём 3.5 в ячейку с именем weight. Экран пока пуст.`},{line:1,to:``,refs:[`weight`],value:`3.5`,read:[],memory:{weight:`3.5`},out:`3.5`,note:`Кавычек нет. Заглядываем в weight и показываем 3.5.`}]}],[{lines:[`print("4" + "5")`],frames:[{line:0,to:``,refs:[],value:`45`,read:[],memory:{},out:`45`,note:`"4" + "5" → 45. Показываем результат.`}]},{lines:[`print("4" + "1")`],frames:[{line:0,to:``,refs:[],value:`41`,read:[],memory:{},out:`41`,note:`"4" + "1" → 41. Показываем результат.`}]}],[{lines:[`online = False`,`print(online)`],frames:[{line:0,to:`online`,refs:[],value:`False`,read:[],memory:{online:`False`},out:``,note:`Кладём False в ячейку с именем online. Экран пока пуст.`},{line:1,to:``,refs:[`online`],value:`False`,read:[],memory:{online:`False`},out:`False`,note:`Кавычек нет. Заглядываем в online и показываем False.`}]},{lines:[`online = True`,`print(online)`],frames:[{line:0,to:`online`,refs:[],value:`True`,read:[],memory:{online:`True`},out:``,note:`Кладём True в ячейку с именем online. Экран пока пуст.`},{line:1,to:``,refs:[`online`],value:`True`,read:[],memory:{online:`True`},out:`True`,note:`Кавычек нет. Заглядываем в online и показываем True.`}]}],[{lines:[`s = "6"`,`n = int(s)`,`print(n + 1)`],frames:[{line:0,to:`s`,refs:[],value:`"6"`,read:[],memory:{s:`"6"`},out:``,note:`Кладём "6" в ячейку с именем s. Экран пока пуст.`},{line:1,to:`n`,refs:[`s`],value:`6`,read:[],memory:{s:`"6"`,n:`6`},out:``,note:`Берём s = "6". Результат 6 запоминаем в n.`},{line:2,to:``,refs:[`n`],value:`7`,read:[],memory:{s:`"6"`,n:`6`},out:`7`,note:`6 + 1 → 7. Показываем результат.`}]},{lines:[`s = "8"`,`n = int(s)`,`print(n + 1)`],frames:[{line:0,to:`s`,refs:[],value:`"8"`,read:[],memory:{s:`"8"`},out:``,note:`Кладём "8" в ячейку с именем s. Экран пока пуст.`},{line:1,to:`n`,refs:[`s`],value:`8`,read:[],memory:{s:`"8"`,n:`8`},out:``,note:`Берём s = "8". Результат 8 запоминаем в n.`},{line:2,to:``,refs:[`n`],value:`9`,read:[],memory:{s:`"8"`,n:`8`},out:`9`,note:`8 + 1 → 9. Показываем результат.`}]}],[{lines:[`n = 4`,`print("Дом-" + str(n))`],frames:[{line:0,to:`n`,refs:[],value:`4`,read:[],memory:{n:`4`},out:``,note:`Кладём 4 в ячейку с именем n. Экран пока пуст.`},{line:1,to:``,refs:[`n`],value:`Дом-4`,read:[],memory:{n:`4`},out:`Дом-4`,note:`"Дом-" + "4" → Дом-4. Показываем результат.`}]},{lines:[`n = 10`,`print("Дом-" + str(n))`],frames:[{line:0,to:`n`,refs:[],value:`10`,read:[],memory:{n:`10`},out:``,note:`Кладём 10 в ячейку с именем n. Экран пока пуст.`},{line:1,to:``,refs:[`n`],value:`Дом-10`,read:[],memory:{n:`10`},out:`Дом-10`,note:`"Дом-" + "10" → Дом-10. Показываем результат.`}]}],[{lines:[`kg = float("1.5")`,`print(kg * 2)`],frames:[{line:0,to:`kg`,refs:[],value:`1.5`,read:[],memory:{kg:`1.5`},out:``,note:`Кладём 1.5 в ячейку с именем kg. Экран пока пуст.`},{line:1,to:``,refs:[`kg`],value:`3.0`,read:[],memory:{kg:`1.5`},out:`3.0`,note:`1.5 × 2 → 3.0. Показываем результат.`}]},{lines:[`kg = float("2.5")`,`print(kg * 2)`],frames:[{line:0,to:`kg`,refs:[],value:`2.5`,read:[],memory:{kg:`2.5`},out:``,note:`Кладём 2.5 в ячейку с именем kg. Экран пока пуст.`},{line:1,to:``,refs:[`kg`],value:`5.0`,read:[],memory:{kg:`2.5`},out:`5.0`,note:`2.5 × 2 → 5.0. Показываем результат.`}]}],[{lines:[`print(type(True))`],frames:[{line:0,to:``,refs:[],value:`<class 'bool'>`,read:[],memory:{},out:`<class 'bool'>`,note:`На экране появится <class 'bool'>.`}]},{lines:[`print(type(5))`],frames:[{line:0,to:``,refs:[],value:`<class 'int'>`,read:[],memory:{},out:`<class 'int'>`,note:`На экране появится <class 'int'>.`}]}],[{lines:[`count = 2`,`cost = 2.5`,`print(count * cost)`],frames:[{line:0,to:`count`,refs:[],value:`2`,read:[],memory:{count:`2`},out:``,note:`Кладём 2 в ячейку с именем count. Экран пока пуст.`},{line:1,to:`cost`,refs:[],value:`2.5`,read:[],memory:{count:`2`,cost:`2.5`},out:``,note:`Кладём 2.5 в ячейку с именем cost. Экран пока пуст.`},{line:2,to:``,refs:[`count`,`cost`],value:`5.0`,read:[],memory:{count:`2`,cost:`2.5`},out:`5.0`,note:`2 × 2.5 → 5.0. Показываем результат.`}]},{lines:[`count = 3`,`cost = 2.5`,`print(count * cost)`],frames:[{line:0,to:`count`,refs:[],value:`3`,read:[],memory:{count:`3`},out:``,note:`Кладём 3 в ячейку с именем count. Экран пока пуст.`},{line:1,to:`cost`,refs:[],value:`2.5`,read:[],memory:{count:`3`,cost:`2.5`},out:``,note:`Кладём 2.5 в ячейку с именем cost. Экран пока пуст.`},{line:2,to:``,refs:[`count`,`cost`],value:`7.5`,read:[],memory:{count:`3`,cost:`2.5`},out:`7.5`,note:`3 × 2.5 → 7.5. Показываем результат.`}]}],[{lines:[`x = input()`,`print(x + "!")`],frames:[{line:0,to:`x`,refs:[],value:`"7"`,read:[`7`],memory:{x:`"7"`},out:``,note:`Из ввода берём "7". Запоминаем в x.`},{line:1,to:``,refs:[`x`],value:`7!`,read:[],memory:{x:`"7"`},out:`7!`,note:`"7" + "!" → 7!. Показываем результат.`}]},{lines:[`x = input()`,`print(x + "!")`],frames:[{line:0,to:`x`,refs:[],value:`"12"`,read:[`12`],memory:{x:`"12"`},out:``,note:`Из ввода берём "12". Запоминаем в x.`},{line:1,to:``,refs:[`x`],value:`12!`,read:[],memory:{x:`"12"`},out:`12!`,note:`"12" + "!" → 12!. Показываем результат.`}]}],[{lines:[`msg = input()`,`print(msg)`],frames:[{line:0,to:`msg`,refs:[],value:`"Алло"`,read:[`Алло`],memory:{msg:`"Алло"`},out:``,note:`Из ввода берём "Алло". Запоминаем в msg.`},{line:1,to:``,refs:[`msg`],value:`Алло`,read:[],memory:{msg:`"Алло"`},out:`Алло`,note:`Кавычек нет. Заглядываем в msg и показываем Алло.`}]},{lines:[`msg = input()`,`print(msg)`],frames:[{line:0,to:`msg`,refs:[],value:`"Салют"`,read:[`Салют`],memory:{msg:`"Салют"`},out:``,note:`Из ввода берём "Салют". Запоминаем в msg.`},{line:1,to:``,refs:[`msg`],value:`Салют`,read:[],memory:{msg:`"Салют"`},out:`Салют`,note:`Кавычек нет. Заглядываем в msg и показываем Салют.`}]}],[{lines:[`guest = input()`,`print("Пока,", guest)`],frames:[{line:0,to:`guest`,refs:[],value:`"Ира"`,read:[`Ира`],memory:{guest:`"Ира"`},out:``,note:`Из ввода берём "Ира". Запоминаем в guest.`},{line:1,to:``,refs:[`guest`],value:`Пока, Ира`,read:[],memory:{guest:`"Ира"`},out:`Пока, Ира`,note:`Показываем части через пробел. Получится «Пока, Ира».`}]},{lines:[`guest = input()`,`print("Пока,", guest)`],frames:[{line:0,to:`guest`,refs:[],value:`"Миша"`,read:[`Миша`],memory:{guest:`"Миша"`},out:``,note:`Из ввода берём "Миша". Запоминаем в guest.`},{line:1,to:``,refs:[`guest`],value:`Пока, Миша`,read:[],memory:{guest:`"Миша"`},out:`Пока, Миша`,note:`Показываем части через пробел. Получится «Пока, Миша».`}]}],[{lines:[`n = int(input())`,`print(n + 2)`],frames:[{line:0,to:`n`,refs:[],value:`10`,read:[`10`],memory:{n:`10`},out:``,note:`Из ввода берём "10". Превращаем текст в число. Запоминаем в n.`},{line:1,to:``,refs:[`n`],value:`12`,read:[],memory:{n:`10`},out:`12`,note:`10 + 2 → 12. Показываем результат.`}]},{lines:[`n = int(input())`,`print(n + 2)`],frames:[{line:0,to:`n`,refs:[],value:`15`,read:[`15`],memory:{n:`15`},out:``,note:`Из ввода берём "15". Превращаем текст в число. Запоминаем в n.`},{line:1,to:``,refs:[`n`],value:`17`,read:[],memory:{n:`15`},out:`17`,note:`15 + 2 → 17. Показываем результат.`}]}],[{lines:[`first = input()`,`last = input()`,`print(last, first)`],frames:[{line:0,to:`first`,refs:[],value:`"Аня"`,read:[`Аня`],memory:{first:`"Аня"`},out:``,note:`Из ввода берём "Аня". Запоминаем в first.`},{line:1,to:`last`,refs:[],value:`"Мир"`,read:[`Мир`],memory:{first:`"Аня"`,last:`"Мир"`},out:``,note:`Из ввода берём "Мир". Запоминаем в last.`},{line:2,to:``,refs:[`last`,`first`],value:`Мир Аня`,read:[],memory:{first:`"Аня"`,last:`"Мир"`},out:`Мир Аня`,note:`Показываем части через пробел. Получится «Мир Аня».`}]},{lines:[`first = input()`,`last = input()`,`print(last, first)`],frames:[{line:0,to:`first`,refs:[],value:`"Лев"`,read:[`Лев`],memory:{first:`"Лев"`},out:``,note:`Из ввода берём "Лев". Запоминаем в first.`},{line:1,to:`last`,refs:[],value:`"Мир"`,read:[`Мир`],memory:{first:`"Лев"`,last:`"Мир"`},out:``,note:`Из ввода берём "Мир". Запоминаем в last.`},{line:2,to:``,refs:[`last`,`first`],value:`Мир Лев`,read:[],memory:{first:`"Лев"`,last:`"Мир"`},out:`Мир Лев`,note:`Показываем части через пробел. Получится «Мир Лев».`}]}],[{lines:[`n = int(input())`,`print(n * 2)`],frames:[{line:0,to:`n`,refs:[],value:`6`,read:[`6`],memory:{n:`6`},out:``,note:`Из ввода берём "6". Превращаем текст в число. Запоминаем в n.`},{line:1,to:``,refs:[`n`],value:`12`,read:[],memory:{n:`6`},out:`12`,note:`6 × 2 → 12. Показываем результат.`}]},{lines:[`n = int(input())`,`print(n * 2)`],frames:[{line:0,to:`n`,refs:[],value:`9`,read:[`9`],memory:{n:`9`},out:``,note:`Из ввода берём "9". Превращаем текст в число. Запоминаем в n.`},{line:1,to:``,refs:[`n`],value:`18`,read:[],memory:{n:`9`},out:`18`,note:`9 × 2 → 18. Показываем результат.`}]}],[{lines:[`x = int(input())`,`y = int(input())`,`print(x + y)`],frames:[{line:0,to:`x`,refs:[],value:`5`,read:[`5`],memory:{x:`5`},out:``,note:`Из ввода берём "5". Превращаем текст в число. Запоминаем в x.`},{line:1,to:`y`,refs:[],value:`3`,read:[`3`],memory:{x:`5`,y:`3`},out:``,note:`Из ввода берём "3". Превращаем текст в число. Запоминаем в y.`},{line:2,to:``,refs:[`x`,`y`],value:`8`,read:[],memory:{x:`5`,y:`3`},out:`8`,note:`5 + 3 → 8. Показываем результат.`}]},{lines:[`x = int(input())`,`y = int(input())`,`print(x + y)`],frames:[{line:0,to:`x`,refs:[],value:`10`,read:[`10`],memory:{x:`10`},out:``,note:`Из ввода берём "10". Превращаем текст в число. Запоминаем в x.`},{line:1,to:`y`,refs:[],value:`3`,read:[`3`],memory:{x:`10`,y:`3`},out:``,note:`Из ввода берём "3". Превращаем текст в число. Запоминаем в y.`},{line:2,to:``,refs:[`x`,`y`],value:`13`,read:[],memory:{x:`10`,y:`3`},out:`13`,note:`10 + 3 → 13. Показываем результат.`}]}],[{lines:[`km = float(input())`,`print(km / 2)`],frames:[{line:0,to:`km`,refs:[],value:`5.0`,read:[`5.0`],memory:{km:`5.0`},out:``,note:`Из ввода берём "5.0". Превращаем текст в число. Запоминаем в km.`},{line:1,to:``,refs:[`km`],value:`2.5`,read:[],memory:{km:`5.0`},out:`2.5`,note:`5.0 ÷ 2 → 2.5. Показываем результат.`}]},{lines:[`km = float(input())`,`print(km / 2)`],frames:[{line:0,to:`km`,refs:[],value:`7.5`,read:[`7.5`],memory:{km:`7.5`},out:``,note:`Из ввода берём "7.5". Превращаем текст в число. Запоминаем в km.`},{line:1,to:``,refs:[`km`],value:`3.75`,read:[],memory:{km:`7.5`},out:`3.75`,note:`7.5 ÷ 2 → 3.75. Показываем результат.`}]}],[{lines:[`rows = int(input())`,`cols = int(input())`,`print(rows * cols)`],frames:[{line:0,to:`rows`,refs:[],value:`3`,read:[`3`],memory:{rows:`3`},out:``,note:`Из ввода берём "3". Превращаем текст в число. Запоминаем в rows.`},{line:1,to:`cols`,refs:[],value:`4`,read:[`4`],memory:{rows:`3`,cols:`4`},out:``,note:`Из ввода берём "4". Превращаем текст в число. Запоминаем в cols.`},{line:2,to:``,refs:[`rows`,`cols`],value:`12`,read:[],memory:{rows:`3`,cols:`4`},out:`12`,note:`3 × 4 → 12. Показываем результат.`}]},{lines:[`rows = int(input())`,`cols = int(input())`,`print(rows * cols)`],frames:[{line:0,to:`rows`,refs:[],value:`6`,read:[`6`],memory:{rows:`6`},out:``,note:`Из ввода берём "6". Превращаем текст в число. Запоминаем в rows.`},{line:1,to:`cols`,refs:[],value:`4`,read:[`4`],memory:{rows:`6`,cols:`4`},out:``,note:`Из ввода берём "4". Превращаем текст в число. Запоминаем в cols.`},{line:2,to:``,refs:[`rows`,`cols`],value:`24`,read:[],memory:{rows:`6`,cols:`4`},out:`24`,note:`6 × 4 → 24. Показываем результат.`}]}],[{lines:[`title = input()`,`cost = int(input())`,`count = int(input())`,`print(title, cost * count)`],frames:[{line:0,to:`title`,refs:[],value:`"Мяч"`,read:[`Мяч`],memory:{title:`"Мяч"`},out:``,note:`Из ввода берём "Мяч". Запоминаем в title.`},{line:1,to:`cost`,refs:[],value:`5`,read:[`5`],memory:{title:`"Мяч"`,cost:`5`},out:``,note:`Из ввода берём "5". Превращаем текст в число. Запоминаем в cost.`},{line:2,to:`count`,refs:[],value:`3`,read:[`3`],memory:{title:`"Мяч"`,cost:`5`,count:`3`},out:``,note:`Из ввода берём "3". Превращаем текст в число. Запоминаем в count.`},{line:3,to:``,refs:[`title`,`cost`,`count`],value:`Мяч 15`,read:[],memory:{title:`"Мяч"`,cost:`5`,count:`3`},out:`Мяч 15`,note:`Показываем части через пробел. Получится «Мяч 15».`}]},{lines:[`title = input()`,`cost = int(input())`,`count = int(input())`,`print(title, cost * count)`],frames:[{line:0,to:`title`,refs:[],value:`"Книга"`,read:[`Книга`],memory:{title:`"Книга"`},out:``,note:`Из ввода берём "Книга". Запоминаем в title.`},{line:1,to:`cost`,refs:[],value:`5`,read:[`5`],memory:{title:`"Книга"`,cost:`5`},out:``,note:`Из ввода берём "5". Превращаем текст в число. Запоминаем в cost.`},{line:2,to:`count`,refs:[],value:`3`,read:[`3`],memory:{title:`"Книга"`,cost:`5`,count:`3`},out:``,note:`Из ввода берём "3". Превращаем текст в число. Запоминаем в count.`},{line:3,to:``,refs:[`title`,`cost`,`count`],value:`Книга 15`,read:[],memory:{title:`"Книга"`,cost:`5`,count:`3`},out:`Книга 15`,note:`Показываем части через пробел. Получится «Книга 15».`}]}]],Un=(e,t)=>Math.min(16,t/(Math.max(1,e.length)*.64));function Wn({id:e}){let t=Hn[e],n=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,[r,i]=(0,y.useState)(0),[a,o]=(0,y.useState)(0),[s,c]=(0,y.useState)(()=>!n()),[l,u]=(0,y.useState)(!1),d=t[r],f=d.frames.length*2-1,p=Math.floor(a/2),m=a%2==1,h=d.frames[p],g=d.frames[p-1],_=m?h:g,v=r>1,b=e===16?`player`:`city`,x=Object.keys(d.frames.at(-1).memory),S=x.length,C=d.lines.length*24+32,w=C+(S?105:45),T=(_?.out??``).split(`
`),E=w+Math.max(1,d.lines.filter(e=>e.startsWith(`print`)).length)*22+48,D=e=>12+(x.indexOf(e)+.5)*316/S,ee=21+24*h.line,te=h.refs.length>0&&S>0,ne=te?D(h.refs[0]):170,O=te?C+51:ee,re=h.to?D(h.to):170,ie=h.to?C+51:w+34+(T.length-1)*22,k=h.value||`↵`,A=Math.min(272,Math.max(58,k.length*10+22)),ae=l?1.6:1,oe=s&&a<f;(0,y.useEffect)(()=>{if(!oe)return;let e=setTimeout(()=>o(a+1),(m?2400:1650)*ae);return()=>clearTimeout(e)},[oe,a,ae,r]);function se(e){i(e),o(0),c(!n())}function ce(e){c(!1),o(e)}let le=h.read.length?`Из ввода пришло «`+h.read[0]+`».`:h.to?`Сейчас запомним значение под именем `+h.to+`.`:v?`Что напечатают кавычки?`:te?`Берём значение из `+h.refs.join(` и `)+`.`:`Что появится на экране?`;return(0,z.jsxs)(`div`,{className:l?`cqFilm slowFilm`:`cqFilm`,children:[t.length===4&&(0,z.jsx)(`div`,{className:`filmChoice`,children:[!1,!0].map(e=>(0,z.jsx)(`button`,{"aria-pressed":e===v,onClick:()=>se(r%2+(e?2:0)),children:e?`print("`+b+`")`:`print(`+b+`)`},String(e)))}),(0,z.jsxs)(`svg`,{className:`filmScene`,viewBox:`0 0 340 `+E,role:`img`,"aria-label":d.lines[h.line]+`. `+(m?h.note:le),children:[(0,z.jsx)(`rect`,{x:`7`,y:8+24*h.line,width:`326`,height:`24`,rx:`6`,fill:`#818cf826`,className:`filmLine`}),d.lines.map((e,t)=>(0,z.jsxs)(`g`,{fontSize:`14`,children:[(0,z.jsx)(`text`,{x:`17`,y:25+t*24,fill:h.line===t?`#979bff`:`var(--soft)`,children:h.line===t?`▶`:t+1}),(0,z.jsx)(`text`,{x:`39`,y:25+t*24,fill:h.line===t?`var(--text)`:`var(--soft)`,children:e.split(/("[^"]*")/).map((e,t)=>(0,z.jsx)(`tspan`,{fill:t%2?`var(--green)`:void 0,children:e},t))})]},t)),S>0&&(0,z.jsx)(`text`,{className:`filmTitle`,x:`14`,y:C+4,children:`ПАМЯТЬ`}),x.map(e=>{let t=h.to===e&&m||!m&&h.refs.includes(e),n=_?.memory[e]??`—`;return(0,z.jsxs)(`g`,{transform:`translate(`+D(e)+` `+(C+14)+`)`,children:[(0,z.jsx)(`rect`,{x:-151/S,width:302/S,height:`51`,rx:`9`,stroke:t?`var(--green)`:`var(--line)`,fill:t?`#22c55e16`:`var(--card)`}),(0,z.jsx)(`text`,{x:`0`,textAnchor:`middle`,y:`17`,fontSize:`12`,fill:`var(--soft)`,children:e}),(0,z.jsx)(`text`,{className:m&&h.to===e?`filmArrive`:``,x:`0`,y:`39`,textAnchor:`middle`,fill:`var(--green)`,fontSize:Un(n,276/S),children:n},n+a)]},e)}),(0,z.jsx)(`rect`,{x:`12`,y:w-13,width:`316`,height:E-w+1,rx:`10`,stroke:`var(--line)`,fill:`var(--card)`}),(0,z.jsx)(`text`,{className:`filmTitle`,x:`24`,y:w+6,children:`ЭКРАН`}),(0,z.jsx)(`circle`,{cx:`310`,cy:w+2,r:`3`,fill:_?.out?`var(--green)`:`var(--soft)`}),T.map((e,t)=>(0,z.jsx)(`text`,{x:`170`,textAnchor:`middle`,y:w+38+22*t,className:m&&!h.to&&t===T.length-1?`filmArrive`:``,fontSize:`16`,fill:`var(--text)`,children:e||(_?.out?` `:`пока пусто`)},t+`-`+e)),m&&(0,z.jsxs)(`g`,{className:`filmMotion`,children:[(0,z.jsx)(`path`,{d:`M`+ne+` `+O+` Q `+(ne+re+42)/2+` `+(O+ie)/2+` `+re+` `+ie,fill:`none`,stroke:`var(--green)`,strokeWidth:`2`,strokeDasharray:`4 5`,opacity:`.65`}),(0,z.jsxs)(`g`,{ref:e=>{e&&!n()&&e.animate([{transform:`translate(`+ne+`px,`+O+`px)`},{transform:`translate(`+re+`px,`+ie+`px)`}],{duration:ae*1e3,easing:`ease-in-out`,fill:`both`})},children:[(0,z.jsx)(`rect`,{x:-A/2,y:`-14`,width:A,height:`28`,rx:`9`,fill:`#4ade80`}),(0,z.jsx)(`text`,{y:`5`,textAnchor:`middle`,fontSize:Un(k,A-14),fill:`#062617`,children:k})]})]},r+`-`+a)]}),(0,z.jsx)(`p`,{className:`filmNote`,"aria-live":`polite`,children:m?h.note:le}),(0,z.jsx)(`div`,{className:`filmBar`,children:d.frames.map((e,t)=>(0,z.jsx)(`button`,{"aria-label":`Строка `+(t+1),onClick:()=>ce(t*2),children:(0,z.jsx)(`span`,{className:t<=p?`lit`:``})},t))}),(0,z.jsxs)(`div`,{className:`filmControls`,children:[(0,z.jsx)(`button`,{"aria-label":`Шаг назад`,disabled:!a,onClick:()=>ce(a-1),children:(0,z.jsx)(dt,{})}),(0,z.jsxs)(`button`,{className:`filmPlay`,onClick:()=>{a===f&&o(0),c(!oe)},children:[oe?(0,z.jsx)(Ue,{}):a===f?(0,z.jsx)($e,{}):(0,z.jsx)(qe,{}),oe?`Пауза`:a===f?`Ещё раз`:`Смотреть`]}),(0,z.jsx)(`button`,{"aria-label":`Шаг вперёд`,disabled:a===f,onClick:()=>ce(a+1),children:(0,z.jsx)(pt,{})}),(0,z.jsx)(`button`,{"aria-label":`Скорость`,onClick:()=>u(!l),children:l?`0,6×`:`1×`})]}),(0,z.jsx)(`button`,{className:`filmSwap`,onClick:()=>se(r^1),children:`Сменить данные`})]})}var Gn=`Выведи сообщение из образца через print.(Напиши команду для вывода слова.(Заключи новое название в парные кавычки и напечатай.(Выведи 6 и 4 на разных строках.(Напечатай два слова одним вызовом через запятую.(Выведи слово «Ряд» и число 12 через запятую.(Составь команду с парными скобками.(Выведи название клуба вместе с номером одним текстом.(Оставь между словами «Шапка» и «Низ» пустую строку.(Напечатай направление и ряд на отдельных строках.(Создай city со значением «Омск» и выведи его по имени.(Запиши число 20 в score и выведи его.(Запомни кличку «Барс» в pet и выведи её.(Запиши 7 в step, увеличь на 1 и выведи.(Сначала запиши в n число 2, затем 8. Покажи последнее.(Прибавь к 3 монетам ещё 6, используя переменную gold.(Запиши имя «Мира» в player и напечатай значение переменной.(Сохрани старое значение a, равное 3, замени его на 9 и выведи оба.(В четырёх пакетах по 3 яблока. Выведи их количество умножением.(Запиши «Маяк» в club и 10 в score, выведи их через пробел.(Напечатай 41 как текст в кавычках.(Преврати текст «12» в целое и прибавь 1.(Запиши в weight дробное число 3.5 и напечатай его.(Склей строки «4» и «1» и выведи результат.(Сохрани истину в online и выведи её.(Преврати строку «8» в целое и прибавь 1.(К тексту «Дом-» приклей число 10 при помощи str.(Преобразуй строку «2.5» во float и удвой число.(Выведи тип целого числа 5 через type.(Вычисли стоимость трёх порций по 2.5.(Прочитай строку и допиши восклицательный знак.(Повтори полученную строку.(Прочитай имя, попрощайся по образцу.(Прочитай целое и прибавь два.(Прочитай две строки и выведи в обратном порядке через пробел.(Прочитай целое и удвой.(Сложи два введённых целых.(Подели введённое дробное число на два.(Вычисли число плиток по количеству рядов и плиток в ряду.(Прочитай название, цену и количество. Выведи название и стоимость.`.split(`(`);function Kn({code:e,notes:t}){return(0,z.jsx)(`ol`,{className:`cqParts`,children:e.split(`
`).map((e,n)=>(0,z.jsxs)(`li`,{children:[(0,z.jsx)(`code`,{children:e}),(0,z.jsx)(`p`,{children:t[n]})]},n))})}var qn={10:`city=="Омск"`,11:`type(score) is int and score==20`,12:`pet=="Барс"`,13:`type(step) is int and step==8`,14:`n==8`,15:`gold==9`,16:`player=="Мира"`,17:`a==9`,19:`club=="Маяк" and score==10`,22:`weight==3.5`,24:`online is True`};function Jn({id:e,mode:t}){let n=Sn[e],r=t===2,i=t===3,a=r||i?n.example:n.other,[o,s]=(0,y.useState)(r?a.src:``),[c,l]=(0,y.useState)(a.input),[u,d]=(0,y.useState)(),[f,p]=(0,y.useState)(!1),m=(0,y.useRef)(()=>{});(0,y.useEffect)(()=>()=>m.current(),[]);let h=a.src.lastIndexOf(n.gap),g=e=>i?a.src.slice(0,h)+e+a.src.slice(h+n.gap.length):e;return(0,z.jsxs)(`div`,{className:`stack cqLab`,children:[(0,z.jsx)(`p`,{children:r?`Измени одно значение. Предскажи результат, потом запусти код.`:i?`Впиши недостающую часть. Проверь результат на Python.`:Gn[e]}),!r&&(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`small`,{children:`Нужный вывод`}),(0,z.jsx)(`pre`,{children:a.output})]}),a.input&&(0,z.jsxs)(`label`,{children:[`Ввод`,r?(0,z.jsx)(`textarea`,{"aria-label":`Данные примера`,value:c,disabled:f,onChange:e=>{l(e.target.value),d(void 0)}}):(0,z.jsx)(`pre`,{children:c})]}),i?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`pre`,{children:g(`___`)}),(0,z.jsx)(`input`,{"aria-label":`Пропуск в примере`,disabled:f,autoCapitalize:`off`,value:o,onChange:e=>{s(e.target.value),d(void 0)}})]}):(0,z.jsx)(`textarea`,{rows:Math.max(3,a.src.split(`
`).length+1),"aria-label":`Код примера`,autoCapitalize:`off`,spellCheck:!1,disabled:f,value:o,onChange:e=>{s(e.target.value),d(void 0)}}),(0,z.jsxs)(`div`,{className:`cqRow`,children:[f?(0,z.jsx)(`button`,{className:`link`,onClick:()=>{m.current(),p(!1)},children:`Остановить`}):(0,z.jsxs)(`button`,{className:`button`,disabled:!o.trim(),onClick:()=>{p(!0),d(void 0),m.current=xn(g(o),r?[{input:c}]:t===4&&a.input?[a,n.example]:[{input:a.input,output:a.output,check:t===4?qn[e]:void 0}],e=>{p(!1),d(e)})},children:[(0,z.jsx)(qe,{}),r?`Запустить пример`:`Проверить пример`]}),r&&(0,z.jsx)(`button`,{disabled:f,className:`link`,onClick:()=>{s(a.src),l(a.input),d(void 0)},children:`Вернуть пример`})]}),(0,z.jsx)(`small`,{children:`Тренировка без оценок и XP`}),u&&(0,z.jsxs)(`div`,{"aria-live":`polite`,className:u.ok?`good`:`bad`,children:[u.ok?r?`Получилось на экране`:`Вывод совпал. Попробуй основное задание.`:`Разберём результат`,(0,z.jsx)(`pre`,{children:u.ok&&!r?a.output:u.message||`Нет вывода`})]})]})}function Yn({id:e,step:t,go:n,practice:r}){let i=Sn[e],a=[`Суть`,`Пример`,`Эксперимент`,`Пропуск`,`Самостоятельно`];return(0,z.jsxs)(`section`,{className:`panel stack cqTeach`,children:[(0,z.jsxs)(`div`,{className:`cqRow`,children:[(0,z.jsxs)(`small`,{children:[a[t],` · `,t+1,` из 5`]}),(0,z.jsx)(`button`,{className:`link`,onClick:()=>n(0),children:`Повторить правило`})]}),(0,z.jsx)(`h2`,{children:i.title}),t===0?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Wn,{id:e}),(0,z.jsxs)(`details`,{children:[(0,z.jsx)(`summary`,{children:`Объяснить словами`}),(0,z.jsx)(`p`,{children:i.rule})]}),e>=13&&e<20&&(0,z.jsx)(Vn,{id:e})]}):t===1?(0,z.jsxs)(z.Fragment,{children:[i.example.input&&(0,z.jsxs)(`pre`,{children:[`Ввод`,`
`,i.example.input]}),(0,z.jsx)(`pre`,{children:i.example.src}),(0,z.jsx)(`small`,{children:`На экране`}),(0,z.jsx)(`pre`,{children:i.example.output}),(0,z.jsx)(Kn,{code:i.example.src,notes:i.notes})]}):(0,z.jsx)(Jn,{id:e,mode:t},t),(0,z.jsxs)(`div`,{className:`cqRow`,children:[(0,z.jsx)(`button`,{disabled:t===0,className:`link`,onClick:()=>n(t-1),children:`Назад`}),(0,z.jsxs)(`button`,{className:`button`,onClick:()=>t<4?n(t+1):r(),children:[t===4?`Закрепить`:a[t+1],(0,z.jsx)(T,{})]})]})]})}var Xn={0:`print("Привет!")`,4:`print("Код", "готов")`,10:`city = "Анапа"
print(city)`,14:`x = 5
x = 9
print(x)`,20:`"42"`,23:`print("2" + "3")`,28:`print(type(False))`,30:`x = input()`};function Zn(e){let t=e.trim();return t?t.startsWith(`class `)?`Определяем класс `+t.split(/[ (:]/)[1]+`.`:t.startsWith(`def `)?`Задаём функцию `+t.slice(4).split(`(`)[0]+` и имена её параметров.`:t.startsWith(`return`)?`Завершаем вызов и отдаём результат вызывающему коду.`:/^for /.test(t)?`Выполняем тело цикла по одному разу для каждого элемента.`:/^while /.test(t)?`Повторяем блок, пока выполняется условие.`:/^if |^elif /.test(t)?`Проверяем условие. При истине выполняется эта ветка.`:t.startsWith(`else:`)?`Переходим к альтернативному блоку.`:t.startsWith(`print(`)?`Вычисляем содержимое скобок и выводим результат.`:t.startsWith(`with `)?`Открываем файл. После блока он закроется автоматически.`:t.startsWith(`except`)?`Обрабатываем указанный вид ошибки.`:t.startsWith(`try:`)?`Пробуем выполнить блок, в котором возможна ошибка.`:t.startsWith(`import `)||t.startsWith(`from `)?`Подключаем инструменты из модуля.`:t.includes(`input(`)?`Читаем очередное значение из ввода.`:/^\w+(?:\.\w+|\[.*\])*\s*[+*/-]?=(?!=)/.test(t)?`Обновляем значение слева, вычислив правую часть.`:t.includes(`.append(`)?`Добавляем элемент в конец списка.`:t===`break`?`Сразу выходим из цикла.`:t===`continue`?`Переходим к следующему шагу цикла.`:`Проследи, как эта команда влияет на следующий шаг.`:``}function Qn({id:e,again:t}){let[n,r]=(0,y.useState)(0),i=Ut[e],a=Sn[e],o=Xn[e]??Wt(i),[s,c]=rn(e).at(e>=218?0:-1),l=[`Правило`,`Похожий пример`,`Часть кода`,`Решение`],u=qt[en(e)].filter(t=>t!==e).sort((t,n)=>Math.abs(t-e)-Math.abs(n-e))[0],d=o.split(`
`).map((e,t,n)=>t===n.length-1||t%3==2?`    ___`:e).join(`
`);return(0,z.jsxs)(`div`,{className:`cqHelp`,children:[(0,z.jsxs)(`button`,{className:`cqSOS`,"aria-expanded":n>0,onClick:()=>r(+!n),children:[(0,z.jsx)(je,{size:19}),n?`Скрыть помощь`:`Не понимаю`]}),n>0&&(0,z.jsxs)(`div`,{className:`stack cqSheet`,children:[(0,z.jsxs)(`small`,{children:[n,` / 4 · `,l[n-1]]}),n===1?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`p`,{children:a?.rule??s}),!a&&(0,z.jsx)(`p`,{children:an(e)})]}):n===2?(0,z.jsxs)(z.Fragment,{children:[a?.example.input&&(0,z.jsxs)(`pre`,{children:[`Ввод`,`
`,a.example.input]}),(0,z.jsx)(Kn,{code:a?.example.src??c,notes:a?.notes??c.split(`
`).map(Zn)}),a&&(0,z.jsxs)(`pre`,{children:[`Вывод`,`
`,a.example.output]})]}):n===3?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`pre`,{children:a?.partial??d}),(0,z.jsx)(`p`,{children:i.hint})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Kn,{code:o,notes:a?.explain??o.split(`
`).map(Zn)}),i.kind===`Выбор ответа`&&(0,z.jsxs)(`b`,{children:[`Ответ · `,i.answer]}),i.kind===`Заполни пропуск`&&(0,z.jsxs)(`b`,{children:[`В пропуск · `,i.answer]}),!a&&(0,z.jsx)(`p`,{children:i.tip}),a?(0,z.jsx)(`button`,{className:`button`,onClick:()=>{r(0),t()},children:`Попробовать похожее`}):(0,z.jsxs)(`a`,{className:`link`,href:`#lesson/`+u,children:[`Закрепить · `,Ut[u].title]})]}),(0,z.jsxs)(`div`,{className:`cqRow`,children:[n>1&&(0,z.jsx)(`button`,{className:`link`,onClick:()=>r(n-1),children:`Назад`}),n<4&&(0,z.jsx)(`button`,{className:`chip`,onClick:()=>r(n+1),children:n===3?`Показать решение`:l[n]})]})]})]})}var $n=`modulepreload`,er=function(e,t){return new URL(e,t).href},tr={},nr={},rr=function(e){return e.pathname.endsWith(`.css`)},ir=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ar=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=er(t,n);let r=s(t),i=rr(r);return ir(tr,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?nr[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:$n,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete nr[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(nr[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},or=(0,y.lazy)(()=>ar(()=>import(`./Editor-Sv6KM7HQ.js`),__vite__mapDeps([0,1]),import.meta.url));function sr({id:e,light:t,grade:n,next:r,back:i,earned:a}){let o=e<0,s=Ut[e],c=Qt(e),l=s?.kind===`Выбор ответа`,u=s?.kind===`Собери программу`,d=s?.kind===`Заполни пропуск`,f=c===8||c===14||c===18,[p,m]=(0,y.useState)(!1),[h,g]=(0,y.useState)(o?`print("Привет, мир!")`:d?``:s.start),[_,v]=(0,y.useState)(f?s.tests[0].input:``),[b,x]=(0,y.useState)(0),[S,C]=(0,y.useState)(e>=40||a||o),[w,E]=(0,y.useState)(),[D,ee]=(0,y.useState)(!1),[te,ne]=(0,y.useState)(!1),O=(0,y.useRef)(()=>{});(0,y.useEffect)(()=>()=>O.current(),[]);let re=e=>{g(e),E(void 0)},ie=h?h.split(`
`):[],k=w?.ok&&!o&&!p;function A(t=!1){m(t);let r=e=>{ee(!1),E(e),o||t||e.system||(ne(!a&&!!e.ok),n(!!e.ok))};if(l)return r({ok:h===s.answer,message:h===s.answer?s.tip:`Этот вариант не подходит. `+an(e)});E(void 0),ee(!0),O.current=xn(d?s.start.replace(`___`,()=>h):h,o||t?[{input:_}]:s.tests,r,o?`box`:t&&e===323?`notes`:void 0)}return(0,z.jsxs)(`div`,{className:`practice stack`,children:[!o&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`button`,{className:`link`,onClick:i,children:[(0,z.jsx)(fe,{}),` `,Kt[c],` · `,$t(e)+1,` из`,` `,Jt[c]]}),e<40?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`div`,{className:`cqTabs`,children:[(0,z.jsx)(`button`,{"aria-pressed":!S,onClick:()=>C(!1),children:`Объяснение`}),(0,z.jsx)(`button`,{"aria-pressed":S,onClick:()=>C(!0),children:`Практика`})]}),!S&&(0,z.jsx)(Yn,{id:e,step:b,go:x,practice:()=>C(!0)})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`details`,{className:`panel`,open:!!nn[e]||$t(e)===0,children:[(0,z.jsx)(`summary`,{children:`Как это работает`}),rn(e).map(([t,n],r)=>r>0&&e>=218?(0,z.jsxs)(`details`,{children:[(0,z.jsxs)(`summary`,{children:[`Вспомнить · `,t.split(`. `)[0]]}),(0,z.jsx)(`p`,{children:t}),(0,z.jsx)(`pre`,{children:n})]},t):(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{children:t}),(0,z.jsx)(`pre`,{children:n})]},t))]}),(0,z.jsx)(Vn,{id:e})]})]}),(0,z.jsxs)(`section`,{hidden:!S,className:`panel stack cqWork`,children:[o?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`h2`,{children:`Песочница Python`}),(0,z.jsx)(`p`,{children:`Экспериментируй с кодом. Время выполнения — до 3 секунд.`})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`small`,{children:[tn(e),` · `,s.kind]}),(0,z.jsx)(`h2`,{children:s.title}),(0,z.jsx)(`p`,{className:`whitespace-pre-wrap`,children:s.ask}),!k&&(0,z.jsx)(Qn,{id:e,again:()=>{x(4),C(!1),window.scrollTo(0,0)}}),s.tests[0]?.files&&(0,z.jsxs)(`pre`,{children:[`Начальные файлы первого теста`,`
`,Object.entries(s.tests[0].files).map(([e,t])=>e+` → `+JSON.stringify(t)).join(`
`)||`Пустой каталог`]}),s.tests[0]?.input&&(0,z.jsxs)(`details`,{children:[(0,z.jsx)(`summary`,{children:s.tests[0].probe?`Вызовы проверки`:s.tests[0].fn?`Пример вызова`:`Пример ввода и вывода`}),(0,z.jsx)(`p`,{children:s.tests[0].probe?`Эти команды выполнит проверка после определения классов.`:s.tests[0].fn?`Проверка сама вызовет функцию`:`Ввод подставляется автоматически, по одному значению на строку`}),(0,z.jsx)(`pre`,{children:s.tests[0].input}),(0,z.jsx)(`p`,{children:s.tests[0].fn?`Возвращаемое значение`:`Вывод`}),(0,z.jsx)(`pre`,{children:s.tests[0].output})]})]}),(o||e===323)&&(0,z.jsxs)(`details`,{children:[(0,z.jsx)(`summary`,{children:`Файлы в браузере`}),(0,z.jsxs)(`p`,{children:[o?`data.txt, data.json, data.csv, notes.txt`:`Только notes.txt при пробном запуске`,` `,`· до 32 КиБ каждый. Сохраняются после успешного запуска на этом адресе. Используй UTF-8. Не вводи личные данные. Остальные файлы временные.`]}),(0,z.jsx)(`button`,{disabled:D,className:`link`,onClick:()=>{confirm(`Удалить сохранённые файлы этого режима?`)&&(localStorage.removeItem(`cq-files-`+(o?`box`:`notes`)),E(void 0))},children:`Очистить файлы`})]}),l?s.options.map((e,t)=>(0,z.jsxs)(`button`,{disabled:k,onClick:()=>re(e),className:`option `+(h===e?`active`:``),children:[(0,z.jsx)(`b`,{children:t+1}),e]},e)):u?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`div`,{className:`tray`,children:[!h&&`Нажимай на строки в нужном порядке`,ie.map((e,t)=>(0,z.jsxs)(`button`,{disabled:D||k,onClick:()=>re(ie.filter(t=>t!==e).join(`
`)),children:[t+1,`　`,e,`　×`]},e))]}),(0,z.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:s.options.filter(e=>!ie.includes(e)).map(e=>(0,z.jsx)(`button`,{className:`chip`,disabled:D||k,onClick:()=>re([...ie,e].join(`
`)),children:e},e))})]}):d?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`pre`,{children:s.start}),(0,z.jsx)(`input`,{disabled:D||k,placeholder:`Вместо ___`,value:h,onChange:e=>re(e.target.value)})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`div`,{className:`code `+(D||k?`frozen`:``),inert:D||k,children:(0,z.jsx)(y.Suspense,{fallback:`Загрузка редактора…`,children:(0,z.jsx)(or,{value:h,change:re,light:t})})}),(o||f&&!k)&&(0,z.jsxs)(`label`,{children:[f?`Свой ввод для пробного запуска без оценки. Запиши все ответы заранее, каждый с новой строки.`:`Ввод для input()`,(0,z.jsx)(`textarea`,{value:_,disabled:D,onChange:e=>{v(e.target.value),E(void 0)},placeholder:`По одному значению на строку`})]})]}),w&&(0,z.jsxs)(`div`,{role:`status`,className:w.ok?`good`:`bad`,children:[(0,z.jsx)(`strong`,{children:w.ok?o||p?`Вывод`:te?`Верно! +10 XP`:`Верно!`:w.system?`Python недоступен`:`Попробуй ещё раз`}),(0,z.jsx)(`pre`,{children:w.message||`Нет вывода`}),!w.ok&&e>=0&&e<40&&(0,z.jsx)(`button`,{className:`chip`,onClick:()=>{x(0),C(!1),window.scrollTo(0,0)},children:`Повторить объяснение`}),!w.ok&&!o&&!w.system&&!l&&e>=40&&an(e)]}),(0,z.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[f&&!D&&!k&&(0,z.jsxs)(`button`,{className:`link`,disabled:!h.trim(),onClick:()=>A(!0),children:[(0,z.jsx)(qe,{}),`Пробный запуск`]}),D?(0,z.jsx)(`button`,{className:`button`,onClick:()=>{O.current(),ee(!1)},children:`Остановить`}):k?(0,z.jsxs)(`button`,{className:`button`,onClick:r,children:[`Дальше `,(0,z.jsx)(T,{})]}):(0,z.jsx)(`button`,{className:`button`,disabled:!h.trim()||u&&ie.length!==s.options.length,onClick:()=>A(),children:o?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(qe,{}),`Запустить`]}):`Проверить`}),D&&(0,z.jsx)(`span`,{children:`Запуск Python…`}),u&&h&&!D&&!k&&(0,z.jsx)(`button`,{"aria-label":`Сбросить`,onClick:()=>re(``),children:(0,z.jsx)($e,{})})]})]})]})}var cr=qt.map(e=>e.filter(e=>Ut[e].kind===`Напиши код`&&(e<30||Ut[e].tests.length>=2))),lr=e=>{let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},ur=[242,278,281,282,300,316,321,322,...qt[18]];function dr(e,t){let n=lr(e===-2?ur:e===-1?cr.flat().filter(e=>e>=30):cr[e]).sort((e,n)=>Number(t.includes(e))-Number(t.includes(n)));if(e===-1){let e=[lr(ur).find(e=>!t.includes(e))];for(let t of n)!e.some(e=>qt.some(n=>n.includes(e)&&n.includes(t)))&&e.length<4&&e.push(t);return e}let r=n.slice(0,4);return r.length>1&&r.every((e,n)=>t[n]===e)&&r.push(r.shift()),r}var fr=(0,y.lazy)(()=>ar(()=>import(`./Editor-Sv6KM7HQ.js`),__vite__mapDeps([0,1]),import.meta.url)),pr=`cq-exam-1.4`;function mr(e=-1,t=[]){let n=dr(e,t);return{mode:e,ids:n,entries:n.map(()=>({code:``})),finished:!1}}function hr(){try{let e=JSON.parse(sessionStorage.getItem(pr)||`null`);if(Array.isArray(e?.ids)&&e.ids.every(e=>Number.isInteger(e)&&Ut[e])&&e.entries?.length===e.ids.length&&e.entries.every(e=>typeof e.code==`string`&&(!e.result||typeof e.result.message==`string`)))return e}catch{}return{mode:-1,ids:[],entries:[],finished:!1}}function gr({light:e}){let[t,n]=(0,y.useState)(hr),[r,i]=(0,y.useState)(!1),[a,o]=(0,y.useState)(``),s=(0,y.useRef)(()=>{});(0,y.useEffect)(()=>()=>s.current(),[]),(0,y.useEffect)(()=>{try{sessionStorage.setItem(pr,JSON.stringify(t))}catch{}},[t]);let c=t.entries,l=t.ids,[u,d]=(0,y.useState)(!1),[f,p]=(0,y.useState)(t.mode);if(u||!c.length)return(0,z.jsxs)(`div`,{className:`practice stack`,children:[(0,z.jsx)(`h1`,{children:`Экзамен Python`}),(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsx)(`h2`,{children:`Выбери вариант`}),(0,z.jsx)(`p`,{children:`До четырёх задач без подсказок. Можно пропустить сложную задачу и разобрать её в конце. Результат не влияет на XP.`}),(0,z.jsxs)(`select`,{"aria-label":`Раздел экзамена`,className:`panel w-full min-w-0 max-w-full`,value:f,onChange:e=>p(Number(e.target.value)),children:[(0,z.jsx)(`option`,{value:-1,children:`Смешанный вариант`}),(0,z.jsx)(`option`,{value:-2,children:`Комплексные задачи`}),cr.map((e,t)=>e.length?(0,z.jsxs)(`option`,{value:t,children:[Kt[t],` · `,e.length]},t):null)]}),(0,z.jsx)(`button`,{className:`button`,onClick:()=>{n(mr(f,l)),d(!1),o(``)},children:`Начать экзамен`})]})]});let m=c.findIndex(e=>!e.result),h=c.filter(e=>e.result?.ok).length,g=()=>{d(!0),o(``),window.scrollTo(0,0)};if(t.finished||m<0)return(0,z.jsxs)(`div`,{className:`practice stack`,children:[(0,z.jsx)(`h1`,{children:`Разбор экзамена`}),(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`h2`,{children:[`Результат · `,h,` из `,c.length]}),(0,z.jsx)(`progress`,{max:c.length,value:h}),(0,z.jsx)(`p`,{children:h===c.length?`Все задания пройдены. Попробуй проекты.`:`Стоит повторить`}),[...new Set(l.map(en))].map(e=>{let t=l.filter(t=>en(t)===e),n=t.filter(e=>c[l.indexOf(e)].result?.ok).length;return(0,z.jsxs)(`p`,{children:[Kt[e],` · `,n,` из `,t.length,` `,n<t.length?`· повтори перед следующей попыткой`:`· пройдено`]},e)}),l.map((e,t)=>c[t].result?.ok?null:(0,z.jsxs)(`a`,{href:`#unit/`+en(e),className:`link`,children:[Kt[en(e)],` → `,Ut[e].title]},e)),(0,z.jsx)(`a`,{className:`link`,href:`#map`,children:`К карте курса`})]}),c.map((e,t)=>{let n=Ut[l[t]];return(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`h3`,{children:[t+1,`. `,n.title]}),(0,z.jsx)(`p`,{children:n.ask}),(0,z.jsxs)(`div`,{className:e.result?.ok?`good`:`bad`,children:[e.result?.ok?`Все проверки пройдены`:e.code.trim()?`Ошибка`:`Пропуск`,!e.result?.ok&&(0,z.jsx)(`pre`,{children:e.result?.message})]}),(0,z.jsx)(`b`,{children:`Твой код`}),(0,z.jsx)(`pre`,{children:e.code||`Код не отправлен`}),(0,z.jsxs)(`p`,{children:[n.hint,` `,n.tip]}),(0,z.jsxs)(`details`,{children:[(0,z.jsx)(`summary`,{children:`Пример решения и тесты`}),(0,z.jsx)(`pre`,{children:Wt(n)}),n.tests.map((e,t)=>(0,z.jsxs)(`pre`,{children:[e.files?JSON.stringify(e.files)+`
`:``,e.input,`
→ `,e.output,e.save?`
`+JSON.stringify(e.save):``]},t))]}),(0,z.jsx)(`a`,{className:`link`,href:`#lesson/`+l[t],children:`Разобрать в уроке`})]},t)}),(0,z.jsx)(`button`,{className:`button`,onClick:g,children:`Новая попытка`})]});let _=Ut[l[m]],v=c[m],b=e=>n({...t,entries:c.map((t,n)=>m===n?e:t),finished:m===c.length-1&&!!e.result}),x=(e=!1)=>{o(``);let t=e=>{i(!1),e.system?o(e.message):(b({...v,result:e}),window.scrollTo(0,0))};e?confirm(`Пропустить задание? Оно будет отмечено как нерешённое.`)&&t({ok:!1,message:`Задание пропущено.`}):(i(!0),s.current=xn(v.code,_.tests,t))};return(0,z.jsxs)(`div`,{className:`practice stack`,children:[(0,z.jsx)(`h1`,{children:`Экзамен Python`}),(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`small`,{children:[`Задание `,m+1,` из `,c.length,` · `,Kt[Qt(l[m])]]}),(0,z.jsx)(`progress`,{max:c.length,value:m}),(0,z.jsx)(`p`,{children:`Одна отправка на задание. Результаты и разбор откроются в конце. Баллы экзамена не влияют на XP и доступ к урокам. Ввод подставляется автоматически.`}),(0,z.jsx)(`h2`,{children:_.title}),(0,z.jsx)(`p`,{children:_.ask}),_.tests[0].files&&(0,z.jsx)(`p`,{children:`Для каждого набора создаётся новый виртуальный каталог. Используй UTF-8.`}),(0,z.jsx)(`div`,{className:`code`,inert:r,children:(0,z.jsx)(y.Suspense,{fallback:`Загрузка редактора…`,children:(0,z.jsx)(fr,{value:v.code,change:e=>b({code:e}),light:e},m)})}),a&&(0,z.jsx)(`p`,{role:`alert`,className:`bad`,children:a}),r?(0,z.jsx)(`button`,{className:`link`,onClick:()=>{s.current(),i(!1)},children:`Остановить`}):(0,z.jsxs)(`div`,{className:`flex flex-wrap gap-4`,children:[(0,z.jsx)(`button`,{className:`button`,disabled:!v.code.trim(),onClick:()=>x(),children:m===c.length-1?`Завершить экзамен`:`Отправить ответ`}),(0,z.jsx)(`button`,{className:`link`,onClick:()=>x(!0),children:`Пропустить`})]})]}),(0,z.jsx)(`a`,{href:`#map`,className:`link`,children:`Вернуться к курсу`})]})}var _r=[`Главная`,`Карта курса`,`Песочница`,`Повторение`,`Статистика`,`Профиль`,`Настройки`,`Экзамен`],vr=[`home`,`map`,`sandbox`,`review`,`stats`,`profile`,`settings`,`exam`],yr=[Te,Fe,st,$e,oe,Tt,tt,we],br=[yt,O,ke,De,A,Se,Ye,Ct,be,ve,Ne,te,at,rt,ie,be,O,Se,ie];function xr(e){location.hash=e}function Sr(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:`application/json`})),t.download=`CodeQuest.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function Cr({data:e,failed:t}){let[n,r]=(0,y.useState)(e),[i,a]=(0,y.useState)(t),[o,s]=(0,y.useState)(location.hash),[c,l]=(0,y.useState)(!1),[u,d]=(0,y.useState)(``),[f,p]=o.slice(1).split(`/`),m=Number(p),h=[`lesson`,`retry`].includes(f)&&Number.isInteger(m)&&!!Ut[m],g=f===`unit`&&Number.isInteger(m)&&!!br[m],_=f===`sandbox`,v=h||g?1:Math.max(vr.indexOf(f),0),b=e=>r(t=>({...t,...e}));(0,y.useEffect)(()=>{let e=()=>{s(location.hash),l(!1),d(``),window.scrollTo(0,0)};return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),(0,y.useEffect)(()=>{i||pn(n).catch(()=>a(!0))},[n,i]),(0,y.useEffect)(()=>{if(!h&&!_&&f!==`exam`)return;let e=Date.now();function t(){e=Date.now()}let n=[`pointerdown`,`keydown`,`scroll`];n.forEach(e=>window.addEventListener(e,t));let i=setInterval(()=>{if(!document.hidden&&Date.now()-e<6e4){let e=sn();r(t=>({...t,seconds:{...t.seconds,[e]:(t.seconds[e]||0)+1}}))}},1e3);return()=>{clearInterval(i),n.forEach(e=>window.removeEventListener(e,t))}},[o]);let x=n.done.length,S=x*10,C=Math.floor(S/100)+1,w=cn(n),E=Xt.find(e=>!n.done.includes(e))??-1,ee=Qt(Math.max(E,0)),[te,ne]=(0,y.useState)(sn());(0,y.useEffect)(()=>{let e=()=>ne(sn()),t=setInterval(e,3e4);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[]);let O=hn(n,te),re=_n(n),ie=gn(n,te),k=n.seconds[sn()]||0,A=e=>n.done.filter(t=>Qt(t)===e).length,ae=e=>(0,z.jsx)(`progress`,{max:`100`,value:e}),oe=[[`Первый шаг`,`Реши одно задание`,x>0,Ze],[`Знаток Python`,`Заверши раздел`,br.some((e,t)=>A(t)===Jt[t]),Le],[`В ритме`,`Занимайся 3 дня подряд`,n.days.some(e=>[1,2].every(t=>n.days.includes(new Date(Date.parse(e)-864e5*t).toISOString().slice(0,10)))),j],[`Основы`,`Реши первые 40 заданий`,n.done.filter(e=>e<40).length===40,xt],[`Финиш`,`Реши все `+Ut.length+` заданий`,x===Ut.length,xt]],se=(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`h3`,{children:[(0,z.jsx)(xt,{className:`gold`}),`Достижения`,` `,(0,z.jsxs)(`span`,{className:`ml-auto muted`,children:[oe.filter(e=>e[2]).length,`/4`]})]}),oe.map(([e,t,n,r],i)=>(0,z.jsxs)(`div`,{className:`row`,children:[(0,z.jsx)(`div`,{className:`award a`+i%4+(n?` earned`:``),children:(0,z.jsx)(r,{})}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`b`,{children:e}),(0,z.jsx)(`p`,{children:t})]}),n&&(0,z.jsx)(ce,{className:`ml-auto green`})]},e))]}),le=(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`h3`,{children:[(0,z.jsx)(_t,{className:`green`}),`Цель на день`,(0,z.jsx)(`button`,{className:`ml-auto muted`,"aria-label":`Изменить цель`,onClick:()=>xr(`settings`),children:(0,z.jsx)(Ge,{size:16})})]}),(0,z.jsxs)(`div`,{className:`row goal`,children:[(0,z.jsxs)(`svg`,{width:`84`,height:`84`,viewBox:`0 0 84 84`,children:[(0,z.jsx)(`circle`,{cx:`42`,cy:`42`,r:`36`,stroke:`var(--line)`,strokeWidth:`8`,fill:`none`}),(0,z.jsx)(`circle`,{cx:`42`,cy:`42`,r:`36`,stroke:`#22c55e`,strokeWidth:`8`,fill:`none`,strokeLinecap:`round`,strokeDasharray:Math.min(226,226*k/(60*n.goal))+` 226`,transform:`rotate(-90 42 42)`}),(0,z.jsx)(ge,{x:`28`,y:`28`,size:28,className:`green`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`h2`,{children:[Math.floor(k/60),` `,(0,z.jsxs)(`span`,{className:`muted`,children:[`/ `,n.goal,` мин`]})]}),(0,z.jsx)(`p`,{children:k>=60*n.goal?`Цель выполнена!`:`Сегодня в практике`})]})]}),(0,z.jsx)(`div`,{className:`week`,children:[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`].map((e,t)=>{let r=t-(new Date().getDay()+6)%7;return(0,z.jsxs)(`div`,{className:r===0?`today`:``,children:[e,(0,z.jsx)(`span`,{className:n.days.includes(sn(r))?`filled`:``,children:n.days.includes(sn(r))?(0,z.jsx)(ce,{size:15}):null})]},e)})})]}),de=(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`div`,{className:`between title`,children:[(0,z.jsx)(`h2`,{children:v===0?`Карта курса`:`Основы Python`}),v===0?(0,z.jsxs)(`button`,{className:`link`,onClick:()=>xr(`map`),children:[`Весь курс `,(0,z.jsx)(me,{})]}):(0,z.jsxs)(`span`,{children:[x,` / `,Ut.length]})]}),(0,z.jsx)(`div`,{className:`road`,children:Yt.map(e=>{let t=br[e];return(0,z.jsxs)(`button`,{className:`panel row unit a`+e%4+(ee===e&&E>=0?` current`:``),onClick:()=>xr(`unit/`+e),children:[(0,z.jsx)(`span`,{className:`tile`,children:A(e)===Jt[e]?(0,z.jsx)(ce,{}):(0,z.jsx)(t,{})}),(0,z.jsxs)(`div`,{className:`flex-1`,children:[(0,z.jsx)(`small`,{children:Zt(e)}),(0,z.jsx)(`h3`,{children:Kt[e]}),ae(A(e)*100/Jt[e])]}),(0,z.jsxs)(`span`,{className:`muted`,children:[A(e),`/`,Jt[e]]}),(0,z.jsx)(me,{})]},e)})})]}),fe=(e,t=!1)=>(0,z.jsx)(`div`,{className:`stack`,children:e.map(e=>(0,z.jsxs)(`button`,{className:`panel row text-left`,onClick:()=>xr((t?`retry/`:`lesson/`)+e),children:[(0,z.jsx)(`span`,{className:`green`,children:n.done.includes(e)?(0,z.jsx)(ce,{}):$t(e)+1}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`b`,{children:Ut[e].title}),(0,z.jsxs)(`p`,{children:[Ut[e].kind,` · `+tn(e),t&&n.errors[e]?` · Ошибок: `+n.errors[e]:``]})]}),(0,z.jsx)(me,{className:`ml-auto`})]},e))});return(0,z.jsxs)(`div`,{className:`app `+(n.light?`light`:``)+(c?` open`:``),children:[c&&(0,z.jsx)(`button`,{className:`shade`,"aria-label":`Закрыть`,onClick:()=>l(!1)}),(0,z.jsxs)(`aside`,{children:[(0,z.jsxs)(`a`,{className:`brand`,href:`#home`,children:[(0,z.jsx)(`img`,{src:`./192.png`}),`Code`,(0,z.jsx)(`span`,{children:`Quest`})]}),(0,z.jsx)(`nav`,{children:_r.map((e,t)=>{let n=yr[t];return(0,z.jsxs)(`a`,{href:`#`+vr[t],className:v===t?`selected`:``,onClick:()=>l(!1),children:[(0,z.jsx)(n,{}),e,t===3&&!!O.length&&(0,z.jsx)(`b`,{className:`ml-auto`,children:O.length})]},e)})}),(0,z.jsxs)(`div`,{className:`level panel`,children:[(0,z.jsxs)(`h3`,{children:[(0,z.jsx)(lt,{className:`gold`,fill:`currentColor`,size:18}),`Уровень `,C]}),ae(S%100),(0,z.jsxs)(`p`,{children:[S%100,` / 100 XP`]})]})]}),(0,z.jsxs)(`div`,{className:`body`,children:[(0,z.jsxs)(`header`,{children:[(0,z.jsx)(`button`,{className:`mobile`,"aria-label":`Меню`,onClick:()=>l(!c),children:c?(0,z.jsx)(Dt,{}):(0,z.jsx)(ze,{})}),(0,z.jsxs)(`a`,{href:`#map`,className:`row course`,children:[(0,z.jsx)(`svg`,{width:`29`,height:`29`,viewBox:`0 0 32 32`,children:[0,180].map(e=>(0,z.jsxs)(`g`,{transform:`rotate(`+e+` 16 16)`,children:[(0,z.jsx)(`path`,{fill:e?`#ffcf45`:`#489de1`,d:`M8 9V5Q8 1 16 1T24 5V12Q24 15 20 15H12Q7 15 7 21V24H5Q1 24 1 16T5 10H17V9Z`}),(0,z.jsx)(`circle`,{cx:`12`,cy:`5`,r:`1.5`,fill:`#fff`})]},e))}),`Python `,(0,z.jsx)(ue,{size:16})]}),(0,z.jsxs)(`div`,{className:`row ml-auto`,children:[(0,z.jsxs)(`a`,{href:`#stats`,className:`orange`,children:[(0,z.jsx)(j,{fill:`currentColor`}),w]}),(0,z.jsxs)(`a`,{href:`#stats`,className:`gold`,children:[(0,z.jsx)(kt,{fill:`currentColor`}),S,` XP`]}),(0,z.jsx)(`button`,{"aria-label":`Сменить тему`,onClick:()=>b({light:!n.light}),children:n.light?(0,z.jsx)(Ve,{}):(0,z.jsx)(ht,{})}),(0,z.jsx)(`a`,{href:`#profile`,className:`avatar`,children:n.name[0]})]})]}),(0,z.jsxs)(`main`,{children:[i&&(0,z.jsx)(`p`,{className:`bad`,children:`Не удалось сохранить данные в браузере. Экспортируй прогресс в настройках.`}),f===`exam`?(0,z.jsx)(gr,{light:n.light}):h||_?(0,z.jsx)(sr,{id:_?-1:m,earned:n.done.includes(m),light:n.light,grade:e=>r(t=>ln(t,m,e)),back:()=>xr(f===`retry`?`review`:`unit/`+Qt(m)),next:()=>xr(f===`retry`?`review`:$t(m)===Jt[Qt(m)]-1?`map`:`lesson/`+qt[Qt(m)][$t(m)+1])}):g?(0,z.jsxs)(`div`,{className:`stack`,children:[(0,z.jsx)(`a`,{href:`#map`,className:`link`,children:`← Карта курса`}),(0,z.jsx)(`h1`,{children:Kt[m]}),fe(qt[m])]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`h1`,{children:v===0?`Привет, `+n.name+`!`:_r[v]}),v===0?(0,z.jsxs)(`div`,{className:`dashboard`,children:[(0,z.jsxs)(`div`,{className:`stack`,children:[(0,z.jsxs)(`section`,{className:`hero`,children:[(0,z.jsxs)(`small`,{children:[(0,z.jsx)(D,{size:16}),` Python ·`,` `,E<0?`Финиш`:Zt(ee)]}),(0,z.jsx)(`h2`,{children:E<0?`Курс пройден!`:Kt[ee]}),(0,z.jsx)(`p`,{children:E<0?`Все `+Ut.length+` заданий решены`:E===0?`Научись выводить текст с помощью print()`:Ut[E].title}),(0,z.jsxs)(`button`,{className:`button`,onClick:()=>xr(E<0?`stats`:`lesson/`+E),children:[E<0?`К статистике`:x?`Продолжить`:`Начать урок`,(0,z.jsx)(T,{})]})]}),de]}),(0,z.jsxs)(`div`,{className:`stack`,children:[le,se]})]}):v===1?de:v===3?(0,z.jsxs)(`div`,{className:`stack`,children:[(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsx)(`h3`,{children:`Интервальное повторение`}),(0,z.jsx)(`p`,{children:`Возвращайся к заданиям на 1-й, 3-й, 7-й и 14-й день. Ошибки можно исправить сразу. За повторное решение опыт не начисляется.`}),ie&&(0,z.jsxs)(`p`,{children:[`Следующее повторение —`,` `,ie.split(`-`).reverse().join(`.`)]})]}),re.length>0&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`h3`,{children:`Практика по слабым темам`}),fe(re,!0)]}),O.length?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`h3`,{children:`На сегодня`}),fe(O,!0)]}):(0,z.jsxs)(`section`,{className:`panel`,children:[(0,z.jsxs)(`h3`,{children:[(0,z.jsx)(ce,{className:`green`}),`Сейчас ошибок для повторения нет`]}),(0,z.jsx)(`p`,{children:`Здесь появятся задания, которые стоит решить ещё раз.`}),(0,z.jsx)(`a`,{className:`link mt-5`,href:`#map`,children:`К карте курса →`})]})]}):v===4?(0,z.jsxs)(`div`,{className:`dashboard`,children:[(0,z.jsxs)(`div`,{className:`panel stack`,children:[(0,z.jsxs)(`h2`,{children:[S,` XP · Уровень `,C]}),(0,z.jsxs)(`p`,{children:[`Решено `,x,` из `,Ut.length,` · Серия в днях — `,w]}),ae(x*100/Ut.length),(0,z.jsx)(`h3`,{children:`Ошибки по темам`}),br.map((e,t)=>(0,z.jsxs)(`div`,{className:`between`,children:[(0,z.jsx)(`b`,{children:Kt[t]}),Object.entries(n.errors).reduce((e,[n,r])=>e+(Qt(+n)===t?r:0),0)]},t)),(0,z.jsxs)(`a`,{className:`link`,href:`#review`,children:[`Повторить задания (`,O.length,`)`]}),(0,z.jsxs)(`p`,{children:[`Всего минут практики —`,` `,Math.floor(Object.values(n.seconds).reduce((e,t)=>e+t,0)/60)]})]}),le]}):v===5?(0,z.jsxs)(`div`,{className:`dashboard`,children:[(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsx)(`h2`,{children:n.name}),(0,z.jsxs)(`p`,{children:[`Уровень `,C,` · `,S,` XP · Python`]}),(0,z.jsx)(`a`,{className:`link`,href:`#settings`,children:`Редактировать профиль`})]}),se]}):(0,z.jsxs)(`section`,{className:`panel stack`,children:[(0,z.jsxs)(`label`,{children:[`Имя`,(0,z.jsx)(`input`,{defaultValue:n.name,maxLength:24,onBlur:e=>{b({name:e.target.value.trim()||n.name}),e.target.value=e.target.value.trim()||n.name}},u+n.name)]}),(0,z.jsx)(`h3`,{children:`Ежедневная цель`}),(0,z.jsx)(`div`,{className:`flex gap-2 flex-wrap`,children:[10,20,30].map(e=>(0,z.jsxs)(`button`,{className:`chip `+(n.goal===e?`active`:``),onClick:()=>b({goal:e}),children:[e,` мин`]},e))}),(0,z.jsx)(`p`,{children:`Время идёт в уроках и песочнице. После минуты без действий таймер делает паузу. Для серии решай хотя бы одно задание в день.`}),(0,z.jsxs)(`button`,{className:`link`,onClick:()=>b({light:!n.light}),children:[n.light?`Тёмная`:`Светлая`,` тема`]}),(0,z.jsx)(`h3`,{children:`Данные на этом устройстве`}),(0,z.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,z.jsx)(`button`,{className:`chip`,onClick:()=>Sr(n),children:`Экспорт JSON`}),(0,z.jsxs)(`label`,{className:`chip cursor-pointer`,children:[`Импорт JSON`,(0,z.jsx)(`input`,{type:`file`,className:`sr-only`,accept:`.json`,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t)try{if(t.size>1e6)throw Error();let e=un(JSON.parse(await t.text()));confirm(`Заменить текущий прогресс данными из файла?`)&&(r(e),d(`Прогресс загружен · `+e.name))}catch{d(`Некорректный файл прогресса`)}}})]})]}),(0,z.jsx)(`p`,{role:`status`,children:u})]})]})]},o)]})]})}var wr=(0,At.createRoot)(document.getElementById(`root`));pn().then(un).then(e=>wr.render((0,z.jsx)(Cr,{data:e,failed:!1}))).catch(()=>wr.render((0,z.jsx)(Cr,{data:on,failed:!0}))),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>console.warn(`Офлайн-режим недоступен`));export{wn as n,n as r,ar as t};