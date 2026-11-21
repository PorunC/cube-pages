(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function ey(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Yu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wm;function ty(){if(wm)return xt;wm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),y=Symbol.iterator;function _(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,T={};function x(z,ne,Ue){this.props=z,this.context=ne,this.refs=T,this.updater=Ue||S}x.prototype.isReactComponent={},x.prototype.setState=function(z,ne){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ne,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function v(){}v.prototype=x.prototype;function N(z,ne,Ue){this.props=z,this.context=ne,this.refs=T,this.updater=Ue||S}var C=N.prototype=new v;C.constructor=N,M(C,x.prototype),C.isPureReactComponent=!0;var w=Array.isArray,O=Object.prototype.hasOwnProperty,I={current:null},B={key:!0,ref:!0,__self:!0,__source:!0};function q(z,ne,Ue){var ee,he={},we=null,_e=null;if(ne!=null)for(ee in ne.ref!==void 0&&(_e=ne.ref),ne.key!==void 0&&(we=""+ne.key),ne)O.call(ne,ee)&&!B.hasOwnProperty(ee)&&(he[ee]=ne[ee]);var fe=arguments.length-2;if(fe===1)he.children=Ue;else if(1<fe){for(var xe=Array(fe),De=0;De<fe;De++)xe[De]=arguments[De+2];he.children=xe}if(z&&z.defaultProps)for(ee in fe=z.defaultProps,fe)he[ee]===void 0&&(he[ee]=fe[ee]);return{$$typeof:r,type:z,key:we,ref:_e,props:he,_owner:I.current}}function U(z,ne){return{$$typeof:r,type:z.type,key:ne,ref:z.ref,props:z.props,_owner:z._owner}}function A(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function k(z){var ne={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Ue){return ne[Ue]})}var te=/\/+/g;function G(z,ne){return typeof z=="object"&&z!==null&&z.key!=null?k(""+z.key):ne.toString(36)}function Z(z,ne,Ue,ee,he){var we=typeof z;(we==="undefined"||we==="boolean")&&(z=null);var _e=!1;if(z===null)_e=!0;else switch(we){case"string":case"number":_e=!0;break;case"object":switch(z.$$typeof){case r:case e:_e=!0}}if(_e)return _e=z,he=he(_e),z=ee===""?"."+G(_e,0):ee,w(he)?(Ue="",z!=null&&(Ue=z.replace(te,"$&/")+"/"),Z(he,ne,Ue,"",function(De){return De})):he!=null&&(A(he)&&(he=U(he,Ue+(!he.key||_e&&_e.key===he.key?"":(""+he.key).replace(te,"$&/")+"/")+z)),ne.push(he)),1;if(_e=0,ee=ee===""?".":ee+":",w(z))for(var fe=0;fe<z.length;fe++){we=z[fe];var xe=ee+G(we,fe);_e+=Z(we,ne,Ue,xe,he)}else if(xe=_(z),typeof xe=="function")for(z=xe.call(z),fe=0;!(we=z.next()).done;)we=we.value,xe=ee+G(we,fe++),_e+=Z(we,ne,Ue,xe,he);else if(we==="object")throw ne=String(z),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return _e}function le(z,ne,Ue){if(z==null)return z;var ee=[],he=0;return Z(z,ee,"","",function(we){return ne.call(Ue,we,he++)}),ee}function re(z){if(z._status===-1){var ne=z._result;ne=ne(),ne.then(function(Ue){(z._status===0||z._status===-1)&&(z._status=1,z._result=Ue)},function(Ue){(z._status===0||z._status===-1)&&(z._status=2,z._result=Ue)}),z._status===-1&&(z._status=0,z._result=ne)}if(z._status===1)return z._result.default;throw z._result}var ge={current:null},V={transition:null},ue={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:V,ReactCurrentOwner:I};function ae(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:le,forEach:function(z,ne,Ue){le(z,function(){ne.apply(this,arguments)},Ue)},count:function(z){var ne=0;return le(z,function(){ne++}),ne},toArray:function(z){return le(z,function(ne){return ne})||[]},only:function(z){if(!A(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},xt.Component=x,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=N,xt.StrictMode=s,xt.Suspense=d,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,xt.act=ae,xt.cloneElement=function(z,ne,Ue){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ee=M({},z.props),he=z.key,we=z.ref,_e=z._owner;if(ne!=null){if(ne.ref!==void 0&&(we=ne.ref,_e=I.current),ne.key!==void 0&&(he=""+ne.key),z.type&&z.type.defaultProps)var fe=z.type.defaultProps;for(xe in ne)O.call(ne,xe)&&!B.hasOwnProperty(xe)&&(ee[xe]=ne[xe]===void 0&&fe!==void 0?fe[xe]:ne[xe])}var xe=arguments.length-2;if(xe===1)ee.children=Ue;else if(1<xe){fe=Array(xe);for(var De=0;De<xe;De++)fe[De]=arguments[De+2];ee.children=fe}return{$$typeof:r,type:z.type,key:he,ref:we,props:ee,_owner:_e}},xt.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},xt.createElement=q,xt.createFactory=function(z){var ne=q.bind(null,z);return ne.type=z,ne},xt.createRef=function(){return{current:null}},xt.forwardRef=function(z){return{$$typeof:f,render:z}},xt.isValidElement=A,xt.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:re}},xt.memo=function(z,ne){return{$$typeof:h,type:z,compare:ne===void 0?null:ne}},xt.startTransition=function(z){var ne=V.transition;V.transition={};try{z()}finally{V.transition=ne}},xt.unstable_act=ae,xt.useCallback=function(z,ne){return ge.current.useCallback(z,ne)},xt.useContext=function(z){return ge.current.useContext(z)},xt.useDebugValue=function(){},xt.useDeferredValue=function(z){return ge.current.useDeferredValue(z)},xt.useEffect=function(z,ne){return ge.current.useEffect(z,ne)},xt.useId=function(){return ge.current.useId()},xt.useImperativeHandle=function(z,ne,Ue){return ge.current.useImperativeHandle(z,ne,Ue)},xt.useInsertionEffect=function(z,ne){return ge.current.useInsertionEffect(z,ne)},xt.useLayoutEffect=function(z,ne){return ge.current.useLayoutEffect(z,ne)},xt.useMemo=function(z,ne){return ge.current.useMemo(z,ne)},xt.useReducer=function(z,ne,Ue){return ge.current.useReducer(z,ne,Ue)},xt.useRef=function(z){return ge.current.useRef(z)},xt.useState=function(z){return ge.current.useState(z)},xt.useSyncExternalStore=function(z,ne,Ue){return ge.current.useSyncExternalStore(z,ne,Ue)},xt.useTransition=function(){return ge.current.useTransition()},xt.version="18.3.1",xt}var Tm;function o0(){return Tm||(Tm=1,Yu.exports=ty()),Yu.exports}var Me=o0();const E=ey(Me);var El={},ju={exports:{}},Ln={},$u={exports:{}},Zu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function ny(){return Rm||(Rm=1,(function(r){function e(V,ue){var ae=V.length;V.push(ue);e:for(;0<ae;){var z=ae-1>>>1,ne=V[z];if(0<o(ne,ue))V[z]=ue,V[ae]=ne,ae=z;else break e}}function t(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var ue=V[0],ae=V.pop();if(ae!==ue){V[0]=ae;e:for(var z=0,ne=V.length,Ue=ne>>>1;z<Ue;){var ee=2*(z+1)-1,he=V[ee],we=ee+1,_e=V[we];if(0>o(he,ae))we<ne&&0>o(_e,he)?(V[z]=_e,V[we]=ae,z=we):(V[z]=he,V[ee]=ae,z=ee);else if(we<ne&&0>o(_e,ae))V[z]=_e,V[we]=ae,z=we;else break e}}return ue}function o(V,ue){var ae=V.sortIndex-ue.sortIndex;return ae!==0?ae:V.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();r.unstable_now=function(){return c.now()-f}}var d=[],h=[],m=1,y=null,_=3,S=!1,M=!1,T=!1,x=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(V){for(var ue=t(h);ue!==null;){if(ue.callback===null)s(h);else if(ue.startTime<=V)s(h),ue.sortIndex=ue.expirationTime,e(d,ue);else break;ue=t(h)}}function w(V){if(T=!1,C(V),!M)if(t(d)!==null)M=!0,re(O);else{var ue=t(h);ue!==null&&ge(w,ue.startTime-V)}}function O(V,ue){M=!1,T&&(T=!1,v(q),q=-1),S=!0;var ae=_;try{for(C(ue),y=t(d);y!==null&&(!(y.expirationTime>ue)||V&&!k());){var z=y.callback;if(typeof z=="function"){y.callback=null,_=y.priorityLevel;var ne=z(y.expirationTime<=ue);ue=r.unstable_now(),typeof ne=="function"?y.callback=ne:y===t(d)&&s(d),C(ue)}else s(d);y=t(d)}if(y!==null)var Ue=!0;else{var ee=t(h);ee!==null&&ge(w,ee.startTime-ue),Ue=!1}return Ue}finally{y=null,_=ae,S=!1}}var I=!1,B=null,q=-1,U=5,A=-1;function k(){return!(r.unstable_now()-A<U)}function te(){if(B!==null){var V=r.unstable_now();A=V;var ue=!0;try{ue=B(!0,V)}finally{ue?G():(I=!1,B=null)}}else I=!1}var G;if(typeof N=="function")G=function(){N(te)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,le=Z.port2;Z.port1.onmessage=te,G=function(){le.postMessage(null)}}else G=function(){x(te,0)};function re(V){B=V,I||(I=!0,G())}function ge(V,ue){q=x(function(){V(r.unstable_now())},ue)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(V){V.callback=null},r.unstable_continueExecution=function(){M||S||(M=!0,re(O))},r.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<V?Math.floor(1e3/V):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_getFirstCallbackNode=function(){return t(d)},r.unstable_next=function(V){switch(_){case 1:case 2:case 3:var ue=3;break;default:ue=_}var ae=_;_=ue;try{return V()}finally{_=ae}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(V,ue){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var ae=_;_=V;try{return ue()}finally{_=ae}},r.unstable_scheduleCallback=function(V,ue,ae){var z=r.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?z+ae:z):ae=z,V){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=ae+ne,V={id:m++,callback:ue,priorityLevel:V,startTime:ae,expirationTime:ne,sortIndex:-1},ae>z?(V.sortIndex=ae,e(h,V),t(d)===null&&V===t(h)&&(T?(v(q),q=-1):T=!0,ge(w,ae-z))):(V.sortIndex=ne,e(d,V),M||S||(M=!0,re(O))),V},r.unstable_shouldYield=k,r.unstable_wrapCallback=function(V){var ue=_;return function(){var ae=_;_=ue;try{return V.apply(this,arguments)}finally{_=ae}}}})(Zu)),Zu}var Am;function iy(){return Am||(Am=1,$u.exports=ny()),$u.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm;function ry(){if(Cm)return Ln;Cm=1;var r=o0(),e=iy();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},y={};function _(n){return d.call(y,n)?!0:d.call(m,n)?!1:h.test(n)?y[n]=!0:(m[n]=!0,!1)}function S(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,u){if(i===null||typeof i>"u"||S(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,u,p,g,R){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=R}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,N);x[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function C(n,i,a,u){var p=x.hasOwnProperty(i)?x[i]:null;(p!==null?p.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,u)&&(a=null),u||p===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,u=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var w=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),I=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),k=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),V=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var ae=Object.assign,z;function ne(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Ue=!1;function ee(n,i){if(!n||Ue)return"";Ue=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var u=ie}Reflect.construct(n,[],i)}else{try{i.call()}catch(ie){u=ie}n.call(i.prototype)}else{try{throw Error()}catch(ie){u=ie}n()}}catch(ie){if(ie&&u&&typeof ie.stack=="string"){for(var p=ie.stack.split(`
`),g=u.stack.split(`
`),R=p.length-1,D=g.length-1;1<=R&&0<=D&&p[R]!==g[D];)D--;for(;1<=R&&0<=D;R--,D--)if(p[R]!==g[D]){if(R!==1||D!==1)do if(R--,D--,0>D||p[R]!==g[D]){var H=`
`+p[R].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=R&&0<=D);break}}}finally{Ue=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ne(n):""}function he(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case B:return"Fragment";case I:return"Portal";case U:return"Profiler";case q:return"StrictMode";case G:return"Suspense";case Z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case k:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case le:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case re:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function fe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function xe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function De(n){var i=xe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(R){u=""+R,g.call(this,R)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(R){u=""+R},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function it(n){n._valueTracker||(n._valueTracker=De(n))}function de(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=xe(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Te(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function F(n,i){var a=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Je(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=fe(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ae(n,i){i=i.checked,i!=null&&C(n,"checked",i,!1)}function Ge(n,i){Ae(n,i);var a=fe(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?rt(n,i.type,a):i.hasOwnProperty("defaultValue")&&rt(n,i.type,fe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ne(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function rt(n,i,a){(i!=="number"||Te(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Be=Array.isArray;function L(n,i,a,u){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&u&&(n[a].defaultSelected=!0)}else{for(a=""+fe(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function b(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function J(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Be(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:fe(a)}}function pe(n,i){var a=fe(i.value),u=fe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function ye(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $e(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ie,We=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function mt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qe=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){qe.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ce[i]=Ce[n]})});function at(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+i).trim():i+"px"}function ct(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,p=at(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,p):n[a]=p}}var Ye=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(Ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ht(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Fe=null,ce=null,ve=null;function Ve(n){if(n=Co(n)){if(typeof Fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ka(i),Fe(n.stateNode,n.type,i))}}function Oe(n){ce?ve?ve.push(n):ve=[n]:ce=n}function pt(){if(ce){var n=ce,i=ve;if(ve=ce=null,Ve(n),i)for(n=0;n<i.length;n++)Ve(i[n])}}function kt(n,i){return n(i)}function jt(){}var wt=!1;function Tn(n,i,a){if(wt)return n(i,a);wt=!0;try{return kt(n,i,a)}finally{wt=!1,(ce!==null||ve!==null)&&(jt(),pt())}}function vn(n,i){var a=n.stateNode;if(a===null)return null;var u=ka(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var as=!1;if(f)try{var Zi={};Object.defineProperty(Zi,"passive",{get:function(){as=!0}}),window.addEventListener("test",Zi,Zi),window.removeEventListener("test",Zi,Zi)}catch{as=!1}function Ri(n,i,a,u,p,g,R,D,H){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(a,ie)}catch(Ee){this.onError(Ee)}}var Ai=!1,Ur=null,Lr=!1,Ki=null,va={onError:function(n){Ai=!0,Ur=n}};function ls(n,i,a,u,p,g,R,D,H){Ai=!1,Ur=null,Ri.apply(va,arguments)}function _a(n,i,a,u,p,g,R,D,H){if(ls.apply(this,arguments),Ai){if(Ai){var ie=Ur;Ai=!1,Ur=null}else throw Error(t(198));Lr||(Lr=!0,Ki=ie)}}function pi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ya(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function xa(n){if(pi(n)!==n)throw Error(t(188))}function mc(n){var i=n.alternate;if(!i){if(i=pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var p=a.return;if(p===null)break;var g=p.alternate;if(g===null){if(u=p.return,u!==null){a=u;continue}break}if(p.child===g.child){for(g=p.child;g;){if(g===a)return xa(p),n;if(g===u)return xa(p),i;g=g.sibling}throw Error(t(188))}if(a.return!==u.return)a=p,u=g;else{for(var R=!1,D=p.child;D;){if(D===a){R=!0,a=p,u=g;break}if(D===u){R=!0,u=p,a=g;break}D=D.sibling}if(!R){for(D=g.child;D;){if(D===a){R=!0,a=g,u=p;break}if(D===u){R=!0,u=g,a=p;break}D=D.sibling}if(!R)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function P(n){return n=mc(n),n!==null?j(n):null}function j(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=j(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,$=e.unstable_shouldYield,Le=e.unstable_requestPaint,be=e.unstable_now,Qe=e.unstable_getCurrentPriorityLevel,Ze=e.unstable_ImmediatePriority,ut=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,et=e.unstable_LowPriority,Et=e.unstable_IdlePriority,bt=null,St=null;function cn(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(bt,n,void 0,(n.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:At,nt=Math.log,ei=Math.LN2;function At(n){return n>>>=0,n===0?32:31-(nt(n)/ei|0)|0}var un=64,ti=4194304;function $t(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function mi(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,p=n.suspendedLanes,g=n.pingedLanes,R=a&268435455;if(R!==0){var D=R&~p;D!==0?u=$t(D):(g&=R,g!==0&&(u=$t(g)))}else R=a&~p,R!==0?u=$t(R):g!==0&&(u=$t(g));if(u===0)return 0;if(i!==0&&i!==u&&(i&p)===0&&(p=u&-u,g=i&-i,p>=g||p===16&&(g&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-gt(i),p=1<<a,u|=n[a],i&=~p;return u}function Dt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vn(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,g=n.pendingLanes;0<g;){var R=31-gt(g),D=1<<R,H=p[R];H===-1?((D&a)===0||(D&u)!==0)&&(p[R]=Dt(D,i)):H<=i&&(n.expiredLanes|=D),g&=~D}}function Ci(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function _n(){var n=un;return un<<=1,(un&4194240)===0&&(un=64),n}function Hn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Rn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-gt(i),n[i]=a}function Sa(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-gt(a),g=1<<p;i[p]=0,u[p]=-1,n[p]=-1,a&=~g}}function gc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-gt(a),p=1<<u;p&i|n[u]&i&&(n[u]|=i),a&=~p}}var Ut=0;function nh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ih,vc,rh,sh,oh,_c=!1,Ea=[],Ji=null,Qi=null,er=null,fo=new Map,ho=new Map,tr=[],Ev="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ah(n,i){switch(n){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":fo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ho.delete(i.pointerId)}}function po(n,i,a,u,p,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:g,targetContainers:[p]},i!==null&&(i=Co(i),i!==null&&vc(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Mv(n,i,a,u,p){switch(i){case"focusin":return Ji=po(Ji,n,i,a,u,p),!0;case"dragenter":return Qi=po(Qi,n,i,a,u,p),!0;case"mouseover":return er=po(er,n,i,a,u,p),!0;case"pointerover":var g=p.pointerId;return fo.set(g,po(fo.get(g)||null,n,i,a,u,p)),!0;case"gotpointercapture":return g=p.pointerId,ho.set(g,po(ho.get(g)||null,n,i,a,u,p)),!0}return!1}function lh(n){var i=Nr(n.target);if(i!==null){var a=pi(i);if(a!==null){if(i=a.tag,i===13){if(i=ya(a),i!==null){n.blockedOn=i,oh(n.priority,function(){rh(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ma(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=xc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Pt=u,a.target.dispatchEvent(u),Pt=null}else return i=Co(a),i!==null&&vc(i),n.blockedOn=a,!1;i.shift()}return!0}function ch(n,i,a){Ma(n)&&a.delete(i)}function wv(){_c=!1,Ji!==null&&Ma(Ji)&&(Ji=null),Qi!==null&&Ma(Qi)&&(Qi=null),er!==null&&Ma(er)&&(er=null),fo.forEach(ch),ho.forEach(ch)}function mo(n,i){n.blockedOn===i&&(n.blockedOn=null,_c||(_c=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,wv)))}function go(n){function i(p){return mo(p,n)}if(0<Ea.length){mo(Ea[0],n);for(var a=1;a<Ea.length;a++){var u=Ea[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Ji!==null&&mo(Ji,n),Qi!==null&&mo(Qi,n),er!==null&&mo(er,n),fo.forEach(i),ho.forEach(i),a=0;a<tr.length;a++)u=tr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<tr.length&&(a=tr[0],a.blockedOn===null);)lh(a),a.blockedOn===null&&tr.shift()}var cs=w.ReactCurrentBatchConfig,wa=!0;function Tv(n,i,a,u){var p=Ut,g=cs.transition;cs.transition=null;try{Ut=1,yc(n,i,a,u)}finally{Ut=p,cs.transition=g}}function Rv(n,i,a,u){var p=Ut,g=cs.transition;cs.transition=null;try{Ut=4,yc(n,i,a,u)}finally{Ut=p,cs.transition=g}}function yc(n,i,a,u){if(wa){var p=xc(n,i,a,u);if(p===null)kc(n,i,u,Ta,a),ah(n,u);else if(Mv(p,n,i,a,u))u.stopPropagation();else if(ah(n,u),i&4&&-1<Ev.indexOf(n)){for(;p!==null;){var g=Co(p);if(g!==null&&ih(g),g=xc(n,i,a,u),g===null&&kc(n,i,u,Ta,a),g===p)break;p=g}p!==null&&u.stopPropagation()}else kc(n,i,u,null,a)}}var Ta=null;function xc(n,i,a,u){if(Ta=null,n=Y(u),n=Nr(n),n!==null)if(i=pi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ya(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ta=n,null}function uh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Qe()){case Ze:return 1;case ut:return 4;case dt:case et:return 16;case Et:return 536870912;default:return 16}default:return 16}}var nr=null,Sc=null,Ra=null;function fh(){if(Ra)return Ra;var n,i=Sc,a=i.length,u,p="value"in nr?nr.value:nr.textContent,g=p.length;for(n=0;n<a&&i[n]===p[n];n++);var R=a-n;for(u=1;u<=R&&i[a-u]===p[g-u];u++);return Ra=p.slice(n,1<u?1-u:void 0)}function Aa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ca(){return!0}function dh(){return!1}function Dn(n){function i(a,u,p,g,R){this._reactName=a,this._targetInst=p,this.type=u,this.nativeEvent=g,this.target=R,this.currentTarget=null;for(var D in n)n.hasOwnProperty(D)&&(a=n[D],this[D]=a?a(g):g[D]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?Ca:dh,this.isPropagationStopped=dh,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ca)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ca)},persist:function(){},isPersistent:Ca}),i}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ec=Dn(us),vo=ae({},us,{view:0,detail:0}),Av=Dn(vo),Mc,wc,_o,ba=ae({},vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==_o&&(_o&&n.type==="mousemove"?(Mc=n.screenX-_o.screenX,wc=n.screenY-_o.screenY):wc=Mc=0,_o=n),Mc)},movementY:function(n){return"movementY"in n?n.movementY:wc}}),hh=Dn(ba),Cv=ae({},ba,{dataTransfer:0}),bv=Dn(Cv),Pv=ae({},vo,{relatedTarget:0}),Tc=Dn(Pv),Uv=ae({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),Lv=Dn(Uv),Nv=ae({},us,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Dv=Dn(Nv),Iv=ae({},us,{data:0}),ph=Dn(Iv),Fv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ov={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Ov[n])?!!i[n]:!1}function Rc(){return zv}var Bv=ae({},vo,{key:function(n){if(n.key){var i=Fv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Aa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?kv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rc,charCode:function(n){return n.type==="keypress"?Aa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Aa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Vv=Dn(Bv),Hv=ae({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),mh=Dn(Hv),Gv=ae({},vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rc}),Wv=Dn(Gv),Xv=ae({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),qv=Dn(Xv),Yv=ae({},ba,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),jv=Dn(Yv),$v=[9,13,27,32],Ac=f&&"CompositionEvent"in window,yo=null;f&&"documentMode"in document&&(yo=document.documentMode);var Zv=f&&"TextEvent"in window&&!yo,gh=f&&(!Ac||yo&&8<yo&&11>=yo),vh=" ",_h=!1;function yh(n,i){switch(n){case"keyup":return $v.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fs=!1;function Kv(n,i){switch(n){case"compositionend":return xh(i);case"keypress":return i.which!==32?null:(_h=!0,vh);case"textInput":return n=i.data,n===vh&&_h?null:n;default:return null}}function Jv(n,i){if(fs)return n==="compositionend"||!Ac&&yh(n,i)?(n=fh(),Ra=Sc=nr=null,fs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return gh&&i.locale!=="ko"?null:i.data;default:return null}}var Qv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Qv[n.type]:i==="textarea"}function Eh(n,i,a,u){Oe(u),i=Da(i,"onChange"),0<i.length&&(a=new Ec("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var xo=null,So=null;function e_(n){Bh(n,0)}function Pa(n){var i=gs(n);if(de(i))return n}function t_(n,i){if(n==="change")return i}var Mh=!1;if(f){var Cc;if(f){var bc="oninput"in document;if(!bc){var wh=document.createElement("div");wh.setAttribute("oninput","return;"),bc=typeof wh.oninput=="function"}Cc=bc}else Cc=!1;Mh=Cc&&(!document.documentMode||9<document.documentMode)}function Th(){xo&&(xo.detachEvent("onpropertychange",Rh),So=xo=null)}function Rh(n){if(n.propertyName==="value"&&Pa(So)){var i=[];Eh(i,So,n,Y(n)),Tn(e_,i)}}function n_(n,i,a){n==="focusin"?(Th(),xo=i,So=a,xo.attachEvent("onpropertychange",Rh)):n==="focusout"&&Th()}function i_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Pa(So)}function r_(n,i){if(n==="click")return Pa(i)}function s_(n,i){if(n==="input"||n==="change")return Pa(i)}function o_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ni=typeof Object.is=="function"?Object.is:o_;function Eo(n,i){if(ni(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var p=a[u];if(!d.call(i,p)||!ni(n[p],i[p]))return!1}return!0}function Ah(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ch(n,i){var a=Ah(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ah(a)}}function bh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?bh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Ph(){for(var n=window,i=Te();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Te(n.document)}return i}function Pc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function a_(n){var i=Ph(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&bh(a.ownerDocument.documentElement,a)){if(u!==null&&Pc(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,g=Math.min(u.start,p);u=u.end===void 0?g:Math.min(u.end,p),!n.extend&&g>u&&(p=u,u=g,g=p),p=Ch(a,g);var R=Ch(a,u);p&&R&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),g>u?(n.addRange(i),n.extend(R.node,R.offset)):(i.setEnd(R.node,R.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var l_=f&&"documentMode"in document&&11>=document.documentMode,ds=null,Uc=null,Mo=null,Lc=!1;function Uh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Lc||ds==null||ds!==Te(u)||(u=ds,"selectionStart"in u&&Pc(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Mo&&Eo(Mo,u)||(Mo=u,u=Da(Uc,"onSelect"),0<u.length&&(i=new Ec("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=ds)))}function Ua(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var hs={animationend:Ua("Animation","AnimationEnd"),animationiteration:Ua("Animation","AnimationIteration"),animationstart:Ua("Animation","AnimationStart"),transitionend:Ua("Transition","TransitionEnd")},Nc={},Lh={};f&&(Lh=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function La(n){if(Nc[n])return Nc[n];if(!hs[n])return n;var i=hs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Lh)return Nc[n]=i[a];return n}var Nh=La("animationend"),Dh=La("animationiteration"),Ih=La("animationstart"),Fh=La("transitionend"),kh=new Map,Oh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ir(n,i){kh.set(n,i),l(i,[n])}for(var Dc=0;Dc<Oh.length;Dc++){var Ic=Oh[Dc],c_=Ic.toLowerCase(),u_=Ic[0].toUpperCase()+Ic.slice(1);ir(c_,"on"+u_)}ir(Nh,"onAnimationEnd"),ir(Dh,"onAnimationIteration"),ir(Ih,"onAnimationStart"),ir("dblclick","onDoubleClick"),ir("focusin","onFocus"),ir("focusout","onBlur"),ir(Fh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),f_=new Set("cancel close invalid load scroll toggle".split(" ").concat(wo));function zh(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,_a(u,i,void 0,n),n.currentTarget=null}function Bh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],p=u.event;u=u.listeners;e:{var g=void 0;if(i)for(var R=u.length-1;0<=R;R--){var D=u[R],H=D.instance,ie=D.currentTarget;if(D=D.listener,H!==g&&p.isPropagationStopped())break e;zh(p,D,ie),g=H}else for(R=0;R<u.length;R++){if(D=u[R],H=D.instance,ie=D.currentTarget,D=D.listener,H!==g&&p.isPropagationStopped())break e;zh(p,D,ie),g=H}}}if(Lr)throw n=Ki,Lr=!1,Ki=null,n}function Ot(n,i){var a=i[Gc];a===void 0&&(a=i[Gc]=new Set);var u=n+"__bubble";a.has(u)||(Vh(i,n,2,!1),a.add(u))}function Fc(n,i,a){var u=0;i&&(u|=4),Vh(a,n,u,i)}var Na="_reactListening"+Math.random().toString(36).slice(2);function To(n){if(!n[Na]){n[Na]=!0,s.forEach(function(a){a!=="selectionchange"&&(f_.has(a)||Fc(a,!1,n),Fc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Na]||(i[Na]=!0,Fc("selectionchange",!1,i))}}function Vh(n,i,a,u){switch(uh(i)){case 1:var p=Tv;break;case 4:p=Rv;break;default:p=yc}a=p.bind(null,i,a,n),p=void 0,!as||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function kc(n,i,a,u,p){var g=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var R=u.tag;if(R===3||R===4){var D=u.stateNode.containerInfo;if(D===p||D.nodeType===8&&D.parentNode===p)break;if(R===4)for(R=u.return;R!==null;){var H=R.tag;if((H===3||H===4)&&(H=R.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;R=R.return}for(;D!==null;){if(R=Nr(D),R===null)return;if(H=R.tag,H===5||H===6){u=g=R;continue e}D=D.parentNode}}u=u.return}Tn(function(){var ie=g,Ee=Y(a),Re=[];e:{var Se=kh.get(n);if(Se!==void 0){var He=Ec,je=n;switch(n){case"keypress":if(Aa(a)===0)break e;case"keydown":case"keyup":He=Vv;break;case"focusin":je="focus",He=Tc;break;case"focusout":je="blur",He=Tc;break;case"beforeblur":case"afterblur":He=Tc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=hh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=bv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=Wv;break;case Nh:case Dh:case Ih:He=Lv;break;case Fh:He=qv;break;case"scroll":He=Av;break;case"wheel":He=jv;break;case"copy":case"cut":case"paste":He=Dv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=mh}var Ke=(i&4)!==0,Xt=!Ke&&n==="scroll",K=Ke?Se!==null?Se+"Capture":null:Se;Ke=[];for(var X=ie,Q;X!==null;){Q=X;var Pe=Q.stateNode;if(Q.tag===5&&Pe!==null&&(Q=Pe,K!==null&&(Pe=vn(X,K),Pe!=null&&Ke.push(Ro(X,Pe,Q)))),Xt)break;X=X.return}0<Ke.length&&(Se=new He(Se,je,null,a,Ee),Re.push({event:Se,listeners:Ke}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Se&&a!==Pt&&(je=a.relatedTarget||a.fromElement)&&(Nr(je)||je[bi]))break e;if((He||Se)&&(Se=Ee.window===Ee?Ee:(Se=Ee.ownerDocument)?Se.defaultView||Se.parentWindow:window,He?(je=a.relatedTarget||a.toElement,He=ie,je=je?Nr(je):null,je!==null&&(Xt=pi(je),je!==Xt||je.tag!==5&&je.tag!==6)&&(je=null)):(He=null,je=ie),He!==je)){if(Ke=hh,Pe="onMouseLeave",K="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=mh,Pe="onPointerLeave",K="onPointerEnter",X="pointer"),Xt=He==null?Se:gs(He),Q=je==null?Se:gs(je),Se=new Ke(Pe,X+"leave",He,a,Ee),Se.target=Xt,Se.relatedTarget=Q,Pe=null,Nr(Ee)===ie&&(Ke=new Ke(K,X+"enter",je,a,Ee),Ke.target=Q,Ke.relatedTarget=Xt,Pe=Ke),Xt=Pe,He&&je)t:{for(Ke=He,K=je,X=0,Q=Ke;Q;Q=ps(Q))X++;for(Q=0,Pe=K;Pe;Pe=ps(Pe))Q++;for(;0<X-Q;)Ke=ps(Ke),X--;for(;0<Q-X;)K=ps(K),Q--;for(;X--;){if(Ke===K||K!==null&&Ke===K.alternate)break t;Ke=ps(Ke),K=ps(K)}Ke=null}else Ke=null;He!==null&&Hh(Re,Se,He,Ke,!1),je!==null&&Xt!==null&&Hh(Re,Xt,je,Ke,!0)}}e:{if(Se=ie?gs(ie):window,He=Se.nodeName&&Se.nodeName.toLowerCase(),He==="select"||He==="input"&&Se.type==="file")var tt=t_;else if(Sh(Se))if(Mh)tt=s_;else{tt=i_;var st=n_}else(He=Se.nodeName)&&He.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(tt=r_);if(tt&&(tt=tt(n,ie))){Eh(Re,tt,a,Ee);break e}st&&st(n,Se,ie),n==="focusout"&&(st=Se._wrapperState)&&st.controlled&&Se.type==="number"&&rt(Se,"number",Se.value)}switch(st=ie?gs(ie):window,n){case"focusin":(Sh(st)||st.contentEditable==="true")&&(ds=st,Uc=ie,Mo=null);break;case"focusout":Mo=Uc=ds=null;break;case"mousedown":Lc=!0;break;case"contextmenu":case"mouseup":case"dragend":Lc=!1,Uh(Re,a,Ee);break;case"selectionchange":if(l_)break;case"keydown":case"keyup":Uh(Re,a,Ee)}var ot;if(Ac)e:{switch(n){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else fs?yh(n,a)&&(ft="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ft="onCompositionStart");ft&&(gh&&a.locale!=="ko"&&(fs||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&fs&&(ot=fh()):(nr=Ee,Sc="value"in nr?nr.value:nr.textContent,fs=!0)),st=Da(ie,ft),0<st.length&&(ft=new ph(ft,n,null,a,Ee),Re.push({event:ft,listeners:st}),ot?ft.data=ot:(ot=xh(a),ot!==null&&(ft.data=ot)))),(ot=Zv?Kv(n,a):Jv(n,a))&&(ie=Da(ie,"onBeforeInput"),0<ie.length&&(Ee=new ph("onBeforeInput","beforeinput",null,a,Ee),Re.push({event:Ee,listeners:ie}),Ee.data=ot))}Bh(Re,i)})}function Ro(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Da(n,i){for(var a=i+"Capture",u=[];n!==null;){var p=n,g=p.stateNode;p.tag===5&&g!==null&&(p=g,g=vn(n,a),g!=null&&u.unshift(Ro(n,g,p)),g=vn(n,i),g!=null&&u.push(Ro(n,g,p))),n=n.return}return u}function ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Hh(n,i,a,u,p){for(var g=i._reactName,R=[];a!==null&&a!==u;){var D=a,H=D.alternate,ie=D.stateNode;if(H!==null&&H===u)break;D.tag===5&&ie!==null&&(D=ie,p?(H=vn(a,g),H!=null&&R.unshift(Ro(a,H,D))):p||(H=vn(a,g),H!=null&&R.push(Ro(a,H,D)))),a=a.return}R.length!==0&&n.push({event:i,listeners:R})}var d_=/\r\n?/g,h_=/\u0000|\uFFFD/g;function Gh(n){return(typeof n=="string"?n:""+n).replace(d_,`
`).replace(h_,"")}function Ia(n,i,a){if(i=Gh(i),Gh(n)!==i&&a)throw Error(t(425))}function Fa(){}var Oc=null,zc=null;function Bc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Vc=typeof setTimeout=="function"?setTimeout:void 0,p_=typeof clearTimeout=="function"?clearTimeout:void 0,Wh=typeof Promise=="function"?Promise:void 0,m_=typeof queueMicrotask=="function"?queueMicrotask:typeof Wh<"u"?function(n){return Wh.resolve(null).then(n).catch(g_)}:Vc;function g_(n){setTimeout(function(){throw n})}function Hc(n,i){var a=i,u=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(u===0){n.removeChild(p),go(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=p}while(a);go(i)}function rr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Xh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ms=Math.random().toString(36).slice(2),gi="__reactFiber$"+ms,Ao="__reactProps$"+ms,bi="__reactContainer$"+ms,Gc="__reactEvents$"+ms,v_="__reactListeners$"+ms,__="__reactHandles$"+ms;function Nr(n){var i=n[gi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[bi]||a[gi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Xh(n);n!==null;){if(a=n[gi])return a;n=Xh(n)}return i}n=a,a=n.parentNode}return null}function Co(n){return n=n[gi]||n[bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ka(n){return n[Ao]||null}var Wc=[],vs=-1;function sr(n){return{current:n}}function zt(n){0>vs||(n.current=Wc[vs],Wc[vs]=null,vs--)}function Ft(n,i){vs++,Wc[vs]=n.current,n.current=i}var or={},fn=sr(or),An=sr(!1),Dr=or;function _s(n,i){var a=n.type.contextTypes;if(!a)return or;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var p={},g;for(g in a)p[g]=i[g];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Cn(n){return n=n.childContextTypes,n!=null}function Oa(){zt(An),zt(fn)}function qh(n,i,a){if(fn.current!==or)throw Error(t(168));Ft(fn,i),Ft(An,a)}function Yh(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var p in u)if(!(p in i))throw Error(t(108,_e(n)||"Unknown",p));return ae({},a,u)}function za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||or,Dr=fn.current,Ft(fn,n),Ft(An,An.current),!0}function jh(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Yh(n,i,Dr),u.__reactInternalMemoizedMergedChildContext=n,zt(An),zt(fn),Ft(fn,n)):zt(An),Ft(An,a)}var Pi=null,Ba=!1,Xc=!1;function $h(n){Pi===null?Pi=[n]:Pi.push(n)}function y_(n){Ba=!0,$h(n)}function ar(){if(!Xc&&Pi!==null){Xc=!0;var n=0,i=Ut;try{var a=Pi;for(Ut=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Pi=null,Ba=!1}catch(p){throw Pi!==null&&(Pi=Pi.slice(n+1)),se(Ze,ar),p}finally{Ut=i,Xc=!1}}return null}var ys=[],xs=0,Va=null,Ha=0,Gn=[],Wn=0,Ir=null,Ui=1,Li="";function Fr(n,i){ys[xs++]=Ha,ys[xs++]=Va,Va=n,Ha=i}function Zh(n,i,a){Gn[Wn++]=Ui,Gn[Wn++]=Li,Gn[Wn++]=Ir,Ir=n;var u=Ui;n=Li;var p=32-gt(u)-1;u&=~(1<<p),a+=1;var g=32-gt(i)+p;if(30<g){var R=p-p%5;g=(u&(1<<R)-1).toString(32),u>>=R,p-=R,Ui=1<<32-gt(i)+p|a<<p|u,Li=g+n}else Ui=1<<g|a<<p|u,Li=n}function qc(n){n.return!==null&&(Fr(n,1),Zh(n,1,0))}function Yc(n){for(;n===Va;)Va=ys[--xs],ys[xs]=null,Ha=ys[--xs],ys[xs]=null;for(;n===Ir;)Ir=Gn[--Wn],Gn[Wn]=null,Li=Gn[--Wn],Gn[Wn]=null,Ui=Gn[--Wn],Gn[Wn]=null}var In=null,Fn=null,Bt=!1,ii=null;function Kh(n,i){var a=jn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Jh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,In=n,Fn=rr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,In=n,Fn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Ir!==null?{id:Ui,overflow:Li}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=jn(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,In=n,Fn=null,!0):!1;default:return!1}}function jc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function $c(n){if(Bt){var i=Fn;if(i){var a=i;if(!Jh(n,i)){if(jc(n))throw Error(t(418));i=rr(a.nextSibling);var u=In;i&&Jh(n,i)?Kh(u,a):(n.flags=n.flags&-4097|2,Bt=!1,In=n)}}else{if(jc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,In=n}}}function Qh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;In=n}function Ga(n){if(n!==In)return!1;if(!Bt)return Qh(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Bc(n.type,n.memoizedProps)),i&&(i=Fn)){if(jc(n))throw ep(),Error(t(418));for(;i;)Kh(n,i),i=rr(i.nextSibling)}if(Qh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Fn=rr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Fn=null}}else Fn=In?rr(n.stateNode.nextSibling):null;return!0}function ep(){for(var n=Fn;n;)n=rr(n.nextSibling)}function Ss(){Fn=In=null,Bt=!1}function Zc(n){ii===null?ii=[n]:ii.push(n)}var x_=w.ReactCurrentBatchConfig;function bo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var p=u,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(R){var D=p.refs;R===null?delete D[g]:D[g]=R},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Wa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function tp(n){var i=n._init;return i(n._payload)}function np(n){function i(K,X){if(n){var Q=K.deletions;Q===null?(K.deletions=[X],K.flags|=16):Q.push(X)}}function a(K,X){if(!n)return null;for(;X!==null;)i(K,X),X=X.sibling;return null}function u(K,X){for(K=new Map;X!==null;)X.key!==null?K.set(X.key,X):K.set(X.index,X),X=X.sibling;return K}function p(K,X){return K=mr(K,X),K.index=0,K.sibling=null,K}function g(K,X,Q){return K.index=Q,n?(Q=K.alternate,Q!==null?(Q=Q.index,Q<X?(K.flags|=2,X):Q):(K.flags|=2,X)):(K.flags|=1048576,X)}function R(K){return n&&K.alternate===null&&(K.flags|=2),K}function D(K,X,Q,Pe){return X===null||X.tag!==6?(X=Vu(Q,K.mode,Pe),X.return=K,X):(X=p(X,Q),X.return=K,X)}function H(K,X,Q,Pe){var tt=Q.type;return tt===B?Ee(K,X,Q.props.children,Pe,Q.key):X!==null&&(X.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===re&&tp(tt)===X.type)?(Pe=p(X,Q.props),Pe.ref=bo(K,X,Q),Pe.return=K,Pe):(Pe=pl(Q.type,Q.key,Q.props,null,K.mode,Pe),Pe.ref=bo(K,X,Q),Pe.return=K,Pe)}function ie(K,X,Q,Pe){return X===null||X.tag!==4||X.stateNode.containerInfo!==Q.containerInfo||X.stateNode.implementation!==Q.implementation?(X=Hu(Q,K.mode,Pe),X.return=K,X):(X=p(X,Q.children||[]),X.return=K,X)}function Ee(K,X,Q,Pe,tt){return X===null||X.tag!==7?(X=Wr(Q,K.mode,Pe,tt),X.return=K,X):(X=p(X,Q),X.return=K,X)}function Re(K,X,Q){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Vu(""+X,K.mode,Q),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case O:return Q=pl(X.type,X.key,X.props,null,K.mode,Q),Q.ref=bo(K,null,X),Q.return=K,Q;case I:return X=Hu(X,K.mode,Q),X.return=K,X;case re:var Pe=X._init;return Re(K,Pe(X._payload),Q)}if(Be(X)||ue(X))return X=Wr(X,K.mode,Q,null),X.return=K,X;Wa(K,X)}return null}function Se(K,X,Q,Pe){var tt=X!==null?X.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return tt!==null?null:D(K,X,""+Q,Pe);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case O:return Q.key===tt?H(K,X,Q,Pe):null;case I:return Q.key===tt?ie(K,X,Q,Pe):null;case re:return tt=Q._init,Se(K,X,tt(Q._payload),Pe)}if(Be(Q)||ue(Q))return tt!==null?null:Ee(K,X,Q,Pe,null);Wa(K,Q)}return null}function He(K,X,Q,Pe,tt){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return K=K.get(Q)||null,D(X,K,""+Pe,tt);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case O:return K=K.get(Pe.key===null?Q:Pe.key)||null,H(X,K,Pe,tt);case I:return K=K.get(Pe.key===null?Q:Pe.key)||null,ie(X,K,Pe,tt);case re:var st=Pe._init;return He(K,X,Q,st(Pe._payload),tt)}if(Be(Pe)||ue(Pe))return K=K.get(Q)||null,Ee(X,K,Pe,tt,null);Wa(X,Pe)}return null}function je(K,X,Q,Pe){for(var tt=null,st=null,ot=X,ft=X=0,rn=null;ot!==null&&ft<Q.length;ft++){ot.index>ft?(rn=ot,ot=null):rn=ot.sibling;var Ct=Se(K,ot,Q[ft],Pe);if(Ct===null){ot===null&&(ot=rn);break}n&&ot&&Ct.alternate===null&&i(K,ot),X=g(Ct,X,ft),st===null?tt=Ct:st.sibling=Ct,st=Ct,ot=rn}if(ft===Q.length)return a(K,ot),Bt&&Fr(K,ft),tt;if(ot===null){for(;ft<Q.length;ft++)ot=Re(K,Q[ft],Pe),ot!==null&&(X=g(ot,X,ft),st===null?tt=ot:st.sibling=ot,st=ot);return Bt&&Fr(K,ft),tt}for(ot=u(K,ot);ft<Q.length;ft++)rn=He(ot,K,ft,Q[ft],Pe),rn!==null&&(n&&rn.alternate!==null&&ot.delete(rn.key===null?ft:rn.key),X=g(rn,X,ft),st===null?tt=rn:st.sibling=rn,st=rn);return n&&ot.forEach(function(gr){return i(K,gr)}),Bt&&Fr(K,ft),tt}function Ke(K,X,Q,Pe){var tt=ue(Q);if(typeof tt!="function")throw Error(t(150));if(Q=tt.call(Q),Q==null)throw Error(t(151));for(var st=tt=null,ot=X,ft=X=0,rn=null,Ct=Q.next();ot!==null&&!Ct.done;ft++,Ct=Q.next()){ot.index>ft?(rn=ot,ot=null):rn=ot.sibling;var gr=Se(K,ot,Ct.value,Pe);if(gr===null){ot===null&&(ot=rn);break}n&&ot&&gr.alternate===null&&i(K,ot),X=g(gr,X,ft),st===null?tt=gr:st.sibling=gr,st=gr,ot=rn}if(Ct.done)return a(K,ot),Bt&&Fr(K,ft),tt;if(ot===null){for(;!Ct.done;ft++,Ct=Q.next())Ct=Re(K,Ct.value,Pe),Ct!==null&&(X=g(Ct,X,ft),st===null?tt=Ct:st.sibling=Ct,st=Ct);return Bt&&Fr(K,ft),tt}for(ot=u(K,ot);!Ct.done;ft++,Ct=Q.next())Ct=He(ot,K,ft,Ct.value,Pe),Ct!==null&&(n&&Ct.alternate!==null&&ot.delete(Ct.key===null?ft:Ct.key),X=g(Ct,X,ft),st===null?tt=Ct:st.sibling=Ct,st=Ct);return n&&ot.forEach(function(Q_){return i(K,Q_)}),Bt&&Fr(K,ft),tt}function Xt(K,X,Q,Pe){if(typeof Q=="object"&&Q!==null&&Q.type===B&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case O:e:{for(var tt=Q.key,st=X;st!==null;){if(st.key===tt){if(tt=Q.type,tt===B){if(st.tag===7){a(K,st.sibling),X=p(st,Q.props.children),X.return=K,K=X;break e}}else if(st.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===re&&tp(tt)===st.type){a(K,st.sibling),X=p(st,Q.props),X.ref=bo(K,st,Q),X.return=K,K=X;break e}a(K,st);break}else i(K,st);st=st.sibling}Q.type===B?(X=Wr(Q.props.children,K.mode,Pe,Q.key),X.return=K,K=X):(Pe=pl(Q.type,Q.key,Q.props,null,K.mode,Pe),Pe.ref=bo(K,X,Q),Pe.return=K,K=Pe)}return R(K);case I:e:{for(st=Q.key;X!==null;){if(X.key===st)if(X.tag===4&&X.stateNode.containerInfo===Q.containerInfo&&X.stateNode.implementation===Q.implementation){a(K,X.sibling),X=p(X,Q.children||[]),X.return=K,K=X;break e}else{a(K,X);break}else i(K,X);X=X.sibling}X=Hu(Q,K.mode,Pe),X.return=K,K=X}return R(K);case re:return st=Q._init,Xt(K,X,st(Q._payload),Pe)}if(Be(Q))return je(K,X,Q,Pe);if(ue(Q))return Ke(K,X,Q,Pe);Wa(K,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,X!==null&&X.tag===6?(a(K,X.sibling),X=p(X,Q),X.return=K,K=X):(a(K,X),X=Vu(Q,K.mode,Pe),X.return=K,K=X),R(K)):a(K,X)}return Xt}var Es=np(!0),ip=np(!1),Xa=sr(null),qa=null,Ms=null,Kc=null;function Jc(){Kc=Ms=qa=null}function Qc(n){var i=Xa.current;zt(Xa),n._currentValue=i}function eu(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function ws(n,i){qa=n,Kc=Ms=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(bn=!0),n.firstContext=null)}function Xn(n){var i=n._currentValue;if(Kc!==n)if(n={context:n,memoizedValue:i,next:null},Ms===null){if(qa===null)throw Error(t(308));Ms=n,qa.dependencies={lanes:0,firstContext:n}}else Ms=Ms.next=n;return i}var kr=null;function tu(n){kr===null?kr=[n]:kr.push(n)}function rp(n,i,a,u){var p=i.interleaved;return p===null?(a.next=a,tu(i)):(a.next=p.next,p.next=a),i.interleaved=a,Ni(n,u)}function Ni(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var lr=!1;function nu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Di(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function cr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Tt&2)!==0){var p=u.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),u.pending=i,Ni(n,a)}return p=u.interleaved,p===null?(i.next=i,tu(u)):(i.next=p.next,p.next=i),u.interleaved=i,Ni(n,a)}function Ya(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,gc(n,a)}}function op(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var p=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var R={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?p=g=R:g=g.next=R,a=a.next}while(a!==null);g===null?p=g=i:g=g.next=i}else p=g=i;a={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:g,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ja(n,i,a,u){var p=n.updateQueue;lr=!1;var g=p.firstBaseUpdate,R=p.lastBaseUpdate,D=p.shared.pending;if(D!==null){p.shared.pending=null;var H=D,ie=H.next;H.next=null,R===null?g=ie:R.next=ie,R=H;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,D=Ee.lastBaseUpdate,D!==R&&(D===null?Ee.firstBaseUpdate=ie:D.next=ie,Ee.lastBaseUpdate=H))}if(g!==null){var Re=p.baseState;R=0,Ee=ie=H=null,D=g;do{var Se=D.lane,He=D.eventTime;if((u&Se)===Se){Ee!==null&&(Ee=Ee.next={eventTime:He,lane:0,tag:D.tag,payload:D.payload,callback:D.callback,next:null});e:{var je=n,Ke=D;switch(Se=i,He=a,Ke.tag){case 1:if(je=Ke.payload,typeof je=="function"){Re=je.call(He,Re,Se);break e}Re=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ke.payload,Se=typeof je=="function"?je.call(He,Re,Se):je,Se==null)break e;Re=ae({},Re,Se);break e;case 2:lr=!0}}D.callback!==null&&D.lane!==0&&(n.flags|=64,Se=p.effects,Se===null?p.effects=[D]:Se.push(D))}else He={eventTime:He,lane:Se,tag:D.tag,payload:D.payload,callback:D.callback,next:null},Ee===null?(ie=Ee=He,H=Re):Ee=Ee.next=He,R|=Se;if(D=D.next,D===null){if(D=p.shared.pending,D===null)break;Se=D,D=Se.next,Se.next=null,p.lastBaseUpdate=Se,p.shared.pending=null}}while(!0);if(Ee===null&&(H=Re),p.baseState=H,p.firstBaseUpdate=ie,p.lastBaseUpdate=Ee,i=p.shared.interleaved,i!==null){p=i;do R|=p.lane,p=p.next;while(p!==i)}else g===null&&(p.shared.lanes=0);Br|=R,n.lanes=R,n.memoizedState=Re}}function ap(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],p=u.callback;if(p!==null){if(u.callback=null,u=a,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var Po={},vi=sr(Po),Uo=sr(Po),Lo=sr(Po);function Or(n){if(n===Po)throw Error(t(174));return n}function iu(n,i){switch(Ft(Lo,i),Ft(Uo,n),Ft(vi,Po),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:$e(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=$e(i,n)}zt(vi),Ft(vi,i)}function Ts(){zt(vi),zt(Uo),zt(Lo)}function lp(n){Or(Lo.current);var i=Or(vi.current),a=$e(i,n.type);i!==a&&(Ft(Uo,n),Ft(vi,a))}function ru(n){Uo.current===n&&(zt(vi),zt(Uo))}var Vt=sr(0);function $a(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var su=[];function ou(){for(var n=0;n<su.length;n++)su[n]._workInProgressVersionPrimary=null;su.length=0}var Za=w.ReactCurrentDispatcher,au=w.ReactCurrentBatchConfig,zr=0,Ht=null,Zt=null,tn=null,Ka=!1,No=!1,Do=0,S_=0;function dn(){throw Error(t(321))}function lu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ni(n[a],i[a]))return!1;return!0}function cu(n,i,a,u,p,g){if(zr=g,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Za.current=n===null||n.memoizedState===null?T_:R_,n=a(u,p),No){g=0;do{if(No=!1,Do=0,25<=g)throw Error(t(301));g+=1,tn=Zt=null,i.updateQueue=null,Za.current=A_,n=a(u,p)}while(No)}if(Za.current=el,i=Zt!==null&&Zt.next!==null,zr=0,tn=Zt=Ht=null,Ka=!1,i)throw Error(t(300));return n}function uu(){var n=Do!==0;return Do=0,n}function _i(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Ht.memoizedState=tn=n:tn=tn.next=n,tn}function qn(){if(Zt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var i=tn===null?Ht.memoizedState:tn.next;if(i!==null)tn=i,Zt=n;else{if(n===null)throw Error(t(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},tn===null?Ht.memoizedState=tn=n:tn=tn.next=n}return tn}function Io(n,i){return typeof i=="function"?i(n):i}function fu(n){var i=qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=Zt,p=u.baseQueue,g=a.pending;if(g!==null){if(p!==null){var R=p.next;p.next=g.next,g.next=R}u.baseQueue=p=g,a.pending=null}if(p!==null){g=p.next,u=u.baseState;var D=R=null,H=null,ie=g;do{var Ee=ie.lane;if((zr&Ee)===Ee)H!==null&&(H=H.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),u=ie.hasEagerState?ie.eagerState:n(u,ie.action);else{var Re={lane:Ee,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};H===null?(D=H=Re,R=u):H=H.next=Re,Ht.lanes|=Ee,Br|=Ee}ie=ie.next}while(ie!==null&&ie!==g);H===null?R=u:H.next=D,ni(u,i.memoizedState)||(bn=!0),i.memoizedState=u,i.baseState=R,i.baseQueue=H,a.lastRenderedState=u}if(n=a.interleaved,n!==null){p=n;do g=p.lane,Ht.lanes|=g,Br|=g,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function du(n){var i=qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,p=a.pending,g=i.memoizedState;if(p!==null){a.pending=null;var R=p=p.next;do g=n(g,R.action),R=R.next;while(R!==p);ni(g,i.memoizedState)||(bn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,u]}function cp(){}function up(n,i){var a=Ht,u=qn(),p=i(),g=!ni(u.memoizedState,p);if(g&&(u.memoizedState=p,bn=!0),u=u.queue,hu(hp.bind(null,a,u,n),[n]),u.getSnapshot!==i||g||tn!==null&&tn.memoizedState.tag&1){if(a.flags|=2048,Fo(9,dp.bind(null,a,u,p,i),void 0,null),nn===null)throw Error(t(349));(zr&30)!==0||fp(a,i,p)}return p}function fp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function dp(n,i,a,u){i.value=a,i.getSnapshot=u,pp(i)&&mp(n)}function hp(n,i,a){return a(function(){pp(i)&&mp(n)})}function pp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ni(n,a)}catch{return!0}}function mp(n){var i=Ni(n,1);i!==null&&ai(i,n,1,-1)}function gp(n){var i=_i();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},i.queue=n,n=n.dispatch=w_.bind(null,Ht,n),[i.memoizedState,n]}function Fo(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function vp(){return qn().memoizedState}function Ja(n,i,a,u){var p=_i();Ht.flags|=n,p.memoizedState=Fo(1|i,a,void 0,u===void 0?null:u)}function Qa(n,i,a,u){var p=qn();u=u===void 0?null:u;var g=void 0;if(Zt!==null){var R=Zt.memoizedState;if(g=R.destroy,u!==null&&lu(u,R.deps)){p.memoizedState=Fo(i,a,g,u);return}}Ht.flags|=n,p.memoizedState=Fo(1|i,a,g,u)}function _p(n,i){return Ja(8390656,8,n,i)}function hu(n,i){return Qa(2048,8,n,i)}function yp(n,i){return Qa(4,2,n,i)}function xp(n,i){return Qa(4,4,n,i)}function Sp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ep(n,i,a){return a=a!=null?a.concat([n]):null,Qa(4,4,Sp.bind(null,i,n),a)}function pu(){}function Mp(n,i){var a=qn();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&lu(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function wp(n,i){var a=qn();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&lu(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function Tp(n,i,a){return(zr&21)===0?(n.baseState&&(n.baseState=!1,bn=!0),n.memoizedState=a):(ni(a,i)||(a=_n(),Ht.lanes|=a,Br|=a,n.baseState=!0),i)}function E_(n,i){var a=Ut;Ut=a!==0&&4>a?a:4,n(!0);var u=au.transition;au.transition={};try{n(!1),i()}finally{Ut=a,au.transition=u}}function Rp(){return qn().memoizedState}function M_(n,i,a){var u=hr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},Ap(n))Cp(i,a);else if(a=rp(n,i,a,u),a!==null){var p=xn();ai(a,n,u,p),bp(a,i,u)}}function w_(n,i,a){var u=hr(n),p={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ap(n))Cp(i,p);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var R=i.lastRenderedState,D=g(R,a);if(p.hasEagerState=!0,p.eagerState=D,ni(D,R)){var H=i.interleaved;H===null?(p.next=p,tu(i)):(p.next=H.next,H.next=p),i.interleaved=p;return}}catch{}finally{}a=rp(n,i,p,u),a!==null&&(p=xn(),ai(a,n,u,p),bp(a,i,u))}}function Ap(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function Cp(n,i){No=Ka=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function bp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,gc(n,a)}}var el={readContext:Xn,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useInsertionEffect:dn,useLayoutEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useMutableSource:dn,useSyncExternalStore:dn,useId:dn,unstable_isNewReconciler:!1},T_={readContext:Xn,useCallback:function(n,i){return _i().memoizedState=[n,i===void 0?null:i],n},useContext:Xn,useEffect:_p,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Ja(4194308,4,Sp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Ja(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ja(4,2,n,i)},useMemo:function(n,i){var a=_i();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=_i();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=M_.bind(null,Ht,n),[u.memoizedState,n]},useRef:function(n){var i=_i();return n={current:n},i.memoizedState=n},useState:gp,useDebugValue:pu,useDeferredValue:function(n){return _i().memoizedState=n},useTransition:function(){var n=gp(!1),i=n[0];return n=E_.bind(null,n[1]),_i().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=Ht,p=_i();if(Bt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),nn===null)throw Error(t(349));(zr&30)!==0||fp(u,i,a)}p.memoizedState=a;var g={value:a,getSnapshot:i};return p.queue=g,_p(hp.bind(null,u,g,n),[n]),u.flags|=2048,Fo(9,dp.bind(null,u,g,a,i),void 0,null),a},useId:function(){var n=_i(),i=nn.identifierPrefix;if(Bt){var a=Li,u=Ui;a=(u&~(1<<32-gt(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Do++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=S_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},R_={readContext:Xn,useCallback:Mp,useContext:Xn,useEffect:hu,useImperativeHandle:Ep,useInsertionEffect:yp,useLayoutEffect:xp,useMemo:wp,useReducer:fu,useRef:vp,useState:function(){return fu(Io)},useDebugValue:pu,useDeferredValue:function(n){var i=qn();return Tp(i,Zt.memoizedState,n)},useTransition:function(){var n=fu(Io)[0],i=qn().memoizedState;return[n,i]},useMutableSource:cp,useSyncExternalStore:up,useId:Rp,unstable_isNewReconciler:!1},A_={readContext:Xn,useCallback:Mp,useContext:Xn,useEffect:hu,useImperativeHandle:Ep,useInsertionEffect:yp,useLayoutEffect:xp,useMemo:wp,useReducer:du,useRef:vp,useState:function(){return du(Io)},useDebugValue:pu,useDeferredValue:function(n){var i=qn();return Zt===null?i.memoizedState=n:Tp(i,Zt.memoizedState,n)},useTransition:function(){var n=du(Io)[0],i=qn().memoizedState;return[n,i]},useMutableSource:cp,useSyncExternalStore:up,useId:Rp,unstable_isNewReconciler:!1};function ri(n,i){if(n&&n.defaultProps){i=ae({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function mu(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:ae({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var tl={isMounted:function(n){return(n=n._reactInternals)?pi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=xn(),p=hr(n),g=Di(u,p);g.payload=i,a!=null&&(g.callback=a),i=cr(n,g,p),i!==null&&(ai(i,n,p,u),Ya(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=xn(),p=hr(n),g=Di(u,p);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=cr(n,g,p),i!==null&&(ai(i,n,p,u),Ya(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=xn(),u=hr(n),p=Di(a,u);p.tag=2,i!=null&&(p.callback=i),i=cr(n,p,u),i!==null&&(ai(i,n,u,a),Ya(i,n,u))}};function Pp(n,i,a,u,p,g,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,g,R):i.prototype&&i.prototype.isPureReactComponent?!Eo(a,u)||!Eo(p,g):!0}function Up(n,i,a){var u=!1,p=or,g=i.contextType;return typeof g=="object"&&g!==null?g=Xn(g):(p=Cn(i)?Dr:fn.current,u=i.contextTypes,g=(u=u!=null)?_s(n,p):or),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=tl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=g),i}function Lp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&tl.enqueueReplaceState(i,i.state,null)}function gu(n,i,a,u){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},nu(n);var g=i.contextType;typeof g=="object"&&g!==null?p.context=Xn(g):(g=Cn(i)?Dr:fn.current,p.context=_s(n,g)),p.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(mu(n,i,g,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&tl.enqueueReplaceState(p,p.state,null),ja(n,a,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Rs(n,i){try{var a="",u=i;do a+=he(u),u=u.return;while(u);var p=a}catch(g){p=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:p,digest:null}}function vu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function _u(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var C_=typeof WeakMap=="function"?WeakMap:Map;function Np(n,i,a){a=Di(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){ll||(ll=!0,Nu=u),_u(n,i)},a}function Dp(n,i,a){a=Di(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=i.value;a.payload=function(){return u(p)},a.callback=function(){_u(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){_u(n,i),typeof u!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var R=i.stack;this.componentDidCatch(i.value,{componentStack:R!==null?R:""})}),a}function Ip(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new C_;var p=new Set;u.set(i,p)}else p=u.get(i),p===void 0&&(p=new Set,u.set(i,p));p.has(a)||(p.add(a),n=H_.bind(null,n,i,a),i.then(n,n))}function Fp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function kp(n,i,a,u,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Di(-1,1),i.tag=2,cr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var b_=w.ReactCurrentOwner,bn=!1;function yn(n,i,a,u){i.child=n===null?ip(i,null,a,u):Es(i,n.child,a,u)}function Op(n,i,a,u,p){a=a.render;var g=i.ref;return ws(i,p),u=cu(n,i,a,u,g,p),a=uu(),n!==null&&!bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Ii(n,i,p)):(Bt&&a&&qc(i),i.flags|=1,yn(n,i,u,p),i.child)}function zp(n,i,a,u,p){if(n===null){var g=a.type;return typeof g=="function"&&!Bu(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,Bp(n,i,g,u,p)):(n=pl(a.type,null,u,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&p)===0){var R=g.memoizedProps;if(a=a.compare,a=a!==null?a:Eo,a(R,u)&&n.ref===i.ref)return Ii(n,i,p)}return i.flags|=1,n=mr(g,u),n.ref=i.ref,n.return=i,i.child=n}function Bp(n,i,a,u,p){if(n!==null){var g=n.memoizedProps;if(Eo(g,u)&&n.ref===i.ref)if(bn=!1,i.pendingProps=u=g,(n.lanes&p)!==0)(n.flags&131072)!==0&&(bn=!0);else return i.lanes=n.lanes,Ii(n,i,p)}return yu(n,i,a,u,p)}function Vp(n,i,a){var u=i.pendingProps,p=u.children,g=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Cs,kn),kn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(Cs,kn),kn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=g!==null?g.baseLanes:a,Ft(Cs,kn),kn|=u}else g!==null?(u=g.baseLanes|a,i.memoizedState=null):u=a,Ft(Cs,kn),kn|=u;return yn(n,i,p,a),i.child}function Hp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function yu(n,i,a,u,p){var g=Cn(a)?Dr:fn.current;return g=_s(i,g),ws(i,p),a=cu(n,i,a,u,g,p),u=uu(),n!==null&&!bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Ii(n,i,p)):(Bt&&u&&qc(i),i.flags|=1,yn(n,i,a,p),i.child)}function Gp(n,i,a,u,p){if(Cn(a)){var g=!0;za(i)}else g=!1;if(ws(i,p),i.stateNode===null)il(n,i),Up(i,a,u),gu(i,a,u,p),u=!0;else if(n===null){var R=i.stateNode,D=i.memoizedProps;R.props=D;var H=R.context,ie=a.contextType;typeof ie=="object"&&ie!==null?ie=Xn(ie):(ie=Cn(a)?Dr:fn.current,ie=_s(i,ie));var Ee=a.getDerivedStateFromProps,Re=typeof Ee=="function"||typeof R.getSnapshotBeforeUpdate=="function";Re||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(D!==u||H!==ie)&&Lp(i,R,u,ie),lr=!1;var Se=i.memoizedState;R.state=Se,ja(i,u,R,p),H=i.memoizedState,D!==u||Se!==H||An.current||lr?(typeof Ee=="function"&&(mu(i,a,Ee,u),H=i.memoizedState),(D=lr||Pp(i,a,D,u,Se,H,ie))?(Re||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(i.flags|=4194308)):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=H),R.props=u,R.state=H,R.context=ie,u=D):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{R=i.stateNode,sp(n,i),D=i.memoizedProps,ie=i.type===i.elementType?D:ri(i.type,D),R.props=ie,Re=i.pendingProps,Se=R.context,H=a.contextType,typeof H=="object"&&H!==null?H=Xn(H):(H=Cn(a)?Dr:fn.current,H=_s(i,H));var He=a.getDerivedStateFromProps;(Ee=typeof He=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(D!==Re||Se!==H)&&Lp(i,R,u,H),lr=!1,Se=i.memoizedState,R.state=Se,ja(i,u,R,p);var je=i.memoizedState;D!==Re||Se!==je||An.current||lr?(typeof He=="function"&&(mu(i,a,He,u),je=i.memoizedState),(ie=lr||Pp(i,a,ie,u,Se,je,H)||!1)?(Ee||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(u,je,H),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(u,je,H)),typeof R.componentDidUpdate=="function"&&(i.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof R.componentDidUpdate!="function"||D===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=je),R.props=u,R.state=je,R.context=H,u=ie):(typeof R.componentDidUpdate!="function"||D===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),u=!1)}return xu(n,i,a,u,g,p)}function xu(n,i,a,u,p,g){Hp(n,i);var R=(i.flags&128)!==0;if(!u&&!R)return p&&jh(i,a,!1),Ii(n,i,g);u=i.stateNode,b_.current=i;var D=R&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&R?(i.child=Es(i,n.child,null,g),i.child=Es(i,null,D,g)):yn(n,i,D,g),i.memoizedState=u.state,p&&jh(i,a,!0),i.child}function Wp(n){var i=n.stateNode;i.pendingContext?qh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&qh(n,i.context,!1),iu(n,i.containerInfo)}function Xp(n,i,a,u,p){return Ss(),Zc(p),i.flags|=256,yn(n,i,a,u),i.child}var Su={dehydrated:null,treeContext:null,retryLane:0};function Eu(n){return{baseLanes:n,cachePool:null,transitions:null}}function qp(n,i,a){var u=i.pendingProps,p=Vt.current,g=!1,R=(i.flags&128)!==0,D;if((D=R)||(D=n!==null&&n.memoizedState===null?!1:(p&2)!==0),D?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Ft(Vt,p&1),n===null)return $c(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(R=u.children,n=u.fallback,g?(u=i.mode,g=i.child,R={mode:"hidden",children:R},(u&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=R):g=ml(R,u,0,null),n=Wr(n,u,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=Eu(a),i.memoizedState=Su,n):Mu(i,R));if(p=n.memoizedState,p!==null&&(D=p.dehydrated,D!==null))return P_(n,i,R,u,D,p,a);if(g){g=u.fallback,R=i.mode,p=n.child,D=p.sibling;var H={mode:"hidden",children:u.children};return(R&1)===0&&i.child!==p?(u=i.child,u.childLanes=0,u.pendingProps=H,i.deletions=null):(u=mr(p,H),u.subtreeFlags=p.subtreeFlags&14680064),D!==null?g=mr(D,g):(g=Wr(g,R,a,null),g.flags|=2),g.return=i,u.return=i,u.sibling=g,i.child=u,u=g,g=i.child,R=n.child.memoizedState,R=R===null?Eu(a):{baseLanes:R.baseLanes|a,cachePool:null,transitions:R.transitions},g.memoizedState=R,g.childLanes=n.childLanes&~a,i.memoizedState=Su,u}return g=n.child,n=g.sibling,u=mr(g,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function Mu(n,i){return i=ml({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function nl(n,i,a,u){return u!==null&&Zc(u),Es(i,n.child,null,a),n=Mu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function P_(n,i,a,u,p,g,R){if(a)return i.flags&256?(i.flags&=-257,u=vu(Error(t(422))),nl(n,i,R,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=u.fallback,p=i.mode,u=ml({mode:"visible",children:u.children},p,0,null),g=Wr(g,p,R,null),g.flags|=2,u.return=i,g.return=i,u.sibling=g,i.child=u,(i.mode&1)!==0&&Es(i,n.child,null,R),i.child.memoizedState=Eu(R),i.memoizedState=Su,g);if((i.mode&1)===0)return nl(n,i,R,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var D=u.dgst;return u=D,g=Error(t(419)),u=vu(g,u,void 0),nl(n,i,R,u)}if(D=(R&n.childLanes)!==0,bn||D){if(u=nn,u!==null){switch(R&-R){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|R))!==0?0:p,p!==0&&p!==g.retryLane&&(g.retryLane=p,Ni(n,p),ai(u,n,p,-1))}return zu(),u=vu(Error(t(421))),nl(n,i,R,u)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=G_.bind(null,n),p._reactRetry=i,null):(n=g.treeContext,Fn=rr(p.nextSibling),In=i,Bt=!0,ii=null,n!==null&&(Gn[Wn++]=Ui,Gn[Wn++]=Li,Gn[Wn++]=Ir,Ui=n.id,Li=n.overflow,Ir=i),i=Mu(i,u.children),i.flags|=4096,i)}function Yp(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),eu(n.return,i,a)}function wu(n,i,a,u,p){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:p}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=u,g.tail=a,g.tailMode=p)}function jp(n,i,a){var u=i.pendingProps,p=u.revealOrder,g=u.tail;if(yn(n,i,u.children,a),u=Vt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Yp(n,a,i);else if(n.tag===19)Yp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ft(Vt,u),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&$a(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),wu(i,!1,p,a,g);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&$a(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}wu(i,!0,a,null,g);break;case"together":wu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function il(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ii(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Br|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function U_(n,i,a){switch(i.tag){case 3:Wp(i),Ss();break;case 5:lp(i);break;case 1:Cn(i.type)&&za(i);break;case 4:iu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,p=i.memoizedProps.value;Ft(Xa,u._currentValue),u._currentValue=p;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ft(Vt,Vt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?qp(n,i,a):(Ft(Vt,Vt.current&1),n=Ii(n,i,a),n!==null?n.sibling:null);Ft(Vt,Vt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return jp(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ft(Vt,Vt.current),u)break;return null;case 22:case 23:return i.lanes=0,Vp(n,i,a)}return Ii(n,i,a)}var $p,Tu,Zp,Kp;$p=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Tu=function(){},Zp=function(n,i,a,u){var p=n.memoizedProps;if(p!==u){n=i.stateNode,Or(vi.current);var g=null;switch(a){case"input":p=F(n,p),u=F(n,u),g=[];break;case"select":p=ae({},p,{value:void 0}),u=ae({},u,{value:void 0}),g=[];break;case"textarea":p=b(n,p),u=b(n,u),g=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Fa)}yt(a,u);var R;a=null;for(ie in p)if(!u.hasOwnProperty(ie)&&p.hasOwnProperty(ie)&&p[ie]!=null)if(ie==="style"){var D=p[ie];for(R in D)D.hasOwnProperty(R)&&(a||(a={}),a[R]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(o.hasOwnProperty(ie)?g||(g=[]):(g=g||[]).push(ie,null));for(ie in u){var H=u[ie];if(D=p!=null?p[ie]:void 0,u.hasOwnProperty(ie)&&H!==D&&(H!=null||D!=null))if(ie==="style")if(D){for(R in D)!D.hasOwnProperty(R)||H&&H.hasOwnProperty(R)||(a||(a={}),a[R]="");for(R in H)H.hasOwnProperty(R)&&D[R]!==H[R]&&(a||(a={}),a[R]=H[R])}else a||(g||(g=[]),g.push(ie,a)),a=H;else ie==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,D=D?D.__html:void 0,H!=null&&D!==H&&(g=g||[]).push(ie,H)):ie==="children"?typeof H!="string"&&typeof H!="number"||(g=g||[]).push(ie,""+H):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(o.hasOwnProperty(ie)?(H!=null&&ie==="onScroll"&&Ot("scroll",n),g||D===H||(g=[])):(g=g||[]).push(ie,H))}a&&(g=g||[]).push("style",a);var ie=g;(i.updateQueue=ie)&&(i.flags|=4)}},Kp=function(n,i,a,u){a!==u&&(i.flags|=4)};function ko(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function hn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function L_(n,i,a){var u=i.pendingProps;switch(Yc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(i),null;case 1:return Cn(i.type)&&Oa(),hn(i),null;case 3:return u=i.stateNode,Ts(),zt(An),zt(fn),ou(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Ga(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(Fu(ii),ii=null))),Tu(n,i),hn(i),null;case 5:ru(i);var p=Or(Lo.current);if(a=i.type,n!==null&&i.stateNode!=null)Zp(n,i,a,u,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return hn(i),null}if(n=Or(vi.current),Ga(i)){u=i.stateNode,a=i.type;var g=i.memoizedProps;switch(u[gi]=i,u[Ao]=g,n=(i.mode&1)!==0,a){case"dialog":Ot("cancel",u),Ot("close",u);break;case"iframe":case"object":case"embed":Ot("load",u);break;case"video":case"audio":for(p=0;p<wo.length;p++)Ot(wo[p],u);break;case"source":Ot("error",u);break;case"img":case"image":case"link":Ot("error",u),Ot("load",u);break;case"details":Ot("toggle",u);break;case"input":Je(u,g),Ot("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!g.multiple},Ot("invalid",u);break;case"textarea":J(u,g),Ot("invalid",u)}yt(a,g),p=null;for(var R in g)if(g.hasOwnProperty(R)){var D=g[R];R==="children"?typeof D=="string"?u.textContent!==D&&(g.suppressHydrationWarning!==!0&&Ia(u.textContent,D,n),p=["children",D]):typeof D=="number"&&u.textContent!==""+D&&(g.suppressHydrationWarning!==!0&&Ia(u.textContent,D,n),p=["children",""+D]):o.hasOwnProperty(R)&&D!=null&&R==="onScroll"&&Ot("scroll",u)}switch(a){case"input":it(u),Ne(u,g,!0);break;case"textarea":it(u),ye(u);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(u.onclick=Fa)}u=p,i.updateQueue=u,u!==null&&(i.flags|=4)}else{R=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=R.createElement(a,{is:u.is}):(n=R.createElement(a),a==="select"&&(R=n,u.multiple?R.multiple=!0:u.size&&(R.size=u.size))):n=R.createElementNS(n,a),n[gi]=i,n[Ao]=u,$p(n,i,!1,!1),i.stateNode=n;e:{switch(R=ht(a,u),a){case"dialog":Ot("cancel",n),Ot("close",n),p=u;break;case"iframe":case"object":case"embed":Ot("load",n),p=u;break;case"video":case"audio":for(p=0;p<wo.length;p++)Ot(wo[p],n);p=u;break;case"source":Ot("error",n),p=u;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),p=u;break;case"details":Ot("toggle",n),p=u;break;case"input":Je(n,u),p=F(n,u),Ot("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=ae({},u,{value:void 0}),Ot("invalid",n);break;case"textarea":J(n,u),p=b(n,u),Ot("invalid",n);break;default:p=u}yt(a,p),D=p;for(g in D)if(D.hasOwnProperty(g)){var H=D[g];g==="style"?ct(n,H):g==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&We(n,H)):g==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&mt(n,H):typeof H=="number"&&mt(n,""+H):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?H!=null&&g==="onScroll"&&Ot("scroll",n):H!=null&&C(n,g,H,R))}switch(a){case"input":it(n),Ne(n,u,!1);break;case"textarea":it(n),ye(n);break;case"option":u.value!=null&&n.setAttribute("value",""+fe(u.value));break;case"select":n.multiple=!!u.multiple,g=u.value,g!=null?L(n,!!u.multiple,g,!1):u.defaultValue!=null&&L(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Fa)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return hn(i),null;case 6:if(n&&i.stateNode!=null)Kp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Or(Lo.current),Or(vi.current),Ga(i)){if(u=i.stateNode,a=i.memoizedProps,u[gi]=i,(g=u.nodeValue!==a)&&(n=In,n!==null))switch(n.tag){case 3:Ia(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ia(u.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[gi]=i,i.stateNode=u}return hn(i),null;case 13:if(zt(Vt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Fn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)ep(),Ss(),i.flags|=98560,g=!1;else if(g=Ga(i),u!==null&&u.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[gi]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;hn(i),g=!1}else ii!==null&&(Fu(ii),ii=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?Kt===0&&(Kt=3):zu())),i.updateQueue!==null&&(i.flags|=4),hn(i),null);case 4:return Ts(),Tu(n,i),n===null&&To(i.stateNode.containerInfo),hn(i),null;case 10:return Qc(i.type._context),hn(i),null;case 17:return Cn(i.type)&&Oa(),hn(i),null;case 19:if(zt(Vt),g=i.memoizedState,g===null)return hn(i),null;if(u=(i.flags&128)!==0,R=g.rendering,R===null)if(u)ko(g,!1);else{if(Kt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(R=$a(n),R!==null){for(i.flags|=128,ko(g,!1),u=R.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)g=a,n=u,g.flags&=14680066,R=g.alternate,R===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=R.childLanes,g.lanes=R.lanes,g.child=R.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=R.memoizedProps,g.memoizedState=R.memoizedState,g.updateQueue=R.updateQueue,g.type=R.type,n=R.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ft(Vt,Vt.current&1|2),i.child}n=n.sibling}g.tail!==null&&be()>bs&&(i.flags|=128,u=!0,ko(g,!1),i.lanes=4194304)}else{if(!u)if(n=$a(R),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ko(g,!0),g.tail===null&&g.tailMode==="hidden"&&!R.alternate&&!Bt)return hn(i),null}else 2*be()-g.renderingStartTime>bs&&a!==1073741824&&(i.flags|=128,u=!0,ko(g,!1),i.lanes=4194304);g.isBackwards?(R.sibling=i.child,i.child=R):(a=g.last,a!==null?a.sibling=R:i.child=R,g.last=R)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=be(),i.sibling=null,a=Vt.current,Ft(Vt,u?a&1|2:a&1),i):(hn(i),null);case 22:case 23:return Ou(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(kn&1073741824)!==0&&(hn(i),i.subtreeFlags&6&&(i.flags|=8192)):hn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function N_(n,i){switch(Yc(i),i.tag){case 1:return Cn(i.type)&&Oa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ts(),zt(An),zt(fn),ou(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return ru(i),null;case 13:if(zt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ss()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(Vt),null;case 4:return Ts(),null;case 10:return Qc(i.type._context),null;case 22:case 23:return Ou(),null;case 24:return null;default:return null}}var rl=!1,pn=!1,D_=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function As(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Wt(n,i,u)}else a.current=null}function Ru(n,i,a){try{a()}catch(u){Wt(n,i,u)}}var Jp=!1;function I_(n,i){if(Oc=wa,n=Ph(),Pc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var p=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var R=0,D=-1,H=-1,ie=0,Ee=0,Re=n,Se=null;t:for(;;){for(var He;Re!==a||p!==0&&Re.nodeType!==3||(D=R+p),Re!==g||u!==0&&Re.nodeType!==3||(H=R+u),Re.nodeType===3&&(R+=Re.nodeValue.length),(He=Re.firstChild)!==null;)Se=Re,Re=He;for(;;){if(Re===n)break t;if(Se===a&&++ie===p&&(D=R),Se===g&&++Ee===u&&(H=R),(He=Re.nextSibling)!==null)break;Re=Se,Se=Re.parentNode}Re=He}a=D===-1||H===-1?null:{start:D,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(zc={focusedElem:n,selectionRange:a},wa=!1,Xe=i;Xe!==null;)if(i=Xe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Xe=n;else for(;Xe!==null;){i=Xe;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ke=je.memoizedProps,Xt=je.memoizedState,K=i.stateNode,X=K.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:ri(i.type,Ke),Xt);K.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){Wt(i,i.return,Pe)}if(n=i.sibling,n!==null){n.return=i.return,Xe=n;break}Xe=i.return}return je=Jp,Jp=!1,je}function Oo(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var g=p.destroy;p.destroy=void 0,g!==void 0&&Ru(i,a,g)}p=p.next}while(p!==u)}}function sl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function Au(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Qp(n){var i=n.alternate;i!==null&&(n.alternate=null,Qp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[gi],delete i[Ao],delete i[Gc],delete i[v_],delete i[__])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function em(n){return n.tag===5||n.tag===3||n.tag===4}function tm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||em(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Cu(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Fa));else if(u!==4&&(n=n.child,n!==null))for(Cu(n,i,a),n=n.sibling;n!==null;)Cu(n,i,a),n=n.sibling}function bu(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(bu(n,i,a),n=n.sibling;n!==null;)bu(n,i,a),n=n.sibling}var an=null,si=!1;function ur(n,i,a){for(a=a.child;a!==null;)nm(n,i,a),a=a.sibling}function nm(n,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(bt,a)}catch{}switch(a.tag){case 5:pn||As(a,i);case 6:var u=an,p=si;an=null,ur(n,i,a),an=u,si=p,an!==null&&(si?(n=an,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):an.removeChild(a.stateNode));break;case 18:an!==null&&(si?(n=an,a=a.stateNode,n.nodeType===8?Hc(n.parentNode,a):n.nodeType===1&&Hc(n,a),go(n)):Hc(an,a.stateNode));break;case 4:u=an,p=si,an=a.stateNode.containerInfo,si=!0,ur(n,i,a),an=u,si=p;break;case 0:case 11:case 14:case 15:if(!pn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var g=p,R=g.destroy;g=g.tag,R!==void 0&&((g&2)!==0||(g&4)!==0)&&Ru(a,i,R),p=p.next}while(p!==u)}ur(n,i,a);break;case 1:if(!pn&&(As(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(D){Wt(a,i,D)}ur(n,i,a);break;case 21:ur(n,i,a);break;case 22:a.mode&1?(pn=(u=pn)||a.memoizedState!==null,ur(n,i,a),pn=u):ur(n,i,a);break;default:ur(n,i,a)}}function im(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new D_),i.forEach(function(u){var p=W_.bind(null,n,u);a.has(u)||(a.add(u),u.then(p,p))})}}function oi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var p=a[u];try{var g=n,R=i,D=R;e:for(;D!==null;){switch(D.tag){case 5:an=D.stateNode,si=!1;break e;case 3:an=D.stateNode.containerInfo,si=!0;break e;case 4:an=D.stateNode.containerInfo,si=!0;break e}D=D.return}if(an===null)throw Error(t(160));nm(g,R,p),an=null,si=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(ie){Wt(p,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)rm(i,n),i=i.sibling}function rm(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(oi(i,n),yi(n),u&4){try{Oo(3,n,n.return),sl(3,n)}catch(Ke){Wt(n,n.return,Ke)}try{Oo(5,n,n.return)}catch(Ke){Wt(n,n.return,Ke)}}break;case 1:oi(i,n),yi(n),u&512&&a!==null&&As(a,a.return);break;case 5:if(oi(i,n),yi(n),u&512&&a!==null&&As(a,a.return),n.flags&32){var p=n.stateNode;try{mt(p,"")}catch(Ke){Wt(n,n.return,Ke)}}if(u&4&&(p=n.stateNode,p!=null)){var g=n.memoizedProps,R=a!==null?a.memoizedProps:g,D=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{D==="input"&&g.type==="radio"&&g.name!=null&&Ae(p,g),ht(D,R);var ie=ht(D,g);for(R=0;R<H.length;R+=2){var Ee=H[R],Re=H[R+1];Ee==="style"?ct(p,Re):Ee==="dangerouslySetInnerHTML"?We(p,Re):Ee==="children"?mt(p,Re):C(p,Ee,Re,ie)}switch(D){case"input":Ge(p,g);break;case"textarea":pe(p,g);break;case"select":var Se=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!g.multiple;var He=g.value;He!=null?L(p,!!g.multiple,He,!1):Se!==!!g.multiple&&(g.defaultValue!=null?L(p,!!g.multiple,g.defaultValue,!0):L(p,!!g.multiple,g.multiple?[]:"",!1))}p[Ao]=g}catch(Ke){Wt(n,n.return,Ke)}}break;case 6:if(oi(i,n),yi(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,g=n.memoizedProps;try{p.nodeValue=g}catch(Ke){Wt(n,n.return,Ke)}}break;case 3:if(oi(i,n),yi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{go(i.containerInfo)}catch(Ke){Wt(n,n.return,Ke)}break;case 4:oi(i,n),yi(n);break;case 13:oi(i,n),yi(n),p=n.child,p.flags&8192&&(g=p.memoizedState!==null,p.stateNode.isHidden=g,!g||p.alternate!==null&&p.alternate.memoizedState!==null||(Lu=be())),u&4&&im(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(pn=(ie=pn)||Ee,oi(i,n),pn=ie):oi(i,n),yi(n),u&8192){if(ie=n.memoizedState!==null,(n.stateNode.isHidden=ie)&&!Ee&&(n.mode&1)!==0)for(Xe=n,Ee=n.child;Ee!==null;){for(Re=Xe=Ee;Xe!==null;){switch(Se=Xe,He=Se.child,Se.tag){case 0:case 11:case 14:case 15:Oo(4,Se,Se.return);break;case 1:As(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){u=Se,a=Se.return;try{i=u,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ke){Wt(u,a,Ke)}}break;case 5:As(Se,Se.return);break;case 22:if(Se.memoizedState!==null){am(Re);continue}}He!==null?(He.return=Se,Xe=He):am(Re)}Ee=Ee.sibling}e:for(Ee=null,Re=n;;){if(Re.tag===5){if(Ee===null){Ee=Re;try{p=Re.stateNode,ie?(g=p.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(D=Re.stateNode,H=Re.memoizedProps.style,R=H!=null&&H.hasOwnProperty("display")?H.display:null,D.style.display=at("display",R))}catch(Ke){Wt(n,n.return,Ke)}}}else if(Re.tag===6){if(Ee===null)try{Re.stateNode.nodeValue=ie?"":Re.memoizedProps}catch(Ke){Wt(n,n.return,Ke)}}else if((Re.tag!==22&&Re.tag!==23||Re.memoizedState===null||Re===n)&&Re.child!==null){Re.child.return=Re,Re=Re.child;continue}if(Re===n)break e;for(;Re.sibling===null;){if(Re.return===null||Re.return===n)break e;Ee===Re&&(Ee=null),Re=Re.return}Ee===Re&&(Ee=null),Re.sibling.return=Re.return,Re=Re.sibling}}break;case 19:oi(i,n),yi(n),u&4&&im(n);break;case 21:break;default:oi(i,n),yi(n)}}function yi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(em(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(mt(p,""),u.flags&=-33);var g=tm(n);bu(n,g,p);break;case 3:case 4:var R=u.stateNode.containerInfo,D=tm(n);Cu(n,D,R);break;default:throw Error(t(161))}}catch(H){Wt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function F_(n,i,a){Xe=n,sm(n)}function sm(n,i,a){for(var u=(n.mode&1)!==0;Xe!==null;){var p=Xe,g=p.child;if(p.tag===22&&u){var R=p.memoizedState!==null||rl;if(!R){var D=p.alternate,H=D!==null&&D.memoizedState!==null||pn;D=rl;var ie=pn;if(rl=R,(pn=H)&&!ie)for(Xe=p;Xe!==null;)R=Xe,H=R.child,R.tag===22&&R.memoizedState!==null?lm(p):H!==null?(H.return=R,Xe=H):lm(p);for(;g!==null;)Xe=g,sm(g),g=g.sibling;Xe=p,rl=D,pn=ie}om(n)}else(p.subtreeFlags&8772)!==0&&g!==null?(g.return=p,Xe=g):om(n)}}function om(n){for(;Xe!==null;){var i=Xe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:pn||sl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!pn)if(a===null)u.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:ri(i.type,a.memoizedProps);u.componentDidUpdate(p,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&ap(i,g,u);break;case 3:var R=i.updateQueue;if(R!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}ap(i,R,a)}break;case 5:var D=i.stateNode;if(a===null&&i.flags&4){a=D;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var Ee=ie.memoizedState;if(Ee!==null){var Re=Ee.dehydrated;Re!==null&&go(Re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}pn||i.flags&512&&Au(i)}catch(Se){Wt(i,i.return,Se)}}if(i===n){Xe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function am(n){for(;Xe!==null;){var i=Xe;if(i===n){Xe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function lm(n){for(;Xe!==null;){var i=Xe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{sl(4,i)}catch(H){Wt(i,a,H)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var p=i.return;try{u.componentDidMount()}catch(H){Wt(i,p,H)}}var g=i.return;try{Au(i)}catch(H){Wt(i,g,H)}break;case 5:var R=i.return;try{Au(i)}catch(H){Wt(i,R,H)}}}catch(H){Wt(i,i.return,H)}if(i===n){Xe=null;break}var D=i.sibling;if(D!==null){D.return=i.return,Xe=D;break}Xe=i.return}}var k_=Math.ceil,ol=w.ReactCurrentDispatcher,Pu=w.ReactCurrentOwner,Yn=w.ReactCurrentBatchConfig,Tt=0,nn=null,qt=null,ln=0,kn=0,Cs=sr(0),Kt=0,zo=null,Br=0,al=0,Uu=0,Bo=null,Pn=null,Lu=0,bs=1/0,Fi=null,ll=!1,Nu=null,fr=null,cl=!1,dr=null,ul=0,Vo=0,Du=null,fl=-1,dl=0;function xn(){return(Tt&6)!==0?be():fl!==-1?fl:fl=be()}function hr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&ln!==0?ln&-ln:x_.transition!==null?(dl===0&&(dl=_n()),dl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:uh(n.type)),n)}function ai(n,i,a,u){if(50<Vo)throw Vo=0,Du=null,Error(t(185));Rn(n,a,u),((Tt&2)===0||n!==nn)&&(n===nn&&((Tt&2)===0&&(al|=a),Kt===4&&pr(n,ln)),Un(n,u),a===1&&Tt===0&&(i.mode&1)===0&&(bs=be()+500,Ba&&ar()))}function Un(n,i){var a=n.callbackNode;Vn(n,i);var u=mi(n,n===nn?ln:0);if(u===0)a!==null&&oe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&oe(a),i===1)n.tag===0?y_(um.bind(null,n)):$h(um.bind(null,n)),m_(function(){(Tt&6)===0&&ar()}),a=null;else{switch(nh(u)){case 1:a=Ze;break;case 4:a=ut;break;case 16:a=dt;break;case 536870912:a=Et;break;default:a=dt}a=_m(a,cm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function cm(n,i){if(fl=-1,dl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ps()&&n.callbackNode!==a)return null;var u=mi(n,n===nn?ln:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=hl(n,u);else{i=u;var p=Tt;Tt|=2;var g=dm();(nn!==n||ln!==i)&&(Fi=null,bs=be()+500,Hr(n,i));do try{B_();break}catch(D){fm(n,D)}while(!0);Jc(),ol.current=g,Tt=p,qt!==null?i=0:(nn=null,ln=0,i=Kt)}if(i!==0){if(i===2&&(p=Ci(n),p!==0&&(u=p,i=Iu(n,p))),i===1)throw a=zo,Hr(n,0),pr(n,u),Un(n,be()),a;if(i===6)pr(n,u);else{if(p=n.current.alternate,(u&30)===0&&!O_(p)&&(i=hl(n,u),i===2&&(g=Ci(n),g!==0&&(u=g,i=Iu(n,g))),i===1))throw a=zo,Hr(n,0),pr(n,u),Un(n,be()),a;switch(n.finishedWork=p,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Gr(n,Pn,Fi);break;case 3:if(pr(n,u),(u&130023424)===u&&(i=Lu+500-be(),10<i)){if(mi(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){xn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Vc(Gr.bind(null,n,Pn,Fi),i);break}Gr(n,Pn,Fi);break;case 4:if(pr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,p=-1;0<u;){var R=31-gt(u);g=1<<R,R=i[R],R>p&&(p=R),u&=~g}if(u=p,u=be()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*k_(u/1960))-u,10<u){n.timeoutHandle=Vc(Gr.bind(null,n,Pn,Fi),u);break}Gr(n,Pn,Fi);break;case 5:Gr(n,Pn,Fi);break;default:throw Error(t(329))}}}return Un(n,be()),n.callbackNode===a?cm.bind(null,n):null}function Iu(n,i){var a=Bo;return n.current.memoizedState.isDehydrated&&(Hr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=Pn,Pn=a,i!==null&&Fu(i)),n}function Fu(n){Pn===null?Pn=n:Pn.push.apply(Pn,n)}function O_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var p=a[u],g=p.getSnapshot;p=p.value;try{if(!ni(g(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function pr(n,i){for(i&=~Uu,i&=~al,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-gt(i),u=1<<a;n[a]=-1,i&=~u}}function um(n){if((Tt&6)!==0)throw Error(t(327));Ps();var i=mi(n,0);if((i&1)===0)return Un(n,be()),null;var a=hl(n,i);if(n.tag!==0&&a===2){var u=Ci(n);u!==0&&(i=u,a=Iu(n,u))}if(a===1)throw a=zo,Hr(n,0),pr(n,i),Un(n,be()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Gr(n,Pn,Fi),Un(n,be()),null}function ku(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(bs=be()+500,Ba&&ar())}}function Vr(n){dr!==null&&dr.tag===0&&(Tt&6)===0&&Ps();var i=Tt;Tt|=1;var a=Yn.transition,u=Ut;try{if(Yn.transition=null,Ut=1,n)return n()}finally{Ut=u,Yn.transition=a,Tt=i,(Tt&6)===0&&ar()}}function Ou(){kn=Cs.current,zt(Cs)}function Hr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,p_(a)),qt!==null)for(a=qt.return;a!==null;){var u=a;switch(Yc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Oa();break;case 3:Ts(),zt(An),zt(fn),ou();break;case 5:ru(u);break;case 4:Ts();break;case 13:zt(Vt);break;case 19:zt(Vt);break;case 10:Qc(u.type._context);break;case 22:case 23:Ou()}a=a.return}if(nn=n,qt=n=mr(n.current,null),ln=kn=i,Kt=0,zo=null,Uu=al=Br=0,Pn=Bo=null,kr!==null){for(i=0;i<kr.length;i++)if(a=kr[i],u=a.interleaved,u!==null){a.interleaved=null;var p=u.next,g=a.pending;if(g!==null){var R=g.next;g.next=p,u.next=R}a.pending=u}kr=null}return n}function fm(n,i){do{var a=qt;try{if(Jc(),Za.current=el,Ka){for(var u=Ht.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}Ka=!1}if(zr=0,tn=Zt=Ht=null,No=!1,Do=0,Pu.current=null,a===null||a.return===null){Kt=1,zo=i,qt=null;break}e:{var g=n,R=a.return,D=a,H=i;if(i=ln,D.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ie=H,Ee=D,Re=Ee.tag;if((Ee.mode&1)===0&&(Re===0||Re===11||Re===15)){var Se=Ee.alternate;Se?(Ee.updateQueue=Se.updateQueue,Ee.memoizedState=Se.memoizedState,Ee.lanes=Se.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var He=Fp(R);if(He!==null){He.flags&=-257,kp(He,R,D,g,i),He.mode&1&&Ip(g,ie,i),i=He,H=ie;var je=i.updateQueue;if(je===null){var Ke=new Set;Ke.add(H),i.updateQueue=Ke}else je.add(H);break e}else{if((i&1)===0){Ip(g,ie,i),zu();break e}H=Error(t(426))}}else if(Bt&&D.mode&1){var Xt=Fp(R);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),kp(Xt,R,D,g,i),Zc(Rs(H,D));break e}}g=H=Rs(H,D),Kt!==4&&(Kt=2),Bo===null?Bo=[g]:Bo.push(g),g=R;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var K=Np(g,H,i);op(g,K);break e;case 1:D=H;var X=g.type,Q=g.stateNode;if((g.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(fr===null||!fr.has(Q)))){g.flags|=65536,i&=-i,g.lanes|=i;var Pe=Dp(g,D,i);op(g,Pe);break e}}g=g.return}while(g!==null)}pm(a)}catch(tt){i=tt,qt===a&&a!==null&&(qt=a=a.return);continue}break}while(!0)}function dm(){var n=ol.current;return ol.current=el,n===null?el:n}function zu(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),nn===null||(Br&268435455)===0&&(al&268435455)===0||pr(nn,ln)}function hl(n,i){var a=Tt;Tt|=2;var u=dm();(nn!==n||ln!==i)&&(Fi=null,Hr(n,i));do try{z_();break}catch(p){fm(n,p)}while(!0);if(Jc(),Tt=a,ol.current=u,qt!==null)throw Error(t(261));return nn=null,ln=0,Kt}function z_(){for(;qt!==null;)hm(qt)}function B_(){for(;qt!==null&&!$();)hm(qt)}function hm(n){var i=vm(n.alternate,n,kn);n.memoizedProps=n.pendingProps,i===null?pm(n):qt=i,Pu.current=null}function pm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=L_(a,i,kn),a!==null){qt=a;return}}else{if(a=N_(a,i),a!==null){a.flags&=32767,qt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=n}while(i!==null);Kt===0&&(Kt=5)}function Gr(n,i,a){var u=Ut,p=Yn.transition;try{Yn.transition=null,Ut=1,V_(n,i,a,u)}finally{Yn.transition=p,Ut=u}return null}function V_(n,i,a,u){do Ps();while(dr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(Sa(n,g),n===nn&&(qt=nn=null,ln=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||cl||(cl=!0,_m(dt,function(){return Ps(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=Yn.transition,Yn.transition=null;var R=Ut;Ut=1;var D=Tt;Tt|=4,Pu.current=null,I_(n,a),rm(a,n),a_(zc),wa=!!Oc,zc=Oc=null,n.current=a,F_(a),Le(),Tt=D,Ut=R,Yn.transition=g}else n.current=a;if(cl&&(cl=!1,dr=n,ul=p),g=n.pendingLanes,g===0&&(fr=null),cn(a.stateNode),Un(n,be()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],u(p.value,{componentStack:p.stack,digest:p.digest});if(ll)throw ll=!1,n=Nu,Nu=null,n;return(ul&1)!==0&&n.tag!==0&&Ps(),g=n.pendingLanes,(g&1)!==0?n===Du?Vo++:(Vo=0,Du=n):Vo=0,ar(),null}function Ps(){if(dr!==null){var n=nh(ul),i=Yn.transition,a=Ut;try{if(Yn.transition=null,Ut=16>n?16:n,dr===null)var u=!1;else{if(n=dr,dr=null,ul=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,Xe=n.current;Xe!==null;){var g=Xe,R=g.child;if((Xe.flags&16)!==0){var D=g.deletions;if(D!==null){for(var H=0;H<D.length;H++){var ie=D[H];for(Xe=ie;Xe!==null;){var Ee=Xe;switch(Ee.tag){case 0:case 11:case 15:Oo(8,Ee,g)}var Re=Ee.child;if(Re!==null)Re.return=Ee,Xe=Re;else for(;Xe!==null;){Ee=Xe;var Se=Ee.sibling,He=Ee.return;if(Qp(Ee),Ee===ie){Xe=null;break}if(Se!==null){Se.return=He,Xe=Se;break}Xe=He}}}var je=g.alternate;if(je!==null){var Ke=je.child;if(Ke!==null){je.child=null;do{var Xt=Ke.sibling;Ke.sibling=null,Ke=Xt}while(Ke!==null)}}Xe=g}}if((g.subtreeFlags&2064)!==0&&R!==null)R.return=g,Xe=R;else e:for(;Xe!==null;){if(g=Xe,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Oo(9,g,g.return)}var K=g.sibling;if(K!==null){K.return=g.return,Xe=K;break e}Xe=g.return}}var X=n.current;for(Xe=X;Xe!==null;){R=Xe;var Q=R.child;if((R.subtreeFlags&2064)!==0&&Q!==null)Q.return=R,Xe=Q;else e:for(R=X;Xe!==null;){if(D=Xe,(D.flags&2048)!==0)try{switch(D.tag){case 0:case 11:case 15:sl(9,D)}}catch(tt){Wt(D,D.return,tt)}if(D===R){Xe=null;break e}var Pe=D.sibling;if(Pe!==null){Pe.return=D.return,Xe=Pe;break e}Xe=D.return}}if(Tt=p,ar(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(bt,n)}catch{}u=!0}return u}finally{Ut=a,Yn.transition=i}}return!1}function mm(n,i,a){i=Rs(a,i),i=Np(n,i,1),n=cr(n,i,1),i=xn(),n!==null&&(Rn(n,1,i),Un(n,i))}function Wt(n,i,a){if(n.tag===3)mm(n,n,a);else for(;i!==null;){if(i.tag===3){mm(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(fr===null||!fr.has(u))){n=Rs(a,n),n=Dp(i,n,1),i=cr(i,n,1),n=xn(),i!==null&&(Rn(i,1,n),Un(i,n));break}}i=i.return}}function H_(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=xn(),n.pingedLanes|=n.suspendedLanes&a,nn===n&&(ln&a)===a&&(Kt===4||Kt===3&&(ln&130023424)===ln&&500>be()-Lu?Hr(n,0):Uu|=a),Un(n,i)}function gm(n,i){i===0&&((n.mode&1)===0?i=1:(i=ti,ti<<=1,(ti&130023424)===0&&(ti=4194304)));var a=xn();n=Ni(n,i),n!==null&&(Rn(n,i,a),Un(n,a))}function G_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),gm(n,a)}function W_(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),gm(n,a)}var vm;vm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||An.current)bn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return bn=!1,U_(n,i,a);bn=(n.flags&131072)!==0}else bn=!1,Bt&&(i.flags&1048576)!==0&&Zh(i,Ha,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;il(n,i),n=i.pendingProps;var p=_s(i,fn.current);ws(i,a),p=cu(null,i,u,n,p,a);var g=uu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Cn(u)?(g=!0,za(i)):g=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,nu(i),p.updater=tl,i.stateNode=p,p._reactInternals=i,gu(i,u,n,a),i=xu(null,i,u,!0,g,a)):(i.tag=0,Bt&&g&&qc(i),yn(null,i,p,a),i=i.child),i;case 16:u=i.elementType;e:{switch(il(n,i),n=i.pendingProps,p=u._init,u=p(u._payload),i.type=u,p=i.tag=q_(u),n=ri(u,n),p){case 0:i=yu(null,i,u,n,a);break e;case 1:i=Gp(null,i,u,n,a);break e;case 11:i=Op(null,i,u,n,a);break e;case 14:i=zp(null,i,u,ri(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),yu(n,i,u,p,a);case 1:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),Gp(n,i,u,p,a);case 3:e:{if(Wp(i),n===null)throw Error(t(387));u=i.pendingProps,g=i.memoizedState,p=g.element,sp(n,i),ja(i,u,null,a);var R=i.memoizedState;if(u=R.element,g.isDehydrated)if(g={element:u,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){p=Rs(Error(t(423)),i),i=Xp(n,i,u,a,p);break e}else if(u!==p){p=Rs(Error(t(424)),i),i=Xp(n,i,u,a,p);break e}else for(Fn=rr(i.stateNode.containerInfo.firstChild),In=i,Bt=!0,ii=null,a=ip(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ss(),u===p){i=Ii(n,i,a);break e}yn(n,i,u,a)}i=i.child}return i;case 5:return lp(i),n===null&&$c(i),u=i.type,p=i.pendingProps,g=n!==null?n.memoizedProps:null,R=p.children,Bc(u,p)?R=null:g!==null&&Bc(u,g)&&(i.flags|=32),Hp(n,i),yn(n,i,R,a),i.child;case 6:return n===null&&$c(i),null;case 13:return qp(n,i,a);case 4:return iu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Es(i,null,u,a):yn(n,i,u,a),i.child;case 11:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),Op(n,i,u,p,a);case 7:return yn(n,i,i.pendingProps,a),i.child;case 8:return yn(n,i,i.pendingProps.children,a),i.child;case 12:return yn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,p=i.pendingProps,g=i.memoizedProps,R=p.value,Ft(Xa,u._currentValue),u._currentValue=R,g!==null)if(ni(g.value,R)){if(g.children===p.children&&!An.current){i=Ii(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var D=g.dependencies;if(D!==null){R=g.child;for(var H=D.firstContext;H!==null;){if(H.context===u){if(g.tag===1){H=Di(-1,a&-a),H.tag=2;var ie=g.updateQueue;if(ie!==null){ie=ie.shared;var Ee=ie.pending;Ee===null?H.next=H:(H.next=Ee.next,Ee.next=H),ie.pending=H}}g.lanes|=a,H=g.alternate,H!==null&&(H.lanes|=a),eu(g.return,a,i),D.lanes|=a;break}H=H.next}}else if(g.tag===10)R=g.type===i.type?null:g.child;else if(g.tag===18){if(R=g.return,R===null)throw Error(t(341));R.lanes|=a,D=R.alternate,D!==null&&(D.lanes|=a),eu(R,a,i),R=g.sibling}else R=g.child;if(R!==null)R.return=g;else for(R=g;R!==null;){if(R===i){R=null;break}if(g=R.sibling,g!==null){g.return=R.return,R=g;break}R=R.return}g=R}yn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,u=i.pendingProps.children,ws(i,a),p=Xn(p),u=u(p),i.flags|=1,yn(n,i,u,a),i.child;case 14:return u=i.type,p=ri(u,i.pendingProps),p=ri(u.type,p),zp(n,i,u,p,a);case 15:return Bp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ri(u,p),il(n,i),i.tag=1,Cn(u)?(n=!0,za(i)):n=!1,ws(i,a),Up(i,u,p),gu(i,u,p,a),xu(null,i,u,!0,n,a);case 19:return jp(n,i,a);case 22:return Vp(n,i,a)}throw Error(t(156,i.tag))};function _m(n,i){return se(n,i)}function X_(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(n,i,a,u){return new X_(n,i,a,u)}function Bu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function q_(n){if(typeof n=="function")return Bu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===le)return 14}return 2}function mr(n,i){var a=n.alternate;return a===null?(a=jn(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function pl(n,i,a,u,p,g){var R=2;if(u=n,typeof n=="function")Bu(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case B:return Wr(a.children,p,g,i);case q:R=8,p|=8;break;case U:return n=jn(12,a,i,p|2),n.elementType=U,n.lanes=g,n;case G:return n=jn(13,a,i,p),n.elementType=G,n.lanes=g,n;case Z:return n=jn(19,a,i,p),n.elementType=Z,n.lanes=g,n;case ge:return ml(a,p,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:R=10;break e;case k:R=9;break e;case te:R=11;break e;case le:R=14;break e;case re:R=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=jn(R,a,i,p),i.elementType=n,i.type=u,i.lanes=g,i}function Wr(n,i,a,u){return n=jn(7,n,u,i),n.lanes=a,n}function ml(n,i,a,u){return n=jn(22,n,u,i),n.elementType=ge,n.lanes=a,n.stateNode={isHidden:!1},n}function Vu(n,i,a){return n=jn(6,n,null,i),n.lanes=a,n}function Hu(n,i,a){return i=jn(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Y_(n,i,a,u,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hn(0),this.expirationTimes=Hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hn(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Gu(n,i,a,u,p,g,R,D,H){return n=new Y_(n,i,a,D,H),i===1?(i=1,g===!0&&(i|=8)):i=0,g=jn(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},nu(g),n}function j_(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function ym(n){if(!n)return or;n=n._reactInternals;e:{if(pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Cn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Cn(a))return Yh(n,a,i)}return i}function xm(n,i,a,u,p,g,R,D,H){return n=Gu(a,u,!0,n,p,g,R,D,H),n.context=ym(null),a=n.current,u=xn(),p=hr(a),g=Di(u,p),g.callback=i??null,cr(a,g,p),n.current.lanes=p,Rn(n,p,u),Un(n,u),n}function gl(n,i,a,u){var p=i.current,g=xn(),R=hr(p);return a=ym(a),i.context===null?i.context=a:i.pendingContext=a,i=Di(g,R),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=cr(p,i,R),n!==null&&(ai(n,p,R,g),Ya(n,p,R)),R}function vl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Sm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Wu(n,i){Sm(n,i),(n=n.alternate)&&Sm(n,i)}function $_(){return null}var Em=typeof reportError=="function"?reportError:function(n){console.error(n)};function Xu(n){this._internalRoot=n}_l.prototype.render=Xu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));gl(n,i,null,null)},_l.prototype.unmount=Xu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Vr(function(){gl(null,n,null,null)}),i[bi]=null}};function _l(n){this._internalRoot=n}_l.prototype.unstable_scheduleHydration=function(n){if(n){var i=sh();n={blockedOn:null,target:n,priority:i};for(var a=0;a<tr.length&&i!==0&&i<tr[a].priority;a++);tr.splice(a,0,n),a===0&&lh(n)}};function qu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Mm(){}function Z_(n,i,a,u,p){if(p){if(typeof u=="function"){var g=u;u=function(){var ie=vl(R);g.call(ie)}}var R=xm(i,u,n,0,null,!1,!1,"",Mm);return n._reactRootContainer=R,n[bi]=R.current,To(n.nodeType===8?n.parentNode:n),Vr(),R}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var D=u;u=function(){var ie=vl(H);D.call(ie)}}var H=Gu(n,0,!1,null,null,!1,!1,"",Mm);return n._reactRootContainer=H,n[bi]=H.current,To(n.nodeType===8?n.parentNode:n),Vr(function(){gl(i,H,a,u)}),H}function xl(n,i,a,u,p){var g=a._reactRootContainer;if(g){var R=g;if(typeof p=="function"){var D=p;p=function(){var H=vl(R);D.call(H)}}gl(i,R,n,p)}else R=Z_(a,i,n,p,u);return vl(R)}ih=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=$t(i.pendingLanes);a!==0&&(gc(i,a|1),Un(i,be()),(Tt&6)===0&&(bs=be()+500,ar()))}break;case 13:Vr(function(){var u=Ni(n,1);if(u!==null){var p=xn();ai(u,n,1,p)}}),Wu(n,1)}},vc=function(n){if(n.tag===13){var i=Ni(n,134217728);if(i!==null){var a=xn();ai(i,n,134217728,a)}Wu(n,134217728)}},rh=function(n){if(n.tag===13){var i=hr(n),a=Ni(n,i);if(a!==null){var u=xn();ai(a,n,i,u)}Wu(n,i)}},sh=function(){return Ut},oh=function(n,i){var a=Ut;try{return Ut=n,i()}finally{Ut=a}},Fe=function(n,i,a){switch(i){case"input":if(Ge(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var p=ka(u);if(!p)throw Error(t(90));de(u),Ge(u,p)}}}break;case"textarea":pe(n,a);break;case"select":i=a.value,i!=null&&L(n,!!a.multiple,i,!1)}},kt=ku,jt=Vr;var K_={usingClientEntryPoint:!1,Events:[Co,gs,ka,Oe,pt,ku]},Ho={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},J_={bundleType:Ho.bundleType,version:Ho.version,rendererPackageName:Ho.rendererPackageName,rendererConfig:Ho.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Ho.findFiberByHostInstance||$_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sl.isDisabled&&Sl.supportsFiber)try{bt=Sl.inject(J_),St=Sl}catch{}}return Ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K_,Ln.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qu(i))throw Error(t(200));return j_(n,i,null,a)},Ln.createRoot=function(n,i){if(!qu(n))throw Error(t(299));var a=!1,u="",p=Em;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Gu(n,1,!1,null,null,a,!1,u,p),n[bi]=i.current,To(n.nodeType===8?n.parentNode:n),new Xu(i)},Ln.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Ln.flushSync=function(n){return Vr(n)},Ln.hydrate=function(n,i,a){if(!yl(i))throw Error(t(200));return xl(null,n,i,!0,a)},Ln.hydrateRoot=function(n,i,a){if(!qu(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,p=!1,g="",R=Em;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(R=a.onRecoverableError)),i=xm(i,null,n,1,a??null,p,!1,g,R),n[bi]=i.current,To(n),u)for(n=0;n<u.length;n++)a=u[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new _l(i)},Ln.render=function(n,i,a){if(!yl(i))throw Error(t(200));return xl(null,n,i,!1,a)},Ln.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?(Vr(function(){xl(null,null,n,!1,function(){n._reactRootContainer=null,n[bi]=null})}),!0):!1},Ln.unstable_batchedUpdates=ku,Ln.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!yl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return xl(n,i,a,!1,u)},Ln.version="18.3.1-next-f1338f8080-20240426",Ln}var bm;function sy(){if(bm)return ju.exports;bm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),ju.exports=ry(),ju.exports}var Pm;function oy(){if(Pm)return El;Pm=1;var r=sy();return El.createRoot=r.createRoot,El.hydrateRoot=r.hydrateRoot,El}var ay=oy();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),a0=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=Me.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:c,...f},d)=>Me.createElement("svg",{ref:d,...cy,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:a0("lucide",o),...f},[...c.map(([h,m])=>Me.createElement(h,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=(r,e)=>{const t=Me.forwardRef(({className:s,...o},l)=>Me.createElement(uy,{ref:l,iconNode:e,className:a0(`lucide-${ly(r)}`,s),...o}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ic=lt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=lt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=lt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=lt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l0=lt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ji=lt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c0=lt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=lt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=lt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=lt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=lt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=lt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=lt("CornerDownLeft",[["polyline",{points:"9 10 4 15 9 20",key:"r3jprv"}],["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=lt("Eraser",[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=lt("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=lt("Flag",[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=lt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=lt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0=lt("Grid2x2",[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=lt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=lt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=lt("ImagePlus",[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=lt("Keyboard",[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=lt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=lt("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=lt("ListFilter",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M7 12h10",key:"b7w52i"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=lt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=lt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=lt("Minimize",[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=lt("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=lt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=lt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=lt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=lt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=lt("Repeat2",[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cc=lt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=lt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=lt("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=lt("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=lt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=lt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=lt("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=lt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=lt("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=lt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rc=lt("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=lt("StepBack",[["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["polygon",{points:"14,20 4,12 14,4",key:"ypakod"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=lt("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=lt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ld=lt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Oy=[["顶层半转","顶棱入位","F2"],["右侧入位","中层棱块","F"],["左侧入位","中层棱块","F'"],["顶层对色","顶棱入位","U F2"],["翻转顶棱","顶棱入位","R U' R' F"],["底层对齐","底层调整","D"]],zy=[["基础配对","U R U' R'"],["基础配对","F R' F' R"],["基础配对","F' U' F"],["基础配对","R U R'"],["角棱分离","U' R U R' U2 R U' R'"],["角棱分离","U' r U' R' U R U r'"],["角棱分离","U' R U2 R' U' R U2 R'"],["角棱分离","r' U2 R2 U R2 U r"],["角棱分离","U' R U' R' U F' U' F"],["角棱分离","U' R U R' U R U R'"],["角棱相连","U' R U2 R' U F' U' F"],["角棱相连","U F' U2 F U' R U R'"],["角棱相连","M' U' R U R' U2 R U' r'"],["角棱相连","U' R U' R' U R U R'"],["角棱相连","F' U F U2 R U R'"],["角棱相连","R U' R' U2 F' U' F"],["角棱相连","R U2 R' U' R U R'"],["角棱相连","F' U2 F U F' U' F"],["角棱分离","U R U2 R' U R U' R'"],["角棱分离","U' F' U2 F U' F' U F"],["角棱分离","R U' R' U2 R U R'"],["角棱分离","r U' r' U2 r U r'"],["角棱相连","U2 R2 U2 R' U' R U' R2"],["角棱相连","F U R U' R' F' R U' R'"],["角块在槽","U' R' F R F' R U R'"],["角块在槽","U R U' R' F R' F' R"],["角块在槽","R U' R' U R U' R'"],["角块在槽","F' U F U' F' U F"],["角块在槽","R' F R F' U R U' R'"],["角块在槽","R U R' U' R U R'"],["棱块在槽","U' R' F R F' R U' R'"],["棱块在槽","R U R' U' R U R' U' R U R'"],["棱块在槽","U' R U' R' U2 R U' R'"],["棱块在槽","U R U R' U2 R U R'"],["棱块在槽","U' R U R' U F' U' F"],["棱块在槽","U F' U' F U' R U R'"],["角棱在槽","R2 U2 F R2 F' U2 R' U R'"],["角棱在槽","R U' R' U' R U R' U2 R U' R'"],["角棱在槽","R U' R' U R U2 R' U R U' R'"],["角棱在槽","r U' r' U2 r U r' R U R'"],["角棱在槽","R U' R' r U' r' U2 r U r'"]],By=[["点形","R U2 R' R' F R F' U2 R' F R F'"],["点形","r U r' U2 r U2 R' U2 R U' r'"],["点形","r' R2 U R' U r U2 r' U M'"],["点形","M U' r U2 r' U' R U' R' M'"],["方块形","l' U2 L U L' U l"],["方块形","r U2 R' U' R U' r'"],["小闪电形","r U R' U R U2 r'"],["小闪电形","l' U' L U' L' U2 l"],["鱼形","R U R' U' R' F R2 U R' U' F'"],["鱼形","R U R' U R' F R F' R U2 R'"],["小闪电形","r U R' U R' F R F' R U2 r'"],["小闪电形","M' R' U' R U' R' U2 R U' R r'"],["马步形","F U R U' R2 F' R U R U' R'"],["马步形","R' F R U R' F' R F U' F'"],["马步形","l' U' l L' U' L U l' U l"],["马步形","r U r' R U R' U' r U' r'"],["点形","F R' F' R2 r' U R U' R' U' M'"],["点形","r U R' U R U2 r' r' U' R U' R' U2 r"],["点形","r' R U R U R' U' M' R' F R F'"],["点形","r U R' U' M2 U R U' R' U' M'"],["十字形","R U2 R' U' R U R' U' R U' R'","双鱼形","Double Sune"],["十字形","R U2 R2 U' R2 U' R2 U2 R","双车灯","Pi"],["十字形","R2 D' R U2 R' D R U2 R","车灯形","Headlights"],["十字形","r U R' U' r' F R F'","变色龙","Chameleon"],["十字形","F' r U R' U' r' F R","蝴蝶结","Bowtie"],["十字形","R U2 R' U' R U' R'","反小鱼形","Anti-Sune"],["十字形","R U R' U R U2 R'","小鱼形","Sune"],["角块已定向","r U R' U' r' R U R U' R'"],["不规则形","R U R' U' R U' R' F' U' F R U R'"],["不规则形","F R' F R2 U' R' U' R U R' F2"],["P 形","R' U' F U R U' R' F' R"],["P 形","L U F' U' L' U L F L'"],["T 形","R U R' U' R' F R F'"],["C 形","R U R2 U' R' F R U R U' F'"],["鱼形","R U2 R' R' F R F' R U2 R'"],["W 形","L' U' L U' L' U L U L F' L' F"],["鱼形","F R' F' R U R U' R'"],["W 形","R U R' U R U' R' U' R' F R F'"],["大闪电形","L F' L' U' L U F U' L'"],["大闪电形","R' F R U R' U' F' U R"],["不规则形","R U R' U R U2 R' F R U R' U' F'"],["不规则形","R' U' R U' R' U2 R F R U R' U' F'"],["P 形","F' U' L' U L F"],["P 形","F U R U' R' F'"],["T 形","F R U R' U' F'"],["C 形","R' U' R' F R F' U R"],["小 L 形","R' U' R' F R F' R' F R F' U R"],["小 L 形","F R U R' U' R U R' U' F'"],["小 L 形","r U' r2 U r2 U r2 U' r"],["小 L 形","r' U r2 U' r2 U' r2 U r'"],["一字形","F U R U' R' U R U' R' F'"],["一字形","R U R' U R U' B U' B' R'"],["小 L 形","l' U2 L U L' U' L U L' U l"],["小 L 形","r U2 R' U' R U R' U' R U' r'"],["一字形","R' F R U R U' R2 F' R2 U' R' U R U R'"],["一字形","r' U' r U' R' U R U' R' U R r' U r"],["角块已定向","R U R' U' M' U R U' r'"]],Vy=[["Ua","仅换棱","M2 U M U2 M' U M2"],["Ub","仅换棱","M2 U' M U2 M' U' M2"],["H","仅换棱","M2 U M2 U2 M2 U M2"],["Z","仅换棱","M' U M2 U M2 U M' U2 M2"],["Aa","仅换角","x R' U R' D2 R U' R' D2 R2 x'"],["Ab","仅换角","x R2 D2 R U R' D2 R U' R x'"],["E","仅换角","x' R U' R' D R U R' D' R U R' D R U' R' D' x"],["T","邻角互换","R U R' U' R' F R2 U' R' U' R U R' F'"],["F","邻角互换","R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"],["Ja","邻角互换","x R2 F R F' R U2 r' U r U2 x'"],["Jb","邻角互换","R U R' F' R U R' U' R' F R2 U' R'"],["Ra","邻角互换","R U' R' U' R U R D R' U' R D' R' U2 R'"],["Rb","邻角互换","R2 F R U R U' R' F' R U2 R' U2 R"],["Y","对角互换","F R U' R' U' R U R' F' R U R' U' R' F R F'"],["V","对角互换","R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"],["Na","对角互换","R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"],["Nb","对角互换","R' U R U' R' F' U' F R U R' F R' F' R U' R"],["Ga","G 组置换","R2 U R' U R' U' R U' R2 U' D R' U R D'"],["Gb","G 组置换","R' U' R U D' R2 U R' U R U' R U' R2 D"],["Gc","G 组置换","R2 U' R U' R U R' U R2 U D' R U' R' D"],["Gd","G 组置换","R U R' U' D R2 U' R U' R' U R' U R2 D'"]];function Ml(r,e){return e.map(([t,s,o=t,l],c)=>({id:`${r.toLowerCase()}-${c+1}`,stage:r,number:c+1,name:o,group:t,alg:s,nickname:l}))}const Ei=[...Ml("Cross",Oy.map(([r,e,t])=>[e,t,r])),...Ml("F2L",zy),...Ml("OLL",By),...Ml("PLL",Vy.map(([r,e,t])=>[e,t,`${r} 置换`,`${r} Perm`]))],Hy="modulepreload",Gy=function(r){return"/cube-pages/"+r},Lm={},Wy=function(e,t,s){let o=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(m=>Promise.resolve(m).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),d=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));o=c(t.map(h=>{if(h=Gy(h),h in Lm)return;Lm[h]=!0;const m=h.endsWith(".css"),y=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${y}`))return;const _=document.createElement("link");if(_.rel=m?"stylesheet":Hy,m||(_.as="script"),_.crossOrigin="",_.href=h,d&&_.setAttribute("nonce",d),document.head.appendChild(_),m)return new Promise((S,M)=>{_.addEventListener("load",S),_.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${h}`)))})}))}function l(c){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=c,window.dispatchEvent(f),!f.defaultPrevented)throw c}return o.then(c=>{for(const f of c||[])f.status==="rejected"&&l(f.reason);return e().catch(l)})},Jn="URFDLB",wr=[...Jn].map(r=>r.repeat(9)).join(""),Xy={U:{normal:[0,1,0],right:[1,0,0],down:[0,0,1]},R:{normal:[1,0,0],right:[0,0,-1],down:[0,-1,0]},F:{normal:[0,0,1],right:[1,0,0],down:[0,-1,0]},D:{normal:[0,-1,0],right:[1,0,0],down:[0,0,-1]},L:{normal:[-1,0,0],right:[0,0,1],down:[0,-1,0]},B:{normal:[0,0,-1],right:[-1,0,0],down:[0,-1,0]}},Nd=[...Jn].flatMap(r=>{const{normal:e,right:t,down:s}=Xy[r];return Array.from({length:9},(o,l)=>{const c=l%3-1,f=Math.floor(l/3)-1,d=e.map((h,m)=>h+t[m]*c+s[m]*f);return{face:r,position:d,normal:e}})}),qy={R:["x",[1],-1],L:["x",[-1],1],U:["y",[1],-1],D:["y",[-1],1],F:["z",[1],-1],B:["z",[-1],1],M:["x",[0],1],E:["y",[0],1],S:["z",[0],-1],r:["x",[0,1],-1],l:["x",[-1,0],1],u:["y",[0,1],-1],d:["y",[-1,0],1],f:["z",[0,1],-1],b:["z",[-1,0],1],x:["x",[-1,0,1],-1],y:["y",[-1,0,1],-1],z:["z",[-1,0,1],-1]};function x0(r){return r.replace(/[’‘′ʼ]/g,"'").replace(/²/g,"2")}function sa(r){const e=x0(String(r)).trim(),t=/^([URFDLB]w|[URFDLBMESurfdlbxyz])(2'?|'2|')?$/.exec(e);if(!t)throw new Error("无法识别转动符号「"+r+"」");const s=t[1].endsWith("w")?t[1][0].toLowerCase():t[1],o=t[2]||"";return s+(o.includes("2")?"2":o)}function Dd(r){if(Array.isArray(r))return r.map(sa);if(typeof r!="string")throw new Error("请输入转动公式");const e=x0(r),t=/\s+|,|\(|\)\d*|(?:[URFDLB]w|[URFDLBMESurfdlbxyz])(?:2'?|'2|')?/gy,s=[[]];let o=0;for(;o<e.length;){const l=t.exec(e);if(!l)throw new Error("无法识别转动符号「"+e.slice(o,o+5).trim()+"」");o=t.lastIndex;const c=l[0];if(!/^[\s,]/.test(c)){if(c==="(")s.push([]);else if(c.startsWith(")")){if(s.length===1)throw new Error("公式括号未配对");const f=s.pop(),d=Number(c.slice(1)||1);if(!d||d>99)throw new Error("公式分组重复次数必须介于 1 与 99 之间");if(f.length*d+s.at(-1).length>1e3)throw new Error("每条公式最多支持 1000 步");for(let h=0;h<d;h++)s.at(-1).push(...f)}else if(s.at(-1).push(sa(c)),s.at(-1).length>1e3)throw new Error("每条公式最多支持 1000 步")}}if(s.length!==1)throw new Error("公式括号未配对");return s[0]}function S0(r){const e=sa(r),[t,s,o]=qy[e[0]],l=e[1]==="2"?2:e[1]==="'"?-1:1;return{axis:t,layers:s,angle:o*l*Math.PI/2}}function Id(r){const e=sa(r);return e.endsWith("2")?e:e.endsWith("'")?e[0]:e+"'"}function Yy(r){return Dd(r).reverse().map(Id)}function Nm([r,e,t],s,o){for(let l=0;l<(o+4)%4;l++)s==="x"?[e,t]=[-t,e]:s==="y"?[r,t]=[t,-r]:[r,e]=[-e,r];return[r,e,t]}const E0=(r,e)=>r.join(",")+":"+e.join(","),jy=new Map(Nd.map(({position:r,normal:e},t)=>[E0(r,e),t])),Ku=new Map;function $y(r){if(!Ku.has(r)){const{axis:e,layers:t,angle:s}=S0(r),o="xyz".indexOf(e),l=Math.round(s/(Math.PI/2)),c=Array(54);Nd.forEach(({position:f,normal:d},h)=>{let m=h;t.includes(f[o])&&(m=jy.get(E0(Nm(f,e,l),Nm(d,e,l)))),c[m]=h}),Ku.set(r,c)}return Ku.get(r)}function Fd(r,e){return $y(sa(e)).map(t=>r[t]).join("")}function M0(r,e){return Dd(e).reduce(Fd,r)}function w0(r=20){const e=[],t={U:"y",D:"y",R:"x",L:"x",F:"z",B:"z"},s=l=>l[Math.floor(Math.random()*l.length)];let o;for(let l=0;l<r;l++){const c=s([...Jn].filter(f=>t[f]!==o));o=t[c],e.push(c+s(["","'","2"]))}return e}const wl=new Map;async function Zy(r,e,{signal:t,onProgress:s}={}){if(t==null||t.throwIfAborted(),typeof Worker>"u"){const{runSolver:l}=await Wy(async()=>{const{runSolver:c}=await import("./solver-modes-Dx2jPssM.js").then(f=>f.a);return{runSolver:c}},[]);return l(r,e,s)}const o=wl.get(e)??new Worker(new URL("/cube-pages/assets/solve.worker-DvSq8JPe.js",import.meta.url),{type:"module"});return wl.delete(e),new Promise((l,c)=>{function f(m){t==null||t.removeEventListener("abort",d),o.onmessage=o.onerror=o.onmessageerror=null,m&&!wl.has(e)?wl.set(e,o):o.terminate()}function d(){f(!1),c(new DOMException("已取消求解","AbortError"))}function h(){f(!1),c(new Error("求解器加载失败，请重新尝试"))}t==null||t.addEventListener("abort",d,{once:!0}),o.onmessage=({data:m})=>{if(m.progress){s==null||s(m.progress);return}f(!m.error),m.error?c(new Error(m.error)):l(m.result)},o.onerror=o.onmessageerror=h,o.postMessage({facelets:r,mode:e})})}const kf="URFDLB",da={U:"#f6ce42",R:"#407ef0",F:"#ef504d",D:"#f3f3eb",L:"#36aa77",B:"#ff913c"},Ar={U:"上面",R:"右面",F:"前面",D:"底面",L:"左面",B:"后面"},uc=[{key:"Cross",label:"底层十字",color:"#74a9f5"},{key:"F2L",label:"前两层",color:"#65c3a8"},{key:"OLL",label:"顶层定向",color:"#b295ff"},{key:"PLL",label:"顶层排列",color:"#ecaa68"}];function Ky(r,e,t,s=.07){const o=[[2,10],[18,18],[2,10]],l=[[16/3,-8/3],[16/3,-8/3],[16/3,8/3]][r],c=[[16/3,8/3],[0,6],[0,6]][r],[f,d]=o[r];return[[s,s],[1-s,s],[1-s,1-s],[s,1-s]].map(([h,m])=>[f+(t+h)*l[0]+(e+m)*c[0],d+(t+h)*l[1]+(e+m)*c[1]].join(",")).join(" ")}function T0({stage:r,facelets:e,size:t=32}){var l;const s=((l=uc.find(c=>c.key===r))==null?void 0:l.color)||"#aa8bf5";function o(c,f,d){if(e){const m=c===0?(2-d)*3+f:c*9+f*3+d;return da[e[m]]}return(r==="Cross"?c===0&&(f===1||d===1):r==="F2L"?c>0&&f>0:r==="OLL"?c===0:c===0||f===0)?s:c===1?"#41434d":c===2?"#535660":"#656772"}return E.createElement("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 36 38"},[0,1,2].flatMap(c=>Array.from({length:9},(f,d)=>E.createElement("polygon",{key:c*9+d,points:Ky(c,Math.floor(d/3),d%3),fill:o(c,Math.floor(d/3),d%3)}))))}function Jy({item:r,facelets:e}){if(r.stage==="F2L"||r.stage==="Cross")return E.createElement(T0,{facelets:e,size:46});const t=e[4],s=o=>r.stage==="OLL"&&e[o]!==t?"#484c54":da[e[o]];return E.createElement("svg",{width:"52",height:"52",viewBox:"0 0 52 52","aria-hidden":"true"},Array.from({length:9},(o,l)=>E.createElement("rect",{key:l,x:9+l%3*11.7,y:9+Math.floor(l/3)*11.7,width:"10.4",height:"10.4",rx:"1.1",fill:s(l)})),[0,1,2].map(o=>E.createElement(E.Fragment,{key:o},E.createElement("rect",{x:9+o*11.7,y:"3.7",width:"10.4",height:"3",rx:".8",fill:s(47-o)}),E.createElement("rect",{x:9+o*11.7,y:"45.2",width:"10.4",height:"3",rx:".8",fill:s(18+o)}),E.createElement("rect",{x:"3.7",y:9+o*11.7,width:"3",height:"10.4",rx:".8",fill:s(36+o)}),E.createElement("rect",{x:"45.2",y:9+o*11.7,width:"3",height:"10.4",rx:".8",fill:s(11-o)}))))}function Qy({facelets:r,onSticker:e}){return E.createElement("div",{className:"net"},[...kf].map((t,s)=>E.createElement("div",{className:"net-face face-"+t,key:t,"aria-label":Ar[t]},Array.from({length:9},(o,l)=>{const c={background:da[r[s*9+l]]||"#53545f"};return e&&l!==4?E.createElement("button",{key:l,style:c,onClick:()=>e(s*9+l),"aria-label":Ar[t]+"第 "+(l+1)+" 格"}):E.createElement("span",{key:l,style:c},l===4?t:null)}))))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kd="170",ex=0,Dm=1,tx=2,R0=1,nx=2,Hi=3,Cr=0,Nn=1,Gi=2,Tr=0,$s=1,Im=2,Fm=3,km=4,ix=5,Qr=100,rx=101,sx=102,ox=103,ax=104,lx=200,cx=201,ux=202,fx=203,Of=204,zf=205,dx=206,hx=207,px=208,mx=209,gx=210,vx=211,_x=212,yx=213,xx=214,Bf=0,Vf=1,Hf=2,Qs=3,Gf=4,Wf=5,Xf=6,qf=7,A0=0,Sx=1,Ex=2,Rr=0,Mx=1,wx=2,Tx=3,Rx=4,Ax=5,Cx=6,bx=7,C0=300,eo=301,to=302,Yf=303,jf=304,fc=306,$f=1e3,ts=1001,Zf=1002,hi=1003,Px=1004,Tl=1005,Si=1006,Ju=1007,ns=1008,$i=1009,b0=1010,P0=1011,oa=1012,Od=1013,is=1014,Wi=1015,ha=1016,zd=1017,Bd=1018,no=1020,U0=35902,L0=1021,N0=1022,di=1023,D0=1024,I0=1025,Zs=1026,io=1027,F0=1028,Vd=1029,k0=1030,Hd=1031,Gd=1033,Zl=33776,Kl=33777,Jl=33778,Ql=33779,Kf=35840,Jf=35841,Qf=35842,ed=35843,td=36196,nd=37492,id=37496,rd=37808,sd=37809,od=37810,ad=37811,ld=37812,cd=37813,ud=37814,fd=37815,dd=37816,hd=37817,pd=37818,md=37819,gd=37820,vd=37821,ec=36492,_d=36494,yd=36495,O0=36283,xd=36284,Sd=36285,Ed=36286,Ux=3200,Lx=3201,z0=0,Nx=1,Mr="",Kn="srgb",so="srgb-linear",dc="linear",Lt="srgb",Us=7680,Om=519,Dx=512,Ix=513,Fx=514,B0=515,kx=516,Ox=517,zx=518,Bx=519,zm=35044,Bm="300 es",Xi=2e3,sc=2001;class oo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vm=1234567;const ea=Math.PI/180,aa=180/Math.PI;function os(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]).toLowerCase()}function on(r,e,t){return Math.max(e,Math.min(t,r))}function Wd(r,e){return(r%e+e)%e}function Vx(r,e,t,s,o){return s+(r-e)*(o-s)/(t-e)}function Hx(r,e,t){return r!==e?(t-r)/(e-r):0}function ta(r,e,t){return(1-t)*r+t*e}function Gx(r,e,t,s){return ta(r,e,1-Math.exp(-t*s))}function Wx(r,e=1){return e-Math.abs(Wd(r,e*2)-e)}function Xx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function qx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Yx(r,e){return r+Math.floor(Math.random()*(e-r+1))}function jx(r,e){return r+Math.random()*(e-r)}function $x(r){return r*(.5-Math.random())}function Zx(r){r!==void 0&&(Vm=r);let e=Vm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kx(r){return r*ea}function Jx(r){return r*aa}function Qx(r){return(r&r-1)===0&&r!==0}function eS(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function tS(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function nS(r,e,t,s,o){const l=Math.cos,c=Math.sin,f=l(t/2),d=c(t/2),h=l((e+s)/2),m=c((e+s)/2),y=l((e-s)/2),_=c((e-s)/2),S=l((s-e)/2),M=c((s-e)/2);switch(o){case"XYX":r.set(f*m,d*y,d*_,f*h);break;case"YZY":r.set(d*_,f*m,d*y,f*h);break;case"ZXZ":r.set(d*y,d*_,f*m,f*h);break;case"XZX":r.set(f*m,d*M,d*S,f*h);break;case"YXY":r.set(d*S,f*m,d*M,f*h);break;case"ZYZ":r.set(d*M,d*S,f*m,f*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Xs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Sn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Zo={DEG2RAD:ea,RAD2DEG:aa,generateUUID:os,clamp:on,euclideanModulo:Wd,mapLinear:Vx,inverseLerp:Hx,lerp:ta,damp:Gx,pingpong:Wx,smoothstep:Xx,smootherstep:qx,randInt:Yx,randFloat:jx,randFloatSpread:$x,seededRandom:Zx,degToRad:Kx,radToDeg:Jx,isPowerOfTwo:Qx,ceilPowerOfTwo:eS,floorPowerOfTwo:tS,setQuaternionFromProperEuler:nS,normalize:Sn,denormalize:Xs};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(on(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*o+e.x,this.y=l*o+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,t,s,o,l,c,f,d,h){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,f,d,h)}set(e,t,s,o,l,c,f,d,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=l,m[5]=d,m[6]=s,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],f=s[3],d=s[6],h=s[1],m=s[4],y=s[7],_=s[2],S=s[5],M=s[8],T=o[0],x=o[3],v=o[6],N=o[1],C=o[4],w=o[7],O=o[2],I=o[5],B=o[8];return l[0]=c*T+f*N+d*O,l[3]=c*x+f*C+d*I,l[6]=c*v+f*w+d*B,l[1]=h*T+m*N+y*O,l[4]=h*x+m*C+y*I,l[7]=h*v+m*w+y*B,l[2]=_*T+S*N+M*O,l[5]=_*x+S*C+M*I,l[8]=_*v+S*w+M*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*c*m-t*f*h-s*l*m+s*f*d+o*l*h-o*c*d}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],y=m*c-f*h,_=f*d-m*l,S=h*l-c*d,M=t*y+s*_+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(o*h-m*s)*T,e[2]=(f*s-o*c)*T,e[3]=_*T,e[4]=(m*t-o*d)*T,e[5]=(o*l-f*t)*T,e[6]=S*T,e[7]=(s*d-h*t)*T,e[8]=(c*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,c,f){const d=Math.cos(l),h=Math.sin(l);return this.set(s*d,s*h,-s*(d*c+h*f)+c+e,-o*h,o*d,-o*(-h*c+d*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(Qu.makeScale(e,t)),this}rotate(e){return this.premultiply(Qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qu=new vt;function V0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function oc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function iS(){const r=oc("canvas");return r.style.display="block",r}const Hm={};function Ko(r){r in Hm||(Hm[r]=!0,console.warn(r))}function rS(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function sS(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oS(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Rt={enabled:!0,workingColorSpace:so,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(r.r=Ks(r.r),r.g=Ks(r.g),r.b=Ks(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?dc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function qi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ks(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Gm=[.64,.33,.3,.6,.15,.06],Wm=[.2126,.7152,.0722],Xm=[.3127,.329],qm=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ym=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[so]:{primaries:Gm,whitePoint:Xm,transfer:dc,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:Wm,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:Gm,whitePoint:Xm,transfer:Lt,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:Wm,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}});let Ls;class aS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=oc("canvas")),Ls.width=e.width,Ls.height=e.height;const s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=qi(l[c]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(qi(t[s]/255)*255):t[s]=qi(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lS=0;class H0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?l.push(ef(o[c].image)):l.push(ef(o[c]))}else l=ef(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function ef(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?aS.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cS=0;class Mn extends oo{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,s=ts,o=ts,l=Si,c=ns,f=di,d=$i,h=Mn.DEFAULT_ANISOTROPY,m=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=os(),this.name="",this.source=new H0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $f:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Zf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $f:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Zf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=C0;Mn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,s=0,o=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const d=e.elements,h=d[0],m=d[4],y=d[8],_=d[1],S=d[5],M=d[9],T=d[2],x=d[6],v=d[10];if(Math.abs(m-_)<.01&&Math.abs(y-T)<.01&&Math.abs(M-x)<.01){if(Math.abs(m+_)<.1&&Math.abs(y+T)<.1&&Math.abs(M+x)<.1&&Math.abs(h+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(h+1)/2,w=(S+1)/2,O=(v+1)/2,I=(m+_)/4,B=(y+T)/4,q=(M+x)/4;return C>w&&C>O?C<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(C),o=I/s,l=B/s):w>O?w<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),s=I/o,l=q/o):O<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),s=B/l,o=q/l),this.set(s,o,l,t),this}let N=Math.sqrt((x-M)*(x-M)+(y-T)*(y-T)+(_-m)*(_-m));return Math.abs(N)<.001&&(N=1),this.x=(x-M)/N,this.y=(y-T)/N,this.z=(_-m)/N,this.w=Math.acos((h+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uS extends oo{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Mn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const c=s.count;for(let f=0;f<c;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new H0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends uS{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class G0 extends Mn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=hi,this.minFilter=hi,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fS extends Mn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=hi,this.minFilter=hi,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ao{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,c,f){let d=s[o+0],h=s[o+1],m=s[o+2],y=s[o+3];const _=l[c+0],S=l[c+1],M=l[c+2],T=l[c+3];if(f===0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=y;return}if(f===1){e[t+0]=_,e[t+1]=S,e[t+2]=M,e[t+3]=T;return}if(y!==T||d!==_||h!==S||m!==M){let x=1-f;const v=d*_+h*S+m*M+y*T,N=v>=0?1:-1,C=1-v*v;if(C>Number.EPSILON){const O=Math.sqrt(C),I=Math.atan2(O,v*N);x=Math.sin(x*I)/O,f=Math.sin(f*I)/O}const w=f*N;if(d=d*x+_*w,h=h*x+S*w,m=m*x+M*w,y=y*x+T*w,x===1-f){const O=1/Math.sqrt(d*d+h*h+m*m+y*y);d*=O,h*=O,m*=O,y*=O}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=y}static multiplyQuaternionsFlat(e,t,s,o,l,c){const f=s[o],d=s[o+1],h=s[o+2],m=s[o+3],y=l[c],_=l[c+1],S=l[c+2],M=l[c+3];return e[t]=f*M+m*y+d*S-h*_,e[t+1]=d*M+m*_+h*y-f*S,e[t+2]=h*M+m*S+f*_-d*y,e[t+3]=m*M-f*y-d*_-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,c=e._order,f=Math.cos,d=Math.sin,h=f(s/2),m=f(o/2),y=f(l/2),_=d(s/2),S=d(o/2),M=d(l/2);switch(c){case"XYZ":this._x=_*m*y+h*S*M,this._y=h*S*y-_*m*M,this._z=h*m*M+_*S*y,this._w=h*m*y-_*S*M;break;case"YXZ":this._x=_*m*y+h*S*M,this._y=h*S*y-_*m*M,this._z=h*m*M-_*S*y,this._w=h*m*y+_*S*M;break;case"ZXY":this._x=_*m*y-h*S*M,this._y=h*S*y+_*m*M,this._z=h*m*M+_*S*y,this._w=h*m*y-_*S*M;break;case"ZYX":this._x=_*m*y-h*S*M,this._y=h*S*y+_*m*M,this._z=h*m*M-_*S*y,this._w=h*m*y+_*S*M;break;case"YZX":this._x=_*m*y+h*S*M,this._y=h*S*y+_*m*M,this._z=h*m*M-_*S*y,this._w=h*m*y-_*S*M;break;case"XZY":this._x=_*m*y-h*S*M,this._y=h*S*y-_*m*M,this._z=h*m*M+_*S*y,this._w=h*m*y+_*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],c=t[1],f=t[5],d=t[9],h=t[2],m=t[6],y=t[10],_=s+f+y;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(m-d)*S,this._y=(l-h)*S,this._z=(c-o)*S}else if(s>f&&s>y){const S=2*Math.sqrt(1+s-f-y);this._w=(m-d)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(l+h)/S}else if(f>y){const S=2*Math.sqrt(1+f-s-y);this._w=(l-h)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(d+m)/S}else{const S=2*Math.sqrt(1+y-s-f);this._w=(c-o)/S,this._x=(l+h)/S,this._y=(d+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,c=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=s*m+c*f+o*h-l*d,this._y=o*m+c*d+l*f-s*h,this._z=l*m+c*h+s*d-o*f,this._w=c*m-s*f-o*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,c=this._w;let f=c*e._w+s*e._x+o*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=c,this._x=s,this._y=o,this._z=l,this;const d=1-f*f;if(d<=Number.EPSILON){const S=1-t;return this._w=S*c+t*this._w,this._x=S*s+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),m=Math.atan2(h,f),y=Math.sin((1-t)*m)/h,_=Math.sin(t*m)/h;return this._w=c*y+this._w*_,this._x=s*y+this._x*_,this._y=o*y+this._y*_,this._z=l*y+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,s=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,c=e.y,f=e.z,d=e.w,h=2*(c*o-f*s),m=2*(f*t-l*o),y=2*(l*s-c*t);return this.x=t+d*h+c*y-f*m,this.y=s+d*m+f*h-l*y,this.z=o+d*y+l*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,c=t.x,f=t.y,d=t.z;return this.x=o*d-l*f,this.y=l*c-s*d,this.z=s*f-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return tf.copy(this).projectOnVector(e),this.sub(tf)}reflect(e){return this.sub(tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(on(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tf=new W,jm=new ao;class pa{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,li):li.fromBufferAttribute(l,c),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Rl.copy(s.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Al.subVectors(this.max,Go),Ns.subVectors(e.a,Go),Ds.subVectors(e.b,Go),Is.subVectors(e.c,Go),vr.subVectors(Ds,Ns),_r.subVectors(Is,Ds),Xr.subVectors(Ns,Is);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Xr.z,Xr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Xr.z,0,-Xr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Xr.y,Xr.x,0];return!nf(t,Ns,Ds,Is,Al)||(t=[1,0,0,0,1,0,0,0,1],!nf(t,Ns,Ds,Is,Al))?!1:(Cl.crossVectors(vr,_r),t=[Cl.x,Cl.y,Cl.z],nf(t,Ns,Ds,Is,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ki=[new W,new W,new W,new W,new W,new W,new W,new W],li=new W,Rl=new pa,Ns=new W,Ds=new W,Is=new W,vr=new W,_r=new W,Xr=new W,Go=new W,Al=new W,Cl=new W,qr=new W;function nf(r,e,t,s,o){for(let l=0,c=r.length-3;l<=c;l+=3){qr.fromArray(r,l);const f=o.x*Math.abs(qr.x)+o.y*Math.abs(qr.y)+o.z*Math.abs(qr.z),d=e.dot(qr),h=t.dot(qr),m=s.dot(qr);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}const dS=new pa,Wo=new W,rf=new W;class Xd{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):dS.setFromPoints(e).getCenter(s);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const t=Wo.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Wo,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(rf)),this.expandByPoint(Wo.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new W,sf=new W,bl=new W,yr=new W,of=new W,Pl=new W,af=new W;class W0{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){sf.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(sf);const l=e.distanceTo(t)*.5,c=-this.direction.dot(bl),f=yr.dot(this.direction),d=-yr.dot(bl),h=yr.lengthSq(),m=Math.abs(1-c*c);let y,_,S,M;if(m>0)if(y=c*d-f,_=c*f-d,M=l*m,y>=0)if(_>=-M)if(_<=M){const T=1/m;y*=T,_*=T,S=y*(y+c*_+2*f)+_*(c*y+_+2*d)+h}else _=l,y=Math.max(0,-(c*_+f)),S=-y*y+_*(_+2*d)+h;else _=-l,y=Math.max(0,-(c*_+f)),S=-y*y+_*(_+2*d)+h;else _<=-M?(y=Math.max(0,-(-c*l+f)),_=y>0?-l:Math.min(Math.max(-l,-d),l),S=-y*y+_*(_+2*d)+h):_<=M?(y=0,_=Math.min(Math.max(-l,-d),l),S=_*(_+2*d)+h):(y=Math.max(0,-(c*l+f)),_=y>0?l:Math.min(Math.max(-l,-d),l),S=-y*y+_*(_+2*d)+h);else _=c>0?-l:l,y=Math.max(0,-(c*_+f)),S=-y*y+_*(_+2*d)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(sf).addScaledVector(bl,_),S}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);const s=Oi.dot(this.direction),o=Oi.dot(Oi)-s*s,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),f=s-c,d=s+c;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,c,f,d;const h=1/this.direction.x,m=1/this.direction.y,y=1/this.direction.z,_=this.origin;return h>=0?(s=(e.min.x-_.x)*h,o=(e.max.x-_.x)*h):(s=(e.max.x-_.x)*h,o=(e.min.x-_.x)*h),m>=0?(l=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),s>c||l>o||((l>s||isNaN(s))&&(s=l),(c<o||isNaN(o))&&(o=c),y>=0?(f=(e.min.z-_.z)*y,d=(e.max.z-_.z)*y):(f=(e.max.z-_.z)*y,d=(e.min.z-_.z)*y),s>d||f>o)||((f>s||s!==s)&&(s=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,s,o,l){of.subVectors(t,e),Pl.subVectors(s,e),af.crossVectors(of,Pl);let c=this.direction.dot(af),f;if(c>0){if(o)return null;f=1}else if(c<0)f=-1,c=-c;else return null;yr.subVectors(this.origin,e);const d=f*this.direction.dot(Pl.crossVectors(yr,Pl));if(d<0)return null;const h=f*this.direction.dot(of.cross(yr));if(h<0||d+h>c)return null;const m=-f*yr.dot(af);return m<0?null:this.at(m/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,s,o,l,c,f,d,h,m,y,_,S,M,T,x){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,f,d,h,m,y,_,S,M,T,x)}set(e,t,s,o,l,c,f,d,h,m,y,_,S,M,T,x){const v=this.elements;return v[0]=e,v[4]=t,v[8]=s,v[12]=o,v[1]=l,v[5]=c,v[9]=f,v[13]=d,v[2]=h,v[6]=m,v[10]=y,v[14]=_,v[3]=S,v[7]=M,v[11]=T,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/Fs.setFromMatrixColumn(e,0).length(),l=1/Fs.setFromMatrixColumn(e,1).length(),c=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,c=Math.cos(s),f=Math.sin(s),d=Math.cos(o),h=Math.sin(o),m=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const _=c*m,S=c*y,M=f*m,T=f*y;t[0]=d*m,t[4]=-d*y,t[8]=h,t[1]=S+M*h,t[5]=_-T*h,t[9]=-f*d,t[2]=T-_*h,t[6]=M+S*h,t[10]=c*d}else if(e.order==="YXZ"){const _=d*m,S=d*y,M=h*m,T=h*y;t[0]=_+T*f,t[4]=M*f-S,t[8]=c*h,t[1]=c*y,t[5]=c*m,t[9]=-f,t[2]=S*f-M,t[6]=T+_*f,t[10]=c*d}else if(e.order==="ZXY"){const _=d*m,S=d*y,M=h*m,T=h*y;t[0]=_-T*f,t[4]=-c*y,t[8]=M+S*f,t[1]=S+M*f,t[5]=c*m,t[9]=T-_*f,t[2]=-c*h,t[6]=f,t[10]=c*d}else if(e.order==="ZYX"){const _=c*m,S=c*y,M=f*m,T=f*y;t[0]=d*m,t[4]=M*h-S,t[8]=_*h+T,t[1]=d*y,t[5]=T*h+_,t[9]=S*h-M,t[2]=-h,t[6]=f*d,t[10]=c*d}else if(e.order==="YZX"){const _=c*d,S=c*h,M=f*d,T=f*h;t[0]=d*m,t[4]=T-_*y,t[8]=M*y+S,t[1]=y,t[5]=c*m,t[9]=-f*m,t[2]=-h*m,t[6]=S*y+M,t[10]=_-T*y}else if(e.order==="XZY"){const _=c*d,S=c*h,M=f*d,T=f*h;t[0]=d*m,t[4]=-y,t[8]=h*m,t[1]=_*y+T,t[5]=c*m,t[9]=S*y-M,t[2]=M*y-S,t[6]=f*m,t[10]=T*y+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hS,e,pS)}lookAt(e,t,s){const o=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),xr.crossVectors(s,On),xr.lengthSq()===0&&(Math.abs(s.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),xr.crossVectors(s,On)),xr.normalize(),Ul.crossVectors(On,xr),o[0]=xr.x,o[4]=Ul.x,o[8]=On.x,o[1]=xr.y,o[5]=Ul.y,o[9]=On.y,o[2]=xr.z,o[6]=Ul.z,o[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],f=s[4],d=s[8],h=s[12],m=s[1],y=s[5],_=s[9],S=s[13],M=s[2],T=s[6],x=s[10],v=s[14],N=s[3],C=s[7],w=s[11],O=s[15],I=o[0],B=o[4],q=o[8],U=o[12],A=o[1],k=o[5],te=o[9],G=o[13],Z=o[2],le=o[6],re=o[10],ge=o[14],V=o[3],ue=o[7],ae=o[11],z=o[15];return l[0]=c*I+f*A+d*Z+h*V,l[4]=c*B+f*k+d*le+h*ue,l[8]=c*q+f*te+d*re+h*ae,l[12]=c*U+f*G+d*ge+h*z,l[1]=m*I+y*A+_*Z+S*V,l[5]=m*B+y*k+_*le+S*ue,l[9]=m*q+y*te+_*re+S*ae,l[13]=m*U+y*G+_*ge+S*z,l[2]=M*I+T*A+x*Z+v*V,l[6]=M*B+T*k+x*le+v*ue,l[10]=M*q+T*te+x*re+v*ae,l[14]=M*U+T*G+x*ge+v*z,l[3]=N*I+C*A+w*Z+O*V,l[7]=N*B+C*k+w*le+O*ue,l[11]=N*q+C*te+w*re+O*ae,l[15]=N*U+C*G+w*ge+O*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],c=e[1],f=e[5],d=e[9],h=e[13],m=e[2],y=e[6],_=e[10],S=e[14],M=e[3],T=e[7],x=e[11],v=e[15];return M*(+l*d*y-o*h*y-l*f*_+s*h*_+o*f*S-s*d*S)+T*(+t*d*S-t*h*_+l*c*_-o*c*S+o*h*m-l*d*m)+x*(+t*h*y-t*f*S-l*c*y+s*c*S+l*f*m-s*h*m)+v*(-o*f*m-t*d*y+t*f*_+o*c*y-s*c*_+s*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],y=e[9],_=e[10],S=e[11],M=e[12],T=e[13],x=e[14],v=e[15],N=y*x*h-T*_*h+T*d*S-f*x*S-y*d*v+f*_*v,C=M*_*h-m*x*h-M*d*S+c*x*S+m*d*v-c*_*v,w=m*T*h-M*y*h+M*f*S-c*T*S-m*f*v+c*y*v,O=M*y*d-m*T*d-M*f*_+c*T*_+m*f*x-c*y*x,I=t*N+s*C+o*w+l*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return e[0]=N*B,e[1]=(T*_*l-y*x*l-T*o*S+s*x*S+y*o*v-s*_*v)*B,e[2]=(f*x*l-T*d*l+T*o*h-s*x*h-f*o*v+s*d*v)*B,e[3]=(y*d*l-f*_*l-y*o*h+s*_*h+f*o*S-s*d*S)*B,e[4]=C*B,e[5]=(m*x*l-M*_*l+M*o*S-t*x*S-m*o*v+t*_*v)*B,e[6]=(M*d*l-c*x*l-M*o*h+t*x*h+c*o*v-t*d*v)*B,e[7]=(c*_*l-m*d*l+m*o*h-t*_*h-c*o*S+t*d*S)*B,e[8]=w*B,e[9]=(M*y*l-m*T*l-M*s*S+t*T*S+m*s*v-t*y*v)*B,e[10]=(c*T*l-M*f*l+M*s*h-t*T*h-c*s*v+t*f*v)*B,e[11]=(m*f*l-c*y*l-m*s*h+t*y*h+c*s*S-t*f*S)*B,e[12]=O*B,e[13]=(m*T*o-M*y*o+M*s*_-t*T*_-m*s*x+t*y*x)*B,e[14]=(M*f*o-c*T*o-M*s*d+t*T*d+c*s*x-t*f*x)*B,e[15]=(c*y*o-m*f*o+m*s*d-t*y*d-c*s*_+t*f*_)*B,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,c=e.x,f=e.y,d=e.z,h=l*c,m=l*f;return this.set(h*c+s,h*f-o*d,h*d+o*f,0,h*f+o*d,m*f+s,m*d-o*c,0,h*d-o*f,m*d+o*c,l*d*d+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,c){return this.set(1,s,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,c=t._y,f=t._z,d=t._w,h=l+l,m=c+c,y=f+f,_=l*h,S=l*m,M=l*y,T=c*m,x=c*y,v=f*y,N=d*h,C=d*m,w=d*y,O=s.x,I=s.y,B=s.z;return o[0]=(1-(T+v))*O,o[1]=(S+w)*O,o[2]=(M-C)*O,o[3]=0,o[4]=(S-w)*I,o[5]=(1-(_+v))*I,o[6]=(x+N)*I,o[7]=0,o[8]=(M+C)*B,o[9]=(x-N)*B,o[10]=(1-(_+T))*B,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=Fs.set(o[0],o[1],o[2]).length();const c=Fs.set(o[4],o[5],o[6]).length(),f=Fs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],ci.copy(this);const h=1/l,m=1/c,y=1/f;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=m,ci.elements[5]*=m,ci.elements[6]*=m,ci.elements[8]*=y,ci.elements[9]*=y,ci.elements[10]*=y,t.setFromRotationMatrix(ci),s.x=l,s.y=c,s.z=f,this}makePerspective(e,t,s,o,l,c,f=Xi){const d=this.elements,h=2*l/(t-e),m=2*l/(s-o),y=(t+e)/(t-e),_=(s+o)/(s-o);let S,M;if(f===Xi)S=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(f===sc)S=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=h,d[4]=0,d[8]=y,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,s,o,l,c,f=Xi){const d=this.elements,h=1/(t-e),m=1/(s-o),y=1/(c-l),_=(t+e)*h,S=(s+o)*m;let M,T;if(f===Xi)M=(c+l)*y,T=-2*y;else if(f===sc)M=l*y,T=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-S,d[2]=0,d[6]=0,d[10]=T,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Fs=new W,ci=new It,hS=new W(0,0,0),pS=new W(1,1,1),xr=new W,Ul=new W,On=new W,$m=new It,Zm=new ao;class wi{constructor(e=0,t=0,s=0,o=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],c=o[4],f=o[8],d=o[1],h=o[5],m=o[9],y=o[2],_=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-on(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(on(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-y,S),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-on(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class qd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mS=0;const Km=new W,ks=new ao,zi=new It,Ll=new W,Xo=new W,gS=new W,vS=new ao,Jm=new W(1,0,0),Qm=new W(0,1,0),eg=new W(0,0,1),tg={type:"added"},_S={type:"removed"},Os={type:"childadded",child:null},lf={type:"childremoved",child:null};class wn extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new W,t=new wi,s=new ao,o=new W(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new It},normalMatrix:{value:new vt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(eg,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Ll.copy(e):Ll.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Xo,Ll,this.up):zi.lookAt(Ll,Xo,this.up),this.quaternion.setFromRotationMatrix(zi),o&&(zi.extractRotation(o.matrixWorld),ks.setFromRotationMatrix(zi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tg),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_S),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tg),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,gS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,vS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const y=d[h];l(e.shapes,y)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(l(e.materials,this.material[d]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(l(e.animations,d))}}if(t){const f=c(e.geometries),d=c(e.materials),h=c(e.textures),m=c(e.images),y=c(e.shapes),_=c(e.skeletons),S=c(e.animations),M=c(e.nodes);f.length>0&&(s.geometries=f),d.length>0&&(s.materials=d),h.length>0&&(s.textures=h),m.length>0&&(s.images=m),y.length>0&&(s.shapes=y),_.length>0&&(s.skeletons=_),S.length>0&&(s.animations=S),M.length>0&&(s.nodes=M)}return s.object=o,s;function c(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}wn.DEFAULT_UP=new W(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new W,Bi=new W,cf=new W,Vi=new W,zs=new W,Bs=new W,ng=new W,uf=new W,ff=new W,df=new W,hf=new Nt,pf=new Nt,mf=new Nt;class fi{constructor(e=new W,t=new W,s=new W){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),ui.subVectors(e,t),o.cross(ui);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){ui.subVectors(o,t),Bi.subVectors(s,t),cf.subVectors(e,t);const c=ui.dot(ui),f=ui.dot(Bi),d=ui.dot(cf),h=Bi.dot(Bi),m=Bi.dot(cf),y=c*h-f*f;if(y===0)return l.set(0,0,0),null;const _=1/y,S=(h*d-f*m)*_,M=(c*m-f*d)*_;return l.set(1-S-M,M,S)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,s,o,l,c,f,d){return this.getBarycoord(e,t,s,o,Vi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,Vi.x),d.addScaledVector(c,Vi.y),d.addScaledVector(f,Vi.z),d)}static getInterpolatedAttribute(e,t,s,o,l,c){return hf.setScalar(0),pf.setScalar(0),mf.setScalar(0),hf.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,s),mf.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(hf,l.x),c.addScaledVector(pf,l.y),c.addScaledVector(mf,l.z),c}static isFrontFacing(e,t,s,o){return ui.subVectors(s,t),Bi.subVectors(e,t),ui.cross(Bi).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return fi.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let c,f;zs.subVectors(o,s),Bs.subVectors(l,s),uf.subVectors(e,s);const d=zs.dot(uf),h=Bs.dot(uf);if(d<=0&&h<=0)return t.copy(s);ff.subVectors(e,o);const m=zs.dot(ff),y=Bs.dot(ff);if(m>=0&&y<=m)return t.copy(o);const _=d*y-m*h;if(_<=0&&d>=0&&m<=0)return c=d/(d-m),t.copy(s).addScaledVector(zs,c);df.subVectors(e,l);const S=zs.dot(df),M=Bs.dot(df);if(M>=0&&S<=M)return t.copy(l);const T=S*h-d*M;if(T<=0&&h>=0&&M<=0)return f=h/(h-M),t.copy(s).addScaledVector(Bs,f);const x=m*M-S*y;if(x<=0&&y-m>=0&&S-M>=0)return ng.subVectors(l,o),f=(y-m)/(y-m+(S-M)),t.copy(o).addScaledVector(ng,f);const v=1/(x+T+_);return c=T*v,f=_*v,t.copy(s).addScaledVector(zs,c).addScaledVector(Bs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function gf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Mt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Rt.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Rt.workingColorSpace){if(e=Wd(e,1),t=on(t,0,1),s=on(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=gf(c,l,e+1/3),this.g=gf(c,l,e),this.b=gf(c,l,e-1/3)}return Rt.toWorkingColorSpace(this,o),this}setStyle(e,t=Kn){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const s=X0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Rt.fromWorkingColorSpace(gn.copy(this),e),Math.round(on(gn.r*255,0,255))*65536+Math.round(on(gn.g*255,0,255))*256+Math.round(on(gn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(gn.copy(this),t);const s=gn.r,o=gn.g,l=gn.b,c=Math.max(s,o,l),f=Math.min(s,o,l);let d,h;const m=(f+c)/2;if(f===c)d=0,h=0;else{const y=c-f;switch(h=m<=.5?y/(c+f):y/(2-c-f),c){case s:d=(o-l)/y+(o<l?6:0);break;case o:d=(l-s)/y+2;break;case l:d=(s-o)/y+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Kn){Rt.fromWorkingColorSpace(gn.copy(this),e);const t=gn.r,s=gn.g,o=gn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Nl);const s=ta(Sr.h,Nl.h,t),o=ta(Sr.s,Nl.s,t),l=ta(Sr.l,Nl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Mt;Mt.NAMES=X0;let yS=0;class ma extends oo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=os(),this.name="",this.blending=$s,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=zf,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(s.blending=this.blending),this.side!==Cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Of&&(s.blendSrc=this.blendSrc),this.blendDst!==zf&&(s.blendDst=this.blendDst),this.blendEquation!==Qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Om&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const c=[];for(const f in l){const d=l[f];delete d.metadata,c.push(d)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yd extends ma{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=A0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new W,Dl=new ze;class Mi{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=zm,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Xs(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Sn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array),o=Sn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),s=Sn(s,this.array),o=Sn(o,this.array),l=Sn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zm&&(e.usage=this.usage),e}}class q0 extends Mi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Y0 extends Mi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Yi extends Mi{constructor(e,t,s){super(new Float32Array(e),t,s)}}let xS=0;const $n=new It,vf=new wn,Vs=new W,zn=new pa,qo=new pa,sn=new W;class Pr extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V0(e)?Y0:q0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new vt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,s){return $n.makeTranslation(e,t,s),this.applyMatrix4($n),this}scale(e,t,s){return $n.makeScale(e,t,s),this.applyMatrix4($n),this}lookAt(e){return vf.lookAt(e),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Yi(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];zn.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const s=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];qo.setFromBufferAttribute(f),this.morphTargetsRelative?(sn.addVectors(zn.min,qo.min),zn.expandByPoint(sn),sn.addVectors(zn.max,qo.max),zn.expandByPoint(sn)):(zn.expandByPoint(qo.min),zn.expandByPoint(qo.max))}zn.getCenter(s);let o=0;for(let l=0,c=e.count;l<c;l++)sn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(sn));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)sn.fromBufferAttribute(f,h),d&&(Vs.fromBufferAttribute(e,h),sn.add(Vs)),o=Math.max(o,s.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*s.count),4));const c=this.getAttribute("tangent"),f=[],d=[];for(let q=0;q<s.count;q++)f[q]=new W,d[q]=new W;const h=new W,m=new W,y=new W,_=new ze,S=new ze,M=new ze,T=new W,x=new W;function v(q,U,A){h.fromBufferAttribute(s,q),m.fromBufferAttribute(s,U),y.fromBufferAttribute(s,A),_.fromBufferAttribute(l,q),S.fromBufferAttribute(l,U),M.fromBufferAttribute(l,A),m.sub(h),y.sub(h),S.sub(_),M.sub(_);const k=1/(S.x*M.y-M.x*S.y);isFinite(k)&&(T.copy(m).multiplyScalar(M.y).addScaledVector(y,-S.y).multiplyScalar(k),x.copy(y).multiplyScalar(S.x).addScaledVector(m,-M.x).multiplyScalar(k),f[q].add(T),f[U].add(T),f[A].add(T),d[q].add(x),d[U].add(x),d[A].add(x))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let q=0,U=N.length;q<U;++q){const A=N[q],k=A.start,te=A.count;for(let G=k,Z=k+te;G<Z;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const C=new W,w=new W,O=new W,I=new W;function B(q){O.fromBufferAttribute(o,q),I.copy(O);const U=f[q];C.copy(U),C.sub(O.multiplyScalar(O.dot(U))).normalize(),w.crossVectors(I,U);const k=w.dot(d[q])<0?-1:1;c.setXYZW(q,C.x,C.y,C.z,k)}for(let q=0,U=N.length;q<U;++q){const A=N[q],k=A.start,te=A.count;for(let G=k,Z=k+te;G<Z;G+=3)B(e.getX(G+0)),B(e.getX(G+1)),B(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let _=0,S=s.count;_<S;_++)s.setXYZ(_,0,0,0);const o=new W,l=new W,c=new W,f=new W,d=new W,h=new W,m=new W,y=new W;if(e)for(let _=0,S=e.count;_<S;_+=3){const M=e.getX(_+0),T=e.getX(_+1),x=e.getX(_+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,T),c.fromBufferAttribute(t,x),m.subVectors(c,l),y.subVectors(o,l),m.cross(y),f.fromBufferAttribute(s,M),d.fromBufferAttribute(s,T),h.fromBufferAttribute(s,x),f.add(m),d.add(m),h.add(m),s.setXYZ(M,f.x,f.y,f.z),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(x,h.x,h.y,h.z)}else for(let _=0,S=t.count;_<S;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,l),y.subVectors(o,l),m.cross(y),s.setXYZ(_+0,m.x,m.y,m.z),s.setXYZ(_+1,m.x,m.y,m.z),s.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(f,d){const h=f.array,m=f.itemSize,y=f.normalized,_=new h.constructor(d.length*m);let S=0,M=0;for(let T=0,x=d.length;T<x;T++){f.isInterleavedBufferAttribute?S=d[T]*f.data.stride+f.offset:S=d[T]*m;for(let v=0;v<m;v++)_[M++]=h[S++]}return new Mi(_,m,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pr,s=this.index.array,o=this.attributes;for(const f in o){const d=o[f],h=e(d,s);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const d=[],h=l[f];for(let m=0,y=h.length;m<y;m++){const _=h[m],S=e(_,s);d.push(S)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,d=c.length;f<d;f++){const h=c[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const d in s){const h=s[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let y=0,_=h.length;y<_;y++){const S=h[y];m.push(S.toJSON(e.data))}m.length>0&&(o[d]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],y=l[h];for(let _=0,S=y.length;_<S;_++)m.push(y[_].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const y=c[h];this.addGroup(y.start,y.count,y.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ig=new It,Yr=new W0,Il=new Xd,rg=new W,Fl=new W,kl=new W,Ol=new W,_f=new W,zl=new W,sg=new W,Bl=new W;class Qn extends wn{constructor(e=new Pr,t=new Yd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){zl.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=f[d],y=l[d];m!==0&&(_f.fromBufferAttribute(y,e),c?zl.addScaledVector(_f,m):zl.addScaledVector(_f.sub(t),m))}t.add(zl)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Il.copy(s.boundingSphere),Il.applyMatrix4(l),Yr.copy(e.ray).recast(e.near),!(Il.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Il,rg)===null||Yr.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(ig.copy(l).invert(),Yr.copy(e.ray).applyMatrix4(ig),!(s.boundingBox!==null&&Yr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,s){let o;const l=this.geometry,c=this.material,f=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,y=l.attributes.normal,_=l.groups,S=l.drawRange;if(f!==null)if(Array.isArray(c))for(let M=0,T=_.length;M<T;M++){const x=_[M],v=c[x.materialIndex],N=Math.max(x.start,S.start),C=Math.min(f.count,Math.min(x.start+x.count,S.start+S.count));for(let w=N,O=C;w<O;w+=3){const I=f.getX(w),B=f.getX(w+1),q=f.getX(w+2);o=Vl(this,v,e,s,h,m,y,I,B,q),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(f.count,S.start+S.count);for(let x=M,v=T;x<v;x+=3){const N=f.getX(x),C=f.getX(x+1),w=f.getX(x+2);o=Vl(this,c,e,s,h,m,y,N,C,w),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,T=_.length;M<T;M++){const x=_[M],v=c[x.materialIndex],N=Math.max(x.start,S.start),C=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let w=N,O=C;w<O;w+=3){const I=w,B=w+1,q=w+2;o=Vl(this,v,e,s,h,m,y,I,B,q),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let x=M,v=T;x<v;x+=3){const N=x,C=x+1,w=x+2;o=Vl(this,c,e,s,h,m,y,N,C,w),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function SS(r,e,t,s,o,l,c,f){let d;if(e.side===Nn?d=s.intersectTriangle(c,l,o,!0,f):d=s.intersectTriangle(o,l,c,e.side===Cr,f),d===null)return null;Bl.copy(f),Bl.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Bl);return h<t.near||h>t.far?null:{distance:h,point:Bl.clone(),object:r}}function Vl(r,e,t,s,o,l,c,f,d,h){r.getVertexPosition(f,Fl),r.getVertexPosition(d,kl),r.getVertexPosition(h,Ol);const m=SS(r,e,t,s,Fl,kl,Ol,sg);if(m){const y=new W;fi.getBarycoord(sg,Fl,kl,Ol,y),o&&(m.uv=fi.getInterpolatedAttribute(o,f,d,h,y,new ze)),l&&(m.uv1=fi.getInterpolatedAttribute(l,f,d,h,y,new ze)),c&&(m.normal=fi.getInterpolatedAttribute(c,f,d,h,y,new W),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const _={a:f,b:d,c:h,normal:new W,materialIndex:0};fi.getNormal(Fl,kl,Ol,_.normal),m.face=_,m.barycoord=y}return m}class lo extends Pr{constructor(e=1,t=1,s=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:c};const f=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const d=[],h=[],m=[],y=[];let _=0,S=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,o,c,2),M("x","z","y",1,-1,e,s,-t,o,c,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(d),this.setAttribute("position",new Yi(h,3)),this.setAttribute("normal",new Yi(m,3)),this.setAttribute("uv",new Yi(y,2));function M(T,x,v,N,C,w,O,I,B,q,U){const A=w/B,k=O/q,te=w/2,G=O/2,Z=I/2,le=B+1,re=q+1;let ge=0,V=0;const ue=new W;for(let ae=0;ae<re;ae++){const z=ae*k-G;for(let ne=0;ne<le;ne++){const Ue=ne*A-te;ue[T]=Ue*N,ue[x]=z*C,ue[v]=Z,h.push(ue.x,ue.y,ue.z),ue[T]=0,ue[x]=0,ue[v]=I>0?1:-1,m.push(ue.x,ue.y,ue.z),y.push(ne/B),y.push(1-ae/q),ge+=1}}for(let ae=0;ae<q;ae++)for(let z=0;z<B;z++){const ne=_+z+le*ae,Ue=_+z+le*(ae+1),ee=_+(z+1)+le*(ae+1),he=_+(z+1)+le*ae;d.push(ne,Ue,he),d.push(Ue,ee,he),V+=6}f.addGroup(S,V,U),S+=V,_+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function En(r){const e={};for(let t=0;t<r.length;t++){const s=ro(r[t]);for(const o in s)e[o]=s[o]}return e}function ES(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function j0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const MS={clone:ro,merge:En};var wS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class br extends ma{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wS,this.fragmentShader=TS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=ES(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class $0 extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Er=new W,og=new ze,ag=new ze;class Bn extends $0{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,og,ag),t.subVectors(ag,og)}setViewOffset(e,t,s,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ea*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;l+=c.offsetX*o/d,t-=c.offsetY*s/h,o*=c.width/d,s*=c.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Gs=1;class RS extends wn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Bn(Hs,Gs,e,t);o.layers=this.layers,this.add(o);const l=new Bn(Hs,Gs,e,t);l.layers=this.layers,this.add(l);const c=new Bn(Hs,Gs,e,t);c.layers=this.layers,this.add(c);const f=new Bn(Hs,Gs,e,t);f.layers=this.layers,this.add(f);const d=new Bn(Hs,Gs,e,t);d.layers=this.layers,this.add(d);const h=new Bn(Hs,Gs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,c,f,d]=t;for(const h of t)this.remove(h);if(e===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===sc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,d,h,m]=this.children,y=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,c),e.setRenderTarget(s,2,o),e.render(t,f),e.setRenderTarget(s,3,o),e.render(t,d),e.setRenderTarget(s,4,o),e.render(t,h),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(t,m),e.setRenderTarget(y,_,S),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class Z0 extends Mn{constructor(e,t,s,o,l,c,f,d,h,m){e=e!==void 0?e:[],t=t!==void 0?t:eo,super(e,t,s,o,l,c,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class AS extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Z0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new lo(5,5,5),l=new br({name:"CubemapFromEquirect",uniforms:ro(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Nn,blending:Tr});l.uniforms.tEquirect.value=t;const c=new Qn(o,l),f=t.minFilter;return t.minFilter===ns&&(t.minFilter=Si),new RS(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,o);e.setRenderTarget(l)}}const yf=new W,CS=new W,bS=new vt;class Kr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=yf.subVectors(s,t).cross(CS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(yf),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||bS.getNormalMatrix(e),o=this.coplanarPoint(yf).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new Xd,Hl=new W;class jd{constructor(e=new Kr,t=new Kr,s=new Kr,o=new Kr,l=new Kr,c=new Kr){this.planes=[e,t,s,o,l,c]}set(e,t,s,o,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(o),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Xi){const s=this.planes,o=e.elements,l=o[0],c=o[1],f=o[2],d=o[3],h=o[4],m=o[5],y=o[6],_=o[7],S=o[8],M=o[9],T=o[10],x=o[11],v=o[12],N=o[13],C=o[14],w=o[15];if(s[0].setComponents(d-l,_-h,x-S,w-v).normalize(),s[1].setComponents(d+l,_+h,x+S,w+v).normalize(),s[2].setComponents(d+c,_+m,x+M,w+N).normalize(),s[3].setComponents(d-c,_-m,x-M,w-N).normalize(),s[4].setComponents(d-f,_-y,x-T,w-C).normalize(),t===Xi)s[5].setComponents(d+f,_+y,x+T,w+C).normalize();else if(t===sc)s[5].setComponents(f,y,T,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Hl.x=o.normal.x>0?e.max.x:e.min.x,Hl.y=o.normal.y>0?e.max.y:e.min.y,Hl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function K0(){let r=null,e=!1,t=null,s=null;function o(l,c){t(l,c),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function PS(r){const e=new WeakMap;function t(f,d){const h=f.array,m=f.usage,y=h.byteLength,_=r.createBuffer();r.bindBuffer(d,_),r.bufferData(d,h,m),f.onUploadCallback();let S;if(h instanceof Float32Array)S=r.FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=r.SHORT;else if(h instanceof Uint32Array)S=r.UNSIGNED_INT;else if(h instanceof Int32Array)S=r.INT;else if(h instanceof Int8Array)S=r.BYTE;else if(h instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:y}}function s(f,d,h){const m=d.array,y=d.updateRanges;if(r.bindBuffer(h,f),y.length===0)r.bufferSubData(h,0,m);else{y.sort((S,M)=>S.start-M.start);let _=0;for(let S=1;S<y.length;S++){const M=y[_],T=y[S];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++_,y[_]=T)}y.length=_+1;for(let S=0,M=y.length;S<M;S++){const T=y[S];r.bufferSubData(h,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=e.get(f);d&&(r.deleteBuffer(d.buffer),e.delete(f))}function c(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,f,d),h.version=f.version}}return{get:o,remove:l,update:c}}class ga extends Pr{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,c=t/2,f=Math.floor(s),d=Math.floor(o),h=f+1,m=d+1,y=e/f,_=t/d,S=[],M=[],T=[],x=[];for(let v=0;v<m;v++){const N=v*_-c;for(let C=0;C<h;C++){const w=C*y-l;M.push(w,-N,0),T.push(0,0,1),x.push(C/f),x.push(1-v/d)}}for(let v=0;v<d;v++)for(let N=0;N<f;N++){const C=N+h*v,w=N+h*(v+1),O=N+1+h*(v+1),I=N+1+h*v;S.push(C,w,I),S.push(w,O,I)}this.setIndex(S),this.setAttribute("position",new Yi(M,3)),this.setAttribute("normal",new Yi(T,3)),this.setAttribute("uv",new Yi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.width,e.height,e.widthSegments,e.heightSegments)}}var US=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LS=`#ifdef USE_ALPHAHASH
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
#endif`,NS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kS=`#ifdef USE_AOMAP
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
#endif`,OS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zS=`#ifdef USE_BATCHING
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
#endif`,BS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WS=`#ifdef USE_IRIDESCENCE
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
#endif`,XS=`#ifdef USE_BUMPMAP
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
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$S=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e1=`#define PI 3.141592653589793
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
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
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
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C1=`PhysicalMaterial material;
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
#endif`,b1=`struct PhysicalMaterial {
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
}`,P1=`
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,eE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mE=`float getShadowMask() {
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
}`,gE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vE=`#ifdef USE_SKINNING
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
#endif`,_E=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yE=`#ifdef USE_SKINNING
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
#endif`,xE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ME=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wE=`#ifdef USE_TRANSMISSION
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
#endif`,TE=`#ifdef USE_TRANSMISSION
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
#endif`,RE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UE=`uniform sampler2D t2D;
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
}`,LE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`#include <common>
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
}`,kE=`#if DEPTH_PACKING == 3200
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
}`,OE=`#define DISTANCE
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
}`,zE=`#define DISTANCE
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
}`,BE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HE=`uniform float scale;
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
}`,GE=`uniform vec3 diffuse;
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
}`,WE=`#include <common>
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
}`,XE=`uniform vec3 diffuse;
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
}`,qE=`#define LAMBERT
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
}`,YE=`#define LAMBERT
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
}`,jE=`#define MATCAP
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
}`,$E=`#define MATCAP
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
}`,ZE=`#define NORMAL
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
}`,KE=`#define NORMAL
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
}`,JE=`#define PHONG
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
}`,QE=`#define PHONG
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
}`,eM=`#define STANDARD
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
}`,tM=`#define STANDARD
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
}`,nM=`#define TOON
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
}`,iM=`#define TOON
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
}`,rM=`uniform float size;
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
}`,sM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 color;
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
}`,lM=`uniform float rotation;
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
}`,cM=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:US,alphahash_pars_fragment:LS,alphamap_fragment:NS,alphamap_pars_fragment:DS,alphatest_fragment:IS,alphatest_pars_fragment:FS,aomap_fragment:kS,aomap_pars_fragment:OS,batching_pars_vertex:zS,batching_vertex:BS,begin_vertex:VS,beginnormal_vertex:HS,bsdfs:GS,iridescence_fragment:WS,bumpmap_pars_fragment:XS,clipping_planes_fragment:qS,clipping_planes_pars_fragment:YS,clipping_planes_pars_vertex:jS,clipping_planes_vertex:$S,color_fragment:ZS,color_pars_fragment:KS,color_pars_vertex:JS,color_vertex:QS,common:e1,cube_uv_reflection_fragment:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:r1,emissivemap_fragment:s1,emissivemap_pars_fragment:o1,colorspace_fragment:a1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:u1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:M1,envmap_vertex:h1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:v1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:y1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:S1,lights_pars_begin:E1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:R1,lights_phong_pars_fragment:A1,lights_physical_fragment:C1,lights_physical_pars_fragment:b1,lights_fragment_begin:P1,lights_fragment_maps:U1,lights_fragment_end:L1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:I1,logdepthbuf_vertex:F1,map_fragment:k1,map_pars_fragment:O1,map_particle_fragment:z1,map_particle_pars_fragment:B1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:H1,morphinstance_vertex:G1,morphcolor_vertex:W1,morphnormal_vertex:X1,morphtarget_pars_vertex:q1,morphtarget_vertex:Y1,normal_fragment_begin:j1,normal_fragment_maps:$1,normal_pars_fragment:Z1,normal_pars_vertex:K1,normal_vertex:J1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:eE,clearcoat_normal_fragment_maps:tE,clearcoat_pars_fragment:nE,iridescence_pars_fragment:iE,opaque_fragment:rE,packing:sE,premultiplied_alpha_fragment:oE,project_vertex:aE,dithering_fragment:lE,dithering_pars_fragment:cE,roughnessmap_fragment:uE,roughnessmap_pars_fragment:fE,shadowmap_pars_fragment:dE,shadowmap_pars_vertex:hE,shadowmap_vertex:pE,shadowmask_pars_fragment:mE,skinbase_vertex:gE,skinning_pars_vertex:vE,skinning_vertex:_E,skinnormal_vertex:yE,specularmap_fragment:xE,specularmap_pars_fragment:SE,tonemapping_fragment:EE,tonemapping_pars_fragment:ME,transmission_fragment:wE,transmission_pars_fragment:TE,uv_pars_fragment:RE,uv_pars_vertex:AE,uv_vertex:CE,worldpos_vertex:bE,background_vert:PE,background_frag:UE,backgroundCube_vert:LE,backgroundCube_frag:NE,cube_vert:DE,cube_frag:IE,depth_vert:FE,depth_frag:kE,distanceRGBA_vert:OE,distanceRGBA_frag:zE,equirect_vert:BE,equirect_frag:VE,linedashed_vert:HE,linedashed_frag:GE,meshbasic_vert:WE,meshbasic_frag:XE,meshlambert_vert:qE,meshlambert_frag:YE,meshmatcap_vert:jE,meshmatcap_frag:$E,meshnormal_vert:ZE,meshnormal_frag:KE,meshphong_vert:JE,meshphong_frag:QE,meshphysical_vert:eM,meshphysical_frag:tM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:rM,points_frag:sM,shadow_vert:oM,shadow_frag:aM,sprite_vert:lM,sprite_frag:cM},ke={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},xi={basic:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:En([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:En([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:En([ke.points,ke.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:En([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:En([ke.common,ke.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:En([ke.sprite,ke.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:En([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:En([ke.lights,ke.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};xi.physical={uniforms:En([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Gl={r:0,b:0,g:0},$r=new wi,uM=new It;function fM(r,e,t,s,o,l,c){const f=new Mt(0);let d=l===!0?0:1,h,m,y=null,_=0,S=null;function M(N){let C=N.isScene===!0?N.background:null;return C&&C.isTexture&&(C=(N.backgroundBlurriness>0?t:e).get(C)),C}function T(N){let C=!1;const w=M(N);w===null?v(f,d):w&&w.isColor&&(v(w,1),C=!0);const O=r.xr.getEnvironmentBlendMode();O==="additive"?s.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,c),(r.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(N,C){const w=M(C);w&&(w.isCubeTexture||w.mapping===fc)?(m===void 0&&(m=new Qn(new lo(1,1,1),new br({name:"BackgroundCubeMaterial",uniforms:ro(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),$r.copy(C.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler($r)),m.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Lt,(y!==w||_!==w.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,y=w,_=w.version,S=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Qn(new ga(2,2),new br({name:"BackgroundMaterial",uniforms:ro(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(y!==w||_!==w.version||S!==r.toneMapping)&&(h.material.needsUpdate=!0,y=w,_=w.version,S=r.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null))}function v(N,C){N.getRGB(Gl,j0(r)),s.buffers.color.setClear(Gl.r,Gl.g,Gl.b,C,c)}return{getClearColor:function(){return f},setClearColor:function(N,C=1){f.set(N),d=C,v(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,v(f,d)},render:T,addToRenderList:x}}function dM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=_(null);let l=o,c=!1;function f(A,k,te,G,Z){let le=!1;const re=y(G,te,k);l!==re&&(l=re,h(l.object)),le=S(A,G,te,Z),le&&M(A,G,te,Z),Z!==null&&e.update(Z,r.ELEMENT_ARRAY_BUFFER),(le||c)&&(c=!1,w(A,k,te,G),Z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return r.createVertexArray()}function h(A){return r.bindVertexArray(A)}function m(A){return r.deleteVertexArray(A)}function y(A,k,te){const G=te.wireframe===!0;let Z=s[A.id];Z===void 0&&(Z={},s[A.id]=Z);let le=Z[k.id];le===void 0&&(le={},Z[k.id]=le);let re=le[G];return re===void 0&&(re=_(d()),le[G]=re),re}function _(A){const k=[],te=[],G=[];for(let Z=0;Z<t;Z++)k[Z]=0,te[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:te,attributeDivisors:G,object:A,attributes:{},index:null}}function S(A,k,te,G){const Z=l.attributes,le=k.attributes;let re=0;const ge=te.getAttributes();for(const V in ge)if(ge[V].location>=0){const ae=Z[V];let z=le[V];if(z===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),ae===void 0||ae.attribute!==z||z&&ae.data!==z.data)return!0;re++}return l.attributesNum!==re||l.index!==G}function M(A,k,te,G){const Z={},le=k.attributes;let re=0;const ge=te.getAttributes();for(const V in ge)if(ge[V].location>=0){let ae=le[V];ae===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const z={};z.attribute=ae,ae&&ae.data&&(z.data=ae.data),Z[V]=z,re++}l.attributes=Z,l.attributesNum=re,l.index=G}function T(){const A=l.newAttributes;for(let k=0,te=A.length;k<te;k++)A[k]=0}function x(A){v(A,0)}function v(A,k){const te=l.newAttributes,G=l.enabledAttributes,Z=l.attributeDivisors;te[A]=1,G[A]===0&&(r.enableVertexAttribArray(A),G[A]=1),Z[A]!==k&&(r.vertexAttribDivisor(A,k),Z[A]=k)}function N(){const A=l.newAttributes,k=l.enabledAttributes;for(let te=0,G=k.length;te<G;te++)k[te]!==A[te]&&(r.disableVertexAttribArray(te),k[te]=0)}function C(A,k,te,G,Z,le,re){re===!0?r.vertexAttribIPointer(A,k,te,Z,le):r.vertexAttribPointer(A,k,te,G,Z,le)}function w(A,k,te,G){T();const Z=G.attributes,le=te.getAttributes(),re=k.defaultAttributeValues;for(const ge in le){const V=le[ge];if(V.location>=0){let ue=Z[ge];if(ue===void 0&&(ge==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),ge==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const ae=ue.normalized,z=ue.itemSize,ne=e.get(ue);if(ne===void 0)continue;const Ue=ne.buffer,ee=ne.type,he=ne.bytesPerElement,we=ee===r.INT||ee===r.UNSIGNED_INT||ue.gpuType===Od;if(ue.isInterleavedBufferAttribute){const _e=ue.data,fe=_e.stride,xe=ue.offset;if(_e.isInstancedInterleavedBuffer){for(let De=0;De<V.locationSize;De++)v(V.location+De,_e.meshPerAttribute);A.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let De=0;De<V.locationSize;De++)x(V.location+De);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let De=0;De<V.locationSize;De++)C(V.location+De,z/V.locationSize,ee,ae,fe*he,(xe+z/V.locationSize*De)*he,we)}else{if(ue.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)v(V.location+_e,ue.meshPerAttribute);A.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let _e=0;_e<V.locationSize;_e++)x(V.location+_e);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let _e=0;_e<V.locationSize;_e++)C(V.location+_e,z/V.locationSize,ee,ae,z*he,z/V.locationSize*_e*he,we)}}else if(re!==void 0){const ae=re[ge];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(V.location,ae);break;case 3:r.vertexAttrib3fv(V.location,ae);break;case 4:r.vertexAttrib4fv(V.location,ae);break;default:r.vertexAttrib1fv(V.location,ae)}}}}N()}function O(){q();for(const A in s){const k=s[A];for(const te in k){const G=k[te];for(const Z in G)m(G[Z].object),delete G[Z];delete k[te]}delete s[A]}}function I(A){if(s[A.id]===void 0)return;const k=s[A.id];for(const te in k){const G=k[te];for(const Z in G)m(G[Z].object),delete G[Z];delete k[te]}delete s[A.id]}function B(A){for(const k in s){const te=s[k];if(te[A.id]===void 0)continue;const G=te[A.id];for(const Z in G)m(G[Z].object),delete G[Z];delete te[A.id]}}function q(){U(),c=!0,l!==o&&(l=o,h(l.object))}function U(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:q,resetDefaultState:U,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:B,initAttributes:T,enableAttribute:x,disableUnusedAttributes:N}}function hM(r,e,t){let s;function o(h){s=h}function l(h,m){r.drawArrays(s,h,m),t.update(m,s,1)}function c(h,m,y){y!==0&&(r.drawArraysInstanced(s,h,m,y),t.update(m,s,y))}function f(h,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,m,0,y);let S=0;for(let M=0;M<y;M++)S+=m[M];t.update(S,s,1)}function d(h,m,y,_){if(y===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<h.length;M++)c(h[M],m[M],_[M]);else{S.multiDrawArraysInstancedWEBGL(s,h,0,m,0,_,0,y);let M=0;for(let T=0;T<y;T++)M+=m[T]*_[T];t.update(M,s,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function pM(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(B){return!(B!==di&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(B){const q=B===ha&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==$i&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Wi&&!q)}function d(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const y=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),N=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),C=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:y,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:N,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:O,maxSamples:I}}function mM(r){const e=this;let t=null,s=0,o=!1,l=!1;const c=new Kr,f=new vt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(y,_){const S=y.length!==0||_||s!==0||o;return o=_,s=y.length,S},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,_){t=m(y,_,0)},this.setState=function(y,_,S){const M=y.clippingPlanes,T=y.clipIntersection,x=y.clipShadows,v=r.get(y);if(!o||M===null||M.length===0||l&&!x)l?m(null):h();else{const N=l?0:s,C=N*4;let w=v.clippingState||null;d.value=w,w=m(M,_,C,S);for(let O=0;O!==C;++O)w[O]=t[O];v.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(y,_,S,M){const T=y!==null?y.length:0;let x=null;if(T!==0){if(x=d.value,M!==!0||x===null){const v=S+T*4,N=_.matrixWorldInverse;f.getNormalMatrix(N),(x===null||x.length<v)&&(x=new Float32Array(v));for(let C=0,w=S;C!==T;++C,w+=4)c.copy(y[C]).applyMatrix4(N,f),c.normal.toArray(x,w),x[w+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}function gM(r){let e=new WeakMap;function t(c,f){return f===Yf?c.mapping=eo:f===jf&&(c.mapping=to),c}function s(c){if(c&&c.isTexture){const f=c.mapping;if(f===Yf||f===jf)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new AS(d.height);return h.fromEquirectangularTexture(r,c),e.set(c,h),c.addEventListener("dispose",o),t(h.texture,c.mapping)}else return null}}return c}function o(c){const f=c.target;f.removeEventListener("dispose",o);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class vM extends $0{constructor(e=-1,t=1,s=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,c=s+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,c=l+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=4,lg=[.125,.215,.35,.446,.526,.582],es=20,xf=new vM,cg=new Mt;let Sf=null,Ef=0,Mf=0,wf=!1;const Jr=(1+Math.sqrt(5))/2,Ws=1/Jr,ug=[new W(-Jr,Ws,0),new W(Jr,Ws,0),new W(-Ws,0,Jr),new W(Ws,0,Jr),new W(0,Jr,-Ws),new W(0,Jr,Ws),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class fg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sf,Ef,Mf),this._renderer.xr.enabled=wf,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:ha,format:di,colorSpace:so,depthBuffer:!1},o=dg(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_M(l)),this._blurMaterial=yM(l,e,t)}return o}_compileMaterial(e){const t=new Qn(this._lodPlanes[0],e);this._renderer.compile(t,xf)}_sceneToCubeUV(e,t,s,o){const f=new Bn(90,1,t,s),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,_=m.toneMapping;m.getClearColor(cg),m.toneMapping=Rr,m.autoClear=!1;const S=new Yd({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),M=new Qn(new lo,S);let T=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,T=!0):(S.color.copy(cg),T=!0);for(let v=0;v<6;v++){const N=v%3;N===0?(f.up.set(0,d[v],0),f.lookAt(h[v],0,0)):N===1?(f.up.set(0,0,d[v]),f.lookAt(0,h[v],0)):(f.up.set(0,d[v],0),f.lookAt(0,0,h[v]));const C=this._cubeSize;Wl(o,N*C,v>2?C:0,C,C),m.setRenderTarget(o),T&&m.render(M,f),m.render(e,f)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=y,e.background=x}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===eo||e.mapping===to;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hg());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new Qn(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const d=this._cubeSize;Wl(t,0,0,3*d,2*d),s.setRenderTarget(t),s.render(c,xf)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=ug[(o-l-1)%ug.length];this._blur(e,l-1,l,c,f)}t.autoClear=s}_blur(e,t,s,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,o,"latitudinal",l),this._halfBlur(c,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,c,f){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,y=new Qn(this._lodPlanes[o],h),_=h.uniforms,S=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*es-1),T=l/M,x=isFinite(l)?1+Math.floor(m*T):es;x>es&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${es}`);const v=[];let N=0;for(let B=0;B<es;++B){const q=B/T,U=Math.exp(-q*q/2);v.push(U),B===0?N+=U:B<x&&(N+=2*U)}for(let B=0;B<v.length;B++)v[B]=v[B]/N;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=v,_.latitudinal.value=c==="latitudinal",f&&(_.poleAxis.value=f);const{_lodMax:C}=this;_.dTheta.value=M,_.mipInt.value=C-s;const w=this._sizeLods[o],O=3*w*(o>C-qs?o-C+qs:0),I=4*(this._cubeSize-w);Wl(t,O,I,3*w,2*w),d.setRenderTarget(t),d.render(y,xf)}}function _M(r){const e=[],t=[],s=[];let o=r;const l=r-qs+1+lg.length;for(let c=0;c<l;c++){const f=Math.pow(2,o);t.push(f);let d=1/f;c>r-qs?d=lg[c-r+qs-1]:c===0&&(d=0),s.push(d);const h=1/(f-2),m=-h,y=1+h,_=[m,m,y,m,y,y,m,m,y,y,m,y],S=6,M=6,T=3,x=2,v=1,N=new Float32Array(T*M*S),C=new Float32Array(x*M*S),w=new Float32Array(v*M*S);for(let I=0;I<S;I++){const B=I%3*2/3-1,q=I>2?0:-1,U=[B,q,0,B+2/3,q,0,B+2/3,q+1,0,B,q,0,B+2/3,q+1,0,B,q+1,0];N.set(U,T*M*I),C.set(_,x*M*I);const A=[I,I,I,I,I,I];w.set(A,v*M*I)}const O=new Pr;O.setAttribute("position",new Mi(N,T)),O.setAttribute("uv",new Mi(C,x)),O.setAttribute("faceIndex",new Mi(w,v)),e.push(O),o>qs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function dg(r,e,t){const s=new rs(r,e,t);return s.texture.mapping=fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Wl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function yM(r,e,t){const s=new Float32Array(es),o=new W(0,1,0);return new br({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:$d(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function hg(){return new br({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$d(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function pg(){return new br({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function $d(){return`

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
	`}function xM(r){let e=new WeakMap,t=null;function s(f){if(f&&f.isTexture){const d=f.mapping,h=d===Yf||d===jf,m=d===eo||d===to;if(h||m){let y=e.get(f);const _=y!==void 0?y.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return t===null&&(t=new fg(r)),y=h?t.fromEquirectangular(f,y):t.fromCubemap(f,y),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),y.texture;if(y!==void 0)return y.texture;{const S=f.image;return h&&S&&S.height>0||m&&S&&o(S)?(t===null&&(t=new fg(r)),y=h?t.fromEquirectangular(f):t.fromCubemap(f),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),f.addEventListener("dispose",l),y.texture):null}}}return f}function o(f){let d=0;const h=6;for(let m=0;m<h;m++)f[m]!==void 0&&d++;return d===h}function l(f){const d=f.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:c}}function SM(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&Ko("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function EM(r,e,t,s){const o={},l=new WeakMap;function c(y){const _=y.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);for(const M in _.morphAttributes){const T=_.morphAttributes[M];for(let x=0,v=T.length;x<v;x++)e.remove(T[x])}_.removeEventListener("dispose",c),delete o[_.id];const S=l.get(_);S&&(e.remove(S),l.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(y,_){return o[_.id]===!0||(_.addEventListener("dispose",c),o[_.id]=!0,t.memory.geometries++),_}function d(y){const _=y.attributes;for(const M in _)e.update(_[M],r.ARRAY_BUFFER);const S=y.morphAttributes;for(const M in S){const T=S[M];for(let x=0,v=T.length;x<v;x++)e.update(T[x],r.ARRAY_BUFFER)}}function h(y){const _=[],S=y.index,M=y.attributes.position;let T=0;if(S!==null){const N=S.array;T=S.version;for(let C=0,w=N.length;C<w;C+=3){const O=N[C+0],I=N[C+1],B=N[C+2];_.push(O,I,I,B,B,O)}}else if(M!==void 0){const N=M.array;T=M.version;for(let C=0,w=N.length/3-1;C<w;C+=3){const O=C+0,I=C+1,B=C+2;_.push(O,I,I,B,B,O)}}else return;const x=new(V0(_)?Y0:q0)(_,1);x.version=T;const v=l.get(y);v&&e.remove(v),l.set(y,x)}function m(y){const _=l.get(y);if(_){const S=y.index;S!==null&&_.version<S.version&&h(y)}else h(y);return l.get(y)}return{get:f,update:d,getWireframeAttribute:m}}function MM(r,e,t){let s;function o(_){s=_}let l,c;function f(_){l=_.type,c=_.bytesPerElement}function d(_,S){r.drawElements(s,S,l,_*c),t.update(S,s,1)}function h(_,S,M){M!==0&&(r.drawElementsInstanced(s,S,l,_*c,M),t.update(S,s,M))}function m(_,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,l,_,0,M);let x=0;for(let v=0;v<M;v++)x+=S[v];t.update(x,s,1)}function y(_,S,M,T){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<_.length;v++)h(_[v]/c,S[v],T[v]);else{x.multiDrawElementsInstancedWEBGL(s,S,0,l,_,0,T,0,M);let v=0;for(let N=0;N<M;N++)v+=S[N]*T[N];t.update(v,s,1)}}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=y}function wM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,f){switch(t.calls++,c){case r.TRIANGLES:t.triangles+=f*(l/3);break;case r.LINES:t.lines+=f*(l/2);break;case r.LINE_STRIP:t.lines+=f*(l-1);break;case r.LINE_LOOP:t.lines+=f*l;break;case r.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function TM(r,e,t){const s=new WeakMap,o=new Nt;function l(c,f,d){const h=c.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,y=m!==void 0?m.length:0;let _=s.get(f);if(_===void 0||_.count!==y){let U=function(){B.dispose(),s.delete(f),f.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();const S=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,T=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],v=f.morphAttributes.normal||[],N=f.morphAttributes.color||[];let C=0;S===!0&&(C=1),M===!0&&(C=2),T===!0&&(C=3);let w=f.attributes.position.count*C,O=1;w>e.maxTextureSize&&(O=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const I=new Float32Array(w*O*4*y),B=new G0(I,w,O,y);B.type=Wi,B.needsUpdate=!0;const q=C*4;for(let A=0;A<y;A++){const k=x[A],te=v[A],G=N[A],Z=w*O*4*A;for(let le=0;le<k.count;le++){const re=le*q;S===!0&&(o.fromBufferAttribute(k,le),I[Z+re+0]=o.x,I[Z+re+1]=o.y,I[Z+re+2]=o.z,I[Z+re+3]=0),M===!0&&(o.fromBufferAttribute(te,le),I[Z+re+4]=o.x,I[Z+re+5]=o.y,I[Z+re+6]=o.z,I[Z+re+7]=0),T===!0&&(o.fromBufferAttribute(G,le),I[Z+re+8]=o.x,I[Z+re+9]=o.y,I[Z+re+10]=o.z,I[Z+re+11]=G.itemSize===4?o.w:1)}}_={count:y,texture:B,size:new ze(w,O)},s.set(f,_),f.addEventListener("dispose",U)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(r,"morphTexture",c.morphTexture,t);else{let S=0;for(let T=0;T<h.length;T++)S+=h[T];const M=f.morphTargetsRelative?1:1-S;d.getUniforms().setValue(r,"morphTargetBaseInfluence",M),d.getUniforms().setValue(r,"morphTargetInfluences",h)}d.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:l}}function RM(r,e,t,s){let o=new WeakMap;function l(d){const h=s.render.frame,m=d.geometry,y=e.get(d,m);if(o.get(y)!==h&&(e.update(y),o.set(y,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),o.get(d)!==h&&(t.update(d.instanceMatrix,r.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,r.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const _=d.skeleton;o.get(_)!==h&&(_.update(),o.set(_,h))}return y}function c(){o=new WeakMap}function f(d){const h=d.target;h.removeEventListener("dispose",f),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:c}}class J0 extends Mn{constructor(e,t,s,o,l,c,f,d,h,m=Zs){if(m!==Zs&&m!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&m===Zs&&(s=is),s===void 0&&m===io&&(s=no),super(null,o,l,c,f,d,m,s,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:hi,this.minFilter=d!==void 0?d:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Q0=new Mn,mg=new J0(1,1),ev=new G0,tv=new fS,nv=new Z0,gg=[],vg=[],_g=new Float32Array(16),yg=new Float32Array(9),xg=new Float32Array(4);function co(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=gg[o];if(l===void 0&&(l=new Float32Array(o),gg[o]=l),e!==0){s.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,r[c].toArray(l,f)}return l}function Qt(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function en(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function hc(r,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function AM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function CM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2fv(this.addr,e),en(t,e)}}function bM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;r.uniform3fv(this.addr,e),en(t,e)}}function PM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4fv(this.addr,e),en(t,e)}}function UM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;xg.set(s),r.uniformMatrix2fv(this.addr,!1,xg),en(t,s)}}function LM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;yg.set(s),r.uniformMatrix3fv(this.addr,!1,yg),en(t,s)}}function NM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(Qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,s))return;_g.set(s),r.uniformMatrix4fv(this.addr,!1,_g),en(t,s)}}function DM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function IM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2iv(this.addr,e),en(t,e)}}function FM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3iv(this.addr,e),en(t,e)}}function kM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4iv(this.addr,e),en(t,e)}}function OM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function zM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2uiv(this.addr,e),en(t,e)}}function BM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3uiv(this.addr,e),en(t,e)}}function VM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4uiv(this.addr,e),en(t,e)}}function HM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(mg.compareFunction=B0,l=mg):l=Q0,t.setTexture2D(e||l,o)}function GM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||tv,o)}function WM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||nv,o)}function XM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||ev,o)}function qM(r){switch(r){case 5126:return AM;case 35664:return CM;case 35665:return bM;case 35666:return PM;case 35674:return UM;case 35675:return LM;case 35676:return NM;case 5124:case 35670:return DM;case 35667:case 35671:return IM;case 35668:case 35672:return FM;case 35669:case 35673:return kM;case 5125:return OM;case 36294:return zM;case 36295:return BM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}function YM(r,e){r.uniform1fv(this.addr,e)}function jM(r,e){const t=co(e,this.size,2);r.uniform2fv(this.addr,t)}function $M(r,e){const t=co(e,this.size,3);r.uniform3fv(this.addr,t)}function ZM(r,e){const t=co(e,this.size,4);r.uniform4fv(this.addr,t)}function KM(r,e){const t=co(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function JM(r,e){const t=co(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function QM(r,e){const t=co(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ew(r,e){r.uniform1iv(this.addr,e)}function tw(r,e){r.uniform2iv(this.addr,e)}function nw(r,e){r.uniform3iv(this.addr,e)}function iw(r,e){r.uniform4iv(this.addr,e)}function rw(r,e){r.uniform1uiv(this.addr,e)}function sw(r,e){r.uniform2uiv(this.addr,e)}function ow(r,e){r.uniform3uiv(this.addr,e)}function aw(r,e){r.uniform4uiv(this.addr,e)}function lw(r,e,t){const s=this.cache,o=e.length,l=hc(t,o);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Q0,l[c])}function cw(r,e,t){const s=this.cache,o=e.length,l=hc(t,o);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||tv,l[c])}function uw(r,e,t){const s=this.cache,o=e.length,l=hc(t,o);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||nv,l[c])}function fw(r,e,t){const s=this.cache,o=e.length,l=hc(t,o);Qt(s,l)||(r.uniform1iv(this.addr,l),en(s,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||ev,l[c])}function dw(r){switch(r){case 5126:return YM;case 35664:return jM;case 35665:return $M;case 35666:return ZM;case 35674:return KM;case 35675:return JM;case 35676:return QM;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return sw;case 36295:return ow;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return fw}}class hw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}}class pw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dw(t.type)}}class mw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const f=o[l];f.setValue(e,t[f.id],s)}}}const Tf=/(\w+)(\])?(\[|\.)?/g;function Sg(r,e){r.seq.push(e),r.map[e.id]=e}function gw(r,e,t){const s=r.name,o=s.length;for(Tf.lastIndex=0;;){const l=Tf.exec(s),c=Tf.lastIndex;let f=l[1];const d=l[2]==="]",h=l[3];if(d&&(f=f|0),h===void 0||h==="["&&c+2===o){Sg(t,h===void 0?new hw(f,r,e):new pw(f,r,e));break}else{let y=t.map[f];y===void 0&&(y=new mw(f),Sg(t,y)),t=y}}}class tc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);gw(l,c,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,c=t.length;l!==c;++l){const f=t[l],d=s[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&s.push(c)}return s}}function Eg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const vw=37297;let _w=0;function yw(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const f=c+1;s.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return s.join(`
`)}const Mg=new vt;function xw(r){Rt._getMatrix(Mg,Rt.workingColorSpace,r);const e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(r)){case dc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function wg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+yw(r.getShaderSource(e),c)}else return o}function Sw(r,e){const t=xw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ew(r,e){let t;switch(e){case Mx:t="Linear";break;case wx:t="Reinhard";break;case Tx:t="Cineon";break;case Rx:t="ACESFilmic";break;case Cx:t="AgX";break;case bx:t="Neutral";break;case Ax:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new W;function Mw(){Rt.getLuminanceCoefficients(Xl);const r=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Tw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Rw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),c=l.name;let f=1;l.type===r.FLOAT_MAT2&&(f=2),l.type===r.FLOAT_MAT3&&(f=3),l.type===r.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:r.getAttribLocation(e,c),locationSize:f}}return t}function Jo(r){return r!==""}function Tg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(r){return r.replace(Aw,bw)}const Cw=new Map;function bw(r,e){let t=_t[e];if(t===void 0){const s=Cw.get(e);if(s!==void 0)t=_t[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Md(t)}const Pw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(r){return r.replace(Pw,Uw)}function Uw(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Cg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Lw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===R0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===nx?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Nw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case to:e="ENVMAP_MODE_REFRACTION";break}return e}function Iw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case A0:e="ENVMAP_BLENDING_MULTIPLY";break;case Sx:e="ENVMAP_BLENDING_MIX";break;case Ex:e="ENVMAP_BLENDING_ADD";break}return e}function Fw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function kw(r,e,t,s){const o=r.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const d=Lw(t),h=Nw(t),m=Dw(t),y=Iw(t),_=Fw(t),S=ww(t),M=Tw(l),T=o.createProgram();let x,v,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Jo).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Jo).join(`
`),v.length>0&&(v+=`
`)):(x=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),v=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+y:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rr?"#define TONE_MAPPING":"",t.toneMapping!==Rr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Rr?Ew("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Sw("linearToOutputTexel",t.outputColorSpace),Mw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),c=Md(c),c=Tg(c,t),c=Rg(c,t),f=Md(f),f=Tg(f,t),f=Rg(f,t),c=Ag(c),f=Ag(f),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===Bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const C=N+x+c,w=N+v+f,O=Eg(o,o.VERTEX_SHADER,C),I=Eg(o,o.FRAGMENT_SHADER,w);o.attachShader(T,O),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function B(k){if(r.debug.checkShaderErrors){const te=o.getProgramInfoLog(T).trim(),G=o.getShaderInfoLog(O).trim(),Z=o.getShaderInfoLog(I).trim();let le=!0,re=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,O,I);else{const ge=wg(o,O,"vertex"),V=wg(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+te+`
`+ge+`
`+V)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(G===""||Z==="")&&(re=!1);re&&(k.diagnostics={runnable:le,programLog:te,vertexShader:{log:G,prefix:x},fragmentShader:{log:Z,prefix:v}})}o.deleteShader(O),o.deleteShader(I),q=new tc(o,T),U=Rw(o,T)}let q;this.getUniforms=function(){return q===void 0&&B(this),q};let U;this.getAttributes=function(){return U===void 0&&B(this),U};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(T,vw)),A},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_w++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=I,this}let Ow=0;class zw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new Bw(e),t.set(e,s)),s}}class Bw{constructor(e){this.id=Ow++,this.code=e,this.usedTimes=0}}function Vw(r,e,t,s,o,l,c){const f=new qd,d=new zw,h=new Set,m=[],y=o.logarithmicDepthBuffer,_=o.vertexTextures;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return h.add(U),U===0?"uv":`uv${U}`}function x(U,A,k,te,G){const Z=te.fog,le=G.geometry,re=U.isMeshStandardMaterial?te.environment:null,ge=(U.isMeshStandardMaterial?t:e).get(U.envMap||re),V=ge&&ge.mapping===fc?ge.image.height:null,ue=M[U.type];U.precision!==null&&(S=o.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const ae=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,z=ae!==void 0?ae.length:0;let ne=0;le.morphAttributes.position!==void 0&&(ne=1),le.morphAttributes.normal!==void 0&&(ne=2),le.morphAttributes.color!==void 0&&(ne=3);let Ue,ee,he,we;if(ue){const wt=xi[ue];Ue=wt.vertexShader,ee=wt.fragmentShader}else Ue=U.vertexShader,ee=U.fragmentShader,d.update(U),he=d.getVertexShaderID(U),we=d.getFragmentShaderID(U);const _e=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),xe=G.isInstancedMesh===!0,De=G.isBatchedMesh===!0,it=!!U.map,de=!!U.matcap,Te=!!ge,F=!!U.aoMap,Je=!!U.lightMap,Ae=!!U.bumpMap,Ge=!!U.normalMap,Ne=!!U.displacementMap,rt=!!U.emissiveMap,Be=!!U.metalnessMap,L=!!U.roughnessMap,b=U.anisotropy>0,J=U.clearcoat>0,pe=U.dispersion>0,ye=U.iridescence>0,me=U.sheen>0,$e=U.transmission>0,Ie=b&&!!U.anisotropyMap,We=J&&!!U.clearcoatMap,mt=J&&!!U.clearcoatNormalMap,Ce=J&&!!U.clearcoatRoughnessMap,qe=ye&&!!U.iridescenceMap,at=ye&&!!U.iridescenceThicknessMap,ct=me&&!!U.sheenColorMap,Ye=me&&!!U.sheenRoughnessMap,yt=!!U.specularMap,ht=!!U.specularColorMap,Pt=!!U.specularIntensityMap,Y=$e&&!!U.transmissionMap,Fe=$e&&!!U.thicknessMap,ce=!!U.gradientMap,ve=!!U.alphaMap,Ve=U.alphaTest>0,Oe=!!U.alphaHash,pt=!!U.extensions;let kt=Rr;U.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(kt=r.toneMapping);const jt={shaderID:ue,shaderType:U.type,shaderName:U.name,vertexShader:Ue,fragmentShader:ee,defines:U.defines,customVertexShaderID:he,customFragmentShaderID:we,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:De,batchingColor:De&&G._colorsTexture!==null,instancing:xe,instancingColor:xe&&G.instanceColor!==null,instancingMorph:xe&&G.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:_e===null?r.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:so,alphaToCoverage:!!U.alphaToCoverage,map:it,matcap:de,envMap:Te,envMapMode:Te&&ge.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:Je,bumpMap:Ae,normalMap:Ge,displacementMap:_&&Ne,emissiveMap:rt,normalMapObjectSpace:Ge&&U.normalMapType===Nx,normalMapTangentSpace:Ge&&U.normalMapType===z0,metalnessMap:Be,roughnessMap:L,anisotropy:b,anisotropyMap:Ie,clearcoat:J,clearcoatMap:We,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ce,dispersion:pe,iridescence:ye,iridescenceMap:qe,iridescenceThicknessMap:at,sheen:me,sheenColorMap:ct,sheenRoughnessMap:Ye,specularMap:yt,specularColorMap:ht,specularIntensityMap:Pt,transmission:$e,transmissionMap:Y,thicknessMap:Fe,gradientMap:ce,opaque:U.transparent===!1&&U.blending===$s&&U.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ve,alphaHash:Oe,combine:U.combine,mapUv:it&&T(U.map.channel),aoMapUv:F&&T(U.aoMap.channel),lightMapUv:Je&&T(U.lightMap.channel),bumpMapUv:Ae&&T(U.bumpMap.channel),normalMapUv:Ge&&T(U.normalMap.channel),displacementMapUv:Ne&&T(U.displacementMap.channel),emissiveMapUv:rt&&T(U.emissiveMap.channel),metalnessMapUv:Be&&T(U.metalnessMap.channel),roughnessMapUv:L&&T(U.roughnessMap.channel),anisotropyMapUv:Ie&&T(U.anisotropyMap.channel),clearcoatMapUv:We&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:mt&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:at&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&T(U.sheenRoughnessMap.channel),specularMapUv:yt&&T(U.specularMap.channel),specularColorMapUv:ht&&T(U.specularColorMap.channel),specularIntensityMapUv:Pt&&T(U.specularIntensityMap.channel),transmissionMapUv:Y&&T(U.transmissionMap.channel),thicknessMapUv:Fe&&T(U.thicknessMap.channel),alphaMapUv:ve&&T(U.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Ge||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!le.attributes.uv&&(it||ve),fog:!!Z,useFog:U.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:fe,skinning:G.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ne,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&k.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:it&&U.map.isVideoTexture===!0&&Rt.getTransfer(U.map.colorSpace)===Lt,decodeVideoTextureEmissive:rt&&U.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(U.emissiveMap.colorSpace)===Lt,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Gi,flipSided:U.side===Nn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:pt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&U.extensions.multiDraw===!0||De)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return jt.vertexUv1s=h.has(1),jt.vertexUv2s=h.has(2),jt.vertexUv3s=h.has(3),h.clear(),jt}function v(U){const A=[];if(U.shaderID?A.push(U.shaderID):(A.push(U.customVertexShaderID),A.push(U.customFragmentShaderID)),U.defines!==void 0)for(const k in U.defines)A.push(k),A.push(U.defines[k]);return U.isRawShaderMaterial===!1&&(N(A,U),C(A,U),A.push(r.outputColorSpace)),A.push(U.customProgramCacheKey),A.join()}function N(U,A){U.push(A.precision),U.push(A.outputColorSpace),U.push(A.envMapMode),U.push(A.envMapCubeUVHeight),U.push(A.mapUv),U.push(A.alphaMapUv),U.push(A.lightMapUv),U.push(A.aoMapUv),U.push(A.bumpMapUv),U.push(A.normalMapUv),U.push(A.displacementMapUv),U.push(A.emissiveMapUv),U.push(A.metalnessMapUv),U.push(A.roughnessMapUv),U.push(A.anisotropyMapUv),U.push(A.clearcoatMapUv),U.push(A.clearcoatNormalMapUv),U.push(A.clearcoatRoughnessMapUv),U.push(A.iridescenceMapUv),U.push(A.iridescenceThicknessMapUv),U.push(A.sheenColorMapUv),U.push(A.sheenRoughnessMapUv),U.push(A.specularMapUv),U.push(A.specularColorMapUv),U.push(A.specularIntensityMapUv),U.push(A.transmissionMapUv),U.push(A.thicknessMapUv),U.push(A.combine),U.push(A.fogExp2),U.push(A.sizeAttenuation),U.push(A.morphTargetsCount),U.push(A.morphAttributeCount),U.push(A.numDirLights),U.push(A.numPointLights),U.push(A.numSpotLights),U.push(A.numSpotLightMaps),U.push(A.numHemiLights),U.push(A.numRectAreaLights),U.push(A.numDirLightShadows),U.push(A.numPointLightShadows),U.push(A.numSpotLightShadows),U.push(A.numSpotLightShadowsWithMaps),U.push(A.numLightProbes),U.push(A.shadowMapType),U.push(A.toneMapping),U.push(A.numClippingPlanes),U.push(A.numClipIntersection),U.push(A.depthPacking)}function C(U,A){f.disableAll(),A.supportsVertexTextures&&f.enable(0),A.instancing&&f.enable(1),A.instancingColor&&f.enable(2),A.instancingMorph&&f.enable(3),A.matcap&&f.enable(4),A.envMap&&f.enable(5),A.normalMapObjectSpace&&f.enable(6),A.normalMapTangentSpace&&f.enable(7),A.clearcoat&&f.enable(8),A.iridescence&&f.enable(9),A.alphaTest&&f.enable(10),A.vertexColors&&f.enable(11),A.vertexAlphas&&f.enable(12),A.vertexUv1s&&f.enable(13),A.vertexUv2s&&f.enable(14),A.vertexUv3s&&f.enable(15),A.vertexTangents&&f.enable(16),A.anisotropy&&f.enable(17),A.alphaHash&&f.enable(18),A.batching&&f.enable(19),A.dispersion&&f.enable(20),A.batchingColor&&f.enable(21),U.push(f.mask),f.disableAll(),A.fog&&f.enable(0),A.useFog&&f.enable(1),A.flatShading&&f.enable(2),A.logarithmicDepthBuffer&&f.enable(3),A.reverseDepthBuffer&&f.enable(4),A.skinning&&f.enable(5),A.morphTargets&&f.enable(6),A.morphNormals&&f.enable(7),A.morphColors&&f.enable(8),A.premultipliedAlpha&&f.enable(9),A.shadowMapEnabled&&f.enable(10),A.doubleSided&&f.enable(11),A.flipSided&&f.enable(12),A.useDepthPacking&&f.enable(13),A.dithering&&f.enable(14),A.transmission&&f.enable(15),A.sheen&&f.enable(16),A.opaque&&f.enable(17),A.pointsUvs&&f.enable(18),A.decodeVideoTexture&&f.enable(19),A.decodeVideoTextureEmissive&&f.enable(20),A.alphaToCoverage&&f.enable(21),U.push(f.mask)}function w(U){const A=M[U.type];let k;if(A){const te=xi[A];k=MS.clone(te.uniforms)}else k=U.uniforms;return k}function O(U,A){let k;for(let te=0,G=m.length;te<G;te++){const Z=m[te];if(Z.cacheKey===A){k=Z,++k.usedTimes;break}}return k===void 0&&(k=new kw(r,A,U,l),m.push(k)),k}function I(U){if(--U.usedTimes===0){const A=m.indexOf(U);m[A]=m[m.length-1],m.pop(),U.destroy()}}function B(U){d.remove(U)}function q(){d.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:w,acquireProgram:O,releaseProgram:I,releaseShaderCache:B,programs:m,dispose:q}}function Hw(){let r=new WeakMap;function e(c){return r.has(c)}function t(c){let f=r.get(c);return f===void 0&&(f={},r.set(c,f)),f}function s(c){r.delete(c)}function o(c,f,d){r.get(c)[f]=d}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Gw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function bg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Pg(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function c(y,_,S,M,T,x){let v=r[e];return v===void 0?(v={id:y.id,object:y,geometry:_,material:S,groupOrder:M,renderOrder:y.renderOrder,z:T,group:x},r[e]=v):(v.id=y.id,v.object=y,v.geometry=_,v.material=S,v.groupOrder=M,v.renderOrder=y.renderOrder,v.z=T,v.group=x),e++,v}function f(y,_,S,M,T,x){const v=c(y,_,S,M,T,x);S.transmission>0?s.push(v):S.transparent===!0?o.push(v):t.push(v)}function d(y,_,S,M,T,x){const v=c(y,_,S,M,T,x);S.transmission>0?s.unshift(v):S.transparent===!0?o.unshift(v):t.unshift(v)}function h(y,_){t.length>1&&t.sort(y||Gw),s.length>1&&s.sort(_||bg),o.length>1&&o.sort(_||bg)}function m(){for(let y=e,_=r.length;y<_;y++){const S=r[y];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:f,unshift:d,finish:m,sort:h}}function Ww(){let r=new WeakMap;function e(s,o){const l=r.get(s);let c;return l===void 0?(c=new Pg,r.set(s,[c])):o>=l.length?(c=new Pg,l.push(c)):c=l[o],c}function t(){r=new WeakMap}return{get:e,dispose:t}}function Xw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Mt};break;case"SpotLight":t={position:new W,direction:new W,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function qw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Yw=0;function jw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $w(r){const e=new Xw,t=qw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);const o=new W,l=new It,c=new It;function f(h){let m=0,y=0,_=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,M=0,T=0,x=0,v=0,N=0,C=0,w=0,O=0,I=0,B=0;h.sort(jw);for(let U=0,A=h.length;U<A;U++){const k=h[U],te=k.color,G=k.intensity,Z=k.distance,le=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)m+=te.r*G,y+=te.g*G,_+=te.b*G;else if(k.isLightProbe){for(let re=0;re<9;re++)s.probe[re].addScaledVector(k.sh.coefficients[re],G);B++}else if(k.isDirectionalLight){const re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ge=k.shadow,V=t.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,s.directionalShadow[S]=V,s.directionalShadowMap[S]=le,s.directionalShadowMatrix[S]=k.shadow.matrix,N++}s.directional[S]=re,S++}else if(k.isSpotLight){const re=e.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy(te).multiplyScalar(G),re.distance=Z,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,s.spot[T]=re;const ge=k.shadow;if(k.map&&(s.spotLightMap[O]=k.map,O++,ge.updateMatrices(k),k.castShadow&&I++),s.spotLightMatrix[T]=ge.matrix,k.castShadow){const V=t.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,s.spotShadow[T]=V,s.spotShadowMap[T]=le,w++}T++}else if(k.isRectAreaLight){const re=e.get(k);re.color.copy(te).multiplyScalar(G),re.halfWidth.set(k.width*.5,0,0),re.halfHeight.set(0,k.height*.5,0),s.rectArea[x]=re,x++}else if(k.isPointLight){const re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),re.distance=k.distance,re.decay=k.decay,k.castShadow){const ge=k.shadow,V=t.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,V.shadowCameraNear=ge.camera.near,V.shadowCameraFar=ge.camera.far,s.pointShadow[M]=V,s.pointShadowMap[M]=le,s.pointShadowMatrix[M]=k.shadow.matrix,C++}s.point[M]=re,M++}else if(k.isHemisphereLight){const re=e.get(k);re.skyColor.copy(k.color).multiplyScalar(G),re.groundColor.copy(k.groundColor).multiplyScalar(G),s.hemi[v]=re,v++}}x>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=y,s.ambient[2]=_;const q=s.hash;(q.directionalLength!==S||q.pointLength!==M||q.spotLength!==T||q.rectAreaLength!==x||q.hemiLength!==v||q.numDirectionalShadows!==N||q.numPointShadows!==C||q.numSpotShadows!==w||q.numSpotMaps!==O||q.numLightProbes!==B)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=x,s.point.length=M,s.hemi.length=v,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=w+O-I,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=B,q.directionalLength=S,q.pointLength=M,q.spotLength=T,q.rectAreaLength=x,q.hemiLength=v,q.numDirectionalShadows=N,q.numPointShadows=C,q.numSpotShadows=w,q.numSpotMaps=O,q.numLightProbes=B,s.version=Yw++)}function d(h,m){let y=0,_=0,S=0,M=0,T=0;const x=m.matrixWorldInverse;for(let v=0,N=h.length;v<N;v++){const C=h[v];if(C.isDirectionalLight){const w=s.directional[y];w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),y++}else if(C.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),S++}else if(C.isRectAreaLight){const w=s.rectArea[M];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(x),c.identity(),l.copy(C.matrixWorld),l.premultiply(x),c.extractRotation(l),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(C.isPointLight){const w=s.point[_];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(x),_++}else if(C.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(x),T++}}}return{setup:f,setupView:d,state:s}}function Ug(r){const e=new $w(r),t=[],s=[];function o(m){h.camera=m,t.length=0,s.length=0}function l(m){t.push(m)}function c(m){s.push(m)}function f(){e.setup(t)}function d(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:c}}function Zw(r){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let f;return c===void 0?(f=new Ug(r),e.set(o,[f])):l>=c.length?(f=new Ug(r),c.push(f)):f=c[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}class Kw extends ma{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jw extends ma{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eT=`uniform sampler2D shadow_pass;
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
}`;function tT(r,e,t){let s=new jd;const o=new ze,l=new ze,c=new Nt,f=new Kw({depthPacking:Lx}),d=new Jw,h={},m=t.maxTextureSize,y={[Cr]:Nn,[Nn]:Cr,[Gi]:Gi},_=new br({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Qw,fragmentShader:eT}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const M=new Pr;M.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Qn(M,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=R0;let v=this.type;this.render=function(I,B,q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const U=r.getRenderTarget(),A=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),te=r.state;te.setBlending(Tr),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const G=v!==Hi&&this.type===Hi,Z=v===Hi&&this.type!==Hi;for(let le=0,re=I.length;le<re;le++){const ge=I[le],V=ge.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const ue=V.getFrameExtents();if(o.multiply(ue),l.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/ue.x),o.x=l.x*ue.x,V.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/ue.y),o.y=l.y*ue.y,V.mapSize.y=l.y)),V.map===null||G===!0||Z===!0){const z=this.type!==Hi?{minFilter:hi,magFilter:hi}:{};V.map!==null&&V.map.dispose(),V.map=new rs(o.x,o.y,z),V.map.texture.name=ge.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const ae=V.getViewportCount();for(let z=0;z<ae;z++){const ne=V.getViewport(z);c.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),te.viewport(c),V.updateMatrices(ge,z),s=V.getFrustum(),w(B,q,V.camera,ge,this.type)}V.isPointLightShadow!==!0&&this.type===Hi&&N(V,q),V.needsUpdate=!1}v=this.type,x.needsUpdate=!1,r.setRenderTarget(U,A,k)};function N(I,B){const q=e.update(T);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new rs(o.x,o.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(B,null,q,_,T,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(B,null,q,S,T,null)}function C(I,B,q,U){let A=null;const k=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(k!==void 0)A=k;else if(A=q.isPointLight===!0?d:f,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const te=A.uuid,G=B.uuid;let Z=h[te];Z===void 0&&(Z={},h[te]=Z);let le=Z[G];le===void 0&&(le=A.clone(),Z[G]=le,B.addEventListener("dispose",O)),A=le}if(A.visible=B.visible,A.wireframe=B.wireframe,U===Hi?A.side=B.shadowSide!==null?B.shadowSide:B.side:A.side=B.shadowSide!==null?B.shadowSide:y[B.side],A.alphaMap=B.alphaMap,A.alphaTest=B.alphaTest,A.map=B.map,A.clipShadows=B.clipShadows,A.clippingPlanes=B.clippingPlanes,A.clipIntersection=B.clipIntersection,A.displacementMap=B.displacementMap,A.displacementScale=B.displacementScale,A.displacementBias=B.displacementBias,A.wireframeLinewidth=B.wireframeLinewidth,A.linewidth=B.linewidth,q.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const te=r.properties.get(A);te.light=q}return A}function w(I,B,q,U,A){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Hi)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);const G=e.update(I),Z=I.material;if(Array.isArray(Z)){const le=G.groups;for(let re=0,ge=le.length;re<ge;re++){const V=le[re],ue=Z[V.materialIndex];if(ue&&ue.visible){const ae=C(I,ue,U,A);I.onBeforeShadow(r,I,B,q,G,ae,V),r.renderBufferDirect(q,null,G,ae,I,V),I.onAfterShadow(r,I,B,q,G,ae,V)}}}else if(Z.visible){const le=C(I,Z,U,A);I.onBeforeShadow(r,I,B,q,G,le,null),r.renderBufferDirect(q,null,G,le,I,null),I.onAfterShadow(r,I,B,q,G,le,null)}}const te=I.children;for(let G=0,Z=te.length;G<Z;G++)w(te[G],B,q,U,A)}function O(I){I.target.removeEventListener("dispose",O);for(const q in h){const U=h[q],A=I.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}const nT={[Bf]:Vf,[Hf]:Xf,[Gf]:qf,[Qs]:Wf,[Vf]:Bf,[Xf]:Hf,[qf]:Gf,[Wf]:Qs};function iT(r,e){function t(){let Y=!1;const Fe=new Nt;let ce=null;const ve=new Nt(0,0,0,0);return{setMask:function(Ve){ce!==Ve&&!Y&&(r.colorMask(Ve,Ve,Ve,Ve),ce=Ve)},setLocked:function(Ve){Y=Ve},setClear:function(Ve,Oe,pt,kt,jt){jt===!0&&(Ve*=kt,Oe*=kt,pt*=kt),Fe.set(Ve,Oe,pt,kt),ve.equals(Fe)===!1&&(r.clearColor(Ve,Oe,pt,kt),ve.copy(Fe))},reset:function(){Y=!1,ce=null,ve.set(-1,0,0,0)}}}function s(){let Y=!1,Fe=!1,ce=null,ve=null,Ve=null;return{setReversed:function(Oe){if(Fe!==Oe){const pt=e.get("EXT_clip_control");Fe?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);const kt=Ve;Ve=null,this.setClear(kt)}Fe=Oe},getReversed:function(){return Fe},setTest:function(Oe){Oe?_e(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(Oe){ce!==Oe&&!Y&&(r.depthMask(Oe),ce=Oe)},setFunc:function(Oe){if(Fe&&(Oe=nT[Oe]),ve!==Oe){switch(Oe){case Bf:r.depthFunc(r.NEVER);break;case Vf:r.depthFunc(r.ALWAYS);break;case Hf:r.depthFunc(r.LESS);break;case Qs:r.depthFunc(r.LEQUAL);break;case Gf:r.depthFunc(r.EQUAL);break;case Wf:r.depthFunc(r.GEQUAL);break;case Xf:r.depthFunc(r.GREATER);break;case qf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ve=Oe}},setLocked:function(Oe){Y=Oe},setClear:function(Oe){Ve!==Oe&&(Fe&&(Oe=1-Oe),r.clearDepth(Oe),Ve=Oe)},reset:function(){Y=!1,ce=null,ve=null,Ve=null,Fe=!1}}}function o(){let Y=!1,Fe=null,ce=null,ve=null,Ve=null,Oe=null,pt=null,kt=null,jt=null;return{setTest:function(wt){Y||(wt?_e(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(wt){Fe!==wt&&!Y&&(r.stencilMask(wt),Fe=wt)},setFunc:function(wt,Tn,vn){(ce!==wt||ve!==Tn||Ve!==vn)&&(r.stencilFunc(wt,Tn,vn),ce=wt,ve=Tn,Ve=vn)},setOp:function(wt,Tn,vn){(Oe!==wt||pt!==Tn||kt!==vn)&&(r.stencilOp(wt,Tn,vn),Oe=wt,pt=Tn,kt=vn)},setLocked:function(wt){Y=wt},setClear:function(wt){jt!==wt&&(r.clearStencil(wt),jt=wt)},reset:function(){Y=!1,Fe=null,ce=null,ve=null,Ve=null,Oe=null,pt=null,kt=null,jt=null}}}const l=new t,c=new s,f=new o,d=new WeakMap,h=new WeakMap;let m={},y={},_=new WeakMap,S=[],M=null,T=!1,x=null,v=null,N=null,C=null,w=null,O=null,I=null,B=new Mt(0,0,0),q=0,U=!1,A=null,k=null,te=null,G=null,Z=null;const le=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,ge=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(V)[1]),re=ge>=1):V.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),re=ge>=2);let ue=null,ae={};const z=r.getParameter(r.SCISSOR_BOX),ne=r.getParameter(r.VIEWPORT),Ue=new Nt().fromArray(z),ee=new Nt().fromArray(ne);function he(Y,Fe,ce,ve){const Ve=new Uint8Array(4),Oe=r.createTexture();r.bindTexture(Y,Oe),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pt=0;pt<ce;pt++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(Fe,0,r.RGBA,1,1,ve,0,r.RGBA,r.UNSIGNED_BYTE,Ve):r.texImage2D(Fe+pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ve);return Oe}const we={};we[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),we[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),we[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),_e(r.DEPTH_TEST),c.setFunc(Qs),Ae(!1),Ge(Dm),_e(r.CULL_FACE),F(Tr);function _e(Y){m[Y]!==!0&&(r.enable(Y),m[Y]=!0)}function fe(Y){m[Y]!==!1&&(r.disable(Y),m[Y]=!1)}function xe(Y,Fe){return y[Y]!==Fe?(r.bindFramebuffer(Y,Fe),y[Y]=Fe,Y===r.DRAW_FRAMEBUFFER&&(y[r.FRAMEBUFFER]=Fe),Y===r.FRAMEBUFFER&&(y[r.DRAW_FRAMEBUFFER]=Fe),!0):!1}function De(Y,Fe){let ce=S,ve=!1;if(Y){ce=_.get(Fe),ce===void 0&&(ce=[],_.set(Fe,ce));const Ve=Y.textures;if(ce.length!==Ve.length||ce[0]!==r.COLOR_ATTACHMENT0){for(let Oe=0,pt=Ve.length;Oe<pt;Oe++)ce[Oe]=r.COLOR_ATTACHMENT0+Oe;ce.length=Ve.length,ve=!0}}else ce[0]!==r.BACK&&(ce[0]=r.BACK,ve=!0);ve&&r.drawBuffers(ce)}function it(Y){return M!==Y?(r.useProgram(Y),M=Y,!0):!1}const de={[Qr]:r.FUNC_ADD,[rx]:r.FUNC_SUBTRACT,[sx]:r.FUNC_REVERSE_SUBTRACT};de[ox]=r.MIN,de[ax]=r.MAX;const Te={[lx]:r.ZERO,[cx]:r.ONE,[ux]:r.SRC_COLOR,[Of]:r.SRC_ALPHA,[gx]:r.SRC_ALPHA_SATURATE,[px]:r.DST_COLOR,[dx]:r.DST_ALPHA,[fx]:r.ONE_MINUS_SRC_COLOR,[zf]:r.ONE_MINUS_SRC_ALPHA,[mx]:r.ONE_MINUS_DST_COLOR,[hx]:r.ONE_MINUS_DST_ALPHA,[vx]:r.CONSTANT_COLOR,[_x]:r.ONE_MINUS_CONSTANT_COLOR,[yx]:r.CONSTANT_ALPHA,[xx]:r.ONE_MINUS_CONSTANT_ALPHA};function F(Y,Fe,ce,ve,Ve,Oe,pt,kt,jt,wt){if(Y===Tr){T===!0&&(fe(r.BLEND),T=!1);return}if(T===!1&&(_e(r.BLEND),T=!0),Y!==ix){if(Y!==x||wt!==U){if((v!==Qr||w!==Qr)&&(r.blendEquation(r.FUNC_ADD),v=Qr,w=Qr),wt)switch(Y){case $s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.ONE,r.ONE);break;case Fm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case $s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Fm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}N=null,C=null,O=null,I=null,B.set(0,0,0),q=0,x=Y,U=wt}return}Ve=Ve||Fe,Oe=Oe||ce,pt=pt||ve,(Fe!==v||Ve!==w)&&(r.blendEquationSeparate(de[Fe],de[Ve]),v=Fe,w=Ve),(ce!==N||ve!==C||Oe!==O||pt!==I)&&(r.blendFuncSeparate(Te[ce],Te[ve],Te[Oe],Te[pt]),N=ce,C=ve,O=Oe,I=pt),(kt.equals(B)===!1||jt!==q)&&(r.blendColor(kt.r,kt.g,kt.b,jt),B.copy(kt),q=jt),x=Y,U=!1}function Je(Y,Fe){Y.side===Gi?fe(r.CULL_FACE):_e(r.CULL_FACE);let ce=Y.side===Nn;Fe&&(ce=!ce),Ae(ce),Y.blending===$s&&Y.transparent===!1?F(Tr):F(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const ve=Y.stencilWrite;f.setTest(ve),ve&&(f.setMask(Y.stencilWriteMask),f.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),f.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),rt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?_e(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(Y){A!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),A=Y)}function Ge(Y){Y!==ex?(_e(r.CULL_FACE),Y!==k&&(Y===Dm?r.cullFace(r.BACK):Y===tx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),k=Y}function Ne(Y){Y!==te&&(re&&r.lineWidth(Y),te=Y)}function rt(Y,Fe,ce){Y?(_e(r.POLYGON_OFFSET_FILL),(G!==Fe||Z!==ce)&&(r.polygonOffset(Fe,ce),G=Fe,Z=ce)):fe(r.POLYGON_OFFSET_FILL)}function Be(Y){Y?_e(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=r.TEXTURE0+le-1),ue!==Y&&(r.activeTexture(Y),ue=Y)}function b(Y,Fe,ce){ce===void 0&&(ue===null?ce=r.TEXTURE0+le-1:ce=ue);let ve=ae[ce];ve===void 0&&(ve={type:void 0,texture:void 0},ae[ce]=ve),(ve.type!==Y||ve.texture!==Fe)&&(ue!==ce&&(r.activeTexture(ce),ue=ce),r.bindTexture(Y,Fe||we[Y]),ve.type=Y,ve.texture=Fe)}function J(){const Y=ae[ue];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{r.compressedTexImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{r.texSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $e(){try{r.texSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ie(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{r.texStorage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{r.texStorage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{r.texImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{r.texImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(Y){Ue.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),Ue.copy(Y))}function Ye(Y){ee.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function yt(Y,Fe){let ce=h.get(Fe);ce===void 0&&(ce=new WeakMap,h.set(Fe,ce));let ve=ce.get(Y);ve===void 0&&(ve=r.getUniformBlockIndex(Fe,Y.name),ce.set(Y,ve))}function ht(Y,Fe){const ve=h.get(Fe).get(Y);d.get(Fe)!==ve&&(r.uniformBlockBinding(Fe,ve,Y.__bindingPointIndex),d.set(Fe,ve))}function Pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),c.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),m={},ue=null,ae={},y={},_=new WeakMap,S=[],M=null,T=!1,x=null,v=null,N=null,C=null,w=null,O=null,I=null,B=new Mt(0,0,0),q=0,U=!1,A=null,k=null,te=null,G=null,Z=null,Ue.set(0,0,r.canvas.width,r.canvas.height),ee.set(0,0,r.canvas.width,r.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:_e,disable:fe,bindFramebuffer:xe,drawBuffers:De,useProgram:it,setBlending:F,setMaterial:Je,setFlipSided:Ae,setCullFace:Ge,setLineWidth:Ne,setPolygonOffset:rt,setScissorTest:Be,activeTexture:L,bindTexture:b,unbindTexture:J,compressedTexImage2D:pe,compressedTexImage3D:ye,texImage2D:qe,texImage3D:at,updateUBOMapping:yt,uniformBlockBinding:ht,texStorage2D:mt,texStorage3D:Ce,texSubImage2D:me,texSubImage3D:$e,compressedTexSubImage2D:Ie,compressedTexSubImage3D:We,scissor:ct,viewport:Ye,reset:Pt}}function Lg(r,e,t,s){const o=rT(s);switch(t){case L0:return r*e;case D0:return r*e;case I0:return r*e*2;case F0:return r*e/o.components*o.byteLength;case Vd:return r*e/o.components*o.byteLength;case k0:return r*e*2/o.components*o.byteLength;case Hd:return r*e*2/o.components*o.byteLength;case N0:return r*e*3/o.components*o.byteLength;case di:return r*e*4/o.components*o.byteLength;case Gd:return r*e*4/o.components*o.byteLength;case Zl:case Kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jf:case ed:return Math.max(r,16)*Math.max(e,8)/4;case Kf:case Qf:return Math.max(r,8)*Math.max(e,8)/2;case td:case nd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case id:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case od:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ld:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case cd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ud:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case dd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case hd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case vd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ec:case _d:case yd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case O0:case xd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Sd:case Ed:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rT(r){switch(r){case $i:case b0:return{byteLength:1,components:1};case oa:case P0:case ha:return{byteLength:2,components:1};case zd:case Bd:return{byteLength:2,components:4};case is:case Od:case Wi:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function sT(r,e,t,s,o,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ze,m=new WeakMap;let y;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,b){return S?new OffscreenCanvas(L,b):oc("canvas")}function T(L,b,J){let pe=1;const ye=Be(L);if((ye.width>J||ye.height>J)&&(pe=J/Math.max(ye.width,ye.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(pe*ye.width),$e=Math.floor(pe*ye.height);y===void 0&&(y=M(me,$e));const Ie=b?M(me,$e):y;return Ie.width=me,Ie.height=$e,Ie.getContext("2d").drawImage(L,0,0,me,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+me+"x"+$e+")."),Ie}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),L;return L}function x(L){return L.generateMipmaps}function v(L){r.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(L,b,J,pe,ye=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=b;if(b===r.RED&&(J===r.FLOAT&&(me=r.R32F),J===r.HALF_FLOAT&&(me=r.R16F),J===r.UNSIGNED_BYTE&&(me=r.R8)),b===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(me=r.R8UI),J===r.UNSIGNED_SHORT&&(me=r.R16UI),J===r.UNSIGNED_INT&&(me=r.R32UI),J===r.BYTE&&(me=r.R8I),J===r.SHORT&&(me=r.R16I),J===r.INT&&(me=r.R32I)),b===r.RG&&(J===r.FLOAT&&(me=r.RG32F),J===r.HALF_FLOAT&&(me=r.RG16F),J===r.UNSIGNED_BYTE&&(me=r.RG8)),b===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(me=r.RG8UI),J===r.UNSIGNED_SHORT&&(me=r.RG16UI),J===r.UNSIGNED_INT&&(me=r.RG32UI),J===r.BYTE&&(me=r.RG8I),J===r.SHORT&&(me=r.RG16I),J===r.INT&&(me=r.RG32I)),b===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(me=r.RGB8UI),J===r.UNSIGNED_SHORT&&(me=r.RGB16UI),J===r.UNSIGNED_INT&&(me=r.RGB32UI),J===r.BYTE&&(me=r.RGB8I),J===r.SHORT&&(me=r.RGB16I),J===r.INT&&(me=r.RGB32I)),b===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(me=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(me=r.RGBA16UI),J===r.UNSIGNED_INT&&(me=r.RGBA32UI),J===r.BYTE&&(me=r.RGBA8I),J===r.SHORT&&(me=r.RGBA16I),J===r.INT&&(me=r.RGBA32I)),b===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(me=r.RGB9_E5),b===r.RGBA){const $e=ye?dc:Rt.getTransfer(pe);J===r.FLOAT&&(me=r.RGBA32F),J===r.HALF_FLOAT&&(me=r.RGBA16F),J===r.UNSIGNED_BYTE&&(me=$e===Lt?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(me=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(me=r.RGB5_A1)}return(me===r.R16F||me===r.R32F||me===r.RG16F||me===r.RG32F||me===r.RGBA16F||me===r.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function w(L,b){let J;return L?b===null||b===is||b===no?J=r.DEPTH24_STENCIL8:b===Wi?J=r.DEPTH32F_STENCIL8:b===oa&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===is||b===no?J=r.DEPTH_COMPONENT24:b===Wi?J=r.DEPTH_COMPONENT32F:b===oa&&(J=r.DEPTH_COMPONENT16),J}function O(L,b){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==hi&&L.minFilter!==Si?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function I(L){const b=L.target;b.removeEventListener("dispose",I),q(b),b.isVideoTexture&&m.delete(b)}function B(L){const b=L.target;b.removeEventListener("dispose",B),A(b)}function q(L){const b=s.get(L);if(b.__webglInit===void 0)return;const J=L.source,pe=_.get(J);if(pe){const ye=pe[b.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&U(L),Object.keys(pe).length===0&&_.delete(J)}s.remove(L)}function U(L){const b=s.get(L);r.deleteTexture(b.__webglTexture);const J=L.source,pe=_.get(J);delete pe[b.__cacheKey],c.memory.textures--}function A(L){const b=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let ye=0;ye<b.__webglFramebuffer[pe].length;ye++)r.deleteFramebuffer(b.__webglFramebuffer[pe][ye]);else r.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)r.deleteFramebuffer(b.__webglFramebuffer[pe]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=L.textures;for(let pe=0,ye=J.length;pe<ye;pe++){const me=s.get(J[pe]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),c.memory.textures--),s.remove(J[pe])}s.remove(L)}let k=0;function te(){k=0}function G(){const L=k;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),k+=1,L}function Z(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function le(L,b){const J=s.get(L);if(L.isVideoTexture&&Ne(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){const pe=L.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,L,b);return}}t.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+b)}function re(L,b){const J=s.get(L);if(L.version>0&&J.__version!==L.version){ee(J,L,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+b)}function ge(L,b){const J=s.get(L);if(L.version>0&&J.__version!==L.version){ee(J,L,b);return}t.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+b)}function V(L,b){const J=s.get(L);if(L.version>0&&J.__version!==L.version){he(J,L,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+b)}const ue={[$f]:r.REPEAT,[ts]:r.CLAMP_TO_EDGE,[Zf]:r.MIRRORED_REPEAT},ae={[hi]:r.NEAREST,[Px]:r.NEAREST_MIPMAP_NEAREST,[Tl]:r.NEAREST_MIPMAP_LINEAR,[Si]:r.LINEAR,[Ju]:r.LINEAR_MIPMAP_NEAREST,[ns]:r.LINEAR_MIPMAP_LINEAR},z={[Dx]:r.NEVER,[Bx]:r.ALWAYS,[Ix]:r.LESS,[B0]:r.LEQUAL,[Fx]:r.EQUAL,[zx]:r.GEQUAL,[kx]:r.GREATER,[Ox]:r.NOTEQUAL};function ne(L,b){if(b.type===Wi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Si||b.magFilter===Ju||b.magFilter===Tl||b.magFilter===ns||b.minFilter===Si||b.minFilter===Ju||b.minFilter===Tl||b.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,ue[b.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ue[b.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ue[b.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ae[b.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hi||b.minFilter!==Tl&&b.minFilter!==ns||b.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(L,b){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",I));const pe=b.source;let ye=_.get(pe);ye===void 0&&(ye={},_.set(pe,ye));const me=Z(b);if(me!==L.__cacheKey){ye[me]===void 0&&(ye[me]={texture:r.createTexture(),usedTimes:0},c.memory.textures++,J=!0),ye[me].usedTimes++;const $e=ye[L.__cacheKey];$e!==void 0&&(ye[L.__cacheKey].usedTimes--,$e.usedTimes===0&&U(b)),L.__cacheKey=me,L.__webglTexture=ye[me].texture}return J}function ee(L,b,J){let pe=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=r.TEXTURE_3D);const ye=Ue(L,b),me=b.source;t.bindTexture(pe,L.__webglTexture,r.TEXTURE0+J);const $e=s.get(me);if(me.version!==$e.__version||ye===!0){t.activeTexture(r.TEXTURE0+J);const Ie=Rt.getPrimaries(Rt.workingColorSpace),We=b.colorSpace===Mr?null:Rt.getPrimaries(b.colorSpace),mt=b.colorSpace===Mr||Ie===We?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ce=T(b.image,!1,o.maxTextureSize);Ce=rt(b,Ce);const qe=l.convert(b.format,b.colorSpace),at=l.convert(b.type);let ct=C(b.internalFormat,qe,at,b.colorSpace,b.isVideoTexture);ne(pe,b);let Ye;const yt=b.mipmaps,ht=b.isVideoTexture!==!0,Pt=$e.__version===void 0||ye===!0,Y=me.dataReady,Fe=O(b,Ce);if(b.isDepthTexture)ct=w(b.format===io,b.type),Pt&&(ht?t.texStorage2D(r.TEXTURE_2D,1,ct,Ce.width,Ce.height):t.texImage2D(r.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,qe,at,null));else if(b.isDataTexture)if(yt.length>0){ht&&Pt&&t.texStorage2D(r.TEXTURE_2D,Fe,ct,yt[0].width,yt[0].height);for(let ce=0,ve=yt.length;ce<ve;ce++)Ye=yt[ce],ht?Y&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,at,Ye.data):t.texImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,qe,at,Ye.data);b.generateMipmaps=!1}else ht?(Pt&&t.texStorage2D(r.TEXTURE_2D,Fe,ct,Ce.width,Ce.height),Y&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,qe,at,Ce.data)):t.texImage2D(r.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,qe,at,Ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ct,yt[0].width,yt[0].height,Ce.depth);for(let ce=0,ve=yt.length;ce<ve;ce++)if(Ye=yt[ce],b.format!==di)if(qe!==null)if(ht){if(Y)if(b.layerUpdates.size>0){const Ve=Lg(Ye.width,Ye.height,b.format,b.type);for(const Oe of b.layerUpdates){const pt=Ye.data.subarray(Oe*Ve/Ye.data.BYTES_PER_ELEMENT,(Oe+1)*Ve/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,Oe,Ye.width,Ye.height,1,qe,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Ye.width,Ye.height,Ce.depth,qe,Ye.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,ct,Ye.width,Ye.height,Ce.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Y&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Ye.width,Ye.height,Ce.depth,qe,at,Ye.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,ct,Ye.width,Ye.height,Ce.depth,0,qe,at,Ye.data)}else{ht&&Pt&&t.texStorage2D(r.TEXTURE_2D,Fe,ct,yt[0].width,yt[0].height);for(let ce=0,ve=yt.length;ce<ve;ce++)Ye=yt[ce],b.format!==di?qe!==null?ht?Y&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,Ye.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Y&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ye.width,Ye.height,qe,at,Ye.data):t.texImage2D(r.TEXTURE_2D,ce,ct,Ye.width,Ye.height,0,qe,at,Ye.data)}else if(b.isDataArrayTexture)if(ht){if(Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ct,Ce.width,Ce.height,Ce.depth),Y)if(b.layerUpdates.size>0){const ce=Lg(Ce.width,Ce.height,b.format,b.type);for(const ve of b.layerUpdates){const Ve=Ce.data.subarray(ve*ce/Ce.data.BYTES_PER_ELEMENT,(ve+1)*ce/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ve,Ce.width,Ce.height,1,qe,at,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,at,Ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ct,Ce.width,Ce.height,Ce.depth,0,qe,at,Ce.data);else if(b.isData3DTexture)ht?(Pt&&t.texStorage3D(r.TEXTURE_3D,Fe,ct,Ce.width,Ce.height,Ce.depth),Y&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,qe,at,Ce.data)):t.texImage3D(r.TEXTURE_3D,0,ct,Ce.width,Ce.height,Ce.depth,0,qe,at,Ce.data);else if(b.isFramebufferTexture){if(Pt)if(ht)t.texStorage2D(r.TEXTURE_2D,Fe,ct,Ce.width,Ce.height);else{let ce=Ce.width,ve=Ce.height;for(let Ve=0;Ve<Fe;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,ct,ce,ve,0,qe,at,null),ce>>=1,ve>>=1}}else if(yt.length>0){if(ht&&Pt){const ce=Be(yt[0]);t.texStorage2D(r.TEXTURE_2D,Fe,ct,ce.width,ce.height)}for(let ce=0,ve=yt.length;ce<ve;ce++)Ye=yt[ce],ht?Y&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,qe,at,Ye):t.texImage2D(r.TEXTURE_2D,ce,ct,qe,at,Ye);b.generateMipmaps=!1}else if(ht){if(Pt){const ce=Be(Ce);t.texStorage2D(r.TEXTURE_2D,Fe,ct,ce.width,ce.height)}Y&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,qe,at,Ce)}else t.texImage2D(r.TEXTURE_2D,0,ct,qe,at,Ce);x(b)&&v(pe),$e.__version=me.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function he(L,b,J){if(b.image.length!==6)return;const pe=Ue(L,b),ye=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+J);const me=s.get(ye);if(ye.version!==me.__version||pe===!0){t.activeTexture(r.TEXTURE0+J);const $e=Rt.getPrimaries(Rt.workingColorSpace),Ie=b.colorSpace===Mr?null:Rt.getPrimaries(b.colorSpace),We=b.colorSpace===Mr||$e===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,qe=[];for(let ve=0;ve<6;ve++)!mt&&!Ce?qe[ve]=T(b.image[ve],!0,o.maxCubemapSize):qe[ve]=Ce?b.image[ve].image:b.image[ve],qe[ve]=rt(b,qe[ve]);const at=qe[0],ct=l.convert(b.format,b.colorSpace),Ye=l.convert(b.type),yt=C(b.internalFormat,ct,Ye,b.colorSpace),ht=b.isVideoTexture!==!0,Pt=me.__version===void 0||pe===!0,Y=ye.dataReady;let Fe=O(b,at);ne(r.TEXTURE_CUBE_MAP,b);let ce;if(mt){ht&&Pt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,yt,at.width,at.height);for(let ve=0;ve<6;ve++){ce=qe[ve].mipmaps;for(let Ve=0;Ve<ce.length;Ve++){const Oe=ce[Ve];b.format!==di?ct!==null?ht?Y&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,Oe.width,Oe.height,ct,Oe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,yt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?Y&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,Oe.width,Oe.height,ct,Ye,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,yt,Oe.width,Oe.height,0,ct,Ye,Oe.data)}}}else{if(ce=b.mipmaps,ht&&Pt){ce.length>0&&Fe++;const ve=Be(qe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,yt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ce){ht?Y&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,qe[ve].width,qe[ve].height,ct,Ye,qe[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,yt,qe[ve].width,qe[ve].height,0,ct,Ye,qe[ve].data);for(let Ve=0;Ve<ce.length;Ve++){const pt=ce[Ve].image[ve].image;ht?Y&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,pt.width,pt.height,ct,Ye,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,yt,pt.width,pt.height,0,ct,Ye,pt.data)}}else{ht?Y&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ct,Ye,qe[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,yt,ct,Ye,qe[ve]);for(let Ve=0;Ve<ce.length;Ve++){const Oe=ce[Ve];ht?Y&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,ct,Ye,Oe.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,yt,ct,Ye,Oe.image[ve])}}}x(b)&&v(r.TEXTURE_CUBE_MAP),me.__version=ye.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function we(L,b,J,pe,ye,me){const $e=l.convert(J.format,J.colorSpace),Ie=l.convert(J.type),We=C(J.internalFormat,$e,Ie,J.colorSpace),mt=s.get(b),Ce=s.get(J);if(Ce.__renderTarget=b,!mt.__hasExternalTextures){const qe=Math.max(1,b.width>>me),at=Math.max(1,b.height>>me);ye===r.TEXTURE_3D||ye===r.TEXTURE_2D_ARRAY?t.texImage3D(ye,me,We,qe,at,b.depth,0,$e,Ie,null):t.texImage2D(ye,me,We,qe,at,0,$e,Ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,ye,Ce.__webglTexture,0,Ae(b)):(ye===r.TEXTURE_2D||ye>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,ye,Ce.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _e(L,b,J){if(r.bindRenderbuffer(r.RENDERBUFFER,L),b.depthBuffer){const pe=b.depthTexture,ye=pe&&pe.isDepthTexture?pe.type:null,me=w(b.stencilBuffer,ye),$e=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=Ae(b);Ge(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie,me,b.width,b.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,me,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,me,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,$e,r.RENDERBUFFER,L)}else{const pe=b.textures;for(let ye=0;ye<pe.length;ye++){const me=pe[ye],$e=l.convert(me.format,me.colorSpace),Ie=l.convert(me.type),We=C(me.internalFormat,$e,Ie,me.colorSpace),mt=Ae(b);J&&Ge(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,We,b.width,b.height):Ge(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,We,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,We,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=s.get(b.depthTexture);pe.__renderTarget=b,(!pe.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),le(b.depthTexture,0);const ye=pe.__webglTexture,me=Ae(b);if(b.depthTexture.format===Zs)Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ye,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ye,0);else if(b.depthTexture.format===io)Ge(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ye,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function xe(L){const b=s.get(L),J=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){const ye=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",ye)};pe.addEventListener("dispose",ye),b.__depthDisposeCallback=ye}b.__boundDepthTexture=pe}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");fe(b.__webglFramebuffer,L)}else if(J){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=r.createRenderbuffer(),_e(b.__webglDepthbuffer[pe],L,!1);else{const ye=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,me)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),_e(b.__webglDepthbuffer,L,!1);else{const pe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,ye)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function De(L,b,J){const pe=s.get(L);b!==void 0&&we(pe.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&xe(L)}function it(L){const b=L.texture,J=s.get(L),pe=s.get(b);L.addEventListener("dispose",B);const ye=L.textures,me=L.isWebGLCubeRenderTarget===!0,$e=ye.length>1;if($e||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=b.version,c.memory.textures++),me){J.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[Ie]=[];for(let We=0;We<b.mipmaps.length;We++)J.__webglFramebuffer[Ie][We]=r.createFramebuffer()}else J.__webglFramebuffer[Ie]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)J.__webglFramebuffer[Ie]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if($e)for(let Ie=0,We=ye.length;Ie<We;Ie++){const mt=s.get(ye[Ie]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),c.memory.textures++)}if(L.samples>0&&Ge(L)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ie=0;Ie<ye.length;Ie++){const We=ye[Ie];J.__webglColorRenderbuffer[Ie]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Ie]);const mt=l.convert(We.format,We.colorSpace),Ce=l.convert(We.type),qe=C(We.internalFormat,mt,Ce,We.colorSpace,L.isXRRenderTarget===!0),at=Ae(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,at,qe,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,J.__webglColorRenderbuffer[Ie])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),_e(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),ne(r.TEXTURE_CUBE_MAP,b);for(let Ie=0;Ie<6;Ie++)if(b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)we(J.__webglFramebuffer[Ie][We],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,We);else we(J.__webglFramebuffer[Ie],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);x(b)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ie=0,We=ye.length;Ie<We;Ie++){const mt=ye[Ie],Ce=s.get(mt);t.bindTexture(r.TEXTURE_2D,Ce.__webglTexture),ne(r.TEXTURE_2D,mt),we(J.__webglFramebuffer,L,mt,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,0),x(mt)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let Ie=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ie=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ie,pe.__webglTexture),ne(Ie,b),b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)we(J.__webglFramebuffer[We],L,b,r.COLOR_ATTACHMENT0,Ie,We);else we(J.__webglFramebuffer,L,b,r.COLOR_ATTACHMENT0,Ie,0);x(b)&&v(Ie),t.unbindTexture()}L.depthBuffer&&xe(L)}function de(L){const b=L.textures;for(let J=0,pe=b.length;J<pe;J++){const ye=b[J];if(x(ye)){const me=N(L),$e=s.get(ye).__webglTexture;t.bindTexture(me,$e),v(me),t.unbindTexture()}}}const Te=[],F=[];function Je(L){if(L.samples>0){if(Ge(L)===!1){const b=L.textures,J=L.width,pe=L.height;let ye=r.COLOR_BUFFER_BIT;const me=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$e=s.get(L),Ie=b.length>1;if(Ie)for(let We=0;We<b.length;We++)t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let We=0;We<b.length;We++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ye|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ye|=r.STENCIL_BUFFER_BIT)),Ie){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const mt=s.get(b[We]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,mt,0)}r.blitFramebuffer(0,0,J,pe,0,0,J,pe,ye,r.NEAREST),d===!0&&(Te.length=0,F.length=0,Te.push(r.COLOR_ATTACHMENT0+We),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Te.push(me),F.push(me),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ie)for(let We=0;We<b.length;We++){t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const mt=s.get(b[We]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,mt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){const b=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ae(L){return Math.min(o.maxSamples,L.samples)}function Ge(L){const b=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(L){const b=c.render.frame;m.get(L)!==b&&(m.set(L,b),L.update())}function rt(L,b){const J=L.colorSpace,pe=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==so&&J!==Mr&&(Rt.getTransfer(J)===Lt?(pe!==di||ye!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=te,this.setTexture2D=le,this.setTexture2DArray=re,this.setTexture3D=ge,this.setTextureCube=V,this.rebindTextures=De,this.setupRenderTarget=it,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ge}function oT(r,e){function t(s,o=Mr){let l;const c=Rt.getTransfer(o);if(s===$i)return r.UNSIGNED_BYTE;if(s===zd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Bd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===U0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===b0)return r.BYTE;if(s===P0)return r.SHORT;if(s===oa)return r.UNSIGNED_SHORT;if(s===Od)return r.INT;if(s===is)return r.UNSIGNED_INT;if(s===Wi)return r.FLOAT;if(s===ha)return r.HALF_FLOAT;if(s===L0)return r.ALPHA;if(s===N0)return r.RGB;if(s===di)return r.RGBA;if(s===D0)return r.LUMINANCE;if(s===I0)return r.LUMINANCE_ALPHA;if(s===Zs)return r.DEPTH_COMPONENT;if(s===io)return r.DEPTH_STENCIL;if(s===F0)return r.RED;if(s===Vd)return r.RED_INTEGER;if(s===k0)return r.RG;if(s===Hd)return r.RG_INTEGER;if(s===Gd)return r.RGBA_INTEGER;if(s===Zl||s===Kl||s===Jl||s===Ql)if(c===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Zl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Zl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Kl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ql)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Kf||s===Jf||s===Qf||s===ed)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Kf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Jf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ed)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===td||s===nd||s===id)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===td||s===nd)return c===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===id)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rd||s===sd||s===od||s===ad||s===ld||s===cd||s===ud||s===fd||s===dd||s===hd||s===pd||s===md||s===gd||s===vd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===rd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===sd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===od)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ad)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ld)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===cd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ud)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===fd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===dd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===hd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===md)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vd)return c===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ec||s===_d||s===yd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===ec)return c===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===_d)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===yd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===O0||s===xd||s===Sd||s===Ed)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===ec)return l.COMPRESSED_RED_RGTC1_EXT;if(s===xd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Sd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ed)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===no?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class aT extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ql extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lT={type:"move"};class Rf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ql,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ql,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ql,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,c=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const T of e.hand.values()){const x=t.getJointPose(T,s),v=this._getHandJoint(h,T);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const m=h.joints["index-finger-tip"],y=h.joints["thumb-tip"],_=m.position.distanceTo(y.position),S=.02,M=.005;h.inputState.pinching&&_>S+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=S-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(lT)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ql;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const cT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uT=`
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

}`;class fT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Mn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new br({vertexShader:cT,fragmentShader:uT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qn(new ga(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dT extends oo{constructor(e,t){super();const s=this;let o=null,l=1,c=null,f="local-floor",d=1,h=null,m=null,y=null,_=null,S=null,M=null;const T=new fT,x=t.getContextAttributes();let v=null,N=null;const C=[],w=[],O=new ze;let I=null;const B=new Bn;B.viewport=new Nt;const q=new Bn;q.viewport=new Nt;const U=[B,q],A=new aT;let k=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=C[ee];return he===void 0&&(he=new Rf,C[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=C[ee];return he===void 0&&(he=new Rf,C[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=C[ee];return he===void 0&&(he=new Rf,C[ee]=he),he.getHandSpace()};function G(ee){const he=w.indexOf(ee.inputSource);if(he===-1)return;const we=C[he];we!==void 0&&(we.update(ee.inputSource,ee.frame,h||c),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",le);for(let ee=0;ee<C.length;ee++){const he=w[ee];he!==null&&(w[ee]=null,C[ee].disconnect(he))}k=null,te=null,T.reset(),e.setRenderTarget(v),S=null,_=null,y=null,o=null,N=null,Ue.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){f=ee,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return y},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),o.renderState.layers===void 0){const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new rs(S.framebufferWidth,S.framebufferHeight,{format:di,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,we=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?io:Zs,we=x.stencil?no:is);const fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};y=new XRWebGLBinding(o,t),_=y.createProjectionLayer(fe),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),N=new rs(_.textureWidth,_.textureHeight,{format:di,type:$i,depthTexture:new J0(_.textureWidth,_.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(f),Ue.setContext(o),Ue.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function le(ee){for(let he=0;he<ee.removed.length;he++){const we=ee.removed[he],_e=w.indexOf(we);_e>=0&&(w[_e]=null,C[_e].disconnect(we))}for(let he=0;he<ee.added.length;he++){const we=ee.added[he];let _e=w.indexOf(we);if(_e===-1){for(let xe=0;xe<C.length;xe++)if(xe>=w.length){w.push(we),_e=xe;break}else if(w[xe]===null){w[xe]=we,_e=xe;break}if(_e===-1)break}const fe=C[_e];fe&&fe.connect(we)}}const re=new W,ge=new W;function V(ee,he,we){re.setFromMatrixPosition(he.matrixWorld),ge.setFromMatrixPosition(we.matrixWorld);const _e=re.distanceTo(ge),fe=he.projectionMatrix.elements,xe=we.projectionMatrix.elements,De=fe[14]/(fe[10]-1),it=fe[14]/(fe[10]+1),de=(fe[9]+1)/fe[5],Te=(fe[9]-1)/fe[5],F=(fe[8]-1)/fe[0],Je=(xe[8]+1)/xe[0],Ae=De*F,Ge=De*Je,Ne=_e/(-F+Je),rt=Ne*-F;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(rt),ee.translateZ(Ne),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),fe[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Be=De+Ne,L=it+Ne,b=Ae-rt,J=Ge+(_e-rt),pe=de*it/L*Be,ye=Te*it/L*Be;ee.projectionMatrix.makePerspective(b,J,pe,ye,Be,L),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ue(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let he=ee.near,we=ee.far;T.texture!==null&&(T.depthNear>0&&(he=T.depthNear),T.depthFar>0&&(we=T.depthFar)),A.near=q.near=B.near=he,A.far=q.far=B.far=we,(k!==A.near||te!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),k=A.near,te=A.far),B.layers.mask=ee.layers.mask|2,q.layers.mask=ee.layers.mask|4,A.layers.mask=B.layers.mask|q.layers.mask;const _e=ee.parent,fe=A.cameras;ue(A,_e);for(let xe=0;xe<fe.length;xe++)ue(fe[xe],_e);fe.length===2?V(A,B,q):A.projectionMatrix.copy(B.projectionMatrix),ae(ee,A,_e)};function ae(ee,he,we){we===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=aa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&S===null))return d},this.setFoveation=function(ee){d=ee,_!==null&&(_.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let z=null;function ne(ee,he){if(m=he.getViewerPose(h||c),M=he,m!==null){const we=m.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let _e=!1;we.length!==A.cameras.length&&(A.cameras.length=0,_e=!0);for(let xe=0;xe<we.length;xe++){const De=we[xe];let it=null;if(S!==null)it=S.getViewport(De);else{const Te=y.getViewSubImage(_,De);it=Te.viewport,xe===0&&(e.setRenderTargetTextures(N,Te.colorTexture,_.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(N))}let de=U[xe];de===void 0&&(de=new Bn,de.layers.enable(xe),de.viewport=new Nt,U[xe]=de),de.matrix.fromArray(De.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(De.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(it.x,it.y,it.width,it.height),xe===0&&(A.matrix.copy(de.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),_e===!0&&A.cameras.push(de)}const fe=o.enabledFeatures;if(fe&&fe.includes("depth-sensing")){const xe=y.getDepthInformation(we[0]);xe&&xe.isValid&&xe.texture&&T.init(e,xe,o.renderState)}}for(let we=0;we<C.length;we++){const _e=w[we],fe=C[we];_e!==null&&fe!==void 0&&fe.update(_e,he,h||c)}z&&z(ee,he),he.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:he}),M=null}const Ue=new K0;Ue.setAnimationLoop(ne),this.setAnimationLoop=function(ee){z=ee},this.dispose=function(){}}}const Zr=new wi,hT=new It;function pT(r,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function s(x,v){v.color.getRGB(x.fogColor.value,j0(r)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function o(x,v,N,C,w){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(x,v):v.isMeshToonMaterial?(l(x,v),y(x,v)):v.isMeshPhongMaterial?(l(x,v),m(x,v)):v.isMeshStandardMaterial?(l(x,v),_(x,v),v.isMeshPhysicalMaterial&&S(x,v,w)):v.isMeshMatcapMaterial?(l(x,v),M(x,v)):v.isMeshDepthMaterial?l(x,v):v.isMeshDistanceMaterial?(l(x,v),T(x,v)):v.isMeshNormalMaterial?l(x,v):v.isLineBasicMaterial?(c(x,v),v.isLineDashedMaterial&&f(x,v)):v.isPointsMaterial?d(x,v,N,C):v.isSpriteMaterial?h(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Nn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Nn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const N=e.get(v),C=N.envMap,w=N.envMapRotation;C&&(x.envMap.value=C,Zr.copy(w),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),x.envMapRotation.value.setFromMatrix4(hT.makeRotationFromEuler(Zr)),x.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function f(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function d(x,v,N,C){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*N,x.scale.value=C*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function y(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function _(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function S(x,v,N){x.ior.value=v.ior,v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Nn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,v){v.matcap&&(x.matcap.value=v.matcap)}function T(x,v){const N=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function mT(r,e,t,s){let o={},l={},c=[];const f=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function d(N,C){const w=C.program;s.uniformBlockBinding(N,w)}function h(N,C){let w=o[N.id];w===void 0&&(M(N),w=m(N),o[N.id]=w,N.addEventListener("dispose",x));const O=C.program;s.updateUBOMapping(N,O);const I=e.render.frame;l[N.id]!==I&&(_(N),l[N.id]=I)}function m(N){const C=y();N.__bindingPointIndex=C;const w=r.createBuffer(),O=N.__size,I=N.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,O,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,C,w),w}function y(){for(let N=0;N<f;N++)if(c.indexOf(N)===-1)return c.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const C=o[N.id],w=N.uniforms,O=N.__cache;r.bindBuffer(r.UNIFORM_BUFFER,C);for(let I=0,B=w.length;I<B;I++){const q=Array.isArray(w[I])?w[I]:[w[I]];for(let U=0,A=q.length;U<A;U++){const k=q[U];if(S(k,I,U,O)===!0){const te=k.__offset,G=Array.isArray(k.value)?k.value:[k.value];let Z=0;for(let le=0;le<G.length;le++){const re=G[le],ge=T(re);typeof re=="number"||typeof re=="boolean"?(k.__data[0]=re,r.bufferSubData(r.UNIFORM_BUFFER,te+Z,k.__data)):re.isMatrix3?(k.__data[0]=re.elements[0],k.__data[1]=re.elements[1],k.__data[2]=re.elements[2],k.__data[3]=0,k.__data[4]=re.elements[3],k.__data[5]=re.elements[4],k.__data[6]=re.elements[5],k.__data[7]=0,k.__data[8]=re.elements[6],k.__data[9]=re.elements[7],k.__data[10]=re.elements[8],k.__data[11]=0):(re.toArray(k.__data,Z),Z+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,te,k.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(N,C,w,O){const I=N.value,B=C+"_"+w;if(O[B]===void 0)return typeof I=="number"||typeof I=="boolean"?O[B]=I:O[B]=I.clone(),!0;{const q=O[B];if(typeof I=="number"||typeof I=="boolean"){if(q!==I)return O[B]=I,!0}else if(q.equals(I)===!1)return q.copy(I),!0}return!1}function M(N){const C=N.uniforms;let w=0;const O=16;for(let B=0,q=C.length;B<q;B++){const U=Array.isArray(C[B])?C[B]:[C[B]];for(let A=0,k=U.length;A<k;A++){const te=U[A],G=Array.isArray(te.value)?te.value:[te.value];for(let Z=0,le=G.length;Z<le;Z++){const re=G[Z],ge=T(re),V=w%O,ue=V%ge.boundary,ae=V+ue;w+=ue,ae!==0&&O-ae<ge.storage&&(w+=O-ae),te.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=w,w+=ge.storage}}}const I=w%O;return I>0&&(w+=O-I),N.__size=w,N.__cache={},this}function T(N){const C={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(C.boundary=4,C.storage=4):N.isVector2?(C.boundary=8,C.storage=8):N.isVector3||N.isColor?(C.boundary=16,C.storage=12):N.isVector4?(C.boundary=16,C.storage=16):N.isMatrix3?(C.boundary=48,C.storage=48):N.isMatrix4?(C.boundary=64,C.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),C}function x(N){const C=N.target;C.removeEventListener("dispose",x);const w=c.indexOf(C.__bindingPointIndex);c.splice(w,1),r.deleteBuffer(o[C.id]),delete o[C.id],delete l[C.id]}function v(){for(const N in o)r.deleteBuffer(o[N]);c=[],o={},l={}}return{bind:d,update:h,dispose:v}}class gT{constructor(e={}){const{canvas:t=iS(),context:s=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=c;const M=new Uint32Array(4),T=new Int32Array(4);let x=null,v=null;const N=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=Rr,this.toneMappingExposure=1;const w=this;let O=!1,I=0,B=0,q=null,U=-1,A=null;const k=new Nt,te=new Nt;let G=null;const Z=new Mt(0);let le=0,re=t.width,ge=t.height,V=1,ue=null,ae=null;const z=new Nt(0,0,re,ge),ne=new Nt(0,0,re,ge);let Ue=!1;const ee=new jd;let he=!1,we=!1;const _e=new It,fe=new It,xe=new W,De=new Nt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function Te(){return q===null?V:1}let F=s;function Je(P,j){return t.getContext(P,j)}try{const P={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kd}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),F===null){const j="webgl2";if(F=Je(j,P),F===null)throw Je(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ae,Ge,Ne,rt,Be,L,b,J,pe,ye,me,$e,Ie,We,mt,Ce,qe,at,ct,Ye,yt,ht,Pt,Y;function Fe(){Ae=new SM(F),Ae.init(),ht=new oT(F,Ae),Ge=new pM(F,Ae,e,ht),Ne=new iT(F,Ae),Ge.reverseDepthBuffer&&_&&Ne.buffers.depth.setReversed(!0),rt=new wM(F),Be=new Hw,L=new sT(F,Ae,Ne,Be,Ge,ht,rt),b=new gM(w),J=new xM(w),pe=new PS(F),Pt=new dM(F,pe),ye=new EM(F,pe,rt,Pt),me=new RM(F,ye,pe,rt),ct=new TM(F,Ge,L),Ce=new mM(Be),$e=new Vw(w,b,J,Ae,Ge,Pt,Ce),Ie=new pT(w,Be),We=new Ww,mt=new Zw(Ae),at=new fM(w,b,J,Ne,me,S,d),qe=new tT(w,me,Ge),Y=new mT(F,rt,Ge,Ne),Ye=new hM(F,Ae,rt),yt=new MM(F,Ae,rt),rt.programs=$e.programs,w.capabilities=Ge,w.extensions=Ae,w.properties=Be,w.renderLists=We,w.shadowMap=qe,w.state=Ne,w.info=rt}Fe();const ce=new dT(w,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(re,ge,!1))},this.getSize=function(P){return P.set(re,ge)},this.setSize=function(P,j,se=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=P,ge=j,t.width=Math.floor(P*V),t.height=Math.floor(j*V),se===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(re*V,ge*V).floor()},this.setDrawingBufferSize=function(P,j,se){re=P,ge=j,V=se,t.width=Math.floor(P*se),t.height=Math.floor(j*se),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(z)},this.setViewport=function(P,j,se,oe){P.isVector4?z.set(P.x,P.y,P.z,P.w):z.set(P,j,se,oe),Ne.viewport(k.copy(z).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,j,se,oe){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,j,se,oe),Ne.scissor(te.copy(ne).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(P){Ne.setScissorTest(Ue=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(P=!0,j=!0,se=!0){let oe=0;if(P){let $=!1;if(q!==null){const Le=q.texture.format;$=Le===Gd||Le===Hd||Le===Vd}if($){const Le=q.texture.type,be=Le===$i||Le===is||Le===oa||Le===no||Le===zd||Le===Bd,Qe=at.getClearColor(),Ze=at.getClearAlpha(),ut=Qe.r,dt=Qe.g,et=Qe.b;be?(M[0]=ut,M[1]=dt,M[2]=et,M[3]=Ze,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=ut,T[1]=dt,T[2]=et,T[3]=Ze,F.clearBufferiv(F.COLOR,0,T))}else oe|=F.COLOR_BUFFER_BIT}j&&(oe|=F.DEPTH_BUFFER_BIT),se&&(oe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),We.dispose(),mt.dispose(),Be.dispose(),b.dispose(),J.dispose(),me.dispose(),Pt.dispose(),Y.dispose(),$e.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",as),ce.removeEventListener("sessionend",Zi),Ri.stop()};function ve(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const P=rt.autoReset,j=qe.enabled,se=qe.autoUpdate,oe=qe.needsUpdate,$=qe.type;Fe(),rt.autoReset=P,qe.enabled=j,qe.autoUpdate=se,qe.needsUpdate=oe,qe.type=$}function Oe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){const j=P.target;j.removeEventListener("dispose",pt),kt(j)}function kt(P){jt(P),Be.remove(P)}function jt(P){const j=Be.get(P).programs;j!==void 0&&(j.forEach(function(se){$e.releaseProgram(se)}),P.isShaderMaterial&&$e.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,se,oe,$,Le){j===null&&(j=it);const be=$.isMesh&&$.matrixWorld.determinant()<0,Qe=ya(P,j,se,oe,$);Ne.setMaterial(oe,be);let Ze=se.index,ut=1;if(oe.wireframe===!0){if(Ze=ye.getWireframeAttribute(se),Ze===void 0)return;ut=2}const dt=se.drawRange,et=se.attributes.position;let Et=dt.start*ut,bt=(dt.start+dt.count)*ut;Le!==null&&(Et=Math.max(Et,Le.start*ut),bt=Math.min(bt,(Le.start+Le.count)*ut)),Ze!==null?(Et=Math.max(Et,0),bt=Math.min(bt,Ze.count)):et!=null&&(Et=Math.max(Et,0),bt=Math.min(bt,et.count));const St=bt-Et;if(St<0||St===1/0)return;Pt.setup($,oe,Qe,se,Ze);let cn,gt=Ye;if(Ze!==null&&(cn=pe.get(Ze),gt=yt,gt.setIndex(cn)),$.isMesh)oe.wireframe===!0?(Ne.setLineWidth(oe.wireframeLinewidth*Te()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if($.isLine){let nt=oe.linewidth;nt===void 0&&(nt=1),Ne.setLineWidth(nt*Te()),$.isLineSegments?gt.setMode(F.LINES):$.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else $.isPoints?gt.setMode(F.POINTS):$.isSprite&&gt.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)gt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const nt=$._multiDrawStarts,ei=$._multiDrawCounts,At=$._multiDrawCount,un=Ze?pe.get(Ze).bytesPerElement:1,ti=Be.get(oe).currentProgram.getUniforms();for(let $t=0;$t<At;$t++)ti.setValue(F,"_gl_DrawID",$t),gt.render(nt[$t]/un,ei[$t])}else if($.isInstancedMesh)gt.renderInstances(Et,St,$.count);else if(se.isInstancedBufferGeometry){const nt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ei=Math.min(se.instanceCount,nt);gt.renderInstances(Et,St,ei)}else gt.render(Et,St)};function wt(P,j,se){P.transparent===!0&&P.side===Gi&&P.forceSinglePass===!1?(P.side=Nn,P.needsUpdate=!0,ls(P,j,se),P.side=Cr,P.needsUpdate=!0,ls(P,j,se),P.side=Gi):ls(P,j,se)}this.compile=function(P,j,se=null){se===null&&(se=P),v=mt.get(se),v.init(j),C.push(v),se.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),P!==se&&P.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights();const oe=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Le=$.material;if(Le)if(Array.isArray(Le))for(let be=0;be<Le.length;be++){const Qe=Le[be];wt(Qe,se,$),oe.add(Qe)}else wt(Le,se,$),oe.add(Le)}),C.pop(),v=null,oe},this.compileAsync=function(P,j,se=null){const oe=this.compile(P,j,se);return new Promise($=>{function Le(){if(oe.forEach(function(be){Be.get(be).currentProgram.isReady()&&oe.delete(be)}),oe.size===0){$(P);return}setTimeout(Le,10)}Ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Tn=null;function vn(P){Tn&&Tn(P)}function as(){Ri.stop()}function Zi(){Ri.start()}const Ri=new K0;Ri.setAnimationLoop(vn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(P){Tn=P,ce.setAnimationLoop(P),P===null?Ri.stop():Ri.start()},ce.addEventListener("sessionstart",as),ce.addEventListener("sessionend",Zi),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(j),j=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,j,q),v=mt.get(P,C.length),v.init(j),C.push(v),fe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ee.setFromProjectionMatrix(fe),we=this.localClippingEnabled,he=Ce.init(this.clippingPlanes,we),x=We.get(P,N.length),x.init(),N.push(x),ce.enabled===!0&&ce.isPresenting===!0){const Le=w.xr.getDepthSensingMesh();Le!==null&&Ai(Le,j,-1/0,w.sortObjects)}Ai(P,j,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(ue,ae),de=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,de&&at.addToRenderList(x,P),this.info.render.frame++,he===!0&&Ce.beginShadows();const se=v.state.shadowsArray;qe.render(se,P,j),he===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=x.opaque,$=x.transmissive;if(v.setupLights(),j.isArrayCamera){const Le=j.cameras;if($.length>0)for(let be=0,Qe=Le.length;be<Qe;be++){const Ze=Le[be];Lr(oe,$,P,Ze)}de&&at.render(P);for(let be=0,Qe=Le.length;be<Qe;be++){const Ze=Le[be];Ur(x,P,Ze,Ze.viewport)}}else $.length>0&&Lr(oe,$,P,j),de&&at.render(P),Ur(x,P,j);q!==null&&(L.updateMultisampleRenderTarget(q),L.updateRenderTargetMipmap(q)),P.isScene===!0&&P.onAfterRender(w,P,j),Pt.resetDefaultState(),U=-1,A=null,C.pop(),C.length>0?(v=C[C.length-1],he===!0&&Ce.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,N.pop(),N.length>0?x=N[N.length-1]:x=null};function Ai(P,j,se,oe){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){oe&&De.setFromMatrixPosition(P.matrixWorld).applyMatrix4(fe);const be=me.update(P),Qe=P.material;Qe.visible&&x.push(P,be,Qe,se,De.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){const be=me.update(P),Qe=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),De.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),De.copy(be.boundingSphere.center)),De.applyMatrix4(P.matrixWorld).applyMatrix4(fe)),Array.isArray(Qe)){const Ze=be.groups;for(let ut=0,dt=Ze.length;ut<dt;ut++){const et=Ze[ut],Et=Qe[et.materialIndex];Et&&Et.visible&&x.push(P,be,Et,se,De.z,et)}}else Qe.visible&&x.push(P,be,Qe,se,De.z,null)}}const Le=P.children;for(let be=0,Qe=Le.length;be<Qe;be++)Ai(Le[be],j,se,oe)}function Ur(P,j,se,oe){const $=P.opaque,Le=P.transmissive,be=P.transparent;v.setupLightsView(se),he===!0&&Ce.setGlobalState(w.clippingPlanes,se),oe&&Ne.viewport(k.copy(oe)),$.length>0&&Ki($,j,se),Le.length>0&&Ki(Le,j,se),be.length>0&&Ki(be,j,se),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Lr(P,j,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[oe.id]===void 0&&(v.state.transmissionRenderTarget[oe.id]=new rs(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?ha:$i,minFilter:ns,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const Le=v.state.transmissionRenderTarget[oe.id],be=oe.viewport||k;Le.setSize(be.z,be.w);const Qe=w.getRenderTarget();w.setRenderTarget(Le),w.getClearColor(Z),le=w.getClearAlpha(),le<1&&w.setClearColor(16777215,.5),w.clear(),de&&at.render(se);const Ze=w.toneMapping;w.toneMapping=Rr;const ut=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),v.setupLightsView(oe),he===!0&&Ce.setGlobalState(w.clippingPlanes,oe),Ki(P,se,oe),L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let et=0,Et=j.length;et<Et;et++){const bt=j[et],St=bt.object,cn=bt.geometry,gt=bt.material,nt=bt.group;if(gt.side===Gi&&St.layers.test(oe.layers)){const ei=gt.side;gt.side=Nn,gt.needsUpdate=!0,va(St,se,oe,cn,gt,nt),gt.side=ei,gt.needsUpdate=!0,dt=!0}}dt===!0&&(L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le))}w.setRenderTarget(Qe),w.setClearColor(Z,le),ut!==void 0&&(oe.viewport=ut),w.toneMapping=Ze}function Ki(P,j,se){const oe=j.isScene===!0?j.overrideMaterial:null;for(let $=0,Le=P.length;$<Le;$++){const be=P[$],Qe=be.object,Ze=be.geometry,ut=oe===null?be.material:oe,dt=be.group;Qe.layers.test(se.layers)&&va(Qe,j,se,Ze,ut,dt)}}function va(P,j,se,oe,$,Le){P.onBeforeRender(w,j,se,oe,$,Le),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(w,j,se,oe,P,Le),$.transparent===!0&&$.side===Gi&&$.forceSinglePass===!1?($.side=Nn,$.needsUpdate=!0,w.renderBufferDirect(se,j,oe,$,P,Le),$.side=Cr,$.needsUpdate=!0,w.renderBufferDirect(se,j,oe,$,P,Le),$.side=Gi):w.renderBufferDirect(se,j,oe,$,P,Le),P.onAfterRender(w,j,se,oe,$,Le)}function ls(P,j,se){j.isScene!==!0&&(j=it);const oe=Be.get(P),$=v.state.lights,Le=v.state.shadowsArray,be=$.state.version,Qe=$e.getParameters(P,$.state,Le,j,se),Ze=$e.getProgramCacheKey(Qe);let ut=oe.programs;oe.environment=P.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(P.isMeshStandardMaterial?J:b).get(P.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,ut===void 0&&(P.addEventListener("dispose",pt),ut=new Map,oe.programs=ut);let dt=ut.get(Ze);if(dt!==void 0){if(oe.currentProgram===dt&&oe.lightsStateVersion===be)return pi(P,Qe),dt}else Qe.uniforms=$e.getUniforms(P),P.onBeforeCompile(Qe,w),dt=$e.acquireProgram(Qe,Ze),ut.set(Ze,dt),oe.uniforms=Qe.uniforms;const et=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=Ce.uniform),pi(P,Qe),oe.needsLights=mc(P),oe.lightsStateVersion=be,oe.needsLights&&(et.ambientLightColor.value=$.state.ambient,et.lightProbe.value=$.state.probe,et.directionalLights.value=$.state.directional,et.directionalLightShadows.value=$.state.directionalShadow,et.spotLights.value=$.state.spot,et.spotLightShadows.value=$.state.spotShadow,et.rectAreaLights.value=$.state.rectArea,et.ltc_1.value=$.state.rectAreaLTC1,et.ltc_2.value=$.state.rectAreaLTC2,et.pointLights.value=$.state.point,et.pointLightShadows.value=$.state.pointShadow,et.hemisphereLights.value=$.state.hemi,et.directionalShadowMap.value=$.state.directionalShadowMap,et.directionalShadowMatrix.value=$.state.directionalShadowMatrix,et.spotShadowMap.value=$.state.spotShadowMap,et.spotLightMatrix.value=$.state.spotLightMatrix,et.spotLightMap.value=$.state.spotLightMap,et.pointShadowMap.value=$.state.pointShadowMap,et.pointShadowMatrix.value=$.state.pointShadowMatrix),oe.currentProgram=dt,oe.uniformsList=null,dt}function _a(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=tc.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function pi(P,j){const se=Be.get(P);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function ya(P,j,se,oe,$){j.isScene!==!0&&(j=it),L.resetTextureUnits();const Le=j.fog,be=oe.isMeshStandardMaterial?j.environment:null,Qe=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:so,Ze=(oe.isMeshStandardMaterial?J:b).get(oe.envMap||be),ut=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,dt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,bt=!!se.morphAttributes.color;let St=Rr;oe.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(St=w.toneMapping);const cn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,gt=cn!==void 0?cn.length:0,nt=Be.get(oe),ei=v.state.lights;if(he===!0&&(we===!0||P!==A)){const _n=P===A&&oe.id===U;Ce.setState(oe,P,_n)}let At=!1;oe.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==ei.state.version||nt.outputColorSpace!==Qe||$.isBatchedMesh&&nt.batching===!1||!$.isBatchedMesh&&nt.batching===!0||$.isBatchedMesh&&nt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&nt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&nt.instancing===!1||!$.isInstancedMesh&&nt.instancing===!0||$.isSkinnedMesh&&nt.skinning===!1||!$.isSkinnedMesh&&nt.skinning===!0||$.isInstancedMesh&&nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&nt.instancingMorph===!1&&$.morphTexture!==null||nt.envMap!==Ze||oe.fog===!0&&nt.fog!==Le||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Ce.numPlanes||nt.numIntersection!==Ce.numIntersection)||nt.vertexAlphas!==ut||nt.vertexTangents!==dt||nt.morphTargets!==et||nt.morphNormals!==Et||nt.morphColors!==bt||nt.toneMapping!==St||nt.morphTargetsCount!==gt)&&(At=!0):(At=!0,nt.__version=oe.version);let un=nt.currentProgram;At===!0&&(un=ls(oe,j,$));let ti=!1,$t=!1,mi=!1;const Dt=un.getUniforms(),Vn=nt.uniforms;if(Ne.useProgram(un.program)&&(ti=!0,$t=!0,mi=!0),oe.id!==U&&(U=oe.id,$t=!0),ti||A!==P){Ne.buffers.depth.getReversed()?(_e.copy(P.projectionMatrix),sS(_e),oS(_e),Dt.setValue(F,"projectionMatrix",_e)):Dt.setValue(F,"projectionMatrix",P.projectionMatrix),Dt.setValue(F,"viewMatrix",P.matrixWorldInverse);const Hn=Dt.map.cameraPosition;Hn!==void 0&&Hn.setValue(F,xe.setFromMatrixPosition(P.matrixWorld)),Ge.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,$t=!0,mi=!0)}if($.isSkinnedMesh){Dt.setOptional(F,$,"bindMatrix"),Dt.setOptional(F,$,"bindMatrixInverse");const _n=$.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Dt.setValue(F,"boneTexture",_n.boneTexture,L))}$.isBatchedMesh&&(Dt.setOptional(F,$,"batchingTexture"),Dt.setValue(F,"batchingTexture",$._matricesTexture,L),Dt.setOptional(F,$,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",$._indirectTexture,L),Dt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",$._colorsTexture,L));const Ci=se.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&ct.update($,se,un),($t||nt.receiveShadow!==$.receiveShadow)&&(nt.receiveShadow=$.receiveShadow,Dt.setValue(F,"receiveShadow",$.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Vn.envMap.value=Ze,Vn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&j.environment!==null&&(Vn.envMapIntensity.value=j.environmentIntensity),$t&&(Dt.setValue(F,"toneMappingExposure",w.toneMappingExposure),nt.needsLights&&xa(Vn,mi),Le&&oe.fog===!0&&Ie.refreshFogUniforms(Vn,Le),Ie.refreshMaterialUniforms(Vn,oe,V,ge,v.state.transmissionRenderTarget[P.id]),tc.upload(F,_a(nt),Vn,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(tc.upload(F,_a(nt),Vn,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Dt.setValue(F,"center",$.center),Dt.setValue(F,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(F,"normalMatrix",$.normalMatrix),Dt.setValue(F,"modelMatrix",$.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const _n=oe.uniformsGroups;for(let Hn=0,Rn=_n.length;Hn<Rn;Hn++){const Sa=_n[Hn];Y.update(Sa,un),Y.bind(Sa,un)}}return un}function xa(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function mc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(P,j,se){Be.get(P.texture).__webglTexture=j,Be.get(P.depthTexture).__webglTexture=se;const oe=Be.get(P);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){const se=Be.get(P);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,se=0){q=P,I=j,B=se;let oe=!0,$=null,Le=!1,be=!1;if(P){const Ze=Be.get(P);if(Ze.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(F.FRAMEBUFFER,null),oe=!1;else if(Ze.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ze.__hasExternalTextures)L.rebindTextures(P,Be.get(P.texture).__webglTexture,Be.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const et=P.depthTexture;if(Ze.__boundDepthTexture!==et){if(et!==null&&Be.has(et)&&(P.width!==et.image.width||P.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const ut=P.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(be=!0);const dt=Be.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[j])?$=dt[j][se]:$=dt[j],Le=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?$=Be.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?$=dt[se]:$=dt,k.copy(P.viewport),te.copy(P.scissor),G=P.scissorTest}else k.copy(z).multiplyScalar(V).floor(),te.copy(ne).multiplyScalar(V).floor(),G=Ue;if(Ne.bindFramebuffer(F.FRAMEBUFFER,$)&&oe&&Ne.drawBuffers(P,$),Ne.viewport(k),Ne.scissor(te),Ne.setScissorTest(G),Le){const Ze=Be.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ze.__webglTexture,se)}else if(be){const Ze=Be.get(P.texture),ut=j||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,se||0,ut)}U=-1},this.readRenderTargetPixels=function(P,j,se,oe,$,Le,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Qe=Qe[be]),Qe){Ne.bindFramebuffer(F.FRAMEBUFFER,Qe);try{const Ze=P.texture,ut=Ze.format,dt=Ze.type;if(!Ge.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-oe&&se>=0&&se<=P.height-$&&F.readPixels(j,se,oe,$,ht.convert(ut),ht.convert(dt),Le)}finally{const Ze=q!==null?Be.get(q).__webglFramebuffer:null;Ne.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,j,se,oe,$,Le,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Qe=Qe[be]),Qe){const Ze=P.texture,ut=Ze.format,dt=Ze.type;if(!Ge.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-oe&&se>=0&&se<=P.height-$){Ne.bindFramebuffer(F.FRAMEBUFFER,Qe);const et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,Le.byteLength,F.STREAM_READ),F.readPixels(j,se,oe,$,ht.convert(ut),ht.convert(dt),0);const Et=q!==null?Be.get(q).__webglFramebuffer:null;Ne.bindFramebuffer(F.FRAMEBUFFER,Et);const bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rS(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Le),F.deleteBuffer(et),F.deleteSync(bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,se=0){P.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);const oe=Math.pow(2,-se),$=Math.floor(P.image.width*oe),Le=Math.floor(P.image.height*oe),be=j!==null?j.x:0,Qe=j!==null?j.y:0;L.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,be,Qe,$,Le),Ne.unbindTexture()},this.copyTextureToTexture=function(P,j,se=null,oe=null,$=0){P.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1],j=arguments[2],$=arguments[3]||0,se=null);let Le,be,Qe,Ze,ut,dt,et,Et,bt;const St=P.isCompressedTexture?P.mipmaps[$]:P.image;se!==null?(Le=se.max.x-se.min.x,be=se.max.y-se.min.y,Qe=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,ut=se.min.y,dt=se.isBox3?se.min.z:0):(Le=St.width,be=St.height,Qe=St.depth||1,Ze=0,ut=0,dt=0),oe!==null?(et=oe.x,Et=oe.y,bt=oe.z):(et=0,Et=0,bt=0);const cn=ht.convert(j.format),gt=ht.convert(j.type);let nt;j.isData3DTexture?(L.setTexture3D(j,0),nt=F.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(L.setTexture2DArray(j,0),nt=F.TEXTURE_2D_ARRAY):(L.setTexture2D(j,0),nt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,j.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,j.unpackAlignment);const ei=F.getParameter(F.UNPACK_ROW_LENGTH),At=F.getParameter(F.UNPACK_IMAGE_HEIGHT),un=F.getParameter(F.UNPACK_SKIP_PIXELS),ti=F.getParameter(F.UNPACK_SKIP_ROWS),$t=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);const mi=P.isDataArrayTexture||P.isData3DTexture,Dt=j.isDataArrayTexture||j.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Vn=Be.get(P),Ci=Be.get(j),_n=Be.get(Vn.__renderTarget),Hn=Be.get(Ci.__renderTarget);Ne.bindFramebuffer(F.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Rn=0;Rn<Qe;Rn++)mi&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,$,dt+Rn),P.isDepthTexture?(Dt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(j).__webglTexture,$,bt+Rn),F.blitFramebuffer(Ze,ut,Le,be,et,Et,Le,be,F.DEPTH_BUFFER_BIT,F.NEAREST)):Dt?F.copyTexSubImage3D(nt,$,et,Et,bt+Rn,Ze,ut,Le,be):F.copyTexSubImage2D(nt,$,et,Et,bt+Rn,Ze,ut,Le,be);Ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Dt?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(nt,$,et,Et,bt,Le,be,Qe,cn,gt,St.data):j.isCompressedArrayTexture?F.compressedTexSubImage3D(nt,$,et,Et,bt,Le,be,Qe,cn,St.data):F.texSubImage3D(nt,$,et,Et,bt,Le,be,Qe,cn,gt,St):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,$,et,Et,Le,be,cn,gt,St.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,$,et,Et,St.width,St.height,cn,St.data):F.texSubImage2D(F.TEXTURE_2D,$,et,Et,Le,be,cn,gt,St);F.pixelStorei(F.UNPACK_ROW_LENGTH,ei),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),F.pixelStorei(F.UNPACK_SKIP_PIXELS,un),F.pixelStorei(F.UNPACK_SKIP_ROWS,ti),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t),$===0&&j.generateMipmaps&&F.generateMipmap(nt),Ne.unbindTexture()},this.copyTextureToTexture3D=function(P,j,se=null,oe=null,$=0){return P.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,P=arguments[2],j=arguments[3],$=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,se,oe,$)},this.initRenderTarget=function(P){Be.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Ne.unbindTexture()},this.resetState=function(){I=0,B=0,q=null,Ne.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}class vT extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _T extends Mn{constructor(e,t,s,o,l,c,f,d,h){super(e,t,s,o,l,c,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,o=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)s=this.getPoint(c/e),l+=s.distanceTo(o),t.push(l),o=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths();let o=0;const l=s.length;let c;t?c=t:c=e*s[l-1];let f=0,d=l-1,h;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),h=s[o]-c,h<0)f=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,s[o]===c)return o/(l-1);const m=s[o],_=s[o+1]-m,S=(c-m)/_;return(o+S)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const c=this.getPoint(o),f=this.getPoint(l),d=t||(c.isVector2?new ze:new W);return d.copy(f).sub(c).normalize(),d}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){const s=new W,o=[],l=[],c=[],f=new W,d=new It;for(let S=0;S<=e;S++){const M=S/e;o[S]=this.getTangentAt(M,new W)}l[0]=new W,c[0]=new W;let h=Number.MAX_VALUE;const m=Math.abs(o[0].x),y=Math.abs(o[0].y),_=Math.abs(o[0].z);m<=h&&(h=m,s.set(1,0,0)),y<=h&&(h=y,s.set(0,1,0)),_<=h&&s.set(0,0,1),f.crossVectors(o[0],s).normalize(),l[0].crossVectors(o[0],f),c[0].crossVectors(o[0],l[0]);for(let S=1;S<=e;S++){if(l[S]=l[S-1].clone(),c[S]=c[S-1].clone(),f.crossVectors(o[S-1],o[S]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(on(o[S-1].dot(o[S]),-1,1));l[S].applyMatrix4(d.makeRotationAxis(f,M))}c[S].crossVectors(o[S],l[S])}if(t===!0){let S=Math.acos(on(l[0].dot(l[e]),-1,1));S/=e,o[0].dot(f.crossVectors(l[0],l[e]))>0&&(S=-S);for(let M=1;M<=e;M++)l[M].applyMatrix4(d.makeRotationAxis(o[M],S*M)),c[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Zd extends Ti{constructor(e=0,t=0,s=1,o=1,l=0,c=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new ze){const s=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(c?l=0:l=o),this.aClockwise===!0&&!c&&(l===o?l=-o:l=l-o);const f=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const m=Math.cos(this.aRotation),y=Math.sin(this.aRotation),_=d-this.aX,S=h-this.aY;d=_*m-S*y+this.aX,h=_*y+S*m+this.aY}return s.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yT extends Zd{constructor(e,t,s,o,l,c){super(e,t,s,s,o,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Kd(){let r=0,e=0,t=0,s=0;function o(l,c,f,d){r=l,e=f,t=-3*l+3*c-2*f-d,s=2*l-2*c+f+d}return{initCatmullRom:function(l,c,f,d,h){o(c,f,h*(f-l),h*(d-c))},initNonuniformCatmullRom:function(l,c,f,d,h,m,y){let _=(c-l)/h-(f-l)/(h+m)+(f-c)/m,S=(f-c)/m-(d-c)/(m+y)+(d-f)/y;_*=m,S*=m,o(c,f,_,S)},calc:function(l){const c=l*l,f=c*l;return r+e*l+t*c+s*f}}}const Yl=new W,Af=new Kd,Cf=new Kd,bf=new Kd;class xT extends Ti{constructor(e=[],t=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=o}getPoint(e,t=new W){const s=t,o=this.points,l=o.length,c=(l-(this.closed?0:1))*e;let f=Math.floor(c),d=c-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:d===0&&f===l-1&&(f=l-2,d=1);let h,m;this.closed||f>0?h=o[(f-1)%l]:(Yl.subVectors(o[0],o[1]).add(o[0]),h=Yl);const y=o[f%l],_=o[(f+1)%l];if(this.closed||f+2<l?m=o[(f+2)%l]:(Yl.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(y),S),T=Math.pow(y.distanceToSquared(_),S),x=Math.pow(_.distanceToSquared(m),S);T<1e-4&&(T=1),M<1e-4&&(M=T),x<1e-4&&(x=T),Af.initNonuniformCatmullRom(h.x,y.x,_.x,m.x,M,T,x),Cf.initNonuniformCatmullRom(h.y,y.y,_.y,m.y,M,T,x),bf.initNonuniformCatmullRom(h.z,y.z,_.z,m.z,M,T,x)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(h.x,y.x,_.x,m.x,this.tension),Cf.initCatmullRom(h.y,y.y,_.y,m.y,this.tension),bf.initCatmullRom(h.z,y.z,_.z,m.z,this.tension));return s.set(Af.calc(d),Cf.calc(d),bf.calc(d)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(new W().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ng(r,e,t,s,o){const l=(s-e)*.5,c=(o-t)*.5,f=r*r,d=r*f;return(2*t-2*s+l+c)*d+(-3*t+3*s-2*l-c)*f+l*r+t}function ST(r,e){const t=1-r;return t*t*e}function ET(r,e){return 2*(1-r)*r*e}function MT(r,e){return r*r*e}function na(r,e,t,s){return ST(r,e)+ET(r,t)+MT(r,s)}function wT(r,e){const t=1-r;return t*t*t*e}function TT(r,e){const t=1-r;return 3*t*t*r*e}function RT(r,e){return 3*(1-r)*r*r*e}function AT(r,e){return r*r*r*e}function ia(r,e,t,s,o){return wT(r,e)+TT(r,t)+RT(r,s)+AT(r,o)}class iv extends Ti{constructor(e=new ze,t=new ze,s=new ze,o=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=o}getPoint(e,t=new ze){const s=t,o=this.v0,l=this.v1,c=this.v2,f=this.v3;return s.set(ia(e,o.x,l.x,c.x,f.x),ia(e,o.y,l.y,c.y,f.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class CT extends Ti{constructor(e=new W,t=new W,s=new W,o=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=o}getPoint(e,t=new W){const s=t,o=this.v0,l=this.v1,c=this.v2,f=this.v3;return s.set(ia(e,o.x,l.x,c.x,f.x),ia(e,o.y,l.y,c.y,f.y),ia(e,o.z,l.z,c.z,f.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rv extends Ti{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bT extends Ti{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sv extends Ti{constructor(e=new ze,t=new ze,s=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new ze){const s=t,o=this.v0,l=this.v1,c=this.v2;return s.set(na(e,o.x,l.x,c.x),na(e,o.y,l.y,c.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class PT extends Ti{constructor(e=new W,t=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new W){const s=t,o=this.v0,l=this.v1,c=this.v2;return s.set(na(e,o.x,l.x,c.x),na(e,o.y,l.y,c.y),na(e,o.z,l.z,c.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ov extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){const s=t,o=this.points,l=(o.length-1)*e,c=Math.floor(l),f=l-c,d=o[c===0?c:c-1],h=o[c],m=o[c>o.length-2?o.length-1:c+1],y=o[c>o.length-3?o.length-1:c+2];return s.set(Ng(f,d.x,h.x,m.x,y.x),Ng(f,d.y,h.y,m.y,y.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(new ze().fromArray(o))}return this}}var wd=Object.freeze({__proto__:null,ArcCurve:yT,CatmullRomCurve3:xT,CubicBezierCurve:iv,CubicBezierCurve3:CT,EllipseCurve:Zd,LineCurve:rv,LineCurve3:bT,QuadraticBezierCurve:sv,QuadraticBezierCurve3:PT,SplineCurve:ov});class UT extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wd[s](t,e))}return this}getPoint(e,t){const s=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=s){const c=o[l]-s,f=this.curves[l],d=f.getLength(),h=d===0?0:1-c/d;return f.getPointAt(h,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let s=0,o=this.curves.length;s<o;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let s;for(let o=0,l=this.curves;o<l.length;o++){const c=l[o],f=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(f);for(let h=0;h<d.length;h++){const m=d[h];s&&s.equals(m)||(t.push(m),s=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const o=e.curves[t];this.curves.push(new wd[o.type]().fromJSON(o))}return this}}class Dg extends UT{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const s=new rv(this.currentPoint.clone(),new ze(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,o){const l=new sv(this.currentPoint.clone(),new ze(e,t),new ze(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}bezierCurveTo(e,t,s,o,l,c){const f=new iv(this.currentPoint.clone(),new ze(e,t),new ze(s,o),new ze(l,c));return this.curves.push(f),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),s=new ov(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,o,l,c){const f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,s,o,l,c),this}absarc(e,t,s,o,l,c){return this.absellipse(e,t,s,s,o,l,c),this}ellipse(e,t,s,o,l,c,f,d){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,s,o,l,c,f,d),this}absellipse(e,t,s,o,l,c,f,d){const h=new Zd(e,t,s,o,l,c,f,d);if(this.curves.length>0){const y=h.getPoint(0);y.equals(this.currentPoint)||this.lineTo(y.x,y.y)}this.curves.push(h);const m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class av extends Dg{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let s=0,o=this.holes.length;s<o;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const o=e.holes[t];this.holes.push(new Dg().fromJSON(o))}return this}}const LT={triangulate:function(r,e,t=2){const s=e&&e.length,o=s?e[0]*t:r.length;let l=lv(r,0,o,t,!0);const c=[];if(!l||l.next===l.prev)return c;let f,d,h,m,y,_,S;if(s&&(l=kT(r,e,l,t)),r.length>80*t){f=h=r[0],d=m=r[1];for(let M=t;M<o;M+=t)y=r[M],_=r[M+1],y<f&&(f=y),_<d&&(d=_),y>h&&(h=y),_>m&&(m=_);S=Math.max(h-f,m-d),S=S!==0?32767/S:0}return la(l,c,t,f,d,S,0),c}};function lv(r,e,t,s,o){let l,c;if(o===jT(r,e,t,s)>0)for(l=e;l<t;l+=s)c=Ig(l,r[l],r[l+1],c);else for(l=t-s;l>=e;l-=s)c=Ig(l,r[l],r[l+1],c);return c&&pc(c,c.next)&&(ua(c),c=c.next),c}function ss(r,e){if(!r)return r;e||(e=r);let t=r,s;do if(s=!1,!t.steiner&&(pc(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;s=!0}else t=t.next;while(s||t!==e);return e}function la(r,e,t,s,o,l,c){if(!r)return;!c&&l&&HT(r,s,o,l);let f=r,d,h;for(;r.prev!==r.next;){if(d=r.prev,h=r.next,l?DT(r,s,o,l):NT(r)){e.push(d.i/t|0),e.push(r.i/t|0),e.push(h.i/t|0),ua(r),r=h.next,f=h.next;continue}if(r=h,r===f){c?c===1?(r=IT(ss(r),e,t),la(r,e,t,s,o,l,2)):c===2&&FT(r,e,t,s,o,l):la(ss(r),e,t,s,o,l,1);break}}}function NT(r){const e=r.prev,t=r,s=r.next;if(Gt(e,t,s)>=0)return!1;const o=e.x,l=t.x,c=s.x,f=e.y,d=t.y,h=s.y,m=o<l?o<c?o:c:l<c?l:c,y=f<d?f<h?f:h:d<h?d:h,_=o>l?o>c?o:c:l>c?l:c,S=f>d?f>h?f:h:d>h?d:h;let M=s.next;for(;M!==e;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=S&&Ys(o,f,l,d,c,h,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function DT(r,e,t,s){const o=r.prev,l=r,c=r.next;if(Gt(o,l,c)>=0)return!1;const f=o.x,d=l.x,h=c.x,m=o.y,y=l.y,_=c.y,S=f<d?f<h?f:h:d<h?d:h,M=m<y?m<_?m:_:y<_?y:_,T=f>d?f>h?f:h:d>h?d:h,x=m>y?m>_?m:_:y>_?y:_,v=Td(S,M,e,t,s),N=Td(T,x,e,t,s);let C=r.prevZ,w=r.nextZ;for(;C&&C.z>=v&&w&&w.z<=N;){if(C.x>=S&&C.x<=T&&C.y>=M&&C.y<=x&&C!==o&&C!==c&&Ys(f,m,d,y,h,_,C.x,C.y)&&Gt(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=S&&w.x<=T&&w.y>=M&&w.y<=x&&w!==o&&w!==c&&Ys(f,m,d,y,h,_,w.x,w.y)&&Gt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=v;){if(C.x>=S&&C.x<=T&&C.y>=M&&C.y<=x&&C!==o&&C!==c&&Ys(f,m,d,y,h,_,C.x,C.y)&&Gt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=N;){if(w.x>=S&&w.x<=T&&w.y>=M&&w.y<=x&&w!==o&&w!==c&&Ys(f,m,d,y,h,_,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function IT(r,e,t){let s=r;do{const o=s.prev,l=s.next.next;!pc(o,l)&&cv(o,s,s.next,l)&&ca(o,l)&&ca(l,o)&&(e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ua(s),ua(s.next),s=r=l),s=s.next}while(s!==r);return ss(s)}function FT(r,e,t,s,o,l){let c=r;do{let f=c.next.next;for(;f!==c.prev;){if(c.i!==f.i&&XT(c,f)){let d=uv(c,f);c=ss(c,c.next),d=ss(d,d.next),la(c,e,t,s,o,l,0),la(d,e,t,s,o,l,0);return}f=f.next}c=c.next}while(c!==r)}function kT(r,e,t,s){const o=[];let l,c,f,d,h;for(l=0,c=e.length;l<c;l++)f=e[l]*s,d=l<c-1?e[l+1]*s:r.length,h=lv(r,f,d,s,!1),h===h.next&&(h.steiner=!0),o.push(WT(h));for(o.sort(OT),l=0;l<o.length;l++)t=zT(o[l],t);return t}function OT(r,e){return r.x-e.x}function zT(r,e){const t=BT(r,e);if(!t)return e;const s=uv(t,r);return ss(s,s.next),ss(t,t.next)}function BT(r,e){let t=e,s=-1/0,o;const l=r.x,c=r.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const _=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=l&&_>s&&(s=_,o=t.x<t.next.x?t:t.next,_===l))return o}t=t.next}while(t!==e);if(!o)return null;const f=o,d=o.x,h=o.y;let m=1/0,y;t=o;do l>=t.x&&t.x>=d&&l!==t.x&&Ys(c<h?l:s,c,d,h,c<h?s:l,c,t.x,t.y)&&(y=Math.abs(c-t.y)/(l-t.x),ca(t,r)&&(y<m||y===m&&(t.x>o.x||t.x===o.x&&VT(o,t)))&&(o=t,m=y)),t=t.next;while(t!==f);return o}function VT(r,e){return Gt(r.prev,r,e.prev)<0&&Gt(e.next,r,r.next)<0}function HT(r,e,t,s){let o=r;do o.z===0&&(o.z=Td(o.x,o.y,e,t,s)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,GT(o)}function GT(r){let e,t,s,o,l,c,f,d,h=1;do{for(t=r,r=null,l=null,c=0;t;){for(c++,s=t,f=0,e=0;e<h&&(f++,s=s.nextZ,!!s);e++);for(d=h;f>0||d>0&&s;)f!==0&&(d===0||!s||t.z<=s.z)?(o=t,t=t.nextZ,f--):(o=s,s=s.nextZ,d--),l?l.nextZ=o:r=o,o.prevZ=l,l=o;t=s}l.nextZ=null,h*=2}while(c>1);return r}function Td(r,e,t,s,o){return r=(r-t)*o|0,e=(e-s)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function WT(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ys(r,e,t,s,o,l,c,f){return(o-c)*(e-f)>=(r-c)*(l-f)&&(r-c)*(s-f)>=(t-c)*(e-f)&&(t-c)*(l-f)>=(o-c)*(s-f)}function XT(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!qT(r,e)&&(ca(r,e)&&ca(e,r)&&YT(r,e)&&(Gt(r.prev,r,e.prev)||Gt(r,e.prev,e))||pc(r,e)&&Gt(r.prev,r,r.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function pc(r,e){return r.x===e.x&&r.y===e.y}function cv(r,e,t,s){const o=$l(Gt(r,e,t)),l=$l(Gt(r,e,s)),c=$l(Gt(t,s,r)),f=$l(Gt(t,s,e));return!!(o!==l&&c!==f||o===0&&jl(r,t,e)||l===0&&jl(r,s,e)||c===0&&jl(t,r,s)||f===0&&jl(t,e,s))}function jl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function $l(r){return r>0?1:r<0?-1:0}function qT(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&cv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ca(r,e){return Gt(r.prev,r,r.next)<0?Gt(r,e,r.next)>=0&&Gt(r,r.prev,e)>=0:Gt(r,e,r.prev)<0||Gt(r,r.next,e)<0}function YT(r,e){let t=r,s=!1;const o=(r.x+e.x)/2,l=(r.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(s=!s),t=t.next;while(t!==r);return s}function uv(r,e){const t=new Rd(r.i,r.x,r.y),s=new Rd(e.i,e.x,e.y),o=r.next,l=e.prev;return r.next=e,e.prev=r,t.next=o,o.prev=t,s.next=t,t.prev=s,l.next=s,s.prev=l,s}function Ig(r,e,t,s){const o=new Rd(r,e,t);return s?(o.next=s.next,o.prev=s,s.next.prev=o,s.next=o):(o.prev=o,o.next=o),o}function ua(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Rd(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jT(r,e,t,s){let o=0;for(let l=e,c=t-s;l<t;l+=s)o+=(r[c]-r[l])*(r[l+1]+r[c+1]),c=l;return o}class ra{static area(e){const t=e.length;let s=0;for(let o=t-1,l=0;l<t;o=l++)s+=e[o].x*e[l].y-e[l].x*e[o].y;return s*.5}static isClockWise(e){return ra.area(e)<0}static triangulateShape(e,t){const s=[],o=[],l=[];Fg(e),kg(s,e);let c=e.length;t.forEach(Fg);for(let d=0;d<t.length;d++)o.push(c),c+=t[d].length,kg(s,t[d]);const f=LT.triangulate(s,o);for(let d=0;d<f.length;d+=3)l.push(f.slice(d,d+3));return l}}function Fg(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function kg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Jd extends Pr{constructor(e=new av([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const s=this,o=[],l=[];for(let f=0,d=e.length;f<d;f++){const h=e[f];c(h)}this.setAttribute("position",new Yi(o,3)),this.setAttribute("uv",new Yi(l,2)),this.computeVertexNormals();function c(f){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,y=t.depth!==void 0?t.depth:1;let _=t.bevelEnabled!==void 0?t.bevelEnabled:!0,S=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:S-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,N=t.UVGenerator!==void 0?t.UVGenerator:$T;let C,w=!1,O,I,B,q;v&&(C=v.getSpacedPoints(m),w=!0,_=!1,O=v.computeFrenetFrames(m,!1),I=new W,B=new W,q=new W),_||(x=0,S=0,M=0,T=0);const U=f.extractPoints(h);let A=U.shape;const k=U.holes;if(!ra.isClockWise(A)){A=A.reverse();for(let de=0,Te=k.length;de<Te;de++){const F=k[de];ra.isClockWise(F)&&(k[de]=F.reverse())}}const G=ra.triangulateShape(A,k),Z=A;for(let de=0,Te=k.length;de<Te;de++){const F=k[de];A=A.concat(F)}function le(de,Te,F){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Te,F)}const re=A.length,ge=G.length;function V(de,Te,F){let Je,Ae,Ge;const Ne=de.x-Te.x,rt=de.y-Te.y,Be=F.x-de.x,L=F.y-de.y,b=Ne*Ne+rt*rt,J=Ne*L-rt*Be;if(Math.abs(J)>Number.EPSILON){const pe=Math.sqrt(b),ye=Math.sqrt(Be*Be+L*L),me=Te.x-rt/pe,$e=Te.y+Ne/pe,Ie=F.x-L/ye,We=F.y+Be/ye,mt=((Ie-me)*L-(We-$e)*Be)/(Ne*L-rt*Be);Je=me+Ne*mt-de.x,Ae=$e+rt*mt-de.y;const Ce=Je*Je+Ae*Ae;if(Ce<=2)return new ze(Je,Ae);Ge=Math.sqrt(Ce/2)}else{let pe=!1;Ne>Number.EPSILON?Be>Number.EPSILON&&(pe=!0):Ne<-Number.EPSILON?Be<-Number.EPSILON&&(pe=!0):Math.sign(rt)===Math.sign(L)&&(pe=!0),pe?(Je=-rt,Ae=Ne,Ge=Math.sqrt(b)):(Je=Ne,Ae=rt,Ge=Math.sqrt(b/2))}return new ze(Je/Ge,Ae/Ge)}const ue=[];for(let de=0,Te=Z.length,F=Te-1,Je=de+1;de<Te;de++,F++,Je++)F===Te&&(F=0),Je===Te&&(Je=0),ue[de]=V(Z[de],Z[F],Z[Je]);const ae=[];let z,ne=ue.concat();for(let de=0,Te=k.length;de<Te;de++){const F=k[de];z=[];for(let Je=0,Ae=F.length,Ge=Ae-1,Ne=Je+1;Je<Ae;Je++,Ge++,Ne++)Ge===Ae&&(Ge=0),Ne===Ae&&(Ne=0),z[Je]=V(F[Je],F[Ge],F[Ne]);ae.push(z),ne=ne.concat(z)}for(let de=0;de<x;de++){const Te=de/x,F=S*Math.cos(Te*Math.PI/2),Je=M*Math.sin(Te*Math.PI/2)+T;for(let Ae=0,Ge=Z.length;Ae<Ge;Ae++){const Ne=le(Z[Ae],ue[Ae],Je);_e(Ne.x,Ne.y,-F)}for(let Ae=0,Ge=k.length;Ae<Ge;Ae++){const Ne=k[Ae];z=ae[Ae];for(let rt=0,Be=Ne.length;rt<Be;rt++){const L=le(Ne[rt],z[rt],Je);_e(L.x,L.y,-F)}}}const Ue=M+T;for(let de=0;de<re;de++){const Te=_?le(A[de],ne[de],Ue):A[de];w?(B.copy(O.normals[0]).multiplyScalar(Te.x),I.copy(O.binormals[0]).multiplyScalar(Te.y),q.copy(C[0]).add(B).add(I),_e(q.x,q.y,q.z)):_e(Te.x,Te.y,0)}for(let de=1;de<=m;de++)for(let Te=0;Te<re;Te++){const F=_?le(A[Te],ne[Te],Ue):A[Te];w?(B.copy(O.normals[de]).multiplyScalar(F.x),I.copy(O.binormals[de]).multiplyScalar(F.y),q.copy(C[de]).add(B).add(I),_e(q.x,q.y,q.z)):_e(F.x,F.y,y/m*de)}for(let de=x-1;de>=0;de--){const Te=de/x,F=S*Math.cos(Te*Math.PI/2),Je=M*Math.sin(Te*Math.PI/2)+T;for(let Ae=0,Ge=Z.length;Ae<Ge;Ae++){const Ne=le(Z[Ae],ue[Ae],Je);_e(Ne.x,Ne.y,y+F)}for(let Ae=0,Ge=k.length;Ae<Ge;Ae++){const Ne=k[Ae];z=ae[Ae];for(let rt=0,Be=Ne.length;rt<Be;rt++){const L=le(Ne[rt],z[rt],Je);w?_e(L.x,L.y+C[m-1].y,C[m-1].x+F):_e(L.x,L.y,y+F)}}}ee(),he();function ee(){const de=o.length/3;if(_){let Te=0,F=re*Te;for(let Je=0;Je<ge;Je++){const Ae=G[Je];fe(Ae[2]+F,Ae[1]+F,Ae[0]+F)}Te=m+x*2,F=re*Te;for(let Je=0;Je<ge;Je++){const Ae=G[Je];fe(Ae[0]+F,Ae[1]+F,Ae[2]+F)}}else{for(let Te=0;Te<ge;Te++){const F=G[Te];fe(F[2],F[1],F[0])}for(let Te=0;Te<ge;Te++){const F=G[Te];fe(F[0]+re*m,F[1]+re*m,F[2]+re*m)}}s.addGroup(de,o.length/3-de,0)}function he(){const de=o.length/3;let Te=0;we(Z,Te),Te+=Z.length;for(let F=0,Je=k.length;F<Je;F++){const Ae=k[F];we(Ae,Te),Te+=Ae.length}s.addGroup(de,o.length/3-de,1)}function we(de,Te){let F=de.length;for(;--F>=0;){const Je=F;let Ae=F-1;Ae<0&&(Ae=de.length-1);for(let Ge=0,Ne=m+x*2;Ge<Ne;Ge++){const rt=re*Ge,Be=re*(Ge+1),L=Te+Je+rt,b=Te+Ae+rt,J=Te+Ae+Be,pe=Te+Je+Be;xe(L,b,J,pe)}}}function _e(de,Te,F){d.push(de),d.push(Te),d.push(F)}function fe(de,Te,F){De(de),De(Te),De(F);const Je=o.length/3,Ae=N.generateTopUV(s,o,Je-3,Je-2,Je-1);it(Ae[0]),it(Ae[1]),it(Ae[2])}function xe(de,Te,F,Je){De(de),De(Te),De(Je),De(Te),De(F),De(Je);const Ae=o.length/3,Ge=N.generateSideWallUV(s,o,Ae-6,Ae-3,Ae-2,Ae-1);it(Ge[0]),it(Ge[1]),it(Ge[3]),it(Ge[1]),it(Ge[2]),it(Ge[3])}function De(de){o.push(d[de*3+0]),o.push(d[de*3+1]),o.push(d[de*3+2])}function it(de){l.push(de.x),l.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,s=this.parameters.options;return ZT(t,s,e)}static fromJSON(e,t){const s=[];for(let l=0,c=e.shapes.length;l<c;l++){const f=t[e.shapes[l]];s.push(f)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new wd[o.type]().fromJSON(o)),new Jd(s,e.options)}}const $T={generateTopUV:function(r,e,t,s,o){const l=e[t*3],c=e[t*3+1],f=e[s*3],d=e[s*3+1],h=e[o*3],m=e[o*3+1];return[new ze(l,c),new ze(f,d),new ze(h,m)]},generateSideWallUV:function(r,e,t,s,o,l){const c=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[s*3],m=e[s*3+1],y=e[s*3+2],_=e[o*3],S=e[o*3+1],M=e[o*3+2],T=e[l*3],x=e[l*3+1],v=e[l*3+2];return Math.abs(f-m)<Math.abs(c-h)?[new ze(c,1-d),new ze(h,1-y),new ze(_,1-M),new ze(T,1-v)]:[new ze(f,1-d),new ze(m,1-y),new ze(S,1-M),new ze(x,1-v)]}};function ZT(r,e,t){if(t.shapes=[],Array.isArray(r))for(let s=0,o=r.length;s<o;s++){const l=r[s];t.shapes.push(l.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class fv extends ma{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=z0,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Og extends fv{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class dv extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class KT extends dv{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pf=new It,zg=new W,Bg=new W;class JT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jd,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vg=new It,Yo=new W,Uf=new W;class QT extends JT{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const s=this.camera,o=this.matrix,l=e.distance||s.far;l!==s.far&&(s.far=l,s.updateProjectionMatrix()),Yo.setFromMatrixPosition(e.matrixWorld),s.position.copy(Yo),Uf.copy(s.position),Uf.add(this._cubeDirections[t]),s.up.copy(this._cubeUps[t]),s.lookAt(Uf),s.updateMatrixWorld(),o.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Vg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vg)}}class Lf extends dv{constructor(e,t,s=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new QT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}const Hg=new It;class eR{constructor(e,t,s=0,o=1/0){this.ray=new W0(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new qd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hg),this}intersectObject(e,t=!0,s=[]){return Ad(e,this,s,t),s.sort(Gg),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Ad(e[o],this,s,t);return s.sort(Gg),s}}function Gg(r,e){return r.distance-e.distance}function Ad(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let c=0,f=l.length;c<f;c++)Ad(l[c],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);const jo=new W;function Zn(r,e,t,s,o,l){const c=2*Math.PI*o/4,f=Math.max(l-2*o,0),d=Math.PI/4;jo.copy(e),jo[s]=0,jo.normalize();const h=.5*c/(c+f),m=1-jo.angleTo(r)/d;return Math.sign(jo[t])===1?m*h:f/(c+f)+h+h*(1-m)}class tR extends lo{constructor(e=1,t=1,s=1,o=2,l=.1){if(o=o*2+1,l=Math.min(e/2,t/2,s/2,l),super(1,1,1,o,o,o),o===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const f=new W,d=new W,h=new W(e,t,s).divideScalar(2).subScalar(l),m=this.attributes.position.array,y=this.attributes.normal.array,_=this.attributes.uv.array,S=m.length/6,M=new W,T=.5/o;for(let x=0,v=0;x<m.length;x+=3,v+=2)switch(f.fromArray(m,x),d.copy(f),d.x-=Math.sign(d.x)*T,d.y-=Math.sign(d.y)*T,d.z-=Math.sign(d.z)*T,d.normalize(),m[x+0]=h.x*Math.sign(f.x)+d.x*l,m[x+1]=h.y*Math.sign(f.y)+d.y*l,m[x+2]=h.z*Math.sign(f.z)+d.z*l,y[x+0]=d.x,y[x+1]=d.y,y[x+2]=d.z,Math.floor(x/S)){case 0:M.set(1,0,0),_[v+0]=Zn(M,d,"z","y",l,s),_[v+1]=1-Zn(M,d,"y","z",l,t);break;case 1:M.set(-1,0,0),_[v+0]=1-Zn(M,d,"z","y",l,s),_[v+1]=1-Zn(M,d,"y","z",l,t);break;case 2:M.set(0,1,0),_[v+0]=1-Zn(M,d,"x","z",l,e),_[v+1]=Zn(M,d,"z","x",l,s);break;case 3:M.set(0,-1,0),_[v+0]=1-Zn(M,d,"x","z",l,e),_[v+1]=1-Zn(M,d,"z","x",l,s);break;case 4:M.set(0,0,1),_[v+0]=1-Zn(M,d,"x","y",l,e),_[v+1]=1-Zn(M,d,"y","x",l,t);break;case 5:M.set(0,0,-1),_[v+0]=Zn(M,d,"x","y",l,e),_[v+1]=1-Zn(M,d,"y","x",l,t);break}}}const Wg=new W(0,0,1),nR=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],iR=new W(-.4,1,.8).normalize();function Xg(r,e,t){const s=r-e,o=[];for(let l=0;l<4;l++){const c=l===0||l===3?s:-s,f=l<2?s:-s;for(let d=0;d<=4;d++){const h=(l+d/4)*Math.PI/2;o.push(new W(c+e*Math.cos(h),f+e*Math.sin(h),t))}}return o}function Nf(r,e){const t=parseInt(r.slice(1),16),s=o=>Math.min(255,Math.round((t>>o&255)*e));return"rgb("+[s(16),s(8),s(0)].join(",")+")"}function rR(r,e,t){const s=Xg(.492,.08,0),o=Xg(.447,.09,.017),l=e.flatMap(_=>nR.map(S=>{const M=new W(...S),T=M.clone().multiplyScalar(.491),x=new ao().setFromUnitVectors(Wg,M),v=new It().compose(T,x,new W(1,1,1)),N=_.children.find(C=>C.position.distanceToSquared(T)<.001);return{piece:_,local:v,sticker:N,world:new It,center:new W,normal:new W}})),c=new W,f=new W;let d,h;function m(_){return _.project(t),_.x=(_.x+1)*d/2,_.y=(1-_.y)*h/2,_}function y(_,S,M,T){r.beginPath(),S.forEach((x,v)=>{m(c.copy(x).applyMatrix4(_.world)),v===0?r.moveTo(c.x,c.y):r.lineTo(c.x,c.y)}),r.closePath(),r.fillStyle=M,r.fill(),r.strokeStyle=T,r.lineWidth=.7,r.stroke()}return{draw(_,S,M,T){if(d=_,h=S,r.setTransform(M,0,0,M,0,0),r.clearRect(0,0,d,h),t.position.y>0){m(c.set(0,-1.59-T*.54,0));const v=Math.min(d,h);r.save(),r.translate(c.x,c.y),r.scale(1,.25);const N=r.createRadialGradient(0,0,0,0,0,v*.4);N.addColorStop(0,"rgba(0,0,0,.62)"),N.addColorStop(1,"transparent"),r.fillStyle=N,r.fillRect(-v,-v,v*2,v*2),r.restore()}const x=[];for(const v of l)v.world.multiplyMatrices(v.piece.matrixWorld,v.local),v.center.setFromMatrixPosition(v.world),v.normal.copy(Wg).transformDirection(v.world),f.subVectors(t.position,v.center),!(v.normal.dot(f)<=0)&&(v.distance=f.lengthSq(),x.push(v));x.sort((v,N)=>N.distance-v.distance);for(const v of x){const N=.89+Math.max(0,iR.dot(v.normal))*.14;if(y(v,s,Nf("#171e29",N),"#11151b"),v.sticker){const C=v.sticker.userData.fill;y(v,o,Nf(C,N),Nf(C,N+.06))}}}}}const Df={x:new W(1,0,0),y:new W(0,1,0),z:new W(0,0,1)};function sR(r,e,t,s,o,l){const c=Df[o.axis],d=(o.layers.length===3?Math.sign(e.position[o.axis]):o.layers.reduce((O,I)=>O+I,0))*(1.56+.54*l),h=c.clone().multiplyScalar(d),m=e.position.clone().sub(h).projectOnPlane(c);m.lengthSq()<.01&&m.copy(o.axis==="y"?Df.z:Df.y),m.normalize();const y=new W().crossVectors(c,m);y.y<0&&y.negate(),y.addScaledVector(m,.38).normalize();const _=new W().crossVectors(c,y),S=2.1+.77*l,M=Math.abs(o.angle)>2?1.15:.83,T=new W,x=[];for(let O=0;O<=40;O++){const I=Math.sign(o.angle)*M*(2*O/40-1);T.copy(h).addScaledVector(y,S*Math.cos(I)).addScaledVector(_,S*Math.sin(I)).project(e),x.push([(1+T.x)*t/2,(1-T.y)*s/2])}const v=x.at(-1),N=x.at(-3),C=Math.atan2(v[1]-N[1],v[0]-N[0]),w=Zo.clamp(Math.min(t,s)/160,1.8,3.2);r.save(),r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(...x[0]);for(let O=1;O<x.length;O++)r.lineTo(...x[O]);for(const O of[-.55,.55])r.moveTo(...v),r.lineTo(v[0]-4.1*w*Math.cos(C+O),v[1]-4.1*w*Math.sin(C+O));r.lineWidth=w+2.4,r.strokeStyle="rgba(31,22,57,0.86)",r.stroke(),r.lineWidth=w,r.strokeStyle="#e4d5ff",r.stroke(),r.restore()}const qg={U:"#f9d437",R:"#2486f6",F:"#f34b47",D:"#eff3f6",L:"#27b467",B:"#ff842c"},hv=new W(0,0,1),oR={x:new W(1,0,0),y:new W(0,1,0),z:hv},Yg=.66,jg=.54;function aR(){const s=new av;return s.moveTo(-.348,-.434),s.lineTo(.348,-.434),s.quadraticCurveTo(.434,-.434,.434,-.348),s.lineTo(.434,.348),s.quadraticCurveTo(.434,.434,.348,.434),s.lineTo(-.348,.434),s.quadraticCurveTo(-.434,.434,-.434,.348),s.lineTo(-.434,-.348),s.quadraticCurveTo(-.434,-.434,-.348,-.434),new Jd(s,{depth:.01,bevelEnabled:!0,bevelSegments:3,bevelSize:.013,bevelThickness:.009,curveSegments:6})}function lR(){const r=document.createElement("canvas");r.width=r.height=128;const e=r.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"rgba(0, 0, 0, 0.84)"),t.addColorStop(.47,"rgba(0, 0, 0, 0.57)"),t.addColorStop(.76,"rgba(0, 0, 0, 0.16)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const s=new _T(r),o=new Yd({map:s,transparent:!0,depthWrite:!1}),l=new Qn(new ga(6.5,5.7),o);return l.rotation.x=-Math.PI/2,l.position.set(0,-1.59,0),l}function cR(r,e){let t=document.createElement("canvas"),s;try{const fe={alpha:!0,antialias:!0,powerPreference:"low-power"},xe=t.getContext("webgl2",fe);xe&&(s=new gT({...fe,canvas:t,context:xe}),s.setClearColor(0,0))}catch{t=document.createElement("canvas")}const o=s?null:t.getContext("2d");t.style.cssText="width:100%;height:100%;display:block;cursor:grab;touch-action:none;",r.appendChild(t);const l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",r.appendChild(l);const c=l.getContext("2d"),f=new vT,d=new Bn(22,1,.1,100);f.add(new KT(16513791,13029859,1.55));const h=new Lf(16774629,113);h.position.set(-2.8,5.3,4.3),f.add(h);const m=new Lf(15463935,74);m.position.set(6.2,3.1,2.9),f.add(m);const y=new Lf(16054015,17);y.position.set(-3.4,4.5,-5.1),f.add(y);const _=new tR(.982,.982,.982,3,.089),S=aR(),M=new Og({color:"#151b26",roughness:.34,metalness:.08,clearcoat:.5,clearcoatRoughness:.24}),T=Object.fromEntries(Object.entries(qg).map(([fe,xe])=>[fe,new Og({color:xe,roughness:.4,metalness:.025,clearcoat:.23,clearcoatRoughness:.32})])),x=new fv({color:"#777e87",roughness:.48}),v=new Map,N=[],C=[];Nd.forEach(({position:fe,normal:xe},De)=>{const it=fe.join(",");if(!v.has(it)){const F=new Qn(_,M);F.position.fromArray(fe),F.userData.home=F.position.clone(),f.add(F),v.set(it,F),C.push(F)}const de=new Qn(S,x),Te=new W(...xe);de.position.copy(Te).multiplyScalar(.491),de.quaternion.setFromUnitVectors(hv,Te),de.userData.index=De,v.get(it).add(de),N.push(de),C.push(de)});const w=Array.from(v.values()),O=o?rR(o,w,d):null,I=lR();f.add(I);let B=Yg,q=jg,U=1,A=0,k=1,te=1,G=1,Z=0,le=null;function re(){const xe=Math.max(5.75,5.35/d.aspect)*(1+A*.36)/(2*Math.tan(Zo.degToRad(d.fov*.5)))/U;d.position.set(xe*Math.cos(q)*Math.sin(B),xe*Math.sin(q),xe*Math.cos(q)*Math.cos(B)),d.lookAt(0,0,0),d.updateMatrixWorld()}function ge(fe){if(Z=0,le){const xe=Math.max(0,Math.min(1,(fe-le.start)/le.duration)),De=xe*xe*(3-2*xe);for(const it of le.pieces)it.quaternion.setFromAxisAngle(oR[le.axis],le.angle*De),it.position.copy(it.userData.home).multiplyScalar(1+A*.54).applyQuaternion(it.quaternion);xe<1&&V()}s?s.render(f,d):(f.updateMatrixWorld(),O==null||O.draw(k,te,G,A)),c.setTransform(G,0,0,G,0,0),c.clearRect(0,0,k,te),le&&sR(c,d,k,te,le,A)}function V(){Z||(Z=requestAnimationFrame(ge))}function ue(){k=Math.max(1,r.clientWidth),te=Math.max(1,r.clientHeight),G=Math.min(2,window.devicePixelRatio||1),l.width=Math.round(k*G),l.height=Math.round(te*G),s?(s.setPixelRatio(G),s.setSize(k,te,!1)):(t.width=Math.round(k*G),t.height=Math.round(te*G)),d.aspect=k/te,d.updateProjectionMatrix(),re(),V()}function ae(fe=wr,xe){for(const De of w)De.position.copy(De.userData.home).multiplyScalar(1+A*.54),De.quaternion.identity();for(const[De,it]of N.entries()){const de=fe==null?void 0:fe[De];it.material=T[de]??x,it.userData.fill=qg[de]??"#777e87"}if(le=null,xe!=null&&xe.token){const De=S0(xe.token);De&&(le={...De,duration:Math.max(1,xe.duration||1),start:performance.now(),pieces:w.filter(it=>De.layers.includes(it.userData.home[De.axis]))})}V()}const z=new eR;function ne(fe){var Te;if(le||!e)return;const xe=t.getBoundingClientRect(),De=(fe.clientX-xe.left)/xe.width*2-1,it=1-(fe.clientY-xe.top)/xe.height*2;f.updateMatrixWorld(),z.setFromCamera({x:De,y:it},d);const de=(Te=z.intersectObjects(C,!1)[0])==null?void 0:Te.object;Number.isInteger(de==null?void 0:de.userData.index)&&e(de.userData.index)}let Ue;function ee(fe){fe.button!==0||Ue||(Ue={id:fe.pointerId,x:fe.clientX,y:fe.clientY,yaw:B,pitch:q,moved:!1},t.setPointerCapture(fe.pointerId),t.style.cursor="grabbing")}function he(fe){if(fe.pointerId!==(Ue==null?void 0:Ue.id))return;const xe=fe.clientX-Ue.x,De=fe.clientY-Ue.y;Math.hypot(xe,De)>4&&(Ue.moved=!0),Ue.moved&&(B=Ue.yaw-xe*.01,q=Zo.clamp(Ue.pitch+De*.009,-1.52,1.52),re(),V())}function we(fe){fe.pointerId===(Ue==null?void 0:Ue.id)&&(fe.type==="pointerup"&&!Ue.moved&&ne(fe),Ue=null,t.style.cursor="grab",t.hasPointerCapture(fe.pointerId)&&t.releasePointerCapture(fe.pointerId))}t.addEventListener("pointerdown",ee),t.addEventListener("pointermove",he),t.addEventListener("pointerup",we),t.addEventListener("pointercancel",we),t.addEventListener("lostpointercapture",we),t.addEventListener("webglcontextrestored",V);const _e=new ResizeObserver(ue);return _e.observe(r),ue(),ae(),{setPosition:ae,resetView(){B=Yg,q=jg,re(),V()},setZoom(fe){U=Zo.clamp(Number(fe)||1,.65,1.6),re(),V()},setSpread(fe){A=Zo.clamp(Number(fe)||0,0,1);for(const xe of w)xe.position.copy(xe.userData.home).multiplyScalar(1+A*.54).applyQuaternion(xe.quaternion);I.position.y=-1.59-A*.54,I.scale.setScalar(1+A*.36),re(),V()},dispose(){_e.disconnect(),cancelAnimationFrame(Z);for(const fe of[S,_,I.geometry])fe.dispose();for(const fe of[M,x,...Object.values(T),I.material])fe.dispose();I.material.map.dispose(),s==null||s.dispose(),s==null||s.forceContextLoss(),t.remove(),l.remove()}}}function uR({facelets:r,move:e,resetKey:t,onSticker:s,zoom:o=1,spread:l=0,className:c=""}){const f=Me.useRef(null),d=Me.useRef(null),h=Me.useRef(s);return h.current=s,Me.useLayoutEffect(()=>{const m=cR(f.current,y=>{var _;return(_=h.current)==null?void 0:_.call(h,y)});return d.current=m,()=>{m.dispose(),d.current=null}},[]),Me.useLayoutEffect(()=>{d.current.setPosition(r,e)},[r,e==null?void 0:e.id,e==null?void 0:e.token,e==null?void 0:e.duration]),Me.useLayoutEffect(()=>{d.current.resetView()},[t]),Me.useLayoutEffect(()=>{d.current.setZoom(o)},[o]),Me.useLayoutEffect(()=>{d.current.setSpread(l)},[l]),E.createElement("div",{ref:f,className:`cube-view ${c}`,role:"img","aria-label":"可拖动旋转的三阶魔方 3D 模型",style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",touchAction:"none",userSelect:"none"}})}function Jt({icon:r,label:e,size:t=17,className:s="",...o}){return E.createElement("button",{type:"button",className:"icon-button "+s,title:e,"aria-label":e,...o},E.createElement(r,{size:t,strokeWidth:1.7}))}const Js=r=>r.replace(/'/g,"′"),$g={R:"右面",L:"左面",U:"顶面",D:"底面",F:"前面",B:"后面",M:"中层（从左看）",E:"中层（从底看）",S:"中层（从前看）",x:"整颗魔方（从右看）",y:"整颗魔方（从顶看）",z:"整颗魔方（从前看）"};function pv(r){if(!r)return"";const e=r[0],t=$g[e]||$g[e.toUpperCase()];return(/^[rufldb]|w/.test(r)?t.replace(/[面]$/,"侧两层"):t)+(r.includes("2")?"转 180°":r.includes("'")?"逆时针 90°":"顺时针 90°")}function Qd(r,e,t){const s=Me.useMemo(()=>{const w=[r];for(const O of e)w.push(Fd(w.at(-1),O));return w},[r,e]),[o,l]=Me.useState(0),[c,f]=Me.useState(null),[d,h]=Me.useState(!1),[m,y]=Me.useState(1),[_,S]=Me.useState(!1),M=Me.useRef(t);M.current=t;const T=Me.useRef(0);function x(w){const O=o+w;if(c||O<0||O>e.length)return;const I=w===1?e[o]:Id(e[O]);f({token:I,id:++T.current,duration:Math.round((I.includes("2")?700:540)/m),to:O})}Me.useEffect(()=>{if(!c)return;const w=setTimeout(()=>{var O;l(c.to),f(null),c.to===e.length&&((O=M.current)==null||O.call(M))},c.duration+20);return()=>clearTimeout(w)},[c,e.length]),Me.useEffect(()=>{if(!d||c)return;if(o===e.length){if(!_||!e.length){h(!1);return}const O=setTimeout(()=>l(0),650);return()=>clearTimeout(O)}const w=setTimeout(()=>x(1),120/m);return()=>clearTimeout(w)},[d,o,c,m,_,e.length]);function v(w){h(!1),f(null),l(Math.max(0,Math.min(w,e.length)))}function N(){e.length&&(!d&&o===e.length&&v(0),h(!d))}function C(w){h(!1),x(w)}return Me.useEffect(()=>{function w(O){document.querySelector('[aria-modal="true"]:not(.viewport-expanded)')||O.altKey||O.ctrlKey||O.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(O.target.tagName)||O.code==="Space"&&/^(BUTTON|A)$/.test(O.target.tagName)||(O.code==="Space"&&(O.preventDefault(),N()),(O.code==="ArrowLeft"||O.code==="ArrowRight")&&(O.preventDefault(),C(O.code==="ArrowLeft"?-1:1)))}return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)}),{step:o,motion:c,facelets:s[o]??r,tokens:e,playing:d,speed:m,setSpeed:y,loop:_,setLoop:S,jump:v,toggle:N,advance:C}}function fR(){return E.createElement("svg",{viewBox:"0 0 55 48",width:"44",height:"42","aria-label":"XYZ 坐标轴",role:"img"},E.createElement("g",{fill:"none",strokeWidth:"1.5"},E.createElement("path",{d:"M24 31V11",stroke:"#68b58b"}),E.createElement("path",{d:"m24 31 18 7",stroke:"#d87372"}),E.createElement("path",{d:"m24 31-15 8",stroke:"#7898d3"})),E.createElement("g",{fontFamily:"monospace",fontSize:"9"},E.createElement("text",{x:"21",y:"9",fill:"#83c69e"},"Y"),E.createElement("text",{x:"45",y:"42",fill:"#d98383"},"X"),E.createElement("text",{x:"1",y:"44",fill:"#8ca7d7"},"Z")),E.createElement("circle",{cx:"24",cy:"31",r:"2",fill:"#aeb1b9"}))}function uo({facelets:r,motion:e=null,onSticker:t,initialNet:s=!1,player:o}){const[l,c]=Me.useState(s),[f,d]=Me.useState(0),[h,m]=Me.useState(!1),[y,_]=Me.useState(!1),[S,M]=Me.useState(1),[T,x]=Me.useState(0),v=Me.useRef(null);return Me.useEffect(()=>{if(!y)return;const N=w=>{var O;(O=v.current)!=null&&O.contains(w.target)||_(!1)},C=w=>{w.key==="Escape"&&_(!1)};return document.addEventListener("pointerdown",N),document.addEventListener("keydown",C),()=>{document.removeEventListener("pointerdown",N),document.removeEventListener("keydown",C)}},[y]),Me.useEffect(()=>{if(!h)return;const N=C=>{C.key==="Escape"&&m(!1)};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[h]),E.createElement(E.Fragment,null,h&&E.createElement("div",{className:"viewport-scrim",onClick:()=>m(!1)}),E.createElement("div",{className:"viewport"+(h?" viewport-expanded":""),role:h?"dialog":void 0,"aria-modal":h||void 0,"aria-label":"魔方视图"},E.createElement("div",{className:"view-heading"},E.createElement(Ff,{size:16}),E.createElement("span",null,l?"展开视图":"三维视图")),E.createElement("div",{className:"view-tools",ref:v},E.createElement(Jt,{icon:v0,label:"模型设置","aria-expanded":y,onClick:()=>{c(!1),_(!y)}}),E.createElement(Jt,{icon:cc,label:"复位视角",onClick:()=>{c(!1),x(0),M(1),d(N=>N+1),_(!1)}}),E.createElement(Jt,{icon:h?Ay:my,label:h?"退出放大":"放大视图",onClick:()=>m(!h)}),y&&E.createElement("div",{className:"view-settings"},E.createElement("label",null,"模型缩放 ",E.createElement("b",null,Math.round(S*100),"%"),E.createElement("input",{type:"range","aria-label":"模型缩放",min:".7",max:"1.15",step:".05",value:S,onChange:N=>M(+N.target.value)})),E.createElement("label",null,"层间距 ",E.createElement("b",null,Math.round(T*100),"%"),E.createElement("input",{type:"range","aria-label":"层间距",min:"0",max:"1",step:".05",value:T,onChange:N=>x(+N.target.value)})))),E.createElement("div",{className:"scene-surface"},l?E.createElement(Qy,{facelets:r,onSticker:t}):E.createElement(uR,{facelets:r,move:e,resetKey:f,zoom:S,spread:T,onSticker:t})),E.createElement("div",{className:"axes"},E.createElement(fR,null)),h&&o&&E.createElement("div",{className:"expanded-transport"},E.createElement(Jt,{icon:_0,label:"放大视图上一步",onClick:()=>o.advance(-1),disabled:!!e||!o.step}),E.createElement(Jt,{icon:o.playing?m0:Pd,label:o.playing?"暂停演示":"播放演示",onClick:o.toggle}),E.createElement(Jt,{icon:y0,label:"放大视图下一步",onClick:()=>o.advance(1),disabled:!!e||o.step===o.tokens.length}),E.createElement("span",null,o.step," / ",o.tokens.length)),E.createElement("div",{className:"view-switch","aria-label":"视图模式"},E.createElement("button",{className:l?"":"selected",onClick:()=>c(!1),title:"三维模型","aria-pressed":!l},E.createElement(Ff,{size:13}),"3D"),E.createElement("button",{className:l?"selected":"",onClick:()=>c(!0),title:"展开图","aria-pressed":l},E.createElement(p0,{size:13}),"展开"))))}function eh({p:r}){const{step:e,tokens:t,playing:s,motion:o}=r;return E.createElement("div",{className:"playback"},E.createElement("div",{className:"progress-info"},E.createElement("span",null,o?"转动中":e===t.length?"演示完成":"下一步",(o||e<t.length)&&E.createElement("em",null,pv((o==null?void 0:o.token)??t[e]))),E.createElement("span",null,E.createElement("b",null,String(e).padStart(2,"0"))," / ",String(t.length).padStart(2,"0"))),E.createElement("input",{className:"progress-range","aria-label":"播放进度",type:"range",min:"0",max:t.length,value:e,style:{"--fill":100*e/(t.length||1)+"%"},onChange:l=>r.jump(+l.target.value)}),E.createElement("div",{className:"transport"},E.createElement(Jt,{icon:Dy,label:"跳至起点",disabled:!e&&!o,onClick:()=>r.jump(0)}),E.createElement(Jt,{icon:_0,label:"上一步",disabled:!!o||!e,onClick:()=>r.advance(-1)}),E.createElement("button",{className:"play-button",title:s?"暂停":"播放公式","aria-label":s?"暂停":"播放公式",onClick:r.toggle,disabled:!t.length},s?E.createElement(m0,{size:19,fill:"currentColor"}):E.createElement(Pd,{size:19,fill:"currentColor"})),E.createElement(Jt,{icon:y0,label:"下一步",disabled:!!o||e===t.length,onClick:()=>r.advance(1)}),E.createElement(Jt,{icon:Iy,label:"跳至终点",disabled:e===t.length,onClick:()=>r.jump(t.length)})),E.createElement("div",{className:"play-options"},E.createElement("button",{className:"loop-option "+(r.loop?"is-on":""),onClick:()=>r.setLoop(!r.loop),"aria-pressed":r.loop},E.createElement(Uy,{size:15}),"循环播放"),E.createElement("label",{className:"speed-label"},E.createElement("span",null,"速度"),E.createElement("select",{value:r.speed,onChange:l=>r.setSpeed(+l.target.value),"aria-label":"播放速度"},[.25,.5,.75,1,1.5,2].map(l=>E.createElement("option",{value:l,key:l},l,"×"))),E.createElement(c0,{size:12}))))}function th({p:r}){const e=r.motion?Math.min(r.step,r.motion.to):r.step;return E.createElement("div",{className:"tokens"},r.tokens.map((t,s)=>E.createElement("button",{key:s,className:"token "+(s===e?"current":s<e?"passed":""),title:"第 "+(s+1)+" 步，"+pv(t),onClick:()=>r.jump(s)},Js(t))))}function js(r){return r.stage==="PLL"?"PLL "+(r.nickname||r.name):r.stage+" "+String(r.number).padStart(2,"0")}function dR({item:r,start:e,favored:t,onFavorite:s,onFinish:o}){const l=Me.useMemo(()=>r.alg.split(/\s+/).filter(Boolean),[r]),c=Qd(e,l,o),[f,d]=Me.useState(!1),[h,m]=Me.useState(!1),y=Me.useRef(null);Me.useEffect(()=>()=>clearTimeout(y.current),[]);async function _(){try{await navigator.clipboard.writeText(r.alg),d(!0)}catch{m(!0)}clearTimeout(y.current),y.current=setTimeout(()=>{d(!1),m(!1)},1800)}const S=uc.find(M=>M.key===r.stage);return E.createElement("section",{className:"workbench","aria-label":"公式演示"},E.createElement(uo,{facelets:c.facelets,motion:c.motion,player:c}),E.createElement("div",{className:"case-detail"},E.createElement("div",{className:"detail-eyebrow"},E.createElement("span",{className:"stage-tag",style:{"--accent":S.color}},r.stage),E.createElement("span",null,S.label),E.createElement(Jt,{className:"fav-action "+(t?"starred":""),label:t?"取消收藏":"收藏公式",icon:rc,onClick:s,"aria-pressed":t})),E.createElement("h2",null,js(r)),E.createElement("div",{className:"case-subtitle"},r.name,r.nickname&&r.nickname!==r.name&&r.stage!=="PLL"&&E.createElement(E.Fragment,null,E.createElement("i",null)," ",E.createElement("span",{lang:"en"},r.nickname))),E.createElement("div",{className:"notation-label"},E.createElement("span",null,E.createElement(fa,{size:14}),"转动公式"),E.createElement("button",{onClick:_,title:"复制公式","aria-label":"复制公式"},f?E.createElement(ji,{size:14}):E.createElement(d0,{size:14})," ",f?"已复制":h?"复制失败":"")),E.createElement(th,{p:c}),E.createElement(eh,{p:c})))}const Zg=["F","R","B","L","U","D"],hR={F:"上面",R:"上面",B:"上面",L:"上面",U:"后面",D:"前面"},mv={U:[245,218,28],R:[28,92,210],F:[205,34,38],D:[230,230,224],L:[26,155,76],B:[245,116,18]},nc=Object.keys(mv);function gv(r){const[e,t,s]=r.map(d=>{const h=d/255;return h<=.04045?h/12.92:((h+.055)/1.055)**2.4}),o=d=>d>.008856?Math.cbrt(d):7.787*d+16/116,l=o((.41246*e+.35758*t+.18044*s)/.95047),c=o(.21267*e+.71515*t+.07218*s),f=o((.01933*e+.11919*t+.9503*s)/1.08883);return[116*c-16,500*(l-c),200*(c-f)]}const pR=Object.fromEntries(Object.entries(mv).map(([r,e])=>[r,gv(e)])),ac=(r,e)=>.32*(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2,mR=(r,e)=>nc.reduce((t,s)=>ac(r,e[s])<ac(r,e[t])?s:t);function gR(r){const e=nc.map(l=>r[l][4]);if(e.some((l,c)=>e.slice(c+1).some(f=>ac(l,f)<40)))throw new Error("两个面的中心色过于接近，请检查是否重复采集，或在明亮处重拍。");let t={total:1/0,assignment:[]};function s(l,c){if(c>=t.total)return;if(l.length===6){t={total:c,assignment:l};return}const f=e[l.length];for(const d of nc)l.includes(d)||s([...l,d],c+ac(f,pR[d]))}s([],0);const o=Object.fromEntries(t.assignment.map((l,c)=>[l,e[c]]));return nc.map((l,c)=>r[l].map((f,d)=>d===4?t.assignment[c]:mR(f,o)).join("")).join("")}function vR(r){const e=r.videoWidth||r.naturalWidth,t=r.videoHeight||r.naturalHeight;if(!e||!t)throw new Error("请等待图像加载完成");const s=document.createElement("canvas");s.width=s.height=300;const o=s.getContext("2d",{willReadFrequently:!0}),l=Math.min(e,t);return o.drawImage(r,(e-l)/2,(t-l)/2,l,l,0,0,300,300),Array.from({length:9},(c,f)=>{const d=54+(f%3+.5)*64,h=54+(Math.floor(f/3)+.5)*64,m=o.getImageData(d-5,h-5,11,11).data,y=[[],[],[]];for(let S=0;S<m.length;S+=4)y.forEach((M,T)=>M.push(m[S+T]));const _=y.map(S=>S.sort((M,T)=>M-T)[Math.floor(S.length/2)]);return gv(_)})}function _R({onClose:r,onApply:e}){const[t,s]=Me.useState(0),[o,l]=Me.useState({}),[c,f]=Me.useState(""),[d,h]=Me.useState(""),[m,y]=Me.useState(!1),[_,S]=Me.useState(!1),M=Me.useRef(null),T=Me.useRef(null),x=Me.useRef(null),v=Me.useRef(null),N=Me.useRef(r);N.current=r;const C=Zg[t];Me.useEffect(()=>{let O=!1,I;const B=document.activeElement;v.current.focus();function q(A){var te;if(A.key==="Escape"&&N.current(),A.key!=="Tab")return;const k=(te=v.current)==null?void 0:te.querySelectorAll("button:not(:disabled)");k!=null&&k.length&&(A.shiftKey&&(document.activeElement===k[0]||document.activeElement===v.current)?(A.preventDefault(),k[k.length-1].focus()):!A.shiftKey&&document.activeElement===k[k.length-1]&&(A.preventDefault(),k[0].focus()))}window.addEventListener("keydown",q);async function U(){var A;try{if(!((A=navigator.mediaDevices)!=null&&A.getUserMedia))throw new Error;if(I=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}),O){I.getTracks().forEach(k=>k.stop());return}M.current.srcObject=I,await M.current.play()}catch{O||h("摄像头不可用，可选择一张正对该面的照片。")}}return U(),()=>{O=!0,I==null||I.getTracks().forEach(A=>A.stop()),window.removeEventListener("keydown",q),B==null||B.focus()}},[]),Me.useEffect(()=>()=>{c&&URL.revokeObjectURL(c)},[c]);function w(){try{const O={...o,[C]:vR(c?T.current:M.current)};if(t===5){e(gR(O));return}l(O),s(t+1),f(""),S(!1),h("")}catch(O){h(O.message)}}return E.createElement("div",{className:"solver-modal-backdrop",onClick:r},E.createElement("section",{className:"solver-scanner",ref:v,role:"dialog","aria-modal":"true","aria-labelledby":"scanner-title",tabIndex:"-1",onClick:O=>O.stopPropagation()},E.createElement("header",null,E.createElement("h2",{id:"scanner-title"},E.createElement(Ny,{size:20}),"扫描魔方"),E.createElement("button",{type:"button",className:"icon-button","aria-label":"关闭扫描",onClick:r},E.createElement(Ld,{size:18}))),E.createElement("div",{className:"scan-face-heading"},E.createElement("strong",null,Ar[C]," ",E.createElement("b",null,C)),E.createElement("span",null,t+1," / 6")),E.createElement("p",null,"让",Ar[C],"正对镜头，与九宫格对齐，",hR[C],"朝上。"),E.createElement("div",{className:"scanner-camera"},E.createElement("video",{ref:M,autoPlay:!0,playsInline:!0,muted:!0,onLoadedData:()=>y(!0),style:{visibility:c?"hidden":void 0}}),c&&E.createElement("img",{ref:T,src:c,alt:"待识别的魔方面",onLoad:()=>S(!0),onError:()=>{S(!1),h("图像读取失败，请重新选择照片")}}),E.createElement("div",{className:"scan-grid"},Array.from({length:9},(O,I)=>E.createElement("i",{key:I})))),E.createElement("div",{className:"scan-faces"},Zg.map((O,I)=>E.createElement("span",{key:O,"aria-current":t===I?"step":void 0},o[O]?E.createElement(ji,{size:12}):null,O))),d&&E.createElement("p",{role:"status",className:"scan-warning"},d),E.createElement("input",{ref:x,type:"file",accept:"image/*",hidden:!0,onChange:O=>{var B;const I=(B=O.target.files)==null?void 0:B[0];I&&(h(""),S(!1),f(URL.createObjectURL(I)),O.target.value="")}}),E.createElement("div",{className:"scan-actions"},E.createElement("button",{className:"command",type:"button",disabled:!t,title:"重拍上一面","aria-label":"重拍上一面",onClick:()=>{s(t-1),f(""),S(!1)}},E.createElement(u0,{size:16})),E.createElement("button",{className:"command",type:"button",onClick:()=>x.current.click()},E.createElement(Sy,{size:15}),"选择照片"),E.createElement("button",{className:"command primary",type:"button",disabled:c?!_:!m,onClick:w},E.createElement(l0,{size:15}),t===5?"完成扫描":"采集此面"))))}const yR=new Map(Ei.map(r=>[r.id,r]));function Kg(r){const e=yR.get(r.caseId);return e?js(e):""}function xR({stage:r,tokens:e,index:t,jump:s}){if(r.end===r.start)return E.createElement("span",{className:"stage-skip"},E.createElement(ji,{size:13}),"此阶段已完成");const o=r.caseId?[["准备动作",r.start,r.algorithmStart],["公式",r.algorithmStart,r.algorithmEnd],["回正握持方向",r.algorithmEnd,r.end]].filter(([,l,c])=>c>l):[["",r.start,r.end]];return o.map(([l,c,f])=>E.createElement("div",{key:c,className:"stage-part"},o.length>1&&E.createElement("span",{className:"stage-part-label"},l),E.createElement("div",{className:"tokens"},e.slice(c,f).map((d,h)=>{const m=c+h;return E.createElement("button",{key:m,title:"第 "+(m+1)+" 步","aria-label":"第 "+(m+1)+" 步 "+d,className:"token "+(t===m?"current":t>m?"passed":""),onClick:()=>s(m)},Js(d))}))))}function vv({start:r,result:e,mode:t,onEdit:s,onApply:o}){const{tokens:l,stages:c}=e,f=Qd(r,l),d=f.motion?Math.min(f.step,f.motion.to):f.step,[h,m]=Me.useState(null),y=Me.useRef(null),_=c.find(x=>d>=x.start&&d<x.end),S=h&&h.start===d&&!f.motion&&!f.playing?h:_||c.filter(x=>x.end>x.start).at(-1),M=t==="cfop";function T(x){m(x),f.jump(x.start);const v=y.current;v&&v.querySelector(".viewport").getBoundingClientRect().bottom<80&&v.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}return E.createElement(E.Fragment,null,E.createElement("section",{className:"workbench solver-bench solver-result","aria-label":"还原解法",ref:y},E.createElement(uo,{facelets:f.facelets,motion:f.motion,player:f}),E.createElement("div",{className:"tool-detail solver-detail solution-detail"},E.createElement("div",{className:"solver-section-heading"},E.createElement("h2",null,M?"CFOP 分阶段解法":"最少步解法"),E.createElement("span",{className:"solver-step-count"},l.length," ",M?"个动作":"步 HTM")),M&&S?E.createElement("div",{className:"current-stage"},E.createElement("div",{className:"current-stage-heading"},E.createElement(gy,{size:15}),E.createElement("b",null,S.title),E.createElement("span",null,Kg(S))),E.createElement(xR,{stage:S,tokens:l,index:d,jump:x=>{f.jump(x),m(null)}})):E.createElement(th,{p:f}),E.createElement(eh,{p:f}),o?E.createElement("div",{className:"solution-practice-actions"},E.createElement("button",{className:"command",onClick:s},E.createElement(ic,{size:15}),"返回原局面"),E.createElement("button",{className:"command primary",disabled:!!f.motion,onClick:()=>o(l.slice(0,f.step))},E.createElement(h0,{size:15}),"从此步继续练习")):E.createElement("button",{className:"command solver-reedit",onClick:s},E.createElement(ic,{size:15}),"返回编辑"))),M&&E.createElement("section",{className:"solve-stages","aria-label":"CFOP 分段步骤"},E.createElement("div",{className:"section-title"},E.createElement("span",{className:"section-cue"}),E.createElement("h2",null,"分段步骤")),E.createElement("ol",null,c.map(x=>{const v=x.end-x.start,N=Kg(x);return E.createElement("li",{key:x.slot||x.key},E.createElement("button",{className:"solve-stage-row "+(S===x?"active":""),onClick:()=>T(x),"aria-current":S===x?"step":void 0},E.createElement("span",{className:"solve-stage-tag stage-"+x.key.toLowerCase()},x.key),E.createElement("span",{className:"solve-stage-name"},x.title.replace("F2L · ",""),N&&E.createElement("small",null,N)),E.createElement("span",{className:"stage-notation"},v?l.slice(x.start,x.end).map((C,w)=>{const O=w+x.start,I=x.caseId&&O>=x.algorithmStart&&O<x.algorithmEnd;return E.createElement("span",{key:O,className:I?"formula-move":""},Js(C)," ")}):"已完成"),E.createElement("span",{className:"stage-length"},v?v+" 个动作":E.createElement(ji,{size:14})),E.createElement(bd,{size:14})))}))))}function Cd({tokens:r,label:e="打乱公式",origin:t}){const s=(r||[]).join(" ").replace(/[’‘′ʼ]/g,"'").replace(/²/g,"2"),o=Me.useRef(null),[l,c]=Me.useState(null),f=(l==null?void 0:l.formula)===s?l.status:"";Me.useEffect(()=>{if(!l)return;const h=setTimeout(()=>c(null),3e3);return()=>clearTimeout(h)},[l]);async function d(){var h;try{await navigator.clipboard.writeText(s),c({formula:s,status:"已复制"})}catch{const m=window.getSelection();if(!m||((h=o.current)==null?void 0:h.textContent)!==s)return;const y=document.createRange();y.selectNodeContents(o.current),m.removeAllRanges(),m.addRange(y);try{if(document.execCommand("copy")){m.removeAllRanges(),c({formula:s,status:"已复制"});return}}catch{}c({formula:s,status:"已选中，请手动复制"})}}return s?E.createElement("section",{className:"scramble-formula","aria-label":e},E.createElement("div",{className:"scramble-heading"},E.createElement("span",{className:"scramble-title"},E.createElement(Ud,{size:14}),e),t&&E.createElement("span",{className:"scramble-origin"},t),E.createElement("button",{type:"button",className:"scramble-copy",onClick:d,title:"复制"+e,"aria-label":"复制"+e},f==="已复制"?E.createElement(ji,{size:14}):E.createElement(d0,{size:14}))),E.createElement("code",{className:"scramble-moves",ref:o,dir:"ltr"},s),E.createElement("span",{className:"scramble-feedback","aria-live":"polite"},f)):null}const Qo={U:"黄",R:"蓝",F:"红",D:"白",L:"绿",B:"橙"},SR=r=>{const e=[...Jn].map((s,o)=>r[o*9+4]);if(new Set(e).size!==6)throw new Error("六个面的中心颜色应各不相同");const t=Object.fromEntries(e.map((s,o)=>[s,Jn[o]]));return[...r].map(s=>t[s]||"?").join("")},Jg=[{id:"optimal",name:"最少步",icon:g0,detail:"单面转动 90° 或 180° 均计 1 步（HTM）"},{id:"cfop",name:"CFOP 公式",icon:fa,detail:"底层十字 → 四组 F2L → OLL → PLL"}];function _v({mode:r,select:e}){return E.createElement("div",{className:"solver-method"},E.createElement("div",{className:"method-switch",role:"group","aria-label":"求解模式"},Jg.map(({id:t,name:s,icon:o})=>E.createElement("button",{key:t,type:"button","aria-pressed":t===r,onClick:()=>e(t)},E.createElement(o,{size:16}),s))),E.createElement("span",null,Jg.find(t=>t.id===r).detail))}function yv({progress:r,onCancel:e}){const[t,s]=Me.useState(0);return Me.useEffect(()=>{const o=Date.now(),l=setInterval(()=>s(Math.floor((Date.now()-o)/1e3)),1e3);return()=>clearInterval(l)},[]),E.createElement("div",{className:"solve-search"},E.createElement("div",{className:"search-progress"},E.createElement("span",{role:"status"},r||"正在计算解法…"),E.createElement("time",null,Math.floor(t/60),":",String(t%60).padStart(2,"0"))),E.createElement("button",{className:"command",onClick:e},E.createElement(Ld,{size:13}),"取消计算"))}function xv(r,e){const[t,s]=Me.useState(null),[o,l]=Me.useState(e),[c,f]=Me.useState(""),[d,h]=Me.useState(!1),[m,y]=Me.useState(null),_=Me.useRef(null),S=Me.useRef(new Map);Me.useEffect(()=>()=>{var C;return(C=_.current)==null?void 0:C.abort()},[]);function M(){var C;(C=_.current)==null||C.abort(),_.current=null,f(""),h(!1)}function T(C){M(),S.current.clear(),s(null),y(C?{message:C}:null)}function x(C,w=!1){if(C===o)return;const O=w||!!t||d||S.current.has(C);M(),l(C),y(null),s(null),O&&v(C)}async function v(C=o){M();const w=new AbortController;_.current=w,h(!0),y(null);try{const O=[...r].filter(B=>Jn.includes(B)).length;for(const B of Jn){const q=[...r].filter(U=>U===B).length;if(q!==9&&O===54)throw new Error(Qo[B]+"色有 "+q+" 个色块，应为 9 个")}const I=S.current.get(C)??await Zy(SR(r),C,{signal:w.signal,onProgress:B=>{w.signal.aborted||f(typeof B=="string"?B:B.message)}});if(w.signal.aborted)return;S.current.set(C,I),I.tokens.length?s(I):y({message:C==="optimal"?"魔方已复原，最少 0 步。":"魔方已复原，各阶段均已完成。"})}catch(O){w.signal.aborted||y({error:!0,message:O.message})}finally{_.current===w&&(_.current=null,h(!1))}}function N(){s(null),y(null)}return{solution:t,mode:o,progress:c,busy:d,notice:m,cancel:M,invalidate:T,chooseMode:x,resolve:v,edit:N}}function ER({facelets:r,initialMode:e,onReturn:t,onCancel:s}){const o=xv(r,e);return Me.useEffect(()=>{o.resolve(e)},[r,e]),E.createElement(E.Fragment,null,E.createElement(_v,{mode:o.mode,select:l=>o.chooseMode(l,!0)}),o.solution?E.createElement(vv,{key:o.mode,start:r,mode:o.mode,result:o.solution,onEdit:s,onApply:t}):E.createElement("section",{className:"workbench solver-bench","aria-label":"练习局面求解"},E.createElement(uo,{facelets:r}),E.createElement("div",{className:"tool-detail solver-detail"},E.createElement("div",{className:"solver-section-heading"},E.createElement("h2",null,o.mode==="cfop"?"CFOP 分阶段解法":"最少步解法")),o.busy&&E.createElement(yv,{progress:o.progress,onCancel:s}),o.notice&&E.createElement("div",{className:"notice solver-notice "+(o.notice.error?"error":""),role:o.notice.error?"alert":"status"},o.notice.error?E.createElement(f0,{size:15}):E.createElement(ji,{size:15}),E.createElement("span",null,o.notice.message)),!o.busy&&E.createElement("button",{className:"command",onClick:s},E.createElement(ic,{size:15}),"返回自由练习"))))}function MR(){const[r,e]=Me.useState(wr),[t,s]=Me.useState("U"),[o,l]=Me.useState(!1),[c,f]=Me.useState(!1),[d,h]=Me.useState(null),{solution:m,mode:y,progress:_,busy:S,notice:M,cancel:T,invalidate:x,chooseMode:v,resolve:N,edit:C}=xv(r,"cfop"),w=[...Jn].map((A,k)=>r[k*9+4]),O=[...r].filter(A=>Jn.includes(A)).length,I=w.map(A=>A.repeat(9)).join("");function B(A,k){x(k),e(A)}function q(A){A%9===4||r[A]===t||B(r.slice(0,A)+t+r.slice(A+1))}function U(){const A=w0(),k=M0(I,A);h({tokens:A,state:k}),B(k)}return E.createElement(E.Fragment,null,E.createElement(_v,{mode:y,select:v}),d&&E.createElement(Cd,{tokens:d.tokens,label:d.state===r?"打乱公式":"上次打乱公式",origin:"从已复原局面起"}),m?E.createElement(vv,{key:y,start:r,mode:y,result:m,onEdit:C}):E.createElement("section",{className:"workbench solver-bench","aria-label":"魔方状态录入"},E.createElement(uo,{facelets:r,onSticker:q}),E.createElement("div",{className:"tool-detail solver-detail"},E.createElement("div",{className:"solver-section-heading"},E.createElement("h2",null,"颜色录入"),E.createElement("span",{className:"solver-fill-count"},O,E.createElement("i",null," / 54"))),E.createElement("div",{className:"tool-section solver-paint"},E.createElement("div",{className:"solver-palette-heading"},E.createElement("h3",null,E.createElement(Cy,{size:15}),"调色盘"),E.createElement("button",{type:"button",onClick:()=>f(!c),"aria-expanded":c,title:"设置六个面的中心颜色"},E.createElement(v0,{size:13}),"中心配色")),c&&E.createElement("div",{className:"solver-centers"},[...Jn].map((A,k)=>E.createElement("label",{key:A},Ar[A],E.createElement("select",{value:w[k],"aria-label":Ar[A]+"中心颜色",onChange:te=>{const G=w[k],Z=te.target.value;B([...r].map(le=>le===G?Z:le===Z?G:le).join(""))}},[...Jn].map(te=>E.createElement("option",{value:te,key:te},Qo[te])))))),E.createElement("div",{className:"solver-swatches","aria-label":"贴纸颜色"},[...Jn].map(A=>{const k=[...r].filter(te=>te===A).length;return E.createElement("button",{type:"button",className:"solver-swatch"+(t===A?" active":""),key:A,"aria-label":Qo[A]+"色，"+k+" 格","aria-pressed":t===A,onClick:()=>s(A),title:Qo[A]+"色"},E.createElement("span",{className:"solver-ink",style:{background:da[A]}},t===A&&E.createElement(ji,{size:13,strokeWidth:3})),E.createElement("span",null,Qo[A]),E.createElement("small",null,k))}))),E.createElement("div",{className:"tool-section solver-tools"},E.createElement("h3",null,"状态工具"),E.createElement("div",{className:"tool-row"},E.createElement("button",{className:"command",onClick:U},E.createElement(Ud,{size:15}),"随机打乱"),E.createElement("button",{className:"command",onClick:()=>{T(),l(!0)}},E.createElement(l0,{size:15}),"扫描录入"),E.createElement("button",{className:"command",onClick:()=>B([...r].map((A,k)=>k%9===4?A:"?").join(""))},E.createElement(py,{size:15}),"清空"),E.createElement("button",{className:"command",onClick:()=>B(I)},E.createElement(cc,{size:15}),"重置"))),E.createElement("button",{type:"button",className:"command primary solver-submit",onClick:()=>N(),disabled:S},S?E.createElement(Ty,{size:16,className:"solver-spinner"}):E.createElement(Fy,{size:16}),S?"正在计算解法":"开始求解"),S&&E.createElement(yv,{progress:_,onCancel:T}),M&&E.createElement("div",{className:"notice solver-notice"+(M.error?" error":""),role:M.error?"alert":"status"},M.error?E.createElement(f0,{size:15}):E.createElement(ji,{size:15}),E.createElement("span",null,M.message)))),o&&E.createElement(_R,{onClose:()=>l(!1),onApply:A=>{l(!1),B(A,"六个面已录入，可核对色块后求解。")}}))}const wR=[["","顺时针",Ly],["'","逆时针",cc],["2","180°",h0]];function If(r,e,t,s){const o=r.frames.slice(0,r.target+1);for(const c of e)o.push({facelets:Fd(o.at(-1).facelets,c),token:c,shuffleBatch:s});const l=o.length-1;return{frames:o,target:l,index:t?r.index:l}}function TR(r,e){const t=[];let s=0;for(let o=1;o<=e;o++){const l=r[o];if(l.shuffleBatch){const c=t.at(-1);(c==null?void 0:c.tokens)===l.shuffleBatch?c.end=o:t.push({tokens:l.shuffleBatch,start:o-1,end:o,lastSolved:s})}l.facelets===wr&&(s=o)}return t}function Qg({record:r,frames:e,heading:t}){const[s,o]=Me.useState(!1),{tokens:l,start:c,end:f,lastSolved:d}=r,h=e[c].facelets===wr,m=f-c,y="起点 · "+(h?"标准复原局面":"打乱前局面"),_=m<l.length?" · 已采用前 "+m+" / "+l.length+" 步":"";return E.createElement("div",{className:"practice-shuffle-entry"},E.createElement(Cd,{tokens:l,label:t+"公式",origin:y+_}),!h&&E.createElement("details",{className:"practice-replay",onToggle:S=>o(S.currentTarget.open)},E.createElement("summary",null,"从标准复原局面重现"),s&&E.createElement(Cd,{label:"完整复现公式",tokens:[...e.slice(d+1,c+1).map(S=>S.token),...l]})))}function RR({start:r,tokens:e,onReturn:t}){var l;const s=Qd(r,e);Me.useEffect(()=>{s.toggle()},[]);const o=((l=s.motion)==null?void 0:l.to)??s.step;return E.createElement(E.Fragment,null,E.createElement(uo,{facelets:s.facelets,motion:s.motion,player:s}),E.createElement("div",{className:"tool-detail practice-detail"},E.createElement("button",{className:"practice-back",onClick:()=>t(e.slice(0,o))},E.createElement(ic,{size:15}),"继续手动练习"),E.createElement("h2",null,"自定义公式"),E.createElement("div",{className:"notation-label"},E.createElement("span",null,E.createElement(fa,{size:14}),"转动公式")),E.createElement("div",{className:"practice-sequence"},E.createElement(th,{p:s})),E.createElement(eh,{p:s})))}function AR(){const[r,e]=Me.useState(()=>({frames:[{facelets:wr}],index:0,target:0})),[t,s]=Me.useState(""),[o,l]=Me.useState(""),[c,f]=Me.useState(""),[d,h]=Me.useState(null),[m,y]=Me.useState(null),[_,S]=Me.useState(!1),{frames:M,index:T,target:x}=r,v=Me.useMemo(()=>TR(M,T),[M,T]),N=v.at(-1),C=M[T].facelets,w=Math.sign(x-T),O=w>0?M[T+1].token:w<0?M[T].token:null,I=Me.useMemo(()=>O?{token:w>0?O:Id(O),id:(T+1)*w,duration:O.endsWith("2")?425:315}:null,[w,T,O]);Me.useEffect(()=>{if(!w)return;const G=setTimeout(()=>e(Z=>({...Z,index:Z.index+w})),I?I.duration+20:0);return()=>clearTimeout(G)},[w,T,I]);function B(G){const Z=G+t;e(le=>If(le,[Z],!0))}function q(){const G=w0();e(Z=>If(Z,G,!1,G))}function U(){e(G=>{const Z=G.frames.slice(0,G.index+1);return Z.push({facelets:wr,label:"复原"}),{frames:Z,index:Z.length-1,target:Z.length-1}})}function A(G){if(G.preventDefault(),!w)try{const Z=Dd(o);if(!Z.length)throw new Error("请输入公式");f(""),h({start:C,tokens:Z})}catch(Z){f(Z.message)}}function k(G){G.length&&e(Z=>If(Z,G,!1)),h(null),y(null)}const te=M.slice(Math.max(1,T-11),T+1);return m?E.createElement(ER,{facelets:C,initialMode:m,onReturn:k,onCancel:()=>y(null)}):E.createElement(E.Fragment,null,E.createElement("section",{className:"workbench practice-workbench","aria-label":"自由练习"},d?E.createElement(RR,{...d,onReturn:k}):E.createElement(E.Fragment,null,E.createElement(uo,{facelets:C,motion:I}),E.createElement("div",{className:"tool-detail practice-detail"},E.createElement("div",{className:"tool-row practice-heading"},E.createElement("h2",null,"转动控制"),E.createElement("div",{className:"practice-history-controls"},E.createElement(Jt,{icon:ky,label:"撤销转动",disabled:!!w||!T,onClick:()=>e(G=>({...G,target:G.index-1}))}),E.createElement(Jt,{icon:Py,label:"重做转动",disabled:!!w||T===M.length-1,onClick:()=>e(G=>({...G,target:G.index+1}))}))),E.createElement("div",{className:"practice-directions",role:"group","aria-label":"转动方向"},wR.map(([G,Z,le])=>E.createElement("button",{key:G,type:"button","aria-pressed":G===t,onClick:()=>s(G)},E.createElement(le,{size:14}),Z))),E.createElement("div",{className:"turn-pad practice-pad"},[...kf].map(G=>E.createElement("button",{key:G,onClick:()=>B(G),disabled:w<0,title:Ar[G]+" · "+Js(G+t),"aria-label":"转动 "+G+t},E.createElement("i",{style:{backgroundColor:da[C[kf.indexOf(G)*9+4]]}}),E.createElement("b",null,Js(G+t)),E.createElement("span",null,Ar[G])))),E.createElement("div",{className:"tool-row practice-commands"},E.createElement("button",{className:"command",disabled:!!w,onClick:q},E.createElement(Ud,{size:15}),"随机打乱"),E.createElement("button",{className:"command",disabled:!!w||C===wr,onClick:U},E.createElement(cc,{size:15}),"复原")),E.createElement("div",{className:"tool-row practice-commands practice-solvers",role:"group","aria-label":"求解当前局面"},E.createElement("button",{className:"command",disabled:!!w,onClick:()=>y("cfop")},E.createElement(fa,{size:15}),"CFOP 求解"),E.createElement("button",{className:"command",disabled:!!w,onClick:()=>y("optimal")},E.createElement(g0,{size:15}),"最少步求解")),E.createElement("form",{className:"tool-section practice-form",onSubmit:A},E.createElement("label",{htmlFor:"practice-formula"},"自定义公式"),E.createElement("div",{className:"practice-input-row"},E.createElement("input",{id:"practice-formula",value:o,onChange:G=>{l(G.target.value),f("")},placeholder:"R U R′ U′",autoComplete:"off",spellCheck:!1,"aria-invalid":!!c,"aria-describedby":c?"practice-error":void 0}),E.createElement("button",{className:"command primary",disabled:!!w||!o.trim(),type:"submit",title:"演示公式"},E.createElement(Pd,{size:14}),"演示")),c&&E.createElement("div",{className:"notice practice-error",role:"alert",id:"practice-error"},c))))),!d&&N&&E.createElement("section",{className:"practice-shuffles","aria-label":"打乱公式记录"},E.createElement(Qg,{key:N.start,record:N,frames:M,heading:N.end===T&&N.end-N.start===N.tokens.length?"本次打乱":"上次打乱"}),v.length>1&&E.createElement("details",{className:"practice-earlier",onToggle:G=>S(G.currentTarget.open)},E.createElement("summary",null,"更早的打乱（",v.length-1,"）"),_&&v.slice(0,-1).reverse().map((G,Z)=>E.createElement(Qg,{key:G.start,record:G,frames:M,heading:"第 "+(v.length-1-Z)+" 次打乱"})))),!d&&E.createElement("section",{className:"practice-history","aria-label":"转动记录"},E.createElement("h3",null,E.createElement(yy,{size:16}),"转动记录"),E.createElement("div",{className:"practice-trail"},!te.length&&E.createElement("span",{className:"practice-empty"},"暂无转动"),T>te.length&&E.createElement("span",{className:"practice-empty"},"…"),te.map(({token:G,label:Z},le)=>E.createElement("span",{key:T-te.length+le,className:"practice-trail-token"},G?Js(G):Z)))))}const e0="oll-27",Sv=Object.fromEntries(Ei.map(r=>[r.id,M0(wr,Yy(r.alg))])),CR=Object.fromEntries(uc.map(r=>[r.key,Ei.filter(e=>e.stage===r.key).length])),t0=[27,26,21,22,23,24,25],bR={Cross:"底层十字 · 将四个底棱归位，并对齐侧面中心色。",F2L:"前两层 · 将角块与棱块配对，一起送入对应槽位。",OLL:"顶层定向 · 将顶面色块调整为同一颜色。",PLL:"顶层排列 · 交换顶层块的位置，完成还原。"},PR=[...Ei].sort((r,e)=>{if(r.stage!=="OLL"||e.stage!=="OLL")return 0;const t=s=>t0.includes(s)?t0.indexOf(s):10+s;return t(r.number)-t(e.number)}),lc=[{id:"studio",label:"公式工作台",icon:fa},{id:"solver",label:"魔方求解器",icon:Ff},{id:"practice",label:"自由练习",icon:vy},{id:"favorites",label:"我的收藏",icon:rc}],UR=[{id:"notation",label:"转动记号",icon:dy},{id:"sources",label:"参考资料",icon:My}];function LR(r){try{const e=JSON.parse(localStorage.getItem("cubelab."+r)||"[]");return Array.isArray(e)?e.filter(t=>Ei.some(s=>s.id===t)):[]}catch{return[]}}function n0(r){const[e,t]=Me.useState(()=>LR(r));return Me.useEffect(()=>{try{localStorage.setItem("cubelab."+r,JSON.stringify(e))}catch{}},[e,r]),[e,t]}function NR(){return E.createElement("div",{className:"brand"},E.createElement("span",{className:"brand-mark"},E.createElement("svg",{viewBox:"0 0 35 38",width:"30",height:"32","aria-hidden":"true"},E.createElement("g",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.9"},E.createElement("path",{d:"m17.5 2.8 14 7.8v16.2l-14 8-14-8V10.6z M3.5 10.6l14 8.3 14-8.3 M17.5 18.9v15.9"}),E.createElement("path",{d:"m10.5 6.8 14 8v8.1l-7 4-7-4v-8.2"})))),E.createElement("strong",null,"Cube",E.createElement("span",null,"Lab")))}function DR({page:r,navigate:e,showModal:t,favorites:s,done:o,mobile:l,close:c}){const f=(d,h,m=!1,y=null)=>E.createElement("button",{key:d.id,className:"nav-link "+(m?"active":""),title:d.label,"aria-label":d.label,"aria-current":m?"page":void 0,onClick:h},E.createElement(d.icon,{size:18,strokeWidth:1.7}),E.createElement("span",null,d.label),y);return E.createElement(E.Fragment,null,l&&E.createElement("div",{onClick:c,className:"mobile-shade"}),E.createElement("aside",{className:"sidebar "+(l?"drawer-open":"")},E.createElement("div",{className:"brand-line"},E.createElement(NR,null),E.createElement(Jt,{icon:by,label:"关闭导航",className:"drawer-close",onClick:c})),E.createElement("nav",null,E.createElement("div",{className:"nav-group-label"},"学习空间"),lc.slice(0,3).map(d=>f(d,()=>e(d.id),r===d.id)),f(lc[3],()=>e("favorites"),r==="favorites",s.length>0?E.createElement("small",null,s.length):null),E.createElement("div",{className:"nav-divider"}),E.createElement("div",{className:"nav-group-label"},"学习资源"),UR.map(d=>f(d,()=>t(d.id)))),E.createElement("div",{className:"sidebar-bottom"},E.createElement("div",{className:"study-heading"},E.createElement(_y,{size:17}),E.createElement("span",null,"学习进度")),E.createElement("div",{className:"study-bar"},E.createElement("i",{style:{width:100*o.length/Ei.length+"%"}})),E.createElement("div",{className:"study-count"},"已演示 ",E.createElement("b",null,o.length),E.createElement("span",null,"/ ",Ei.length)),E.createElement("div",{className:"local-workspace"},E.createElement("i",null),"本地工作区"))))}function IR({stage:r,change:e}){return E.createElement("div",{className:"stage-tabs",role:"tablist","aria-label":"CFOP 阶段"},uc.map(t=>E.createElement("button",{role:"tab","aria-selected":r===t.key,className:"stage "+(r===t.key?"active":""),key:t.key,onClick:()=>e(t.key)},E.createElement("span",{className:"stage-glyph"},E.createElement(T0,{stage:t.key,size:35})),E.createElement("span",{className:"stage-names"},E.createElement("strong",null,t.key==="Cross"?"Cross":t.key),E.createElement("small",null,t.label)),E.createElement("span",{className:"stage-count"},CR[t.key]))))}const $o=8;function i0({stage:r,selected:e,choose:t,favoriteOnly:s,favorites:o,toggleFavorite:l,done:c}){const[f,d]=Me.useState(""),[h,m]=Me.useState(""),[y,_]=Me.useState(1),S=PR.filter(C=>s?o.includes(C.id):C.stage===r),M=[...new Set(S.map(C=>C.group))],T=S.filter(C=>(!h||C.group===h)&&[C.id,js(C),C.name,C.nickname,C.group,C.alg].join(" ").toLowerCase().includes(f.trim().toLowerCase())),x=Math.max(1,Math.ceil(T.length/$o)),v=Math.min(y,x),N=T.slice((v-1)*$o,v*$o);return E.createElement("section",{className:"library","aria-label":s?"收藏列表":"公式库"},E.createElement("div",{className:"library-bar"},E.createElement("div",{className:"section-title"},E.createElement("span",{className:"section-cue"}),E.createElement("h2",null,s?"收藏列表":"公式库"),E.createElement("span",{className:"number-badge"},S.length)),E.createElement("div",{className:"library-tools"},E.createElement("label",{className:"search-field"},E.createElement(Um,{size:15}),E.createElement("input",{type:"search",placeholder:"搜索公式…","aria-label":"搜索公式",value:f,onChange:C=>{d(C.target.value),_(1)}})),E.createElement("label",{className:"filter-select"},E.createElement(wy,{size:15}),E.createElement("select",{"aria-label":"按分组筛选",value:h,onChange:C=>{m(C.target.value),_(1)}},E.createElement("option",{value:""},"全部分组"),M.map(C=>E.createElement("option",{key:C},C))),E.createElement(c0,{size:12})))),E.createElement("div",{className:"case-grid"},N.map(C=>{const w=e===C.id&&!s;return E.createElement("div",{key:C.id,className:"case-card "+(w?"active":"")},E.createElement("button",{className:"case-select",onClick:()=>t(C),"aria-label":"选择 "+js(C)+" "+C.name,"aria-pressed":w},E.createElement("div",{className:"diagram"},E.createElement(Jy,{item:C,facelets:Sv[C.id]})),E.createElement("div",{className:"case-text"},E.createElement("strong",null,js(C)),E.createElement("span",null,C.name))),E.createElement("button",{className:"card-star "+(o.includes(C.id)?"starred":""),title:o.includes(C.id)?"取消收藏":"收藏公式","aria-label":(o.includes(C.id)?"取消收藏 ":"收藏 ")+js(C),onClick:()=>l(C.id)},E.createElement(rc,{size:13})),c.includes(C.id)&&E.createElement(ji,{className:"case-complete",size:11,"aria-label":"已演示"}))})),!N.length&&E.createElement("div",{className:"empty-state"},s&&!S.length?E.createElement(rc,{size:28}):E.createElement(Um,{size:26}),E.createElement("strong",null,s&&!S.length?"还没有收藏的公式":"没有匹配的公式"),E.createElement("p",null,s&&!S.length?"收藏后可以在这里集中复习。":"试试其他公式名称或分组。")),!!N.length&&E.createElement("div",{className:"pagination"},E.createElement("span",null,"显示 ",(v-1)*$o+1,"–",Math.min(v*$o,T.length)," 项，共 ",T.length," 项"),E.createElement("div",null,E.createElement(Jt,{icon:u0,label:"上一页",onClick:()=>_(v-1),disabled:v<=1}),E.createElement("span",null,v," / ",x),E.createElement(Jt,{icon:bd,label:"下一页",onClick:()=>_(v+1),disabled:v>=x}))))}const FR=[["Cube Academy","OLL 顶层定向公式","https://www.cube.academy/oll-algs"],["Cube Academy","PLL 顶层排列公式","https://www.cube.academy/pll-algs"],["J Perm","CFOP 分类与公式","https://jperm.net/"],["SpeedCubeDB","F2L 案例编号与公式","https://speedcubedb.com/a/3x3/F2L"],["Rubik’s Cube Solver","三维配色与求解交互","https://rubiks-cube-solver.com/zh/"]];function kR({type:r,close:e}){const t=Me.useRef(null);Me.useEffect(()=>{const o=t.current,l=document.activeElement;return o.showModal(),()=>{var c;o.close(),(c=l==null?void 0:l.focus)==null||c.call(l)}},[]);const s=r==="sources"?"参考资料":r==="shortcuts"?"快捷键":"转动记号";return E.createElement("dialog",{ref:t,"aria-modal":"true",className:"info-dialog","aria-labelledby":"dialog-title",onCancel:e,onClick:o=>{o.target===t.current&&e()}},E.createElement("div",{className:"dialog-content"},E.createElement("header",null,E.createElement("h2",{id:"dialog-title"},s),E.createElement(Jt,{icon:Ld,label:"关闭",onClick:e})),r==="sources"?FR.map(([o,l,c])=>E.createElement("a",{key:c,className:"source-link",href:c,target:"_blank",rel:"noreferrer"},E.createElement("span",null,E.createElement("b",null,o),E.createElement("small",null,l)),E.createElement(fy,{size:16}))):r==="shortcuts"?E.createElement("div",{className:"notation-table"},[["Space","播放 / 暂停"],["←","上一步"],["→","下一步"],["Esc","关闭弹窗或放大视图"]].map(([o,l])=>E.createElement("div",{key:o},E.createElement("kbd",null,o),E.createElement("span",null,l)))):E.createElement(E.Fragment,null,E.createElement("p",null,"正对要转动的那一面观察方向。"),E.createElement("div",{className:"notation-table"},[["R / L","右面 / 左面"],["U / D","上面 / 底面"],["F / B","前面 / 后面"],["R","右面顺时针转 90°"],["R′","右面逆时针转 90°"],["R2","右面转 180°"],["r / Rw","右侧两层一起转"],["M / E / S","中层，分别与 L、D、F 同向"],["x / y / z","整颗魔方，分别与 R、U、F 同向"]].map(([o,l])=>E.createElement("div",{key:o},E.createElement("kbd",null,o),E.createElement("span",null,l)))))))}const r0=()=>{var r;return((r=lc.find(e=>"#"+e.id===window.location.hash))==null?void 0:r.id)||"studio"};function OR(){var C;const[r,e]=Me.useState(r0),[t,s]=Me.useState(e0),[o,l]=Me.useState(""),[c,f]=Me.useState(!1),[d,h]=n0("favorites"),[m,y]=n0("completed"),_=Ei.find(w=>w.id===t),S=(C=lc.find(w=>w.id===r))==null?void 0:C.label,M=Me.useRef(null);Me.useEffect(()=>{const w=()=>{e(r0()),f(!1),window.scrollTo({top:0})};return window.addEventListener("hashchange",w),()=>window.removeEventListener("hashchange",w)},[]);function T(w){window.location.hash=w,e(w),f(!1),window.scrollTo({top:0})}function x(w){s(w.id),r==="favorites"?T("studio"):M.current&&M.current.getBoundingClientRect().top<-100&&M.current.scrollIntoView({behavior:"smooth",block:"start"})}function v(w){h(O=>O.includes(w)?O.filter(I=>I!==w):[...O,w])}const N=w=>{f(!1),l(w)};return E.createElement("div",{className:"app"},E.createElement(DR,{page:r,navigate:T,showModal:N,favorites:d,done:m,mobile:c,close:()=>f(!1)}),E.createElement("div",{className:"main-shell"},E.createElement("header",{className:"topbar"},E.createElement("div",{className:"breadcrumbs"},E.createElement(Jt,{className:"hamburger",icon:Ry,label:"打开导航",onClick:()=>f(!0)}),E.createElement(xy,{size:15}),E.createElement("span",null,"学习空间"),E.createElement(bd,{size:13}),E.createElement("strong",null,S)),E.createElement("div",{className:"top-actions"},E.createElement("span",{className:"cube-type"},E.createElement(p0,{size:14}),"三阶魔方 ",E.createElement("b",null,"3×3×3")),E.createElement("i",null),E.createElement(Jt,{icon:hy,label:"转动记号帮助",onClick:()=>N("notation")}))),E.createElement("main",null,E.createElement("div",{className:"page-heading"},E.createElement("div",null,E.createElement("h1",null,r==="studio"?"CFOP 公式工作台":S),E.createElement("p",null,r==="studio"?bR[_.stage]:r==="solver"?"录入当前配色，查看逐步还原过程。":r==="practice"?"手动转动魔方，或练习自定义公式。":"已收藏的公式与案例")),E.createElement("button",{className:"shortcut-button",onClick:()=>N("shortcuts")},E.createElement(Ey,{size:16}),"快捷键")),r==="studio"&&E.createElement(E.Fragment,null,E.createElement(IR,{stage:_.stage,change:w=>{w!==_.stage&&s((w==="OLL"?Ei.find(O=>O.id===e0):Ei.find(O=>O.stage===w)).id)}}),E.createElement("div",{ref:M},E.createElement(dR,{key:t,item:_,start:Sv[t],favored:d.includes(t),onFavorite:()=>v(t),onFinish:()=>y(w=>w.includes(t)?w:[...w,t])})),E.createElement(i0,{key:_.stage,stage:_.stage,selected:t,choose:x,favorites:d,toggleFavorite:v,done:m})),r==="favorites"&&E.createElement(i0,{favoriteOnly:!0,choose:x,favorites:d,toggleFavorite:v,done:m}),r==="solver"&&E.createElement(MR,null),r==="practice"&&E.createElement(AR,null))),o&&E.createElement(kR,{type:o,close:()=>l("")}))}async function zR(){if(location.protocol==="http:"&&location.hostname==="www.misaka-9982.com"){const o=new URL(location.href);return o.protocol="https:",location.replace(o.href),!0}if(!window.isSecureContext||window.crossOriginIsolated)return!1;const r=navigator.serviceWorker;if(!r||r.controller)return!1;const e=new URL("/cube-pages/",document.baseURI),t=new URL("pages-isolation-sw.js",e),s="cube:pages-isolation:"+e.pathname;try{if(sessionStorage.getItem(s))return!1}catch{return!1}return new Promise(o=>{let l=!1;const c=h=>{if(!l){if(l=!0,clearTimeout(d),r.removeEventListener("controllerchange",f),h)try{sessionStorage.setItem(s,"1"),location.reload()}catch{h=!1}o(h)}},f=()=>{var h;((h=r.controller)==null?void 0:h.scriptURL)===t.href&&c(!0)},d=setTimeout(()=>c(!1),2200);r.addEventListener("controllerchange",f),r.register(t.href,{scope:e.pathname}).then(f,()=>c(!1))})}function s0(){ay.createRoot(document.getElementById("root")).render(E.createElement(OR,null))}zR().then(r=>{r||s0()},s0);export{Jn as F,wr as S,Wy as _,M0 as a,Fd as b,Ei as c,Id as d,ey as g,Yy as i,Dd as p};
