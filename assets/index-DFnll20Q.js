(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function ty(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ju={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function ny(){if(Mm)return xt;Mm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),y=Symbol.iterator;function _(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,R={};function x(z,ie,Ue){this.props=z,this.context=ie,this.refs=R,this.updater=Ue||E}x.prototype.isReactComponent={},x.prototype.setState=function(z,ie){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ie,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function g(){}g.prototype=x.prototype;function D(z,ie,Ue){this.props=z,this.context=ie,this.refs=R,this.updater=Ue||E}var A=D.prototype=new g;A.constructor=D,M(A,x.prototype),A.isPureReactComponent=!0;var w=Array.isArray,O=Object.prototype.hasOwnProperty,L={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function G(z,ie,Ue){var te,pe={},Te=null,ye=null;if(ie!=null)for(te in ie.ref!==void 0&&(ye=ie.ref),ie.key!==void 0&&(Te=""+ie.key),ie)O.call(ie,te)&&!k.hasOwnProperty(te)&&(pe[te]=ie[te]);var de=arguments.length-2;if(de===1)pe.children=Ue;else if(1<de){for(var Ee=Array(de),ke=0;ke<de;ke++)Ee[ke]=arguments[ke+2];pe.children=Ee}if(z&&z.defaultProps)for(te in de=z.defaultProps,de)pe[te]===void 0&&(pe[te]=de[te]);return{$$typeof:r,type:z,key:Te,ref:ye,props:pe,_owner:L.current}}function U(z,ie){return{$$typeof:r,type:z.type,key:ie,ref:z.ref,props:z.props,_owner:z._owner}}function C(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function B(z){var ie={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Ue){return ie[Ue]})}var K=/\/+/g;function X(z,ie){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):ie.toString(36)}function ne(z,ie,Ue,te,pe){var Te=typeof z;(Te==="undefined"||Te==="boolean")&&(z=null);var ye=!1;if(z===null)ye=!0;else switch(Te){case"string":case"number":ye=!0;break;case"object":switch(z.$$typeof){case r:case e:ye=!0}}if(ye)return ye=z,pe=pe(ye),z=te===""?"."+X(ye,0):te,w(pe)?(Ue="",z!=null&&(Ue=z.replace(K,"$&/")+"/"),ne(pe,ie,Ue,"",function(ke){return ke})):pe!=null&&(C(pe)&&(pe=U(pe,Ue+(!pe.key||ye&&ye.key===pe.key?"":(""+pe.key).replace(K,"$&/")+"/")+z)),ie.push(pe)),1;if(ye=0,te=te===""?".":te+":",w(z))for(var de=0;de<z.length;de++){Te=z[de];var Ee=te+X(Te,de);ye+=ne(Te,ie,Ue,Ee,pe)}else if(Ee=_(z),typeof Ee=="function")for(z=Ee.call(z),de=0;!(Te=z.next()).done;)Te=Te.value,Ee=te+X(Te,de++),ye+=ne(Te,ie,Ue,Ee,pe);else if(Te==="object")throw ie=String(z),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return ye}function ue(z,ie,Ue){if(z==null)return z;var te=[],pe=0;return ne(z,te,"","",function(Te){return ie.call(Ue,Te,pe++)}),te}function q(z){if(z._status===-1){var ie=z._result;ie=ie(),ie.then(function(Ue){(z._status===0||z._status===-1)&&(z._status=1,z._result=Ue)},function(Ue){(z._status===0||z._status===-1)&&(z._status=2,z._result=Ue)}),z._status===-1&&(z._status=0,z._result=ie)}if(z._status===1)return z._result.default;throw z._result}var ae={current:null},V={transition:null},fe={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:V,ReactCurrentOwner:L};function le(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:ue,forEach:function(z,ie,Ue){ue(z,function(){ie.apply(this,arguments)},Ue)},count:function(z){var ie=0;return ue(z,function(){ie++}),ie},toArray:function(z){return ue(z,function(ie){return ie})||[]},only:function(z){if(!C(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},xt.Component=x,xt.Fragment=t,xt.Profiler=a,xt.PureComponent=D,xt.StrictMode=s,xt.Suspense=d,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fe,xt.act=le,xt.cloneElement=function(z,ie,Ue){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var te=M({},z.props),pe=z.key,Te=z.ref,ye=z._owner;if(ie!=null){if(ie.ref!==void 0&&(Te=ie.ref,ye=L.current),ie.key!==void 0&&(pe=""+ie.key),z.type&&z.type.defaultProps)var de=z.type.defaultProps;for(Ee in ie)O.call(ie,Ee)&&!k.hasOwnProperty(Ee)&&(te[Ee]=ie[Ee]===void 0&&de!==void 0?de[Ee]:ie[Ee])}var Ee=arguments.length-2;if(Ee===1)te.children=Ue;else if(1<Ee){de=Array(Ee);for(var ke=0;ke<Ee;ke++)de[ke]=arguments[ke+2];te.children=de}return{$$typeof:r,type:z.type,key:pe,ref:Te,props:te,_owner:ye}},xt.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},xt.createElement=G,xt.createFactory=function(z){var ie=G.bind(null,z);return ie.type=z,ie},xt.createRef=function(){return{current:null}},xt.forwardRef=function(z){return{$$typeof:f,render:z}},xt.isValidElement=C,xt.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:q}},xt.memo=function(z,ie){return{$$typeof:h,type:z,compare:ie===void 0?null:ie}},xt.startTransition=function(z){var ie=V.transition;V.transition={};try{z()}finally{V.transition=ie}},xt.unstable_act=le,xt.useCallback=function(z,ie){return ae.current.useCallback(z,ie)},xt.useContext=function(z){return ae.current.useContext(z)},xt.useDebugValue=function(){},xt.useDeferredValue=function(z){return ae.current.useDeferredValue(z)},xt.useEffect=function(z,ie){return ae.current.useEffect(z,ie)},xt.useId=function(){return ae.current.useId()},xt.useImperativeHandle=function(z,ie,Ue){return ae.current.useImperativeHandle(z,ie,Ue)},xt.useInsertionEffect=function(z,ie){return ae.current.useInsertionEffect(z,ie)},xt.useLayoutEffect=function(z,ie){return ae.current.useLayoutEffect(z,ie)},xt.useMemo=function(z,ie){return ae.current.useMemo(z,ie)},xt.useReducer=function(z,ie,Ue){return ae.current.useReducer(z,ie,Ue)},xt.useRef=function(z){return ae.current.useRef(z)},xt.useState=function(z){return ae.current.useState(z)},xt.useSyncExternalStore=function(z,ie,Ue){return ae.current.useSyncExternalStore(z,ie,Ue)},xt.useTransition=function(){return ae.current.useTransition()},xt.version="18.3.1",xt}var wm;function a0(){return wm||(wm=1,ju.exports=ny()),ju.exports}var ge=a0();const S=ty(ge);var Ml={},$u={exports:{}},Nn={},Zu={exports:{}},Ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function iy(){return Tm||(Tm=1,(function(r){function e(V,fe){var le=V.length;V.push(fe);e:for(;0<le;){var z=le-1>>>1,ie=V[z];if(0<a(ie,fe))V[z]=fe,V[le]=ie,le=z;else break e}}function t(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var fe=V[0],le=V.pop();if(le!==fe){V[0]=le;e:for(var z=0,ie=V.length,Ue=ie>>>1;z<Ue;){var te=2*(z+1)-1,pe=V[te],Te=te+1,ye=V[Te];if(0>a(pe,le))Te<ie&&0>a(ye,pe)?(V[z]=ye,V[Te]=le,z=Te):(V[z]=pe,V[te]=le,z=te);else if(Te<ie&&0>a(ye,le))V[z]=ye,V[Te]=le,z=Te;else break e}}return fe}function a(V,fe){var le=V.sortIndex-fe.sortIndex;return le!==0?le:V.id-fe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();r.unstable_now=function(){return c.now()-f}}var d=[],h=[],m=1,y=null,_=3,E=!1,M=!1,R=!1,x=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(V){for(var fe=t(h);fe!==null;){if(fe.callback===null)s(h);else if(fe.startTime<=V)s(h),fe.sortIndex=fe.expirationTime,e(d,fe);else break;fe=t(h)}}function w(V){if(R=!1,A(V),!M)if(t(d)!==null)M=!0,q(O);else{var fe=t(h);fe!==null&&ae(w,fe.startTime-V)}}function O(V,fe){M=!1,R&&(R=!1,g(G),G=-1),E=!0;var le=_;try{for(A(fe),y=t(d);y!==null&&(!(y.expirationTime>fe)||V&&!B());){var z=y.callback;if(typeof z=="function"){y.callback=null,_=y.priorityLevel;var ie=z(y.expirationTime<=fe);fe=r.unstable_now(),typeof ie=="function"?y.callback=ie:y===t(d)&&s(d),A(fe)}else s(d);y=t(d)}if(y!==null)var Ue=!0;else{var te=t(h);te!==null&&ae(w,te.startTime-fe),Ue=!1}return Ue}finally{y=null,_=le,E=!1}}var L=!1,k=null,G=-1,U=5,C=-1;function B(){return!(r.unstable_now()-C<U)}function K(){if(k!==null){var V=r.unstable_now();C=V;var fe=!0;try{fe=k(!0,V)}finally{fe?X():(L=!1,k=null)}}else L=!1}var X;if(typeof D=="function")X=function(){D(K)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,ue=ne.port2;ne.port1.onmessage=K,X=function(){ue.postMessage(null)}}else X=function(){x(K,0)};function q(V){k=V,L||(L=!0,X())}function ae(V,fe){G=x(function(){V(r.unstable_now())},fe)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(V){V.callback=null},r.unstable_continueExecution=function(){M||E||(M=!0,q(O))},r.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<V?Math.floor(1e3/V):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_getFirstCallbackNode=function(){return t(d)},r.unstable_next=function(V){switch(_){case 1:case 2:case 3:var fe=3;break;default:fe=_}var le=_;_=fe;try{return V()}finally{_=le}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(V,fe){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var le=_;_=V;try{return fe()}finally{_=le}},r.unstable_scheduleCallback=function(V,fe,le){var z=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?z+le:z):le=z,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=le+ie,V={id:m++,callback:fe,priorityLevel:V,startTime:le,expirationTime:ie,sortIndex:-1},le>z?(V.sortIndex=le,e(h,V),t(d)===null&&V===t(h)&&(R?(g(G),G=-1):R=!0,ae(w,le-z))):(V.sortIndex=ie,e(d,V),M||E||(M=!0,q(O))),V},r.unstable_shouldYield=B,r.unstable_wrapCallback=function(V){var fe=_;return function(){var le=_;_=fe;try{return V.apply(this,arguments)}finally{_=le}}}})(Ku)),Ku}var Rm;function ry(){return Rm||(Rm=1,Zu.exports=iy()),Zu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function sy(){if(Am)return Nn;Am=1;var r=a0(),e=ry();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},y={};function _(n){return d.call(y,n)?!0:d.call(m,n)?!1:h.test(n)?y[n]=!0:(m[n]=!0,!1)}function E(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,o,u){if(i===null||typeof i>"u"||E(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,o,u,p,v,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,D);x[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,D);x[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,D);x[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,i,o,u){var p=x.hasOwnProperty(i)?x[i]:null;(p!==null?p.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,p,u)&&(o=null),u||p===null?_(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):p.mustUseProperty?n[p.propertyName]=o===null?p.type===3?!1:"":o:(i=p.attributeName,u=p.attributeNamespace,o===null?n.removeAttribute(i):(p=p.type,o=p===3||p===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var w=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),L=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),V=Symbol.iterator;function fe(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,z;function ie(n){if(z===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Ue=!1;function te(n,i){if(!n||Ue)return"";Ue=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var u=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){u=re}n.call(i.prototype)}else{try{throw Error()}catch(re){u=re}n()}}catch(re){if(re&&u&&typeof re.stack=="string"){for(var p=re.stack.split(`
`),v=u.stack.split(`
`),T=p.length-1,I=v.length-1;1<=T&&0<=I&&p[T]!==v[I];)I--;for(;1<=T&&0<=I;T--,I--)if(p[T]!==v[I]){if(T!==1||I!==1)do if(T--,I--,0>I||p[T]!==v[I]){var H=`
`+p[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=I);break}}}finally{Ue=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ie(n):""}function pe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=te(n.type,!1),n;case 11:return n=te(n.type.render,!1),n;case 1:return n=te(n.type,!0),n;default:return""}}function Te(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case L:return"Portal";case U:return"Profiler";case G:return"StrictMode";case X:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case K:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:Te(n.type)||"Memo";case q:i=n._payload,n=n._init;try{return Te(n(i))}catch{}}return null}function ye(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function de(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ee(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ke(n){var i=Ee(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,v=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){u=""+T,v.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(T){u=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Je(n){n._valueTracker||(n._valueTracker=ke(n))}function he(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=Ee(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function we(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function F(n,i){var o=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Qe(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=de(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ae(n,i){i=i.checked,i!=null&&A(n,"checked",i,!1)}function Ge(n,i){Ae(n,i);var o=de(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?st(n,i.type,o):i.hasOwnProperty("defaultValue")&&st(n,i.type,de(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ne(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function st(n,i,o){(i!=="number"||we(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Be=Array.isArray;function N(n,i,o,u){if(n=n.options,i){i={};for(var p=0;p<o.length;p++)i["$"+o[p]]=!0;for(o=0;o<n.length;o++)p=i.hasOwnProperty("$"+n[o].value),n[o].selected!==p&&(n[o].selected=p),p&&u&&(n[o].defaultSelected=!0)}else{for(o=""+de(o),i=null,p=0;p<n.length;p++){if(n[p].value===o){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function b(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Be(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:de(o)}}function me(n,i){var o=de(i.value),u=de(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ve(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $e(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ve(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,We=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,p){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function mt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qe=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){qe.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ce[i]=Ce[n]})});function lt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+i).trim():i+"px"}function ct(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,p=lt(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,p):n[o]=p}}var Ye=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(Ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ht(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ie=null,ce=null,_e=null;function Ve(n){if(n=Ca(n)){if(typeof Ie!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Oo(i),Ie(n.stateNode,n.type,i))}}function Oe(n){ce?_e?_e.push(n):_e=[n]:ce=n}function pt(){if(ce){var n=ce,i=_e;if(_e=ce=null,Ve(n),i)for(n=0;n<i.length;n++)Ve(i[n])}}function kt(n,i){return n(i)}function jt(){}var wt=!1;function Rn(n,i,o){if(wt)return n(i,o);wt=!0;try{return kt(n,i,o)}finally{wt=!1,(ce!==null||_e!==null)&&(jt(),pt())}}function _n(n,i){var o=n.stateNode;if(o===null)return null;var u=Oo(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var ls=!1;if(f)try{var Ki={};Object.defineProperty(Ki,"passive",{get:function(){ls=!0}}),window.addEventListener("test",Ki,Ki),window.removeEventListener("test",Ki,Ki)}catch{ls=!1}function Ai(n,i,o,u,p,v,T,I,H){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(Me){this.onError(Me)}}var Ci=!1,Lr=null,Nr=!1,Ji=null,_o={onError:function(n){Ci=!0,Lr=n}};function cs(n,i,o,u,p,v,T,I,H){Ci=!1,Lr=null,Ai.apply(_o,arguments)}function yo(n,i,o,u,p,v,T,I,H){if(cs.apply(this,arguments),Ci){if(Ci){var re=Lr;Ci=!1,Lr=null}else throw Error(t(198));Nr||(Nr=!0,Ji=re)}}function mi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function xo(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Eo(n){if(mi(n)!==n)throw Error(t(188))}function gc(n){var i=n.alternate;if(!i){if(i=mi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var p=o.return;if(p===null)break;var v=p.alternate;if(v===null){if(u=p.return,u!==null){o=u;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===o)return Eo(p),n;if(v===u)return Eo(p),i;v=v.sibling}throw Error(t(188))}if(o.return!==u.return)o=p,u=v;else{for(var T=!1,I=p.child;I;){if(I===o){T=!0,o=p,u=v;break}if(I===u){T=!0,u=p,o=v;break}I=I.sibling}if(!T){for(I=v.child;I;){if(I===o){T=!0,o=v,u=p;break}if(I===u){T=!0,u=v,o=p;break}I=I.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function P(n){return n=gc(n),n!==null?$(n):null}function $(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=$(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Le=e.unstable_requestPaint,be=e.unstable_now,et=e.unstable_getCurrentPriorityLevel,Ze=e.unstable_ImmediatePriority,ut=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,tt=e.unstable_LowPriority,St=e.unstable_IdlePriority,bt=null,Et=null;function un(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(bt,n,void 0,(n.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:At,it=Math.log,ei=Math.LN2;function At(n){return n>>>=0,n===0?32:31-(it(n)/ei|0)|0}var fn=64,ti=4194304;function $t(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function gi(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,p=n.suspendedLanes,v=n.pingedLanes,T=o&268435455;if(T!==0){var I=T&~p;I!==0?u=$t(I):(v&=T,v!==0&&(u=$t(v)))}else T=o&~p,T!==0?u=$t(T):v!==0&&(u=$t(v));if(u===0)return 0;if(i!==0&&i!==u&&(i&p)===0&&(p=u&-u,v=i&-i,p>=v||p===16&&(v&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-gt(i),p=1<<o,u|=n[o],i&=~p;return u}function Dt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Hn(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-gt(v),I=1<<T,H=p[T];H===-1?((I&o)===0||(I&u)!==0)&&(p[T]=Dt(I,i)):H<=i&&(n.expiredLanes|=I),v&=~I}}function bi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function yn(){var n=fn;return fn<<=1,(fn&4194240)===0&&(fn=64),n}function Gn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function An(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-gt(i),n[i]=o}function So(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var p=31-gt(o),v=1<<p;i[p]=0,u[p]=-1,n[p]=-1,o&=~v}}function vc(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-gt(o),p=1<<u;p&i|n[u]&i&&(n[u]|=i),o&=~p}}var Ut=0;function th(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var nh,_c,ih,rh,sh,yc=!1,Mo=[],Qi=null,er=null,tr=null,da=new Map,ha=new Map,nr=[],Mv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ah(n,i){switch(n){case"focusin":case"focusout":Qi=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":da.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(i.pointerId)}}function pa(n,i,o,u,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:v,targetContainers:[p]},i!==null&&(i=Ca(i),i!==null&&_c(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function wv(n,i,o,u,p){switch(i){case"focusin":return Qi=pa(Qi,n,i,o,u,p),!0;case"dragenter":return er=pa(er,n,i,o,u,p),!0;case"mouseover":return tr=pa(tr,n,i,o,u,p),!0;case"pointerover":var v=p.pointerId;return da.set(v,pa(da.get(v)||null,n,i,o,u,p)),!0;case"gotpointercapture":return v=p.pointerId,ha.set(v,pa(ha.get(v)||null,n,i,o,u,p)),!0}return!1}function oh(n){var i=Dr(n.target);if(i!==null){var o=mi(i);if(o!==null){if(i=o.tag,i===13){if(i=xo(o),i!==null){n.blockedOn=i,sh(n.priority,function(){ih(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);Pt=u,o.target.dispatchEvent(u),Pt=null}else return i=Ca(o),i!==null&&_c(i),n.blockedOn=o,!1;i.shift()}return!0}function lh(n,i,o){wo(n)&&o.delete(i)}function Tv(){yc=!1,Qi!==null&&wo(Qi)&&(Qi=null),er!==null&&wo(er)&&(er=null),tr!==null&&wo(tr)&&(tr=null),da.forEach(lh),ha.forEach(lh)}function ma(n,i){n.blockedOn===i&&(n.blockedOn=null,yc||(yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Tv)))}function ga(n){function i(p){return ma(p,n)}if(0<Mo.length){ma(Mo[0],n);for(var o=1;o<Mo.length;o++){var u=Mo[o];u.blockedOn===n&&(u.blockedOn=null)}}for(Qi!==null&&ma(Qi,n),er!==null&&ma(er,n),tr!==null&&ma(tr,n),da.forEach(i),ha.forEach(i),o=0;o<nr.length;o++)u=nr[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<nr.length&&(o=nr[0],o.blockedOn===null);)oh(o),o.blockedOn===null&&nr.shift()}var us=w.ReactCurrentBatchConfig,To=!0;function Rv(n,i,o,u){var p=Ut,v=us.transition;us.transition=null;try{Ut=1,xc(n,i,o,u)}finally{Ut=p,us.transition=v}}function Av(n,i,o,u){var p=Ut,v=us.transition;us.transition=null;try{Ut=4,xc(n,i,o,u)}finally{Ut=p,us.transition=v}}function xc(n,i,o,u){if(To){var p=Ec(n,i,o,u);if(p===null)Oc(n,i,u,Ro,o),ah(n,u);else if(wv(p,n,i,o,u))u.stopPropagation();else if(ah(n,u),i&4&&-1<Mv.indexOf(n)){for(;p!==null;){var v=Ca(p);if(v!==null&&nh(v),v=Ec(n,i,o,u),v===null&&Oc(n,i,u,Ro,o),v===p)break;p=v}p!==null&&u.stopPropagation()}else Oc(n,i,u,null,o)}}var Ro=null;function Ec(n,i,o,u){if(Ro=null,n=j(u),n=Dr(n),n!==null)if(i=mi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=xo(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ro=n,null}function ch(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(et()){case Ze:return 1;case ut:return 4;case dt:case tt:return 16;case St:return 536870912;default:return 16}default:return 16}}var ir=null,Sc=null,Ao=null;function uh(){if(Ao)return Ao;var n,i=Sc,o=i.length,u,p="value"in ir?ir.value:ir.textContent,v=p.length;for(n=0;n<o&&i[n]===p[n];n++);var T=o-n;for(u=1;u<=T&&i[o-u]===p[v-u];u++);return Ao=p.slice(n,1<u?1-u:void 0)}function Co(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function bo(){return!0}function fh(){return!1}function In(n){function i(o,u,p,v,T){this._reactName=o,this._targetInst=p,this.type=u,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(o=n[I],this[I]=o?o(v):v[I]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?bo:fh,this.isPropagationStopped=fh,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=bo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=bo)},persist:function(){},isPersistent:bo}),i}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mc=In(fs),va=le({},fs,{view:0,detail:0}),Cv=In(va),wc,Tc,_a,Po=le({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ac,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==_a&&(_a&&n.type==="mousemove"?(wc=n.screenX-_a.screenX,Tc=n.screenY-_a.screenY):Tc=wc=0,_a=n),wc)},movementY:function(n){return"movementY"in n?n.movementY:Tc}}),dh=In(Po),bv=le({},Po,{dataTransfer:0}),Pv=In(bv),Uv=le({},va,{relatedTarget:0}),Rc=In(Uv),Lv=le({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),Nv=In(Lv),Dv=le({},fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Iv=In(Dv),Fv=le({},fs,{data:0}),hh=In(Fv),kv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ov={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=zv[n])?!!i[n]:!1}function Ac(){return Bv}var Vv=le({},va,{key:function(n){if(n.key){var i=kv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Co(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ov[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ac,charCode:function(n){return n.type==="keypress"?Co(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Co(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Hv=In(Vv),Gv=le({},Po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ph=In(Gv),Wv=le({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ac}),Xv=In(Wv),qv=le({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yv=In(qv),jv=le({},Po,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),$v=In(jv),Zv=[9,13,27,32],Cc=f&&"CompositionEvent"in window,ya=null;f&&"documentMode"in document&&(ya=document.documentMode);var Kv=f&&"TextEvent"in window&&!ya,mh=f&&(!Cc||ya&&8<ya&&11>=ya),gh=" ",vh=!1;function _h(n,i){switch(n){case"keyup":return Zv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ds=!1;function Jv(n,i){switch(n){case"compositionend":return yh(i);case"keypress":return i.which!==32?null:(vh=!0,gh);case"textInput":return n=i.data,n===gh&&vh?null:n;default:return null}}function Qv(n,i){if(ds)return n==="compositionend"||!Cc&&_h(n,i)?(n=uh(),Ao=Sc=ir=null,ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return mh&&i.locale!=="ko"?null:i.data;default:return null}}var e_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!e_[n.type]:i==="textarea"}function Eh(n,i,o,u){Oe(u),i=Io(i,"onChange"),0<i.length&&(o=new Mc("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var xa=null,Ea=null;function t_(n){zh(n,0)}function Uo(n){var i=vs(n);if(he(i))return n}function n_(n,i){if(n==="change")return i}var Sh=!1;if(f){var bc;if(f){var Pc="oninput"in document;if(!Pc){var Mh=document.createElement("div");Mh.setAttribute("oninput","return;"),Pc=typeof Mh.oninput=="function"}bc=Pc}else bc=!1;Sh=bc&&(!document.documentMode||9<document.documentMode)}function wh(){xa&&(xa.detachEvent("onpropertychange",Th),Ea=xa=null)}function Th(n){if(n.propertyName==="value"&&Uo(Ea)){var i=[];Eh(i,Ea,n,j(n)),Rn(t_,i)}}function i_(n,i,o){n==="focusin"?(wh(),xa=i,Ea=o,xa.attachEvent("onpropertychange",Th)):n==="focusout"&&wh()}function r_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Uo(Ea)}function s_(n,i){if(n==="click")return Uo(i)}function a_(n,i){if(n==="input"||n==="change")return Uo(i)}function o_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ni=typeof Object.is=="function"?Object.is:o_;function Sa(n,i){if(ni(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var p=o[u];if(!d.call(i,p)||!ni(n[p],i[p]))return!1}return!0}function Rh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ah(n,i){var o=Rh(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Rh(o)}}function Ch(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ch(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function bh(){for(var n=window,i=we();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=we(n.document)}return i}function Uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function l_(n){var i=bh(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Ch(o.ownerDocument.documentElement,o)){if(u!==null&&Uc(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=o.textContent.length,v=Math.min(u.start,p);u=u.end===void 0?v:Math.min(u.end,p),!n.extend&&v>u&&(p=u,u=v,v=p),p=Ah(o,v);var T=Ah(o,u);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),v>u?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var c_=f&&"documentMode"in document&&11>=document.documentMode,hs=null,Lc=null,Ma=null,Nc=!1;function Ph(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Nc||hs==null||hs!==we(u)||(u=hs,"selectionStart"in u&&Uc(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ma&&Sa(Ma,u)||(Ma=u,u=Io(Lc,"onSelect"),0<u.length&&(i=new Mc("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=hs)))}function Lo(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ps={animationend:Lo("Animation","AnimationEnd"),animationiteration:Lo("Animation","AnimationIteration"),animationstart:Lo("Animation","AnimationStart"),transitionend:Lo("Transition","TransitionEnd")},Dc={},Uh={};f&&(Uh=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function No(n){if(Dc[n])return Dc[n];if(!ps[n])return n;var i=ps[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Uh)return Dc[n]=i[o];return n}var Lh=No("animationend"),Nh=No("animationiteration"),Dh=No("animationstart"),Ih=No("transitionend"),Fh=new Map,kh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function rr(n,i){Fh.set(n,i),l(i,[n])}for(var Ic=0;Ic<kh.length;Ic++){var Fc=kh[Ic],u_=Fc.toLowerCase(),f_=Fc[0].toUpperCase()+Fc.slice(1);rr(u_,"on"+f_)}rr(Lh,"onAnimationEnd"),rr(Nh,"onAnimationIteration"),rr(Dh,"onAnimationStart"),rr("dblclick","onDoubleClick"),rr("focusin","onFocus"),rr("focusout","onBlur"),rr(Ih,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d_=new Set("cancel close invalid load scroll toggle".split(" ").concat(wa));function Oh(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,yo(u,i,void 0,n),n.currentTarget=null}function zh(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],p=u.event;u=u.listeners;e:{var v=void 0;if(i)for(var T=u.length-1;0<=T;T--){var I=u[T],H=I.instance,re=I.currentTarget;if(I=I.listener,H!==v&&p.isPropagationStopped())break e;Oh(p,I,re),v=H}else for(T=0;T<u.length;T++){if(I=u[T],H=I.instance,re=I.currentTarget,I=I.listener,H!==v&&p.isPropagationStopped())break e;Oh(p,I,re),v=H}}}if(Nr)throw n=Ji,Nr=!1,Ji=null,n}function Ot(n,i){var o=i[Wc];o===void 0&&(o=i[Wc]=new Set);var u=n+"__bubble";o.has(u)||(Bh(i,n,2,!1),o.add(u))}function kc(n,i,o){var u=0;i&&(u|=4),Bh(o,n,u,i)}var Do="_reactListening"+Math.random().toString(36).slice(2);function Ta(n){if(!n[Do]){n[Do]=!0,s.forEach(function(o){o!=="selectionchange"&&(d_.has(o)||kc(o,!1,n),kc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Do]||(i[Do]=!0,kc("selectionchange",!1,i))}}function Bh(n,i,o,u){switch(ch(i)){case 1:var p=Rv;break;case 4:p=Av;break;default:p=xc}o=p.bind(null,i,o,n),p=void 0,!ls||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(i,o,{capture:!0,passive:p}):n.addEventListener(i,o,!0):p!==void 0?n.addEventListener(i,o,{passive:p}):n.addEventListener(i,o,!1)}function Oc(n,i,o,u,p){var v=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var T=u.tag;if(T===3||T===4){var I=u.stateNode.containerInfo;if(I===p||I.nodeType===8&&I.parentNode===p)break;if(T===4)for(T=u.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;T=T.return}for(;I!==null;){if(T=Dr(I),T===null)return;if(H=T.tag,H===5||H===6){u=v=T;continue e}I=I.parentNode}}u=u.return}Rn(function(){var re=v,Me=j(o),Re=[];e:{var Se=Fh.get(n);if(Se!==void 0){var He=Mc,je=n;switch(n){case"keypress":if(Co(o)===0)break e;case"keydown":case"keyup":He=Hv;break;case"focusin":je="focus",He=Rc;break;case"focusout":je="blur",He=Rc;break;case"beforeblur":case"afterblur":He=Rc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=dh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Pv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=Xv;break;case Lh:case Nh:case Dh:He=Nv;break;case Ih:He=Yv;break;case"scroll":He=Cv;break;case"wheel":He=$v;break;case"copy":case"cut":case"paste":He=Iv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=ph}var Ke=(i&4)!==0,Xt=!Ke&&n==="scroll",J=Ke?Se!==null?Se+"Capture":null:Se;Ke=[];for(var Y=re,ee;Y!==null;){ee=Y;var Pe=ee.stateNode;if(ee.tag===5&&Pe!==null&&(ee=Pe,J!==null&&(Pe=_n(Y,J),Pe!=null&&Ke.push(Ra(Y,Pe,ee)))),Xt)break;Y=Y.return}0<Ke.length&&(Se=new He(Se,je,null,o,Me),Re.push({event:Se,listeners:Ke}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Se&&o!==Pt&&(je=o.relatedTarget||o.fromElement)&&(Dr(je)||je[Pi]))break e;if((He||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,He?(je=o.relatedTarget||o.toElement,He=re,je=je?Dr(je):null,je!==null&&(Xt=mi(je),je!==Xt||je.tag!==5&&je.tag!==6)&&(je=null)):(He=null,je=re),He!==je)){if(Ke=dh,Pe="onMouseLeave",J="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=ph,Pe="onPointerLeave",J="onPointerEnter",Y="pointer"),Xt=He==null?Se:vs(He),ee=je==null?Se:vs(je),Se=new Ke(Pe,Y+"leave",He,o,Me),Se.target=Xt,Se.relatedTarget=ee,Pe=null,Dr(Me)===re&&(Ke=new Ke(J,Y+"enter",je,o,Me),Ke.target=ee,Ke.relatedTarget=Xt,Pe=Ke),Xt=Pe,He&&je)t:{for(Ke=He,J=je,Y=0,ee=Ke;ee;ee=ms(ee))Y++;for(ee=0,Pe=J;Pe;Pe=ms(Pe))ee++;for(;0<Y-ee;)Ke=ms(Ke),Y--;for(;0<ee-Y;)J=ms(J),ee--;for(;Y--;){if(Ke===J||J!==null&&Ke===J.alternate)break t;Ke=ms(Ke),J=ms(J)}Ke=null}else Ke=null;He!==null&&Vh(Re,Se,He,Ke,!1),je!==null&&Xt!==null&&Vh(Re,Xt,je,Ke,!0)}}e:{if(Se=re?vs(re):window,He=Se.nodeName&&Se.nodeName.toLowerCase(),He==="select"||He==="input"&&Se.type==="file")var nt=n_;else if(xh(Se))if(Sh)nt=a_;else{nt=r_;var at=i_}else(He=Se.nodeName)&&He.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(nt=s_);if(nt&&(nt=nt(n,re))){Eh(Re,nt,o,Me);break e}at&&at(n,Se,re),n==="focusout"&&(at=Se._wrapperState)&&at.controlled&&Se.type==="number"&&st(Se,"number",Se.value)}switch(at=re?vs(re):window,n){case"focusin":(xh(at)||at.contentEditable==="true")&&(hs=at,Lc=re,Ma=null);break;case"focusout":Ma=Lc=hs=null;break;case"mousedown":Nc=!0;break;case"contextmenu":case"mouseup":case"dragend":Nc=!1,Ph(Re,o,Me);break;case"selectionchange":if(c_)break;case"keydown":case"keyup":Ph(Re,o,Me)}var ot;if(Cc)e:{switch(n){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else ds?_h(n,o)&&(ft="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(ft="onCompositionStart");ft&&(mh&&o.locale!=="ko"&&(ds||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&ds&&(ot=uh()):(ir=Me,Sc="value"in ir?ir.value:ir.textContent,ds=!0)),at=Io(re,ft),0<at.length&&(ft=new hh(ft,n,null,o,Me),Re.push({event:ft,listeners:at}),ot?ft.data=ot:(ot=yh(o),ot!==null&&(ft.data=ot)))),(ot=Kv?Jv(n,o):Qv(n,o))&&(re=Io(re,"onBeforeInput"),0<re.length&&(Me=new hh("onBeforeInput","beforeinput",null,o,Me),Re.push({event:Me,listeners:re}),Me.data=ot))}zh(Re,i)})}function Ra(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Io(n,i){for(var o=i+"Capture",u=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=_n(n,o),v!=null&&u.unshift(Ra(n,v,p)),v=_n(n,i),v!=null&&u.push(Ra(n,v,p))),n=n.return}return u}function ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Vh(n,i,o,u,p){for(var v=i._reactName,T=[];o!==null&&o!==u;){var I=o,H=I.alternate,re=I.stateNode;if(H!==null&&H===u)break;I.tag===5&&re!==null&&(I=re,p?(H=_n(o,v),H!=null&&T.unshift(Ra(o,H,I))):p||(H=_n(o,v),H!=null&&T.push(Ra(o,H,I)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var h_=/\r\n?/g,p_=/\u0000|\uFFFD/g;function Hh(n){return(typeof n=="string"?n:""+n).replace(h_,`
`).replace(p_,"")}function Fo(n,i,o){if(i=Hh(i),Hh(n)!==i&&o)throw Error(t(425))}function ko(){}var zc=null,Bc=null;function Vc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hc=typeof setTimeout=="function"?setTimeout:void 0,m_=typeof clearTimeout=="function"?clearTimeout:void 0,Gh=typeof Promise=="function"?Promise:void 0,g_=typeof queueMicrotask=="function"?queueMicrotask:typeof Gh<"u"?function(n){return Gh.resolve(null).then(n).catch(v_)}:Hc;function v_(n){setTimeout(function(){throw n})}function Gc(n,i){var o=i,u=0;do{var p=o.nextSibling;if(n.removeChild(o),p&&p.nodeType===8)if(o=p.data,o==="/$"){if(u===0){n.removeChild(p),ga(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=p}while(o);ga(i)}function sr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Wh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var gs=Math.random().toString(36).slice(2),vi="__reactFiber$"+gs,Aa="__reactProps$"+gs,Pi="__reactContainer$"+gs,Wc="__reactEvents$"+gs,__="__reactListeners$"+gs,y_="__reactHandles$"+gs;function Dr(n){var i=n[vi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Pi]||o[vi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Wh(n);n!==null;){if(o=n[vi])return o;n=Wh(n)}return i}n=o,o=n.parentNode}return null}function Ca(n){return n=n[vi]||n[Pi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function vs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Oo(n){return n[Aa]||null}var Xc=[],_s=-1;function ar(n){return{current:n}}function zt(n){0>_s||(n.current=Xc[_s],Xc[_s]=null,_s--)}function Ft(n,i){_s++,Xc[_s]=n.current,n.current=i}var or={},dn=ar(or),Cn=ar(!1),Ir=or;function ys(n,i){var o=n.type.contextTypes;if(!o)return or;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in o)p[v]=i[v];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function bn(n){return n=n.childContextTypes,n!=null}function zo(){zt(Cn),zt(dn)}function Xh(n,i,o){if(dn.current!==or)throw Error(t(168));Ft(dn,i),Ft(Cn,o)}function qh(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var p in u)if(!(p in i))throw Error(t(108,ye(n)||"Unknown",p));return le({},o,u)}function Bo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||or,Ir=dn.current,Ft(dn,n),Ft(Cn,Cn.current),!0}function Yh(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=qh(n,i,Ir),u.__reactInternalMemoizedMergedChildContext=n,zt(Cn),zt(dn),Ft(dn,n)):zt(Cn),Ft(Cn,o)}var Ui=null,Vo=!1,qc=!1;function jh(n){Ui===null?Ui=[n]:Ui.push(n)}function x_(n){Vo=!0,jh(n)}function lr(){if(!qc&&Ui!==null){qc=!0;var n=0,i=Ut;try{var o=Ui;for(Ut=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}Ui=null,Vo=!1}catch(p){throw Ui!==null&&(Ui=Ui.slice(n+1)),se(Ze,lr),p}finally{Ut=i,qc=!1}}return null}var xs=[],Es=0,Ho=null,Go=0,Wn=[],Xn=0,Fr=null,Li=1,Ni="";function kr(n,i){xs[Es++]=Go,xs[Es++]=Ho,Ho=n,Go=i}function $h(n,i,o){Wn[Xn++]=Li,Wn[Xn++]=Ni,Wn[Xn++]=Fr,Fr=n;var u=Li;n=Ni;var p=32-gt(u)-1;u&=~(1<<p),o+=1;var v=32-gt(i)+p;if(30<v){var T=p-p%5;v=(u&(1<<T)-1).toString(32),u>>=T,p-=T,Li=1<<32-gt(i)+p|o<<p|u,Ni=v+n}else Li=1<<v|o<<p|u,Ni=n}function Yc(n){n.return!==null&&(kr(n,1),$h(n,1,0))}function jc(n){for(;n===Ho;)Ho=xs[--Es],xs[Es]=null,Go=xs[--Es],xs[Es]=null;for(;n===Fr;)Fr=Wn[--Xn],Wn[Xn]=null,Ni=Wn[--Xn],Wn[Xn]=null,Li=Wn[--Xn],Wn[Xn]=null}var Fn=null,kn=null,Bt=!1,ii=null;function Zh(n,i){var o=$n(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Kh(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Fn=n,kn=sr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Fn=n,kn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Fr!==null?{id:Li,overflow:Ni}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=$n(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Fn=n,kn=null,!0):!1;default:return!1}}function $c(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zc(n){if(Bt){var i=kn;if(i){var o=i;if(!Kh(n,i)){if($c(n))throw Error(t(418));i=sr(o.nextSibling);var u=Fn;i&&Kh(n,i)?Zh(u,o):(n.flags=n.flags&-4097|2,Bt=!1,Fn=n)}}else{if($c(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,Fn=n}}}function Jh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Fn=n}function Wo(n){if(n!==Fn)return!1;if(!Bt)return Jh(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Vc(n.type,n.memoizedProps)),i&&(i=kn)){if($c(n))throw Qh(),Error(t(418));for(;i;)Zh(n,i),i=sr(i.nextSibling)}if(Jh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){kn=sr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}kn=null}}else kn=Fn?sr(n.stateNode.nextSibling):null;return!0}function Qh(){for(var n=kn;n;)n=sr(n.nextSibling)}function Ss(){kn=Fn=null,Bt=!1}function Kc(n){ii===null?ii=[n]:ii.push(n)}var E_=w.ReactCurrentBatchConfig;function ba(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var p=u,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(T){var I=p.refs;T===null?delete I[v]:I[v]=T},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Xo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function ep(n){var i=n._init;return i(n._payload)}function tp(n){function i(J,Y){if(n){var ee=J.deletions;ee===null?(J.deletions=[Y],J.flags|=16):ee.push(Y)}}function o(J,Y){if(!n)return null;for(;Y!==null;)i(J,Y),Y=Y.sibling;return null}function u(J,Y){for(J=new Map;Y!==null;)Y.key!==null?J.set(Y.key,Y):J.set(Y.index,Y),Y=Y.sibling;return J}function p(J,Y){return J=gr(J,Y),J.index=0,J.sibling=null,J}function v(J,Y,ee){return J.index=ee,n?(ee=J.alternate,ee!==null?(ee=ee.index,ee<Y?(J.flags|=2,Y):ee):(J.flags|=2,Y)):(J.flags|=1048576,Y)}function T(J){return n&&J.alternate===null&&(J.flags|=2),J}function I(J,Y,ee,Pe){return Y===null||Y.tag!==6?(Y=Hu(ee,J.mode,Pe),Y.return=J,Y):(Y=p(Y,ee),Y.return=J,Y)}function H(J,Y,ee,Pe){var nt=ee.type;return nt===k?Me(J,Y,ee.props.children,Pe,ee.key):Y!==null&&(Y.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===q&&ep(nt)===Y.type)?(Pe=p(Y,ee.props),Pe.ref=ba(J,Y,ee),Pe.return=J,Pe):(Pe=ml(ee.type,ee.key,ee.props,null,J.mode,Pe),Pe.ref=ba(J,Y,ee),Pe.return=J,Pe)}function re(J,Y,ee,Pe){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ee.containerInfo||Y.stateNode.implementation!==ee.implementation?(Y=Gu(ee,J.mode,Pe),Y.return=J,Y):(Y=p(Y,ee.children||[]),Y.return=J,Y)}function Me(J,Y,ee,Pe,nt){return Y===null||Y.tag!==7?(Y=Xr(ee,J.mode,Pe,nt),Y.return=J,Y):(Y=p(Y,ee),Y.return=J,Y)}function Re(J,Y,ee){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Hu(""+Y,J.mode,ee),Y.return=J,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case O:return ee=ml(Y.type,Y.key,Y.props,null,J.mode,ee),ee.ref=ba(J,null,Y),ee.return=J,ee;case L:return Y=Gu(Y,J.mode,ee),Y.return=J,Y;case q:var Pe=Y._init;return Re(J,Pe(Y._payload),ee)}if(Be(Y)||fe(Y))return Y=Xr(Y,J.mode,ee,null),Y.return=J,Y;Xo(J,Y)}return null}function Se(J,Y,ee,Pe){var nt=Y!==null?Y.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return nt!==null?null:I(J,Y,""+ee,Pe);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case O:return ee.key===nt?H(J,Y,ee,Pe):null;case L:return ee.key===nt?re(J,Y,ee,Pe):null;case q:return nt=ee._init,Se(J,Y,nt(ee._payload),Pe)}if(Be(ee)||fe(ee))return nt!==null?null:Me(J,Y,ee,Pe,null);Xo(J,ee)}return null}function He(J,Y,ee,Pe,nt){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return J=J.get(ee)||null,I(Y,J,""+Pe,nt);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case O:return J=J.get(Pe.key===null?ee:Pe.key)||null,H(Y,J,Pe,nt);case L:return J=J.get(Pe.key===null?ee:Pe.key)||null,re(Y,J,Pe,nt);case q:var at=Pe._init;return He(J,Y,ee,at(Pe._payload),nt)}if(Be(Pe)||fe(Pe))return J=J.get(ee)||null,Me(Y,J,Pe,nt,null);Xo(Y,Pe)}return null}function je(J,Y,ee,Pe){for(var nt=null,at=null,ot=Y,ft=Y=0,rn=null;ot!==null&&ft<ee.length;ft++){ot.index>ft?(rn=ot,ot=null):rn=ot.sibling;var Ct=Se(J,ot,ee[ft],Pe);if(Ct===null){ot===null&&(ot=rn);break}n&&ot&&Ct.alternate===null&&i(J,ot),Y=v(Ct,Y,ft),at===null?nt=Ct:at.sibling=Ct,at=Ct,ot=rn}if(ft===ee.length)return o(J,ot),Bt&&kr(J,ft),nt;if(ot===null){for(;ft<ee.length;ft++)ot=Re(J,ee[ft],Pe),ot!==null&&(Y=v(ot,Y,ft),at===null?nt=ot:at.sibling=ot,at=ot);return Bt&&kr(J,ft),nt}for(ot=u(J,ot);ft<ee.length;ft++)rn=He(ot,J,ft,ee[ft],Pe),rn!==null&&(n&&rn.alternate!==null&&ot.delete(rn.key===null?ft:rn.key),Y=v(rn,Y,ft),at===null?nt=rn:at.sibling=rn,at=rn);return n&&ot.forEach(function(vr){return i(J,vr)}),Bt&&kr(J,ft),nt}function Ke(J,Y,ee,Pe){var nt=fe(ee);if(typeof nt!="function")throw Error(t(150));if(ee=nt.call(ee),ee==null)throw Error(t(151));for(var at=nt=null,ot=Y,ft=Y=0,rn=null,Ct=ee.next();ot!==null&&!Ct.done;ft++,Ct=ee.next()){ot.index>ft?(rn=ot,ot=null):rn=ot.sibling;var vr=Se(J,ot,Ct.value,Pe);if(vr===null){ot===null&&(ot=rn);break}n&&ot&&vr.alternate===null&&i(J,ot),Y=v(vr,Y,ft),at===null?nt=vr:at.sibling=vr,at=vr,ot=rn}if(Ct.done)return o(J,ot),Bt&&kr(J,ft),nt;if(ot===null){for(;!Ct.done;ft++,Ct=ee.next())Ct=Re(J,Ct.value,Pe),Ct!==null&&(Y=v(Ct,Y,ft),at===null?nt=Ct:at.sibling=Ct,at=Ct);return Bt&&kr(J,ft),nt}for(ot=u(J,ot);!Ct.done;ft++,Ct=ee.next())Ct=He(ot,J,ft,Ct.value,Pe),Ct!==null&&(n&&Ct.alternate!==null&&ot.delete(Ct.key===null?ft:Ct.key),Y=v(Ct,Y,ft),at===null?nt=Ct:at.sibling=Ct,at=Ct);return n&&ot.forEach(function(ey){return i(J,ey)}),Bt&&kr(J,ft),nt}function Xt(J,Y,ee,Pe){if(typeof ee=="object"&&ee!==null&&ee.type===k&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case O:e:{for(var nt=ee.key,at=Y;at!==null;){if(at.key===nt){if(nt=ee.type,nt===k){if(at.tag===7){o(J,at.sibling),Y=p(at,ee.props.children),Y.return=J,J=Y;break e}}else if(at.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===q&&ep(nt)===at.type){o(J,at.sibling),Y=p(at,ee.props),Y.ref=ba(J,at,ee),Y.return=J,J=Y;break e}o(J,at);break}else i(J,at);at=at.sibling}ee.type===k?(Y=Xr(ee.props.children,J.mode,Pe,ee.key),Y.return=J,J=Y):(Pe=ml(ee.type,ee.key,ee.props,null,J.mode,Pe),Pe.ref=ba(J,Y,ee),Pe.return=J,J=Pe)}return T(J);case L:e:{for(at=ee.key;Y!==null;){if(Y.key===at)if(Y.tag===4&&Y.stateNode.containerInfo===ee.containerInfo&&Y.stateNode.implementation===ee.implementation){o(J,Y.sibling),Y=p(Y,ee.children||[]),Y.return=J,J=Y;break e}else{o(J,Y);break}else i(J,Y);Y=Y.sibling}Y=Gu(ee,J.mode,Pe),Y.return=J,J=Y}return T(J);case q:return at=ee._init,Xt(J,Y,at(ee._payload),Pe)}if(Be(ee))return je(J,Y,ee,Pe);if(fe(ee))return Ke(J,Y,ee,Pe);Xo(J,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,Y!==null&&Y.tag===6?(o(J,Y.sibling),Y=p(Y,ee),Y.return=J,J=Y):(o(J,Y),Y=Hu(ee,J.mode,Pe),Y.return=J,J=Y),T(J)):o(J,Y)}return Xt}var Ms=tp(!0),np=tp(!1),qo=ar(null),Yo=null,ws=null,Jc=null;function Qc(){Jc=ws=Yo=null}function eu(n){var i=qo.current;zt(qo),n._currentValue=i}function tu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function Ts(n,i){Yo=n,Jc=ws=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Pn=!0),n.firstContext=null)}function qn(n){var i=n._currentValue;if(Jc!==n)if(n={context:n,memoizedValue:i,next:null},ws===null){if(Yo===null)throw Error(t(308));ws=n,Yo.dependencies={lanes:0,firstContext:n}}else ws=ws.next=n;return i}var Or=null;function nu(n){Or===null?Or=[n]:Or.push(n)}function ip(n,i,o,u){var p=i.interleaved;return p===null?(o.next=o,nu(i)):(o.next=p.next,p.next=o),i.interleaved=o,Di(n,u)}function Di(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var cr=!1;function iu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ii(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ur(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Tt&2)!==0){var p=u.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),u.pending=i,Di(n,o)}return p=u.interleaved,p===null?(i.next=i,nu(u)):(i.next=p.next,p.next=i),u.interleaved=i,Di(n,o)}function jo(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,vc(n,o)}}function sp(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var p=null,v=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};v===null?p=v=T:v=v.next=T,o=o.next}while(o!==null);v===null?p=v=i:v=v.next=i}else p=v=i;o={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function $o(n,i,o,u){var p=n.updateQueue;cr=!1;var v=p.firstBaseUpdate,T=p.lastBaseUpdate,I=p.shared.pending;if(I!==null){p.shared.pending=null;var H=I,re=H.next;H.next=null,T===null?v=re:T.next=re,T=H;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,I=Me.lastBaseUpdate,I!==T&&(I===null?Me.firstBaseUpdate=re:I.next=re,Me.lastBaseUpdate=H))}if(v!==null){var Re=p.baseState;T=0,Me=re=H=null,I=v;do{var Se=I.lane,He=I.eventTime;if((u&Se)===Se){Me!==null&&(Me=Me.next={eventTime:He,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var je=n,Ke=I;switch(Se=i,He=o,Ke.tag){case 1:if(je=Ke.payload,typeof je=="function"){Re=je.call(He,Re,Se);break e}Re=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ke.payload,Se=typeof je=="function"?je.call(He,Re,Se):je,Se==null)break e;Re=le({},Re,Se);break e;case 2:cr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,Se=p.effects,Se===null?p.effects=[I]:Se.push(I))}else He={eventTime:He,lane:Se,tag:I.tag,payload:I.payload,callback:I.callback,next:null},Me===null?(re=Me=He,H=Re):Me=Me.next=He,T|=Se;if(I=I.next,I===null){if(I=p.shared.pending,I===null)break;Se=I,I=Se.next,Se.next=null,p.lastBaseUpdate=Se,p.shared.pending=null}}while(!0);if(Me===null&&(H=Re),p.baseState=H,p.firstBaseUpdate=re,p.lastBaseUpdate=Me,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else v===null&&(p.shared.lanes=0);Vr|=T,n.lanes=T,n.memoizedState=Re}}function ap(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],p=u.callback;if(p!==null){if(u.callback=null,u=o,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var Pa={},_i=ar(Pa),Ua=ar(Pa),La=ar(Pa);function zr(n){if(n===Pa)throw Error(t(174));return n}function ru(n,i){switch(Ft(La,i),Ft(Ua,n),Ft(_i,Pa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:$e(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=$e(i,n)}zt(_i),Ft(_i,i)}function Rs(){zt(_i),zt(Ua),zt(La)}function op(n){zr(La.current);var i=zr(_i.current),o=$e(i,n.type);i!==o&&(Ft(Ua,n),Ft(_i,o))}function su(n){Ua.current===n&&(zt(_i),zt(Ua))}var Vt=ar(0);function Zo(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var au=[];function ou(){for(var n=0;n<au.length;n++)au[n]._workInProgressVersionPrimary=null;au.length=0}var Ko=w.ReactCurrentDispatcher,lu=w.ReactCurrentBatchConfig,Br=0,Ht=null,Zt=null,tn=null,Jo=!1,Na=!1,Da=0,S_=0;function hn(){throw Error(t(321))}function cu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!ni(n[o],i[o]))return!1;return!0}function uu(n,i,o,u,p,v){if(Br=v,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ko.current=n===null||n.memoizedState===null?R_:A_,n=o(u,p),Na){v=0;do{if(Na=!1,Da=0,25<=v)throw Error(t(301));v+=1,tn=Zt=null,i.updateQueue=null,Ko.current=C_,n=o(u,p)}while(Na)}if(Ko.current=tl,i=Zt!==null&&Zt.next!==null,Br=0,tn=Zt=Ht=null,Jo=!1,i)throw Error(t(300));return n}function fu(){var n=Da!==0;return Da=0,n}function yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Ht.memoizedState=tn=n:tn=tn.next=n,tn}function Yn(){if(Zt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var i=tn===null?Ht.memoizedState:tn.next;if(i!==null)tn=i,Zt=n;else{if(n===null)throw Error(t(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},tn===null?Ht.memoizedState=tn=n:tn=tn.next=n}return tn}function Ia(n,i){return typeof i=="function"?i(n):i}function du(n){var i=Yn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Zt,p=u.baseQueue,v=o.pending;if(v!==null){if(p!==null){var T=p.next;p.next=v.next,v.next=T}u.baseQueue=p=v,o.pending=null}if(p!==null){v=p.next,u=u.baseState;var I=T=null,H=null,re=v;do{var Me=re.lane;if((Br&Me)===Me)H!==null&&(H=H.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),u=re.hasEagerState?re.eagerState:n(u,re.action);else{var Re={lane:Me,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};H===null?(I=H=Re,T=u):H=H.next=Re,Ht.lanes|=Me,Vr|=Me}re=re.next}while(re!==null&&re!==v);H===null?T=u:H.next=I,ni(u,i.memoizedState)||(Pn=!0),i.memoizedState=u,i.baseState=T,i.baseQueue=H,o.lastRenderedState=u}if(n=o.interleaved,n!==null){p=n;do v=p.lane,Ht.lanes|=v,Vr|=v,p=p.next;while(p!==n)}else p===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function hu(n){var i=Yn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,p=o.pending,v=i.memoizedState;if(p!==null){o.pending=null;var T=p=p.next;do v=n(v,T.action),T=T.next;while(T!==p);ni(v,i.memoizedState)||(Pn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),o.lastRenderedState=v}return[v,u]}function lp(){}function cp(n,i){var o=Ht,u=Yn(),p=i(),v=!ni(u.memoizedState,p);if(v&&(u.memoizedState=p,Pn=!0),u=u.queue,pu(dp.bind(null,o,u,n),[n]),u.getSnapshot!==i||v||tn!==null&&tn.memoizedState.tag&1){if(o.flags|=2048,Fa(9,fp.bind(null,o,u,p,i),void 0,null),nn===null)throw Error(t(349));(Br&30)!==0||up(o,i,p)}return p}function up(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function fp(n,i,o,u){i.value=o,i.getSnapshot=u,hp(i)&&pp(n)}function dp(n,i,o){return o(function(){hp(i)&&pp(n)})}function hp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!ni(n,o)}catch{return!0}}function pp(n){var i=Di(n,1);i!==null&&oi(i,n,1,-1)}function mp(n){var i=yi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:n},i.queue=n,n=n.dispatch=T_.bind(null,Ht,n),[i.memoizedState,n]}function Fa(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function gp(){return Yn().memoizedState}function Qo(n,i,o,u){var p=yi();Ht.flags|=n,p.memoizedState=Fa(1|i,o,void 0,u===void 0?null:u)}function el(n,i,o,u){var p=Yn();u=u===void 0?null:u;var v=void 0;if(Zt!==null){var T=Zt.memoizedState;if(v=T.destroy,u!==null&&cu(u,T.deps)){p.memoizedState=Fa(i,o,v,u);return}}Ht.flags|=n,p.memoizedState=Fa(1|i,o,v,u)}function vp(n,i){return Qo(8390656,8,n,i)}function pu(n,i){return el(2048,8,n,i)}function _p(n,i){return el(4,2,n,i)}function yp(n,i){return el(4,4,n,i)}function xp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ep(n,i,o){return o=o!=null?o.concat([n]):null,el(4,4,xp.bind(null,i,n),o)}function mu(){}function Sp(n,i){var o=Yn();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&cu(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function Mp(n,i){var o=Yn();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&cu(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function wp(n,i,o){return(Br&21)===0?(n.baseState&&(n.baseState=!1,Pn=!0),n.memoizedState=o):(ni(o,i)||(o=yn(),Ht.lanes|=o,Vr|=o,n.baseState=!0),i)}function M_(n,i){var o=Ut;Ut=o!==0&&4>o?o:4,n(!0);var u=lu.transition;lu.transition={};try{n(!1),i()}finally{Ut=o,lu.transition=u}}function Tp(){return Yn().memoizedState}function w_(n,i,o){var u=pr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},Rp(n))Ap(i,o);else if(o=ip(n,i,o,u),o!==null){var p=En();oi(o,n,u,p),Cp(o,i,u)}}function T_(n,i,o){var u=pr(n),p={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(Rp(n))Ap(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,I=v(T,o);if(p.hasEagerState=!0,p.eagerState=I,ni(I,T)){var H=i.interleaved;H===null?(p.next=p,nu(i)):(p.next=H.next,H.next=p),i.interleaved=p;return}}catch{}finally{}o=ip(n,i,p,u),o!==null&&(p=En(),oi(o,n,u,p),Cp(o,i,u))}}function Rp(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function Ap(n,i){Na=Jo=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Cp(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,vc(n,o)}}var tl={readContext:qn,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},R_={readContext:qn,useCallback:function(n,i){return yi().memoizedState=[n,i===void 0?null:i],n},useContext:qn,useEffect:vp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Qo(4194308,4,xp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Qo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Qo(4,2,n,i)},useMemo:function(n,i){var o=yi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=yi();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=w_.bind(null,Ht,n),[u.memoizedState,n]},useRef:function(n){var i=yi();return n={current:n},i.memoizedState=n},useState:mp,useDebugValue:mu,useDeferredValue:function(n){return yi().memoizedState=n},useTransition:function(){var n=mp(!1),i=n[0];return n=M_.bind(null,n[1]),yi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=Ht,p=yi();if(Bt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),nn===null)throw Error(t(349));(Br&30)!==0||up(u,i,o)}p.memoizedState=o;var v={value:o,getSnapshot:i};return p.queue=v,vp(dp.bind(null,u,v,n),[n]),u.flags|=2048,Fa(9,fp.bind(null,u,v,o,i),void 0,null),o},useId:function(){var n=yi(),i=nn.identifierPrefix;if(Bt){var o=Ni,u=Li;o=(u&~(1<<32-gt(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=Da++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=S_++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},A_={readContext:qn,useCallback:Sp,useContext:qn,useEffect:pu,useImperativeHandle:Ep,useInsertionEffect:_p,useLayoutEffect:yp,useMemo:Mp,useReducer:du,useRef:gp,useState:function(){return du(Ia)},useDebugValue:mu,useDeferredValue:function(n){var i=Yn();return wp(i,Zt.memoizedState,n)},useTransition:function(){var n=du(Ia)[0],i=Yn().memoizedState;return[n,i]},useMutableSource:lp,useSyncExternalStore:cp,useId:Tp,unstable_isNewReconciler:!1},C_={readContext:qn,useCallback:Sp,useContext:qn,useEffect:pu,useImperativeHandle:Ep,useInsertionEffect:_p,useLayoutEffect:yp,useMemo:Mp,useReducer:hu,useRef:gp,useState:function(){return hu(Ia)},useDebugValue:mu,useDeferredValue:function(n){var i=Yn();return Zt===null?i.memoizedState=n:wp(i,Zt.memoizedState,n)},useTransition:function(){var n=hu(Ia)[0],i=Yn().memoizedState;return[n,i]},useMutableSource:lp,useSyncExternalStore:cp,useId:Tp,unstable_isNewReconciler:!1};function ri(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function gu(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:le({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var nl={isMounted:function(n){return(n=n._reactInternals)?mi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=En(),p=pr(n),v=Ii(u,p);v.payload=i,o!=null&&(v.callback=o),i=ur(n,v,p),i!==null&&(oi(i,n,p,u),jo(i,n,p))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=En(),p=pr(n),v=Ii(u,p);v.tag=1,v.payload=i,o!=null&&(v.callback=o),i=ur(n,v,p),i!==null&&(oi(i,n,p,u),jo(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=En(),u=pr(n),p=Ii(o,u);p.tag=2,i!=null&&(p.callback=i),i=ur(n,p,u),i!==null&&(oi(i,n,u,o),jo(i,n,u))}};function bp(n,i,o,u,p,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,v,T):i.prototype&&i.prototype.isPureReactComponent?!Sa(o,u)||!Sa(p,v):!0}function Pp(n,i,o){var u=!1,p=or,v=i.contextType;return typeof v=="object"&&v!==null?v=qn(v):(p=bn(i)?Ir:dn.current,u=i.contextTypes,v=(u=u!=null)?ys(n,p):or),i=new i(o,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=nl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),i}function Up(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&nl.enqueueReplaceState(i,i.state,null)}function vu(n,i,o,u){var p=n.stateNode;p.props=o,p.state=n.memoizedState,p.refs={},iu(n);var v=i.contextType;typeof v=="object"&&v!==null?p.context=qn(v):(v=bn(i)?Ir:dn.current,p.context=ys(n,v)),p.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(gu(n,i,v,o),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&nl.enqueueReplaceState(p,p.state,null),$o(n,o,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function As(n,i){try{var o="",u=i;do o+=pe(u),u=u.return;while(u);var p=o}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:p,digest:null}}function _u(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function yu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var b_=typeof WeakMap=="function"?WeakMap:Map;function Lp(n,i,o){o=Ii(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){cl||(cl=!0,Du=u),yu(n,i)},o}function Np(n,i,o){o=Ii(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=i.value;o.payload=function(){return u(p)},o.callback=function(){yu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(o.callback=function(){yu(n,i),typeof u!="function"&&(dr===null?dr=new Set([this]):dr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function Dp(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new b_;var p=new Set;u.set(i,p)}else p=u.get(i),p===void 0&&(p=new Set,u.set(i,p));p.has(o)||(p.add(o),n=G_.bind(null,n,i,o),i.then(n,n))}function Ip(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Fp(n,i,o,u,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Ii(-1,1),i.tag=2,ur(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var P_=w.ReactCurrentOwner,Pn=!1;function xn(n,i,o,u){i.child=n===null?np(i,null,o,u):Ms(i,n.child,o,u)}function kp(n,i,o,u,p){o=o.render;var v=i.ref;return Ts(i,p),u=uu(n,i,o,u,v,p),o=fu(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Fi(n,i,p)):(Bt&&o&&Yc(i),i.flags|=1,xn(n,i,u,p),i.child)}function Op(n,i,o,u,p){if(n===null){var v=o.type;return typeof v=="function"&&!Vu(v)&&v.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=v,zp(n,i,v,u,p)):(n=ml(o.type,null,u,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&p)===0){var T=v.memoizedProps;if(o=o.compare,o=o!==null?o:Sa,o(T,u)&&n.ref===i.ref)return Fi(n,i,p)}return i.flags|=1,n=gr(v,u),n.ref=i.ref,n.return=i,i.child=n}function zp(n,i,o,u,p){if(n!==null){var v=n.memoizedProps;if(Sa(v,u)&&n.ref===i.ref)if(Pn=!1,i.pendingProps=u=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Pn=!0);else return i.lanes=n.lanes,Fi(n,i,p)}return xu(n,i,o,u,p)}function Bp(n,i,o){var u=i.pendingProps,p=u.children,v=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(bs,On),On|=o;else{if((o&1073741824)===0)return n=v!==null?v.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(bs,On),On|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=v!==null?v.baseLanes:o,Ft(bs,On),On|=u}else v!==null?(u=v.baseLanes|o,i.memoizedState=null):u=o,Ft(bs,On),On|=u;return xn(n,i,p,o),i.child}function Vp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function xu(n,i,o,u,p){var v=bn(o)?Ir:dn.current;return v=ys(i,v),Ts(i,p),o=uu(n,i,o,u,v,p),u=fu(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Fi(n,i,p)):(Bt&&u&&Yc(i),i.flags|=1,xn(n,i,o,p),i.child)}function Hp(n,i,o,u,p){if(bn(o)){var v=!0;Bo(i)}else v=!1;if(Ts(i,p),i.stateNode===null)rl(n,i),Pp(i,o,u),vu(i,o,u,p),u=!0;else if(n===null){var T=i.stateNode,I=i.memoizedProps;T.props=I;var H=T.context,re=o.contextType;typeof re=="object"&&re!==null?re=qn(re):(re=bn(o)?Ir:dn.current,re=ys(i,re));var Me=o.getDerivedStateFromProps,Re=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";Re||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==u||H!==re)&&Up(i,T,u,re),cr=!1;var Se=i.memoizedState;T.state=Se,$o(i,u,T,p),H=i.memoizedState,I!==u||Se!==H||Cn.current||cr?(typeof Me=="function"&&(gu(i,o,Me,u),H=i.memoizedState),(I=cr||bp(i,o,I,u,Se,H,re))?(Re||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=H),T.props=u,T.state=H,T.context=re,u=I):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{T=i.stateNode,rp(n,i),I=i.memoizedProps,re=i.type===i.elementType?I:ri(i.type,I),T.props=re,Re=i.pendingProps,Se=T.context,H=o.contextType,typeof H=="object"&&H!==null?H=qn(H):(H=bn(o)?Ir:dn.current,H=ys(i,H));var He=o.getDerivedStateFromProps;(Me=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==Re||Se!==H)&&Up(i,T,u,H),cr=!1,Se=i.memoizedState,T.state=Se,$o(i,u,T,p);var je=i.memoizedState;I!==Re||Se!==je||Cn.current||cr?(typeof He=="function"&&(gu(i,o,He,u),je=i.memoizedState),(re=cr||bp(i,o,re,u,Se,je,H)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(u,je,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(u,je,H)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=je),T.props=u,T.state=je,T.context=H,u=re):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),u=!1)}return Eu(n,i,o,u,v,p)}function Eu(n,i,o,u,p,v){Vp(n,i);var T=(i.flags&128)!==0;if(!u&&!T)return p&&Yh(i,o,!1),Fi(n,i,v);u=i.stateNode,P_.current=i;var I=T&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&T?(i.child=Ms(i,n.child,null,v),i.child=Ms(i,null,I,v)):xn(n,i,I,v),i.memoizedState=u.state,p&&Yh(i,o,!0),i.child}function Gp(n){var i=n.stateNode;i.pendingContext?Xh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Xh(n,i.context,!1),ru(n,i.containerInfo)}function Wp(n,i,o,u,p){return Ss(),Kc(p),i.flags|=256,xn(n,i,o,u),i.child}var Su={dehydrated:null,treeContext:null,retryLane:0};function Mu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Xp(n,i,o){var u=i.pendingProps,p=Vt.current,v=!1,T=(i.flags&128)!==0,I;if((I=T)||(I=n!==null&&n.memoizedState===null?!1:(p&2)!==0),I?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Ft(Vt,p&1),n===null)return Zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=u.children,n=u.fallback,v?(u=i.mode,v=i.child,T={mode:"hidden",children:T},(u&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=gl(T,u,0,null),n=Xr(n,u,o,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Mu(o),i.memoizedState=Su,n):wu(i,T));if(p=n.memoizedState,p!==null&&(I=p.dehydrated,I!==null))return U_(n,i,T,u,I,p,o);if(v){v=u.fallback,T=i.mode,p=n.child,I=p.sibling;var H={mode:"hidden",children:u.children};return(T&1)===0&&i.child!==p?(u=i.child,u.childLanes=0,u.pendingProps=H,i.deletions=null):(u=gr(p,H),u.subtreeFlags=p.subtreeFlags&14680064),I!==null?v=gr(I,v):(v=Xr(v,T,o,null),v.flags|=2),v.return=i,u.return=i,u.sibling=v,i.child=u,u=v,v=i.child,T=n.child.memoizedState,T=T===null?Mu(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~o,i.memoizedState=Su,u}return v=n.child,n=v.sibling,u=gr(v,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function wu(n,i){return i=gl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function il(n,i,o,u){return u!==null&&Kc(u),Ms(i,n.child,null,o),n=wu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function U_(n,i,o,u,p,v,T){if(o)return i.flags&256?(i.flags&=-257,u=_u(Error(t(422))),il(n,i,T,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=u.fallback,p=i.mode,u=gl({mode:"visible",children:u.children},p,0,null),v=Xr(v,p,T,null),v.flags|=2,u.return=i,v.return=i,u.sibling=v,i.child=u,(i.mode&1)!==0&&Ms(i,n.child,null,T),i.child.memoizedState=Mu(T),i.memoizedState=Su,v);if((i.mode&1)===0)return il(n,i,T,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var I=u.dgst;return u=I,v=Error(t(419)),u=_u(v,u,void 0),il(n,i,T,u)}if(I=(T&n.childLanes)!==0,Pn||I){if(u=nn,u!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|T))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,Di(n,p),oi(u,n,p,-1))}return Bu(),u=_u(Error(t(421))),il(n,i,T,u)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=W_.bind(null,n),p._reactRetry=i,null):(n=v.treeContext,kn=sr(p.nextSibling),Fn=i,Bt=!0,ii=null,n!==null&&(Wn[Xn++]=Li,Wn[Xn++]=Ni,Wn[Xn++]=Fr,Li=n.id,Ni=n.overflow,Fr=i),i=wu(i,u.children),i.flags|=4096,i)}function qp(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),tu(n.return,i,o)}function Tu(n,i,o,u,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=u,v.tail=o,v.tailMode=p)}function Yp(n,i,o){var u=i.pendingProps,p=u.revealOrder,v=u.tail;if(xn(n,i,u.children,o),u=Vt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&qp(n,o,i);else if(n.tag===19)qp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ft(Vt,u),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(o=i.child,p=null;o!==null;)n=o.alternate,n!==null&&Zo(n)===null&&(p=o),o=o.sibling;o=p,o===null?(p=i.child,i.child=null):(p=o.sibling,o.sibling=null),Tu(i,!1,p,o,v);break;case"backwards":for(o=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Zo(n)===null){i.child=p;break}n=p.sibling,p.sibling=o,o=p,p=n}Tu(i,!0,o,null,v);break;case"together":Tu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Fi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Vr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=gr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=gr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function L_(n,i,o){switch(i.tag){case 3:Gp(i),Ss();break;case 5:op(i);break;case 1:bn(i.type)&&Bo(i);break;case 4:ru(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,p=i.memoizedProps.value;Ft(qo,u._currentValue),u._currentValue=p;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ft(Vt,Vt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Xp(n,i,o):(Ft(Vt,Vt.current&1),n=Fi(n,i,o),n!==null?n.sibling:null);Ft(Vt,Vt.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Yp(n,i,o);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ft(Vt,Vt.current),u)break;return null;case 22:case 23:return i.lanes=0,Bp(n,i,o)}return Fi(n,i,o)}var jp,Ru,$p,Zp;jp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ru=function(){},$p=function(n,i,o,u){var p=n.memoizedProps;if(p!==u){n=i.stateNode,zr(_i.current);var v=null;switch(o){case"input":p=F(n,p),u=F(n,u),v=[];break;case"select":p=le({},p,{value:void 0}),u=le({},u,{value:void 0}),v=[];break;case"textarea":p=b(n,p),u=b(n,u),v=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=ko)}yt(o,u);var T;o=null;for(re in p)if(!u.hasOwnProperty(re)&&p.hasOwnProperty(re)&&p[re]!=null)if(re==="style"){var I=p[re];for(T in I)I.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?v||(v=[]):(v=v||[]).push(re,null));for(re in u){var H=u[re];if(I=p!=null?p[re]:void 0,u.hasOwnProperty(re)&&H!==I&&(H!=null||I!=null))if(re==="style")if(I){for(T in I)!I.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in H)H.hasOwnProperty(T)&&I[T]!==H[T]&&(o||(o={}),o[T]=H[T])}else o||(v||(v=[]),v.push(re,o)),o=H;else re==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(v=v||[]).push(re,H)):re==="children"?typeof H!="string"&&typeof H!="number"||(v=v||[]).push(re,""+H):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(H!=null&&re==="onScroll"&&Ot("scroll",n),v||I===H||(v=[])):(v=v||[]).push(re,H))}o&&(v=v||[]).push("style",o);var re=v;(i.updateQueue=re)&&(i.flags|=4)}},Zp=function(n,i,o,u){o!==u&&(i.flags|=4)};function ka(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function pn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var p=n.child;p!==null;)o|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)o|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function N_(n,i,o){var u=i.pendingProps;switch(jc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(i),null;case 1:return bn(i.type)&&zo(),pn(i),null;case 3:return u=i.stateNode,Rs(),zt(Cn),zt(dn),ou(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Wo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(ku(ii),ii=null))),Ru(n,i),pn(i),null;case 5:su(i);var p=zr(La.current);if(o=i.type,n!==null&&i.stateNode!=null)$p(n,i,o,u,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return pn(i),null}if(n=zr(_i.current),Wo(i)){u=i.stateNode,o=i.type;var v=i.memoizedProps;switch(u[vi]=i,u[Aa]=v,n=(i.mode&1)!==0,o){case"dialog":Ot("cancel",u),Ot("close",u);break;case"iframe":case"object":case"embed":Ot("load",u);break;case"video":case"audio":for(p=0;p<wa.length;p++)Ot(wa[p],u);break;case"source":Ot("error",u);break;case"img":case"image":case"link":Ot("error",u),Ot("load",u);break;case"details":Ot("toggle",u);break;case"input":Qe(u,v),Ot("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!v.multiple},Ot("invalid",u);break;case"textarea":Q(u,v),Ot("invalid",u)}yt(o,v),p=null;for(var T in v)if(v.hasOwnProperty(T)){var I=v[T];T==="children"?typeof I=="string"?u.textContent!==I&&(v.suppressHydrationWarning!==!0&&Fo(u.textContent,I,n),p=["children",I]):typeof I=="number"&&u.textContent!==""+I&&(v.suppressHydrationWarning!==!0&&Fo(u.textContent,I,n),p=["children",""+I]):a.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&Ot("scroll",u)}switch(o){case"input":Je(u),Ne(u,v,!0);break;case"textarea":Je(u),xe(u);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(u.onclick=ko)}u=p,i.updateQueue=u,u!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ve(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=T.createElement(o,{is:u.is}):(n=T.createElement(o),o==="select"&&(T=n,u.multiple?T.multiple=!0:u.size&&(T.size=u.size))):n=T.createElementNS(n,o),n[vi]=i,n[Aa]=u,jp(n,i,!1,!1),i.stateNode=n;e:{switch(T=ht(o,u),o){case"dialog":Ot("cancel",n),Ot("close",n),p=u;break;case"iframe":case"object":case"embed":Ot("load",n),p=u;break;case"video":case"audio":for(p=0;p<wa.length;p++)Ot(wa[p],n);p=u;break;case"source":Ot("error",n),p=u;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),p=u;break;case"details":Ot("toggle",n),p=u;break;case"input":Qe(n,u),p=F(n,u),Ot("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=le({},u,{value:void 0}),Ot("invalid",n);break;case"textarea":Q(n,u),p=b(n,u),Ot("invalid",n);break;default:p=u}yt(o,p),I=p;for(v in I)if(I.hasOwnProperty(v)){var H=I[v];v==="style"?ct(n,H):v==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&We(n,H)):v==="children"?typeof H=="string"?(o!=="textarea"||H!=="")&&mt(n,H):typeof H=="number"&&mt(n,""+H):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?H!=null&&v==="onScroll"&&Ot("scroll",n):H!=null&&A(n,v,H,T))}switch(o){case"input":Je(n),Ne(n,u,!1);break;case"textarea":Je(n),xe(n);break;case"option":u.value!=null&&n.setAttribute("value",""+de(u.value));break;case"select":n.multiple=!!u.multiple,v=u.value,v!=null?N(n,!!u.multiple,v,!1):u.defaultValue!=null&&N(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=ko)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return pn(i),null;case 6:if(n&&i.stateNode!=null)Zp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=zr(La.current),zr(_i.current),Wo(i)){if(u=i.stateNode,o=i.memoizedProps,u[vi]=i,(v=u.nodeValue!==o)&&(n=Fn,n!==null))switch(n.tag){case 3:Fo(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Fo(u.nodeValue,o,(n.mode&1)!==0)}v&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[vi]=i,i.stateNode=u}return pn(i),null;case 13:if(zt(Vt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&kn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Qh(),Ss(),i.flags|=98560,v=!1;else if(v=Wo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[vi]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;pn(i),v=!1}else ii!==null&&(ku(ii),ii=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?Kt===0&&(Kt=3):Bu())),i.updateQueue!==null&&(i.flags|=4),pn(i),null);case 4:return Rs(),Ru(n,i),n===null&&Ta(i.stateNode.containerInfo),pn(i),null;case 10:return eu(i.type._context),pn(i),null;case 17:return bn(i.type)&&zo(),pn(i),null;case 19:if(zt(Vt),v=i.memoizedState,v===null)return pn(i),null;if(u=(i.flags&128)!==0,T=v.rendering,T===null)if(u)ka(v,!1);else{if(Kt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Zo(n),T!==null){for(i.flags|=128,ka(v,!1),u=T.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)v=o,n=u,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ft(Vt,Vt.current&1|2),i.child}n=n.sibling}v.tail!==null&&be()>Ps&&(i.flags|=128,u=!0,ka(v,!1),i.lanes=4194304)}else{if(!u)if(n=Zo(T),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),ka(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!Bt)return pn(i),null}else 2*be()-v.renderingStartTime>Ps&&o!==1073741824&&(i.flags|=128,u=!0,ka(v,!1),i.lanes=4194304);v.isBackwards?(T.sibling=i.child,i.child=T):(o=v.last,o!==null?o.sibling=T:i.child=T,v.last=T)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=be(),i.sibling=null,o=Vt.current,Ft(Vt,u?o&1|2:o&1),i):(pn(i),null);case 22:case 23:return zu(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(On&1073741824)!==0&&(pn(i),i.subtreeFlags&6&&(i.flags|=8192)):pn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function D_(n,i){switch(jc(i),i.tag){case 1:return bn(i.type)&&zo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rs(),zt(Cn),zt(dn),ou(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return su(i),null;case 13:if(zt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ss()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(Vt),null;case 4:return Rs(),null;case 10:return eu(i.type._context),null;case 22:case 23:return zu(),null;case 24:return null;default:return null}}var sl=!1,mn=!1,I_=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Cs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){Wt(n,i,u)}else o.current=null}function Au(n,i,o){try{o()}catch(u){Wt(n,i,u)}}var Kp=!1;function F_(n,i){if(zc=To,n=bh(),Uc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var p=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var T=0,I=-1,H=-1,re=0,Me=0,Re=n,Se=null;t:for(;;){for(var He;Re!==o||p!==0&&Re.nodeType!==3||(I=T+p),Re!==v||u!==0&&Re.nodeType!==3||(H=T+u),Re.nodeType===3&&(T+=Re.nodeValue.length),(He=Re.firstChild)!==null;)Se=Re,Re=He;for(;;){if(Re===n)break t;if(Se===o&&++re===p&&(I=T),Se===v&&++Me===u&&(H=T),(He=Re.nextSibling)!==null)break;Re=Se,Se=Re.parentNode}Re=He}o=I===-1||H===-1?null:{start:I,end:H}}else o=null}o=o||{start:0,end:0}}else o=null;for(Bc={focusedElem:n,selectionRange:o},To=!1,Xe=i;Xe!==null;)if(i=Xe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Xe=n;else for(;Xe!==null;){i=Xe;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ke=je.memoizedProps,Xt=je.memoizedState,J=i.stateNode,Y=J.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:ri(i.type,Ke),Xt);J.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){Wt(i,i.return,Pe)}if(n=i.sibling,n!==null){n.return=i.return,Xe=n;break}Xe=i.return}return je=Kp,Kp=!1,je}function Oa(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&Au(i,o,v)}p=p.next}while(p!==u)}}function al(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function Cu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Jp(n){var i=n.alternate;i!==null&&(n.alternate=null,Jp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[vi],delete i[Aa],delete i[Wc],delete i[__],delete i[y_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Qp(n){return n.tag===5||n.tag===3||n.tag===4}function em(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Qp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function bu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ko));else if(u!==4&&(n=n.child,n!==null))for(bu(n,i,o),n=n.sibling;n!==null;)bu(n,i,o),n=n.sibling}function Pu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Pu(n,i,o),n=n.sibling;n!==null;)Pu(n,i,o),n=n.sibling}var on=null,si=!1;function fr(n,i,o){for(o=o.child;o!==null;)tm(n,i,o),o=o.sibling}function tm(n,i,o){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(bt,o)}catch{}switch(o.tag){case 5:mn||Cs(o,i);case 6:var u=on,p=si;on=null,fr(n,i,o),on=u,si=p,on!==null&&(si?(n=on,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):on.removeChild(o.stateNode));break;case 18:on!==null&&(si?(n=on,o=o.stateNode,n.nodeType===8?Gc(n.parentNode,o):n.nodeType===1&&Gc(n,o),ga(n)):Gc(on,o.stateNode));break;case 4:u=on,p=si,on=o.stateNode.containerInfo,si=!0,fr(n,i,o),on=u,si=p;break;case 0:case 11:case 14:case 15:if(!mn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var v=p,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&Au(o,i,T),p=p.next}while(p!==u)}fr(n,i,o);break;case 1:if(!mn&&(Cs(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(I){Wt(o,i,I)}fr(n,i,o);break;case 21:fr(n,i,o);break;case 22:o.mode&1?(mn=(u=mn)||o.memoizedState!==null,fr(n,i,o),mn=u):fr(n,i,o);break;default:fr(n,i,o)}}function nm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new I_),i.forEach(function(u){var p=X_.bind(null,n,u);o.has(u)||(o.add(u),u.then(p,p))})}}function ai(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var p=o[u];try{var v=n,T=i,I=T;e:for(;I!==null;){switch(I.tag){case 5:on=I.stateNode,si=!1;break e;case 3:on=I.stateNode.containerInfo,si=!0;break e;case 4:on=I.stateNode.containerInfo,si=!0;break e}I=I.return}if(on===null)throw Error(t(160));tm(v,T,p),on=null,si=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(re){Wt(p,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)im(i,n),i=i.sibling}function im(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ai(i,n),xi(n),u&4){try{Oa(3,n,n.return),al(3,n)}catch(Ke){Wt(n,n.return,Ke)}try{Oa(5,n,n.return)}catch(Ke){Wt(n,n.return,Ke)}}break;case 1:ai(i,n),xi(n),u&512&&o!==null&&Cs(o,o.return);break;case 5:if(ai(i,n),xi(n),u&512&&o!==null&&Cs(o,o.return),n.flags&32){var p=n.stateNode;try{mt(p,"")}catch(Ke){Wt(n,n.return,Ke)}}if(u&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,T=o!==null?o.memoizedProps:v,I=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{I==="input"&&v.type==="radio"&&v.name!=null&&Ae(p,v),ht(I,T);var re=ht(I,v);for(T=0;T<H.length;T+=2){var Me=H[T],Re=H[T+1];Me==="style"?ct(p,Re):Me==="dangerouslySetInnerHTML"?We(p,Re):Me==="children"?mt(p,Re):A(p,Me,Re,re)}switch(I){case"input":Ge(p,v);break;case"textarea":me(p,v);break;case"select":var Se=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var He=v.value;He!=null?N(p,!!v.multiple,He,!1):Se!==!!v.multiple&&(v.defaultValue!=null?N(p,!!v.multiple,v.defaultValue,!0):N(p,!!v.multiple,v.multiple?[]:"",!1))}p[Aa]=v}catch(Ke){Wt(n,n.return,Ke)}}break;case 6:if(ai(i,n),xi(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(Ke){Wt(n,n.return,Ke)}}break;case 3:if(ai(i,n),xi(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{ga(i.containerInfo)}catch(Ke){Wt(n,n.return,Ke)}break;case 4:ai(i,n),xi(n);break;case 13:ai(i,n),xi(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(Nu=be())),u&4&&nm(n);break;case 22:if(Me=o!==null&&o.memoizedState!==null,n.mode&1?(mn=(re=mn)||Me,ai(i,n),mn=re):ai(i,n),xi(n),u&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!Me&&(n.mode&1)!==0)for(Xe=n,Me=n.child;Me!==null;){for(Re=Xe=Me;Xe!==null;){switch(Se=Xe,He=Se.child,Se.tag){case 0:case 11:case 14:case 15:Oa(4,Se,Se.return);break;case 1:Cs(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){u=Se,o=Se.return;try{i=u,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ke){Wt(u,o,Ke)}}break;case 5:Cs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){am(Re);continue}}He!==null?(He.return=Se,Xe=He):am(Re)}Me=Me.sibling}e:for(Me=null,Re=n;;){if(Re.tag===5){if(Me===null){Me=Re;try{p=Re.stateNode,re?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(I=Re.stateNode,H=Re.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=lt("display",T))}catch(Ke){Wt(n,n.return,Ke)}}}else if(Re.tag===6){if(Me===null)try{Re.stateNode.nodeValue=re?"":Re.memoizedProps}catch(Ke){Wt(n,n.return,Ke)}}else if((Re.tag!==22&&Re.tag!==23||Re.memoizedState===null||Re===n)&&Re.child!==null){Re.child.return=Re,Re=Re.child;continue}if(Re===n)break e;for(;Re.sibling===null;){if(Re.return===null||Re.return===n)break e;Me===Re&&(Me=null),Re=Re.return}Me===Re&&(Me=null),Re.sibling.return=Re.return,Re=Re.sibling}}break;case 19:ai(i,n),xi(n),u&4&&nm(n);break;case 21:break;default:ai(i,n),xi(n)}}function xi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Qp(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(mt(p,""),u.flags&=-33);var v=em(n);Pu(n,v,p);break;case 3:case 4:var T=u.stateNode.containerInfo,I=em(n);bu(n,I,T);break;default:throw Error(t(161))}}catch(H){Wt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function k_(n,i,o){Xe=n,rm(n)}function rm(n,i,o){for(var u=(n.mode&1)!==0;Xe!==null;){var p=Xe,v=p.child;if(p.tag===22&&u){var T=p.memoizedState!==null||sl;if(!T){var I=p.alternate,H=I!==null&&I.memoizedState!==null||mn;I=sl;var re=mn;if(sl=T,(mn=H)&&!re)for(Xe=p;Xe!==null;)T=Xe,H=T.child,T.tag===22&&T.memoizedState!==null?om(p):H!==null?(H.return=T,Xe=H):om(p);for(;v!==null;)Xe=v,rm(v),v=v.sibling;Xe=p,sl=I,mn=re}sm(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,Xe=v):sm(n)}}function sm(n){for(;Xe!==null;){var i=Xe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:mn||al(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!mn)if(o===null)u.componentDidMount();else{var p=i.elementType===i.type?o.memoizedProps:ri(i.type,o.memoizedProps);u.componentDidUpdate(p,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&ap(i,v,u);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}ap(i,T,o)}break;case 5:var I=i.stateNode;if(o===null&&i.flags&4){o=I;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&o.focus();break;case"img":H.src&&(o.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Me=re.memoizedState;if(Me!==null){var Re=Me.dehydrated;Re!==null&&ga(Re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}mn||i.flags&512&&Cu(i)}catch(Se){Wt(i,i.return,Se)}}if(i===n){Xe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Xe=o;break}Xe=i.return}}function am(n){for(;Xe!==null;){var i=Xe;if(i===n){Xe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Xe=o;break}Xe=i.return}}function om(n){for(;Xe!==null;){var i=Xe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{al(4,i)}catch(H){Wt(i,o,H)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var p=i.return;try{u.componentDidMount()}catch(H){Wt(i,p,H)}}var v=i.return;try{Cu(i)}catch(H){Wt(i,v,H)}break;case 5:var T=i.return;try{Cu(i)}catch(H){Wt(i,T,H)}}}catch(H){Wt(i,i.return,H)}if(i===n){Xe=null;break}var I=i.sibling;if(I!==null){I.return=i.return,Xe=I;break}Xe=i.return}}var O_=Math.ceil,ol=w.ReactCurrentDispatcher,Uu=w.ReactCurrentOwner,jn=w.ReactCurrentBatchConfig,Tt=0,nn=null,qt=null,ln=0,On=0,bs=ar(0),Kt=0,za=null,Vr=0,ll=0,Lu=0,Ba=null,Un=null,Nu=0,Ps=1/0,ki=null,cl=!1,Du=null,dr=null,ul=!1,hr=null,fl=0,Va=0,Iu=null,dl=-1,hl=0;function En(){return(Tt&6)!==0?be():dl!==-1?dl:dl=be()}function pr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&ln!==0?ln&-ln:E_.transition!==null?(hl===0&&(hl=yn()),hl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:ch(n.type)),n)}function oi(n,i,o,u){if(50<Va)throw Va=0,Iu=null,Error(t(185));An(n,o,u),((Tt&2)===0||n!==nn)&&(n===nn&&((Tt&2)===0&&(ll|=o),Kt===4&&mr(n,ln)),Ln(n,u),o===1&&Tt===0&&(i.mode&1)===0&&(Ps=be()+500,Vo&&lr()))}function Ln(n,i){var o=n.callbackNode;Hn(n,i);var u=gi(n,n===nn?ln:0);if(u===0)o!==null&&oe(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&oe(o),i===1)n.tag===0?x_(cm.bind(null,n)):jh(cm.bind(null,n)),g_(function(){(Tt&6)===0&&lr()}),o=null;else{switch(th(u)){case 1:o=Ze;break;case 4:o=ut;break;case 16:o=dt;break;case 536870912:o=St;break;default:o=dt}o=vm(o,lm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function lm(n,i){if(dl=-1,hl=0,(Tt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Us()&&n.callbackNode!==o)return null;var u=gi(n,n===nn?ln:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=pl(n,u);else{i=u;var p=Tt;Tt|=2;var v=fm();(nn!==n||ln!==i)&&(ki=null,Ps=be()+500,Gr(n,i));do try{V_();break}catch(I){um(n,I)}while(!0);Qc(),ol.current=v,Tt=p,qt!==null?i=0:(nn=null,ln=0,i=Kt)}if(i!==0){if(i===2&&(p=bi(n),p!==0&&(u=p,i=Fu(n,p))),i===1)throw o=za,Gr(n,0),mr(n,u),Ln(n,be()),o;if(i===6)mr(n,u);else{if(p=n.current.alternate,(u&30)===0&&!z_(p)&&(i=pl(n,u),i===2&&(v=bi(n),v!==0&&(u=v,i=Fu(n,v))),i===1))throw o=za,Gr(n,0),mr(n,u),Ln(n,be()),o;switch(n.finishedWork=p,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Wr(n,Un,ki);break;case 3:if(mr(n,u),(u&130023424)===u&&(i=Nu+500-be(),10<i)){if(gi(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){En(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Hc(Wr.bind(null,n,Un,ki),i);break}Wr(n,Un,ki);break;case 4:if(mr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,p=-1;0<u;){var T=31-gt(u);v=1<<T,T=i[T],T>p&&(p=T),u&=~v}if(u=p,u=be()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*O_(u/1960))-u,10<u){n.timeoutHandle=Hc(Wr.bind(null,n,Un,ki),u);break}Wr(n,Un,ki);break;case 5:Wr(n,Un,ki);break;default:throw Error(t(329))}}}return Ln(n,be()),n.callbackNode===o?lm.bind(null,n):null}function Fu(n,i){var o=Ba;return n.current.memoizedState.isDehydrated&&(Gr(n,i).flags|=256),n=pl(n,i),n!==2&&(i=Un,Un=o,i!==null&&ku(i)),n}function ku(n){Un===null?Un=n:Un.push.apply(Un,n)}function z_(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var p=o[u],v=p.getSnapshot;p=p.value;try{if(!ni(v(),p))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function mr(n,i){for(i&=~Lu,i&=~ll,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-gt(i),u=1<<o;n[o]=-1,i&=~u}}function cm(n){if((Tt&6)!==0)throw Error(t(327));Us();var i=gi(n,0);if((i&1)===0)return Ln(n,be()),null;var o=pl(n,i);if(n.tag!==0&&o===2){var u=bi(n);u!==0&&(i=u,o=Fu(n,u))}if(o===1)throw o=za,Gr(n,0),mr(n,i),Ln(n,be()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Wr(n,Un,ki),Ln(n,be()),null}function Ou(n,i){var o=Tt;Tt|=1;try{return n(i)}finally{Tt=o,Tt===0&&(Ps=be()+500,Vo&&lr())}}function Hr(n){hr!==null&&hr.tag===0&&(Tt&6)===0&&Us();var i=Tt;Tt|=1;var o=jn.transition,u=Ut;try{if(jn.transition=null,Ut=1,n)return n()}finally{Ut=u,jn.transition=o,Tt=i,(Tt&6)===0&&lr()}}function zu(){On=bs.current,zt(bs)}function Gr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,m_(o)),qt!==null)for(o=qt.return;o!==null;){var u=o;switch(jc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&zo();break;case 3:Rs(),zt(Cn),zt(dn),ou();break;case 5:su(u);break;case 4:Rs();break;case 13:zt(Vt);break;case 19:zt(Vt);break;case 10:eu(u.type._context);break;case 22:case 23:zu()}o=o.return}if(nn=n,qt=n=gr(n.current,null),ln=On=i,Kt=0,za=null,Lu=ll=Vr=0,Un=Ba=null,Or!==null){for(i=0;i<Or.length;i++)if(o=Or[i],u=o.interleaved,u!==null){o.interleaved=null;var p=u.next,v=o.pending;if(v!==null){var T=v.next;v.next=p,u.next=T}o.pending=u}Or=null}return n}function um(n,i){do{var o=qt;try{if(Qc(),Ko.current=tl,Jo){for(var u=Ht.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}Jo=!1}if(Br=0,tn=Zt=Ht=null,Na=!1,Da=0,Uu.current=null,o===null||o.return===null){Kt=1,za=i,qt=null;break}e:{var v=n,T=o.return,I=o,H=i;if(i=ln,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var re=H,Me=I,Re=Me.tag;if((Me.mode&1)===0&&(Re===0||Re===11||Re===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var He=Ip(T);if(He!==null){He.flags&=-257,Fp(He,T,I,v,i),He.mode&1&&Dp(v,re,i),i=He,H=re;var je=i.updateQueue;if(je===null){var Ke=new Set;Ke.add(H),i.updateQueue=Ke}else je.add(H);break e}else{if((i&1)===0){Dp(v,re,i),Bu();break e}H=Error(t(426))}}else if(Bt&&I.mode&1){var Xt=Ip(T);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),Fp(Xt,T,I,v,i),Kc(As(H,I));break e}}v=H=As(H,I),Kt!==4&&(Kt=2),Ba===null?Ba=[v]:Ba.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var J=Lp(v,H,i);sp(v,J);break e;case 1:I=H;var Y=v.type,ee=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(dr===null||!dr.has(ee)))){v.flags|=65536,i&=-i,v.lanes|=i;var Pe=Np(v,I,i);sp(v,Pe);break e}}v=v.return}while(v!==null)}hm(o)}catch(nt){i=nt,qt===o&&o!==null&&(qt=o=o.return);continue}break}while(!0)}function fm(){var n=ol.current;return ol.current=tl,n===null?tl:n}function Bu(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),nn===null||(Vr&268435455)===0&&(ll&268435455)===0||mr(nn,ln)}function pl(n,i){var o=Tt;Tt|=2;var u=fm();(nn!==n||ln!==i)&&(ki=null,Gr(n,i));do try{B_();break}catch(p){um(n,p)}while(!0);if(Qc(),Tt=o,ol.current=u,qt!==null)throw Error(t(261));return nn=null,ln=0,Kt}function B_(){for(;qt!==null;)dm(qt)}function V_(){for(;qt!==null&&!Z();)dm(qt)}function dm(n){var i=gm(n.alternate,n,On);n.memoizedProps=n.pendingProps,i===null?hm(n):qt=i,Uu.current=null}function hm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=N_(o,i,On),o!==null){qt=o;return}}else{if(o=D_(o,i),o!==null){o.flags&=32767,qt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=n}while(i!==null);Kt===0&&(Kt=5)}function Wr(n,i,o){var u=Ut,p=jn.transition;try{jn.transition=null,Ut=1,H_(n,i,o,u)}finally{jn.transition=p,Ut=u}return null}function H_(n,i,o,u){do Us();while(hr!==null);if((Tt&6)!==0)throw Error(t(327));o=n.finishedWork;var p=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=o.lanes|o.childLanes;if(So(n,v),n===nn&&(qt=nn=null,ln=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ul||(ul=!0,vm(dt,function(){return Us(),null})),v=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||v){v=jn.transition,jn.transition=null;var T=Ut;Ut=1;var I=Tt;Tt|=4,Uu.current=null,F_(n,o),im(o,n),l_(Bc),To=!!zc,Bc=zc=null,n.current=o,k_(o),Le(),Tt=I,Ut=T,jn.transition=v}else n.current=o;if(ul&&(ul=!1,hr=n,fl=p),v=n.pendingLanes,v===0&&(dr=null),un(o.stateNode),Ln(n,be()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)p=i[o],u(p.value,{componentStack:p.stack,digest:p.digest});if(cl)throw cl=!1,n=Du,Du=null,n;return(fl&1)!==0&&n.tag!==0&&Us(),v=n.pendingLanes,(v&1)!==0?n===Iu?Va++:(Va=0,Iu=n):Va=0,lr(),null}function Us(){if(hr!==null){var n=th(fl),i=jn.transition,o=Ut;try{if(jn.transition=null,Ut=16>n?16:n,hr===null)var u=!1;else{if(n=hr,hr=null,fl=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,Xe=n.current;Xe!==null;){var v=Xe,T=v.child;if((Xe.flags&16)!==0){var I=v.deletions;if(I!==null){for(var H=0;H<I.length;H++){var re=I[H];for(Xe=re;Xe!==null;){var Me=Xe;switch(Me.tag){case 0:case 11:case 15:Oa(8,Me,v)}var Re=Me.child;if(Re!==null)Re.return=Me,Xe=Re;else for(;Xe!==null;){Me=Xe;var Se=Me.sibling,He=Me.return;if(Jp(Me),Me===re){Xe=null;break}if(Se!==null){Se.return=He,Xe=Se;break}Xe=He}}}var je=v.alternate;if(je!==null){var Ke=je.child;if(Ke!==null){je.child=null;do{var Xt=Ke.sibling;Ke.sibling=null,Ke=Xt}while(Ke!==null)}}Xe=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,Xe=T;else e:for(;Xe!==null;){if(v=Xe,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Oa(9,v,v.return)}var J=v.sibling;if(J!==null){J.return=v.return,Xe=J;break e}Xe=v.return}}var Y=n.current;for(Xe=Y;Xe!==null;){T=Xe;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,Xe=ee;else e:for(T=Y;Xe!==null;){if(I=Xe,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:al(9,I)}}catch(nt){Wt(I,I.return,nt)}if(I===T){Xe=null;break e}var Pe=I.sibling;if(Pe!==null){Pe.return=I.return,Xe=Pe;break e}Xe=I.return}}if(Tt=p,lr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(bt,n)}catch{}u=!0}return u}finally{Ut=o,jn.transition=i}}return!1}function pm(n,i,o){i=As(o,i),i=Lp(n,i,1),n=ur(n,i,1),i=En(),n!==null&&(An(n,1,i),Ln(n,i))}function Wt(n,i,o){if(n.tag===3)pm(n,n,o);else for(;i!==null;){if(i.tag===3){pm(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(dr===null||!dr.has(u))){n=As(o,n),n=Np(i,n,1),i=ur(i,n,1),n=En(),i!==null&&(An(i,1,n),Ln(i,n));break}}i=i.return}}function G_(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=En(),n.pingedLanes|=n.suspendedLanes&o,nn===n&&(ln&o)===o&&(Kt===4||Kt===3&&(ln&130023424)===ln&&500>be()-Nu?Gr(n,0):Lu|=o),Ln(n,i)}function mm(n,i){i===0&&((n.mode&1)===0?i=1:(i=ti,ti<<=1,(ti&130023424)===0&&(ti=4194304)));var o=En();n=Di(n,i),n!==null&&(An(n,i,o),Ln(n,o))}function W_(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),mm(n,o)}function X_(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(o=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),mm(n,o)}var gm;gm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Cn.current)Pn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Pn=!1,L_(n,i,o);Pn=(n.flags&131072)!==0}else Pn=!1,Bt&&(i.flags&1048576)!==0&&$h(i,Go,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;rl(n,i),n=i.pendingProps;var p=ys(i,dn.current);Ts(i,o),p=uu(null,i,u,n,p,o);var v=fu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,bn(u)?(v=!0,Bo(i)):v=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,iu(i),p.updater=nl,i.stateNode=p,p._reactInternals=i,vu(i,u,n,o),i=Eu(null,i,u,!0,v,o)):(i.tag=0,Bt&&v&&Yc(i),xn(null,i,p,o),i=i.child),i;case 16:u=i.elementType;e:{switch(rl(n,i),n=i.pendingProps,p=u._init,u=p(u._payload),i.type=u,p=i.tag=Y_(u),n=ri(u,n),p){case 0:i=xu(null,i,u,n,o);break e;case 1:i=Hp(null,i,u,n,o);break e;case 11:i=kp(null,i,u,n,o);break e;case 14:i=Op(null,i,u,ri(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),xu(n,i,u,p,o);case 1:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),Hp(n,i,u,p,o);case 3:e:{if(Gp(i),n===null)throw Error(t(387));u=i.pendingProps,v=i.memoizedState,p=v.element,rp(n,i),$o(i,u,null,o);var T=i.memoizedState;if(u=T.element,v.isDehydrated)if(v={element:u,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){p=As(Error(t(423)),i),i=Wp(n,i,u,o,p);break e}else if(u!==p){p=As(Error(t(424)),i),i=Wp(n,i,u,o,p);break e}else for(kn=sr(i.stateNode.containerInfo.firstChild),Fn=i,Bt=!0,ii=null,o=np(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ss(),u===p){i=Fi(n,i,o);break e}xn(n,i,u,o)}i=i.child}return i;case 5:return op(i),n===null&&Zc(i),u=i.type,p=i.pendingProps,v=n!==null?n.memoizedProps:null,T=p.children,Vc(u,p)?T=null:v!==null&&Vc(u,v)&&(i.flags|=32),Vp(n,i),xn(n,i,T,o),i.child;case 6:return n===null&&Zc(i),null;case 13:return Xp(n,i,o);case 4:return ru(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ms(i,null,u,o):xn(n,i,u,o),i.child;case 11:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),kp(n,i,u,p,o);case 7:return xn(n,i,i.pendingProps,o),i.child;case 8:return xn(n,i,i.pendingProps.children,o),i.child;case 12:return xn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,p=i.pendingProps,v=i.memoizedProps,T=p.value,Ft(qo,u._currentValue),u._currentValue=T,v!==null)if(ni(v.value,T)){if(v.children===p.children&&!Cn.current){i=Fi(n,i,o);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var I=v.dependencies;if(I!==null){T=v.child;for(var H=I.firstContext;H!==null;){if(H.context===u){if(v.tag===1){H=Ii(-1,o&-o),H.tag=2;var re=v.updateQueue;if(re!==null){re=re.shared;var Me=re.pending;Me===null?H.next=H:(H.next=Me.next,Me.next=H),re.pending=H}}v.lanes|=o,H=v.alternate,H!==null&&(H.lanes|=o),tu(v.return,o,i),I.lanes|=o;break}H=H.next}}else if(v.tag===10)T=v.type===i.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=o,I=T.alternate,I!==null&&(I.lanes|=o),tu(T,o,i),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===i){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}xn(n,i,p.children,o),i=i.child}return i;case 9:return p=i.type,u=i.pendingProps.children,Ts(i,o),p=qn(p),u=u(p),i.flags|=1,xn(n,i,u,o),i.child;case 14:return u=i.type,p=ri(u,i.pendingProps),p=ri(u.type,p),Op(n,i,u,p,o);case 15:return zp(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),rl(n,i),i.tag=1,bn(u)?(n=!0,Bo(i)):n=!1,Ts(i,o),Pp(i,u,p),vu(i,u,p,o),Eu(null,i,u,!0,n,o);case 19:return Yp(n,i,o);case 22:return Bp(n,i,o)}throw Error(t(156,i.tag))};function vm(n,i){return se(n,i)}function q_(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(n,i,o,u){return new q_(n,i,o,u)}function Vu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Y_(n){if(typeof n=="function")return Vu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===K)return 11;if(n===ue)return 14}return 2}function gr(n,i){var o=n.alternate;return o===null?(o=$n(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function ml(n,i,o,u,p,v){var T=2;if(u=n,typeof n=="function")Vu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case k:return Xr(o.children,p,v,i);case G:T=8,p|=8;break;case U:return n=$n(12,o,i,p|2),n.elementType=U,n.lanes=v,n;case X:return n=$n(13,o,i,p),n.elementType=X,n.lanes=v,n;case ne:return n=$n(19,o,i,p),n.elementType=ne,n.lanes=v,n;case ae:return gl(o,p,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case B:T=9;break e;case K:T=11;break e;case ue:T=14;break e;case q:T=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=$n(T,o,i,p),i.elementType=n,i.type=u,i.lanes=v,i}function Xr(n,i,o,u){return n=$n(7,n,u,i),n.lanes=o,n}function gl(n,i,o,u){return n=$n(22,n,u,i),n.elementType=ae,n.lanes=o,n.stateNode={isHidden:!1},n}function Hu(n,i,o){return n=$n(6,n,null,i),n.lanes=o,n}function Gu(n,i,o){return i=$n(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function j_(n,i,o,u,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gn(0),this.expirationTimes=Gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gn(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Wu(n,i,o,u,p,v,T,I,H){return n=new j_(n,i,o,I,H),i===1?(i=1,v===!0&&(i|=8)):i=0,v=$n(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},iu(v),n}function $_(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function _m(n){if(!n)return or;n=n._reactInternals;e:{if(mi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(bn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(bn(o))return qh(n,o,i)}return i}function ym(n,i,o,u,p,v,T,I,H){return n=Wu(o,u,!0,n,p,v,T,I,H),n.context=_m(null),o=n.current,u=En(),p=pr(o),v=Ii(u,p),v.callback=i??null,ur(o,v,p),n.current.lanes=p,An(n,p,u),Ln(n,u),n}function vl(n,i,o,u){var p=i.current,v=En(),T=pr(p);return o=_m(o),i.context===null?i.context=o:i.pendingContext=o,i=Ii(v,T),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=ur(p,i,T),n!==null&&(oi(n,p,T,v),jo(n,p,T)),T}function _l(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function xm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Xu(n,i){xm(n,i),(n=n.alternate)&&xm(n,i)}function Z_(){return null}var Em=typeof reportError=="function"?reportError:function(n){console.error(n)};function qu(n){this._internalRoot=n}yl.prototype.render=qu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));vl(n,i,null,null)},yl.prototype.unmount=qu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Hr(function(){vl(null,n,null,null)}),i[Pi]=null}};function yl(n){this._internalRoot=n}yl.prototype.unstable_scheduleHydration=function(n){if(n){var i=rh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<nr.length&&i!==0&&i<nr[o].priority;o++);nr.splice(o,0,n),o===0&&oh(n)}};function Yu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function xl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Sm(){}function K_(n,i,o,u,p){if(p){if(typeof u=="function"){var v=u;u=function(){var re=_l(T);v.call(re)}}var T=ym(i,u,n,0,null,!1,!1,"",Sm);return n._reactRootContainer=T,n[Pi]=T.current,Ta(n.nodeType===8?n.parentNode:n),Hr(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var I=u;u=function(){var re=_l(H);I.call(re)}}var H=Wu(n,0,!1,null,null,!1,!1,"",Sm);return n._reactRootContainer=H,n[Pi]=H.current,Ta(n.nodeType===8?n.parentNode:n),Hr(function(){vl(i,H,o,u)}),H}function El(n,i,o,u,p){var v=o._reactRootContainer;if(v){var T=v;if(typeof p=="function"){var I=p;p=function(){var H=_l(T);I.call(H)}}vl(i,T,n,p)}else T=K_(o,i,n,p,u);return _l(T)}nh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=$t(i.pendingLanes);o!==0&&(vc(i,o|1),Ln(i,be()),(Tt&6)===0&&(Ps=be()+500,lr()))}break;case 13:Hr(function(){var u=Di(n,1);if(u!==null){var p=En();oi(u,n,1,p)}}),Xu(n,1)}},_c=function(n){if(n.tag===13){var i=Di(n,134217728);if(i!==null){var o=En();oi(i,n,134217728,o)}Xu(n,134217728)}},ih=function(n){if(n.tag===13){var i=pr(n),o=Di(n,i);if(o!==null){var u=En();oi(o,n,i,u)}Xu(n,i)}},rh=function(){return Ut},sh=function(n,i){var o=Ut;try{return Ut=n,i()}finally{Ut=o}},Ie=function(n,i,o){switch(i){case"input":if(Ge(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var p=Oo(u);if(!p)throw Error(t(90));he(u),Ge(u,p)}}}break;case"textarea":me(n,o);break;case"select":i=o.value,i!=null&&N(n,!!o.multiple,i,!1)}},kt=Ou,jt=Hr;var J_={usingClientEntryPoint:!1,Events:[Ca,vs,Oo,Oe,pt,Ou]},Ha={findFiberByHostInstance:Dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Q_={bundleType:Ha.bundleType,version:Ha.version,rendererPackageName:Ha.rendererPackageName,rendererConfig:Ha.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Ha.findFiberByHostInstance||Z_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sl.isDisabled&&Sl.supportsFiber)try{bt=Sl.inject(Q_),Et=Sl}catch{}}return Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J_,Nn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yu(i))throw Error(t(200));return $_(n,i,null,o)},Nn.createRoot=function(n,i){if(!Yu(n))throw Error(t(299));var o=!1,u="",p=Em;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Wu(n,1,!1,null,null,o,!1,u,p),n[Pi]=i.current,Ta(n.nodeType===8?n.parentNode:n),new qu(i)},Nn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Nn.flushSync=function(n){return Hr(n)},Nn.hydrate=function(n,i,o){if(!xl(i))throw Error(t(200));return El(null,n,i,!0,o)},Nn.hydrateRoot=function(n,i,o){if(!Yu(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,p=!1,v="",T=Em;if(o!=null&&(o.unstable_strictMode===!0&&(p=!0),o.identifierPrefix!==void 0&&(v=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=ym(i,null,n,1,o??null,p,!1,v,T),n[Pi]=i.current,Ta(n),u)for(n=0;n<u.length;n++)o=u[n],p=o._getVersion,p=p(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,p]:i.mutableSourceEagerHydrationData.push(o,p);return new yl(i)},Nn.render=function(n,i,o){if(!xl(i))throw Error(t(200));return El(null,n,i,!1,o)},Nn.unmountComponentAtNode=function(n){if(!xl(n))throw Error(t(40));return n._reactRootContainer?(Hr(function(){El(null,null,n,!1,function(){n._reactRootContainer=null,n[Pi]=null})}),!0):!1},Nn.unstable_batchedUpdates=Ou,Nn.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!xl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return El(n,i,o,!1,u)},Nn.version="18.3.1-next-f1338f8080-20240426",Nn}var Cm;function o0(){if(Cm)return $u.exports;Cm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),$u.exports=sy(),$u.exports}var bm;function ay(){if(bm)return Ml;bm=1;var r=o0();return Ml.createRoot=r.createRoot,Ml.hydrateRoot=r.hydrateRoot,Ml}var oy=ay();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),l0=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=ge.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:a="",children:l,iconNode:c,...f},d)=>ge.createElement("svg",{ref:d,...cy,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:l0("lucide",a),...f},[...c.map(([h,m])=>ge.createElement(h,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=(r,e)=>{const t=ge.forwardRef(({className:s,...a},l)=>ge.createElement(uy,{ref:l,iconNode:e,className:l0(`lucide-${ly(r)}`,s),...a}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ic=rt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=rt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=rt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kf=rt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c0=rt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pi=rt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=rt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=rt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=rt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=rt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=rt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=rt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0=rt("CornerDownLeft",[["polyline",{points:"9 10 4 15 9 20",key:"r3jprv"}],["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=rt("Eraser",[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=rt("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=rt("Flag",[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=rt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=rt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=rt("Grid2x2",[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=rt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=rt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=rt("ImagePlus",[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=rt("Keyboard",[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=rt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=rt("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=rt("ListFilter",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M7 12h10",key:"b7w52i"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=rt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=rt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=rt("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=rt("Minimize",[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=rt("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=rt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=rt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cc=rt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=rt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=rt("Repeat2",[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uc=rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=rt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=rt("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=rt("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=rt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=rt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=rt("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=rt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=rt("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=rt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=rt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rc=rt("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=rt("StepBack",[["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["polygon",{points:"14,20 4,12 14,4",key:"ypakod"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=rt("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=rt("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=rt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=rt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),By=[["顶层半转","顶棱入位","F2"],["右侧入位","中层棱块","F"],["左侧入位","中层棱块","F'"],["顶层对色","顶棱入位","U F2"],["翻转顶棱","顶棱入位","R U' R' F"],["底层对齐","底层调整","D"]],Vy=[["基础配对","U R U' R'"],["基础配对","F R' F' R"],["基础配对","F' U' F"],["基础配对","R U R'"],["角棱分离","U' R U R' U2 R U' R'"],["角棱分离","U' r U' R' U R U r'"],["角棱分离","U' R U2 R' U' R U2 R'"],["角棱分离","r' U2 R2 U R2 U r"],["角棱分离","U' R U' R' U F' U' F"],["角棱分离","U' R U R' U R U R'"],["角棱相连","U' R U2 R' U F' U' F"],["角棱相连","U F' U2 F U' R U R'"],["角棱相连","M' U' R U R' U2 R U' r'"],["角棱相连","U' R U' R' U R U R'"],["角棱相连","F' U F U2 R U R'"],["角棱相连","R U' R' U2 F' U' F"],["角棱相连","R U2 R' U' R U R'"],["角棱相连","F' U2 F U F' U' F"],["角棱分离","U R U2 R' U R U' R'"],["角棱分离","U' F' U2 F U' F' U F"],["角棱分离","R U' R' U2 R U R'"],["角棱分离","r U' r' U2 r U r'"],["角棱相连","U2 R2 U2 R' U' R U' R2"],["角棱相连","F U R U' R' F' R U' R'"],["角块在槽","U' R' F R F' R U R'"],["角块在槽","U R U' R' F R' F' R"],["角块在槽","R U' R' U R U' R'"],["角块在槽","F' U F U' F' U F"],["角块在槽","R' F R F' U R U' R'"],["角块在槽","R U R' U' R U R'"],["棱块在槽","U' R' F R F' R U' R'"],["棱块在槽","R U R' U' R U R' U' R U R'"],["棱块在槽","U' R U' R' U2 R U' R'"],["棱块在槽","U R U R' U2 R U R'"],["棱块在槽","U' R U R' U F' U' F"],["棱块在槽","U F' U' F U' R U R'"],["角棱在槽","R2 U2 F R2 F' U2 R' U R'"],["角棱在槽","R U' R' U' R U R' U2 R U' R'"],["角棱在槽","R U' R' U R U2 R' U R U' R'"],["角棱在槽","r U' r' U2 r U r' R U R'"],["角棱在槽","R U' R' r U' r' U2 r U r'"]],Hy=[["点形","R U2 R' R' F R F' U2 R' F R F'"],["点形","r U r' U2 r U2 R' U2 R U' r'"],["点形","r' R2 U R' U r U2 r' U M'"],["点形","M U' r U2 r' U' R U' R' M'"],["方块形","l' U2 L U L' U l"],["方块形","r U2 R' U' R U' r'"],["小闪电形","r U R' U R U2 r'"],["小闪电形","l' U' L U' L' U2 l"],["鱼形","R U R' U' R' F R2 U R' U' F'"],["鱼形","R U R' U R' F R F' R U2 R'"],["小闪电形","r U R' U R' F R F' R U2 r'"],["小闪电形","M' R' U' R U' R' U2 R U' R r'"],["马步形","F U R U' R2 F' R U R U' R'"],["马步形","R' F R U R' F' R F U' F'"],["马步形","l' U' l L' U' L U l' U l"],["马步形","r U r' R U R' U' r U' r'"],["点形","F R' F' R2 r' U R U' R' U' M'"],["点形","r U R' U R U2 r' r' U' R U' R' U2 r"],["点形","r' R U R U R' U' M' R' F R F'"],["点形","r U R' U' M2 U R U' R' U' M'"],["十字形","R U2 R' U' R U R' U' R U' R'","双鱼形","Double Sune"],["十字形","R U2 R2 U' R2 U' R2 U2 R","双车灯","Pi"],["十字形","R2 D' R U2 R' D R U2 R","车灯形","Headlights"],["十字形","r U R' U' r' F R F'","变色龙","Chameleon"],["十字形","F' r U R' U' r' F R","蝴蝶结","Bowtie"],["十字形","R U2 R' U' R U' R'","反小鱼形","Anti-Sune"],["十字形","R U R' U R U2 R'","小鱼形","Sune"],["角块已定向","r U R' U' r' R U R U' R'"],["不规则形","R U R' U' R U' R' F' U' F R U R'"],["不规则形","F R' F R2 U' R' U' R U R' F2"],["P 形","R' U' F U R U' R' F' R"],["P 形","L U F' U' L' U L F L'"],["T 形","R U R' U' R' F R F'"],["C 形","R U R2 U' R' F R U R U' F'"],["鱼形","R U2 R' R' F R F' R U2 R'"],["W 形","L' U' L U' L' U L U L F' L' F"],["鱼形","F R' F' R U R U' R'"],["W 形","R U R' U R U' R' U' R' F R F'"],["大闪电形","L F' L' U' L U F U' L'"],["大闪电形","R' F R U R' U' F' U R"],["不规则形","R U R' U R U2 R' F R U R' U' F'"],["不规则形","R' U' R U' R' U2 R F R U R' U' F'"],["P 形","F' U' L' U L F"],["P 形","F U R U' R' F'"],["T 形","F R U R' U' F'"],["C 形","R' U' R' F R F' U R"],["小 L 形","R' U' R' F R F' R' F R F' U R"],["小 L 形","F R U R' U' R U R' U' F'"],["小 L 形","r U' r2 U r2 U r2 U' r"],["小 L 形","r' U r2 U' r2 U' r2 U r'"],["一字形","F U R U' R' U R U' R' F'"],["一字形","R U R' U R U' B U' B' R'"],["小 L 形","l' U2 L U L' U' L U L' U l"],["小 L 形","r U2 R' U' R U R' U' R U' r'"],["一字形","R' F R U R U' R2 F' R2 U' R' U R U R'"],["一字形","r' U' r U' R' U R U' R' U R r' U r"],["角块已定向","R U R' U' M' U R U' r'"]],Gy=[["Ua","仅换棱","M2 U M U2 M' U M2"],["Ub","仅换棱","M2 U' M U2 M' U' M2"],["H","仅换棱","M2 U M2 U2 M2 U M2"],["Z","仅换棱","M' U M2 U M2 U M' U2 M2"],["Aa","仅换角","x R' U R' D2 R U' R' D2 R2 x'"],["Ab","仅换角","x R2 D2 R U R' D2 R U' R x'"],["E","仅换角","x' R U' R' D R U R' D' R U R' D R U' R' D' x"],["T","邻角互换","R U R' U' R' F R2 U' R' U' R U R' F'"],["F","邻角互换","R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"],["Ja","邻角互换","x R2 F R F' R U2 r' U r U2 x'"],["Jb","邻角互换","R U R' F' R U R' U' R' F R2 U' R'"],["Ra","邻角互换","R U' R' U' R U R D R' U' R D' R' U2 R'"],["Rb","邻角互换","R2 F R U R U' R' F' R U2 R' U2 R"],["Y","对角互换","F R U' R' U' R U R' F' R U R' U' R' F R F'"],["V","对角互换","R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"],["Na","对角互换","R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"],["Nb","对角互换","R' U R U' R' F' U' F R U R' F R' F' R U' R"],["Ga","G 组置换","R2 U R' U R' U' R U' R2 U' D R' U R D'"],["Gb","G 组置换","R' U' R U D' R2 U R' U R U' R U' R2 D"],["Gc","G 组置换","R2 U' R U' R U R' U R2 U D' R U' R' D"],["Gd","G 组置换","R U R' U' D R2 U' R U' R' U R' U R2 D'"]];function wl(r,e){return e.map(([t,s,a=t,l],c)=>({id:`${r.toLowerCase()}-${c+1}`,stage:r,number:c+1,name:a,group:t,alg:s,nickname:l}))}const Mi=[...wl("Cross",By.map(([r,e,t])=>[e,t,r])),...wl("F2L",Vy),...wl("OLL",Hy),...wl("PLL",Gy.map(([r,e,t])=>[e,t,`${r} 置换`,`${r} Perm`]))],Wy="modulepreload",Xy=function(r){return"/cube-pages/"+r},Lm={},qy=function(e,t,s){let a=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(m=>Promise.resolve(m).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),d=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));a=c(t.map(h=>{if(h=Xy(h),h in Lm)return;Lm[h]=!0;const m=h.endsWith(".css"),y=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${y}`))return;const _=document.createElement("link");if(_.rel=m?"stylesheet":Wy,m||(_.as="script"),_.crossOrigin="",_.href=h,d&&_.setAttribute("nonce",d),document.head.appendChild(_),m)return new Promise((E,M)=>{_.addEventListener("load",E),_.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${h}`)))})}))}function l(c){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=c,window.dispatchEvent(f),!f.defaultPrevented)throw c}return a.then(c=>{for(const f of c||[])f.status==="rejected"&&l(f.reason);return e().catch(l)})},cn="URFDLB",Tr=[...cn].map(r=>r.repeat(9)).join(""),Yy={U:{normal:[0,1,0],right:[1,0,0],down:[0,0,1]},R:{normal:[1,0,0],right:[0,0,-1],down:[0,-1,0]},F:{normal:[0,0,1],right:[1,0,0],down:[0,-1,0]},D:{normal:[0,-1,0],right:[1,0,0],down:[0,0,-1]},L:{normal:[-1,0,0],right:[0,0,1],down:[0,-1,0]},B:{normal:[0,0,-1],right:[-1,0,0],down:[0,-1,0]}},Ld=[...cn].flatMap(r=>{const{normal:e,right:t,down:s}=Yy[r];return Array.from({length:9},(a,l)=>{const c=l%3-1,f=Math.floor(l/3)-1,d=e.map((h,m)=>h+t[m]*c+s[m]*f);return{face:r,position:d,normal:e}})}),jy={R:["x",[1],-1],L:["x",[-1],1],U:["y",[1],-1],D:["y",[-1],1],F:["z",[1],-1],B:["z",[-1],1],M:["x",[0],1],E:["y",[0],1],S:["z",[0],-1],r:["x",[0,1],-1],l:["x",[-1,0],1],u:["y",[0,1],-1],d:["y",[-1,0],1],f:["z",[0,1],-1],b:["z",[-1,0],1],x:["x",[-1,0,1],-1],y:["y",[-1,0,1],-1],z:["z",[-1,0,1],-1]};function E0(r){return r.replace(/[’‘′ʼ]/g,"'").replace(/²/g,"2")}function so(r){const e=E0(String(r)).trim(),t=/^([URFDLB]w|[URFDLBMESurfdlbxyz])(2'?|'2|')?$/.exec(e);if(!t)throw new Error("无法识别转动符号「"+r+"」");const s=t[1].endsWith("w")?t[1][0].toLowerCase():t[1],a=t[2]||"";return s+(a.includes("2")?"2":a)}function Nd(r){if(Array.isArray(r))return r.map(so);if(typeof r!="string")throw new Error("请输入转动公式");const e=E0(r),t=/\s+|,|\(|\)\d*|(?:[URFDLB]w|[URFDLBMESurfdlbxyz])(?:2'?|'2|')?/gy,s=[[]];let a=0;for(;a<e.length;){const l=t.exec(e);if(!l)throw new Error("无法识别转动符号「"+e.slice(a,a+5).trim()+"」");a=t.lastIndex;const c=l[0];if(!/^[\s,]/.test(c)){if(c==="(")s.push([]);else if(c.startsWith(")")){if(s.length===1)throw new Error("公式括号未配对");const f=s.pop(),d=Number(c.slice(1)||1);if(!d||d>99)throw new Error("公式分组重复次数必须介于 1 与 99 之间");if(f.length*d+s.at(-1).length>1e3)throw new Error("每条公式最多支持 1000 步");for(let h=0;h<d;h++)s.at(-1).push(...f)}else if(s.at(-1).push(so(c)),s.at(-1).length>1e3)throw new Error("每条公式最多支持 1000 步")}}if(s.length!==1)throw new Error("公式括号未配对");return s[0]}function S0(r){const e=so(r),[t,s,a]=jy[e[0]],l=e[1]==="2"?2:e[1]==="'"?-1:1;return{axis:t,layers:s,angle:a*l*Math.PI/2}}function Dd(r){const e=so(r);return e.endsWith("2")?e:e.endsWith("'")?e[0]:e+"'"}function $y(r){return Nd(r).reverse().map(Dd)}function Nm([r,e,t],s,a){for(let l=0;l<(a+4)%4;l++)s==="x"?[e,t]=[-t,e]:s==="y"?[r,t]=[t,-r]:[r,e]=[-e,r];return[r,e,t]}const M0=(r,e)=>r.join(",")+":"+e.join(","),Zy=new Map(Ld.map(({position:r,normal:e},t)=>[M0(r,e),t])),Ju=new Map;function Ky(r){if(!Ju.has(r)){const{axis:e,layers:t,angle:s}=S0(r),a="xyz".indexOf(e),l=Math.round(s/(Math.PI/2)),c=Array(54);Ld.forEach(({position:f,normal:d},h)=>{let m=h;t.includes(f[a])&&(m=Zy.get(M0(Nm(f,e,l),Nm(d,e,l)))),c[m]=h}),Ju.set(r,c)}return Ju.get(r)}function Id(r,e){return Ky(so(e)).map(t=>r[t]).join("")}function w0(r,e){return Nd(e).reduce(Id,r)}function T0(r=20){const e=[],t={U:"y",D:"y",R:"x",L:"x",F:"z",B:"z"},s=l=>l[Math.floor(Math.random()*l.length)];let a;for(let l=0;l<r;l++){const c=s([...cn].filter(f=>t[f]!==a));a=t[c],e.push(c+s(["","'","2"]))}return e}const Tl=new Map;async function Jy(r,e,{signal:t,onProgress:s}={}){if(t==null||t.throwIfAborted(),typeof Worker>"u"){const{runSolver:l}=await qy(async()=>{const{runSolver:c}=await import("./solver-modes-C3W1UQJO.js").then(f=>f.a);return{runSolver:c}},[]);return l(r,e,s)}const a=Tl.get(e)??new Worker(new URL("/cube-pages/assets/solve.worker-CuHrY1VL.js",import.meta.url),{type:"module"});return Tl.delete(e),new Promise((l,c)=>{function f(m){t==null||t.removeEventListener("abort",d),a.onmessage=a.onerror=a.onmessageerror=null,m&&!Tl.has(e)?Tl.set(e,a):a.terminate()}function d(){f(!1),c(new DOMException("已取消求解","AbortError"))}function h(){f(!1),c(new Error("求解器加载失败，请重新尝试"))}t==null||t.addEventListener("abort",d,{once:!0}),a.onmessage=({data:m})=>{if(m.progress){s==null||s(m.progress);return}f(!m.error),m.error?c(new Error(m.error)):l(m.result)},a.onerror=a.onmessageerror=h,a.postMessage({facelets:r,mode:e})})}const Xi={U:{name:"黄",swatch:"#f6ce42",material:"#f9d437",sample:[245,218,28]},R:{name:"绿",swatch:"#36aa77",material:"#27b467",sample:[26,155,76]},F:{name:"红",swatch:"#ef504d",material:"#f34b47",sample:[205,34,38]},D:{name:"白",swatch:"#f3f3eb",material:"#eff3f6",sample:[230,230,224]},L:{name:"蓝",swatch:"#407ef0",material:"#2486f6",sample:[28,92,210]},B:{name:"橙",swatch:"#ff913c",material:"#ff842c",sample:[245,116,18]}},ho=Object.fromEntries([...cn].map(r=>[r,Xi[r].swatch])),Cr={U:"上面",R:"右面",F:"前面",D:"底面",L:"左面",B:"后面"},fc=[{key:"Cross",label:"底层十字",color:"#74a9f5"},{key:"F2L",label:"前两层",color:"#65c3a8"},{key:"OLL",label:"顶层定向",color:"#b295ff"},{key:"PLL",label:"顶层排列",color:"#ecaa68"}];function Qy(r,e,t,s=.07){const a=[[2,10],[18,18],[2,10]],l=[[16/3,-8/3],[16/3,-8/3],[16/3,8/3]][r],c=[[16/3,8/3],[0,6],[0,6]][r],[f,d]=a[r];return[[s,s],[1-s,s],[1-s,1-s],[s,1-s]].map(([h,m])=>[f+(t+h)*l[0]+(e+m)*c[0],d+(t+h)*l[1]+(e+m)*c[1]].join(",")).join(" ")}function R0({stage:r,facelets:e,size:t=32}){var l;const s=((l=fc.find(c=>c.key===r))==null?void 0:l.color)||"#aa8bf5";function a(c,f,d){if(e){const m=c===0?(2-d)*3+f:c*9+f*3+d;return ho[e[m]]}return(r==="Cross"?c===0&&(f===1||d===1):r==="F2L"?c>0&&f>0:r==="OLL"?c===0:c===0||f===0)?s:c===1?"#41434d":c===2?"#535660":"#656772"}return S.createElement("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 36 38"},[0,1,2].flatMap(c=>Array.from({length:9},(f,d)=>S.createElement("polygon",{key:c*9+d,points:Qy(c,Math.floor(d/3),d%3),fill:a(c,Math.floor(d/3),d%3)}))))}function ex({item:r,facelets:e}){if(r.stage==="F2L"||r.stage==="Cross")return S.createElement(R0,{facelets:e,size:46});const t=e[4],s=a=>r.stage==="OLL"&&e[a]!==t?"#484c54":ho[e[a]];return S.createElement("svg",{width:"52",height:"52",viewBox:"0 0 52 52","aria-hidden":"true"},Array.from({length:9},(a,l)=>S.createElement("rect",{key:l,x:9+l%3*11.7,y:9+Math.floor(l/3)*11.7,width:"10.4",height:"10.4",rx:"1.1",fill:s(l)})),[0,1,2].map(a=>S.createElement(S.Fragment,{key:a},S.createElement("rect",{x:9+a*11.7,y:"3.7",width:"10.4",height:"3",rx:".8",fill:s(47-a)}),S.createElement("rect",{x:9+a*11.7,y:"45.2",width:"10.4",height:"3",rx:".8",fill:s(18+a)}),S.createElement("rect",{x:"3.7",y:9+a*11.7,width:"3",height:"10.4",rx:".8",fill:s(36+a)}),S.createElement("rect",{x:"45.2",y:9+a*11.7,width:"3",height:"10.4",rx:".8",fill:s(11-a)}))))}function tx({facelets:r,onSticker:e}){return S.createElement("div",{className:"net"},[...cn].map((t,s)=>S.createElement("div",{className:"net-face face-"+t,key:t,"aria-label":Cr[t]},Array.from({length:9},(a,l)=>{const c={background:ho[r[s*9+l]]||"#53545f"};return e&&l!==4?S.createElement("button",{key:l,style:c,onClick:()=>e(s*9+l),"aria-label":Cr[t]+"第 "+(l+1)+" 格"}):S.createElement("span",{key:l,style:c},l===4?t:null)}))))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fd="170",nx=0,Dm=1,ix=2,A0=1,rx=2,Gi=3,br=0,Dn=1,Wi=2,Rr=0,Zs=1,Im=2,Fm=3,km=4,sx=5,es=100,ax=101,ox=102,lx=103,cx=104,ux=200,fx=201,dx=202,hx=203,Of=204,zf=205,px=206,mx=207,gx=208,vx=209,_x=210,yx=211,xx=212,Ex=213,Sx=214,Bf=0,Vf=1,Hf=2,ea=3,Gf=4,Wf=5,Xf=6,qf=7,C0=0,Mx=1,wx=2,Ar=0,Tx=1,Rx=2,Ax=3,Cx=4,bx=5,Px=6,Ux=7,b0=300,ta=301,na=302,Yf=303,jf=304,dc=306,$f=1e3,ns=1001,Zf=1002,hi=1003,Lx=1004,Rl=1005,Si=1006,Qu=1007,is=1008,Zi=1009,P0=1010,U0=1011,ao=1012,kd=1013,rs=1014,qi=1015,po=1016,Od=1017,zd=1018,ia=1020,L0=35902,N0=1021,D0=1022,di=1023,I0=1024,F0=1025,Ks=1026,ra=1027,k0=1028,Bd=1029,O0=1030,Vd=1031,Hd=1033,Kl=33776,Jl=33777,Ql=33778,ec=33779,Kf=35840,Jf=35841,Qf=35842,ed=35843,td=36196,nd=37492,id=37496,rd=37808,sd=37809,ad=37810,od=37811,ld=37812,cd=37813,ud=37814,fd=37815,dd=37816,hd=37817,pd=37818,md=37819,gd=37820,vd=37821,tc=36492,_d=36494,yd=36495,z0=36283,xd=36284,Ed=36285,Sd=36286,Nx=3200,Dx=3201,B0=0,Ix=1,wr="",Jn="srgb",aa="srgb-linear",hc="linear",Lt="srgb",Ls=7680,Om=519,Fx=512,kx=513,Ox=514,V0=515,zx=516,Bx=517,Vx=518,Hx=519,zm=35044,Bm="300 es",Yi=2e3,sc=2001;class oa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vm=1234567;const Qa=Math.PI/180,oo=180/Math.PI;function os(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]).toLowerCase()}function an(r,e,t){return Math.max(e,Math.min(t,r))}function Gd(r,e){return(r%e+e)%e}function Gx(r,e,t,s,a){return s+(r-e)*(a-s)/(t-e)}function Wx(r,e,t){return r!==e?(t-r)/(e-r):0}function eo(r,e,t){return(1-t)*r+t*e}function Xx(r,e,t,s){return eo(r,e,1-Math.exp(-t*s))}function qx(r,e=1){return e-Math.abs(Gd(r,e*2)-e)}function Yx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function jx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function $x(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Zx(r,e){return r+Math.random()*(e-r)}function Kx(r){return r*(.5-Math.random())}function Jx(r){r!==void 0&&(Vm=r);let e=Vm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qx(r){return r*Qa}function e1(r){return r*oo}function t1(r){return(r&r-1)===0&&r!==0}function n1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function i1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function r1(r,e,t,s,a){const l=Math.cos,c=Math.sin,f=l(t/2),d=c(t/2),h=l((e+s)/2),m=c((e+s)/2),y=l((e-s)/2),_=c((e-s)/2),E=l((s-e)/2),M=c((s-e)/2);switch(a){case"XYX":r.set(f*m,d*y,d*_,f*h);break;case"YZY":r.set(d*_,f*m,d*y,f*h);break;case"ZXZ":r.set(d*y,d*_,f*m,f*h);break;case"XZX":r.set(f*m,d*M,d*E,f*h);break;case"YXY":r.set(d*E,f*m,d*M,f*h);break;case"ZYZ":r.set(d*M,d*E,f*m,f*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function qs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Sn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Za={DEG2RAD:Qa,RAD2DEG:oo,generateUUID:os,clamp:an,euclideanModulo:Gd,mapLinear:Gx,inverseLerp:Wx,lerp:eo,damp:Xx,pingpong:qx,smoothstep:Yx,smootherstep:jx,randInt:$x,randFloat:Zx,randFloatSpread:Kx,seededRandom:Jx,degToRad:Qx,radToDeg:e1,isPowerOfTwo:t1,ceilPowerOfTwo:n1,floorPowerOfTwo:i1,setQuaternionFromProperEuler:r1,normalize:Sn,denormalize:qs};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(an(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*a+e.x,this.y=l*a+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,t,s,a,l,c,f,d,h){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,f,d,h)}set(e,t,s,a,l,c,f,d,h){const m=this.elements;return m[0]=e,m[1]=a,m[2]=f,m[3]=t,m[4]=l,m[5]=d,m[6]=s,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],f=s[3],d=s[6],h=s[1],m=s[4],y=s[7],_=s[2],E=s[5],M=s[8],R=a[0],x=a[3],g=a[6],D=a[1],A=a[4],w=a[7],O=a[2],L=a[5],k=a[8];return l[0]=c*R+f*D+d*O,l[3]=c*x+f*A+d*L,l[6]=c*g+f*w+d*k,l[1]=h*R+m*D+y*O,l[4]=h*x+m*A+y*L,l[7]=h*g+m*w+y*k,l[2]=_*R+E*D+M*O,l[5]=_*x+E*A+M*L,l[8]=_*g+E*w+M*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*c*m-t*f*h-s*l*m+s*f*d+a*l*h-a*c*d}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],y=m*c-f*h,_=f*d-m*l,E=h*l-c*d,M=t*y+s*_+a*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=y*R,e[1]=(a*h-m*s)*R,e[2]=(f*s-a*c)*R,e[3]=_*R,e[4]=(m*t-a*d)*R,e[5]=(a*l-f*t)*R,e[6]=E*R,e[7]=(s*d-h*t)*R,e[8]=(c*t-s*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,c,f){const d=Math.cos(l),h=Math.sin(l);return this.set(s*d,s*h,-s*(d*c+h*f)+c+e,-a*h,a*d,-a*(-h*c+d*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(ef.makeScale(e,t)),this}rotate(e){return this.premultiply(ef.makeRotation(-e)),this}translate(e,t){return this.premultiply(ef.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ef=new vt;function H0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ac(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function s1(){const r=ac("canvas");return r.style.display="block",r}const Hm={};function Ka(r){r in Hm||(Hm[r]=!0,console.warn(r))}function a1(r,e,t){return new Promise(function(s,a){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:a();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function o1(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function l1(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Rt={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wr?hc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Js(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Gm=[.64,.33,.3,.6,.15,.06],Wm=[.2126,.7152,.0722],Xm=[.3127,.329],qm=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ym=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[aa]:{primaries:Gm,whitePoint:Xm,transfer:hc,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:Wm,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:Gm,whitePoint:Xm,transfer:Lt,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:Wm,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}});let Ns;class c1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=ac("canvas")),Ns.width=e.width,Ns.height=e.height;const s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ac("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=ji(l[c]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(ji(t[s]/255)*255):t[s]=ji(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let u1=0;class G0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,f=a.length;c<f;c++)a[c].isDataTexture?l.push(tf(a[c].image)):l.push(tf(a[c]))}else l=tf(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function tf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?c1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f1=0;class wn extends oa{constructor(e=wn.DEFAULT_IMAGE,t=wn.DEFAULT_MAPPING,s=ns,a=ns,l=Si,c=is,f=di,d=Zi,h=wn.DEFAULT_ANISOTROPY,m=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=os(),this.name="",this.source=new G0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==b0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $f:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Zf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $f:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Zf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=b0;wn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,s=0,a=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const d=e.elements,h=d[0],m=d[4],y=d[8],_=d[1],E=d[5],M=d[9],R=d[2],x=d[6],g=d[10];if(Math.abs(m-_)<.01&&Math.abs(y-R)<.01&&Math.abs(M-x)<.01){if(Math.abs(m+_)<.1&&Math.abs(y+R)<.1&&Math.abs(M+x)<.1&&Math.abs(h+E+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(h+1)/2,w=(E+1)/2,O=(g+1)/2,L=(m+_)/4,k=(y+R)/4,G=(M+x)/4;return A>w&&A>O?A<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(A),a=L/s,l=k/s):w>O?w<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(w),s=L/a,l=G/a):O<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),s=k/l,a=G/l),this.set(s,a,l,t),this}let D=Math.sqrt((x-M)*(x-M)+(y-R)*(y-R)+(_-m)*(_-m));return Math.abs(D)<.001&&(D=1),this.x=(x-M)/D,this.y=(y-R)/D,this.z=(_-m)/D,this.w=Math.acos((h+E+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class d1 extends oa{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const a={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new wn(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const c=s.count;for(let f=0;f<c;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,a=e.textures.length;s<a;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new G0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends d1{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class W0 extends wn{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=hi,this.minFilter=hi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class h1 extends wn{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=hi,this.minFilter=hi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class la{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,c,f){let d=s[a+0],h=s[a+1],m=s[a+2],y=s[a+3];const _=l[c+0],E=l[c+1],M=l[c+2],R=l[c+3];if(f===0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=y;return}if(f===1){e[t+0]=_,e[t+1]=E,e[t+2]=M,e[t+3]=R;return}if(y!==R||d!==_||h!==E||m!==M){let x=1-f;const g=d*_+h*E+m*M+y*R,D=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){const O=Math.sqrt(A),L=Math.atan2(O,g*D);x=Math.sin(x*L)/O,f=Math.sin(f*L)/O}const w=f*D;if(d=d*x+_*w,h=h*x+E*w,m=m*x+M*w,y=y*x+R*w,x===1-f){const O=1/Math.sqrt(d*d+h*h+m*m+y*y);d*=O,h*=O,m*=O,y*=O}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=y}static multiplyQuaternionsFlat(e,t,s,a,l,c){const f=s[a],d=s[a+1],h=s[a+2],m=s[a+3],y=l[c],_=l[c+1],E=l[c+2],M=l[c+3];return e[t]=f*M+m*y+d*E-h*_,e[t+1]=d*M+m*_+h*y-f*E,e[t+2]=h*M+m*E+f*_-d*y,e[t+3]=m*M-f*y-d*_-h*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,c=e._order,f=Math.cos,d=Math.sin,h=f(s/2),m=f(a/2),y=f(l/2),_=d(s/2),E=d(a/2),M=d(l/2);switch(c){case"XYZ":this._x=_*m*y+h*E*M,this._y=h*E*y-_*m*M,this._z=h*m*M+_*E*y,this._w=h*m*y-_*E*M;break;case"YXZ":this._x=_*m*y+h*E*M,this._y=h*E*y-_*m*M,this._z=h*m*M-_*E*y,this._w=h*m*y+_*E*M;break;case"ZXY":this._x=_*m*y-h*E*M,this._y=h*E*y+_*m*M,this._z=h*m*M+_*E*y,this._w=h*m*y-_*E*M;break;case"ZYX":this._x=_*m*y-h*E*M,this._y=h*E*y+_*m*M,this._z=h*m*M-_*E*y,this._w=h*m*y+_*E*M;break;case"YZX":this._x=_*m*y+h*E*M,this._y=h*E*y+_*m*M,this._z=h*m*M-_*E*y,this._w=h*m*y-_*E*M;break;case"XZY":this._x=_*m*y-h*E*M,this._y=h*E*y-_*m*M,this._z=h*m*M+_*E*y,this._w=h*m*y+_*E*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],c=t[1],f=t[5],d=t[9],h=t[2],m=t[6],y=t[10],_=s+f+y;if(_>0){const E=.5/Math.sqrt(_+1);this._w=.25/E,this._x=(m-d)*E,this._y=(l-h)*E,this._z=(c-a)*E}else if(s>f&&s>y){const E=2*Math.sqrt(1+s-f-y);this._w=(m-d)/E,this._x=.25*E,this._y=(a+c)/E,this._z=(l+h)/E}else if(f>y){const E=2*Math.sqrt(1+f-s-y);this._w=(l-h)/E,this._x=(a+c)/E,this._y=.25*E,this._z=(d+m)/E}else{const E=2*Math.sqrt(1+y-s-f);this._w=(c-a)/E,this._x=(l+h)/E,this._y=(d+m)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,c=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=s*m+c*f+a*h-l*d,this._y=a*m+c*d+l*f-s*h,this._z=l*m+c*h+s*d-a*f,this._w=c*m-s*f-a*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,a=this._y,l=this._z,c=this._w;let f=c*e._w+s*e._x+a*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=c,this._x=s,this._y=a,this._z=l,this;const d=1-f*f;if(d<=Number.EPSILON){const E=1-t;return this._w=E*c+t*this._w,this._x=E*s+t*this._x,this._y=E*a+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),m=Math.atan2(h,f),y=Math.sin((1-t)*m)/h,_=Math.sin(t*m)/h;return this._w=c*y+this._w*_,this._x=s*y+this._x*_,this._y=a*y+this._y*_,this._z=l*y+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,s=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,c=e.y,f=e.z,d=e.w,h=2*(c*a-f*s),m=2*(f*t-l*a),y=2*(l*s-c*t);return this.x=t+d*h+c*y-f*m,this.y=s+d*m+f*h-l*y,this.z=a+d*y+l*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,c=t.x,f=t.y,d=t.z;return this.x=a*d-l*f,this.y=l*c-s*d,this.z=s*f-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(an(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nf=new W,jm=new la;class mo{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,li):li.fromBufferAttribute(l,c),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Al.copy(s.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Cl.subVectors(this.max,Ga),Ds.subVectors(e.a,Ga),Is.subVectors(e.b,Ga),Fs.subVectors(e.c,Ga),_r.subVectors(Is,Ds),yr.subVectors(Fs,Is),qr.subVectors(Ds,Fs);let t=[0,-_r.z,_r.y,0,-yr.z,yr.y,0,-qr.z,qr.y,_r.z,0,-_r.x,yr.z,0,-yr.x,qr.z,0,-qr.x,-_r.y,_r.x,0,-yr.y,yr.x,0,-qr.y,qr.x,0];return!rf(t,Ds,Is,Fs,Cl)||(t=[1,0,0,0,1,0,0,0,1],!rf(t,Ds,Is,Fs,Cl))?!1:(bl.crossVectors(_r,yr),t=[bl.x,bl.y,bl.z],rf(t,Ds,Is,Fs,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oi=[new W,new W,new W,new W,new W,new W,new W,new W],li=new W,Al=new mo,Ds=new W,Is=new W,Fs=new W,_r=new W,yr=new W,qr=new W,Ga=new W,Cl=new W,bl=new W,Yr=new W;function rf(r,e,t,s,a){for(let l=0,c=r.length-3;l<=c;l+=3){Yr.fromArray(r,l);const f=a.x*Math.abs(Yr.x)+a.y*Math.abs(Yr.y)+a.z*Math.abs(Yr.z),d=e.dot(Yr),h=t.dot(Yr),m=s.dot(Yr);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}const p1=new mo,Wa=new W,sf=new W;class Wd{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):p1.setFromPoints(e).getCenter(s);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);const t=Wa.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(Wa,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(sf)),this.expandByPoint(Wa.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new W,af=new W,Pl=new W,xr=new W,of=new W,Ul=new W,lf=new W;class X0{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){af.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(af);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Pl),f=xr.dot(this.direction),d=-xr.dot(Pl),h=xr.lengthSq(),m=Math.abs(1-c*c);let y,_,E,M;if(m>0)if(y=c*d-f,_=c*f-d,M=l*m,y>=0)if(_>=-M)if(_<=M){const R=1/m;y*=R,_*=R,E=y*(y+c*_+2*f)+_*(c*y+_+2*d)+h}else _=l,y=Math.max(0,-(c*_+f)),E=-y*y+_*(_+2*d)+h;else _=-l,y=Math.max(0,-(c*_+f)),E=-y*y+_*(_+2*d)+h;else _<=-M?(y=Math.max(0,-(-c*l+f)),_=y>0?-l:Math.min(Math.max(-l,-d),l),E=-y*y+_*(_+2*d)+h):_<=M?(y=0,_=Math.min(Math.max(-l,-d),l),E=_*(_+2*d)+h):(y=Math.max(0,-(c*l+f)),_=y>0?l:Math.min(Math.max(-l,-d),l),E=-y*y+_*(_+2*d)+h);else _=c>0?-l:l,y=Math.max(0,-(c*_+f)),E=-y*y+_*(_+2*d)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,y),a&&a.copy(af).addScaledVector(Pl,_),E}intersectSphere(e,t){zi.subVectors(e.center,this.origin);const s=zi.dot(this.direction),a=zi.dot(zi)-s*s,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),f=s-c,d=s+c;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,c,f,d;const h=1/this.direction.x,m=1/this.direction.y,y=1/this.direction.z,_=this.origin;return h>=0?(s=(e.min.x-_.x)*h,a=(e.max.x-_.x)*h):(s=(e.max.x-_.x)*h,a=(e.min.x-_.x)*h),m>=0?(l=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),s>c||l>a||((l>s||isNaN(s))&&(s=l),(c<a||isNaN(a))&&(a=c),y>=0?(f=(e.min.z-_.z)*y,d=(e.max.z-_.z)*y):(f=(e.max.z-_.z)*y,d=(e.min.z-_.z)*y),s>d||f>a)||((f>s||s!==s)&&(s=f),(d<a||a!==a)&&(a=d),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,s,a,l){of.subVectors(t,e),Ul.subVectors(s,e),lf.crossVectors(of,Ul);let c=this.direction.dot(lf),f;if(c>0){if(a)return null;f=1}else if(c<0)f=-1,c=-c;else return null;xr.subVectors(this.origin,e);const d=f*this.direction.dot(Ul.crossVectors(xr,Ul));if(d<0)return null;const h=f*this.direction.dot(of.cross(xr));if(h<0||d+h>c)return null;const m=-f*xr.dot(lf);return m<0?null:this.at(m/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,s,a,l,c,f,d,h,m,y,_,E,M,R,x){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,f,d,h,m,y,_,E,M,R,x)}set(e,t,s,a,l,c,f,d,h,m,y,_,E,M,R,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=s,g[12]=a,g[1]=l,g[5]=c,g[9]=f,g[13]=d,g[2]=h,g[6]=m,g[10]=y,g[14]=_,g[3]=E,g[7]=M,g[11]=R,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,a=1/ks.setFromMatrixColumn(e,0).length(),l=1/ks.setFromMatrixColumn(e,1).length(),c=1/ks.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,c=Math.cos(s),f=Math.sin(s),d=Math.cos(a),h=Math.sin(a),m=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const _=c*m,E=c*y,M=f*m,R=f*y;t[0]=d*m,t[4]=-d*y,t[8]=h,t[1]=E+M*h,t[5]=_-R*h,t[9]=-f*d,t[2]=R-_*h,t[6]=M+E*h,t[10]=c*d}else if(e.order==="YXZ"){const _=d*m,E=d*y,M=h*m,R=h*y;t[0]=_+R*f,t[4]=M*f-E,t[8]=c*h,t[1]=c*y,t[5]=c*m,t[9]=-f,t[2]=E*f-M,t[6]=R+_*f,t[10]=c*d}else if(e.order==="ZXY"){const _=d*m,E=d*y,M=h*m,R=h*y;t[0]=_-R*f,t[4]=-c*y,t[8]=M+E*f,t[1]=E+M*f,t[5]=c*m,t[9]=R-_*f,t[2]=-c*h,t[6]=f,t[10]=c*d}else if(e.order==="ZYX"){const _=c*m,E=c*y,M=f*m,R=f*y;t[0]=d*m,t[4]=M*h-E,t[8]=_*h+R,t[1]=d*y,t[5]=R*h+_,t[9]=E*h-M,t[2]=-h,t[6]=f*d,t[10]=c*d}else if(e.order==="YZX"){const _=c*d,E=c*h,M=f*d,R=f*h;t[0]=d*m,t[4]=R-_*y,t[8]=M*y+E,t[1]=y,t[5]=c*m,t[9]=-f*m,t[2]=-h*m,t[6]=E*y+M,t[10]=_-R*y}else if(e.order==="XZY"){const _=c*d,E=c*h,M=f*d,R=f*h;t[0]=d*m,t[4]=-y,t[8]=h*m,t[1]=_*y+R,t[5]=c*m,t[9]=E*y-M,t[2]=M*y-E,t[6]=f*m,t[10]=R*y+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m1,e,g1)}lookAt(e,t,s){const a=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Er.crossVectors(s,zn),Er.lengthSq()===0&&(Math.abs(s.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Er.crossVectors(s,zn)),Er.normalize(),Ll.crossVectors(zn,Er),a[0]=Er.x,a[4]=Ll.x,a[8]=zn.x,a[1]=Er.y,a[5]=Ll.y,a[9]=zn.y,a[2]=Er.z,a[6]=Ll.z,a[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],f=s[4],d=s[8],h=s[12],m=s[1],y=s[5],_=s[9],E=s[13],M=s[2],R=s[6],x=s[10],g=s[14],D=s[3],A=s[7],w=s[11],O=s[15],L=a[0],k=a[4],G=a[8],U=a[12],C=a[1],B=a[5],K=a[9],X=a[13],ne=a[2],ue=a[6],q=a[10],ae=a[14],V=a[3],fe=a[7],le=a[11],z=a[15];return l[0]=c*L+f*C+d*ne+h*V,l[4]=c*k+f*B+d*ue+h*fe,l[8]=c*G+f*K+d*q+h*le,l[12]=c*U+f*X+d*ae+h*z,l[1]=m*L+y*C+_*ne+E*V,l[5]=m*k+y*B+_*ue+E*fe,l[9]=m*G+y*K+_*q+E*le,l[13]=m*U+y*X+_*ae+E*z,l[2]=M*L+R*C+x*ne+g*V,l[6]=M*k+R*B+x*ue+g*fe,l[10]=M*G+R*K+x*q+g*le,l[14]=M*U+R*X+x*ae+g*z,l[3]=D*L+A*C+w*ne+O*V,l[7]=D*k+A*B+w*ue+O*fe,l[11]=D*G+A*K+w*q+O*le,l[15]=D*U+A*X+w*ae+O*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],c=e[1],f=e[5],d=e[9],h=e[13],m=e[2],y=e[6],_=e[10],E=e[14],M=e[3],R=e[7],x=e[11],g=e[15];return M*(+l*d*y-a*h*y-l*f*_+s*h*_+a*f*E-s*d*E)+R*(+t*d*E-t*h*_+l*c*_-a*c*E+a*h*m-l*d*m)+x*(+t*h*y-t*f*E-l*c*y+s*c*E+l*f*m-s*h*m)+g*(-a*f*m-t*d*y+t*f*_+a*c*y-s*c*_+s*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],y=e[9],_=e[10],E=e[11],M=e[12],R=e[13],x=e[14],g=e[15],D=y*x*h-R*_*h+R*d*E-f*x*E-y*d*g+f*_*g,A=M*_*h-m*x*h-M*d*E+c*x*E+m*d*g-c*_*g,w=m*R*h-M*y*h+M*f*E-c*R*E-m*f*g+c*y*g,O=M*y*d-m*R*d-M*f*_+c*R*_+m*f*x-c*y*x,L=t*D+s*A+a*w+l*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=D*k,e[1]=(R*_*l-y*x*l-R*a*E+s*x*E+y*a*g-s*_*g)*k,e[2]=(f*x*l-R*d*l+R*a*h-s*x*h-f*a*g+s*d*g)*k,e[3]=(y*d*l-f*_*l-y*a*h+s*_*h+f*a*E-s*d*E)*k,e[4]=A*k,e[5]=(m*x*l-M*_*l+M*a*E-t*x*E-m*a*g+t*_*g)*k,e[6]=(M*d*l-c*x*l-M*a*h+t*x*h+c*a*g-t*d*g)*k,e[7]=(c*_*l-m*d*l+m*a*h-t*_*h-c*a*E+t*d*E)*k,e[8]=w*k,e[9]=(M*y*l-m*R*l-M*s*E+t*R*E+m*s*g-t*y*g)*k,e[10]=(c*R*l-M*f*l+M*s*h-t*R*h-c*s*g+t*f*g)*k,e[11]=(m*f*l-c*y*l-m*s*h+t*y*h+c*s*E-t*f*E)*k,e[12]=O*k,e[13]=(m*R*a-M*y*a+M*s*_-t*R*_-m*s*x+t*y*x)*k,e[14]=(M*f*a-c*R*a-M*s*d+t*R*d+c*s*x-t*f*x)*k,e[15]=(c*y*a-m*f*a+m*s*d-t*y*d-c*s*_+t*f*_)*k,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,c=e.x,f=e.y,d=e.z,h=l*c,m=l*f;return this.set(h*c+s,h*f-a*d,h*d+a*f,0,h*f+a*d,m*f+s,m*d-a*c,0,h*d-a*f,m*d+a*c,l*d*d+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,c){return this.set(1,s,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,c=t._y,f=t._z,d=t._w,h=l+l,m=c+c,y=f+f,_=l*h,E=l*m,M=l*y,R=c*m,x=c*y,g=f*y,D=d*h,A=d*m,w=d*y,O=s.x,L=s.y,k=s.z;return a[0]=(1-(R+g))*O,a[1]=(E+w)*O,a[2]=(M-A)*O,a[3]=0,a[4]=(E-w)*L,a[5]=(1-(_+g))*L,a[6]=(x+D)*L,a[7]=0,a[8]=(M+A)*k,a[9]=(x-D)*k,a[10]=(1-(_+R))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;let l=ks.set(a[0],a[1],a[2]).length();const c=ks.set(a[4],a[5],a[6]).length(),f=ks.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],ci.copy(this);const h=1/l,m=1/c,y=1/f;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=m,ci.elements[5]*=m,ci.elements[6]*=m,ci.elements[8]*=y,ci.elements[9]*=y,ci.elements[10]*=y,t.setFromRotationMatrix(ci),s.x=l,s.y=c,s.z=f,this}makePerspective(e,t,s,a,l,c,f=Yi){const d=this.elements,h=2*l/(t-e),m=2*l/(s-a),y=(t+e)/(t-e),_=(s+a)/(s-a);let E,M;if(f===Yi)E=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(f===sc)E=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=h,d[4]=0,d[8]=y,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=E,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,s,a,l,c,f=Yi){const d=this.elements,h=1/(t-e),m=1/(s-a),y=1/(c-l),_=(t+e)*h,E=(s+a)*m;let M,R;if(f===Yi)M=(c+l)*y,R=-2*y;else if(f===sc)M=l*y,R=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-E,d[2]=0,d[6]=0,d[10]=R,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const ks=new W,ci=new It,m1=new W(0,0,0),g1=new W(1,1,1),Er=new W,Ll=new W,zn=new W,$m=new It,Zm=new la;class Ti{constructor(e=0,t=0,s=0,a=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],c=a[4],f=a[8],d=a[1],h=a[5],m=a[9],y=a[2],_=a[6],E=a[10];switch(t){case"XYZ":this._y=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,E),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,E),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(an(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-y,E),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-an(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(_,E),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(f,E));break;case"XZY":this._z=Math.asin(-an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Xd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let v1=0;const Km=new W,Os=new la,Bi=new It,Nl=new W,Xa=new W,_1=new W,y1=new la,Jm=new W(1,0,0),Qm=new W(0,1,0),eg=new W(0,0,1),tg={type:"added"},x1={type:"removed"},zs={type:"childadded",child:null},cf={type:"childremoved",child:null};class Tn extends oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const e=new W,t=new Ti,s=new la,a=new W(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new It},normalMatrix:{value:new vt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(eg,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Nl.copy(e):Nl.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Xa,Nl,this.up):Bi.lookAt(Nl,Xa,this.up),this.quaternion.setFromRotationMatrix(Bi),a&&(Bi.extractRotation(a.matrixWorld),Os.setFromRotationMatrix(Bi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tg),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x1),cf.child=e,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tg),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,_1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const y=d[h];l(e.shapes,y)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(l(e.materials,this.material[d]));a.material=f}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let f=0;f<this.children.length;f++)a.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];a.animations.push(l(e.animations,d))}}if(t){const f=c(e.geometries),d=c(e.materials),h=c(e.textures),m=c(e.images),y=c(e.shapes),_=c(e.skeletons),E=c(e.animations),M=c(e.nodes);f.length>0&&(s.geometries=f),d.length>0&&(s.materials=d),h.length>0&&(s.textures=h),m.length>0&&(s.images=m),y.length>0&&(s.shapes=y),_.length>0&&(s.skeletons=_),E.length>0&&(s.animations=E),M.length>0&&(s.nodes=M)}return s.object=a,s;function c(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}Tn.DEFAULT_UP=new W(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new W,Vi=new W,uf=new W,Hi=new W,Bs=new W,Vs=new W,ng=new W,ff=new W,df=new W,hf=new W,pf=new Nt,mf=new Nt,gf=new Nt;class fi{constructor(e=new W,t=new W,s=new W){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),ui.subVectors(e,t),a.cross(ui);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){ui.subVectors(a,t),Vi.subVectors(s,t),uf.subVectors(e,t);const c=ui.dot(ui),f=ui.dot(Vi),d=ui.dot(uf),h=Vi.dot(Vi),m=Vi.dot(uf),y=c*h-f*f;if(y===0)return l.set(0,0,0),null;const _=1/y,E=(h*d-f*m)*_,M=(c*m-f*d)*_;return l.set(1-E-M,M,E)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,s,a,l,c,f,d){return this.getBarycoord(e,t,s,a,Hi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,Hi.x),d.addScaledVector(c,Hi.y),d.addScaledVector(f,Hi.z),d)}static getInterpolatedAttribute(e,t,s,a,l,c){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,s),gf.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(pf,l.x),c.addScaledVector(mf,l.y),c.addScaledVector(gf,l.z),c}static isFrontFacing(e,t,s,a){return ui.subVectors(s,t),Vi.subVectors(e,t),ui.cross(Vi).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ui.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return fi.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let c,f;Bs.subVectors(a,s),Vs.subVectors(l,s),ff.subVectors(e,s);const d=Bs.dot(ff),h=Vs.dot(ff);if(d<=0&&h<=0)return t.copy(s);df.subVectors(e,a);const m=Bs.dot(df),y=Vs.dot(df);if(m>=0&&y<=m)return t.copy(a);const _=d*y-m*h;if(_<=0&&d>=0&&m<=0)return c=d/(d-m),t.copy(s).addScaledVector(Bs,c);hf.subVectors(e,l);const E=Bs.dot(hf),M=Vs.dot(hf);if(M>=0&&E<=M)return t.copy(l);const R=E*h-d*M;if(R<=0&&h>=0&&M<=0)return f=h/(h-M),t.copy(s).addScaledVector(Vs,f);const x=m*M-E*y;if(x<=0&&y-m>=0&&E-M>=0)return ng.subVectors(l,a),f=(y-m)/(y-m+(E-M)),t.copy(a).addScaledVector(ng,f);const g=1/(x+R+_);return c=R*g,f=_*g,t.copy(s).addScaledVector(Bs,c).addScaledVector(Vs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function vf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Mt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,a=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Rt.toWorkingColorSpace(this,a),this}setHSL(e,t,s,a=Rt.workingColorSpace){if(e=Gd(e,1),t=an(t,0,1),s=an(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=vf(c,l,e+1/3),this.g=vf(c,l,e),this.b=vf(c,l,e-1/3)}return Rt.toWorkingColorSpace(this,a),this}setStyle(e,t=Jn){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],f=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const s=q0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Rt.fromWorkingColorSpace(vn.copy(this),e),Math.round(an(vn.r*255,0,255))*65536+Math.round(an(vn.g*255,0,255))*256+Math.round(an(vn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(vn.copy(this),t);const s=vn.r,a=vn.g,l=vn.b,c=Math.max(s,a,l),f=Math.min(s,a,l);let d,h;const m=(f+c)/2;if(f===c)d=0,h=0;else{const y=c-f;switch(h=m<=.5?y/(c+f):y/(2-c-f),c){case s:d=(a-l)/y+(a<l?6:0);break;case a:d=(l-s)/y+2;break;case l:d=(s-a)/y+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Jn){Rt.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,s=vn.g,a=vn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Dl);const s=eo(Sr.h,Dl.h,t),a=eo(Sr.s,Dl.s,t),l=eo(Sr.l,Dl.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Mt;Mt.NAMES=q0;let E1=0;class go extends oa{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=os(),this.name="",this.blending=Zs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=zf,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(s.blending=this.blending),this.side!==br&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Of&&(s.blendSrc=this.blendSrc),this.blendDst!==zf&&(s.blendDst=this.blendDst),this.blendEquation!==es&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ea&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Om&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const c=[];for(const f in l){const d=l[f];delete d.metadata,c.push(d)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qd extends go{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new W,Il=new ze;class wi{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=zm,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=qs(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Sn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array),a=Sn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array),a=Sn(a,this.array),l=Sn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zm&&(e.usage=this.usage),e}}class Y0 extends wi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class j0 extends wi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class $i extends wi{constructor(e,t,s){super(new Float32Array(e),t,s)}}let S1=0;const Zn=new It,_f=new Tn,Hs=new W,Bn=new mo,qa=new mo,sn=new W;class Ur extends oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?j0:Y0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new vt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,s){return Zn.makeTranslation(e,t,s),this.applyMatrix4(Zn),this}scale(e,t,s){return Zn.makeScale(e,t,s),this.applyMatrix4(Zn),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new $i(s,3))}else{for(let s=0,a=t.count;s<a;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Bn.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const s=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];qa.setFromBufferAttribute(f),this.morphTargetsRelative?(sn.addVectors(Bn.min,qa.min),Bn.expandByPoint(sn),sn.addVectors(Bn.max,qa.max),Bn.expandByPoint(sn)):(Bn.expandByPoint(qa.min),Bn.expandByPoint(qa.max))}Bn.getCenter(s);let a=0;for(let l=0,c=e.count;l<c;l++)sn.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(sn));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)sn.fromBufferAttribute(f,h),d&&(Hs.fromBufferAttribute(e,h),sn.add(Hs)),a=Math.max(a,s.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*s.count),4));const c=this.getAttribute("tangent"),f=[],d=[];for(let G=0;G<s.count;G++)f[G]=new W,d[G]=new W;const h=new W,m=new W,y=new W,_=new ze,E=new ze,M=new ze,R=new W,x=new W;function g(G,U,C){h.fromBufferAttribute(s,G),m.fromBufferAttribute(s,U),y.fromBufferAttribute(s,C),_.fromBufferAttribute(l,G),E.fromBufferAttribute(l,U),M.fromBufferAttribute(l,C),m.sub(h),y.sub(h),E.sub(_),M.sub(_);const B=1/(E.x*M.y-M.x*E.y);isFinite(B)&&(R.copy(m).multiplyScalar(M.y).addScaledVector(y,-E.y).multiplyScalar(B),x.copy(y).multiplyScalar(E.x).addScaledVector(m,-M.x).multiplyScalar(B),f[G].add(R),f[U].add(R),f[C].add(R),d[G].add(x),d[U].add(x),d[C].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let G=0,U=D.length;G<U;++G){const C=D[G],B=C.start,K=C.count;for(let X=B,ne=B+K;X<ne;X+=3)g(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const A=new W,w=new W,O=new W,L=new W;function k(G){O.fromBufferAttribute(a,G),L.copy(O);const U=f[G];A.copy(U),A.sub(O.multiplyScalar(O.dot(U))).normalize(),w.crossVectors(L,U);const B=w.dot(d[G])<0?-1:1;c.setXYZW(G,A.x,A.y,A.z,B)}for(let G=0,U=D.length;G<U;++G){const C=D[G],B=C.start,K=C.count;for(let X=B,ne=B+K;X<ne;X+=3)k(e.getX(X+0)),k(e.getX(X+1)),k(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let _=0,E=s.count;_<E;_++)s.setXYZ(_,0,0,0);const a=new W,l=new W,c=new W,f=new W,d=new W,h=new W,m=new W,y=new W;if(e)for(let _=0,E=e.count;_<E;_+=3){const M=e.getX(_+0),R=e.getX(_+1),x=e.getX(_+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,x),m.subVectors(c,l),y.subVectors(a,l),m.cross(y),f.fromBufferAttribute(s,M),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,x),f.add(m),d.add(m),h.add(m),s.setXYZ(M,f.x,f.y,f.z),s.setXYZ(R,d.x,d.y,d.z),s.setXYZ(x,h.x,h.y,h.z)}else for(let _=0,E=t.count;_<E;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,l),y.subVectors(a,l),m.cross(y),s.setXYZ(_+0,m.x,m.y,m.z),s.setXYZ(_+1,m.x,m.y,m.z),s.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(f,d){const h=f.array,m=f.itemSize,y=f.normalized,_=new h.constructor(d.length*m);let E=0,M=0;for(let R=0,x=d.length;R<x;R++){f.isInterleavedBufferAttribute?E=d[R]*f.data.stride+f.offset:E=d[R]*m;for(let g=0;g<m;g++)_[M++]=h[E++]}return new wi(_,m,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ur,s=this.index.array,a=this.attributes;for(const f in a){const d=a[f],h=e(d,s);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const d=[],h=l[f];for(let m=0,y=h.length;m<y;m++){const _=h[m],E=e(_,s);d.push(E)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,d=c.length;f<d;f++){const h=c[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const d in s){const h=s[d];e.data.attributes[d]=h.toJSON(e.data)}const a={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let y=0,_=h.length;y<_;y++){const E=h[y];m.push(E.toJSON(e.data))}m.length>0&&(a[d]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const a=e.attributes;for(const h in a){const m=a[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],y=l[h];for(let _=0,E=y.length;_<E;_++)m.push(y[_].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const y=c[h];this.addGroup(y.start,y.count,y.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ig=new It,jr=new X0,Fl=new Wd,rg=new W,kl=new W,Ol=new W,zl=new W,yf=new W,Bl=new W,sg=new W,Vl=new W;class Qn extends Tn{constructor(e=new Ur,t=new qd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const f=this.morphTargetInfluences;if(l&&f){Bl.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=f[d],y=l[d];m!==0&&(yf.fromBufferAttribute(y,e),c?Bl.addScaledVector(yf,m):Bl.addScaledVector(yf.sub(t),m))}t.add(Bl)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Fl.copy(s.boundingSphere),Fl.applyMatrix4(l),jr.copy(e.ray).recast(e.near),!(Fl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Fl,rg)===null||jr.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(ig.copy(l).invert(),jr.copy(e.ray).applyMatrix4(ig),!(s.boundingBox!==null&&jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,s){let a;const l=this.geometry,c=this.material,f=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,y=l.attributes.normal,_=l.groups,E=l.drawRange;if(f!==null)if(Array.isArray(c))for(let M=0,R=_.length;M<R;M++){const x=_[M],g=c[x.materialIndex],D=Math.max(x.start,E.start),A=Math.min(f.count,Math.min(x.start+x.count,E.start+E.count));for(let w=D,O=A;w<O;w+=3){const L=f.getX(w),k=f.getX(w+1),G=f.getX(w+2);a=Hl(this,g,e,s,h,m,y,L,k,G),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,E.start),R=Math.min(f.count,E.start+E.count);for(let x=M,g=R;x<g;x+=3){const D=f.getX(x),A=f.getX(x+1),w=f.getX(x+2);a=Hl(this,c,e,s,h,m,y,D,A,w),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,R=_.length;M<R;M++){const x=_[M],g=c[x.materialIndex],D=Math.max(x.start,E.start),A=Math.min(d.count,Math.min(x.start+x.count,E.start+E.count));for(let w=D,O=A;w<O;w+=3){const L=w,k=w+1,G=w+2;a=Hl(this,g,e,s,h,m,y,L,k,G),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,E.start),R=Math.min(d.count,E.start+E.count);for(let x=M,g=R;x<g;x+=3){const D=x,A=x+1,w=x+2;a=Hl(this,c,e,s,h,m,y,D,A,w),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function M1(r,e,t,s,a,l,c,f){let d;if(e.side===Dn?d=s.intersectTriangle(c,l,a,!0,f):d=s.intersectTriangle(a,l,c,e.side===br,f),d===null)return null;Vl.copy(f),Vl.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Vl);return h<t.near||h>t.far?null:{distance:h,point:Vl.clone(),object:r}}function Hl(r,e,t,s,a,l,c,f,d,h){r.getVertexPosition(f,kl),r.getVertexPosition(d,Ol),r.getVertexPosition(h,zl);const m=M1(r,e,t,s,kl,Ol,zl,sg);if(m){const y=new W;fi.getBarycoord(sg,kl,Ol,zl,y),a&&(m.uv=fi.getInterpolatedAttribute(a,f,d,h,y,new ze)),l&&(m.uv1=fi.getInterpolatedAttribute(l,f,d,h,y,new ze)),c&&(m.normal=fi.getInterpolatedAttribute(c,f,d,h,y,new W),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const _={a:f,b:d,c:h,normal:new W,materialIndex:0};fi.getNormal(kl,Ol,zl,_.normal),m.face=_,m.barycoord=y}return m}class ca extends Ur{constructor(e=1,t=1,s=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:c};const f=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const d=[],h=[],m=[],y=[];let _=0,E=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,a,c,2),M("x","z","y",1,-1,e,s,-t,a,c,3),M("x","y","z",1,-1,e,t,s,a,l,4),M("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(d),this.setAttribute("position",new $i(h,3)),this.setAttribute("normal",new $i(m,3)),this.setAttribute("uv",new $i(y,2));function M(R,x,g,D,A,w,O,L,k,G,U){const C=w/k,B=O/G,K=w/2,X=O/2,ne=L/2,ue=k+1,q=G+1;let ae=0,V=0;const fe=new W;for(let le=0;le<q;le++){const z=le*B-X;for(let ie=0;ie<ue;ie++){const Ue=ie*C-K;fe[R]=Ue*D,fe[x]=z*A,fe[g]=ne,h.push(fe.x,fe.y,fe.z),fe[R]=0,fe[x]=0,fe[g]=L>0?1:-1,m.push(fe.x,fe.y,fe.z),y.push(ie/k),y.push(1-le/G),ae+=1}}for(let le=0;le<G;le++)for(let z=0;z<k;z++){const ie=_+z+ue*le,Ue=_+z+ue*(le+1),te=_+(z+1)+ue*(le+1),pe=_+(z+1)+ue*le;d.push(ie,Ue,pe),d.push(Ue,te,pe),V+=6}f.addGroup(E,V,U),E+=V,_+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sa(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const a=r[t][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone():Array.isArray(a)?e[t][s]=a.slice():e[t][s]=a}}return e}function Mn(r){const e={};for(let t=0;t<r.length;t++){const s=sa(r[t]);for(const a in s)e[a]=s[a]}return e}function w1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function $0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const T1={clone:sa,merge:Mn};var R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pr extends go{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=w1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class Z0 extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new W,ag=new ze,og=new ze;class Vn extends Z0{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,ag,og),t.subVectors(og,ag)}setViewOffset(e,t,s,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qa*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;l+=c.offsetX*a/d,t-=c.offsetY*s/h,a*=c.width/d,s*=c.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gs=-90,Ws=1;class C1 extends Tn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Vn(Gs,Ws,e,t);a.layers=this.layers,this.add(a);const l=new Vn(Gs,Ws,e,t);l.layers=this.layers,this.add(l);const c=new Vn(Gs,Ws,e,t);c.layers=this.layers,this.add(c);const f=new Vn(Gs,Ws,e,t);f.layers=this.layers,this.add(f);const d=new Vn(Gs,Ws,e,t);d.layers=this.layers,this.add(d);const h=new Vn(Gs,Ws,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,c,f,d]=t;for(const h of t)this.remove(h);if(e===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===sc)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,d,h,m]=this.children,y=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,a),e.render(t,l),e.setRenderTarget(s,1,a),e.render(t,c),e.setRenderTarget(s,2,a),e.render(t,f),e.setRenderTarget(s,3,a),e.render(t,d),e.setRenderTarget(s,4,a),e.render(t,h),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,a),e.render(t,m),e.setRenderTarget(y,_,E),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class K0 extends wn{constructor(e,t,s,a,l,c,f,d,h,m){e=e!==void 0?e:[],t=t!==void 0?t:ta,super(e,t,s,a,l,c,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class b1 extends ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new K0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ca(5,5,5),l=new Pr({name:"CubemapFromEquirect",uniforms:sa(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Dn,blending:Rr});l.uniforms.tEquirect.value=t;const c=new Qn(a,l),f=t.minFilter;return t.minFilter===is&&(t.minFilter=Si),new C1(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,s,a){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,a);e.setRenderTarget(l)}}const xf=new W,P1=new W,U1=new vt;class Jr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=xf.subVectors(s,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(xf),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||U1.getNormalMatrix(e),a=this.coplanarPoint(xf).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new Wd,Gl=new W;class Yd{constructor(e=new Jr,t=new Jr,s=new Jr,a=new Jr,l=new Jr,c=new Jr){this.planes=[e,t,s,a,l,c]}set(e,t,s,a,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(a),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Yi){const s=this.planes,a=e.elements,l=a[0],c=a[1],f=a[2],d=a[3],h=a[4],m=a[5],y=a[6],_=a[7],E=a[8],M=a[9],R=a[10],x=a[11],g=a[12],D=a[13],A=a[14],w=a[15];if(s[0].setComponents(d-l,_-h,x-E,w-g).normalize(),s[1].setComponents(d+l,_+h,x+E,w+g).normalize(),s[2].setComponents(d+c,_+m,x+M,w+D).normalize(),s[3].setComponents(d-c,_-m,x-M,w-D).normalize(),s[4].setComponents(d-f,_-y,x-R,w-A).normalize(),t===Yi)s[5].setComponents(d+f,_+y,x+R,w+A).normalize();else if(t===sc)s[5].setComponents(f,y,R,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(Gl.x=a.normal.x>0?e.max.x:e.min.x,Gl.y=a.normal.y>0?e.max.y:e.min.y,Gl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function J0(){let r=null,e=!1,t=null,s=null;function a(l,c){t(l,c),s=r.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(a),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function L1(r){const e=new WeakMap;function t(f,d){const h=f.array,m=f.usage,y=h.byteLength,_=r.createBuffer();r.bindBuffer(d,_),r.bufferData(d,h,m),f.onUploadCallback();let E;if(h instanceof Float32Array)E=r.FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)E=r.SHORT;else if(h instanceof Uint32Array)E=r.UNSIGNED_INT;else if(h instanceof Int32Array)E=r.INT;else if(h instanceof Int8Array)E=r.BYTE;else if(h instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:E,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:y}}function s(f,d,h){const m=d.array,y=d.updateRanges;if(r.bindBuffer(h,f),y.length===0)r.bufferSubData(h,0,m);else{y.sort((E,M)=>E.start-M.start);let _=0;for(let E=1;E<y.length;E++){const M=y[_],R=y[E];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++_,y[_]=R)}y.length=_+1;for(let E=0,M=y.length;E<M;E++){const R=y[E];r.bufferSubData(h,R.start*m.BYTES_PER_ELEMENT,m,R.start,R.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=e.get(f);d&&(r.deleteBuffer(d.buffer),e.delete(f))}function c(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,f,d),h.version=f.version}}return{get:a,remove:l,update:c}}class vo extends Ur{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,c=t/2,f=Math.floor(s),d=Math.floor(a),h=f+1,m=d+1,y=e/f,_=t/d,E=[],M=[],R=[],x=[];for(let g=0;g<m;g++){const D=g*_-c;for(let A=0;A<h;A++){const w=A*y-l;M.push(w,-D,0),R.push(0,0,1),x.push(A/f),x.push(1-g/d)}}for(let g=0;g<d;g++)for(let D=0;D<f;D++){const A=D+h*g,w=D+h*(g+1),O=D+1+h*(g+1),L=D+1+h*g;E.push(A,w,L),E.push(w,O,L)}this.setIndex(E),this.setAttribute("position",new $i(M,3)),this.setAttribute("normal",new $i(R,3)),this.setAttribute("uv",new $i(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.widthSegments,e.heightSegments)}}var N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nE=`#define PI 3.141592653589793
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
} // validated`,iE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rE=`vec3 transformedNormal = objectNormal;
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
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cE="gl_FragColor = linearToOutputTexel( gl_FragColor );",uE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mE=`#ifdef USE_ENVMAP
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
#endif`,gE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_E=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xE=`#ifdef USE_GRADIENTMAP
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
}`,EE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wE=`uniform bool receiveShadow;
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
#endif`,TE=`#ifdef USE_ENVMAP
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
#endif`,RE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PE=`PhysicalMaterial material;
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
#endif`,UE=`struct PhysicalMaterial {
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
}`,LE=`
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
#endif`,NE=`#if defined( RE_IndirectDiffuse )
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
#endif`,DE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HE=`#if defined( USE_POINTS_UV )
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
#endif`,GE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,YE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tS=`#ifdef USE_NORMALMAP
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
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,xS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ES=`#ifdef USE_SKINNING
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
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,US=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NS=`uniform sampler2D t2D;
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,BS=`#define DISTANCE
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
}`,VS=`#define DISTANCE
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
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WS=`uniform float scale;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,jS=`#define LAMBERT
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
}`,$S=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,JS=`#define NORMAL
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
}`,QS=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,sM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,fM=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:N1,alphahash_pars_fragment:D1,alphamap_fragment:I1,alphamap_pars_fragment:F1,alphatest_fragment:k1,alphatest_pars_fragment:O1,aomap_fragment:z1,aomap_pars_fragment:B1,batching_pars_vertex:V1,batching_vertex:H1,begin_vertex:G1,beginnormal_vertex:W1,bsdfs:X1,iridescence_fragment:q1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:K1,color_fragment:J1,color_pars_fragment:Q1,color_pars_vertex:eE,color_vertex:tE,common:nE,cube_uv_reflection_fragment:iE,defaultnormal_vertex:rE,displacementmap_pars_vertex:sE,displacementmap_vertex:aE,emissivemap_fragment:oE,emissivemap_pars_fragment:lE,colorspace_fragment:cE,colorspace_pars_fragment:uE,envmap_fragment:fE,envmap_common_pars_fragment:dE,envmap_pars_fragment:hE,envmap_pars_vertex:pE,envmap_physical_pars_fragment:TE,envmap_vertex:mE,fog_vertex:gE,fog_pars_vertex:vE,fog_fragment:_E,fog_pars_fragment:yE,gradientmap_pars_fragment:xE,lightmap_pars_fragment:EE,lights_lambert_fragment:SE,lights_lambert_pars_fragment:ME,lights_pars_begin:wE,lights_toon_fragment:RE,lights_toon_pars_fragment:AE,lights_phong_fragment:CE,lights_phong_pars_fragment:bE,lights_physical_fragment:PE,lights_physical_pars_fragment:UE,lights_fragment_begin:LE,lights_fragment_maps:NE,lights_fragment_end:DE,logdepthbuf_fragment:IE,logdepthbuf_pars_fragment:FE,logdepthbuf_pars_vertex:kE,logdepthbuf_vertex:OE,map_fragment:zE,map_pars_fragment:BE,map_particle_fragment:VE,map_particle_pars_fragment:HE,metalnessmap_fragment:GE,metalnessmap_pars_fragment:WE,morphinstance_vertex:XE,morphcolor_vertex:qE,morphnormal_vertex:YE,morphtarget_pars_vertex:jE,morphtarget_vertex:$E,normal_fragment_begin:ZE,normal_fragment_maps:KE,normal_pars_fragment:JE,normal_pars_vertex:QE,normal_vertex:eS,normalmap_pars_fragment:tS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:sS,opaque_fragment:aS,packing:oS,premultiplied_alpha_fragment:lS,project_vertex:cS,dithering_fragment:uS,dithering_pars_fragment:fS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:vS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:xS,skinnormal_vertex:ES,specularmap_fragment:SS,specularmap_pars_fragment:MS,tonemapping_fragment:wS,tonemapping_pars_fragment:TS,transmission_fragment:RS,transmission_pars_fragment:AS,uv_pars_fragment:CS,uv_pars_vertex:bS,uv_vertex:PS,worldpos_vertex:US,background_vert:LS,background_frag:NS,backgroundCube_vert:DS,backgroundCube_frag:IS,cube_vert:FS,cube_frag:kS,depth_vert:OS,depth_frag:zS,distanceRGBA_vert:BS,distanceRGBA_frag:VS,equirect_vert:HS,equirect_frag:GS,linedashed_vert:WS,linedashed_frag:XS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:jS,meshlambert_frag:$S,meshmatcap_vert:ZS,meshmatcap_frag:KS,meshnormal_vert:JS,meshnormal_frag:QS,meshphong_vert:eM,meshphong_frag:tM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:rM,meshtoon_frag:sM,points_vert:aM,points_frag:oM,shadow_vert:lM,shadow_frag:cM,sprite_vert:uM,sprite_frag:fM},Fe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ei={basic:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Mn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Mn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Mn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Mn([Fe.points,Fe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Mn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Mn([Fe.common,Fe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Mn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Mn([Fe.sprite,Fe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Mn([Fe.common,Fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Mn([Fe.lights,Fe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ei.physical={uniforms:Mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Wl={r:0,b:0,g:0},Zr=new Ti,dM=new It;function hM(r,e,t,s,a,l,c){const f=new Mt(0);let d=l===!0?0:1,h,m,y=null,_=0,E=null;function M(D){let A=D.isScene===!0?D.background:null;return A&&A.isTexture&&(A=(D.backgroundBlurriness>0?t:e).get(A)),A}function R(D){let A=!1;const w=M(D);w===null?g(f,d):w&&w.isColor&&(g(w,1),A=!0);const O=r.xr.getEnvironmentBlendMode();O==="additive"?s.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,c),(r.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(D,A){const w=M(A);w&&(w.isCubeTexture||w.mapping===dc)?(m===void 0&&(m=new Qn(new ca(1,1,1),new Pr({name:"BackgroundCubeMaterial",uniforms:sa(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Zr.copy(A.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(dM.makeRotationFromEuler(Zr)),m.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Lt,(y!==w||_!==w.version||E!==r.toneMapping)&&(m.material.needsUpdate=!0,y=w,_=w.version,E=r.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Qn(new vo(2,2),new Pr({name:"BackgroundMaterial",uniforms:sa(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(y!==w||_!==w.version||E!==r.toneMapping)&&(h.material.needsUpdate=!0,y=w,_=w.version,E=r.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function g(D,A){D.getRGB(Wl,$0(r)),s.buffers.color.setClear(Wl.r,Wl.g,Wl.b,A,c)}return{getClearColor:function(){return f},setClearColor:function(D,A=1){f.set(D),d=A,g(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,g(f,d)},render:R,addToRenderList:x}}function pM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},a=_(null);let l=a,c=!1;function f(C,B,K,X,ne){let ue=!1;const q=y(X,K,B);l!==q&&(l=q,h(l.object)),ue=E(C,X,K,ne),ue&&M(C,X,K,ne),ne!==null&&e.update(ne,r.ELEMENT_ARRAY_BUFFER),(ue||c)&&(c=!1,w(C,B,K,X),ne!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function d(){return r.createVertexArray()}function h(C){return r.bindVertexArray(C)}function m(C){return r.deleteVertexArray(C)}function y(C,B,K){const X=K.wireframe===!0;let ne=s[C.id];ne===void 0&&(ne={},s[C.id]=ne);let ue=ne[B.id];ue===void 0&&(ue={},ne[B.id]=ue);let q=ue[X];return q===void 0&&(q=_(d()),ue[X]=q),q}function _(C){const B=[],K=[],X=[];for(let ne=0;ne<t;ne++)B[ne]=0,K[ne]=0,X[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:X,object:C,attributes:{},index:null}}function E(C,B,K,X){const ne=l.attributes,ue=B.attributes;let q=0;const ae=K.getAttributes();for(const V in ae)if(ae[V].location>=0){const le=ne[V];let z=ue[V];if(z===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),le===void 0||le.attribute!==z||z&&le.data!==z.data)return!0;q++}return l.attributesNum!==q||l.index!==X}function M(C,B,K,X){const ne={},ue=B.attributes;let q=0;const ae=K.getAttributes();for(const V in ae)if(ae[V].location>=0){let le=ue[V];le===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));const z={};z.attribute=le,le&&le.data&&(z.data=le.data),ne[V]=z,q++}l.attributes=ne,l.attributesNum=q,l.index=X}function R(){const C=l.newAttributes;for(let B=0,K=C.length;B<K;B++)C[B]=0}function x(C){g(C,0)}function g(C,B){const K=l.newAttributes,X=l.enabledAttributes,ne=l.attributeDivisors;K[C]=1,X[C]===0&&(r.enableVertexAttribArray(C),X[C]=1),ne[C]!==B&&(r.vertexAttribDivisor(C,B),ne[C]=B)}function D(){const C=l.newAttributes,B=l.enabledAttributes;for(let K=0,X=B.length;K<X;K++)B[K]!==C[K]&&(r.disableVertexAttribArray(K),B[K]=0)}function A(C,B,K,X,ne,ue,q){q===!0?r.vertexAttribIPointer(C,B,K,ne,ue):r.vertexAttribPointer(C,B,K,X,ne,ue)}function w(C,B,K,X){R();const ne=X.attributes,ue=K.getAttributes(),q=B.defaultAttributeValues;for(const ae in ue){const V=ue[ae];if(V.location>=0){let fe=ne[ae];if(fe===void 0&&(ae==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),ae==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),fe!==void 0){const le=fe.normalized,z=fe.itemSize,ie=e.get(fe);if(ie===void 0)continue;const Ue=ie.buffer,te=ie.type,pe=ie.bytesPerElement,Te=te===r.INT||te===r.UNSIGNED_INT||fe.gpuType===kd;if(fe.isInterleavedBufferAttribute){const ye=fe.data,de=ye.stride,Ee=fe.offset;if(ye.isInstancedInterleavedBuffer){for(let ke=0;ke<V.locationSize;ke++)g(V.location+ke,ye.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ke=0;ke<V.locationSize;ke++)x(V.location+ke);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let ke=0;ke<V.locationSize;ke++)A(V.location+ke,z/V.locationSize,te,le,de*pe,(Ee+z/V.locationSize*ke)*pe,Te)}else{if(fe.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)g(V.location+ye,fe.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ye=0;ye<V.locationSize;ye++)x(V.location+ye);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let ye=0;ye<V.locationSize;ye++)A(V.location+ye,z/V.locationSize,te,le,z*pe,z/V.locationSize*ye*pe,Te)}}else if(q!==void 0){const le=q[ae];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(V.location,le);break;case 3:r.vertexAttrib3fv(V.location,le);break;case 4:r.vertexAttrib4fv(V.location,le);break;default:r.vertexAttrib1fv(V.location,le)}}}}D()}function O(){G();for(const C in s){const B=s[C];for(const K in B){const X=B[K];for(const ne in X)m(X[ne].object),delete X[ne];delete B[K]}delete s[C]}}function L(C){if(s[C.id]===void 0)return;const B=s[C.id];for(const K in B){const X=B[K];for(const ne in X)m(X[ne].object),delete X[ne];delete B[K]}delete s[C.id]}function k(C){for(const B in s){const K=s[B];if(K[C.id]===void 0)continue;const X=K[C.id];for(const ne in X)m(X[ne].object),delete X[ne];delete K[C.id]}}function G(){U(),c=!0,l!==a&&(l=a,h(l.object))}function U(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:G,resetDefaultState:U,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:k,initAttributes:R,enableAttribute:x,disableUnusedAttributes:D}}function mM(r,e,t){let s;function a(h){s=h}function l(h,m){r.drawArrays(s,h,m),t.update(m,s,1)}function c(h,m,y){y!==0&&(r.drawArraysInstanced(s,h,m,y),t.update(m,s,y))}function f(h,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,m,0,y);let E=0;for(let M=0;M<y;M++)E+=m[M];t.update(E,s,1)}function d(h,m,y,_){if(y===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<h.length;M++)c(h[M],m[M],_[M]);else{E.multiDrawArraysInstancedWEBGL(s,h,0,m,0,_,0,y);let M=0;for(let R=0;R<y;R++)M+=m[R]*_[R];t.update(M,s,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function gM(r,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=r.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==di&&s.convert(k)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(k){const G=k===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Zi&&s.convert(k)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==qi&&!G)}function d(k){if(k==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const y=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),D=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,L=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:y,reverseDepthBuffer:_,maxTextures:E,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:D,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:O,maxSamples:L}}function vM(r){const e=this;let t=null,s=0,a=!1,l=!1;const c=new Jr,f=new vt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(y,_){const E=y.length!==0||_||s!==0||a;return a=_,s=y.length,E},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,_){t=m(y,_,0)},this.setState=function(y,_,E){const M=y.clippingPlanes,R=y.clipIntersection,x=y.clipShadows,g=r.get(y);if(!a||M===null||M.length===0||l&&!x)l?m(null):h();else{const D=l?0:s,A=D*4;let w=g.clippingState||null;d.value=w,w=m(M,_,A,E);for(let O=0;O!==A;++O)w[O]=t[O];g.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=D}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(y,_,E,M){const R=y!==null?y.length:0;let x=null;if(R!==0){if(x=d.value,M!==!0||x===null){const g=E+R*4,D=_.matrixWorldInverse;f.getNormalMatrix(D),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,w=E;A!==R;++A,w+=4)c.copy(y[A]).applyMatrix4(D,f),c.normal.toArray(x,w),x[w+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function _M(r){let e=new WeakMap;function t(c,f){return f===Yf?c.mapping=ta:f===jf&&(c.mapping=na),c}function s(c){if(c&&c.isTexture){const f=c.mapping;if(f===Yf||f===jf)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new b1(d.height);return h.fromEquirectangularTexture(r,c),e.set(c,h),c.addEventListener("dispose",a),t(h.texture,c.mapping)}else return null}}return c}function a(c){const f=c.target;f.removeEventListener("dispose",a);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class yM extends Z0{constructor(e=-1,t=1,s=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,c=s+e,f=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,c=l+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ys=4,lg=[.125,.215,.35,.446,.526,.582],ts=20,Ef=new yM,cg=new Mt;let Sf=null,Mf=0,wf=0,Tf=!1;const Qr=(1+Math.sqrt(5))/2,Xs=1/Qr,ug=[new W(-Qr,Xs,0),new W(Qr,Xs,0),new W(-Xs,0,Qr),new W(Xs,0,Qr),new W(0,Qr,-Xs),new W(0,Qr,Xs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class fg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,a=100){Sf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sf,Mf,wf),this._renderer.xr.enabled=Tf,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ta||e.mapping===na?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:po,format:di,colorSpace:aa,depthBuffer:!1},a=dg(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(l)),this._blurMaterial=EM(l,e,t)}return a}_compileMaterial(e){const t=new Qn(this._lodPlanes[0],e);this._renderer.compile(t,Ef)}_sceneToCubeUV(e,t,s,a){const f=new Vn(90,1,t,s),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,_=m.toneMapping;m.getClearColor(cg),m.toneMapping=Ar,m.autoClear=!1;const E=new qd({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),M=new Qn(new ca,E);let R=!1;const x=e.background;x?x.isColor&&(E.color.copy(x),e.background=null,R=!0):(E.color.copy(cg),R=!0);for(let g=0;g<6;g++){const D=g%3;D===0?(f.up.set(0,d[g],0),f.lookAt(h[g],0,0)):D===1?(f.up.set(0,0,d[g]),f.lookAt(0,h[g],0)):(f.up.set(0,d[g],0),f.lookAt(0,0,h[g]));const A=this._cubeSize;Xl(a,D*A,g>2?A:0,A,A),m.setRenderTarget(a),R&&m.render(M,f),m.render(e,f)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=y,e.background=x}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===ta||e.mapping===na;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hg());const l=a?this._cubemapMaterial:this._equirectMaterial,c=new Qn(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const d=this._cubeSize;Xl(t,0,0,3*d,2*d),s.setRenderTarget(t),s.render(c,Ef)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=ug[(a-l-1)%ug.length];this._blur(e,l-1,l,c,f)}t.autoClear=s}_blur(e,t,s,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,a,"latitudinal",l),this._halfBlur(c,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,c,f){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,y=new Qn(this._lodPlanes[a],h),_=h.uniforms,E=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*ts-1),R=l/M,x=isFinite(l)?1+Math.floor(m*R):ts;x>ts&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ts}`);const g=[];let D=0;for(let k=0;k<ts;++k){const G=k/R,U=Math.exp(-G*G/2);g.push(U),k===0?D+=U:k<x&&(D+=2*U)}for(let k=0;k<g.length;k++)g[k]=g[k]/D;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=g,_.latitudinal.value=c==="latitudinal",f&&(_.poleAxis.value=f);const{_lodMax:A}=this;_.dTheta.value=M,_.mipInt.value=A-s;const w=this._sizeLods[a],O=3*w*(a>A-Ys?a-A+Ys:0),L=4*(this._cubeSize-w);Xl(t,O,L,3*w,2*w),d.setRenderTarget(t),d.render(y,Ef)}}function xM(r){const e=[],t=[],s=[];let a=r;const l=r-Ys+1+lg.length;for(let c=0;c<l;c++){const f=Math.pow(2,a);t.push(f);let d=1/f;c>r-Ys?d=lg[c-r+Ys-1]:c===0&&(d=0),s.push(d);const h=1/(f-2),m=-h,y=1+h,_=[m,m,y,m,y,y,m,m,y,y,m,y],E=6,M=6,R=3,x=2,g=1,D=new Float32Array(R*M*E),A=new Float32Array(x*M*E),w=new Float32Array(g*M*E);for(let L=0;L<E;L++){const k=L%3*2/3-1,G=L>2?0:-1,U=[k,G,0,k+2/3,G,0,k+2/3,G+1,0,k,G,0,k+2/3,G+1,0,k,G+1,0];D.set(U,R*M*L),A.set(_,x*M*L);const C=[L,L,L,L,L,L];w.set(C,g*M*L)}const O=new Ur;O.setAttribute("position",new wi(D,R)),O.setAttribute("uv",new wi(A,x)),O.setAttribute("faceIndex",new wi(w,g)),e.push(O),a>Ys&&a--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function dg(r,e,t){const s=new ss(r,e,t);return s.texture.mapping=dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Xl(r,e,t,s,a){r.viewport.set(e,t,s,a),r.scissor.set(e,t,s,a)}function EM(r,e,t){const s=new Float32Array(ts),a=new W(0,1,0);return new Pr({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:jd(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function hg(){return new Pr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jd(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function pg(){return new Pr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function jd(){return`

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
	`}function SM(r){let e=new WeakMap,t=null;function s(f){if(f&&f.isTexture){const d=f.mapping,h=d===Yf||d===jf,m=d===ta||d===na;if(h||m){let y=e.get(f);const _=y!==void 0?y.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return t===null&&(t=new fg(r)),y=h?t.fromEquirectangular(f,y):t.fromCubemap(f,y),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),y.texture;if(y!==void 0)return y.texture;{const E=f.image;return h&&E&&E.height>0||m&&E&&a(E)?(t===null&&(t=new fg(r)),y=h?t.fromEquirectangular(f):t.fromCubemap(f),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),f.addEventListener("dispose",l),y.texture):null}}}return f}function a(f){let d=0;const h=6;for(let m=0;m<h;m++)f[m]!==void 0&&d++;return d===h}function l(f){const d=f.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:c}}function MM(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=r.getExtension(s)}return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&Ka("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function wM(r,e,t,s){const a={},l=new WeakMap;function c(y){const _=y.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);for(const M in _.morphAttributes){const R=_.morphAttributes[M];for(let x=0,g=R.length;x<g;x++)e.remove(R[x])}_.removeEventListener("dispose",c),delete a[_.id];const E=l.get(_);E&&(e.remove(E),l.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(y,_){return a[_.id]===!0||(_.addEventListener("dispose",c),a[_.id]=!0,t.memory.geometries++),_}function d(y){const _=y.attributes;for(const M in _)e.update(_[M],r.ARRAY_BUFFER);const E=y.morphAttributes;for(const M in E){const R=E[M];for(let x=0,g=R.length;x<g;x++)e.update(R[x],r.ARRAY_BUFFER)}}function h(y){const _=[],E=y.index,M=y.attributes.position;let R=0;if(E!==null){const D=E.array;R=E.version;for(let A=0,w=D.length;A<w;A+=3){const O=D[A+0],L=D[A+1],k=D[A+2];_.push(O,L,L,k,k,O)}}else if(M!==void 0){const D=M.array;R=M.version;for(let A=0,w=D.length/3-1;A<w;A+=3){const O=A+0,L=A+1,k=A+2;_.push(O,L,L,k,k,O)}}else return;const x=new(H0(_)?j0:Y0)(_,1);x.version=R;const g=l.get(y);g&&e.remove(g),l.set(y,x)}function m(y){const _=l.get(y);if(_){const E=y.index;E!==null&&_.version<E.version&&h(y)}else h(y);return l.get(y)}return{get:f,update:d,getWireframeAttribute:m}}function TM(r,e,t){let s;function a(_){s=_}let l,c;function f(_){l=_.type,c=_.bytesPerElement}function d(_,E){r.drawElements(s,E,l,_*c),t.update(E,s,1)}function h(_,E,M){M!==0&&(r.drawElementsInstanced(s,E,l,_*c,M),t.update(E,s,M))}function m(_,E,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,l,_,0,M);let x=0;for(let g=0;g<M;g++)x+=E[g];t.update(x,s,1)}function y(_,E,M,R){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<_.length;g++)h(_[g]/c,E[g],R[g]);else{x.multiDrawElementsInstancedWEBGL(s,E,0,l,_,0,R,0,M);let g=0;for(let D=0;D<M;D++)g+=E[D]*R[D];t.update(g,s,1)}}this.setMode=a,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=y}function RM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,f){switch(t.calls++,c){case r.TRIANGLES:t.triangles+=f*(l/3);break;case r.LINES:t.lines+=f*(l/2);break;case r.LINE_STRIP:t.lines+=f*(l-1);break;case r.LINE_LOOP:t.lines+=f*l;break;case r.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function AM(r,e,t){const s=new WeakMap,a=new Nt;function l(c,f,d){const h=c.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,y=m!==void 0?m.length:0;let _=s.get(f);if(_===void 0||_.count!==y){let U=function(){k.dispose(),s.delete(f),f.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();const E=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,R=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],g=f.morphAttributes.normal||[],D=f.morphAttributes.color||[];let A=0;E===!0&&(A=1),M===!0&&(A=2),R===!0&&(A=3);let w=f.attributes.position.count*A,O=1;w>e.maxTextureSize&&(O=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const L=new Float32Array(w*O*4*y),k=new W0(L,w,O,y);k.type=qi,k.needsUpdate=!0;const G=A*4;for(let C=0;C<y;C++){const B=x[C],K=g[C],X=D[C],ne=w*O*4*C;for(let ue=0;ue<B.count;ue++){const q=ue*G;E===!0&&(a.fromBufferAttribute(B,ue),L[ne+q+0]=a.x,L[ne+q+1]=a.y,L[ne+q+2]=a.z,L[ne+q+3]=0),M===!0&&(a.fromBufferAttribute(K,ue),L[ne+q+4]=a.x,L[ne+q+5]=a.y,L[ne+q+6]=a.z,L[ne+q+7]=0),R===!0&&(a.fromBufferAttribute(X,ue),L[ne+q+8]=a.x,L[ne+q+9]=a.y,L[ne+q+10]=a.z,L[ne+q+11]=X.itemSize===4?a.w:1)}}_={count:y,texture:k,size:new ze(w,O)},s.set(f,_),f.addEventListener("dispose",U)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(r,"morphTexture",c.morphTexture,t);else{let E=0;for(let R=0;R<h.length;R++)E+=h[R];const M=f.morphTargetsRelative?1:1-E;d.getUniforms().setValue(r,"morphTargetBaseInfluence",M),d.getUniforms().setValue(r,"morphTargetInfluences",h)}d.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:l}}function CM(r,e,t,s){let a=new WeakMap;function l(d){const h=s.render.frame,m=d.geometry,y=e.get(d,m);if(a.get(y)!==h&&(e.update(y),a.set(y,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),a.get(d)!==h&&(t.update(d.instanceMatrix,r.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,r.ARRAY_BUFFER),a.set(d,h))),d.isSkinnedMesh){const _=d.skeleton;a.get(_)!==h&&(_.update(),a.set(_,h))}return y}function c(){a=new WeakMap}function f(d){const h=d.target;h.removeEventListener("dispose",f),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:c}}class Q0 extends wn{constructor(e,t,s,a,l,c,f,d,h,m=Ks){if(m!==Ks&&m!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&m===Ks&&(s=rs),s===void 0&&m===ra&&(s=ia),super(null,a,l,c,f,d,m,s,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:hi,this.minFilter=d!==void 0?d:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ev=new wn,mg=new Q0(1,1),tv=new W0,nv=new h1,iv=new K0,gg=[],vg=[],_g=new Float32Array(16),yg=new Float32Array(9),xg=new Float32Array(4);function ua(r,e,t){const s=r[0];if(s<=0||s>0)return r;const a=e*t;let l=gg[a];if(l===void 0&&(l=new Float32Array(a),gg[a]=l),e!==0){s.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,r[c].toArray(l,f)}return l}function Qt(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function en(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function pc(r,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function bM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function PM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2fv(this.addr,e),en(t,e)}}function UM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;r.uniform3fv(this.addr,e),en(t,e)}}function LM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4fv(this.addr,e),en(t,e)}}function NM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;xg.set(s),r.uniformMatrix2fv(this.addr,!1,xg),en(t,s)}}function DM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;yg.set(s),r.uniformMatrix3fv(this.addr,!1,yg),en(t,s)}}function IM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;_g.set(s),r.uniformMatrix4fv(this.addr,!1,_g),en(t,s)}}function FM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function kM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2iv(this.addr,e),en(t,e)}}function OM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3iv(this.addr,e),en(t,e)}}function zM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4iv(this.addr,e),en(t,e)}}function BM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function VM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2uiv(this.addr,e),en(t,e)}}function HM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3uiv(this.addr,e),en(t,e)}}function GM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4uiv(this.addr,e),en(t,e)}}function WM(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a);let l;this.type===r.SAMPLER_2D_SHADOW?(mg.compareFunction=V0,l=mg):l=ev,t.setTexture2D(e||l,a)}function XM(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||nv,a)}function qM(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||iv,a)}function YM(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||tv,a)}function jM(r){switch(r){case 5126:return bM;case 35664:return PM;case 35665:return UM;case 35666:return LM;case 35674:return NM;case 35675:return DM;case 35676:return IM;case 5124:case 35670:return FM;case 35667:case 35671:return kM;case 35668:case 35672:return OM;case 35669:case 35673:return zM;case 5125:return BM;case 36294:return VM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}function $M(r,e){r.uniform1fv(this.addr,e)}function ZM(r,e){const t=ua(e,this.size,2);r.uniform2fv(this.addr,t)}function KM(r,e){const t=ua(e,this.size,3);r.uniform3fv(this.addr,t)}function JM(r,e){const t=ua(e,this.size,4);r.uniform4fv(this.addr,t)}function QM(r,e){const t=ua(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ew(r,e){const t=ua(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function tw(r,e){const t=ua(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function nw(r,e){r.uniform1iv(this.addr,e)}function iw(r,e){r.uniform2iv(this.addr,e)}function rw(r,e){r.uniform3iv(this.addr,e)}function sw(r,e){r.uniform4iv(this.addr,e)}function aw(r,e){r.uniform1uiv(this.addr,e)}function ow(r,e){r.uniform2uiv(this.addr,e)}function lw(r,e){r.uniform3uiv(this.addr,e)}function cw(r,e){r.uniform4uiv(this.addr,e)}function uw(r,e,t){const s=this.cache,a=e.length,l=pc(t,a);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==a;++c)t.setTexture2D(e[c]||ev,l[c])}function fw(r,e,t){const s=this.cache,a=e.length,l=pc(t,a);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||nv,l[c])}function dw(r,e,t){const s=this.cache,a=e.length,l=pc(t,a);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||iv,l[c])}function hw(r,e,t){const s=this.cache,a=e.length,l=pc(t,a);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||tv,l[c])}function pw(r){switch(r){case 5126:return $M;case 35664:return ZM;case 35665:return KM;case 35666:return JM;case 35674:return QM;case 35675:return ew;case 35676:return tw;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return rw;case 35669:case 35673:return sw;case 5125:return aw;case 36294:return ow;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return uw;case 35679:case 36299:case 36307:return fw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return hw}}class mw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=jM(t.type)}}class gw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pw(t.type)}}class vw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const f=a[l];f.setValue(e,t[f.id],s)}}}const Rf=/(\w+)(\])?(\[|\.)?/g;function Eg(r,e){r.seq.push(e),r.map[e.id]=e}function _w(r,e,t){const s=r.name,a=s.length;for(Rf.lastIndex=0;;){const l=Rf.exec(s),c=Rf.lastIndex;let f=l[1];const d=l[2]==="]",h=l[3];if(d&&(f=f|0),h===void 0||h==="["&&c+2===a){Eg(t,h===void 0?new mw(f,r,e):new gw(f,r,e));break}else{let y=t.map[f];y===void 0&&(y=new vw(f),Eg(t,y)),t=y}}}class nc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);_w(l,c,this)}}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,c=t.length;l!==c;++l){const f=t[l],d=s[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&s.push(c)}return s}}function Sg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const yw=37297;let xw=0;function Ew(r,e){const t=r.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const f=c+1;s.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return s.join(`
`)}const Mg=new vt;function Sw(r){Rt._getMatrix(Mg,Rt.workingColorSpace,r);const e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(r)){case hc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function wg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),a=r.getShaderInfoLog(e).trim();if(s&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+Ew(r.getShaderSource(e),c)}else return a}function Mw(r,e){const t=Sw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ww(r,e){let t;switch(e){case Tx:t="Linear";break;case Rx:t="Reinhard";break;case Ax:t="Cineon";break;case Cx:t="ACESFilmic";break;case Px:t="AgX";break;case Ux:t="Neutral";break;case bx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ql=new W;function Tw(){Rt.getLuminanceCoefficients(ql);const r=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function Aw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Cw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=r.getActiveAttrib(e,a),c=l.name;let f=1;l.type===r.FLOAT_MAT2&&(f=2),l.type===r.FLOAT_MAT3&&(f=3),l.type===r.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:r.getAttribLocation(e,c),locationSize:f}}return t}function Ja(r){return r!==""}function Tg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(r){return r.replace(bw,Uw)}const Pw=new Map;function Uw(r,e){let t=_t[e];if(t===void 0){const s=Pw.get(e);if(s!==void 0)t=_t[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Md(t)}const Lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(r){return r.replace(Lw,Nw)}function Nw(r,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Cg(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===A0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===rx?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Iw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ta:case na:e="ENVMAP_TYPE_CUBE";break;case dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case na:e="ENVMAP_MODE_REFRACTION";break}return e}function kw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case C0:e="ENVMAP_BLENDING_MULTIPLY";break;case Mx:e="ENVMAP_BLENDING_MIX";break;case wx:e="ENVMAP_BLENDING_ADD";break}return e}function Ow(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function zw(r,e,t,s){const a=r.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const d=Dw(t),h=Iw(t),m=Fw(t),y=kw(t),_=Ow(t),E=Rw(t),M=Aw(l),R=a.createProgram();let x,g,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ja).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(x=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+y:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ar?ww("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Mw("linearToOutputTexel",t.outputColorSpace),Tw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),c=Md(c),c=Tg(c,t),c=Rg(c,t),f=Md(f),f=Tg(f,t),f=Rg(f,t),c=Ag(c),f=Ag(f),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,x=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=D+x+c,w=D+g+f,O=Sg(a,a.VERTEX_SHADER,A),L=Sg(a,a.FRAGMENT_SHADER,w);a.attachShader(R,O),a.attachShader(R,L),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function k(B){if(r.debug.checkShaderErrors){const K=a.getProgramInfoLog(R).trim(),X=a.getShaderInfoLog(O).trim(),ne=a.getShaderInfoLog(L).trim();let ue=!0,q=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,R,O,L);else{const ae=wg(a,O,"vertex"),V=wg(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+ae+`
`+V)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||ne==="")&&(q=!1);q&&(B.diagnostics={runnable:ue,programLog:K,vertexShader:{log:X,prefix:x},fragmentShader:{log:ne,prefix:g}})}a.deleteShader(O),a.deleteShader(L),G=new nc(a,R),U=Cw(a,R)}let G;this.getUniforms=function(){return G===void 0&&k(this),G};let U;this.getAttributes=function(){return U===void 0&&k(this),U};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(R,yw)),C},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xw++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=O,this.fragmentShader=L,this}let Bw=0;class Vw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(s),c=this._getShaderCacheForMaterial(e);return c.has(a)===!1&&(c.add(a),a.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new Hw(e),t.set(e,s)),s}}class Hw{constructor(e){this.id=Bw++,this.code=e,this.usedTimes=0}}function Gw(r,e,t,s,a,l,c){const f=new Xd,d=new Vw,h=new Set,m=[],y=a.logarithmicDepthBuffer,_=a.vertexTextures;let E=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(U){return h.add(U),U===0?"uv":`uv${U}`}function x(U,C,B,K,X){const ne=K.fog,ue=X.geometry,q=U.isMeshStandardMaterial?K.environment:null,ae=(U.isMeshStandardMaterial?t:e).get(U.envMap||q),V=ae&&ae.mapping===dc?ae.image.height:null,fe=M[U.type];U.precision!==null&&(E=a.getMaxPrecision(U.precision),E!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",E,"instead."));const le=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,z=le!==void 0?le.length:0;let ie=0;ue.morphAttributes.position!==void 0&&(ie=1),ue.morphAttributes.normal!==void 0&&(ie=2),ue.morphAttributes.color!==void 0&&(ie=3);let Ue,te,pe,Te;if(fe){const wt=Ei[fe];Ue=wt.vertexShader,te=wt.fragmentShader}else Ue=U.vertexShader,te=U.fragmentShader,d.update(U),pe=d.getVertexShaderID(U),Te=d.getFragmentShaderID(U);const ye=r.getRenderTarget(),de=r.state.buffers.depth.getReversed(),Ee=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,Je=!!U.map,he=!!U.matcap,we=!!ae,F=!!U.aoMap,Qe=!!U.lightMap,Ae=!!U.bumpMap,Ge=!!U.normalMap,Ne=!!U.displacementMap,st=!!U.emissiveMap,Be=!!U.metalnessMap,N=!!U.roughnessMap,b=U.anisotropy>0,Q=U.clearcoat>0,me=U.dispersion>0,xe=U.iridescence>0,ve=U.sheen>0,$e=U.transmission>0,De=b&&!!U.anisotropyMap,We=Q&&!!U.clearcoatMap,mt=Q&&!!U.clearcoatNormalMap,Ce=Q&&!!U.clearcoatRoughnessMap,qe=xe&&!!U.iridescenceMap,lt=xe&&!!U.iridescenceThicknessMap,ct=ve&&!!U.sheenColorMap,Ye=ve&&!!U.sheenRoughnessMap,yt=!!U.specularMap,ht=!!U.specularColorMap,Pt=!!U.specularIntensityMap,j=$e&&!!U.transmissionMap,Ie=$e&&!!U.thicknessMap,ce=!!U.gradientMap,_e=!!U.alphaMap,Ve=U.alphaTest>0,Oe=!!U.alphaHash,pt=!!U.extensions;let kt=Ar;U.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(kt=r.toneMapping);const jt={shaderID:fe,shaderType:U.type,shaderName:U.name,vertexShader:Ue,fragmentShader:te,defines:U.defines,customVertexShaderID:pe,customFragmentShaderID:Te,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:E,batching:ke,batchingColor:ke&&X._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&X.instanceColor!==null,instancingMorph:Ee&&X.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ye===null?r.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:aa,alphaToCoverage:!!U.alphaToCoverage,map:Je,matcap:he,envMap:we,envMapMode:we&&ae.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:Qe,bumpMap:Ae,normalMap:Ge,displacementMap:_&&Ne,emissiveMap:st,normalMapObjectSpace:Ge&&U.normalMapType===Ix,normalMapTangentSpace:Ge&&U.normalMapType===B0,metalnessMap:Be,roughnessMap:N,anisotropy:b,anisotropyMap:De,clearcoat:Q,clearcoatMap:We,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ce,dispersion:me,iridescence:xe,iridescenceMap:qe,iridescenceThicknessMap:lt,sheen:ve,sheenColorMap:ct,sheenRoughnessMap:Ye,specularMap:yt,specularColorMap:ht,specularIntensityMap:Pt,transmission:$e,transmissionMap:j,thicknessMap:Ie,gradientMap:ce,opaque:U.transparent===!1&&U.blending===Zs&&U.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ve,alphaHash:Oe,combine:U.combine,mapUv:Je&&R(U.map.channel),aoMapUv:F&&R(U.aoMap.channel),lightMapUv:Qe&&R(U.lightMap.channel),bumpMapUv:Ae&&R(U.bumpMap.channel),normalMapUv:Ge&&R(U.normalMap.channel),displacementMapUv:Ne&&R(U.displacementMap.channel),emissiveMapUv:st&&R(U.emissiveMap.channel),metalnessMapUv:Be&&R(U.metalnessMap.channel),roughnessMapUv:N&&R(U.roughnessMap.channel),anisotropyMapUv:De&&R(U.anisotropyMap.channel),clearcoatMapUv:We&&R(U.clearcoatMap.channel),clearcoatNormalMapUv:mt&&R(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&R(U.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&R(U.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&R(U.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&R(U.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&R(U.sheenRoughnessMap.channel),specularMapUv:yt&&R(U.specularMap.channel),specularColorMapUv:ht&&R(U.specularColorMap.channel),specularIntensityMapUv:Pt&&R(U.specularIntensityMap.channel),transmissionMapUv:j&&R(U.transmissionMap.channel),thicknessMapUv:Ie&&R(U.thicknessMap.channel),alphaMapUv:_e&&R(U.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Ge||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ue.attributes.uv&&(Je||_e),fog:!!ne,useFog:U.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:de,skinning:X.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:Je&&U.map.isVideoTexture===!0&&Rt.getTransfer(U.map.colorSpace)===Lt,decodeVideoTextureEmissive:st&&U.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(U.emissiveMap.colorSpace)===Lt,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Dn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:pt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&U.extensions.multiDraw===!0||ke)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return jt.vertexUv1s=h.has(1),jt.vertexUv2s=h.has(2),jt.vertexUv3s=h.has(3),h.clear(),jt}function g(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const B in U.defines)C.push(B),C.push(U.defines[B]);return U.isRawShaderMaterial===!1&&(D(C,U),A(C,U),C.push(r.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function D(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function A(U,C){f.disableAll(),C.supportsVertexTextures&&f.enable(0),C.instancing&&f.enable(1),C.instancingColor&&f.enable(2),C.instancingMorph&&f.enable(3),C.matcap&&f.enable(4),C.envMap&&f.enable(5),C.normalMapObjectSpace&&f.enable(6),C.normalMapTangentSpace&&f.enable(7),C.clearcoat&&f.enable(8),C.iridescence&&f.enable(9),C.alphaTest&&f.enable(10),C.vertexColors&&f.enable(11),C.vertexAlphas&&f.enable(12),C.vertexUv1s&&f.enable(13),C.vertexUv2s&&f.enable(14),C.vertexUv3s&&f.enable(15),C.vertexTangents&&f.enable(16),C.anisotropy&&f.enable(17),C.alphaHash&&f.enable(18),C.batching&&f.enable(19),C.dispersion&&f.enable(20),C.batchingColor&&f.enable(21),U.push(f.mask),f.disableAll(),C.fog&&f.enable(0),C.useFog&&f.enable(1),C.flatShading&&f.enable(2),C.logarithmicDepthBuffer&&f.enable(3),C.reverseDepthBuffer&&f.enable(4),C.skinning&&f.enable(5),C.morphTargets&&f.enable(6),C.morphNormals&&f.enable(7),C.morphColors&&f.enable(8),C.premultipliedAlpha&&f.enable(9),C.shadowMapEnabled&&f.enable(10),C.doubleSided&&f.enable(11),C.flipSided&&f.enable(12),C.useDepthPacking&&f.enable(13),C.dithering&&f.enable(14),C.transmission&&f.enable(15),C.sheen&&f.enable(16),C.opaque&&f.enable(17),C.pointsUvs&&f.enable(18),C.decodeVideoTexture&&f.enable(19),C.decodeVideoTextureEmissive&&f.enable(20),C.alphaToCoverage&&f.enable(21),U.push(f.mask)}function w(U){const C=M[U.type];let B;if(C){const K=Ei[C];B=T1.clone(K.uniforms)}else B=U.uniforms;return B}function O(U,C){let B;for(let K=0,X=m.length;K<X;K++){const ne=m[K];if(ne.cacheKey===C){B=ne,++B.usedTimes;break}}return B===void 0&&(B=new zw(r,C,U,l),m.push(B)),B}function L(U){if(--U.usedTimes===0){const C=m.indexOf(U);m[C]=m[m.length-1],m.pop(),U.destroy()}}function k(U){d.remove(U)}function G(){d.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:w,acquireProgram:O,releaseProgram:L,releaseShaderCache:k,programs:m,dispose:G}}function Ww(){let r=new WeakMap;function e(c){return r.has(c)}function t(c){let f=r.get(c);return f===void 0&&(f={},r.set(c,f)),f}function s(c){r.delete(c)}function a(c,f,d){r.get(c)[f]=d}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function Xw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function bg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Pg(){const r=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function c(y,_,E,M,R,x){let g=r[e];return g===void 0?(g={id:y.id,object:y,geometry:_,material:E,groupOrder:M,renderOrder:y.renderOrder,z:R,group:x},r[e]=g):(g.id=y.id,g.object=y,g.geometry=_,g.material=E,g.groupOrder=M,g.renderOrder=y.renderOrder,g.z=R,g.group=x),e++,g}function f(y,_,E,M,R,x){const g=c(y,_,E,M,R,x);E.transmission>0?s.push(g):E.transparent===!0?a.push(g):t.push(g)}function d(y,_,E,M,R,x){const g=c(y,_,E,M,R,x);E.transmission>0?s.unshift(g):E.transparent===!0?a.unshift(g):t.unshift(g)}function h(y,_){t.length>1&&t.sort(y||Xw),s.length>1&&s.sort(_||bg),a.length>1&&a.sort(_||bg)}function m(){for(let y=e,_=r.length;y<_;y++){const E=r[y];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:f,unshift:d,finish:m,sort:h}}function qw(){let r=new WeakMap;function e(s,a){const l=r.get(s);let c;return l===void 0?(c=new Pg,r.set(s,[c])):a>=l.length?(c=new Pg,l.push(c)):c=l[a],c}function t(){r=new WeakMap}return{get:e,dispose:t}}function Yw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Mt};break;case"SpotLight":t={position:new W,direction:new W,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function jw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let $w=0;function Zw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Kw(r){const e=new Yw,t=jw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);const a=new W,l=new It,c=new It;function f(h){let m=0,y=0,_=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let E=0,M=0,R=0,x=0,g=0,D=0,A=0,w=0,O=0,L=0,k=0;h.sort(Zw);for(let U=0,C=h.length;U<C;U++){const B=h[U],K=B.color,X=B.intensity,ne=B.distance,ue=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=K.r*X,y+=K.g*X,_+=K.b*X;else if(B.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(B.sh.coefficients[q],X);k++}else if(B.isDirectionalLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ae=B.shadow,V=t.get(B);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,s.directionalShadow[E]=V,s.directionalShadowMap[E]=ue,s.directionalShadowMatrix[E]=B.shadow.matrix,D++}s.directional[E]=q,E++}else if(B.isSpotLight){const q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(K).multiplyScalar(X),q.distance=ne,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,s.spot[R]=q;const ae=B.shadow;if(B.map&&(s.spotLightMap[O]=B.map,O++,ae.updateMatrices(B),B.castShadow&&L++),s.spotLightMatrix[R]=ae.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,s.spotShadow[R]=V,s.spotShadowMap[R]=ue,w++}R++}else if(B.isRectAreaLight){const q=e.get(B);q.color.copy(K).multiplyScalar(X),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),s.rectArea[x]=q,x++}else if(B.isPointLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const ae=B.shadow,V=t.get(B);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,V.shadowCameraNear=ae.camera.near,V.shadowCameraFar=ae.camera.far,s.pointShadow[M]=V,s.pointShadowMap[M]=ue,s.pointShadowMatrix[M]=B.shadow.matrix,A++}s.point[M]=q,M++}else if(B.isHemisphereLight){const q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(X),q.groundColor.copy(B.groundColor).multiplyScalar(X),s.hemi[g]=q,g++}}x>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_FLOAT_1,s.rectAreaLTC2=Fe.LTC_FLOAT_2):(s.rectAreaLTC1=Fe.LTC_HALF_1,s.rectAreaLTC2=Fe.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=y,s.ambient[2]=_;const G=s.hash;(G.directionalLength!==E||G.pointLength!==M||G.spotLength!==R||G.rectAreaLength!==x||G.hemiLength!==g||G.numDirectionalShadows!==D||G.numPointShadows!==A||G.numSpotShadows!==w||G.numSpotMaps!==O||G.numLightProbes!==k)&&(s.directional.length=E,s.spot.length=R,s.rectArea.length=x,s.point.length=M,s.hemi.length=g,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+O-L,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=k,G.directionalLength=E,G.pointLength=M,G.spotLength=R,G.rectAreaLength=x,G.hemiLength=g,G.numDirectionalShadows=D,G.numPointShadows=A,G.numSpotShadows=w,G.numSpotMaps=O,G.numLightProbes=k,s.version=$w++)}function d(h,m){let y=0,_=0,E=0,M=0,R=0;const x=m.matrixWorldInverse;for(let g=0,D=h.length;g<D;g++){const A=h[g];if(A.isDirectionalLight){const w=s.directional[y];w.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(x),y++}else if(A.isSpotLight){const w=s.spot[E];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(x),E++}else if(A.isRectAreaLight){const w=s.rectArea[M];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),c.identity(),l.copy(A.matrixWorld),l.premultiply(x),c.extractRotation(l),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(A.isPointLight){const w=s.point[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),_++}else if(A.isHemisphereLight){const w=s.hemi[R];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(x),R++}}}return{setup:f,setupView:d,state:s}}function Ug(r){const e=new Kw(r),t=[],s=[];function a(m){h.camera=m,t.length=0,s.length=0}function l(m){t.push(m)}function c(m){s.push(m)}function f(){e.setup(t)}function d(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:c}}function Jw(r){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let f;return c===void 0?(f=new Ug(r),e.set(a,[f])):l>=c.length?(f=new Ug(r),c.push(f)):f=c[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}class Qw extends go{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eT extends go{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const tT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nT=`uniform sampler2D shadow_pass;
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
}`;function iT(r,e,t){let s=new Yd;const a=new ze,l=new ze,c=new Nt,f=new Qw({depthPacking:Dx}),d=new eT,h={},m=t.maxTextureSize,y={[br]:Dn,[Dn]:br,[Wi]:Wi},_=new Pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:tT,fragmentShader:nT}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const M=new Ur;M.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Qn(M,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=A0;let g=this.type;this.render=function(L,k,G){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;const U=r.getRenderTarget(),C=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),K=r.state;K.setBlending(Rr),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const X=g!==Gi&&this.type===Gi,ne=g===Gi&&this.type!==Gi;for(let ue=0,q=L.length;ue<q;ue++){const ae=L[ue],V=ae.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const fe=V.getFrameExtents();if(a.multiply(fe),l.copy(V.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/fe.x),a.x=l.x*fe.x,V.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/fe.y),a.y=l.y*fe.y,V.mapSize.y=l.y)),V.map===null||X===!0||ne===!0){const z=this.type!==Gi?{minFilter:hi,magFilter:hi}:{};V.map!==null&&V.map.dispose(),V.map=new ss(a.x,a.y,z),V.map.texture.name=ae.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const le=V.getViewportCount();for(let z=0;z<le;z++){const ie=V.getViewport(z);c.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),K.viewport(c),V.updateMatrices(ae,z),s=V.getFrustum(),w(k,G,V.camera,ae,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&D(V,G),V.needsUpdate=!1}g=this.type,x.needsUpdate=!1,r.setRenderTarget(U,C,B)};function D(L,k){const G=e.update(R);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,E.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ss(a.x,a.y)),_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(k,null,G,_,R,null),E.uniforms.shadow_pass.value=L.mapPass.texture,E.uniforms.resolution.value=L.mapSize,E.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(k,null,G,E,R,null)}function A(L,k,G,U){let C=null;const B=G.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)C=B;else if(C=G.isPointLight===!0?d:f,r.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const K=C.uuid,X=k.uuid;let ne=h[K];ne===void 0&&(ne={},h[K]=ne);let ue=ne[X];ue===void 0&&(ue=C.clone(),ne[X]=ue,k.addEventListener("dispose",O)),C=ue}if(C.visible=k.visible,C.wireframe=k.wireframe,U===Gi?C.side=k.shadowSide!==null?k.shadowSide:k.side:C.side=k.shadowSide!==null?k.shadowSide:y[k.side],C.alphaMap=k.alphaMap,C.alphaTest=k.alphaTest,C.map=k.map,C.clipShadows=k.clipShadows,C.clippingPlanes=k.clippingPlanes,C.clipIntersection=k.clipIntersection,C.displacementMap=k.displacementMap,C.displacementScale=k.displacementScale,C.displacementBias=k.displacementBias,C.wireframeLinewidth=k.wireframeLinewidth,C.linewidth=k.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const K=r.properties.get(C);K.light=G}return C}function w(L,k,G,U,C){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&C===Gi)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,L.matrixWorld);const X=e.update(L),ne=L.material;if(Array.isArray(ne)){const ue=X.groups;for(let q=0,ae=ue.length;q<ae;q++){const V=ue[q],fe=ne[V.materialIndex];if(fe&&fe.visible){const le=A(L,fe,U,C);L.onBeforeShadow(r,L,k,G,X,le,V),r.renderBufferDirect(G,null,X,le,L,V),L.onAfterShadow(r,L,k,G,X,le,V)}}}else if(ne.visible){const ue=A(L,ne,U,C);L.onBeforeShadow(r,L,k,G,X,ue,null),r.renderBufferDirect(G,null,X,ue,L,null),L.onAfterShadow(r,L,k,G,X,ue,null)}}const K=L.children;for(let X=0,ne=K.length;X<ne;X++)w(K[X],k,G,U,C)}function O(L){L.target.removeEventListener("dispose",O);for(const G in h){const U=h[G],C=L.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const rT={[Bf]:Vf,[Hf]:Xf,[Gf]:qf,[ea]:Wf,[Vf]:Bf,[Xf]:Hf,[qf]:Gf,[Wf]:ea};function sT(r,e){function t(){let j=!1;const Ie=new Nt;let ce=null;const _e=new Nt(0,0,0,0);return{setMask:function(Ve){ce!==Ve&&!j&&(r.colorMask(Ve,Ve,Ve,Ve),ce=Ve)},setLocked:function(Ve){j=Ve},setClear:function(Ve,Oe,pt,kt,jt){jt===!0&&(Ve*=kt,Oe*=kt,pt*=kt),Ie.set(Ve,Oe,pt,kt),_e.equals(Ie)===!1&&(r.clearColor(Ve,Oe,pt,kt),_e.copy(Ie))},reset:function(){j=!1,ce=null,_e.set(-1,0,0,0)}}}function s(){let j=!1,Ie=!1,ce=null,_e=null,Ve=null;return{setReversed:function(Oe){if(Ie!==Oe){const pt=e.get("EXT_clip_control");Ie?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);const kt=Ve;Ve=null,this.setClear(kt)}Ie=Oe},getReversed:function(){return Ie},setTest:function(Oe){Oe?ye(r.DEPTH_TEST):de(r.DEPTH_TEST)},setMask:function(Oe){ce!==Oe&&!j&&(r.depthMask(Oe),ce=Oe)},setFunc:function(Oe){if(Ie&&(Oe=rT[Oe]),_e!==Oe){switch(Oe){case Bf:r.depthFunc(r.NEVER);break;case Vf:r.depthFunc(r.ALWAYS);break;case Hf:r.depthFunc(r.LESS);break;case ea:r.depthFunc(r.LEQUAL);break;case Gf:r.depthFunc(r.EQUAL);break;case Wf:r.depthFunc(r.GEQUAL);break;case Xf:r.depthFunc(r.GREATER);break;case qf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=Oe}},setLocked:function(Oe){j=Oe},setClear:function(Oe){Ve!==Oe&&(Ie&&(Oe=1-Oe),r.clearDepth(Oe),Ve=Oe)},reset:function(){j=!1,ce=null,_e=null,Ve=null,Ie=!1}}}function a(){let j=!1,Ie=null,ce=null,_e=null,Ve=null,Oe=null,pt=null,kt=null,jt=null;return{setTest:function(wt){j||(wt?ye(r.STENCIL_TEST):de(r.STENCIL_TEST))},setMask:function(wt){Ie!==wt&&!j&&(r.stencilMask(wt),Ie=wt)},setFunc:function(wt,Rn,_n){(ce!==wt||_e!==Rn||Ve!==_n)&&(r.stencilFunc(wt,Rn,_n),ce=wt,_e=Rn,Ve=_n)},setOp:function(wt,Rn,_n){(Oe!==wt||pt!==Rn||kt!==_n)&&(r.stencilOp(wt,Rn,_n),Oe=wt,pt=Rn,kt=_n)},setLocked:function(wt){j=wt},setClear:function(wt){jt!==wt&&(r.clearStencil(wt),jt=wt)},reset:function(){j=!1,Ie=null,ce=null,_e=null,Ve=null,Oe=null,pt=null,kt=null,jt=null}}}const l=new t,c=new s,f=new a,d=new WeakMap,h=new WeakMap;let m={},y={},_=new WeakMap,E=[],M=null,R=!1,x=null,g=null,D=null,A=null,w=null,O=null,L=null,k=new Mt(0,0,0),G=0,U=!1,C=null,B=null,K=null,X=null,ne=null;const ue=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ae=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=ae>=1):V.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=ae>=2);let fe=null,le={};const z=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),Ue=new Nt().fromArray(z),te=new Nt().fromArray(ie);function pe(j,Ie,ce,_e){const Ve=new Uint8Array(4),Oe=r.createTexture();r.bindTexture(j,Oe),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pt=0;pt<ce;pt++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(Ie,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,Ve):r.texImage2D(Ie+pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ve);return Oe}const Te={};Te[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),Te[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Te[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),ye(r.DEPTH_TEST),c.setFunc(ea),Ae(!1),Ge(Dm),ye(r.CULL_FACE),F(Rr);function ye(j){m[j]!==!0&&(r.enable(j),m[j]=!0)}function de(j){m[j]!==!1&&(r.disable(j),m[j]=!1)}function Ee(j,Ie){return y[j]!==Ie?(r.bindFramebuffer(j,Ie),y[j]=Ie,j===r.DRAW_FRAMEBUFFER&&(y[r.FRAMEBUFFER]=Ie),j===r.FRAMEBUFFER&&(y[r.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ke(j,Ie){let ce=E,_e=!1;if(j){ce=_.get(Ie),ce===void 0&&(ce=[],_.set(Ie,ce));const Ve=j.textures;if(ce.length!==Ve.length||ce[0]!==r.COLOR_ATTACHMENT0){for(let Oe=0,pt=Ve.length;Oe<pt;Oe++)ce[Oe]=r.COLOR_ATTACHMENT0+Oe;ce.length=Ve.length,_e=!0}}else ce[0]!==r.BACK&&(ce[0]=r.BACK,_e=!0);_e&&r.drawBuffers(ce)}function Je(j){return M!==j?(r.useProgram(j),M=j,!0):!1}const he={[es]:r.FUNC_ADD,[ax]:r.FUNC_SUBTRACT,[ox]:r.FUNC_REVERSE_SUBTRACT};he[lx]=r.MIN,he[cx]=r.MAX;const we={[ux]:r.ZERO,[fx]:r.ONE,[dx]:r.SRC_COLOR,[Of]:r.SRC_ALPHA,[_x]:r.SRC_ALPHA_SATURATE,[gx]:r.DST_COLOR,[px]:r.DST_ALPHA,[hx]:r.ONE_MINUS_SRC_COLOR,[zf]:r.ONE_MINUS_SRC_ALPHA,[vx]:r.ONE_MINUS_DST_COLOR,[mx]:r.ONE_MINUS_DST_ALPHA,[yx]:r.CONSTANT_COLOR,[xx]:r.ONE_MINUS_CONSTANT_COLOR,[Ex]:r.CONSTANT_ALPHA,[Sx]:r.ONE_MINUS_CONSTANT_ALPHA};function F(j,Ie,ce,_e,Ve,Oe,pt,kt,jt,wt){if(j===Rr){R===!0&&(de(r.BLEND),R=!1);return}if(R===!1&&(ye(r.BLEND),R=!0),j!==sx){if(j!==x||wt!==U){if((g!==es||w!==es)&&(r.blendEquation(r.FUNC_ADD),g=es,w=es),wt)switch(j){case Zs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.ONE,r.ONE);break;case Fm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Fm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}D=null,A=null,O=null,L=null,k.set(0,0,0),G=0,x=j,U=wt}return}Ve=Ve||Ie,Oe=Oe||ce,pt=pt||_e,(Ie!==g||Ve!==w)&&(r.blendEquationSeparate(he[Ie],he[Ve]),g=Ie,w=Ve),(ce!==D||_e!==A||Oe!==O||pt!==L)&&(r.blendFuncSeparate(we[ce],we[_e],we[Oe],we[pt]),D=ce,A=_e,O=Oe,L=pt),(kt.equals(k)===!1||jt!==G)&&(r.blendColor(kt.r,kt.g,kt.b,jt),k.copy(kt),G=jt),x=j,U=!1}function Qe(j,Ie){j.side===Wi?de(r.CULL_FACE):ye(r.CULL_FACE);let ce=j.side===Dn;Ie&&(ce=!ce),Ae(ce),j.blending===Zs&&j.transparent===!1?F(Rr):F(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),c.setFunc(j.depthFunc),c.setTest(j.depthTest),c.setMask(j.depthWrite),l.setMask(j.colorWrite);const _e=j.stencilWrite;f.setTest(_e),_e&&(f.setMask(j.stencilWriteMask),f.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),f.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),st(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):de(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(j){C!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),C=j)}function Ge(j){j!==nx?(ye(r.CULL_FACE),j!==B&&(j===Dm?r.cullFace(r.BACK):j===ix?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):de(r.CULL_FACE),B=j}function Ne(j){j!==K&&(q&&r.lineWidth(j),K=j)}function st(j,Ie,ce){j?(ye(r.POLYGON_OFFSET_FILL),(X!==Ie||ne!==ce)&&(r.polygonOffset(Ie,ce),X=Ie,ne=ce)):de(r.POLYGON_OFFSET_FILL)}function Be(j){j?ye(r.SCISSOR_TEST):de(r.SCISSOR_TEST)}function N(j){j===void 0&&(j=r.TEXTURE0+ue-1),fe!==j&&(r.activeTexture(j),fe=j)}function b(j,Ie,ce){ce===void 0&&(fe===null?ce=r.TEXTURE0+ue-1:ce=fe);let _e=le[ce];_e===void 0&&(_e={type:void 0,texture:void 0},le[ce]=_e),(_e.type!==j||_e.texture!==Ie)&&(fe!==ce&&(r.activeTexture(ce),fe=ce),r.bindTexture(j,Ie||Te[j]),_e.type=j,_e.texture=Ie)}function Q(){const j=le[fe];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function me(){try{r.compressedTexImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ve(){try{r.texSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $e(){try{r.texSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{r.texStorage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(){try{r.texStorage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qe(){try{r.texImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function lt(){try{r.texImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(j){Ue.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),Ue.copy(j))}function Ye(j){te.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),te.copy(j))}function yt(j,Ie){let ce=h.get(Ie);ce===void 0&&(ce=new WeakMap,h.set(Ie,ce));let _e=ce.get(j);_e===void 0&&(_e=r.getUniformBlockIndex(Ie,j.name),ce.set(j,_e))}function ht(j,Ie){const _e=h.get(Ie).get(j);d.get(Ie)!==_e&&(r.uniformBlockBinding(Ie,_e,j.__bindingPointIndex),d.set(Ie,_e))}function Pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),c.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),m={},fe=null,le={},y={},_=new WeakMap,E=[],M=null,R=!1,x=null,g=null,D=null,A=null,w=null,O=null,L=null,k=new Mt(0,0,0),G=0,U=!1,C=null,B=null,K=null,X=null,ne=null,Ue.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:ye,disable:de,bindFramebuffer:Ee,drawBuffers:ke,useProgram:Je,setBlending:F,setMaterial:Qe,setFlipSided:Ae,setCullFace:Ge,setLineWidth:Ne,setPolygonOffset:st,setScissorTest:Be,activeTexture:N,bindTexture:b,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:qe,texImage3D:lt,updateUBOMapping:yt,uniformBlockBinding:ht,texStorage2D:mt,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:$e,compressedTexSubImage2D:De,compressedTexSubImage3D:We,scissor:ct,viewport:Ye,reset:Pt}}function Lg(r,e,t,s){const a=aT(s);switch(t){case N0:return r*e;case I0:return r*e;case F0:return r*e*2;case k0:return r*e/a.components*a.byteLength;case Bd:return r*e/a.components*a.byteLength;case O0:return r*e*2/a.components*a.byteLength;case Vd:return r*e*2/a.components*a.byteLength;case D0:return r*e*3/a.components*a.byteLength;case di:return r*e*4/a.components*a.byteLength;case Hd:return r*e*4/a.components*a.byteLength;case Kl:case Jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jf:case ed:return Math.max(r,16)*Math.max(e,8)/4;case Kf:case Qf:return Math.max(r,8)*Math.max(e,8)/2;case td:case nd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case id:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ad:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case od:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ld:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case cd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ud:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case dd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case hd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case vd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case tc:case _d:case yd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case z0:case xd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ed:case Sd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aT(r){switch(r){case Zi:case P0:return{byteLength:1,components:1};case ao:case U0:case po:return{byteLength:2,components:1};case Od:case zd:return{byteLength:2,components:4};case rs:case kd:case qi:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function oT(r,e,t,s,a,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ze,m=new WeakMap;let y;const _=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,b){return E?new OffscreenCanvas(N,b):ac("canvas")}function R(N,b,Q){let me=1;const xe=Be(N);if((xe.width>Q||xe.height>Q)&&(me=Q/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ve=Math.floor(me*xe.width),$e=Math.floor(me*xe.height);y===void 0&&(y=M(ve,$e));const De=b?M(ve,$e):y;return De.width=ve,De.height=$e,De.getContext("2d").drawImage(N,0,0,ve,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ve+"x"+$e+")."),De}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),N;return N}function x(N){return N.generateMipmaps}function g(N){r.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(N,b,Q,me,xe=!1){if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve=b;if(b===r.RED&&(Q===r.FLOAT&&(ve=r.R32F),Q===r.HALF_FLOAT&&(ve=r.R16F),Q===r.UNSIGNED_BYTE&&(ve=r.R8)),b===r.RED_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ve=r.R8UI),Q===r.UNSIGNED_SHORT&&(ve=r.R16UI),Q===r.UNSIGNED_INT&&(ve=r.R32UI),Q===r.BYTE&&(ve=r.R8I),Q===r.SHORT&&(ve=r.R16I),Q===r.INT&&(ve=r.R32I)),b===r.RG&&(Q===r.FLOAT&&(ve=r.RG32F),Q===r.HALF_FLOAT&&(ve=r.RG16F),Q===r.UNSIGNED_BYTE&&(ve=r.RG8)),b===r.RG_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ve=r.RG8UI),Q===r.UNSIGNED_SHORT&&(ve=r.RG16UI),Q===r.UNSIGNED_INT&&(ve=r.RG32UI),Q===r.BYTE&&(ve=r.RG8I),Q===r.SHORT&&(ve=r.RG16I),Q===r.INT&&(ve=r.RG32I)),b===r.RGB_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ve=r.RGB8UI),Q===r.UNSIGNED_SHORT&&(ve=r.RGB16UI),Q===r.UNSIGNED_INT&&(ve=r.RGB32UI),Q===r.BYTE&&(ve=r.RGB8I),Q===r.SHORT&&(ve=r.RGB16I),Q===r.INT&&(ve=r.RGB32I)),b===r.RGBA_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ve=r.RGBA8UI),Q===r.UNSIGNED_SHORT&&(ve=r.RGBA16UI),Q===r.UNSIGNED_INT&&(ve=r.RGBA32UI),Q===r.BYTE&&(ve=r.RGBA8I),Q===r.SHORT&&(ve=r.RGBA16I),Q===r.INT&&(ve=r.RGBA32I)),b===r.RGB&&Q===r.UNSIGNED_INT_5_9_9_9_REV&&(ve=r.RGB9_E5),b===r.RGBA){const $e=xe?hc:Rt.getTransfer(me);Q===r.FLOAT&&(ve=r.RGBA32F),Q===r.HALF_FLOAT&&(ve=r.RGBA16F),Q===r.UNSIGNED_BYTE&&(ve=$e===Lt?r.SRGB8_ALPHA8:r.RGBA8),Q===r.UNSIGNED_SHORT_4_4_4_4&&(ve=r.RGBA4),Q===r.UNSIGNED_SHORT_5_5_5_1&&(ve=r.RGB5_A1)}return(ve===r.R16F||ve===r.R32F||ve===r.RG16F||ve===r.RG32F||ve===r.RGBA16F||ve===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function w(N,b){let Q;return N?b===null||b===rs||b===ia?Q=r.DEPTH24_STENCIL8:b===qi?Q=r.DEPTH32F_STENCIL8:b===ao&&(Q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rs||b===ia?Q=r.DEPTH_COMPONENT24:b===qi?Q=r.DEPTH_COMPONENT32F:b===ao&&(Q=r.DEPTH_COMPONENT16),Q}function O(N,b){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==hi&&N.minFilter!==Si?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function L(N){const b=N.target;b.removeEventListener("dispose",L),G(b),b.isVideoTexture&&m.delete(b)}function k(N){const b=N.target;b.removeEventListener("dispose",k),C(b)}function G(N){const b=s.get(N);if(b.__webglInit===void 0)return;const Q=N.source,me=_.get(Q);if(me){const xe=me[b.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&U(N),Object.keys(me).length===0&&_.delete(Q)}s.remove(N)}function U(N){const b=s.get(N);r.deleteTexture(b.__webglTexture);const Q=N.source,me=_.get(Q);delete me[b.__cacheKey],c.memory.textures--}function C(N){const b=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(b.__webglFramebuffer[me]))for(let xe=0;xe<b.__webglFramebuffer[me].length;xe++)r.deleteFramebuffer(b.__webglFramebuffer[me][xe]);else r.deleteFramebuffer(b.__webglFramebuffer[me]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[me])}else{if(Array.isArray(b.__webglFramebuffer))for(let me=0;me<b.__webglFramebuffer.length;me++)r.deleteFramebuffer(b.__webglFramebuffer[me]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let me=0;me<b.__webglColorRenderbuffer.length;me++)b.__webglColorRenderbuffer[me]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[me]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Q=N.textures;for(let me=0,xe=Q.length;me<xe;me++){const ve=s.get(Q[me]);ve.__webglTexture&&(r.deleteTexture(ve.__webglTexture),c.memory.textures--),s.remove(Q[me])}s.remove(N)}let B=0;function K(){B=0}function X(){const N=B;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),B+=1,N}function ne(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function ue(N,b){const Q=s.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(Q,N,b);return}}t.bindTexture(r.TEXTURE_2D,Q.__webglTexture,r.TEXTURE0+b)}function q(N,b){const Q=s.get(N);if(N.version>0&&Q.__version!==N.version){te(Q,N,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Q.__webglTexture,r.TEXTURE0+b)}function ae(N,b){const Q=s.get(N);if(N.version>0&&Q.__version!==N.version){te(Q,N,b);return}t.bindTexture(r.TEXTURE_3D,Q.__webglTexture,r.TEXTURE0+b)}function V(N,b){const Q=s.get(N);if(N.version>0&&Q.__version!==N.version){pe(Q,N,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+b)}const fe={[$f]:r.REPEAT,[ns]:r.CLAMP_TO_EDGE,[Zf]:r.MIRRORED_REPEAT},le={[hi]:r.NEAREST,[Lx]:r.NEAREST_MIPMAP_NEAREST,[Rl]:r.NEAREST_MIPMAP_LINEAR,[Si]:r.LINEAR,[Qu]:r.LINEAR_MIPMAP_NEAREST,[is]:r.LINEAR_MIPMAP_LINEAR},z={[Fx]:r.NEVER,[Hx]:r.ALWAYS,[kx]:r.LESS,[V0]:r.LEQUAL,[Ox]:r.EQUAL,[Vx]:r.GEQUAL,[zx]:r.GREATER,[Bx]:r.NOTEQUAL};function ie(N,b){if(b.type===qi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Si||b.magFilter===Qu||b.magFilter===Rl||b.magFilter===is||b.minFilter===Si||b.minFilter===Qu||b.minFilter===Rl||b.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,fe[b.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,fe[b.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,fe[b.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,le[b.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hi||b.minFilter!==Rl&&b.minFilter!==is||b.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(N,b){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",L));const me=b.source;let xe=_.get(me);xe===void 0&&(xe={},_.set(me,xe));const ve=ne(b);if(ve!==N.__cacheKey){xe[ve]===void 0&&(xe[ve]={texture:r.createTexture(),usedTimes:0},c.memory.textures++,Q=!0),xe[ve].usedTimes++;const $e=xe[N.__cacheKey];$e!==void 0&&(xe[N.__cacheKey].usedTimes--,$e.usedTimes===0&&U(b)),N.__cacheKey=ve,N.__webglTexture=xe[ve].texture}return Q}function te(N,b,Q){let me=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(me=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(me=r.TEXTURE_3D);const xe=Ue(N,b),ve=b.source;t.bindTexture(me,N.__webglTexture,r.TEXTURE0+Q);const $e=s.get(ve);if(ve.version!==$e.__version||xe===!0){t.activeTexture(r.TEXTURE0+Q);const De=Rt.getPrimaries(Rt.workingColorSpace),We=b.colorSpace===wr?null:Rt.getPrimaries(b.colorSpace),mt=b.colorSpace===wr||De===We?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ce=R(b.image,!1,a.maxTextureSize);Ce=st(b,Ce);const qe=l.convert(b.format,b.colorSpace),lt=l.convert(b.type);let ct=A(b.internalFormat,qe,lt,b.colorSpace,b.isVideoTexture);ie(me,b);let Ye;const yt=b.mipmaps,ht=b.isVideoTexture!==!0,Pt=$e.__version===void 0||xe===!0,j=ve.dataReady,Ie=O(b,Ce);if(b.isDepthTexture)ct=w(b.format===ra,b.type),Pt&&(ht?t.texStorage2D(r.TEXTURE_2D,1,ct,Ce.width,Ce.height):t.texImage2D(r.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,qe,lt,null));else if(b.isDataTexture)if(yt.length>0){ht&&Pt&&t.texStorage2D(r.TEXTURE_2D,Ie,ct,yt[0].width,yt[0].height);for(let ce=0,_e=yt.length;ce<_e;ce++)Ye=yt[ce],ht?j&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,lt,Ye.data):t.texImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,qe,lt,Ye.data);b.generateMipmaps=!1}else ht?(Pt&&t.texStorage2D(r.TEXTURE_2D,Ie,ct,Ce.width,Ce.height),j&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,qe,lt,Ce.data)):t.texImage2D(r.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,qe,lt,Ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ct,yt[0].width,yt[0].height,Ce.depth);for(let ce=0,_e=yt.length;ce<_e;ce++)if(Ye=yt[ce],b.format!==di)if(qe!==null)if(ht){if(j)if(b.layerUpdates.size>0){const Ve=Lg(Ye.width,Ye.height,b.format,b.type);for(const Oe of b.layerUpdates){const pt=Ye.data.subarray(Oe*Ve/Ye.data.BYTES_PER_ELEMENT,(Oe+1)*Ve/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,Oe,Ye.width,Ye.height,1,qe,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Ye.width,Ye.height,Ce.depth,qe,Ye.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,ct,Ye.width,Ye.height,Ce.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?j&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Ye.width,Ye.height,Ce.depth,qe,lt,Ye.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,ct,Ye.width,Ye.height,Ce.depth,0,qe,lt,Ye.data)}else{ht&&Pt&&t.texStorage2D(r.TEXTURE_2D,Ie,ct,yt[0].width,yt[0].height);for(let ce=0,_e=yt.length;ce<_e;ce++)Ye=yt[ce],b.format!==di?qe!==null?ht?j&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,Ye.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?j&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,lt,Ye.data):t.texImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,qe,lt,Ye.data)}else if(b.isDataArrayTexture)if(ht){if(Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ct,Ce.width,Ce.height,Ce.depth),j)if(b.layerUpdates.size>0){const ce=Lg(Ce.width,Ce.height,b.format,b.type);for(const _e of b.layerUpdates){const Ve=Ce.data.subarray(_e*ce/Ce.data.BYTES_PER_ELEMENT,(_e+1)*ce/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Ce.width,Ce.height,1,qe,lt,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,lt,Ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ct,Ce.width,Ce.height,Ce.depth,0,qe,lt,Ce.data);else if(b.isData3DTexture)ht?(Pt&&t.texStorage3D(r.TEXTURE_3D,Ie,ct,Ce.width,Ce.height,Ce.depth),j&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,lt,Ce.data)):t.texImage3D(r.TEXTURE_3D,0,ct,Ce.width,Ce.height,Ce.depth,0,qe,lt,Ce.data);else if(b.isFramebufferTexture){if(Pt)if(ht)t.texStorage2D(r.TEXTURE_2D,Ie,ct,Ce.width,Ce.height);else{let ce=Ce.width,_e=Ce.height;for(let Ve=0;Ve<Ie;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,ct,ce,_e,0,qe,lt,null),ce>>=1,_e>>=1}}else if(yt.length>0){if(ht&&Pt){const ce=Be(yt[0]);t.texStorage2D(r.TEXTURE_2D,Ie,ct,ce.width,ce.height)}for(let ce=0,_e=yt.length;ce<_e;ce++)Ye=yt[ce],ht?j&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,qe,lt,Ye):t.texImage2D(r.TEXTURE_2D,ce,ct,qe,lt,Ye);b.generateMipmaps=!1}else if(ht){if(Pt){const ce=Be(Ce);t.texStorage2D(r.TEXTURE_2D,Ie,ct,ce.width,ce.height)}j&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,qe,lt,Ce)}else t.texImage2D(r.TEXTURE_2D,0,ct,qe,lt,Ce);x(b)&&g(me),$e.__version=ve.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function pe(N,b,Q){if(b.image.length!==6)return;const me=Ue(N,b),xe=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Q);const ve=s.get(xe);if(xe.version!==ve.__version||me===!0){t.activeTexture(r.TEXTURE0+Q);const $e=Rt.getPrimaries(Rt.workingColorSpace),De=b.colorSpace===wr?null:Rt.getPrimaries(b.colorSpace),We=b.colorSpace===wr||$e===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,qe=[];for(let _e=0;_e<6;_e++)!mt&&!Ce?qe[_e]=R(b.image[_e],!0,a.maxCubemapSize):qe[_e]=Ce?b.image[_e].image:b.image[_e],qe[_e]=st(b,qe[_e]);const lt=qe[0],ct=l.convert(b.format,b.colorSpace),Ye=l.convert(b.type),yt=A(b.internalFormat,ct,Ye,b.colorSpace),ht=b.isVideoTexture!==!0,Pt=ve.__version===void 0||me===!0,j=xe.dataReady;let Ie=O(b,lt);ie(r.TEXTURE_CUBE_MAP,b);let ce;if(mt){ht&&Pt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,yt,lt.width,lt.height);for(let _e=0;_e<6;_e++){ce=qe[_e].mipmaps;for(let Ve=0;Ve<ce.length;Ve++){const Oe=ce[Ve];b.format!==di?ct!==null?ht?j&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Oe.width,Oe.height,ct,Oe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,yt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Oe.width,Oe.height,ct,Ye,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,yt,Oe.width,Oe.height,0,ct,Ye,Oe.data)}}}else{if(ce=b.mipmaps,ht&&Pt){ce.length>0&&Ie++;const _e=Be(qe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,yt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ce){ht?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,qe[_e].width,qe[_e].height,ct,Ye,qe[_e].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,yt,qe[_e].width,qe[_e].height,0,ct,Ye,qe[_e].data);for(let Ve=0;Ve<ce.length;Ve++){const pt=ce[Ve].image[_e].image;ht?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,pt.width,pt.height,ct,Ye,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,yt,pt.width,pt.height,0,ct,Ye,pt.data)}}else{ht?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ct,Ye,qe[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,yt,ct,Ye,qe[_e]);for(let Ve=0;Ve<ce.length;Ve++){const Oe=ce[Ve];ht?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,ct,Ye,Oe.image[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,yt,ct,Ye,Oe.image[_e])}}}x(b)&&g(r.TEXTURE_CUBE_MAP),ve.__version=xe.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Te(N,b,Q,me,xe,ve){const $e=l.convert(Q.format,Q.colorSpace),De=l.convert(Q.type),We=A(Q.internalFormat,$e,De,Q.colorSpace),mt=s.get(b),Ce=s.get(Q);if(Ce.__renderTarget=b,!mt.__hasExternalTextures){const qe=Math.max(1,b.width>>ve),lt=Math.max(1,b.height>>ve);xe===r.TEXTURE_3D||xe===r.TEXTURE_2D_ARRAY?t.texImage3D(xe,ve,We,qe,lt,b.depth,0,$e,De,null):t.texImage2D(xe,ve,We,qe,lt,0,$e,De,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,xe,Ce.__webglTexture,0,Ae(b)):(xe===r.TEXTURE_2D||xe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,me,xe,Ce.__webglTexture,ve),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ye(N,b,Q){if(r.bindRenderbuffer(r.RENDERBUFFER,N),b.depthBuffer){const me=b.depthTexture,xe=me&&me.isDepthTexture?me.type:null,ve=w(b.stencilBuffer,xe),$e=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=Ae(b);Ge(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De,ve,b.width,b.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,De,ve,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ve,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,$e,r.RENDERBUFFER,N)}else{const me=b.textures;for(let xe=0;xe<me.length;xe++){const ve=me[xe],$e=l.convert(ve.format,ve.colorSpace),De=l.convert(ve.type),We=A(ve.internalFormat,$e,De,ve.colorSpace),mt=Ae(b);Q&&Ge(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,We,b.width,b.height):Ge(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,We,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,We,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function de(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=s.get(b.depthTexture);me.__renderTarget=b,(!me.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ue(b.depthTexture,0);const xe=me.__webglTexture,ve=Ae(b);if(b.depthTexture.format===Ks)Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0);else if(b.depthTexture.format===ra)Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ee(N){const b=s.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),me){const xe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),b.__depthDisposeCallback=xe}b.__boundDepthTexture=me}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");de(b.__webglFramebuffer,N)}else if(Q){b.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[me]),b.__webglDepthbuffer[me]===void 0)b.__webglDepthbuffer[me]=r.createRenderbuffer(),ye(b.__webglDepthbuffer[me],N,!1);else{const xe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[me];r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ye(b.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,xe),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,xe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ke(N,b,Q){const me=s.get(N);b!==void 0&&Te(me.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Q!==void 0&&Ee(N)}function Je(N){const b=N.texture,Q=s.get(N),me=s.get(b);N.addEventListener("dispose",k);const xe=N.textures,ve=N.isWebGLCubeRenderTarget===!0,$e=xe.length>1;if($e||(me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture()),me.__version=b.version,c.memory.textures++),ve){Q.__webglFramebuffer=[];for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[De]=[];for(let We=0;We<b.mipmaps.length;We++)Q.__webglFramebuffer[De][We]=r.createFramebuffer()}else Q.__webglFramebuffer[De]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let De=0;De<b.mipmaps.length;De++)Q.__webglFramebuffer[De]=r.createFramebuffer()}else Q.__webglFramebuffer=r.createFramebuffer();if($e)for(let De=0,We=xe.length;De<We;De++){const mt=s.get(xe[De]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),c.memory.textures++)}if(N.samples>0&&Ge(N)===!1){Q.__webglMultisampledFramebuffer=r.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let De=0;De<xe.length;De++){const We=xe[De];Q.__webglColorRenderbuffer[De]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Q.__webglColorRenderbuffer[De]);const mt=l.convert(We.format,We.colorSpace),Ce=l.convert(We.type),qe=A(We.internalFormat,mt,Ce,We.colorSpace,N.isXRRenderTarget===!0),lt=Ae(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,qe,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,Q.__webglColorRenderbuffer[De])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=r.createRenderbuffer(),ye(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ve){t.bindTexture(r.TEXTURE_CUBE_MAP,me.__webglTexture),ie(r.TEXTURE_CUBE_MAP,b);for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Te(Q.__webglFramebuffer[De][We],N,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+De,We);else Te(Q.__webglFramebuffer[De],N,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);x(b)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let De=0,We=xe.length;De<We;De++){const mt=xe[De],Ce=s.get(mt);t.bindTexture(r.TEXTURE_2D,Ce.__webglTexture),ie(r.TEXTURE_2D,mt),Te(Q.__webglFramebuffer,N,mt,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,0),x(mt)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let De=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(De=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(De,me.__webglTexture),ie(De,b),b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Te(Q.__webglFramebuffer[We],N,b,r.COLOR_ATTACHMENT0,De,We);else Te(Q.__webglFramebuffer,N,b,r.COLOR_ATTACHMENT0,De,0);x(b)&&g(De),t.unbindTexture()}N.depthBuffer&&Ee(N)}function he(N){const b=N.textures;for(let Q=0,me=b.length;Q<me;Q++){const xe=b[Q];if(x(xe)){const ve=D(N),$e=s.get(xe).__webglTexture;t.bindTexture(ve,$e),g(ve),t.unbindTexture()}}}const we=[],F=[];function Qe(N){if(N.samples>0){if(Ge(N)===!1){const b=N.textures,Q=N.width,me=N.height;let xe=r.COLOR_BUFFER_BIT;const ve=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$e=s.get(N),De=b.length>1;if(De)for(let We=0;We<b.length;We++)t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let We=0;We<b.length;We++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xe|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xe|=r.STENCIL_BUFFER_BIT)),De){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const mt=s.get(b[We]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,mt,0)}r.blitFramebuffer(0,0,Q,me,0,0,Q,me,xe,r.NEAREST),d===!0&&(we.length=0,F.length=0,we.push(r.COLOR_ATTACHMENT0+We),N.depthBuffer&&N.resolveDepthBuffer===!1&&(we.push(ve),F.push(ve),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),De)for(let We=0;We<b.length;We++){t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const mt=s.get(b[We]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,mt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){const b=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ae(N){return Math.min(a.maxSamples,N.samples)}function Ge(N){const b=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(N){const b=c.render.frame;m.get(N)!==b&&(m.set(N,b),N.update())}function st(N,b){const Q=N.colorSpace,me=N.format,xe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==aa&&Q!==wr&&(Rt.getTransfer(Q)===Lt?(me!==di||xe!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),b}function Be(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=K,this.setTexture2D=ue,this.setTexture2DArray=q,this.setTexture3D=ae,this.setTextureCube=V,this.rebindTextures=ke,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ge}function lT(r,e){function t(s,a=wr){let l;const c=Rt.getTransfer(a);if(s===Zi)return r.UNSIGNED_BYTE;if(s===Od)return r.UNSIGNED_SHORT_4_4_4_4;if(s===zd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===L0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===P0)return r.BYTE;if(s===U0)return r.SHORT;if(s===ao)return r.UNSIGNED_SHORT;if(s===kd)return r.INT;if(s===rs)return r.UNSIGNED_INT;if(s===qi)return r.FLOAT;if(s===po)return r.HALF_FLOAT;if(s===N0)return r.ALPHA;if(s===D0)return r.RGB;if(s===di)return r.RGBA;if(s===I0)return r.LUMINANCE;if(s===F0)return r.LUMINANCE_ALPHA;if(s===Ks)return r.DEPTH_COMPONENT;if(s===ra)return r.DEPTH_STENCIL;if(s===k0)return r.RED;if(s===Bd)return r.RED_INTEGER;if(s===O0)return r.RG;if(s===Vd)return r.RG_INTEGER;if(s===Hd)return r.RGBA_INTEGER;if(s===Kl||s===Jl||s===Ql||s===ec)if(c===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ec)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Kf||s===Jf||s===Qf||s===ed)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Kf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Jf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ed)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===td||s===nd||s===id)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===td||s===nd)return c===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===id)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rd||s===sd||s===ad||s===od||s===ld||s===cd||s===ud||s===fd||s===dd||s===hd||s===pd||s===md||s===gd||s===vd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===rd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===sd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ad)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===od)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ld)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===cd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ud)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===fd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===dd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===hd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===md)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===tc||s===_d||s===yd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===tc)return c===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===_d)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===yd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===z0||s===xd||s===Ed||s===Sd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===tc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===xd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ed)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Sd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ia?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class cT extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Yl extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uT={type:"move"};class Af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,c=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const R of e.hand.values()){const x=t.getJointPose(R,s),g=this._getHandJoint(h,R);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const m=h.joints["index-finger-tip"],y=h.joints["thumb-tip"],_=m.position.distanceTo(y.position),E=.02,M=.005;h.inputState.pinching&&_>E+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=E-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(uT)))}return f!==null&&(f.visible=a!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new Yl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const fT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dT=`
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

}`;class hT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const a=new wn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Pr({vertexShader:fT,fragmentShader:dT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qn(new vo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pT extends oa{constructor(e,t){super();const s=this;let a=null,l=1,c=null,f="local-floor",d=1,h=null,m=null,y=null,_=null,E=null,M=null;const R=new hT,x=t.getContextAttributes();let g=null,D=null;const A=[],w=[],O=new ze;let L=null;const k=new Vn;k.viewport=new Nt;const G=new Vn;G.viewport=new Nt;const U=[k,G],C=new cT;let B=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let pe=A[te];return pe===void 0&&(pe=new Af,A[te]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(te){let pe=A[te];return pe===void 0&&(pe=new Af,A[te]=pe),pe.getGripSpace()},this.getHand=function(te){let pe=A[te];return pe===void 0&&(pe=new Af,A[te]=pe),pe.getHandSpace()};function X(te){const pe=w.indexOf(te.inputSource);if(pe===-1)return;const Te=A[pe];Te!==void 0&&(Te.update(te.inputSource,te.frame,h||c),Te.dispatchEvent({type:te.type,data:te.inputSource}))}function ne(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",ne),a.removeEventListener("inputsourceschange",ue);for(let te=0;te<A.length;te++){const pe=w[te];pe!==null&&(w[te]=null,A[te].disconnect(pe))}B=null,K=null,R.reset(),e.setRenderTarget(g),E=null,_=null,y=null,a=null,D=null,Ue.stop(),s.isPresenting=!1,e.setPixelRatio(L),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){l=te,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){f=te,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return y},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(te){if(a=te,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",ne),a.addEventListener("inputsourceschange",ue),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(a,t,pe),a.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new ss(E.framebufferWidth,E.framebufferHeight,{format:di,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let pe=null,Te=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?ra:Ks,Te=x.stencil?ia:rs);const de={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:l};y=new XRWebGLBinding(a,t),_=y.createProjectionLayer(de),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new ss(_.textureWidth,_.textureHeight,{format:di,type:Zi,depthTexture:new Q0(_.textureWidth,_.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await a.requestReferenceSpace(f),Ue.setContext(a),Ue.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ue(te){for(let pe=0;pe<te.removed.length;pe++){const Te=te.removed[pe],ye=w.indexOf(Te);ye>=0&&(w[ye]=null,A[ye].disconnect(Te))}for(let pe=0;pe<te.added.length;pe++){const Te=te.added[pe];let ye=w.indexOf(Te);if(ye===-1){for(let Ee=0;Ee<A.length;Ee++)if(Ee>=w.length){w.push(Te),ye=Ee;break}else if(w[Ee]===null){w[Ee]=Te,ye=Ee;break}if(ye===-1)break}const de=A[ye];de&&de.connect(Te)}}const q=new W,ae=new W;function V(te,pe,Te){q.setFromMatrixPosition(pe.matrixWorld),ae.setFromMatrixPosition(Te.matrixWorld);const ye=q.distanceTo(ae),de=pe.projectionMatrix.elements,Ee=Te.projectionMatrix.elements,ke=de[14]/(de[10]-1),Je=de[14]/(de[10]+1),he=(de[9]+1)/de[5],we=(de[9]-1)/de[5],F=(de[8]-1)/de[0],Qe=(Ee[8]+1)/Ee[0],Ae=ke*F,Ge=ke*Qe,Ne=ye/(-F+Qe),st=Ne*-F;if(pe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(st),te.translateZ(Ne),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),de[10]===-1)te.projectionMatrix.copy(pe.projectionMatrix),te.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Be=ke+Ne,N=Je+Ne,b=Ae-st,Q=Ge+(ye-st),me=he*Je/N*Be,xe=we*Je/N*Be;te.projectionMatrix.makePerspective(b,Q,me,xe,Be,N),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function fe(te,pe){pe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(pe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(a===null)return;let pe=te.near,Te=te.far;R.texture!==null&&(R.depthNear>0&&(pe=R.depthNear),R.depthFar>0&&(Te=R.depthFar)),C.near=G.near=k.near=pe,C.far=G.far=k.far=Te,(B!==C.near||K!==C.far)&&(a.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,K=C.far),k.layers.mask=te.layers.mask|2,G.layers.mask=te.layers.mask|4,C.layers.mask=k.layers.mask|G.layers.mask;const ye=te.parent,de=C.cameras;fe(C,ye);for(let Ee=0;Ee<de.length;Ee++)fe(de[Ee],ye);de.length===2?V(C,k,G):C.projectionMatrix.copy(k.projectionMatrix),le(te,C,ye)};function le(te,pe,Te){Te===null?te.matrix.copy(pe.matrixWorld):(te.matrix.copy(Te.matrixWorld),te.matrix.invert(),te.matrix.multiply(pe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(pe.projectionMatrix),te.projectionMatrixInverse.copy(pe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=oo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&E===null))return d},this.setFoveation=function(te){d=te,_!==null&&(_.fixedFoveation=te),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=te)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(C)};let z=null;function ie(te,pe){if(m=pe.getViewerPose(h||c),M=pe,m!==null){const Te=m.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let ye=!1;Te.length!==C.cameras.length&&(C.cameras.length=0,ye=!0);for(let Ee=0;Ee<Te.length;Ee++){const ke=Te[Ee];let Je=null;if(E!==null)Je=E.getViewport(ke);else{const we=y.getViewSubImage(_,ke);Je=we.viewport,Ee===0&&(e.setRenderTargetTextures(D,we.colorTexture,_.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(D))}let he=U[Ee];he===void 0&&(he=new Vn,he.layers.enable(Ee),he.viewport=new Nt,U[Ee]=he),he.matrix.fromArray(ke.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ke.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Je.x,Je.y,Je.width,Je.height),Ee===0&&(C.matrix.copy(he.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ye===!0&&C.cameras.push(he)}const de=a.enabledFeatures;if(de&&de.includes("depth-sensing")){const Ee=y.getDepthInformation(Te[0]);Ee&&Ee.isValid&&Ee.texture&&R.init(e,Ee,a.renderState)}}for(let Te=0;Te<A.length;Te++){const ye=w[Te],de=A[Te];ye!==null&&de!==void 0&&de.update(ye,pe,h||c)}z&&z(te,pe),pe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:pe}),M=null}const Ue=new J0;Ue.setAnimationLoop(ie),this.setAnimationLoop=function(te){z=te},this.dispose=function(){}}}const Kr=new Ti,mT=new It;function gT(r,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function s(x,g){g.color.getRGB(x.fogColor.value,$0(r)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function a(x,g,D,A,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(x,g):g.isMeshToonMaterial?(l(x,g),y(x,g)):g.isMeshPhongMaterial?(l(x,g),m(x,g)):g.isMeshStandardMaterial?(l(x,g),_(x,g),g.isMeshPhysicalMaterial&&E(x,g,w)):g.isMeshMatcapMaterial?(l(x,g),M(x,g)):g.isMeshDepthMaterial?l(x,g):g.isMeshDistanceMaterial?(l(x,g),R(x,g)):g.isMeshNormalMaterial?l(x,g):g.isLineBasicMaterial?(c(x,g),g.isLineDashedMaterial&&f(x,g)):g.isPointsMaterial?d(x,g,D,A):g.isSpriteMaterial?h(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Dn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Dn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const D=e.get(g),A=D.envMap,w=D.envMapRotation;A&&(x.envMap.value=A,Kr.copy(w),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),x.envMapRotation.value.setFromMatrix4(mT.makeRotationFromEuler(Kr)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function f(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function d(x,g,D,A){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*D,x.scale.value=A*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function m(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function y(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function _(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function E(x,g,D){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,g){g.matcap&&(x.matcap.value=g.matcap)}function R(x,g){const D=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function vT(r,e,t,s){let a={},l={},c=[];const f=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function d(D,A){const w=A.program;s.uniformBlockBinding(D,w)}function h(D,A){let w=a[D.id];w===void 0&&(M(D),w=m(D),a[D.id]=w,D.addEventListener("dispose",x));const O=A.program;s.updateUBOMapping(D,O);const L=e.render.frame;l[D.id]!==L&&(_(D),l[D.id]=L)}function m(D){const A=y();D.__bindingPointIndex=A;const w=r.createBuffer(),O=D.__size,L=D.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,O,L),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,A,w),w}function y(){for(let D=0;D<f;D++)if(c.indexOf(D)===-1)return c.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const A=a[D.id],w=D.uniforms,O=D.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let L=0,k=w.length;L<k;L++){const G=Array.isArray(w[L])?w[L]:[w[L]];for(let U=0,C=G.length;U<C;U++){const B=G[U];if(E(B,L,U,O)===!0){const K=B.__offset,X=Array.isArray(B.value)?B.value:[B.value];let ne=0;for(let ue=0;ue<X.length;ue++){const q=X[ue],ae=R(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,K+ne,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,ne),ne+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,K,B.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(D,A,w,O){const L=D.value,k=A+"_"+w;if(O[k]===void 0)return typeof L=="number"||typeof L=="boolean"?O[k]=L:O[k]=L.clone(),!0;{const G=O[k];if(typeof L=="number"||typeof L=="boolean"){if(G!==L)return O[k]=L,!0}else if(G.equals(L)===!1)return G.copy(L),!0}return!1}function M(D){const A=D.uniforms;let w=0;const O=16;for(let k=0,G=A.length;k<G;k++){const U=Array.isArray(A[k])?A[k]:[A[k]];for(let C=0,B=U.length;C<B;C++){const K=U[C],X=Array.isArray(K.value)?K.value:[K.value];for(let ne=0,ue=X.length;ne<ue;ne++){const q=X[ne],ae=R(q),V=w%O,fe=V%ae.boundary,le=V+fe;w+=fe,le!==0&&O-le<ae.storage&&(w+=O-le),K.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=w,w+=ae.storage}}}const L=w%O;return L>0&&(w+=O-L),D.__size=w,D.__cache={},this}function R(D){const A={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(A.boundary=4,A.storage=4):D.isVector2?(A.boundary=8,A.storage=8):D.isVector3||D.isColor?(A.boundary=16,A.storage=12):D.isVector4?(A.boundary=16,A.storage=16):D.isMatrix3?(A.boundary=48,A.storage=48):D.isMatrix4?(A.boundary=64,A.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),A}function x(D){const A=D.target;A.removeEventListener("dispose",x);const w=c.indexOf(A.__bindingPointIndex);c.splice(w,1),r.deleteBuffer(a[A.id]),delete a[A.id],delete l[A.id]}function g(){for(const D in a)r.deleteBuffer(a[D]);c=[],a={},l={}}return{bind:d,update:h,dispose:g}}class _T{constructor(e={}){const{canvas:t=s1(),context:s=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=c;const M=new Uint32Array(4),R=new Int32Array(4);let x=null,g=null;const D=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=Ar,this.toneMappingExposure=1;const w=this;let O=!1,L=0,k=0,G=null,U=-1,C=null;const B=new Nt,K=new Nt;let X=null;const ne=new Mt(0);let ue=0,q=t.width,ae=t.height,V=1,fe=null,le=null;const z=new Nt(0,0,q,ae),ie=new Nt(0,0,q,ae);let Ue=!1;const te=new Yd;let pe=!1,Te=!1;const ye=new It,de=new It,Ee=new W,ke=new Nt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function we(){return G===null?V:1}let F=s;function Qe(P,$){return t.getContext(P,$)}try{const P={alpha:!0,depth:a,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fd}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),F===null){const $="webgl2";if(F=Qe($,P),F===null)throw Qe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ae,Ge,Ne,st,Be,N,b,Q,me,xe,ve,$e,De,We,mt,Ce,qe,lt,ct,Ye,yt,ht,Pt,j;function Ie(){Ae=new MM(F),Ae.init(),ht=new lT(F,Ae),Ge=new gM(F,Ae,e,ht),Ne=new sT(F,Ae),Ge.reverseDepthBuffer&&_&&Ne.buffers.depth.setReversed(!0),st=new RM(F),Be=new Ww,N=new oT(F,Ae,Ne,Be,Ge,ht,st),b=new _M(w),Q=new SM(w),me=new L1(F),Pt=new pM(F,me),xe=new wM(F,me,st,Pt),ve=new CM(F,xe,me,st),ct=new AM(F,Ge,N),Ce=new vM(Be),$e=new Gw(w,b,Q,Ae,Ge,Pt,Ce),De=new gT(w,Be),We=new qw,mt=new Jw(Ae),lt=new hM(w,b,Q,Ne,ve,E,d),qe=new iT(w,ve,Ge),j=new vT(F,st,Ge,Ne),Ye=new mM(F,Ae,st),yt=new TM(F,Ae,st),st.programs=$e.programs,w.capabilities=Ge,w.extensions=Ae,w.properties=Be,w.renderLists=We,w.shadowMap=qe,w.state=Ne,w.info=st}Ie();const ce=new pT(w,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(q,ae,!1))},this.getSize=function(P){return P.set(q,ae)},this.setSize=function(P,$,se=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=P,ae=$,t.width=Math.floor(P*V),t.height=Math.floor($*V),se===!0&&(t.style.width=P+"px",t.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(q*V,ae*V).floor()},this.setDrawingBufferSize=function(P,$,se){q=P,ae=$,V=se,t.width=Math.floor(P*se),t.height=Math.floor($*se),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(z)},this.setViewport=function(P,$,se,oe){P.isVector4?z.set(P.x,P.y,P.z,P.w):z.set(P,$,se,oe),Ne.viewport(B.copy(z).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,$,se,oe){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,$,se,oe),Ne.scissor(K.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(P){Ne.setScissorTest(Ue=P)},this.setOpaqueSort=function(P){fe=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(P=!0,$=!0,se=!0){let oe=0;if(P){let Z=!1;if(G!==null){const Le=G.texture.format;Z=Le===Hd||Le===Vd||Le===Bd}if(Z){const Le=G.texture.type,be=Le===Zi||Le===rs||Le===ao||Le===ia||Le===Od||Le===zd,et=lt.getClearColor(),Ze=lt.getClearAlpha(),ut=et.r,dt=et.g,tt=et.b;be?(M[0]=ut,M[1]=dt,M[2]=tt,M[3]=Ze,F.clearBufferuiv(F.COLOR,0,M)):(R[0]=ut,R[1]=dt,R[2]=tt,R[3]=Ze,F.clearBufferiv(F.COLOR,0,R))}else oe|=F.COLOR_BUFFER_BIT}$&&(oe|=F.DEPTH_BUFFER_BIT),se&&(oe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),We.dispose(),mt.dispose(),Be.dispose(),b.dispose(),Q.dispose(),ve.dispose(),Pt.dispose(),j.dispose(),$e.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ls),ce.removeEventListener("sessionend",Ki),Ai.stop()};function _e(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const P=st.autoReset,$=qe.enabled,se=qe.autoUpdate,oe=qe.needsUpdate,Z=qe.type;Ie(),st.autoReset=P,qe.enabled=$,qe.autoUpdate=se,qe.needsUpdate=oe,qe.type=Z}function Oe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){const $=P.target;$.removeEventListener("dispose",pt),kt($)}function kt(P){jt(P),Be.remove(P)}function jt(P){const $=Be.get(P).programs;$!==void 0&&($.forEach(function(se){$e.releaseProgram(se)}),P.isShaderMaterial&&$e.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,se,oe,Z,Le){$===null&&($=Je);const be=Z.isMesh&&Z.matrixWorld.determinant()<0,et=xo(P,$,se,oe,Z);Ne.setMaterial(oe,be);let Ze=se.index,ut=1;if(oe.wireframe===!0){if(Ze=xe.getWireframeAttribute(se),Ze===void 0)return;ut=2}const dt=se.drawRange,tt=se.attributes.position;let St=dt.start*ut,bt=(dt.start+dt.count)*ut;Le!==null&&(St=Math.max(St,Le.start*ut),bt=Math.min(bt,(Le.start+Le.count)*ut)),Ze!==null?(St=Math.max(St,0),bt=Math.min(bt,Ze.count)):tt!=null&&(St=Math.max(St,0),bt=Math.min(bt,tt.count));const Et=bt-St;if(Et<0||Et===1/0)return;Pt.setup(Z,oe,et,se,Ze);let un,gt=Ye;if(Ze!==null&&(un=me.get(Ze),gt=yt,gt.setIndex(un)),Z.isMesh)oe.wireframe===!0?(Ne.setLineWidth(oe.wireframeLinewidth*we()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(Z.isLine){let it=oe.linewidth;it===void 0&&(it=1),Ne.setLineWidth(it*we()),Z.isLineSegments?gt.setMode(F.LINES):Z.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else Z.isPoints?gt.setMode(F.POINTS):Z.isSprite&&gt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)gt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const it=Z._multiDrawStarts,ei=Z._multiDrawCounts,At=Z._multiDrawCount,fn=Ze?me.get(Ze).bytesPerElement:1,ti=Be.get(oe).currentProgram.getUniforms();for(let $t=0;$t<At;$t++)ti.setValue(F,"_gl_DrawID",$t),gt.render(it[$t]/fn,ei[$t])}else if(Z.isInstancedMesh)gt.renderInstances(St,Et,Z.count);else if(se.isInstancedBufferGeometry){const it=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ei=Math.min(se.instanceCount,it);gt.renderInstances(St,Et,ei)}else gt.render(St,Et)};function wt(P,$,se){P.transparent===!0&&P.side===Wi&&P.forceSinglePass===!1?(P.side=Dn,P.needsUpdate=!0,cs(P,$,se),P.side=br,P.needsUpdate=!0,cs(P,$,se),P.side=Wi):cs(P,$,se)}this.compile=function(P,$,se=null){se===null&&(se=P),g=mt.get(se),g.init($),A.push(g),se.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),P!==se&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();const oe=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Le=Z.material;if(Le)if(Array.isArray(Le))for(let be=0;be<Le.length;be++){const et=Le[be];wt(et,se,Z),oe.add(et)}else wt(Le,se,Z),oe.add(Le)}),A.pop(),g=null,oe},this.compileAsync=function(P,$,se=null){const oe=this.compile(P,$,se);return new Promise(Z=>{function Le(){if(oe.forEach(function(be){Be.get(be).currentProgram.isReady()&&oe.delete(be)}),oe.size===0){Z(P);return}setTimeout(Le,10)}Ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Rn=null;function _n(P){Rn&&Rn(P)}function ls(){Ai.stop()}function Ki(){Ai.start()}const Ai=new J0;Ai.setAnimationLoop(_n),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(P){Rn=P,ce.setAnimationLoop(P),P===null?Ai.stop():Ai.start()},ce.addEventListener("sessionstart",ls),ce.addEventListener("sessionend",Ki),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera($),$=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,$,G),g=mt.get(P,A.length),g.init($),A.push(g),de.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),te.setFromProjectionMatrix(de),Te=this.localClippingEnabled,pe=Ce.init(this.clippingPlanes,Te),x=We.get(P,D.length),x.init(),D.push(x),ce.enabled===!0&&ce.isPresenting===!0){const Le=w.xr.getDepthSensingMesh();Le!==null&&Ci(Le,$,-1/0,w.sortObjects)}Ci(P,$,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(fe,le),he=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,he&&lt.addToRenderList(x,P),this.info.render.frame++,pe===!0&&Ce.beginShadows();const se=g.state.shadowsArray;qe.render(se,P,$),pe===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=x.opaque,Z=x.transmissive;if(g.setupLights(),$.isArrayCamera){const Le=$.cameras;if(Z.length>0)for(let be=0,et=Le.length;be<et;be++){const Ze=Le[be];Nr(oe,Z,P,Ze)}he&&lt.render(P);for(let be=0,et=Le.length;be<et;be++){const Ze=Le[be];Lr(x,P,Ze,Ze.viewport)}}else Z.length>0&&Nr(oe,Z,P,$),he&&lt.render(P),Lr(x,P,$);G!==null&&(N.updateMultisampleRenderTarget(G),N.updateRenderTargetMipmap(G)),P.isScene===!0&&P.onAfterRender(w,P,$),Pt.resetDefaultState(),U=-1,C=null,A.pop(),A.length>0?(g=A[A.length-1],pe===!0&&Ce.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?x=D[D.length-1]:x=null};function Ci(P,$,se,oe){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||te.intersectsSprite(P)){oe&&ke.setFromMatrixPosition(P.matrixWorld).applyMatrix4(de);const be=ve.update(P),et=P.material;et.visible&&x.push(P,be,et,se,ke.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||te.intersectsObject(P))){const be=ve.update(P),et=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ke.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(P.matrixWorld).applyMatrix4(de)),Array.isArray(et)){const Ze=be.groups;for(let ut=0,dt=Ze.length;ut<dt;ut++){const tt=Ze[ut],St=et[tt.materialIndex];St&&St.visible&&x.push(P,be,St,se,ke.z,tt)}}else et.visible&&x.push(P,be,et,se,ke.z,null)}}const Le=P.children;for(let be=0,et=Le.length;be<et;be++)Ci(Le[be],$,se,oe)}function Lr(P,$,se,oe){const Z=P.opaque,Le=P.transmissive,be=P.transparent;g.setupLightsView(se),pe===!0&&Ce.setGlobalState(w.clippingPlanes,se),oe&&Ne.viewport(B.copy(oe)),Z.length>0&&Ji(Z,$,se),Le.length>0&&Ji(Le,$,se),be.length>0&&Ji(be,$,se),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Nr(P,$,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new ss(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?po:Zi,minFilter:is,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const Le=g.state.transmissionRenderTarget[oe.id],be=oe.viewport||B;Le.setSize(be.z,be.w);const et=w.getRenderTarget();w.setRenderTarget(Le),w.getClearColor(ne),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),he&&lt.render(se);const Ze=w.toneMapping;w.toneMapping=Ar;const ut=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),pe===!0&&Ce.setGlobalState(w.clippingPlanes,oe),Ji(P,se,oe),N.updateMultisampleRenderTarget(Le),N.updateRenderTargetMipmap(Le),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let tt=0,St=$.length;tt<St;tt++){const bt=$[tt],Et=bt.object,un=bt.geometry,gt=bt.material,it=bt.group;if(gt.side===Wi&&Et.layers.test(oe.layers)){const ei=gt.side;gt.side=Dn,gt.needsUpdate=!0,_o(Et,se,oe,un,gt,it),gt.side=ei,gt.needsUpdate=!0,dt=!0}}dt===!0&&(N.updateMultisampleRenderTarget(Le),N.updateRenderTargetMipmap(Le))}w.setRenderTarget(et),w.setClearColor(ne,ue),ut!==void 0&&(oe.viewport=ut),w.toneMapping=Ze}function Ji(P,$,se){const oe=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Le=P.length;Z<Le;Z++){const be=P[Z],et=be.object,Ze=be.geometry,ut=oe===null?be.material:oe,dt=be.group;et.layers.test(se.layers)&&_o(et,$,se,Ze,ut,dt)}}function _o(P,$,se,oe,Z,Le){P.onBeforeRender(w,$,se,oe,Z,Le),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(w,$,se,oe,P,Le),Z.transparent===!0&&Z.side===Wi&&Z.forceSinglePass===!1?(Z.side=Dn,Z.needsUpdate=!0,w.renderBufferDirect(se,$,oe,Z,P,Le),Z.side=br,Z.needsUpdate=!0,w.renderBufferDirect(se,$,oe,Z,P,Le),Z.side=Wi):w.renderBufferDirect(se,$,oe,Z,P,Le),P.onAfterRender(w,$,se,oe,Z,Le)}function cs(P,$,se){$.isScene!==!0&&($=Je);const oe=Be.get(P),Z=g.state.lights,Le=g.state.shadowsArray,be=Z.state.version,et=$e.getParameters(P,Z.state,Le,$,se),Ze=$e.getProgramCacheKey(et);let ut=oe.programs;oe.environment=P.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(P.isMeshStandardMaterial?Q:b).get(P.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,ut===void 0&&(P.addEventListener("dispose",pt),ut=new Map,oe.programs=ut);let dt=ut.get(Ze);if(dt!==void 0){if(oe.currentProgram===dt&&oe.lightsStateVersion===be)return mi(P,et),dt}else et.uniforms=$e.getUniforms(P),P.onBeforeCompile(et,w),dt=$e.acquireProgram(et,Ze),ut.set(Ze,dt),oe.uniforms=et.uniforms;const tt=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(tt.clippingPlanes=Ce.uniform),mi(P,et),oe.needsLights=gc(P),oe.lightsStateVersion=be,oe.needsLights&&(tt.ambientLightColor.value=Z.state.ambient,tt.lightProbe.value=Z.state.probe,tt.directionalLights.value=Z.state.directional,tt.directionalLightShadows.value=Z.state.directionalShadow,tt.spotLights.value=Z.state.spot,tt.spotLightShadows.value=Z.state.spotShadow,tt.rectAreaLights.value=Z.state.rectArea,tt.ltc_1.value=Z.state.rectAreaLTC1,tt.ltc_2.value=Z.state.rectAreaLTC2,tt.pointLights.value=Z.state.point,tt.pointLightShadows.value=Z.state.pointShadow,tt.hemisphereLights.value=Z.state.hemi,tt.directionalShadowMap.value=Z.state.directionalShadowMap,tt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,tt.spotShadowMap.value=Z.state.spotShadowMap,tt.spotLightMatrix.value=Z.state.spotLightMatrix,tt.spotLightMap.value=Z.state.spotLightMap,tt.pointShadowMap.value=Z.state.pointShadowMap,tt.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=dt,oe.uniformsList=null,dt}function yo(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=nc.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function mi(P,$){const se=Be.get(P);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function xo(P,$,se,oe,Z){$.isScene!==!0&&($=Je),N.resetTextureUnits();const Le=$.fog,be=oe.isMeshStandardMaterial?$.environment:null,et=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:aa,Ze=(oe.isMeshStandardMaterial?Q:b).get(oe.envMap||be),ut=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,dt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),tt=!!se.morphAttributes.position,St=!!se.morphAttributes.normal,bt=!!se.morphAttributes.color;let Et=Ar;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Et=w.toneMapping);const un=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,gt=un!==void 0?un.length:0,it=Be.get(oe),ei=g.state.lights;if(pe===!0&&(Te===!0||P!==C)){const yn=P===C&&oe.id===U;Ce.setState(oe,P,yn)}let At=!1;oe.version===it.__version?(it.needsLights&&it.lightsStateVersion!==ei.state.version||it.outputColorSpace!==et||Z.isBatchedMesh&&it.batching===!1||!Z.isBatchedMesh&&it.batching===!0||Z.isBatchedMesh&&it.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&it.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&it.instancing===!1||!Z.isInstancedMesh&&it.instancing===!0||Z.isSkinnedMesh&&it.skinning===!1||!Z.isSkinnedMesh&&it.skinning===!0||Z.isInstancedMesh&&it.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&it.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&it.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&it.instancingMorph===!1&&Z.morphTexture!==null||it.envMap!==Ze||oe.fog===!0&&it.fog!==Le||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ce.numPlanes||it.numIntersection!==Ce.numIntersection)||it.vertexAlphas!==ut||it.vertexTangents!==dt||it.morphTargets!==tt||it.morphNormals!==St||it.morphColors!==bt||it.toneMapping!==Et||it.morphTargetsCount!==gt)&&(At=!0):(At=!0,it.__version=oe.version);let fn=it.currentProgram;At===!0&&(fn=cs(oe,$,Z));let ti=!1,$t=!1,gi=!1;const Dt=fn.getUniforms(),Hn=it.uniforms;if(Ne.useProgram(fn.program)&&(ti=!0,$t=!0,gi=!0),oe.id!==U&&(U=oe.id,$t=!0),ti||C!==P){Ne.buffers.depth.getReversed()?(ye.copy(P.projectionMatrix),o1(ye),l1(ye),Dt.setValue(F,"projectionMatrix",ye)):Dt.setValue(F,"projectionMatrix",P.projectionMatrix),Dt.setValue(F,"viewMatrix",P.matrixWorldInverse);const Gn=Dt.map.cameraPosition;Gn!==void 0&&Gn.setValue(F,Ee.setFromMatrixPosition(P.matrixWorld)),Ge.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),C!==P&&(C=P,$t=!0,gi=!0)}if(Z.isSkinnedMesh){Dt.setOptional(F,Z,"bindMatrix"),Dt.setOptional(F,Z,"bindMatrixInverse");const yn=Z.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Dt.setValue(F,"boneTexture",yn.boneTexture,N))}Z.isBatchedMesh&&(Dt.setOptional(F,Z,"batchingTexture"),Dt.setValue(F,"batchingTexture",Z._matricesTexture,N),Dt.setOptional(F,Z,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",Z._indirectTexture,N),Dt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",Z._colorsTexture,N));const bi=se.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ct.update(Z,se,fn),($t||it.receiveShadow!==Z.receiveShadow)&&(it.receiveShadow=Z.receiveShadow,Dt.setValue(F,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Hn.envMap.value=Ze,Hn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(Hn.envMapIntensity.value=$.environmentIntensity),$t&&(Dt.setValue(F,"toneMappingExposure",w.toneMappingExposure),it.needsLights&&Eo(Hn,gi),Le&&oe.fog===!0&&De.refreshFogUniforms(Hn,Le),De.refreshMaterialUniforms(Hn,oe,V,ae,g.state.transmissionRenderTarget[P.id]),nc.upload(F,yo(it),Hn,N)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(nc.upload(F,yo(it),Hn,N),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Dt.setValue(F,"center",Z.center),Dt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Dt.setValue(F,"normalMatrix",Z.normalMatrix),Dt.setValue(F,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const yn=oe.uniformsGroups;for(let Gn=0,An=yn.length;Gn<An;Gn++){const So=yn[Gn];j.update(So,fn),j.bind(So,fn)}}return fn}function Eo(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function gc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,$,se){Be.get(P.texture).__webglTexture=$,Be.get(P.depthTexture).__webglTexture=se;const oe=Be.get(P);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){const se=Be.get(P);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,se=0){G=P,L=$,k=se;let oe=!0,Z=null,Le=!1,be=!1;if(P){const Ze=Be.get(P);if(Ze.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(F.FRAMEBUFFER,null),oe=!1;else if(Ze.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(Ze.__hasExternalTextures)N.rebindTextures(P,Be.get(P.texture).__webglTexture,Be.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const tt=P.depthTexture;if(Ze.__boundDepthTexture!==tt){if(tt!==null&&Be.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}const ut=P.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(be=!0);const dt=Be.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[$])?Z=dt[$][se]:Z=dt[$],Le=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?Z=Be.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?Z=dt[se]:Z=dt,B.copy(P.viewport),K.copy(P.scissor),X=P.scissorTest}else B.copy(z).multiplyScalar(V).floor(),K.copy(ie).multiplyScalar(V).floor(),X=Ue;if(Ne.bindFramebuffer(F.FRAMEBUFFER,Z)&&oe&&Ne.drawBuffers(P,Z),Ne.viewport(B),Ne.scissor(K),Ne.setScissorTest(X),Le){const Ze=Be.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ze.__webglTexture,se)}else if(be){const Ze=Be.get(P.texture),ut=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,se||0,ut)}U=-1},this.readRenderTargetPixels=function(P,$,se,oe,Z,Le,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(et=et[be]),et){Ne.bindFramebuffer(F.FRAMEBUFFER,et);try{const Ze=P.texture,ut=Ze.format,dt=Ze.type;if(!Ge.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-oe&&se>=0&&se<=P.height-Z&&F.readPixels($,se,oe,Z,ht.convert(ut),ht.convert(dt),Le)}finally{const Ze=G!==null?Be.get(G).__webglFramebuffer:null;Ne.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,$,se,oe,Z,Le,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(et=et[be]),et){const Ze=P.texture,ut=Ze.format,dt=Ze.type;if(!Ge.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-oe&&se>=0&&se<=P.height-Z){Ne.bindFramebuffer(F.FRAMEBUFFER,et);const tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,Le.byteLength,F.STREAM_READ),F.readPixels($,se,oe,Z,ht.convert(ut),ht.convert(dt),0);const St=G!==null?Be.get(G).__webglFramebuffer:null;Ne.bindFramebuffer(F.FRAMEBUFFER,St);const bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await a1(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Le),F.deleteBuffer(tt),F.deleteSync(bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,se=0){P.isTexture!==!0&&(Ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);const oe=Math.pow(2,-se),Z=Math.floor(P.image.width*oe),Le=Math.floor(P.image.height*oe),be=$!==null?$.x:0,et=$!==null?$.y:0;N.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,be,et,Z,Le),Ne.unbindTexture()},this.copyTextureToTexture=function(P,$,se=null,oe=null,Z=0){P.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1],$=arguments[2],Z=arguments[3]||0,se=null);let Le,be,et,Ze,ut,dt,tt,St,bt;const Et=P.isCompressedTexture?P.mipmaps[Z]:P.image;se!==null?(Le=se.max.x-se.min.x,be=se.max.y-se.min.y,et=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,ut=se.min.y,dt=se.isBox3?se.min.z:0):(Le=Et.width,be=Et.height,et=Et.depth||1,Ze=0,ut=0,dt=0),oe!==null?(tt=oe.x,St=oe.y,bt=oe.z):(tt=0,St=0,bt=0);const un=ht.convert($.format),gt=ht.convert($.type);let it;$.isData3DTexture?(N.setTexture3D($,0),it=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),it=F.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),it=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const ei=F.getParameter(F.UNPACK_ROW_LENGTH),At=F.getParameter(F.UNPACK_IMAGE_HEIGHT),fn=F.getParameter(F.UNPACK_SKIP_PIXELS),ti=F.getParameter(F.UNPACK_SKIP_ROWS),$t=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);const gi=P.isDataArrayTexture||P.isData3DTexture,Dt=$.isDataArrayTexture||$.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Hn=Be.get(P),bi=Be.get($),yn=Be.get(Hn.__renderTarget),Gn=Be.get(bi.__renderTarget);Ne.bindFramebuffer(F.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let An=0;An<et;An++)gi&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,Z,dt+An),P.isDepthTexture?(Dt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get($).__webglTexture,Z,bt+An),F.blitFramebuffer(Ze,ut,Le,be,tt,St,Le,be,F.DEPTH_BUFFER_BIT,F.NEAREST)):Dt?F.copyTexSubImage3D(it,Z,tt,St,bt+An,Ze,ut,Le,be):F.copyTexSubImage2D(it,Z,tt,St,bt+An,Ze,ut,Le,be);Ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Dt?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(it,Z,tt,St,bt,Le,be,et,un,gt,Et.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(it,Z,tt,St,bt,Le,be,et,un,Et.data):F.texSubImage3D(it,Z,tt,St,bt,Le,be,et,un,gt,Et):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Z,tt,St,Le,be,un,gt,Et.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Z,tt,St,Et.width,Et.height,un,Et.data):F.texSubImage2D(F.TEXTURE_2D,Z,tt,St,Le,be,un,gt,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ei),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ti),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t),Z===0&&$.generateMipmaps&&F.generateMipmap(it),Ne.unbindTexture()},this.copyTextureToTexture3D=function(P,$,se=null,oe=null,Z=0){return P.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,P=arguments[2],$=arguments[3],Z=arguments[4]||0),Ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,se,oe,Z)},this.initRenderTarget=function(P){Be.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),Ne.unbindTexture()},this.resetState=function(){L=0,k=0,G=null,Ne.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}class yT extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xT extends wn{constructor(e,t,s,a,l,c,f,d,h){super(e,t,s,a,l,c,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)s=this.getPoint(c/e),l+=s.distanceTo(a),t.push(l),a=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths();let a=0;const l=s.length;let c;t?c=t:c=e*s[l-1];let f=0,d=l-1,h;for(;f<=d;)if(a=Math.floor(f+(d-f)/2),h=s[a]-c,h<0)f=a+1;else if(h>0)d=a-1;else{d=a;break}if(a=d,s[a]===c)return a/(l-1);const m=s[a],_=s[a+1]-m,E=(c-m)/_;return(a+E)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),f=this.getPoint(l),d=t||(c.isVector2?new ze:new W);return d.copy(f).sub(c).normalize(),d}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){const s=new W,a=[],l=[],c=[],f=new W,d=new It;for(let E=0;E<=e;E++){const M=E/e;a[E]=this.getTangentAt(M,new W)}l[0]=new W,c[0]=new W;let h=Number.MAX_VALUE;const m=Math.abs(a[0].x),y=Math.abs(a[0].y),_=Math.abs(a[0].z);m<=h&&(h=m,s.set(1,0,0)),y<=h&&(h=y,s.set(0,1,0)),_<=h&&s.set(0,0,1),f.crossVectors(a[0],s).normalize(),l[0].crossVectors(a[0],f),c[0].crossVectors(a[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),c[E]=c[E-1].clone(),f.crossVectors(a[E-1],a[E]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(an(a[E-1].dot(a[E]),-1,1));l[E].applyMatrix4(d.makeRotationAxis(f,M))}c[E].crossVectors(a[E],l[E])}if(t===!0){let E=Math.acos(an(l[0].dot(l[e]),-1,1));E/=e,a[0].dot(f.crossVectors(l[0],l[e]))>0&&(E=-E);for(let M=1;M<=e;M++)l[M].applyMatrix4(d.makeRotationAxis(a[M],E*M)),c[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $d extends Ri{constructor(e=0,t=0,s=1,a=1,l=0,c=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new ze){const s=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const f=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const m=Math.cos(this.aRotation),y=Math.sin(this.aRotation),_=d-this.aX,E=h-this.aY;d=_*m-E*y+this.aX,h=_*y+E*m+this.aY}return s.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ET extends $d{constructor(e,t,s,a,l,c){super(e,t,s,s,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Zd(){let r=0,e=0,t=0,s=0;function a(l,c,f,d){r=l,e=f,t=-3*l+3*c-2*f-d,s=2*l-2*c+f+d}return{initCatmullRom:function(l,c,f,d,h){a(c,f,h*(f-l),h*(d-c))},initNonuniformCatmullRom:function(l,c,f,d,h,m,y){let _=(c-l)/h-(f-l)/(h+m)+(f-c)/m,E=(f-c)/m-(d-c)/(m+y)+(d-f)/y;_*=m,E*=m,a(c,f,_,E)},calc:function(l){const c=l*l,f=c*l;return r+e*l+t*c+s*f}}}const jl=new W,Cf=new Zd,bf=new Zd,Pf=new Zd;class ST extends Ri{constructor(e=[],t=!1,s="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=a}getPoint(e,t=new W){const s=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let f=Math.floor(c),d=c-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:d===0&&f===l-1&&(f=l-2,d=1);let h,m;this.closed||f>0?h=a[(f-1)%l]:(jl.subVectors(a[0],a[1]).add(a[0]),h=jl);const y=a[f%l],_=a[(f+1)%l];if(this.closed||f+2<l?m=a[(f+2)%l]:(jl.subVectors(a[l-1],a[l-2]).add(a[l-1]),m=jl),this.curveType==="centripetal"||this.curveType==="chordal"){const E=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(y),E),R=Math.pow(y.distanceToSquared(_),E),x=Math.pow(_.distanceToSquared(m),E);R<1e-4&&(R=1),M<1e-4&&(M=R),x<1e-4&&(x=R),Cf.initNonuniformCatmullRom(h.x,y.x,_.x,m.x,M,R,x),bf.initNonuniformCatmullRom(h.y,y.y,_.y,m.y,M,R,x),Pf.initNonuniformCatmullRom(h.z,y.z,_.z,m.z,M,R,x)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(h.x,y.x,_.x,m.x,this.tension),bf.initCatmullRom(h.y,y.y,_.y,m.y,this.tension),Pf.initCatmullRom(h.z,y.z,_.z,m.z,this.tension));return s.set(Cf.calc(d),bf.calc(d),Pf.calc(d)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new W().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ng(r,e,t,s,a){const l=(s-e)*.5,c=(a-t)*.5,f=r*r,d=r*f;return(2*t-2*s+l+c)*d+(-3*t+3*s-2*l-c)*f+l*r+t}function MT(r,e){const t=1-r;return t*t*e}function wT(r,e){return 2*(1-r)*r*e}function TT(r,e){return r*r*e}function to(r,e,t,s){return MT(r,e)+wT(r,t)+TT(r,s)}function RT(r,e){const t=1-r;return t*t*t*e}function AT(r,e){const t=1-r;return 3*t*t*r*e}function CT(r,e){return 3*(1-r)*r*r*e}function bT(r,e){return r*r*r*e}function no(r,e,t,s,a){return RT(r,e)+AT(r,t)+CT(r,s)+bT(r,a)}class rv extends Ri{constructor(e=new ze,t=new ze,s=new ze,a=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new ze){const s=t,a=this.v0,l=this.v1,c=this.v2,f=this.v3;return s.set(no(e,a.x,l.x,c.x,f.x),no(e,a.y,l.y,c.y,f.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class PT extends Ri{constructor(e=new W,t=new W,s=new W,a=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new W){const s=t,a=this.v0,l=this.v1,c=this.v2,f=this.v3;return s.set(no(e,a.x,l.x,c.x,f.x),no(e,a.y,l.y,c.y,f.y),no(e,a.z,l.z,c.z,f.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sv extends Ri{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class UT extends Ri{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class av extends Ri{constructor(e=new ze,t=new ze,s=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new ze){const s=t,a=this.v0,l=this.v1,c=this.v2;return s.set(to(e,a.x,l.x,c.x),to(e,a.y,l.y,c.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class LT extends Ri{constructor(e=new W,t=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new W){const s=t,a=this.v0,l=this.v1,c=this.v2;return s.set(to(e,a.x,l.x,c.x),to(e,a.y,l.y,c.y),to(e,a.z,l.z,c.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ov extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){const s=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),f=l-c,d=a[c===0?c:c-1],h=a[c],m=a[c>a.length-2?a.length-1:c+1],y=a[c>a.length-3?a.length-1:c+2];return s.set(Ng(f,d.x,h.x,m.x,y.x),Ng(f,d.y,h.y,m.y,y.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new ze().fromArray(a))}return this}}var wd=Object.freeze({__proto__:null,ArcCurve:ET,CatmullRomCurve3:ST,CubicBezierCurve:rv,CubicBezierCurve3:PT,EllipseCurve:$d,LineCurve:sv,LineCurve3:UT,QuadraticBezierCurve:av,QuadraticBezierCurve3:LT,SplineCurve:ov});class NT extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wd[s](t,e))}return this}getPoint(e,t){const s=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=s){const c=a[l]-s,f=this.curves[l],d=f.getLength(),h=d===0?0:1-c/d;return f.getPointAt(h,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let s=0,a=this.curves.length;s<a;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let s;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],f=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(f);for(let h=0;h<d.length;h++){const m=d[h];s&&s.equals(m)||(t.push(m),s=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const a=e.curves[t];this.curves.push(new wd[a.type]().fromJSON(a))}return this}}class Dg extends NT{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const s=new sv(this.currentPoint.clone(),new ze(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,a){const l=new av(this.currentPoint.clone(),new ze(e,t),new ze(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}bezierCurveTo(e,t,s,a,l,c){const f=new rv(this.currentPoint.clone(),new ze(e,t),new ze(s,a),new ze(l,c));return this.curves.push(f),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),s=new ov(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,a,l,c){const f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,s,a,l,c),this}absarc(e,t,s,a,l,c){return this.absellipse(e,t,s,s,a,l,c),this}ellipse(e,t,s,a,l,c,f,d){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,s,a,l,c,f,d),this}absellipse(e,t,s,a,l,c,f,d){const h=new $d(e,t,s,a,l,c,f,d);if(this.curves.length>0){const y=h.getPoint(0);y.equals(this.currentPoint)||this.lineTo(y.x,y.y)}this.curves.push(h);const m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lv extends Dg{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let s=0,a=this.holes.length;s<a;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const a=e.holes[t];this.holes.push(new Dg().fromJSON(a))}return this}}const DT={triangulate:function(r,e,t=2){const s=e&&e.length,a=s?e[0]*t:r.length;let l=cv(r,0,a,t,!0);const c=[];if(!l||l.next===l.prev)return c;let f,d,h,m,y,_,E;if(s&&(l=zT(r,e,l,t)),r.length>80*t){f=h=r[0],d=m=r[1];for(let M=t;M<a;M+=t)y=r[M],_=r[M+1],y<f&&(f=y),_<d&&(d=_),y>h&&(h=y),_>m&&(m=_);E=Math.max(h-f,m-d),E=E!==0?32767/E:0}return lo(l,c,t,f,d,E,0),c}};function cv(r,e,t,s,a){let l,c;if(a===ZT(r,e,t,s)>0)for(l=e;l<t;l+=s)c=Ig(l,r[l],r[l+1],c);else for(l=t-s;l>=e;l-=s)c=Ig(l,r[l],r[l+1],c);return c&&mc(c,c.next)&&(uo(c),c=c.next),c}function as(r,e){if(!r)return r;e||(e=r);let t=r,s;do if(s=!1,!t.steiner&&(mc(t,t.next)||Gt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;s=!0}else t=t.next;while(s||t!==e);return e}function lo(r,e,t,s,a,l,c){if(!r)return;!c&&l&&WT(r,s,a,l);let f=r,d,h;for(;r.prev!==r.next;){if(d=r.prev,h=r.next,l?FT(r,s,a,l):IT(r)){e.push(d.i/t|0),e.push(r.i/t|0),e.push(h.i/t|0),uo(r),r=h.next,f=h.next;continue}if(r=h,r===f){c?c===1?(r=kT(as(r),e,t),lo(r,e,t,s,a,l,2)):c===2&&OT(r,e,t,s,a,l):lo(as(r),e,t,s,a,l,1);break}}}function IT(r){const e=r.prev,t=r,s=r.next;if(Gt(e,t,s)>=0)return!1;const a=e.x,l=t.x,c=s.x,f=e.y,d=t.y,h=s.y,m=a<l?a<c?a:c:l<c?l:c,y=f<d?f<h?f:h:d<h?d:h,_=a>l?a>c?a:c:l>c?l:c,E=f>d?f>h?f:h:d>h?d:h;let M=s.next;for(;M!==e;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=E&&js(a,f,l,d,c,h,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function FT(r,e,t,s){const a=r.prev,l=r,c=r.next;if(Gt(a,l,c)>=0)return!1;const f=a.x,d=l.x,h=c.x,m=a.y,y=l.y,_=c.y,E=f<d?f<h?f:h:d<h?d:h,M=m<y?m<_?m:_:y<_?y:_,R=f>d?f>h?f:h:d>h?d:h,x=m>y?m>_?m:_:y>_?y:_,g=Td(E,M,e,t,s),D=Td(R,x,e,t,s);let A=r.prevZ,w=r.nextZ;for(;A&&A.z>=g&&w&&w.z<=D;){if(A.x>=E&&A.x<=R&&A.y>=M&&A.y<=x&&A!==a&&A!==c&&js(f,m,d,y,h,_,A.x,A.y)&&Gt(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=E&&w.x<=R&&w.y>=M&&w.y<=x&&w!==a&&w!==c&&js(f,m,d,y,h,_,w.x,w.y)&&Gt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=E&&A.x<=R&&A.y>=M&&A.y<=x&&A!==a&&A!==c&&js(f,m,d,y,h,_,A.x,A.y)&&Gt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=D;){if(w.x>=E&&w.x<=R&&w.y>=M&&w.y<=x&&w!==a&&w!==c&&js(f,m,d,y,h,_,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function kT(r,e,t){let s=r;do{const a=s.prev,l=s.next.next;!mc(a,l)&&uv(a,s,s.next,l)&&co(a,l)&&co(l,a)&&(e.push(a.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),uo(s),uo(s.next),s=r=l),s=s.next}while(s!==r);return as(s)}function OT(r,e,t,s,a,l){let c=r;do{let f=c.next.next;for(;f!==c.prev;){if(c.i!==f.i&&YT(c,f)){let d=fv(c,f);c=as(c,c.next),d=as(d,d.next),lo(c,e,t,s,a,l,0),lo(d,e,t,s,a,l,0);return}f=f.next}c=c.next}while(c!==r)}function zT(r,e,t,s){const a=[];let l,c,f,d,h;for(l=0,c=e.length;l<c;l++)f=e[l]*s,d=l<c-1?e[l+1]*s:r.length,h=cv(r,f,d,s,!1),h===h.next&&(h.steiner=!0),a.push(qT(h));for(a.sort(BT),l=0;l<a.length;l++)t=VT(a[l],t);return t}function BT(r,e){return r.x-e.x}function VT(r,e){const t=HT(r,e);if(!t)return e;const s=fv(t,r);return as(s,s.next),as(t,t.next)}function HT(r,e){let t=e,s=-1/0,a;const l=r.x,c=r.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const _=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=l&&_>s&&(s=_,a=t.x<t.next.x?t:t.next,_===l))return a}t=t.next}while(t!==e);if(!a)return null;const f=a,d=a.x,h=a.y;let m=1/0,y;t=a;do l>=t.x&&t.x>=d&&l!==t.x&&js(c<h?l:s,c,d,h,c<h?s:l,c,t.x,t.y)&&(y=Math.abs(c-t.y)/(l-t.x),co(t,r)&&(y<m||y===m&&(t.x>a.x||t.x===a.x&&GT(a,t)))&&(a=t,m=y)),t=t.next;while(t!==f);return a}function GT(r,e){return Gt(r.prev,r,e.prev)<0&&Gt(e.next,r,r.next)<0}function WT(r,e,t,s){let a=r;do a.z===0&&(a.z=Td(a.x,a.y,e,t,s)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==r);a.prevZ.nextZ=null,a.prevZ=null,XT(a)}function XT(r){let e,t,s,a,l,c,f,d,h=1;do{for(t=r,r=null,l=null,c=0;t;){for(c++,s=t,f=0,e=0;e<h&&(f++,s=s.nextZ,!!s);e++);for(d=h;f>0||d>0&&s;)f!==0&&(d===0||!s||t.z<=s.z)?(a=t,t=t.nextZ,f--):(a=s,s=s.nextZ,d--),l?l.nextZ=a:r=a,a.prevZ=l,l=a;t=s}l.nextZ=null,h*=2}while(c>1);return r}function Td(r,e,t,s,a){return r=(r-t)*a|0,e=(e-s)*a|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function qT(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function js(r,e,t,s,a,l,c,f){return(a-c)*(e-f)>=(r-c)*(l-f)&&(r-c)*(s-f)>=(t-c)*(e-f)&&(t-c)*(l-f)>=(a-c)*(s-f)}function YT(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!jT(r,e)&&(co(r,e)&&co(e,r)&&$T(r,e)&&(Gt(r.prev,r,e.prev)||Gt(r,e.prev,e))||mc(r,e)&&Gt(r.prev,r,r.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function mc(r,e){return r.x===e.x&&r.y===e.y}function uv(r,e,t,s){const a=Zl(Gt(r,e,t)),l=Zl(Gt(r,e,s)),c=Zl(Gt(t,s,r)),f=Zl(Gt(t,s,e));return!!(a!==l&&c!==f||a===0&&$l(r,t,e)||l===0&&$l(r,s,e)||c===0&&$l(t,r,s)||f===0&&$l(t,e,s))}function $l(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Zl(r){return r>0?1:r<0?-1:0}function jT(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&uv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function co(r,e){return Gt(r.prev,r,r.next)<0?Gt(r,e,r.next)>=0&&Gt(r,r.prev,e)>=0:Gt(r,e,r.prev)<0||Gt(r,r.next,e)<0}function $T(r,e){let t=r,s=!1;const a=(r.x+e.x)/2,l=(r.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&a<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(s=!s),t=t.next;while(t!==r);return s}function fv(r,e){const t=new Rd(r.i,r.x,r.y),s=new Rd(e.i,e.x,e.y),a=r.next,l=e.prev;return r.next=e,e.prev=r,t.next=a,a.prev=t,s.next=t,t.prev=s,l.next=s,s.prev=l,s}function Ig(r,e,t,s){const a=new Rd(r,e,t);return s?(a.next=s.next,a.prev=s,s.next.prev=a,s.next=a):(a.prev=a,a.next=a),a}function uo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Rd(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ZT(r,e,t,s){let a=0;for(let l=e,c=t-s;l<t;l+=s)a+=(r[c]-r[l])*(r[l+1]+r[c+1]),c=l;return a}class io{static area(e){const t=e.length;let s=0;for(let a=t-1,l=0;l<t;a=l++)s+=e[a].x*e[l].y-e[l].x*e[a].y;return s*.5}static isClockWise(e){return io.area(e)<0}static triangulateShape(e,t){const s=[],a=[],l=[];Fg(e),kg(s,e);let c=e.length;t.forEach(Fg);for(let d=0;d<t.length;d++)a.push(c),c+=t[d].length,kg(s,t[d]);const f=DT.triangulate(s,a);for(let d=0;d<f.length;d+=3)l.push(f.slice(d,d+3));return l}}function Fg(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function kg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Kd extends Ur{constructor(e=new lv([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const s=this,a=[],l=[];for(let f=0,d=e.length;f<d;f++){const h=e[f];c(h)}this.setAttribute("position",new $i(a,3)),this.setAttribute("uv",new $i(l,2)),this.computeVertexNormals();function c(f){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,y=t.depth!==void 0?t.depth:1;let _=t.bevelEnabled!==void 0?t.bevelEnabled:!0,E=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:E-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:KT;let A,w=!1,O,L,k,G;g&&(A=g.getSpacedPoints(m),w=!0,_=!1,O=g.computeFrenetFrames(m,!1),L=new W,k=new W,G=new W),_||(x=0,E=0,M=0,R=0);const U=f.extractPoints(h);let C=U.shape;const B=U.holes;if(!io.isClockWise(C)){C=C.reverse();for(let he=0,we=B.length;he<we;he++){const F=B[he];io.isClockWise(F)&&(B[he]=F.reverse())}}const X=io.triangulateShape(C,B),ne=C;for(let he=0,we=B.length;he<we;he++){const F=B[he];C=C.concat(F)}function ue(he,we,F){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(we,F)}const q=C.length,ae=X.length;function V(he,we,F){let Qe,Ae,Ge;const Ne=he.x-we.x,st=he.y-we.y,Be=F.x-he.x,N=F.y-he.y,b=Ne*Ne+st*st,Q=Ne*N-st*Be;if(Math.abs(Q)>Number.EPSILON){const me=Math.sqrt(b),xe=Math.sqrt(Be*Be+N*N),ve=we.x-st/me,$e=we.y+Ne/me,De=F.x-N/xe,We=F.y+Be/xe,mt=((De-ve)*N-(We-$e)*Be)/(Ne*N-st*Be);Qe=ve+Ne*mt-he.x,Ae=$e+st*mt-he.y;const Ce=Qe*Qe+Ae*Ae;if(Ce<=2)return new ze(Qe,Ae);Ge=Math.sqrt(Ce/2)}else{let me=!1;Ne>Number.EPSILON?Be>Number.EPSILON&&(me=!0):Ne<-Number.EPSILON?Be<-Number.EPSILON&&(me=!0):Math.sign(st)===Math.sign(N)&&(me=!0),me?(Qe=-st,Ae=Ne,Ge=Math.sqrt(b)):(Qe=Ne,Ae=st,Ge=Math.sqrt(b/2))}return new ze(Qe/Ge,Ae/Ge)}const fe=[];for(let he=0,we=ne.length,F=we-1,Qe=he+1;he<we;he++,F++,Qe++)F===we&&(F=0),Qe===we&&(Qe=0),fe[he]=V(ne[he],ne[F],ne[Qe]);const le=[];let z,ie=fe.concat();for(let he=0,we=B.length;he<we;he++){const F=B[he];z=[];for(let Qe=0,Ae=F.length,Ge=Ae-1,Ne=Qe+1;Qe<Ae;Qe++,Ge++,Ne++)Ge===Ae&&(Ge=0),Ne===Ae&&(Ne=0),z[Qe]=V(F[Qe],F[Ge],F[Ne]);le.push(z),ie=ie.concat(z)}for(let he=0;he<x;he++){const we=he/x,F=E*Math.cos(we*Math.PI/2),Qe=M*Math.sin(we*Math.PI/2)+R;for(let Ae=0,Ge=ne.length;Ae<Ge;Ae++){const Ne=ue(ne[Ae],fe[Ae],Qe);ye(Ne.x,Ne.y,-F)}for(let Ae=0,Ge=B.length;Ae<Ge;Ae++){const Ne=B[Ae];z=le[Ae];for(let st=0,Be=Ne.length;st<Be;st++){const N=ue(Ne[st],z[st],Qe);ye(N.x,N.y,-F)}}}const Ue=M+R;for(let he=0;he<q;he++){const we=_?ue(C[he],ie[he],Ue):C[he];w?(k.copy(O.normals[0]).multiplyScalar(we.x),L.copy(O.binormals[0]).multiplyScalar(we.y),G.copy(A[0]).add(k).add(L),ye(G.x,G.y,G.z)):ye(we.x,we.y,0)}for(let he=1;he<=m;he++)for(let we=0;we<q;we++){const F=_?ue(C[we],ie[we],Ue):C[we];w?(k.copy(O.normals[he]).multiplyScalar(F.x),L.copy(O.binormals[he]).multiplyScalar(F.y),G.copy(A[he]).add(k).add(L),ye(G.x,G.y,G.z)):ye(F.x,F.y,y/m*he)}for(let he=x-1;he>=0;he--){const we=he/x,F=E*Math.cos(we*Math.PI/2),Qe=M*Math.sin(we*Math.PI/2)+R;for(let Ae=0,Ge=ne.length;Ae<Ge;Ae++){const Ne=ue(ne[Ae],fe[Ae],Qe);ye(Ne.x,Ne.y,y+F)}for(let Ae=0,Ge=B.length;Ae<Ge;Ae++){const Ne=B[Ae];z=le[Ae];for(let st=0,Be=Ne.length;st<Be;st++){const N=ue(Ne[st],z[st],Qe);w?ye(N.x,N.y+A[m-1].y,A[m-1].x+F):ye(N.x,N.y,y+F)}}}te(),pe();function te(){const he=a.length/3;if(_){let we=0,F=q*we;for(let Qe=0;Qe<ae;Qe++){const Ae=X[Qe];de(Ae[2]+F,Ae[1]+F,Ae[0]+F)}we=m+x*2,F=q*we;for(let Qe=0;Qe<ae;Qe++){const Ae=X[Qe];de(Ae[0]+F,Ae[1]+F,Ae[2]+F)}}else{for(let we=0;we<ae;we++){const F=X[we];de(F[2],F[1],F[0])}for(let we=0;we<ae;we++){const F=X[we];de(F[0]+q*m,F[1]+q*m,F[2]+q*m)}}s.addGroup(he,a.length/3-he,0)}function pe(){const he=a.length/3;let we=0;Te(ne,we),we+=ne.length;for(let F=0,Qe=B.length;F<Qe;F++){const Ae=B[F];Te(Ae,we),we+=Ae.length}s.addGroup(he,a.length/3-he,1)}function Te(he,we){let F=he.length;for(;--F>=0;){const Qe=F;let Ae=F-1;Ae<0&&(Ae=he.length-1);for(let Ge=0,Ne=m+x*2;Ge<Ne;Ge++){const st=q*Ge,Be=q*(Ge+1),N=we+Qe+st,b=we+Ae+st,Q=we+Ae+Be,me=we+Qe+Be;Ee(N,b,Q,me)}}}function ye(he,we,F){d.push(he),d.push(we),d.push(F)}function de(he,we,F){ke(he),ke(we),ke(F);const Qe=a.length/3,Ae=D.generateTopUV(s,a,Qe-3,Qe-2,Qe-1);Je(Ae[0]),Je(Ae[1]),Je(Ae[2])}function Ee(he,we,F,Qe){ke(he),ke(we),ke(Qe),ke(we),ke(F),ke(Qe);const Ae=a.length/3,Ge=D.generateSideWallUV(s,a,Ae-6,Ae-3,Ae-2,Ae-1);Je(Ge[0]),Je(Ge[1]),Je(Ge[3]),Je(Ge[1]),Je(Ge[2]),Je(Ge[3])}function ke(he){a.push(d[he*3+0]),a.push(d[he*3+1]),a.push(d[he*3+2])}function Je(he){l.push(he.x),l.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,s=this.parameters.options;return JT(t,s,e)}static fromJSON(e,t){const s=[];for(let l=0,c=e.shapes.length;l<c;l++){const f=t[e.shapes[l]];s.push(f)}const a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new wd[a.type]().fromJSON(a)),new Kd(s,e.options)}}const KT={generateTopUV:function(r,e,t,s,a){const l=e[t*3],c=e[t*3+1],f=e[s*3],d=e[s*3+1],h=e[a*3],m=e[a*3+1];return[new ze(l,c),new ze(f,d),new ze(h,m)]},generateSideWallUV:function(r,e,t,s,a,l){const c=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[s*3],m=e[s*3+1],y=e[s*3+2],_=e[a*3],E=e[a*3+1],M=e[a*3+2],R=e[l*3],x=e[l*3+1],g=e[l*3+2];return Math.abs(f-m)<Math.abs(c-h)?[new ze(c,1-d),new ze(h,1-y),new ze(_,1-M),new ze(R,1-g)]:[new ze(f,1-d),new ze(m,1-y),new ze(E,1-M),new ze(x,1-g)]}};function JT(r,e,t){if(t.shapes=[],Array.isArray(r))for(let s=0,a=r.length;s<a;s++){const l=r[s];t.shapes.push(l.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class dv extends go{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Og extends dv{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hv extends Tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class QT extends hv{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Uf=new It,zg=new W,Bg=new W;class eR{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yd,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vg=new It,Ya=new W,Lf=new W;class tR extends eR{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const s=this.camera,a=this.matrix,l=e.distance||s.far;l!==s.far&&(s.far=l,s.updateProjectionMatrix()),Ya.setFromMatrixPosition(e.matrixWorld),s.position.copy(Ya),Lf.copy(s.position),Lf.add(this._cubeDirections[t]),s.up.copy(this._cubeUps[t]),s.lookAt(Lf),s.updateMatrixWorld(),a.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Vg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vg)}}class Nf extends hv{constructor(e,t,s=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=a,this.shadow=new tR}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}const Hg=new It;class nR{constructor(e,t,s=0,a=1/0){this.ray=new X0(e,t),this.near=s,this.far=a,this.camera=null,this.layers=new Xd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hg),this}intersectObject(e,t=!0,s=[]){return Ad(e,this,s,t),s.sort(Gg),s}intersectObjects(e,t=!0,s=[]){for(let a=0,l=e.length;a<l;a++)Ad(e[a],this,s,t);return s.sort(Gg),s}}function Gg(r,e){return r.distance-e.distance}function Ad(r,e,t,s){let a=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(a=!1),a===!0&&s===!0){const l=r.children;for(let c=0,f=l.length;c<f;c++)Ad(l[c],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fd);const ja=new W;function Kn(r,e,t,s,a,l){const c=2*Math.PI*a/4,f=Math.max(l-2*a,0),d=Math.PI/4;ja.copy(e),ja[s]=0,ja.normalize();const h=.5*c/(c+f),m=1-ja.angleTo(r)/d;return Math.sign(ja[t])===1?m*h:f/(c+f)+h+h*(1-m)}class iR extends ca{constructor(e=1,t=1,s=1,a=2,l=.1){if(a=a*2+1,l=Math.min(e/2,t/2,s/2,l),super(1,1,1,a,a,a),a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const f=new W,d=new W,h=new W(e,t,s).divideScalar(2).subScalar(l),m=this.attributes.position.array,y=this.attributes.normal.array,_=this.attributes.uv.array,E=m.length/6,M=new W,R=.5/a;for(let x=0,g=0;x<m.length;x+=3,g+=2)switch(f.fromArray(m,x),d.copy(f),d.x-=Math.sign(d.x)*R,d.y-=Math.sign(d.y)*R,d.z-=Math.sign(d.z)*R,d.normalize(),m[x+0]=h.x*Math.sign(f.x)+d.x*l,m[x+1]=h.y*Math.sign(f.y)+d.y*l,m[x+2]=h.z*Math.sign(f.z)+d.z*l,y[x+0]=d.x,y[x+1]=d.y,y[x+2]=d.z,Math.floor(x/E)){case 0:M.set(1,0,0),_[g+0]=Kn(M,d,"z","y",l,s),_[g+1]=1-Kn(M,d,"y","z",l,t);break;case 1:M.set(-1,0,0),_[g+0]=1-Kn(M,d,"z","y",l,s),_[g+1]=1-Kn(M,d,"y","z",l,t);break;case 2:M.set(0,1,0),_[g+0]=1-Kn(M,d,"x","z",l,e),_[g+1]=Kn(M,d,"z","x",l,s);break;case 3:M.set(0,-1,0),_[g+0]=1-Kn(M,d,"x","z",l,e),_[g+1]=1-Kn(M,d,"z","x",l,s);break;case 4:M.set(0,0,1),_[g+0]=1-Kn(M,d,"x","y",l,e),_[g+1]=1-Kn(M,d,"y","x",l,t);break;case 5:M.set(0,0,-1),_[g+0]=Kn(M,d,"x","y",l,e),_[g+1]=1-Kn(M,d,"y","x",l,t);break}}}const Wg=new W(0,0,1),rR=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],sR=new W(-.4,1,.8).normalize();function Xg(r,e,t){const s=r-e,a=[];for(let l=0;l<4;l++){const c=l===0||l===3?s:-s,f=l<2?s:-s;for(let d=0;d<=4;d++){const h=(l+d/4)*Math.PI/2;a.push(new W(c+e*Math.cos(h),f+e*Math.sin(h),t))}}return a}function Df(r,e){const t=parseInt(r.slice(1),16),s=a=>Math.min(255,Math.round((t>>a&255)*e));return"rgb("+[s(16),s(8),s(0)].join(",")+")"}function aR(r,e,t){const s=Xg(.492,.08,0),a=Xg(.447,.09,.017),l=e.flatMap(_=>rR.map(E=>{const M=new W(...E),R=M.clone().multiplyScalar(.491),x=new la().setFromUnitVectors(Wg,M),g=new It().compose(R,x,new W(1,1,1)),D=_.children.find(A=>A.position.distanceToSquared(R)<.001);return{piece:_,local:g,sticker:D,world:new It,center:new W,normal:new W}})),c=new W,f=new W;let d,h;function m(_){return _.project(t),_.x=(_.x+1)*d/2,_.y=(1-_.y)*h/2,_}function y(_,E,M,R){r.beginPath(),E.forEach((x,g)=>{m(c.copy(x).applyMatrix4(_.world)),g===0?r.moveTo(c.x,c.y):r.lineTo(c.x,c.y)}),r.closePath(),r.fillStyle=M,r.fill(),r.strokeStyle=R,r.lineWidth=.7,r.stroke()}return{draw(_,E,M,R){if(d=_,h=E,r.setTransform(M,0,0,M,0,0),r.clearRect(0,0,d,h),t.position.y>0){m(c.set(0,-1.59-R*.54,0));const g=Math.min(d,h);r.save(),r.translate(c.x,c.y),r.scale(1,.25);const D=r.createRadialGradient(0,0,0,0,0,g*.4);D.addColorStop(0,"rgba(0,0,0,.62)"),D.addColorStop(1,"transparent"),r.fillStyle=D,r.fillRect(-g,-g,g*2,g*2),r.restore()}const x=[];for(const g of l)g.world.multiplyMatrices(g.piece.matrixWorld,g.local),g.center.setFromMatrixPosition(g.world),g.normal.copy(Wg).transformDirection(g.world),f.subVectors(t.position,g.center),!(g.normal.dot(f)<=0)&&(g.distance=f.lengthSq(),x.push(g));x.sort((g,D)=>D.distance-g.distance);for(const g of x){const D=.89+Math.max(0,sR.dot(g.normal))*.14;if(y(g,s,Df("#171e29",D),"#11151b"),g.sticker){const A=g.sticker.userData.fill;y(g,a,Df(A,D),Df(A,D+.06))}}}}}const If={x:new W(1,0,0),y:new W(0,1,0),z:new W(0,0,1)};function oR(r,e,t,s,a,l){const c=If[a.axis],d=(a.layers.length===3?Math.sign(e.position[a.axis]):a.layers.reduce((O,L)=>O+L,0))*(1.56+.54*l),h=c.clone().multiplyScalar(d),m=e.position.clone().sub(h).projectOnPlane(c);m.lengthSq()<.01&&m.copy(a.axis==="y"?If.z:If.y),m.normalize();const y=new W().crossVectors(c,m);y.y<0&&y.negate(),y.addScaledVector(m,.38).normalize();const _=new W().crossVectors(c,y),E=2.1+.77*l,M=Math.abs(a.angle)>2?1.15:.83,R=new W,x=[];for(let O=0;O<=40;O++){const L=Math.sign(a.angle)*M*(2*O/40-1);R.copy(h).addScaledVector(y,E*Math.cos(L)).addScaledVector(_,E*Math.sin(L)).project(e),x.push([(1+R.x)*t/2,(1-R.y)*s/2])}const g=x.at(-1),D=x.at(-3),A=Math.atan2(g[1]-D[1],g[0]-D[0]),w=Za.clamp(Math.min(t,s)/160,1.8,3.2);r.save(),r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(...x[0]);for(let O=1;O<x.length;O++)r.lineTo(...x[O]);for(const O of[-.55,.55])r.moveTo(...g),r.lineTo(g[0]-4.1*w*Math.cos(A+O),g[1]-4.1*w*Math.sin(A+O));r.lineWidth=w+2.4,r.strokeStyle="rgba(31,22,57,0.86)",r.stroke(),r.lineWidth=w,r.strokeStyle="#e4d5ff",r.stroke(),r.restore()}const pv=new W(0,0,1),lR={x:new W(1,0,0),y:new W(0,1,0),z:pv},qg=.66,Yg=.54;function cR(){const s=new lv;return s.moveTo(-.348,-.434),s.lineTo(.348,-.434),s.quadraticCurveTo(.434,-.434,.434,-.348),s.lineTo(.434,.348),s.quadraticCurveTo(.434,.434,.348,.434),s.lineTo(-.348,.434),s.quadraticCurveTo(-.434,.434,-.434,.348),s.lineTo(-.434,-.348),s.quadraticCurveTo(-.434,-.434,-.348,-.434),new Kd(s,{depth:.01,bevelEnabled:!0,bevelSegments:3,bevelSize:.013,bevelThickness:.009,curveSegments:6})}function uR(){const r=document.createElement("canvas");r.width=r.height=128;const e=r.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"rgba(0, 0, 0, 0.84)"),t.addColorStop(.47,"rgba(0, 0, 0, 0.57)"),t.addColorStop(.76,"rgba(0, 0, 0, 0.16)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const s=new xT(r),a=new qd({map:s,transparent:!0,depthWrite:!1}),l=new Qn(new vo(6.5,5.7),a);return l.rotation.x=-Math.PI/2,l.position.set(0,-1.59,0),l}function fR(r,e){let t=document.createElement("canvas"),s;try{const de={alpha:!0,antialias:!0,powerPreference:"low-power"},Ee=t.getContext("webgl2",de);Ee&&(s=new _T({...de,canvas:t,context:Ee}),s.setClearColor(0,0))}catch{t=document.createElement("canvas")}const a=s?null:t.getContext("2d");t.style.cssText="width:100%;height:100%;display:block;cursor:grab;touch-action:none;",r.appendChild(t);const l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",r.appendChild(l);const c=l.getContext("2d"),f=new yT,d=new Vn(22,1,.1,100);f.add(new QT(16513791,13029859,1.55));const h=new Nf(16774629,113);h.position.set(-2.8,5.3,4.3),f.add(h);const m=new Nf(15463935,74);m.position.set(6.2,3.1,2.9),f.add(m);const y=new Nf(16054015,17);y.position.set(-3.4,4.5,-5.1),f.add(y);const _=new iR(.982,.982,.982,3,.089),E=cR(),M=new Og({color:"#151b26",roughness:.34,metalness:.08,clearcoat:.5,clearcoatRoughness:.24}),R=Object.fromEntries(Object.entries(Xi).map(([de,Ee])=>[de,new Og({color:Ee.material,roughness:.4,metalness:.025,clearcoat:.23,clearcoatRoughness:.32})])),x=new dv({color:"#777e87",roughness:.48}),g=new Map,D=[],A=[];Ld.forEach(({position:de,normal:Ee},ke)=>{const Je=de.join(",");if(!g.has(Je)){const F=new Qn(_,M);F.position.fromArray(de),F.userData.home=F.position.clone(),f.add(F),g.set(Je,F),A.push(F)}const he=new Qn(E,x),we=new W(...Ee);he.position.copy(we).multiplyScalar(.491),he.quaternion.setFromUnitVectors(pv,we),he.userData.index=ke,g.get(Je).add(he),D.push(he),A.push(he)});const w=Array.from(g.values()),O=a?aR(a,w,d):null,L=uR();f.add(L);let k=qg,G=Yg,U=1,C=0,B=1,K=1,X=1,ne=0,ue=null;function q(){const Ee=Math.max(5.75,5.35/d.aspect)*(1+C*.36)/(2*Math.tan(Za.degToRad(d.fov*.5)))/U;d.position.set(Ee*Math.cos(G)*Math.sin(k),Ee*Math.sin(G),Ee*Math.cos(G)*Math.cos(k)),d.lookAt(0,0,0),d.updateMatrixWorld()}function ae(de){if(ne=0,ue){const Ee=Math.max(0,Math.min(1,(de-ue.start)/ue.duration)),ke=Ee*Ee*(3-2*Ee);for(const Je of ue.pieces)Je.quaternion.setFromAxisAngle(lR[ue.axis],ue.angle*ke),Je.position.copy(Je.userData.home).multiplyScalar(1+C*.54).applyQuaternion(Je.quaternion);Ee<1&&V()}s?s.render(f,d):(f.updateMatrixWorld(),O==null||O.draw(B,K,X,C)),c.setTransform(X,0,0,X,0,0),c.clearRect(0,0,B,K),ue&&oR(c,d,B,K,ue,C)}function V(){ne||(ne=requestAnimationFrame(ae))}function fe(){B=Math.max(1,r.clientWidth),K=Math.max(1,r.clientHeight),X=Math.min(2,window.devicePixelRatio||1),l.width=Math.round(B*X),l.height=Math.round(K*X),s?(s.setPixelRatio(X),s.setSize(B,K,!1)):(t.width=Math.round(B*X),t.height=Math.round(K*X)),d.aspect=B/K,d.updateProjectionMatrix(),q(),V()}function le(de=Tr,Ee){var ke;for(const Je of w)Je.position.copy(Je.userData.home).multiplyScalar(1+C*.54),Je.quaternion.identity();for(const[Je,he]of D.entries()){const we=de==null?void 0:de[Je];he.material=R[we]??x,he.userData.fill=((ke=Xi[we])==null?void 0:ke.material)??"#777e87"}if(ue=null,Ee!=null&&Ee.token){const Je=S0(Ee.token);Je&&(ue={...Je,duration:Math.max(1,Ee.duration||1),start:performance.now(),pieces:w.filter(he=>Je.layers.includes(he.userData.home[Je.axis]))})}V()}const z=new nR;function ie(de){var we;if(ue||!e)return;const Ee=t.getBoundingClientRect(),ke=(de.clientX-Ee.left)/Ee.width*2-1,Je=1-(de.clientY-Ee.top)/Ee.height*2;f.updateMatrixWorld(),z.setFromCamera({x:ke,y:Je},d);const he=(we=z.intersectObjects(A,!1)[0])==null?void 0:we.object;Number.isInteger(he==null?void 0:he.userData.index)&&e(he.userData.index)}let Ue;function te(de){de.button!==0||Ue||(Ue={id:de.pointerId,x:de.clientX,y:de.clientY,yaw:k,pitch:G,moved:!1},t.setPointerCapture(de.pointerId),t.style.cursor="grabbing")}function pe(de){if(de.pointerId!==(Ue==null?void 0:Ue.id))return;const Ee=de.clientX-Ue.x,ke=de.clientY-Ue.y;Math.hypot(Ee,ke)>4&&(Ue.moved=!0),Ue.moved&&(k=Ue.yaw-Ee*.01,G=Za.clamp(Ue.pitch+ke*.009,-1.52,1.52),q(),V())}function Te(de){de.pointerId===(Ue==null?void 0:Ue.id)&&(de.type==="pointerup"&&!Ue.moved&&ie(de),Ue=null,t.style.cursor="grab",t.hasPointerCapture(de.pointerId)&&t.releasePointerCapture(de.pointerId))}t.addEventListener("pointerdown",te),t.addEventListener("pointermove",pe),t.addEventListener("pointerup",Te),t.addEventListener("pointercancel",Te),t.addEventListener("lostpointercapture",Te),t.addEventListener("webglcontextrestored",V);const ye=new ResizeObserver(fe);return ye.observe(r),fe(),le(),{setPosition:le,resetView(){k=qg,G=Yg,q(),V()},setZoom(de){U=Za.clamp(Number(de)||1,.65,1.6),q(),V()},setSpread(de){C=Za.clamp(Number(de)||0,0,1);for(const Ee of w)Ee.position.copy(Ee.userData.home).multiplyScalar(1+C*.54).applyQuaternion(Ee.quaternion);L.position.y=-1.59-C*.54,L.scale.setScalar(1+C*.36),q(),V()},dispose(){ye.disconnect(),cancelAnimationFrame(ne);for(const de of[E,_,L.geometry])de.dispose();for(const de of[M,x,...Object.values(R),L.material])de.dispose();L.material.map.dispose(),s==null||s.dispose(),s==null||s.forceContextLoss(),t.remove(),l.remove()}}}function dR({facelets:r,move:e,resetKey:t,onSticker:s,zoom:a=1,spread:l=0,className:c=""}){const f=ge.useRef(null),d=ge.useRef(null),h=ge.useRef(s);return h.current=s,ge.useLayoutEffect(()=>{const m=fR(f.current,y=>{var _;return(_=h.current)==null?void 0:_.call(h,y)});return d.current=m,()=>{m.dispose(),d.current=null}},[]),ge.useLayoutEffect(()=>{d.current.setPosition(r,e)},[r,e==null?void 0:e.id,e==null?void 0:e.token,e==null?void 0:e.duration]),ge.useLayoutEffect(()=>{d.current.resetView()},[t]),ge.useLayoutEffect(()=>{d.current.setZoom(a)},[a]),ge.useLayoutEffect(()=>{d.current.setSpread(l)},[l]),S.createElement("div",{ref:f,className:`cube-view ${c}`,role:"img","aria-label":"可拖动旋转的三阶魔方 3D 模型",style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",touchAction:"none",userSelect:"none"}})}function Jt({icon:r,label:e,size:t=17,className:s="",...a}){return S.createElement("button",{type:"button",className:"icon-button "+s,title:e,"aria-label":e,...a},S.createElement(r,{size:t,strokeWidth:1.7}))}const Qs=r=>r.replace(/'/g,"′"),jg={R:"右面",L:"左面",U:"顶面",D:"底面",F:"前面",B:"后面",M:"中层（从左看）",E:"中层（从底看）",S:"中层（从前看）",x:"整颗魔方（从右看）",y:"整颗魔方（从顶看）",z:"整颗魔方（从前看）"};function mv(r){if(!r)return"";const e=r[0],t=jg[e]||jg[e.toUpperCase()];return(/^[rufldb]|w/.test(r)?t.replace(/[面]$/,"侧两层"):t)+(r.includes("2")?"转 180°":r.includes("'")?"逆时针 90°":"顺时针 90°")}function Jd(r,e,t){const s=ge.useMemo(()=>{const w=[r];for(const O of e)w.push(Id(w.at(-1),O));return w},[r,e]),[a,l]=ge.useState(0),[c,f]=ge.useState(null),[d,h]=ge.useState(!1),[m,y]=ge.useState(1),[_,E]=ge.useState(!1),M=ge.useRef(t);M.current=t;const R=ge.useRef(0);function x(w){const O=a+w;if(c||O<0||O>e.length)return;const L=w===1?e[a]:Dd(e[O]);f({token:L,id:++R.current,duration:Math.round((L.includes("2")?700:540)/m),to:O})}ge.useEffect(()=>{if(!c)return;const w=setTimeout(()=>{var O;l(c.to),f(null),c.to===e.length&&((O=M.current)==null||O.call(M))},c.duration+20);return()=>clearTimeout(w)},[c,e.length]),ge.useEffect(()=>{if(!d||c)return;if(a===e.length){if(!_||!e.length){h(!1);return}const O=setTimeout(()=>l(0),650);return()=>clearTimeout(O)}const w=setTimeout(()=>x(1),120/m);return()=>clearTimeout(w)},[d,a,c,m,_,e.length]);function g(w){h(!1),f(null),l(Math.max(0,Math.min(w,e.length)))}function D(){e.length&&(!d&&a===e.length&&g(0),h(!d))}function A(w){h(!1),x(w)}return ge.useEffect(()=>{function w(O){document.querySelector('[aria-modal="true"]:not(.viewport-expanded)')||O.altKey||O.ctrlKey||O.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(O.target.tagName)||O.code==="Space"&&/^(BUTTON|A)$/.test(O.target.tagName)||(O.code==="Space"&&(O.preventDefault(),D()),(O.code==="ArrowLeft"||O.code==="ArrowRight")&&(O.preventDefault(),A(O.code==="ArrowLeft"?-1:1)))}return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)}),{step:a,motion:c,facelets:s[a]??r,tokens:e,playing:d,speed:m,setSpeed:y,loop:_,setLoop:E,jump:g,toggle:D,advance:A}}function hR(){return S.createElement("svg",{viewBox:"0 0 55 48",width:"44",height:"42","aria-label":"XYZ 坐标轴",role:"img"},S.createElement("g",{fill:"none",strokeWidth:"1.5"},S.createElement("path",{d:"M24 31V11",stroke:"#68b58b"}),S.createElement("path",{d:"m24 31 18 7",stroke:"#d87372"}),S.createElement("path",{d:"m24 31-15 8",stroke:"#7898d3"})),S.createElement("g",{fontFamily:"monospace",fontSize:"9"},S.createElement("text",{x:"21",y:"9",fill:"#83c69e"},"Y"),S.createElement("text",{x:"45",y:"42",fill:"#d98383"},"X"),S.createElement("text",{x:"1",y:"44",fill:"#8ca7d7"},"Z")),S.createElement("circle",{cx:"24",cy:"31",r:"2",fill:"#aeb1b9"}))}function fa({facelets:r,motion:e=null,onSticker:t,initialNet:s=!1,player:a}){const[l,c]=ge.useState(s),[f,d]=ge.useState(0),[h,m]=ge.useState(!1),[y,_]=ge.useState(!1),[E,M]=ge.useState(1),[R,x]=ge.useState(0),g=ge.useRef(null);return ge.useEffect(()=>{if(!y)return;const D=w=>{var O;(O=g.current)!=null&&O.contains(w.target)||_(!1)},A=w=>{w.key==="Escape"&&_(!1)};return document.addEventListener("pointerdown",D),document.addEventListener("keydown",A),()=>{document.removeEventListener("pointerdown",D),document.removeEventListener("keydown",A)}},[y]),ge.useEffect(()=>{if(!h)return;const D=A=>{A.key==="Escape"&&m(!1)};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[h]),S.createElement(S.Fragment,null,h&&S.createElement("div",{className:"viewport-scrim",onClick:()=>m(!1)}),S.createElement("div",{className:"viewport"+(h?" viewport-expanded":""),role:h?"dialog":void 0,"aria-modal":h||void 0,"aria-label":"魔方视图"},S.createElement("div",{className:"view-heading"},S.createElement(kf,{size:16}),S.createElement("span",null,l?"展开视图":"三维视图")),S.createElement("div",{className:"view-tools",ref:g},S.createElement(Jt,{icon:_0,label:"模型设置","aria-expanded":y,onClick:()=>{c(!1),_(!y)}}),S.createElement(Jt,{icon:uc,label:"复位视角",onClick:()=>{c(!1),x(0),M(1),d(D=>D+1),_(!1)}}),S.createElement(Jt,{icon:h?Cy:my,label:h?"退出放大":"放大视图",onClick:()=>m(!h)}),y&&S.createElement("div",{className:"view-settings"},S.createElement("label",null,"模型缩放 ",S.createElement("b",null,Math.round(E*100),"%"),S.createElement("input",{type:"range","aria-label":"模型缩放",min:".7",max:"1.15",step:".05",value:E,onChange:D=>M(+D.target.value)})),S.createElement("label",null,"层间距 ",S.createElement("b",null,Math.round(R*100),"%"),S.createElement("input",{type:"range","aria-label":"层间距",min:"0",max:"1",step:".05",value:R,onChange:D=>x(+D.target.value)})))),S.createElement("div",{className:"scene-surface"},l?S.createElement(tx,{facelets:r,onSticker:t}):S.createElement(dR,{facelets:r,move:e,resetKey:f,zoom:E,spread:R,onSticker:t})),S.createElement("div",{className:"axes"},S.createElement(hR,null)),h&&a&&S.createElement("div",{className:"expanded-transport"},S.createElement(Jt,{icon:y0,label:"放大视图上一步",onClick:()=>a.advance(-1),disabled:!!e||!a.step}),S.createElement(Jt,{icon:a.playing?g0:cc,label:a.playing?"暂停演示":"播放演示",onClick:a.toggle}),S.createElement(Jt,{icon:x0,label:"放大视图下一步",onClick:()=>a.advance(1),disabled:!!e||a.step===a.tokens.length}),S.createElement("span",null,a.step," / ",a.tokens.length)),S.createElement("div",{className:"view-switch","aria-label":"视图模式"},S.createElement("button",{className:l?"":"selected",onClick:()=>c(!1),title:"三维模型","aria-pressed":!l},S.createElement(kf,{size:13}),"3D"),S.createElement("button",{className:l?"selected":"",onClick:()=>c(!0),title:"展开图","aria-pressed":l},S.createElement(m0,{size:13}),"展开"))))}function Qd({p:r}){const{step:e,tokens:t,playing:s,motion:a}=r;return S.createElement("div",{className:"playback"},S.createElement("div",{className:"progress-info"},S.createElement("span",null,a?"转动中":e===t.length?"演示完成":"下一步",(a||e<t.length)&&S.createElement("em",null,mv((a==null?void 0:a.token)??t[e]))),S.createElement("span",null,S.createElement("b",null,String(e).padStart(2,"0"))," / ",String(t.length).padStart(2,"0"))),S.createElement("input",{className:"progress-range","aria-label":"播放进度",type:"range",min:"0",max:t.length,value:e,style:{"--fill":100*e/(t.length||1)+"%"},onChange:l=>r.jump(+l.target.value)}),S.createElement("div",{className:"transport"},S.createElement(Jt,{icon:Iy,label:"跳至起点",disabled:!e&&!a,onClick:()=>r.jump(0)}),S.createElement(Jt,{icon:y0,label:"上一步",disabled:!!a||!e,onClick:()=>r.advance(-1)}),S.createElement("button",{className:"play-button",title:s?"暂停":"播放公式","aria-label":s?"暂停":"播放公式",onClick:r.toggle,disabled:!t.length},s?S.createElement(g0,{size:19,fill:"currentColor"}):S.createElement(cc,{size:19,fill:"currentColor"})),S.createElement(Jt,{icon:x0,label:"下一步",disabled:!!a||e===t.length,onClick:()=>r.advance(1)}),S.createElement(Jt,{icon:Fy,label:"跳至终点",disabled:e===t.length,onClick:()=>r.jump(t.length)})),S.createElement("div",{className:"play-options"},S.createElement("button",{className:"loop-option "+(r.loop?"is-on":""),onClick:()=>r.setLoop(!r.loop),"aria-pressed":r.loop},S.createElement(Ly,{size:15}),"循环播放"),S.createElement("label",{className:"speed-label"},S.createElement("span",null,"速度"),S.createElement("select",{value:r.speed,onChange:l=>r.setSpeed(+l.target.value),"aria-label":"播放速度"},[.25,.5,.75,1,1.5,2].map(l=>S.createElement("option",{value:l,key:l},l,"×"))),S.createElement(u0,{size:12}))))}function eh({p:r}){const e=r.motion?Math.min(r.step,r.motion.to):r.step;return S.createElement("div",{className:"tokens"},r.tokens.map((t,s)=>S.createElement("button",{key:s,className:"token "+(s===e?"current":s<e?"passed":""),title:"第 "+(s+1)+" 步，"+mv(t),onClick:()=>r.jump(s)},Qs(t))))}function $s(r){return r.stage==="PLL"?"PLL "+(r.nickname||r.name):r.stage+" "+String(r.number).padStart(2,"0")}function pR({item:r,start:e,favored:t,onFavorite:s,onFinish:a}){const l=ge.useMemo(()=>r.alg.split(/\s+/).filter(Boolean),[r]),c=Jd(e,l,a),[f,d]=ge.useState(!1),[h,m]=ge.useState(!1),y=ge.useRef(null);ge.useEffect(()=>()=>clearTimeout(y.current),[]);async function _(){try{await navigator.clipboard.writeText(r.alg),d(!0)}catch{m(!0)}clearTimeout(y.current),y.current=setTimeout(()=>{d(!1),m(!1)},1800)}const E=fc.find(M=>M.key===r.stage);return S.createElement("section",{className:"workbench","aria-label":"公式演示"},S.createElement(fa,{facelets:c.facelets,motion:c.motion,player:c}),S.createElement("div",{className:"case-detail"},S.createElement("div",{className:"detail-eyebrow"},S.createElement("span",{className:"stage-tag",style:{"--accent":E.color}},r.stage),S.createElement("span",null,E.label),S.createElement(Jt,{className:"fav-action "+(t?"starred":""),label:t?"取消收藏":"收藏公式",icon:rc,onClick:s,"aria-pressed":t})),S.createElement("h2",null,$s(r)),S.createElement("div",{className:"case-subtitle"},r.name,r.nickname&&r.nickname!==r.name&&r.stage!=="PLL"&&S.createElement(S.Fragment,null,S.createElement("i",null)," ",S.createElement("span",{lang:"en"},r.nickname))),S.createElement("div",{className:"notation-label"},S.createElement("span",null,S.createElement(fo,{size:14}),"转动公式"),S.createElement("button",{onClick:_,title:"复制公式","aria-label":"复制公式"},f?S.createElement(pi,{size:14}):S.createElement(h0,{size:14})," ",f?"已复制":h?"复制失败":"")),S.createElement(eh,{p:c}),S.createElement(Qd,{p:c})))}const $g=["F","R","B","L","U","D"],mR={F:"上面",R:"上面",B:"上面",L:"上面",U:"后面",D:"前面"},ro=[...cn];function gv(r){const[e,t,s]=r.map(d=>{const h=d/255;return h<=.04045?h/12.92:((h+.055)/1.055)**2.4}),a=d=>d>.008856?Math.cbrt(d):7.787*d+16/116,l=a((.41246*e+.35758*t+.18044*s)/.95047),c=a(.21267*e+.71515*t+.07218*s),f=a((.01933*e+.11919*t+.9503*s)/1.08883);return[116*c-16,500*(l-c),200*(c-f)]}const gR=Object.fromEntries(ro.map(r=>[r,gv(Xi[r].sample)])),oc=(r,e)=>.32*(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2,vR=(r,e)=>ro.reduce((t,s)=>oc(r,e[s])<oc(r,e[t])?s:t);function _R(r){const e=ro.map(l=>r[l][4]);if(e.some((l,c)=>e.slice(c+1).some(f=>oc(l,f)<40)))throw new Error("两个面的中心色过于接近，请检查是否重复采集，或在明亮处重拍。");let t={total:1/0,assignment:[]};function s(l,c){if(c>=t.total)return;if(l.length===6){t={total:c,assignment:l};return}const f=e[l.length];for(const d of ro)l.includes(d)||s([...l,d],c+oc(f,gR[d]))}s([],0);const a=Object.fromEntries(t.assignment.map((l,c)=>[l,e[c]]));return ro.map((l,c)=>r[l].map((f,d)=>d===4?t.assignment[c]:vR(f,a)).join("")).join("")}function yR(r){const e=r.videoWidth||r.naturalWidth,t=r.videoHeight||r.naturalHeight;if(!e||!t)throw new Error("请等待图像加载完成");const s=document.createElement("canvas");s.width=s.height=300;const a=s.getContext("2d",{willReadFrequently:!0}),l=Math.min(e,t);return a.drawImage(r,(e-l)/2,(t-l)/2,l,l,0,0,300,300),Array.from({length:9},(c,f)=>{const d=54+(f%3+.5)*64,h=54+(Math.floor(f/3)+.5)*64,m=a.getImageData(d-5,h-5,11,11).data,y=[[],[],[]];for(let E=0;E<m.length;E+=4)y.forEach((M,R)=>M.push(m[E+R]));const _=y.map(E=>E.sort((M,R)=>M-R)[Math.floor(E.length/2)]);return gv(_)})}function xR({onClose:r,onApply:e}){const[t,s]=ge.useState(0),[a,l]=ge.useState({}),[c,f]=ge.useState(""),[d,h]=ge.useState(""),[m,y]=ge.useState(!1),[_,E]=ge.useState(!1),M=ge.useRef(null),R=ge.useRef(null),x=ge.useRef(null),g=ge.useRef(null),D=ge.useRef(r);D.current=r;const A=$g[t];ge.useEffect(()=>{let O=!1,L;const k=document.activeElement;g.current.focus();function G(C){var K;if(C.key==="Escape"&&D.current(),C.key!=="Tab")return;const B=(K=g.current)==null?void 0:K.querySelectorAll("button:not(:disabled)");B!=null&&B.length&&(C.shiftKey&&(document.activeElement===B[0]||document.activeElement===g.current)?(C.preventDefault(),B[B.length-1].focus()):!C.shiftKey&&document.activeElement===B[B.length-1]&&(C.preventDefault(),B[0].focus()))}window.addEventListener("keydown",G);async function U(){var C;try{if(!((C=navigator.mediaDevices)!=null&&C.getUserMedia))throw new Error;if(L=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}),O){L.getTracks().forEach(B=>B.stop());return}M.current.srcObject=L,await M.current.play()}catch{O||h("摄像头不可用，可选择一张正对该面的照片。")}}return U(),()=>{O=!0,L==null||L.getTracks().forEach(C=>C.stop()),window.removeEventListener("keydown",G),k==null||k.focus()}},[]),ge.useEffect(()=>()=>{c&&URL.revokeObjectURL(c)},[c]);function w(){try{const O={...a,[A]:yR(c?R.current:M.current)};if(t===5){e(_R(O));return}l(O),s(t+1),f(""),E(!1),h("")}catch(O){h(O.message)}}return S.createElement("div",{className:"solver-modal-backdrop",onClick:r},S.createElement("section",{className:"solver-scanner",ref:g,role:"dialog","aria-modal":"true","aria-labelledby":"scanner-title",tabIndex:"-1",onClick:O=>O.stopPropagation()},S.createElement("header",null,S.createElement("h2",{id:"scanner-title"},S.createElement(Dy,{size:20}),"扫描魔方"),S.createElement("button",{type:"button",className:"icon-button","aria-label":"关闭扫描",onClick:r},S.createElement(Ud,{size:18}))),S.createElement("div",{className:"scan-face-heading"},S.createElement("strong",null,Cr[A]," ",S.createElement("b",null,A)),S.createElement("span",null,t+1," / 6")),S.createElement("p",null,"让",Cr[A],"正对镜头，与九宫格对齐，",mR[A],"朝上。"),S.createElement("div",{className:"scanner-camera"},S.createElement("video",{ref:M,autoPlay:!0,playsInline:!0,muted:!0,onLoadedData:()=>y(!0),style:{visibility:c?"hidden":void 0}}),c&&S.createElement("img",{ref:R,src:c,alt:"待识别的魔方面",onLoad:()=>E(!0),onError:()=>{E(!1),h("图像读取失败，请重新选择照片")}}),S.createElement("div",{className:"scan-grid"},Array.from({length:9},(O,L)=>S.createElement("i",{key:L})))),S.createElement("div",{className:"scan-faces"},$g.map((O,L)=>S.createElement("span",{key:O,"aria-current":t===L?"step":void 0},a[O]?S.createElement(pi,{size:12}):null,O))),d&&S.createElement("p",{role:"status",className:"scan-warning"},d),S.createElement("input",{ref:x,type:"file",accept:"image/*",hidden:!0,onChange:O=>{var k;const L=(k=O.target.files)==null?void 0:k[0];L&&(h(""),E(!1),f(URL.createObjectURL(L)),O.target.value="")}}),S.createElement("div",{className:"scan-actions"},S.createElement("button",{className:"command",type:"button",disabled:!t,title:"重拍上一面","aria-label":"重拍上一面",onClick:()=>{s(t-1),f(""),E(!1)}},S.createElement(f0,{size:16})),S.createElement("button",{className:"command",type:"button",onClick:()=>x.current.click()},S.createElement(Ey,{size:15}),"选择照片"),S.createElement("button",{className:"command primary",type:"button",disabled:c?!_:!m,onClick:w},S.createElement(c0,{size:15}),t===5?"完成扫描":"采集此面"))))}const ER=new Map(Mi.map(r=>[r.id,r]));function Zg(r){const e=ER.get(r.caseId);return e?$s(e):""}function SR({stage:r,tokens:e,index:t,jump:s}){if(r.end===r.start)return S.createElement("span",{className:"stage-skip"},S.createElement(pi,{size:13}),"此阶段已完成");const a=r.caseId?[["准备动作",r.start,r.algorithmStart],["公式",r.algorithmStart,r.algorithmEnd],["回正握持方向",r.algorithmEnd,r.end]].filter(([,l,c])=>c>l):[["",r.start,r.end]];return a.map(([l,c,f])=>S.createElement("div",{key:c,className:"stage-part"},a.length>1&&S.createElement("span",{className:"stage-part-label"},l),S.createElement("div",{className:"tokens"},e.slice(c,f).map((d,h)=>{const m=c+h;return S.createElement("button",{key:m,title:"第 "+(m+1)+" 步","aria-label":"第 "+(m+1)+" 步 "+d,className:"token "+(t===m?"current":t>m?"passed":""),onClick:()=>s(m)},Qs(d))}))))}function vv({start:r,result:e,mode:t,onEdit:s,onApply:a}){const{tokens:l,stages:c}=e,f=Jd(r,l),d=f.motion?Math.min(f.step,f.motion.to):f.step,[h,m]=ge.useState(null),y=ge.useRef(null),_=c.find(x=>d>=x.start&&d<x.end),E=h&&h.start===d&&!f.motion&&!f.playing?h:_||c.filter(x=>x.end>x.start).at(-1),M=t==="cfop";function R(x){m(x),f.jump(x.start);const g=y.current;g&&g.querySelector(".viewport").getBoundingClientRect().bottom<80&&g.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}return S.createElement(S.Fragment,null,S.createElement("section",{className:"workbench solver-bench solver-result","aria-label":"还原解法",ref:y},S.createElement(fa,{facelets:f.facelets,motion:f.motion,player:f}),S.createElement("div",{className:"tool-detail solver-detail solution-detail"},S.createElement("div",{className:"solver-section-heading"},S.createElement("h2",null,M?"CFOP 分阶段解法":"最少步解法"),S.createElement("span",{className:"solver-step-count"},l.length," ",M?"个动作":"步 HTM")),M&&E?S.createElement("div",{className:"current-stage"},S.createElement("div",{className:"current-stage-heading"},S.createElement(gy,{size:15}),S.createElement("b",null,E.title),S.createElement("span",null,Zg(E))),S.createElement(SR,{stage:E,tokens:l,index:d,jump:x=>{f.jump(x),m(null)}})):S.createElement(eh,{p:f}),S.createElement(Qd,{p:f}),a?S.createElement("div",{className:"solution-practice-actions"},S.createElement("button",{className:"command",onClick:s},S.createElement(ic,{size:15}),"返回原局面"),S.createElement("button",{className:"command primary",disabled:!!f.motion,onClick:()=>a(l.slice(0,f.step))},S.createElement(p0,{size:15}),"从此步继续练习")):S.createElement("button",{className:"command solver-reedit",onClick:s},S.createElement(ic,{size:15}),"返回编辑"))),M&&S.createElement("section",{className:"solve-stages","aria-label":"CFOP 分段步骤"},S.createElement("div",{className:"section-title"},S.createElement("span",{className:"section-cue"}),S.createElement("h2",null,"分段步骤")),S.createElement("ol",null,c.map(x=>{const g=x.end-x.start,D=Zg(x);return S.createElement("li",{key:x.slot||x.key},S.createElement("button",{className:"solve-stage-row "+(E===x?"active":""),onClick:()=>R(x),"aria-current":E===x?"step":void 0},S.createElement("span",{className:"solve-stage-tag stage-"+x.key.toLowerCase()},x.key),S.createElement("span",{className:"solve-stage-name"},x.title.replace("F2L · ",""),D&&S.createElement("small",null,D)),S.createElement("span",{className:"stage-notation"},g?l.slice(x.start,x.end).map((A,w)=>{const O=w+x.start,L=x.caseId&&O>=x.algorithmStart&&O<x.algorithmEnd;return S.createElement("span",{key:O,className:L?"formula-move":""},Qs(A)," ")}):"已完成"),S.createElement("span",{className:"stage-length"},g?g+" 个动作":S.createElement(pi,{size:14})),S.createElement(bd,{size:14})))}))))}function Cd({tokens:r,label:e="打乱公式",origin:t}){const s=(r||[]).join(" ").replace(/[’‘′ʼ]/g,"'").replace(/²/g,"2"),a=ge.useRef(null),[l,c]=ge.useState(null),f=(l==null?void 0:l.formula)===s?l.status:"";ge.useEffect(()=>{if(!l)return;const h=setTimeout(()=>c(null),3e3);return()=>clearTimeout(h)},[l]);async function d(){var h;try{await navigator.clipboard.writeText(s),c({formula:s,status:"已复制"})}catch{const m=window.getSelection();if(!m||((h=a.current)==null?void 0:h.textContent)!==s)return;const y=document.createRange();y.selectNodeContents(a.current),m.removeAllRanges(),m.addRange(y);try{if(document.execCommand("copy")){m.removeAllRanges(),c({formula:s,status:"已复制"});return}}catch{}c({formula:s,status:"已选中，请手动复制"})}}return s?S.createElement("section",{className:"scramble-formula","aria-label":e},S.createElement("div",{className:"scramble-heading"},S.createElement("span",{className:"scramble-title"},S.createElement(Pd,{size:14}),e),t&&S.createElement("span",{className:"scramble-origin"},t),S.createElement("button",{type:"button",className:"scramble-copy",onClick:d,title:"复制"+e,"aria-label":"复制"+e},f==="已复制"?S.createElement(pi,{size:14}):S.createElement(h0,{size:14}))),S.createElement("code",{className:"scramble-moves",ref:a,dir:"ltr"},s),S.createElement("span",{className:"scramble-feedback","aria-live":"polite"},f)):null}var Kg=o0();const MR={ready:"准备就绪",armed:"松开即开始",running:"计时中",stopped:"已停止"},wR='button, a[href], summary, [tabindex], [role="button"], [role="link"], [role="tab"], [role="menuitem"]',TR='input, textarea, select, [role="textbox"], [role="slider"], [role="spinbutton"], [role="combobox"]';function RR(r){const e=Math.floor(r/6e3),t=String(Math.floor(r/100)%60).padStart(2,"0");return e+":"+t+"."+String(r%100).padStart(2,"0")}function AR(r){if(r.defaultPrevented||r.isComposing||r.altKey||r.ctrlKey||r.metaKey||r.shiftKey||document.querySelector('dialog[open], [aria-modal="true"]'))return!1;const e=r.target;if(!(e instanceof Element))return!0;if(e.isContentEditable||e.closest(TR+', [role="dialog"]'))return!1;const t=e.closest(wR);return!t||t.matches("[data-timer-space]")}const CR=S.createElement("div",{className:"timer-orbit","aria-hidden":"true"},S.createElement("svg",{className:"timer-dial",viewBox:"0 0 200 200",fill:"none"},S.createElement("circle",{className:"timer-dial-track",cx:"100",cy:"100",r:"94"}),Array.from({length:60},(r,e)=>S.createElement("line",{key:e,className:"timer-dial-tick"+(e%5===0?" is-major":""),x1:"100",x2:"100",y1:e%5===0?19:16,y2:"11",transform:"rotate("+e*6+" 100 100)"})),S.createElement("circle",{className:"timer-dial-sweep",cx:"100",cy:"100",r:"94",pathLength:"60",transform:"rotate(-90 100 100)"})));function _v(){const[r,e]=ge.useState("ready"),[t,s]=ge.useState(!1),[a,l]=ge.useState(0),c=ge.useRef(null),f=ge.useRef(null),d=ge.useRef(null),h=ge.useRef(null),m=ge.useRef(null),y=ge.useRef(!1),_=ge.useRef(null),E=ge.useCallback(L=>{m.current!==null||h.current!==null||(h.current=L,e("armed"))},[]),M=ge.useCallback(()=>{h.current!==null&&(h.current=null,e("ready"))},[]),R=ge.useCallback(L=>{var U;if(h.current!==L||m.current!==null)return;h.current=null,m.current=performance.now();const k=c.current.getBoundingClientRect();_.current={"--timer-origin-x":k.left+k.width/2+"px","--timer-origin-y":k.top+k.height/2+"px"},d.current=document.activeElement,Kg.flushSync(()=>{e("running"),s(!0)});const G=f.current;G.focus({preventScroll:!0});try{!document.fullscreenElement&&document.fullscreenEnabled&&((U=G.requestFullscreen())==null||U.catch(()=>{}))}catch{}},[]),x=ge.useCallback(()=>{m.current===null||y.current||(y.current=!0,l(Math.floor((performance.now()-m.current)/10)),e("stopped"))},[]),g=ge.useCallback(()=>{x(),f.current&&document.fullscreenElement===f.current&&document.exitFullscreen().catch(()=>{}),s(!1)},[x]);ge.useEffect(()=>{if(r!=="running")return;let L;function k(){y.current||(l(Math.floor((performance.now()-m.current)/10)),L=requestAnimationFrame(k))}return L=requestAnimationFrame(k),()=>cancelAnimationFrame(L)},[r]),ge.useEffect(()=>{if(!t||r!=="stopped")return;const L=setTimeout(g,700);return()=>clearTimeout(L)},[t,r,g]),ge.useEffect(()=>{if(!t)return;const L=document.getElementById("root"),k=L.inert,G=document.body.style.overflow;L.inert=!0,document.body.style.overflow="hidden";function U(){document.fullscreenElement||g()}return document.addEventListener("fullscreenchange",U),()=>{var C;document.removeEventListener("fullscreenchange",U),L.inert=k,document.body.style.overflow=G,(C=d.current)!=null&&C.isConnected&&d.current.focus({preventScroll:!0})}},[t,g]),ge.useEffect(()=>{let L=!1;const k=X=>X.code==="Space"||X.key===" ",G=X=>{X.preventDefault(),X.stopImmediatePropagation()};function U(X){if(X.key==="Escape"){f.current?(G(X),g()):h.current!==null&&(G(X),M());return}if(k(X)){if(L||X.repeat){(L||f.current)&&G(X);return}!f.current&&!AR(X)||(G(X),L=!0,f.current?x():E("space"))}}function C(X){!k(X)||!L||(G(X),L=!1,h.current==="space"&&(document.hidden||document.querySelector('dialog[open], [aria-modal="true"]')?M():R("space")))}const B=()=>{L=!1,M()},K=()=>{document.hidden&&B()};return window.addEventListener("keydown",U,!0),window.addEventListener("keyup",C,!0),window.addEventListener("blur",B),document.addEventListener("visibilitychange",K),()=>{window.removeEventListener("keydown",U,!0),window.removeEventListener("keyup",C,!0),window.removeEventListener("blur",B),document.removeEventListener("visibilitychange",K)}},[E,M,R,x,g]);const D=RR(a),A=r==="stopped";function w(L){!L.isPrimary||L.button!==0||(L.currentTarget.setPointerCapture(L.pointerId),E(L.pointerId))}const O=L=>{h.current===L.pointerId&&M()};return S.createElement(S.Fragment,null,S.createElement("section",{ref:c,className:"solve-timer","data-phase":r,"aria-label":"复原计时器"},S.createElement("div",{className:"solve-timer-info"},S.createElement("div",{className:"solve-timer-label"},S.createElement(Um,{size:15}),S.createElement("h3",null,"复原计时")),S.createElement("span",{className:"solve-timer-state",role:"status"},MR[r],A&&S.createElement("span",{className:"solve-timer-sr"},"，用时 ",D))),S.createElement("span",{className:"solve-timer-time",role:"timer","aria-label":"复原用时","aria-live":"off"},D),S.createElement("div",{className:"solve-timer-control"},S.createElement("button",{type:"button",className:"command","data-timer-space":!0,disabled:A,onPointerDown:w,onPointerUp:L=>R(L.pointerId),onPointerCancel:O,onLostPointerCapture:O,onClick:L=>{L.detail===0&&m.current===null&&h.current===null&&(E("activate"),R("activate"))}},A?S.createElement(pi,{size:14}):S.createElement(cc,{size:14}),A?"计时结束":r==="armed"?"松开开始":"按住准备"),!A&&S.createElement("small",{className:"solve-timer-hint"},"按住空格，松开开始"))),t&&Kg.createPortal(S.createElement("div",{ref:f,className:"timer-stage","data-phase":r,style:_.current,role:"dialog","aria-modal":"true","aria-label":"全屏复原计时",tabIndex:-1},S.createElement("div",{className:"timer-stage-header"},S.createElement("span",{className:"timer-stage-title"},S.createElement(Um,{size:19}),"复原计时"),S.createElement("button",{type:"button",className:"timer-stage-exit",onClick:g},S.createElement(Ay,{size:16}),A?"返回":"停止并返回")),S.createElement("div",{className:"timer-stage-body"},CR,S.createElement("div",{className:"timer-stage-readout"},S.createElement("div",{className:"timer-stage-status",role:"status"},S.createElement("i",null),A?"本次用时":"计时中"),S.createElement("div",{className:"timer-stage-time",role:"timer","aria-label":"复原用时","aria-live":"off"},S.createElement("span",{className:"timer-whole"},D.slice(0,-3)),S.createElement("span",{className:"timer-fraction"},D.slice(-3))),S.createElement("div",{className:"timer-stage-hint"},A?"计时结束":S.createElement(S.Fragment,null,"按 ",S.createElement("kbd",null,"空格")," 停止计时")),S.createElement("button",{type:"button",className:"timer-stage-action",onPointerDown:L=>{L.isPrimary&&L.button===0&&x()},onClick:x,disabled:A},A?S.createElement(pi,{size:15}):S.createElement(Oy,{size:14})," ",A?"已停止":"停止计时")))),document.body))}const bR=r=>{const e=[...cn].map((s,a)=>r[a*9+4]);if(new Set(e).size!==6)throw new Error("六个面的中心颜色应各不相同");const t=Object.fromEntries(e.map((s,a)=>[s,cn[a]]));return[...r].map(s=>t[s]||"?").join("")},Jg=[{id:"optimal",name:"最少步",icon:v0,detail:"单面转动 90° 或 180° 均计 1 步（HTM）"},{id:"cfop",name:"CFOP 公式",icon:fo,detail:"底层十字 → 四组 F2L → OLL → PLL"}];function yv({mode:r,select:e}){return S.createElement("div",{className:"solver-method"},S.createElement("div",{className:"method-switch",role:"group","aria-label":"求解模式"},Jg.map(({id:t,name:s,icon:a})=>S.createElement("button",{key:t,type:"button","aria-pressed":t===r,onClick:()=>e(t)},S.createElement(a,{size:16}),s))),S.createElement("span",null,Jg.find(t=>t.id===r).detail))}function xv({progress:r,onCancel:e}){const[t,s]=ge.useState(0);return ge.useEffect(()=>{const a=Date.now(),l=setInterval(()=>s(Math.floor((Date.now()-a)/1e3)),1e3);return()=>clearInterval(l)},[]),S.createElement("div",{className:"solve-search"},S.createElement("div",{className:"search-progress"},S.createElement("span",{role:"status"},r||"正在计算解法…"),S.createElement("time",null,Math.floor(t/60),":",String(t%60).padStart(2,"0"))),S.createElement("button",{className:"command",onClick:e},S.createElement(Ud,{size:13}),"取消计算"))}function Ev(r,e){const[t,s]=ge.useState(null),[a,l]=ge.useState(e),[c,f]=ge.useState(""),[d,h]=ge.useState(!1),[m,y]=ge.useState(null),_=ge.useRef(null),E=ge.useRef(new Map);ge.useEffect(()=>()=>{var A;return(A=_.current)==null?void 0:A.abort()},[]);function M(){var A;(A=_.current)==null||A.abort(),_.current=null,f(""),h(!1)}function R(A){M(),E.current.clear(),s(null),y(A?{message:A}:null)}function x(A,w=!1){if(A===a)return;const O=w||!!t||d||E.current.has(A);M(),l(A),y(null),s(null),O&&g(A)}async function g(A=a){M();const w=new AbortController;_.current=w,h(!0),y(null);try{const O=[...r].filter(k=>cn.includes(k)).length;for(const k of cn){const G=[...r].filter(U=>U===k).length;if(G!==9&&O===54)throw new Error(Xi[k].name+"色有 "+G+" 个色块，应为 9 个")}const L=E.current.get(A)??await Jy(bR(r),A,{signal:w.signal,onProgress:k=>{w.signal.aborted||f(typeof k=="string"?k:k.message)}});if(w.signal.aborted)return;E.current.set(A,L),L.tokens.length?s(L):y({message:A==="optimal"?"魔方已复原，最少 0 步。":"魔方已复原，各阶段均已完成。"})}catch(O){w.signal.aborted||y({error:!0,message:O.message})}finally{_.current===w&&(_.current=null,h(!1))}}function D(){s(null),y(null)}return{solution:t,mode:a,progress:c,busy:d,notice:m,cancel:M,invalidate:R,chooseMode:x,resolve:g,edit:D}}function PR({facelets:r,initialMode:e,onReturn:t,onCancel:s}){const a=Ev(r,e);return ge.useEffect(()=>{a.resolve(e)},[r,e]),S.createElement(S.Fragment,null,S.createElement(yv,{mode:a.mode,select:l=>a.chooseMode(l,!0)}),a.solution?S.createElement(vv,{key:a.mode,start:r,mode:a.mode,result:a.solution,onEdit:s,onApply:t}):S.createElement("section",{className:"workbench solver-bench","aria-label":"练习局面求解"},S.createElement(fa,{facelets:r}),S.createElement("div",{className:"tool-detail solver-detail"},S.createElement("div",{className:"solver-section-heading"},S.createElement("h2",null,a.mode==="cfop"?"CFOP 分阶段解法":"最少步解法")),a.busy&&S.createElement(xv,{progress:a.progress,onCancel:s}),a.notice&&S.createElement("div",{className:"notice solver-notice "+(a.notice.error?"error":""),role:a.notice.error?"alert":"status"},a.notice.error?S.createElement(d0,{size:15}):S.createElement(pi,{size:15}),S.createElement("span",null,a.notice.message)),!a.busy&&S.createElement("button",{className:"command",onClick:s},S.createElement(ic,{size:15}),"返回自由练习"))))}function UR(){const[r,e]=ge.useState(Tr),[t,s]=ge.useState("U"),[a,l]=ge.useState(!1),[c,f]=ge.useState(!1),[d,h]=ge.useState(null),[m,y]=ge.useState(0),{solution:_,mode:E,progress:M,busy:R,notice:x,cancel:g,invalidate:D,chooseMode:A,resolve:w,edit:O}=Ev(r,"cfop"),L=[...cn].map((K,X)=>r[X*9+4]),k=[...r].filter(K=>cn.includes(K)).length,G=L.map(K=>K.repeat(9)).join("");function U(K,X){y(0),D(X),e(K)}function C(K){K%9===4||r[K]===t||U(r.slice(0,K)+t+r.slice(K+1))}function B(){const K=T0(),X=w0(G,K);h({tokens:K,state:X}),D(),e(X),y(ne=>ne+1)}return S.createElement(S.Fragment,null,S.createElement(yv,{mode:E,select:A}),d&&S.createElement(Cd,{tokens:d.tokens,label:d.state===r?"打乱公式":"上次打乱公式",origin:"从已复原局面起"}),_?S.createElement(vv,{key:E,start:r,mode:E,result:_,onEdit:O}):S.createElement("section",{className:"workbench solver-bench","aria-label":"魔方状态录入"},S.createElement(fa,{facelets:r,onSticker:C}),S.createElement("div",{className:"tool-detail solver-detail"},S.createElement("div",{className:"solver-section-heading"},S.createElement("h2",null,"颜色录入"),S.createElement("span",{className:"solver-fill-count"},k,S.createElement("i",null," / 54"))),S.createElement("div",{className:"tool-section solver-paint"},S.createElement("div",{className:"solver-palette-heading"},S.createElement("h3",null,S.createElement(by,{size:15}),"调色盘"),S.createElement("button",{type:"button",onClick:()=>f(!c),"aria-expanded":c,title:"设置六个面的中心颜色"},S.createElement(_0,{size:13}),"中心配色")),c&&S.createElement("div",{className:"solver-centers"},[...cn].map((K,X)=>S.createElement("label",{key:K},Cr[K],S.createElement("select",{value:L[X],"aria-label":Cr[K]+"中心颜色",onChange:ne=>{const ue=L[X],q=ne.target.value;U([...r].map(ae=>ae===ue?q:ae===q?ue:ae).join(""))}},[...cn].map(ne=>S.createElement("option",{value:ne,key:ne},Xi[ne].name)))))),S.createElement("div",{className:"solver-swatches","aria-label":"贴纸颜色"},[...cn].map(K=>{const X=[...r].filter(ne=>ne===K).length;return S.createElement("button",{type:"button",className:"solver-swatch"+(t===K?" active":""),key:K,"aria-label":Xi[K].name+"色，"+X+" 格","aria-pressed":t===K,onClick:()=>s(K),title:Xi[K].name+"色"},S.createElement("span",{className:"solver-ink",style:{background:ho[K]}},t===K&&S.createElement(pi,{size:13,strokeWidth:3})),S.createElement("span",null,Xi[K].name),S.createElement("small",null,X))}))),S.createElement("div",{className:"tool-section solver-tools"},S.createElement("h3",null,"状态工具"),S.createElement("div",{className:"tool-row"},S.createElement("button",{className:"command","data-timer-space":!0,onClick:B},S.createElement(Pd,{size:15}),"随机打乱"),S.createElement("button",{className:"command",onClick:()=>{g(),l(!0)}},S.createElement(c0,{size:15}),"扫描录入"),S.createElement("button",{className:"command",onClick:()=>U([...r].map((K,X)=>X%9===4?K:"?").join(""))},S.createElement(py,{size:15}),"清空"),S.createElement("button",{className:"command",onClick:()=>U(G)},S.createElement(uc,{size:15}),"重置"))),m>0&&S.createElement(_v,{key:m}),S.createElement("button",{type:"button",className:"command primary solver-submit",onClick:()=>{y(0),w()},disabled:R},R?S.createElement(Ty,{size:16,className:"solver-spinner"}):S.createElement(ky,{size:16}),R?"正在计算解法":"开始求解"),R&&S.createElement(xv,{progress:M,onCancel:g}),x&&S.createElement("div",{className:"notice solver-notice"+(x.error?" error":""),role:x.error?"alert":"status"},x.error?S.createElement(d0,{size:15}):S.createElement(pi,{size:15}),S.createElement("span",null,x.message)))),a&&S.createElement(xR,{onClose:()=>l(!1),onApply:K=>{l(!1),U(K,"六个面已录入，可核对色块后求解。")}}))}const LR=[["","顺时针",Ny],["'","逆时针",uc],["2","180°",p0]];function Ff(r,e,t,s){const a=r.frames.slice(0,r.target+1);for(const c of e)a.push({facelets:Id(a.at(-1).facelets,c),token:c,shuffleBatch:s});const l=a.length-1;return{frames:a,target:l,index:t?r.index:l}}function NR(r,e){const t=[];let s=0;for(let a=1;a<=e;a++){const l=r[a];if(l.shuffleBatch){const c=t.at(-1);(c==null?void 0:c.tokens)===l.shuffleBatch?c.end=a:t.push({tokens:l.shuffleBatch,start:a-1,end:a,lastSolved:s})}l.facelets===Tr&&(s=a)}return t}function Qg({record:r,frames:e,heading:t}){const[s,a]=ge.useState(!1),{tokens:l,start:c,end:f,lastSolved:d}=r,h=e[c].facelets===Tr,m=f-c,y="起点 · "+(h?"标准复原局面":"打乱前局面"),_=m<l.length?" · 已采用前 "+m+" / "+l.length+" 步":"";return S.createElement("div",{className:"practice-shuffle-entry"},S.createElement(Cd,{tokens:l,label:t+"公式",origin:y+_}),!h&&S.createElement("details",{className:"practice-replay",onToggle:E=>a(E.currentTarget.open)},S.createElement("summary",null,"从标准复原局面重现"),s&&S.createElement(Cd,{label:"完整复现公式",tokens:[...e.slice(d+1,c+1).map(E=>E.token),...l]})))}function DR({start:r,tokens:e,onReturn:t}){var l;const s=Jd(r,e);ge.useEffect(()=>{s.toggle()},[]);const a=((l=s.motion)==null?void 0:l.to)??s.step;return S.createElement(S.Fragment,null,S.createElement(fa,{facelets:s.facelets,motion:s.motion,player:s}),S.createElement("div",{className:"tool-detail practice-detail"},S.createElement("button",{className:"practice-back",onClick:()=>t(e.slice(0,a))},S.createElement(ic,{size:15}),"继续手动练习"),S.createElement("h2",null,"自定义公式"),S.createElement("div",{className:"notation-label"},S.createElement("span",null,S.createElement(fo,{size:14}),"转动公式")),S.createElement("div",{className:"practice-sequence"},S.createElement(eh,{p:s})),S.createElement(Qd,{p:s})))}function IR(){const[r,e]=ge.useState(()=>({frames:[{facelets:Tr}],index:0,target:0})),[t,s]=ge.useState(""),[a,l]=ge.useState(""),[c,f]=ge.useState(""),[d,h]=ge.useState(null),[m,y]=ge.useState(null),[_,E]=ge.useState(0),[M,R]=ge.useState(!1),{frames:x,index:g,target:D}=r,A=ge.useMemo(()=>NR(x,g),[x,g]),w=A.at(-1),O=x[g].facelets,L=Math.sign(D-g),k=L>0?x[g+1].token:L<0?x[g].token:null,G=ge.useMemo(()=>k?{token:L>0?k:Dd(k),id:(g+1)*L,duration:k.endsWith("2")?425:315}:null,[L,g,k]);ge.useEffect(()=>{if(!L)return;const q=setTimeout(()=>e(ae=>({...ae,index:ae.index+L})),G?G.duration+20:0);return()=>clearTimeout(q)},[L,g,G]);function U(q){const ae=q+t;e(V=>Ff(V,[ae],!0))}function C(){const q=T0();e(ae=>Ff(ae,q,!1,q)),E(ae=>ae+1)}function B(){E(0),e(q=>{const ae=q.frames.slice(0,q.index+1);return ae.push({facelets:Tr,label:"复原"}),{frames:ae,index:ae.length-1,target:ae.length-1}})}function K(q){if(q.preventDefault(),!L)try{const ae=Nd(a);if(!ae.length)throw new Error("请输入公式");f(""),E(0),h({start:O,tokens:ae})}catch(ae){f(ae.message)}}function X(q){q.length&&e(ae=>Ff(ae,q,!1)),h(null),y(null)}function ne(q){E(0),y(q)}const ue=x.slice(Math.max(1,g-11),g+1);return m?S.createElement(PR,{facelets:O,initialMode:m,onReturn:X,onCancel:()=>y(null)}):S.createElement(S.Fragment,null,S.createElement("section",{className:"workbench practice-workbench","aria-label":"自由练习"},d?S.createElement(DR,{...d,onReturn:X}):S.createElement(S.Fragment,null,S.createElement(fa,{facelets:O,motion:G}),S.createElement("div",{className:"tool-detail practice-detail"},S.createElement("div",{className:"tool-row practice-heading"},S.createElement("h2",null,"转动控制"),S.createElement("div",{className:"practice-history-controls"},S.createElement(Jt,{icon:zy,label:"撤销转动","data-timer-space":!0,disabled:!!L||!g,onClick:()=>e(q=>({...q,target:q.index-1}))}),S.createElement(Jt,{icon:Uy,label:"重做转动","data-timer-space":!0,disabled:!!L||g===x.length-1,onClick:()=>e(q=>({...q,target:q.index+1}))}))),S.createElement("div",{className:"practice-directions",role:"group","aria-label":"转动方向"},LR.map(([q,ae,V])=>S.createElement("button",{key:q,type:"button","data-timer-space":!0,"aria-pressed":q===t,onClick:()=>s(q)},S.createElement(V,{size:14}),ae))),S.createElement("div",{className:"turn-pad practice-pad"},[...cn].map(q=>S.createElement("button",{key:q,"data-timer-space":!0,onClick:()=>U(q),disabled:L<0,title:Cr[q]+" · "+Qs(q+t),"aria-label":"转动 "+q+t},S.createElement("i",{style:{backgroundColor:ho[O[cn.indexOf(q)*9+4]]}}),S.createElement("b",null,Qs(q+t)),S.createElement("span",null,Cr[q])))),S.createElement("div",{className:"tool-row practice-commands"},S.createElement("button",{className:"command","data-timer-space":!0,disabled:!!L,onClick:C},S.createElement(Pd,{size:15}),"随机打乱"),S.createElement("button",{className:"command",disabled:!!L||O===Tr,onClick:B},S.createElement(uc,{size:15}),"复原")),_>0&&S.createElement(_v,{key:_}),S.createElement("div",{className:"tool-row practice-commands practice-solvers",role:"group","aria-label":"求解当前局面"},S.createElement("button",{className:"command",disabled:!!L,onClick:()=>ne("cfop")},S.createElement(fo,{size:15}),"CFOP 求解"),S.createElement("button",{className:"command",disabled:!!L,onClick:()=>ne("optimal")},S.createElement(v0,{size:15}),"最少步求解")),S.createElement("form",{className:"tool-section practice-form",onSubmit:K},S.createElement("label",{htmlFor:"practice-formula"},"自定义公式"),S.createElement("div",{className:"practice-input-row"},S.createElement("input",{id:"practice-formula",value:a,onChange:q=>{l(q.target.value),f("")},placeholder:"R U R′ U′",autoComplete:"off",spellCheck:!1,"aria-invalid":!!c,"aria-describedby":c?"practice-error":void 0}),S.createElement("button",{className:"command primary",disabled:!!L||!a.trim(),type:"submit",title:"演示公式"},S.createElement(cc,{size:14}),"演示")),c&&S.createElement("div",{className:"notice practice-error",role:"alert",id:"practice-error"},c))))),!d&&w&&S.createElement("section",{className:"practice-shuffles","aria-label":"打乱公式记录"},S.createElement(Qg,{key:w.start,record:w,frames:x,heading:w.end===g&&w.end-w.start===w.tokens.length?"本次打乱":"上次打乱"}),A.length>1&&S.createElement("details",{className:"practice-earlier",onToggle:q=>R(q.currentTarget.open)},S.createElement("summary",null,"更早的打乱（",A.length-1,"）"),M&&A.slice(0,-1).reverse().map((q,ae)=>S.createElement(Qg,{key:q.start,record:q,frames:x,heading:"第 "+(A.length-1-ae)+" 次打乱"})))),!d&&S.createElement("section",{className:"practice-history","aria-label":"转动记录"},S.createElement("h3",null,S.createElement(yy,{size:16}),"转动记录"),S.createElement("div",{className:"practice-trail"},!ue.length&&S.createElement("span",{className:"practice-empty"},"暂无转动"),g>ue.length&&S.createElement("span",{className:"practice-empty"},"…"),ue.map(({token:q,label:ae},V)=>S.createElement("span",{key:g-ue.length+V,className:"practice-trail-token"},q?Qs(q):ae)))))}const e0="oll-27",Sv=Object.fromEntries(Mi.map(r=>[r.id,w0(Tr,$y(r.alg))])),FR=Object.fromEntries(fc.map(r=>[r.key,Mi.filter(e=>e.stage===r.key).length])),t0=[27,26,21,22,23,24,25],kR={Cross:"底层十字 · 将四个底棱归位，并对齐侧面中心色。",F2L:"前两层 · 将角块与棱块配对，一起送入对应槽位。",OLL:"顶层定向 · 将顶面色块调整为同一颜色。",PLL:"顶层排列 · 交换顶层块的位置，完成还原。"},OR=[...Mi].sort((r,e)=>{if(r.stage!=="OLL"||e.stage!=="OLL")return 0;const t=s=>t0.includes(s)?t0.indexOf(s):10+s;return t(r.number)-t(e.number)}),lc=[{id:"studio",label:"公式工作台",icon:fo},{id:"solver",label:"魔方求解器",icon:kf},{id:"practice",label:"自由练习",icon:vy},{id:"favorites",label:"我的收藏",icon:rc}],zR=[{id:"notation",label:"转动记号",icon:dy},{id:"sources",label:"参考资料",icon:My}];function BR(r){try{const e=JSON.parse(localStorage.getItem("cubelab."+r)||"[]");return Array.isArray(e)?e.filter(t=>Mi.some(s=>s.id===t)):[]}catch{return[]}}function n0(r){const[e,t]=ge.useState(()=>BR(r));return ge.useEffect(()=>{try{localStorage.setItem("cubelab."+r,JSON.stringify(e))}catch{}},[e,r]),[e,t]}function VR(){return S.createElement("div",{className:"brand"},S.createElement("span",{className:"brand-mark"},S.createElement("svg",{viewBox:"0 0 35 38",width:"30",height:"32","aria-hidden":"true"},S.createElement("g",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.9"},S.createElement("path",{d:"m17.5 2.8 14 7.8v16.2l-14 8-14-8V10.6z M3.5 10.6l14 8.3 14-8.3 M17.5 18.9v15.9"}),S.createElement("path",{d:"m10.5 6.8 14 8v8.1l-7 4-7-4v-8.2"})))),S.createElement("strong",null,"Cube",S.createElement("span",null,"Lab")))}function HR({page:r,navigate:e,showModal:t,favorites:s,done:a,mobile:l,close:c}){const f=(d,h,m=!1,y=null)=>S.createElement("button",{key:d.id,className:"nav-link "+(m?"active":""),title:d.label,"aria-label":d.label,"aria-current":m?"page":void 0,onClick:h},S.createElement(d.icon,{size:18,strokeWidth:1.7}),S.createElement("span",null,d.label),y);return S.createElement(S.Fragment,null,l&&S.createElement("div",{onClick:c,className:"mobile-shade"}),S.createElement("aside",{className:"sidebar "+(l?"drawer-open":"")},S.createElement("div",{className:"brand-line"},S.createElement(VR,null),S.createElement(Jt,{icon:Py,label:"关闭导航",className:"drawer-close",onClick:c})),S.createElement("nav",null,S.createElement("div",{className:"nav-group-label"},"学习空间"),lc.slice(0,3).map(d=>f(d,()=>e(d.id),r===d.id)),f(lc[3],()=>e("favorites"),r==="favorites",s.length>0?S.createElement("small",null,s.length):null),S.createElement("div",{className:"nav-divider"}),S.createElement("div",{className:"nav-group-label"},"学习资源"),zR.map(d=>f(d,()=>t(d.id)))),S.createElement("div",{className:"sidebar-bottom"},S.createElement("div",{className:"study-heading"},S.createElement(_y,{size:17}),S.createElement("span",null,"学习进度")),S.createElement("div",{className:"study-bar"},S.createElement("i",{style:{width:100*a.length/Mi.length+"%"}})),S.createElement("div",{className:"study-count"},"已演示 ",S.createElement("b",null,a.length),S.createElement("span",null,"/ ",Mi.length)),S.createElement("div",{className:"local-workspace"},S.createElement("i",null),"本地工作区"))))}function GR({stage:r,change:e}){return S.createElement("div",{className:"stage-tabs",role:"tablist","aria-label":"CFOP 阶段"},fc.map(t=>S.createElement("button",{role:"tab","aria-selected":r===t.key,className:"stage "+(r===t.key?"active":""),key:t.key,onClick:()=>e(t.key)},S.createElement("span",{className:"stage-glyph"},S.createElement(R0,{stage:t.key,size:35})),S.createElement("span",{className:"stage-names"},S.createElement("strong",null,t.key==="Cross"?"Cross":t.key),S.createElement("small",null,t.label)),S.createElement("span",{className:"stage-count"},FR[t.key]))))}const $a=8;function i0({stage:r,selected:e,choose:t,favoriteOnly:s,favorites:a,toggleFavorite:l,done:c}){const[f,d]=ge.useState(""),[h,m]=ge.useState(""),[y,_]=ge.useState(1),E=OR.filter(A=>s?a.includes(A.id):A.stage===r),M=[...new Set(E.map(A=>A.group))],R=E.filter(A=>(!h||A.group===h)&&[A.id,$s(A),A.name,A.nickname,A.group,A.alg].join(" ").toLowerCase().includes(f.trim().toLowerCase())),x=Math.max(1,Math.ceil(R.length/$a)),g=Math.min(y,x),D=R.slice((g-1)*$a,g*$a);return S.createElement("section",{className:"library","aria-label":s?"收藏列表":"公式库"},S.createElement("div",{className:"library-bar"},S.createElement("div",{className:"section-title"},S.createElement("span",{className:"section-cue"}),S.createElement("h2",null,s?"收藏列表":"公式库"),S.createElement("span",{className:"number-badge"},E.length)),S.createElement("div",{className:"library-tools"},S.createElement("label",{className:"search-field"},S.createElement(Pm,{size:15}),S.createElement("input",{type:"search",placeholder:"搜索公式…","aria-label":"搜索公式",value:f,onChange:A=>{d(A.target.value),_(1)}})),S.createElement("label",{className:"filter-select"},S.createElement(wy,{size:15}),S.createElement("select",{"aria-label":"按分组筛选",value:h,onChange:A=>{m(A.target.value),_(1)}},S.createElement("option",{value:""},"全部分组"),M.map(A=>S.createElement("option",{key:A},A))),S.createElement(u0,{size:12})))),S.createElement("div",{className:"case-grid"},D.map(A=>{const w=e===A.id&&!s;return S.createElement("div",{key:A.id,className:"case-card "+(w?"active":"")},S.createElement("button",{className:"case-select",onClick:()=>t(A),"aria-label":"选择 "+$s(A)+" "+A.name,"aria-pressed":w},S.createElement("div",{className:"diagram"},S.createElement(ex,{item:A,facelets:Sv[A.id]})),S.createElement("div",{className:"case-text"},S.createElement("strong",null,$s(A)),S.createElement("span",null,A.name))),S.createElement("button",{className:"card-star "+(a.includes(A.id)?"starred":""),title:a.includes(A.id)?"取消收藏":"收藏公式","aria-label":(a.includes(A.id)?"取消收藏 ":"收藏 ")+$s(A),onClick:()=>l(A.id)},S.createElement(rc,{size:13})),c.includes(A.id)&&S.createElement(pi,{className:"case-complete",size:11,"aria-label":"已演示"}))})),!D.length&&S.createElement("div",{className:"empty-state"},s&&!E.length?S.createElement(rc,{size:28}):S.createElement(Pm,{size:26}),S.createElement("strong",null,s&&!E.length?"还没有收藏的公式":"没有匹配的公式"),S.createElement("p",null,s&&!E.length?"收藏后可以在这里集中复习。":"试试其他公式名称或分组。")),!!D.length&&S.createElement("div",{className:"pagination"},S.createElement("span",null,"显示 ",(g-1)*$a+1,"–",Math.min(g*$a,R.length)," 项，共 ",R.length," 项"),S.createElement("div",null,S.createElement(Jt,{icon:f0,label:"上一页",onClick:()=>_(g-1),disabled:g<=1}),S.createElement("span",null,g," / ",x),S.createElement(Jt,{icon:bd,label:"下一页",onClick:()=>_(g+1),disabled:g>=x}))))}const WR=[["Cube Academy","OLL 顶层定向公式","https://www.cube.academy/oll-algs"],["Cube Academy","PLL 顶层排列公式","https://www.cube.academy/pll-algs"],["J Perm","CFOP 分类与公式","https://jperm.net/"],["SpeedCubeDB","F2L 案例编号与公式","https://speedcubedb.com/a/3x3/F2L"],["Rubik’s Cube Solver","三维配色与求解交互","https://rubiks-cube-solver.com/zh/"]];function XR({type:r,close:e}){const t=ge.useRef(null);ge.useEffect(()=>{const a=t.current,l=document.activeElement;return a.showModal(),()=>{var c;a.close(),(c=l==null?void 0:l.focus)==null||c.call(l)}},[]);const s=r==="sources"?"参考资料":r==="shortcuts"?"快捷键":"转动记号";return S.createElement("dialog",{ref:t,"aria-modal":"true",className:"info-dialog","aria-labelledby":"dialog-title",onCancel:e,onClick:a=>{a.target===t.current&&e()}},S.createElement("div",{className:"dialog-content"},S.createElement("header",null,S.createElement("h2",{id:"dialog-title"},s),S.createElement(Jt,{icon:Ud,label:"关闭",onClick:e})),r==="sources"?WR.map(([a,l,c])=>S.createElement("a",{key:c,className:"source-link",href:c,target:"_blank",rel:"noreferrer"},S.createElement("span",null,S.createElement("b",null,a),S.createElement("small",null,l)),S.createElement(fy,{size:16}))):r==="shortcuts"?S.createElement("div",{className:"notation-table"},[["Space","随机打乱后，按住准备，松开开始计时"],["Space","全屏计时中，按下停止"],["Space","公式回放时，播放 / 暂停"],["←","上一步"],["→","下一步"],["Esc","退出当前视图（计时中会停表）"]].map(([a,l])=>S.createElement("div",{key:l},S.createElement("kbd",null,a),S.createElement("span",null,l)))):S.createElement(S.Fragment,null,S.createElement("p",null,"正对要转动的那一面观察方向。"),S.createElement("div",{className:"notation-table"},[["R / L","右面 / 左面"],["U / D","上面 / 底面"],["F / B","前面 / 后面"],["R","右面顺时针转 90°"],["R′","右面逆时针转 90°"],["R2","右面转 180°"],["r / Rw","右侧两层一起转"],["M / E / S","中层，分别与 L、D、F 同向"],["x / y / z","整颗魔方，分别与 R、U、F 同向"]].map(([a,l])=>S.createElement("div",{key:a},S.createElement("kbd",null,a),S.createElement("span",null,l)))))))}const r0=()=>{var r;return((r=lc.find(e=>"#"+e.id===window.location.hash))==null?void 0:r.id)||"studio"};function qR(){var A;const[r,e]=ge.useState(r0),[t,s]=ge.useState(e0),[a,l]=ge.useState(""),[c,f]=ge.useState(!1),[d,h]=n0("favorites"),[m,y]=n0("completed"),_=Mi.find(w=>w.id===t),E=(A=lc.find(w=>w.id===r))==null?void 0:A.label,M=ge.useRef(null);ge.useEffect(()=>{const w=()=>{e(r0()),f(!1),window.scrollTo({top:0})};return window.addEventListener("hashchange",w),()=>window.removeEventListener("hashchange",w)},[]);function R(w){window.location.hash=w,e(w),f(!1),window.scrollTo({top:0})}function x(w){s(w.id),r==="favorites"?R("studio"):M.current&&M.current.getBoundingClientRect().top<-100&&M.current.scrollIntoView({behavior:"smooth",block:"start"})}function g(w){h(O=>O.includes(w)?O.filter(L=>L!==w):[...O,w])}const D=w=>{f(!1),l(w)};return S.createElement("div",{className:"app"},S.createElement(HR,{page:r,navigate:R,showModal:D,favorites:d,done:m,mobile:c,close:()=>f(!1)}),S.createElement("div",{className:"main-shell"},S.createElement("header",{className:"topbar"},S.createElement("div",{className:"breadcrumbs"},S.createElement(Jt,{className:"hamburger",icon:Ry,label:"打开导航",onClick:()=>f(!0)}),S.createElement(xy,{size:15}),S.createElement("span",null,"学习空间"),S.createElement(bd,{size:13}),S.createElement("strong",null,E)),S.createElement("div",{className:"top-actions"},S.createElement("span",{className:"cube-type"},S.createElement(m0,{size:14}),"三阶魔方 ",S.createElement("b",null,"3×3×3")),S.createElement("i",null),S.createElement(Jt,{icon:hy,label:"转动记号帮助",onClick:()=>D("notation")}))),S.createElement("main",null,S.createElement("div",{className:"page-heading"},S.createElement("div",null,S.createElement("h1",null,r==="studio"?"CFOP 公式工作台":E),S.createElement("p",null,r==="studio"?kR[_.stage]:r==="solver"?"录入当前配色，查看逐步还原过程。":r==="practice"?"手动转动魔方，或练习自定义公式。":"已收藏的公式与案例")),S.createElement("button",{className:"shortcut-button",onClick:()=>D("shortcuts")},S.createElement(Sy,{size:16}),"快捷键")),r==="studio"&&S.createElement(S.Fragment,null,S.createElement(GR,{stage:_.stage,change:w=>{w!==_.stage&&s((w==="OLL"?Mi.find(O=>O.id===e0):Mi.find(O=>O.stage===w)).id)}}),S.createElement("div",{ref:M},S.createElement(pR,{key:t,item:_,start:Sv[t],favored:d.includes(t),onFavorite:()=>g(t),onFinish:()=>y(w=>w.includes(t)?w:[...w,t])})),S.createElement(i0,{key:_.stage,stage:_.stage,selected:t,choose:x,favorites:d,toggleFavorite:g,done:m})),r==="favorites"&&S.createElement(i0,{favoriteOnly:!0,choose:x,favorites:d,toggleFavorite:g,done:m}),r==="solver"&&S.createElement(UR,null),r==="practice"&&S.createElement(IR,null))),a&&S.createElement(XR,{type:a,close:()=>l("")}))}async function YR(){if(location.protocol==="http:"&&location.hostname==="www.misaka-9982.com"){const a=new URL(location.href);return a.protocol="https:",location.replace(a.href),!0}if(!window.isSecureContext||window.crossOriginIsolated)return!1;const r=navigator.serviceWorker;if(!r||r.controller)return!1;const e=new URL("/cube-pages/",document.baseURI),t=new URL("pages-isolation-sw.js",e),s="cube:pages-isolation:"+e.pathname;try{if(sessionStorage.getItem(s))return!1}catch{return!1}return new Promise(a=>{let l=!1;const c=h=>{if(!l){if(l=!0,clearTimeout(d),r.removeEventListener("controllerchange",f),h)try{sessionStorage.setItem(s,"1"),location.reload()}catch{h=!1}a(h)}},f=()=>{var h;((h=r.controller)==null?void 0:h.scriptURL)===t.href&&c(!0)},d=setTimeout(()=>c(!1),2200);r.addEventListener("controllerchange",f),r.register(t.href,{scope:e.pathname}).then(f,()=>c(!1))})}function s0(){oy.createRoot(document.getElementById("root")).render(S.createElement(qR,null))}YR().then(r=>{r||s0()},s0);export{cn as F,Tr as S,qy as _,w0 as a,Xi as b,Id as c,Mi as d,Dd as e,ty as g,$y as i,Nd as p};
