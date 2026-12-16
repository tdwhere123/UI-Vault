(()=>{var vt=(i,s)=>()=>{try{return s||i((s={exports:{}}).exports,s),s.exports}catch(a){throw s=0,a}};var bt=vt((Re,gt)=>{(function(i,s){typeof Re=="object"&&typeof gt<"u"?s(Re):typeof define=="function"&&define.amd?define(["exports"],s):s(i.dat={})})(Re,function(i){"use strict";function s(e,t){var n=e.__state.conversionName.toString(),r=Math.round(e.r),u=Math.round(e.g),c=Math.round(e.b),m=e.a,b=Math.round(e.h),E=e.s.toFixed(1),v=e.v.toFixed(1);if(t||n==="THREE_CHAR_HEX"||n==="SIX_CHAR_HEX"){for(var R=e.hex.toString(16);R.length<6;)R="0"+R;return"#"+R}return n==="CSS_RGB"?"rgb("+r+","+u+","+c+")":n==="CSS_RGBA"?"rgba("+r+","+u+","+c+","+m+")":n==="HEX"?"0x"+e.hex.toString(16):n==="RGB_ARRAY"?"["+r+","+u+","+c+"]":n==="RGBA_ARRAY"?"["+r+","+u+","+c+","+m+"]":n==="RGB_OBJ"?"{r:"+r+",g:"+u+",b:"+c+"}":n==="RGBA_OBJ"?"{r:"+r+",g:"+u+",b:"+c+",a:"+m+"}":n==="HSV_OBJ"?"{h:"+b+",s:"+E+",v:"+v+"}":n==="HSVA_OBJ"?"{h:"+b+",s:"+E+",v:"+v+",a:"+m+"}":"unknown format"}function a(e,t,n){Object.defineProperty(e,t,{get:function(){return this.__state.space==="RGB"?this.__state[t]:(B.recalculateRGB(this,t,n),this.__state[t])},set:function(r){this.__state.space!=="RGB"&&(B.recalculateRGB(this,t,n),this.__state.space="RGB"),this.__state[t]=r}})}function d(e,t){Object.defineProperty(e,t,{get:function(){return this.__state.space==="HSV"?this.__state[t]:(B.recalculateHSV(this),this.__state[t])},set:function(n){this.__state.space!=="HSV"&&(B.recalculateHSV(this),this.__state.space="HSV"),this.__state[t]=n}})}function h(e){if(e==="0"||f.isUndefined(e))return 0;var t=e.match(Wt);return f.isNull(t)?0:parseFloat(t[1])}function g(e){var t=e.toString();return t.indexOf(".")>-1?t.length-t.indexOf(".")-1:0}function x(e,t){var n=Math.pow(10,t);return Math.round(e*n)/n}function y(e,t,n,r,u){return r+(e-t)/(n-t)*(u-r)}function T(e,t,n,r){e.style.background="",f.each(Kt,function(u){e.style.cssText+="background: "+u+"linear-gradient("+t+", "+n+" 0%, "+r+" 100%); "})}function I(e){e.style.background="",e.style.cssText+="background: -moz-linear-gradient(top,  #ff0000 0%, #ff00ff 17%, #0000ff 34%, #00ffff 50%, #00ff00 67%, #ffff00 84%, #ff0000 100%);",e.style.cssText+="background: -webkit-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",e.style.cssText+="background: -o-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",e.style.cssText+="background: -ms-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",e.style.cssText+="background: linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);"}function M(e,t,n){var r=document.createElement("li");return t&&r.appendChild(t),n?e.__ul.insertBefore(r,n):e.__ul.appendChild(r),e.onResize(),r}function se(e){l.unbind(window,"resize",e.__resizeHandler),e.saveToLocalStorageIfPossible&&l.unbind(window,"unload",e.saveToLocalStorageIfPossible)}function Pe(e,t){var n=e.__preset_select[e.__preset_select.selectedIndex];n.innerHTML=t?n.value+"*":n.value}function Ht(e,t,n){if(n.__li=t,n.__gui=e,f.extend(n,{options:function(c){if(arguments.length>1){var m=n.__li.nextElementSibling;return n.remove(),le(e,n.object,n.property,{before:m,factoryArgs:[f.toArray(arguments)]})}if(f.isArray(c)||f.isObject(c)){var b=n.__li.nextElementSibling;return n.remove(),le(e,n.object,n.property,{before:b,factoryArgs:[c]})}},name:function(c){return n.__li.firstElementChild.firstElementChild.innerHTML=c,n},listen:function(){return n.__gui.listen(n),n},remove:function(){return n.__gui.remove(n),n}}),n instanceof we){var r=new fe(n.object,n.property,{min:n.__min,max:n.__max,step:n.__step});f.each(["updateDisplay","onChange","onFinishChange","step"],function(c){var m=n[c],b=r[c];n[c]=r[c]=function(){var E=Array.prototype.slice.call(arguments);return b.apply(r,E),m.apply(n,E)}}),l.addClass(t,"has-slider"),n.domElement.insertBefore(r.domElement,n.domElement.firstElementChild)}else if(n instanceof fe){var u=function(c){if(f.isNumber(n.__min)&&f.isNumber(n.__max)){var m=n.__li.firstElementChild.firstElementChild.innerHTML,b=n.__gui.__listening.indexOf(n)>-1;n.remove();var E=le(e,n.object,n.property,{before:n.__li.nextElementSibling,factoryArgs:[n.__min,n.__max,n.__step]});return E.name(m),b&&E.listen(),E}return c};n.min=f.compose(u,n.min),n.max=f.compose(u,n.max)}else n instanceof He?(l.bind(t,"click",function(){l.fakeEvent(n.__checkbox,"click")}),l.bind(n.__checkbox,"click",function(c){c.stopPropagation()})):n instanceof Ge?(l.bind(t,"click",function(){l.fakeEvent(n.__button,"click")}),l.bind(t,"mouseover",function(){l.addClass(n.__button,"hover")}),l.bind(t,"mouseout",function(){l.removeClass(n.__button,"hover")})):n instanceof Te&&(l.addClass(t,"color"),n.updateDisplay=f.compose(function(c){return t.style.borderLeftColor=n.__color.toString(),c},n.updateDisplay),n.updateDisplay());n.setValue=f.compose(function(c){return e.getRoot().__preset_select&&n.isModified()&&Pe(e.getRoot(),!0),c},n.setValue)}function it(e,t){var n=e.getRoot(),r=n.__rememberedObjects.indexOf(t.object);if(r!==-1){var u=n.__rememberedObjectIndecesToControllers[r];if(u===void 0&&(u={},n.__rememberedObjectIndecesToControllers[r]=u),u[t.property]=t,n.load&&n.load.remembered){var c=n.load.remembered,m=void 0;if(c[e.preset])m=c[e.preset];else{if(!c[he])return;m=c[he]}if(m[r]&&m[r][t.property]!==void 0){var b=m[r][t.property];t.initialValue=b,t.setValue(b)}}}}function le(e,t,n,r){if(t[n]===void 0)throw new Error('Object "'+t+'" has no property "'+n+'"');var u=void 0;if(r.color)u=new Te(t,n);else{var c=[t,n].concat(r.factoryArgs);u=qt.apply(e,c)}r.before instanceof q&&(r.before=r.before.__li),it(e,u),l.addClass(u.domElement,"c");var m=document.createElement("span");l.addClass(m,"property-name"),m.innerHTML=u.property;var b=document.createElement("div");b.appendChild(m),b.appendChild(u.domElement);var E=M(e,b,r.before);return l.addClass(E,C.CLASS_CONTROLLER_ROW),u instanceof Te?l.addClass(E,"color"):l.addClass(E,Yt(u.getValue())),Ht(e,E,u),e.__controllers.push(u),u}function oe(e,t){return document.location.href+"."+t}function Ie(e,t,n){var r=document.createElement("option");r.innerHTML=t,r.value=t,e.__preset_select.appendChild(r),n&&(e.__preset_select.selectedIndex=e.__preset_select.length-1)}function nt(e,t){t.style.display=e.useLocalStorage?"block":"none"}function zt(e){var t=e.__save_row=document.createElement("li");l.addClass(e.domElement,"has-save"),e.__ul.insertBefore(t,e.__ul.firstChild),l.addClass(t,"save-row");var n=document.createElement("span");n.innerHTML="&nbsp;",l.addClass(n,"button gears");var r=document.createElement("span");r.innerHTML="Save",l.addClass(r,"button"),l.addClass(r,"save");var u=document.createElement("span");u.innerHTML="New",l.addClass(u,"button"),l.addClass(u,"save-as");var c=document.createElement("span");c.innerHTML="Revert",l.addClass(c,"button"),l.addClass(c,"revert");var m=e.__preset_select=document.createElement("select");if(e.load&&e.load.remembered?f.each(e.load.remembered,function(R,w){Ie(e,w,w===e.preset)}):Ie(e,he,!1),l.bind(m,"change",function(){for(var R=0;R<e.__preset_select.length;R++)e.__preset_select[R].innerHTML=e.__preset_select[R].value;e.preset=this.value}),t.appendChild(m),t.appendChild(n),t.appendChild(r),t.appendChild(u),t.appendChild(c),me){var b=document.getElementById("dg-local-explain"),E=document.getElementById("dg-local-storage");document.getElementById("dg-save-locally").style.display="block",localStorage.getItem(oe(e,"isLocal"))==="true"&&E.setAttribute("checked","checked"),nt(e,b),l.bind(E,"change",function(){e.useLocalStorage=!e.useLocalStorage,nt(e,b)})}var v=document.getElementById("dg-new-constructor");l.bind(v,"keydown",function(R){!R.metaKey||R.which!==67&&R.keyCode!==67||Se.hide()}),l.bind(n,"click",function(){v.innerHTML=JSON.stringify(e.getSaveObject(),void 0,2),Se.show(),v.focus(),v.select()}),l.bind(r,"click",function(){e.save()}),l.bind(u,"click",function(){var R=prompt("Enter a new preset name.");R&&e.saveAs(R)}),l.bind(c,"click",function(){e.revert()})}function Gt(e){function t(c){return c.preventDefault(),e.width+=u-c.clientX,e.onResize(),u=c.clientX,!1}function n(){l.removeClass(e.__closeButton,C.CLASS_DRAG),l.unbind(window,"mousemove",t),l.unbind(window,"mouseup",n)}function r(c){return c.preventDefault(),u=c.clientX,l.addClass(e.__closeButton,C.CLASS_DRAG),l.bind(window,"mousemove",t),l.bind(window,"mouseup",n),!1}var u=void 0;e.__resize_handle=document.createElement("div"),f.extend(e.__resize_handle.style,{width:"6px",marginLeft:"-3px",height:"200px",cursor:"ew-resize",position:"absolute"}),l.bind(e.__resize_handle,"mousedown",r),l.bind(e.__closeButton,"mousedown",r),e.domElement.insertBefore(e.__resize_handle,e.domElement.firstElementChild)}function Me(e,t){e.domElement.style.width=t+"px",e.__save_row&&e.autoPlace&&(e.__save_row.style.width=t+"px"),e.__closeButton&&(e.__closeButton.style.width=t+"px")}function xe(e,t){var n={};return f.each(e.__rememberedObjects,function(r,u){var c={},m=e.__rememberedObjectIndecesToControllers[u];f.each(m,function(b,E){c[E]=t?b.initialValue:b.getValue()}),n[u]=c}),n}function Xt(e){for(var t=0;t<e.__preset_select.length;t++)e.__preset_select[t].value===e.preset&&(e.__preset_select.selectedIndex=t)}function ot(e){e.length!==0&&Qt.call(window,function(){ot(e)}),f.each(e,function(t){t.updateDisplay()})}var rt=Array.prototype.forEach,ue=Array.prototype.slice,f={BREAK:{},extend:function(e){return this.each(ue.call(arguments,1),function(t){(this.isObject(t)?Object.keys(t):[]).forEach(function(n){this.isUndefined(t[n])||(e[n]=t[n])}.bind(this))},this),e},defaults:function(e){return this.each(ue.call(arguments,1),function(t){(this.isObject(t)?Object.keys(t):[]).forEach(function(n){this.isUndefined(e[n])&&(e[n]=t[n])}.bind(this))},this),e},compose:function(){var e=ue.call(arguments);return function(){for(var t=ue.call(arguments),n=e.length-1;n>=0;n--)t=[e[n].apply(this,t)];return t[0]}},each:function(e,t,n){if(e){if(rt&&e.forEach&&e.forEach===rt)e.forEach(t,n);else if(e.length===e.length+0){var r=void 0,u=void 0;for(r=0,u=e.length;r<u;r++)if(r in e&&t.call(n,e[r],r)===this.BREAK)return}else for(var c in e)if(t.call(n,e[c],c)===this.BREAK)return}},defer:function(e){setTimeout(e,0)},debounce:function(e,t,n){var r=void 0;return function(){var u=this,c=arguments,m=n||!r;clearTimeout(r),r=setTimeout(function(){r=null,n||e.apply(u,c)},t),m&&e.apply(u,c)}},toArray:function(e){return e.toArray?e.toArray():ue.call(e)},isUndefined:function(e){return e===void 0},isNull:function(e){return e===null},isNaN:(function(e){function t(n){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t})(function(e){return isNaN(e)}),isArray:Array.isArray||function(e){return e.constructor===Array},isObject:function(e){return e===Object(e)},isNumber:function(e){return e===e+0},isString:function(e){return e===e+""},isBoolean:function(e){return e===!1||e===!0},isFunction:function(e){return Object.prototype.toString.call(e)==="[object Function]"}},Vt=[{litmus:f.isString,conversions:{THREE_CHAR_HEX:{read:function(e){var t=e.match(/^#([A-F0-9])([A-F0-9])([A-F0-9])$/i);return t!==null&&{space:"HEX",hex:parseInt("0x"+t[1].toString()+t[1].toString()+t[2].toString()+t[2].toString()+t[3].toString()+t[3].toString(),0)}},write:s},SIX_CHAR_HEX:{read:function(e){var t=e.match(/^#([A-F0-9]{6})$/i);return t!==null&&{space:"HEX",hex:parseInt("0x"+t[1].toString(),0)}},write:s},CSS_RGB:{read:function(e){var t=e.match(/^rgb\(\s*(.+)\s*,\s*(.+)\s*,\s*(.+)\s*\)/);return t!==null&&{space:"RGB",r:parseFloat(t[1]),g:parseFloat(t[2]),b:parseFloat(t[3])}},write:s},CSS_RGBA:{read:function(e){var t=e.match(/^rgba\(\s*(.+)\s*,\s*(.+)\s*,\s*(.+)\s*,\s*(.+)\s*\)/);return t!==null&&{space:"RGB",r:parseFloat(t[1]),g:parseFloat(t[2]),b:parseFloat(t[3]),a:parseFloat(t[4])}},write:s}}},{litmus:f.isNumber,conversions:{HEX:{read:function(e){return{space:"HEX",hex:e,conversionName:"HEX"}},write:function(e){return e.hex}}}},{litmus:f.isArray,conversions:{RGB_ARRAY:{read:function(e){return e.length===3&&{space:"RGB",r:e[0],g:e[1],b:e[2]}},write:function(e){return[e.r,e.g,e.b]}},RGBA_ARRAY:{read:function(e){return e.length===4&&{space:"RGB",r:e[0],g:e[1],b:e[2],a:e[3]}},write:function(e){return[e.r,e.g,e.b,e.a]}}}},{litmus:f.isObject,conversions:{RGBA_OBJ:{read:function(e){return!!(f.isNumber(e.r)&&f.isNumber(e.g)&&f.isNumber(e.b)&&f.isNumber(e.a))&&{space:"RGB",r:e.r,g:e.g,b:e.b,a:e.a}},write:function(e){return{r:e.r,g:e.g,b:e.b,a:e.a}}},RGB_OBJ:{read:function(e){return!!(f.isNumber(e.r)&&f.isNumber(e.g)&&f.isNumber(e.b))&&{space:"RGB",r:e.r,g:e.g,b:e.b}},write:function(e){return{r:e.r,g:e.g,b:e.b}}},HSVA_OBJ:{read:function(e){return!!(f.isNumber(e.h)&&f.isNumber(e.s)&&f.isNumber(e.v)&&f.isNumber(e.a))&&{space:"HSV",h:e.h,s:e.s,v:e.v,a:e.a}},write:function(e){return{h:e.h,s:e.s,v:e.v,a:e.a}}},HSV_OBJ:{read:function(e){return!!(f.isNumber(e.h)&&f.isNumber(e.s)&&f.isNumber(e.v))&&{space:"HSV",h:e.h,s:e.s,v:e.v}},write:function(e){return{h:e.h,s:e.s,v:e.v}}}}}],ce=void 0,Ee=void 0,ye=function(){Ee=!1;var e=arguments.length>1?f.toArray(arguments):arguments[0];return f.each(Vt,function(t){if(t.litmus(e))return f.each(t.conversions,function(n,r){if(ce=n.read(e),Ee===!1&&ce!==!1)return Ee=ce,ce.conversionName=r,ce.conversion=n,f.BREAK}),f.BREAK}),Ee},at=void 0,de={hsv_to_rgb:function(e,t,n){var r=Math.floor(e/60)%6,u=e/60-Math.floor(e/60),c=n*(1-t),m=n*(1-u*t),b=n*(1-(1-u)*t),E=[[n,b,c],[m,n,c],[c,n,b],[c,m,n],[b,c,n],[n,c,m]][r];return{r:255*E[0],g:255*E[1],b:255*E[2]}},rgb_to_hsv:function(e,t,n){var r=Math.min(e,t,n),u=Math.max(e,t,n),c=u-r,m=void 0,b=void 0;return u===0?{h:NaN,s:0,v:0}:(b=c/u,m=e===u?(t-n)/c:t===u?2+(n-e)/c:4+(e-t)/c,(m/=6)<0&&(m+=1),{h:360*m,s:b,v:u/255})},rgb_to_hex:function(e,t,n){var r=this.hex_with_component(0,2,e);return r=this.hex_with_component(r,1,t),r=this.hex_with_component(r,0,n)},component_from_hex:function(e,t){return e>>8*t&255},hex_with_component:function(e,t,n){return n<<(at=8*t)|e&~(255<<at)}},Yt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},H=function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")},z=(function(){function e(t,n){for(var r=0;r<n.length;r++){var u=n[r];u.enumerable=u.enumerable||!1,u.configurable=!0,"value"in u&&(u.writable=!0),Object.defineProperty(t,u.key,u)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}})(),W=function e(t,n,r){t===null&&(t=Function.prototype);var u=Object.getOwnPropertyDescriptor(t,n);if(u===void 0){var c=Object.getPrototypeOf(t);return c===null?void 0:e(c,n,r)}if("value"in u)return u.value;var m=u.get;if(m!==void 0)return m.call(r)},K=function(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)},J=function(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||typeof t!="object"&&typeof t!="function"?e:t},B=(function(){function e(){if(H(this,e),this.__state=ye.apply(this,arguments),this.__state===!1)throw new Error("Failed to interpret color arguments");this.__state.a=this.__state.a||1}return z(e,[{key:"toString",value:function(){return s(this)}},{key:"toHexString",value:function(){return s(this,!0)}},{key:"toOriginal",value:function(){return this.__state.conversion.write(this)}}]),e})();B.recalculateRGB=function(e,t,n){if(e.__state.space==="HEX")e.__state[t]=de.component_from_hex(e.__state.hex,n);else{if(e.__state.space!=="HSV")throw new Error("Corrupted color state");f.extend(e.__state,de.hsv_to_rgb(e.__state.h,e.__state.s,e.__state.v))}},B.recalculateHSV=function(e){var t=de.rgb_to_hsv(e.r,e.g,e.b);f.extend(e.__state,{s:t.s,v:t.v}),f.isNaN(t.h)?f.isUndefined(e.__state.h)&&(e.__state.h=0):e.__state.h=t.h},B.COMPONENTS=["r","g","b","h","s","v","hex","a"],a(B.prototype,"r",2),a(B.prototype,"g",1),a(B.prototype,"b",0),d(B.prototype,"h"),d(B.prototype,"s"),d(B.prototype,"v"),Object.defineProperty(B.prototype,"a",{get:function(){return this.__state.a},set:function(e){this.__state.a=e}}),Object.defineProperty(B.prototype,"hex",{get:function(){return!this.__state.space!=="HEX"&&(this.__state.hex=de.rgb_to_hex(this.r,this.g,this.b)),this.__state.hex},set:function(e){this.__state.space="HEX",this.__state.hex=e}});var q=(function(){function e(t,n){H(this,e),this.initialValue=t[n],this.domElement=document.createElement("div"),this.object=t,this.property=n,this.__onChange=void 0,this.__onFinishChange=void 0}return z(e,[{key:"onChange",value:function(t){return this.__onChange=t,this}},{key:"onFinishChange",value:function(t){return this.__onFinishChange=t,this}},{key:"setValue",value:function(t){return this.object[this.property]=t,this.__onChange&&this.__onChange.call(this,t),this.updateDisplay(),this}},{key:"getValue",value:function(){return this.object[this.property]}},{key:"updateDisplay",value:function(){return this}},{key:"isModified",value:function(){return this.initialValue!==this.getValue()}}]),e})(),jt={HTMLEvents:["change"],MouseEvents:["click","mousemove","mousedown","mouseup","mouseover"],KeyboardEvents:["keydown"]},st={};f.each(jt,function(e,t){f.each(e,function(n){st[n]=t})});var Wt=/(\d+(\.\d+)?)px/,l={makeSelectable:function(e,t){e!==void 0&&e.style!==void 0&&(e.onselectstart=t?function(){return!1}:function(){},e.style.MozUserSelect=t?"auto":"none",e.style.KhtmlUserSelect=t?"auto":"none",e.unselectable=t?"on":"off")},makeFullscreen:function(e,t,n){var r=n,u=t;f.isUndefined(u)&&(u=!0),f.isUndefined(r)&&(r=!0),e.style.position="absolute",u&&(e.style.left=0,e.style.right=0),r&&(e.style.top=0,e.style.bottom=0)},fakeEvent:function(e,t,n,r){var u=n||{},c=st[t];if(!c)throw new Error("Event type "+t+" not supported.");var m=document.createEvent(c);switch(c){case"MouseEvents":var b=u.x||u.clientX||0,E=u.y||u.clientY||0;m.initMouseEvent(t,u.bubbles||!1,u.cancelable||!0,window,u.clickCount||1,0,0,b,E,!1,!1,!1,!1,0,null);break;case"KeyboardEvents":var v=m.initKeyboardEvent||m.initKeyEvent;f.defaults(u,{cancelable:!0,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,keyCode:void 0,charCode:void 0}),v(t,u.bubbles||!1,u.cancelable,window,u.ctrlKey,u.altKey,u.shiftKey,u.metaKey,u.keyCode,u.charCode);break;default:m.initEvent(t,u.bubbles||!1,u.cancelable||!0)}f.defaults(m,r),e.dispatchEvent(m)},bind:function(e,t,n,r){var u=r||!1;return e.addEventListener?e.addEventListener(t,n,u):e.attachEvent&&e.attachEvent("on"+t,n),l},unbind:function(e,t,n,r){var u=r||!1;return e.removeEventListener?e.removeEventListener(t,n,u):e.detachEvent&&e.detachEvent("on"+t,n),l},addClass:function(e,t){if(e.className===void 0)e.className=t;else if(e.className!==t){var n=e.className.split(/ +/);n.indexOf(t)===-1&&(n.push(t),e.className=n.join(" ").replace(/^\s+/,"").replace(/\s+$/,""))}return l},removeClass:function(e,t){if(t)if(e.className===t)e.removeAttribute("class");else{var n=e.className.split(/ +/),r=n.indexOf(t);r!==-1&&(n.splice(r,1),e.className=n.join(" "))}else e.className=void 0;return l},hasClass:function(e,t){return new RegExp("(?:^|\\s+)"+t+"(?:\\s+|$)").test(e.className)||!1},getWidth:function(e){var t=getComputedStyle(e);return h(t["border-left-width"])+h(t["border-right-width"])+h(t["padding-left"])+h(t["padding-right"])+h(t.width)},getHeight:function(e){var t=getComputedStyle(e);return h(t["border-top-width"])+h(t["border-bottom-width"])+h(t["padding-top"])+h(t["padding-bottom"])+h(t.height)},getOffset:function(e){var t=e,n={left:0,top:0};if(t.offsetParent)do n.left+=t.offsetLeft,n.top+=t.offsetTop,t=t.offsetParent;while(t);return n},isActive:function(e){return e===document.activeElement&&(e.type||e.href)}},He=(function(e){function t(n,r){H(this,t);var u=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r)),c=u;return u.__prev=u.getValue(),u.__checkbox=document.createElement("input"),u.__checkbox.setAttribute("type","checkbox"),l.bind(u.__checkbox,"change",function(){c.setValue(!c.__prev)},!1),u.domElement.appendChild(u.__checkbox),u.updateDisplay(),u}return K(t,q),z(t,[{key:"setValue",value:function(n){var r=W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"setValue",this).call(this,n);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),this.__prev=this.getValue(),r}},{key:"updateDisplay",value:function(){return this.getValue()===!0?(this.__checkbox.setAttribute("checked","checked"),this.__checkbox.checked=!0,this.__prev=!0):(this.__checkbox.checked=!1,this.__prev=!1),W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"updateDisplay",this).call(this)}}]),t})(),lt=(function(e){function t(n,r,u){H(this,t);var c=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r)),m=u,b=c;if(c.__select=document.createElement("select"),f.isArray(m)){var E={};f.each(m,function(v){E[v]=v}),m=E}return f.each(m,function(v,R){var w=document.createElement("option");w.innerHTML=R,w.setAttribute("value",v),b.__select.appendChild(w)}),c.updateDisplay(),l.bind(c.__select,"change",function(){var v=this.options[this.selectedIndex].value;b.setValue(v)}),c.domElement.appendChild(c.__select),c}return K(t,q),z(t,[{key:"setValue",value:function(n){var r=W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"setValue",this).call(this,n);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),r}},{key:"updateDisplay",value:function(){return l.isActive(this.__select)?this:(this.__select.value=this.getValue(),W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"updateDisplay",this).call(this))}}]),t})(),ut=(function(e){function t(n,r){function u(){m.setValue(m.__input.value)}H(this,t);var c=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r)),m=c;return c.__input=document.createElement("input"),c.__input.setAttribute("type","text"),l.bind(c.__input,"keyup",u),l.bind(c.__input,"change",u),l.bind(c.__input,"blur",function(){m.__onFinishChange&&m.__onFinishChange.call(m,m.getValue())}),l.bind(c.__input,"keydown",function(b){b.keyCode===13&&this.blur()}),c.updateDisplay(),c.domElement.appendChild(c.__input),c}return K(t,q),z(t,[{key:"updateDisplay",value:function(){return l.isActive(this.__input)||(this.__input.value=this.getValue()),W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"updateDisplay",this).call(this)}}]),t})(),ze=(function(e){function t(n,r,u){H(this,t);var c=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r)),m=u||{};return c.__min=m.min,c.__max=m.max,c.__step=m.step,f.isUndefined(c.__step)?c.initialValue===0?c.__impliedStep=1:c.__impliedStep=Math.pow(10,Math.floor(Math.log(Math.abs(c.initialValue))/Math.LN10))/10:c.__impliedStep=c.__step,c.__precision=g(c.__impliedStep),c}return K(t,q),z(t,[{key:"setValue",value:function(n){var r=n;return this.__min!==void 0&&r<this.__min?r=this.__min:this.__max!==void 0&&r>this.__max&&(r=this.__max),this.__step!==void 0&&r%this.__step!=0&&(r=Math.round(r/this.__step)*this.__step),W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"setValue",this).call(this,r)}},{key:"min",value:function(n){return this.__min=n,this}},{key:"max",value:function(n){return this.__max=n,this}},{key:"step",value:function(n){return this.__step=n,this.__impliedStep=n,this.__precision=g(n),this}}]),t})(),fe=(function(e){function t(n,r,u){function c(){v.__onFinishChange&&v.__onFinishChange.call(v,v.getValue())}function m(w){var p=R-w.clientY;v.setValue(v.getValue()+p*v.__impliedStep),R=w.clientY}function b(){l.unbind(window,"mousemove",m),l.unbind(window,"mouseup",b),c()}H(this,t);var E=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r,u));E.__truncationSuspended=!1;var v=E,R=void 0;return E.__input=document.createElement("input"),E.__input.setAttribute("type","text"),l.bind(E.__input,"change",function(){var w=parseFloat(v.__input.value);f.isNaN(w)||v.setValue(w)}),l.bind(E.__input,"blur",function(){c()}),l.bind(E.__input,"mousedown",function(w){l.bind(window,"mousemove",m),l.bind(window,"mouseup",b),R=w.clientY}),l.bind(E.__input,"keydown",function(w){w.keyCode===13&&(v.__truncationSuspended=!0,this.blur(),v.__truncationSuspended=!1,c())}),E.updateDisplay(),E.domElement.appendChild(E.__input),E}return K(t,ze),z(t,[{key:"updateDisplay",value:function(){return this.__input.value=this.__truncationSuspended?this.getValue():x(this.getValue(),this.__precision),W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"updateDisplay",this).call(this)}}]),t})(),we=(function(e){function t(n,r,u,c,m){function b(A){A.preventDefault();var Q=p.__background.getBoundingClientRect();return p.setValue(y(A.clientX,Q.left,Q.right,p.__min,p.__max)),!1}function E(){l.unbind(window,"mousemove",b),l.unbind(window,"mouseup",E),p.__onFinishChange&&p.__onFinishChange.call(p,p.getValue())}function v(A){var Q=A.touches[0].clientX,O=p.__background.getBoundingClientRect();p.setValue(y(Q,O.left,O.right,p.__min,p.__max))}function R(){l.unbind(window,"touchmove",v),l.unbind(window,"touchend",R),p.__onFinishChange&&p.__onFinishChange.call(p,p.getValue())}H(this,t);var w=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r,{min:u,max:c,step:m})),p=w;return w.__background=document.createElement("div"),w.__foreground=document.createElement("div"),l.bind(w.__background,"mousedown",function(A){document.activeElement.blur(),l.bind(window,"mousemove",b),l.bind(window,"mouseup",E),b(A)}),l.bind(w.__background,"touchstart",function(A){A.touches.length===1&&(l.bind(window,"touchmove",v),l.bind(window,"touchend",R),v(A))}),l.addClass(w.__background,"slider"),l.addClass(w.__foreground,"slider-fg"),w.updateDisplay(),w.__background.appendChild(w.__foreground),w.domElement.appendChild(w.__background),w}return K(t,ze),z(t,[{key:"updateDisplay",value:function(){var n=(this.getValue()-this.__min)/(this.__max-this.__min);return this.__foreground.style.width=100*n+"%",W(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"updateDisplay",this).call(this)}}]),t})(),Ge=(function(e){function t(n,r,u){H(this,t);var c=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r)),m=c;return c.__button=document.createElement("div"),c.__button.innerHTML=u===void 0?"Fire":u,l.bind(c.__button,"click",function(b){return b.preventDefault(),m.fire(),!1}),l.addClass(c.__button,"button"),c.domElement.appendChild(c.__button),c}return K(t,q),z(t,[{key:"fire",value:function(){this.__onChange&&this.__onChange.call(this),this.getValue().call(this.object),this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue())}}]),t})(),Te=(function(e){function t(n,r){function u(O){R(O),l.bind(window,"mousemove",R),l.bind(window,"touchmove",R),l.bind(window,"mouseup",m),l.bind(window,"touchend",m)}function c(O){w(O),l.bind(window,"mousemove",w),l.bind(window,"touchmove",w),l.bind(window,"mouseup",b),l.bind(window,"touchend",b)}function m(){l.unbind(window,"mousemove",R),l.unbind(window,"touchmove",R),l.unbind(window,"mouseup",m),l.unbind(window,"touchend",m),v()}function b(){l.unbind(window,"mousemove",w),l.unbind(window,"touchmove",w),l.unbind(window,"mouseup",b),l.unbind(window,"touchend",b),v()}function E(){var O=ye(this.value);O!==!1?(A.__color.__state=O,A.setValue(A.__color.toOriginal())):this.value=A.__color.toString()}function v(){A.__onFinishChange&&A.__onFinishChange.call(A,A.__color.toOriginal())}function R(O){O.type.indexOf("touch")===-1&&O.preventDefault();var Y=A.__saturation_field.getBoundingClientRect(),Z=O.touches&&O.touches[0]||O,ti=Z.clientX,ii=Z.clientY,pe=(ti-Y.left)/(Y.right-Y.left),_e=1-(ii-Y.top)/(Y.bottom-Y.top);return _e>1?_e=1:_e<0&&(_e=0),pe>1?pe=1:pe<0&&(pe=0),A.__color.v=_e,A.__color.s=pe,A.setValue(A.__color.toOriginal()),!1}function w(O){O.type.indexOf("touch")===-1&&O.preventDefault();var Y=A.__hue_field.getBoundingClientRect(),Z=1-((O.touches&&O.touches[0]||O).clientY-Y.top)/(Y.bottom-Y.top);return Z>1?Z=1:Z<0&&(Z=0),A.__color.h=360*Z,A.setValue(A.__color.toOriginal()),!1}H(this,t);var p=J(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,n,r));p.__color=new B(p.getValue()),p.__temp=new B(0);var A=p;p.domElement=document.createElement("div"),l.makeSelectable(p.domElement,!1),p.__selector=document.createElement("div"),p.__selector.className="selector",p.__saturation_field=document.createElement("div"),p.__saturation_field.className="saturation-field",p.__field_knob=document.createElement("div"),p.__field_knob.className="field-knob",p.__field_knob_border="2px solid ",p.__hue_knob=document.createElement("div"),p.__hue_knob.className="hue-knob",p.__hue_field=document.createElement("div"),p.__hue_field.className="hue-field",p.__input=document.createElement("input"),p.__input.type="text",p.__input_textShadow="0 1px 1px ",l.bind(p.__input,"keydown",function(O){O.keyCode===13&&E.call(this)}),l.bind(p.__input,"blur",E),l.bind(p.__selector,"mousedown",function(){l.addClass(this,"drag").bind(window,"mouseup",function(){l.removeClass(A.__selector,"drag")})}),l.bind(p.__selector,"touchstart",function(){l.addClass(this,"drag").bind(window,"touchend",function(){l.removeClass(A.__selector,"drag")})});var Q=document.createElement("div");return f.extend(p.__selector.style,{width:"122px",height:"102px",padding:"3px",backgroundColor:"#222",boxShadow:"0px 1px 3px rgba(0,0,0,0.3)"}),f.extend(p.__field_knob.style,{position:"absolute",width:"12px",height:"12px",border:p.__field_knob_border+(p.__color.v<.5?"#fff":"#000"),boxShadow:"0px 1px 3px rgba(0,0,0,0.5)",borderRadius:"12px",zIndex:1}),f.extend(p.__hue_knob.style,{position:"absolute",width:"15px",height:"2px",borderRight:"4px solid #fff",zIndex:1}),f.extend(p.__saturation_field.style,{width:"100px",height:"100px",border:"1px solid #555",marginRight:"3px",display:"inline-block",cursor:"pointer"}),f.extend(Q.style,{width:"100%",height:"100%",background:"none"}),T(Q,"top","rgba(0,0,0,0)","#000"),f.extend(p.__hue_field.style,{width:"15px",height:"100px",border:"1px solid #555",cursor:"ns-resize",position:"absolute",top:"3px",right:"3px"}),I(p.__hue_field),f.extend(p.__input.style,{outline:"none",textAlign:"center",color:"#fff",border:0,fontWeight:"bold",textShadow:p.__input_textShadow+"rgba(0,0,0,0.7)"}),l.bind(p.__saturation_field,"mousedown",u),l.bind(p.__saturation_field,"touchstart",u),l.bind(p.__field_knob,"mousedown",u),l.bind(p.__field_knob,"touchstart",u),l.bind(p.__hue_field,"mousedown",c),l.bind(p.__hue_field,"touchstart",c),p.__saturation_field.appendChild(Q),p.__selector.appendChild(p.__field_knob),p.__selector.appendChild(p.__saturation_field),p.__selector.appendChild(p.__hue_field),p.__hue_field.appendChild(p.__hue_knob),p.domElement.appendChild(p.__input),p.domElement.appendChild(p.__selector),p.updateDisplay(),p}return K(t,q),z(t,[{key:"updateDisplay",value:function(){var n=ye(this.getValue());if(n!==!1){var r=!1;f.each(B.COMPONENTS,function(m){if(!f.isUndefined(n[m])&&!f.isUndefined(this.__color.__state[m])&&n[m]!==this.__color.__state[m])return r=!0,{}},this),r&&f.extend(this.__color.__state,n)}f.extend(this.__temp.__state,this.__color.__state),this.__temp.a=1;var u=this.__color.v<.5||this.__color.s>.5?255:0,c=255-u;f.extend(this.__field_knob.style,{marginLeft:100*this.__color.s-7+"px",marginTop:100*(1-this.__color.v)-7+"px",backgroundColor:this.__temp.toHexString(),border:this.__field_knob_border+"rgb("+u+","+u+","+u+")"}),this.__hue_knob.style.marginTop=100*(1-this.__color.h/360)+"px",this.__temp.s=1,this.__temp.v=1,T(this.__saturation_field,"left","#fff",this.__temp.toHexString()),this.__input.value=this.__color.toString(),f.extend(this.__input.style,{backgroundColor:this.__color.toHexString(),color:"rgb("+u+","+u+","+u+")",textShadow:this.__input_textShadow+"rgba("+c+","+c+","+c+",.7)"})}}]),t})(),Kt=["-moz-","-o-","-webkit-","-ms-",""],Jt={load:function(e,t){var n=t||document,r=n.createElement("link");r.type="text/css",r.rel="stylesheet",r.href=e,n.getElementsByTagName("head")[0].appendChild(r)},inject:function(e,t){var n=t||document,r=document.createElement("style");r.type="text/css",r.innerHTML=e;var u=n.getElementsByTagName("head")[0];try{u.appendChild(r)}catch{}}},qt=function(e,t){var n=e[t];return f.isArray(arguments[2])||f.isObject(arguments[2])?new lt(e,t,arguments[2]):f.isNumber(n)?f.isNumber(arguments[2])&&f.isNumber(arguments[3])?f.isNumber(arguments[4])?new we(e,t,arguments[2],arguments[3],arguments[4]):new we(e,t,arguments[2],arguments[3]):f.isNumber(arguments[4])?new fe(e,t,{min:arguments[2],max:arguments[3],step:arguments[4]}):new fe(e,t,{min:arguments[2],max:arguments[3]}):f.isString(n)?new ut(e,t):f.isFunction(n)?new Ge(e,t,""):f.isBoolean(n)?new He(e,t):null},Qt=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.oRequestAnimationFrame||window.msRequestAnimationFrame||function(e){setTimeout(e,1e3/60)},Zt=(function(){function e(){H(this,e),this.backgroundElement=document.createElement("div"),f.extend(this.backgroundElement.style,{backgroundColor:"rgba(0,0,0,0.8)",top:0,left:0,display:"none",zIndex:"1000",opacity:0,WebkitTransition:"opacity 0.2s linear",transition:"opacity 0.2s linear"}),l.makeFullscreen(this.backgroundElement),this.backgroundElement.style.position="fixed",this.domElement=document.createElement("div"),f.extend(this.domElement.style,{position:"fixed",display:"none",zIndex:"1001",opacity:0,WebkitTransition:"-webkit-transform 0.2s ease-out, opacity 0.2s linear",transition:"transform 0.2s ease-out, opacity 0.2s linear"}),document.body.appendChild(this.backgroundElement),document.body.appendChild(this.domElement);var t=this;l.bind(this.backgroundElement,"click",function(){t.hide()})}return z(e,[{key:"show",value:function(){var t=this;this.backgroundElement.style.display="block",this.domElement.style.display="block",this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)",this.layout(),f.defer(function(){t.backgroundElement.style.opacity=1,t.domElement.style.opacity=1,t.domElement.style.webkitTransform="scale(1)"})}},{key:"hide",value:function(){var t=this,n=function r(){t.domElement.style.display="none",t.backgroundElement.style.display="none",l.unbind(t.domElement,"webkitTransitionEnd",r),l.unbind(t.domElement,"transitionend",r),l.unbind(t.domElement,"oTransitionEnd",r)};l.bind(this.domElement,"webkitTransitionEnd",n),l.bind(this.domElement,"transitionend",n),l.bind(this.domElement,"oTransitionEnd",n),this.backgroundElement.style.opacity=0,this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)"}},{key:"layout",value:function(){this.domElement.style.left=window.innerWidth/2-l.getWidth(this.domElement)/2+"px",this.domElement.style.top=window.innerHeight/2-l.getHeight(this.domElement)/2+"px"}}]),e})(),$t=(function(e){if(e&&typeof window<"u"){var t=document.createElement("style");return t.setAttribute("type","text/css"),t.innerHTML=e,document.head.appendChild(t),e}})(`.dg ul{list-style:none;margin:0;padding:0;width:100%;clear:both}.dg.ac{position:fixed;top:0;left:0;right:0;height:0;z-index:0}.dg:not(.ac) .main{overflow:hidden}.dg.main{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear}.dg.main.taller-than-window{overflow-y:auto}.dg.main.taller-than-window .close-button{opacity:1;margin-top:-1px;border-top:1px solid #2c2c2c}.dg.main ul.closed .close-button{opacity:1 !important}.dg.main:hover .close-button,.dg.main .close-button.drag{opacity:1}.dg.main .close-button{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear;border:0;line-height:19px;height:20px;cursor:pointer;text-align:center;background-color:#000}.dg.main .close-button.close-top{position:relative}.dg.main .close-button.close-bottom{position:absolute}.dg.main .close-button:hover{background-color:#111}.dg.a{float:right;margin-right:15px;overflow-y:visible}.dg.a.has-save>ul.close-top{margin-top:0}.dg.a.has-save>ul.close-bottom{margin-top:27px}.dg.a.has-save>ul.closed{margin-top:0}.dg.a .save-row{top:0;z-index:1002}.dg.a .save-row.close-top{position:relative}.dg.a .save-row.close-bottom{position:fixed}.dg li{-webkit-transition:height .1s ease-out;-o-transition:height .1s ease-out;-moz-transition:height .1s ease-out;transition:height .1s ease-out;-webkit-transition:overflow .1s linear;-o-transition:overflow .1s linear;-moz-transition:overflow .1s linear;transition:overflow .1s linear}.dg li:not(.folder){cursor:auto;height:27px;line-height:27px;padding:0 4px 0 5px}.dg li.folder{padding:0;border-left:4px solid rgba(0,0,0,0)}.dg li.title{cursor:pointer;margin-left:-4px}.dg .closed li:not(.title),.dg .closed ul li,.dg .closed ul li>*{height:0;overflow:hidden;border:0}.dg .cr{clear:both;padding-left:3px;height:27px;overflow:hidden}.dg .property-name{cursor:default;float:left;clear:left;width:40%;overflow:hidden;text-overflow:ellipsis}.dg .c{float:left;width:60%;position:relative}.dg .c input[type=text]{border:0;margin-top:4px;padding:3px;width:100%;float:right}.dg .has-slider input[type=text]{width:30%;margin-left:0}.dg .slider{float:left;width:66%;margin-left:-5px;margin-right:0;height:19px;margin-top:4px}.dg .slider-fg{height:100%}.dg .c input[type=checkbox]{margin-top:7px}.dg .c select{margin-top:5px}.dg .cr.function,.dg .cr.function .property-name,.dg .cr.function *,.dg .cr.boolean,.dg .cr.boolean *{cursor:pointer}.dg .cr.color{overflow:visible}.dg .selector{display:none;position:absolute;margin-left:-9px;margin-top:23px;z-index:10}.dg .c:hover .selector,.dg .selector.drag{display:block}.dg li.save-row{padding:0}.dg li.save-row .button{display:inline-block;padding:0px 6px}.dg.dialogue{background-color:#222;width:460px;padding:15px;font-size:13px;line-height:15px}#dg-new-constructor{padding:10px;color:#222;font-family:Monaco, monospace;font-size:10px;border:0;resize:none;box-shadow:inset 1px 1px 1px #888;word-wrap:break-word;margin:12px 0;display:block;width:440px;overflow-y:scroll;height:100px;position:relative}#dg-local-explain{display:none;font-size:11px;line-height:17px;border-radius:3px;background-color:#333;padding:8px;margin-top:10px}#dg-local-explain code{font-size:10px}#dat-gui-save-locally{display:none}.dg{color:#eee;font:11px 'Lucida Grande', sans-serif;text-shadow:0 -1px 0 #111}.dg.main::-webkit-scrollbar{width:5px;background:#1a1a1a}.dg.main::-webkit-scrollbar-corner{height:0;display:none}.dg.main::-webkit-scrollbar-thumb{border-radius:5px;background:#676767}.dg li:not(.folder){background:#1a1a1a;border-bottom:1px solid #2c2c2c}.dg li.save-row{line-height:25px;background:#dad5cb;border:0}.dg li.save-row select{margin-left:5px;width:108px}.dg li.save-row .button{margin-left:5px;margin-top:1px;border-radius:2px;font-size:9px;line-height:7px;padding:4px 4px 5px 4px;background:#c5bdad;color:#fff;text-shadow:0 1px 0 #b0a58f;box-shadow:0 -1px 0 #b0a58f;cursor:pointer}.dg li.save-row .button.gears{background:#c5bdad url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAANCAYAAAB/9ZQ7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAQJJREFUeNpiYKAU/P//PwGIC/ApCABiBSAW+I8AClAcgKxQ4T9hoMAEUrxx2QSGN6+egDX+/vWT4e7N82AMYoPAx/evwWoYoSYbACX2s7KxCxzcsezDh3evFoDEBYTEEqycggWAzA9AuUSQQgeYPa9fPv6/YWm/Acx5IPb7ty/fw+QZblw67vDs8R0YHyQhgObx+yAJkBqmG5dPPDh1aPOGR/eugW0G4vlIoTIfyFcA+QekhhHJhPdQxbiAIguMBTQZrPD7108M6roWYDFQiIAAv6Aow/1bFwXgis+f2LUAynwoIaNcz8XNx3Dl7MEJUDGQpx9gtQ8YCueB+D26OECAAQDadt7e46D42QAAAABJRU5ErkJggg==) 2px 1px no-repeat;height:7px;width:8px}.dg li.save-row .button:hover{background-color:#bab19e;box-shadow:0 -1px 0 #b0a58f}.dg li.folder{border-bottom:0}.dg li.title{padding-left:16px;background:#000 url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlI+hKgFxoCgAOw==) 6px 10px no-repeat;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.2)}.dg .closed li.title{background-image:url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlGIWqMCbWAEAOw==)}.dg .cr.boolean{border-left:3px solid #806787}.dg .cr.color{border-left:3px solid}.dg .cr.function{border-left:3px solid #e61d5f}.dg .cr.number{border-left:3px solid #2FA1D6}.dg .cr.number input[type=text]{color:#2FA1D6}.dg .cr.string{border-left:3px solid #1ed36f}.dg .cr.string input[type=text]{color:#1ed36f}.dg .cr.function:hover,.dg .cr.boolean:hover{background:#111}.dg .c input[type=text]{background:#303030;outline:none}.dg .c input[type=text]:hover{background:#3c3c3c}.dg .c input[type=text]:focus{background:#494949;color:#fff}.dg .c .slider{background:#303030;cursor:ew-resize}.dg .c .slider-fg{background:#2FA1D6;max-width:100%}.dg .c .slider:hover{background:#3c3c3c}.dg .c .slider:hover .slider-fg{background:#44abda}
`);Jt.inject($t);var he="Default",me=(function(){try{return!!window.localStorage}catch{return!1}})(),Se=void 0,ct=!0,re=void 0,Xe=!1,dt=[],C=function e(t){var n=this,r=t||{};this.domElement=document.createElement("div"),this.__ul=document.createElement("ul"),this.domElement.appendChild(this.__ul),l.addClass(this.domElement,"dg"),this.__folders={},this.__controllers=[],this.__rememberedObjects=[],this.__rememberedObjectIndecesToControllers=[],this.__listening=[],r=f.defaults(r,{closeOnTop:!1,autoPlace:!0,width:e.DEFAULT_WIDTH}),r=f.defaults(r,{resizable:r.autoPlace,hideable:r.autoPlace}),f.isUndefined(r.load)?r.load={preset:he}:r.preset&&(r.load.preset=r.preset),f.isUndefined(r.parent)&&r.hideable&&dt.push(this),r.resizable=f.isUndefined(r.parent)&&r.resizable,r.autoPlace&&f.isUndefined(r.scrollable)&&(r.scrollable=!0);var u=me&&localStorage.getItem(oe(this,"isLocal"))==="true",c=void 0,m=void 0;if(Object.defineProperties(this,{parent:{get:function(){return r.parent}},scrollable:{get:function(){return r.scrollable}},autoPlace:{get:function(){return r.autoPlace}},closeOnTop:{get:function(){return r.closeOnTop}},preset:{get:function(){return n.parent?n.getRoot().preset:r.load.preset},set:function(v){n.parent?n.getRoot().preset=v:r.load.preset=v,Xt(this),n.revert()}},width:{get:function(){return r.width},set:function(v){r.width=v,Me(n,v)}},name:{get:function(){return r.name},set:function(v){r.name=v,m&&(m.innerHTML=r.name)}},closed:{get:function(){return r.closed},set:function(v){r.closed=v,r.closed?l.addClass(n.__ul,e.CLASS_CLOSED):l.removeClass(n.__ul,e.CLASS_CLOSED),this.onResize(),n.__closeButton&&(n.__closeButton.innerHTML=v?e.TEXT_OPEN:e.TEXT_CLOSED)}},load:{get:function(){return r.load}},useLocalStorage:{get:function(){return u},set:function(v){me&&(u=v,v?l.bind(window,"unload",c):l.unbind(window,"unload",c),localStorage.setItem(oe(n,"isLocal"),v))}}}),f.isUndefined(r.parent)){if(r.closed=!1,l.addClass(this.domElement,e.CLASS_MAIN),l.makeSelectable(this.domElement,!1),me&&u){n.useLocalStorage=!0;var b=localStorage.getItem(oe(this,"gui"));b&&(r.load=JSON.parse(b))}this.__closeButton=document.createElement("div"),this.__closeButton.innerHTML=e.TEXT_CLOSED,l.addClass(this.__closeButton,e.CLASS_CLOSE_BUTTON),r.closeOnTop?(l.addClass(this.__closeButton,e.CLASS_CLOSE_TOP),this.domElement.insertBefore(this.__closeButton,this.domElement.childNodes[0])):(l.addClass(this.__closeButton,e.CLASS_CLOSE_BOTTOM),this.domElement.appendChild(this.__closeButton)),l.bind(this.__closeButton,"click",function(){n.closed=!n.closed})}else{r.closed===void 0&&(r.closed=!0);var E=document.createTextNode(r.name);l.addClass(E,"controller-name"),m=M(n,E),l.addClass(this.__ul,e.CLASS_CLOSED),l.addClass(m,"title"),l.bind(m,"click",function(v){return v.preventDefault(),n.closed=!n.closed,!1}),r.closed||(this.closed=!1)}r.autoPlace&&(f.isUndefined(r.parent)&&(ct&&(re=document.createElement("div"),l.addClass(re,"dg"),l.addClass(re,e.CLASS_AUTO_PLACE_CONTAINER),document.body.appendChild(re),ct=!1),re.appendChild(this.domElement),l.addClass(this.domElement,e.CLASS_AUTO_PLACE)),this.parent||Me(n,r.width)),this.__resizeHandler=function(){n.onResizeDebounced()},l.bind(window,"resize",this.__resizeHandler),l.bind(this.__ul,"webkitTransitionEnd",this.__resizeHandler),l.bind(this.__ul,"transitionend",this.__resizeHandler),l.bind(this.__ul,"oTransitionEnd",this.__resizeHandler),this.onResize(),r.resizable&&Gt(this),c=function(){me&&localStorage.getItem(oe(n,"isLocal"))==="true"&&localStorage.setItem(oe(n,"gui"),JSON.stringify(n.getSaveObject()))},this.saveToLocalStorageIfPossible=c,r.parent||(function(){var v=n.getRoot();v.width+=1,f.defer(function(){v.width-=1})})()};C.toggleHide=function(){Xe=!Xe,f.each(dt,function(e){e.domElement.style.display=Xe?"none":""})},C.CLASS_AUTO_PLACE="a",C.CLASS_AUTO_PLACE_CONTAINER="ac",C.CLASS_MAIN="main",C.CLASS_CONTROLLER_ROW="cr",C.CLASS_TOO_TALL="taller-than-window",C.CLASS_CLOSED="closed",C.CLASS_CLOSE_BUTTON="close-button",C.CLASS_CLOSE_TOP="close-top",C.CLASS_CLOSE_BOTTOM="close-bottom",C.CLASS_DRAG="drag",C.DEFAULT_WIDTH=245,C.TEXT_CLOSED="Close Controls",C.TEXT_OPEN="Open Controls",C._keydownHandler=function(e){document.activeElement.type==="text"||e.which!==72&&e.keyCode!==72||C.toggleHide()},l.bind(window,"keydown",C._keydownHandler,!1),f.extend(C.prototype,{add:function(e,t){return le(this,e,t,{factoryArgs:Array.prototype.slice.call(arguments,2)})},addColor:function(e,t){return le(this,e,t,{color:!0})},remove:function(e){this.__ul.removeChild(e.__li),this.__controllers.splice(this.__controllers.indexOf(e),1);var t=this;f.defer(function(){t.onResize()})},destroy:function(){if(this.parent)throw new Error("Only the root GUI should be removed with .destroy(). For subfolders, use gui.removeFolder(folder) instead.");this.autoPlace&&re.removeChild(this.domElement);var e=this;f.each(this.__folders,function(t){e.removeFolder(t)}),l.unbind(window,"keydown",C._keydownHandler,!1),se(this)},addFolder:function(e){if(this.__folders[e]!==void 0)throw new Error('You already have a folder in this GUI by the name "'+e+'"');var t={name:e,parent:this};t.autoPlace=this.autoPlace,this.load&&this.load.folders&&this.load.folders[e]&&(t.closed=this.load.folders[e].closed,t.load=this.load.folders[e]);var n=new C(t);this.__folders[e]=n;var r=M(this,n.domElement);return l.addClass(r,"folder"),n},removeFolder:function(e){this.__ul.removeChild(e.domElement.parentElement),delete this.__folders[e.name],this.load&&this.load.folders&&this.load.folders[e.name]&&delete this.load.folders[e.name],se(e);var t=this;f.each(e.__folders,function(n){e.removeFolder(n)}),f.defer(function(){t.onResize()})},open:function(){this.closed=!1},close:function(){this.closed=!0},onResize:function(){var e=this.getRoot();if(e.scrollable){var t=l.getOffset(e.__ul).top,n=0;f.each(e.__ul.childNodes,function(r){e.autoPlace&&r===e.__save_row||(n+=l.getHeight(r))}),window.innerHeight-t-20<n?(l.addClass(e.domElement,C.CLASS_TOO_TALL),e.__ul.style.height=window.innerHeight-t-20+"px"):(l.removeClass(e.domElement,C.CLASS_TOO_TALL),e.__ul.style.height="auto")}e.__resize_handle&&f.defer(function(){e.__resize_handle.style.height=e.__ul.offsetHeight+"px"}),e.__closeButton&&(e.__closeButton.style.width=e.width+"px")},onResizeDebounced:f.debounce(function(){this.onResize()},50),remember:function(){if(f.isUndefined(Se)&&((Se=new Zt).domElement.innerHTML=`<div id="dg-save" class="dg dialogue">

  Here's the new load parameter for your <code>GUI</code>'s constructor:

  <textarea id="dg-new-constructor"></textarea>

  <div id="dg-save-locally">

    <input id="dg-local-storage" type="checkbox"/> Automatically save
    values to <code>localStorage</code> on exit.

    <div id="dg-local-explain">The values saved to <code>localStorage</code> will
      override those passed to <code>dat.GUI</code>'s constructor. This makes it
      easier to work incrementally, but <code>localStorage</code> is fragile,
      and your friends may not see the same values you do.

    </div>

  </div>

</div>`),this.parent)throw new Error("You can only call remember on a top level GUI.");var e=this;f.each(Array.prototype.slice.call(arguments),function(t){e.__rememberedObjects.length===0&&zt(e),e.__rememberedObjects.indexOf(t)===-1&&e.__rememberedObjects.push(t)}),this.autoPlace&&Me(this,this.width)},getRoot:function(){for(var e=this;e.parent;)e=e.parent;return e},getSaveObject:function(){var e=this.load;return e.closed=this.closed,this.__rememberedObjects.length>0&&(e.preset=this.preset,e.remembered||(e.remembered={}),e.remembered[this.preset]=xe(this)),e.folders={},f.each(this.__folders,function(t,n){e.folders[n]=t.getSaveObject()}),e},save:function(){this.load.remembered||(this.load.remembered={}),this.load.remembered[this.preset]=xe(this),Pe(this,!1),this.saveToLocalStorageIfPossible()},saveAs:function(e){this.load.remembered||(this.load.remembered={},this.load.remembered[he]=xe(this,!0)),this.load.remembered[e]=xe(this),this.preset=e,Ie(this,e,!0),this.saveToLocalStorageIfPossible()},revert:function(e){f.each(this.__controllers,function(t){this.getRoot().load.remembered?it(e||this.getRoot(),t):t.setValue(t.initialValue),t.__onFinishChange&&t.__onFinishChange.call(t,t.getValue())},this),f.each(this.__folders,function(t){t.revert(t)}),e||Pe(this.getRoot(),!1)},listen:function(e){var t=this.__listening.length===0;this.__listening.push(e),t&&ot(this.__listening)},updateDisplay:function(){f.each(this.__controllers,function(e){e.updateDisplay()}),f.each(this.__folders,function(e){e.updateDisplay()})}});var ft={Color:B,math:de,interpret:ye},ht={Controller:q,BooleanController:He,OptionController:lt,StringController:ut,NumberController:ze,NumberControllerBox:fe,NumberControllerSlider:we,FunctionController:Ge,ColorController:Te},mt={dom:l},pt={GUI:C},_t=C,ei={color:ft,controllers:ht,dom:mt,gui:pt,GUI:_t};i.color=ft,i.controllers=ht,i.dom=mt,i.gui=pt,i.GUI=_t,i.default=ei,Object.defineProperty(i,"__esModule",{value:!0})})});var Mt=vt(()=>{"use strict";var At=document.getElementsByClassName("promo")[0],ni=document.getElementsByClassName("promo-close")[0];$e()&&setTimeout(()=>{At.style.display="table"},2e4);ni.addEventListener("click",i=>{At.style.display="none"});var oi=document.getElementById("apple_link");oi.addEventListener("click",i=>{ga("send","event","link promo","app"),window.open("https://apps.apple.com/us/app/fluid-simulation/id1443124993")});var ri=document.getElementById("google_link");ri.addEventListener("click",i=>{ga("send","event","link promo","app"),window.open("https://play.google.com/store/apps/details?id=games.paveldogreat.fluidsimfree")});var D=document.getElementsByTagName("canvas")[0];Ft();var _={SIM_RESOLUTION:128,DYE_RESOLUTION:1024,CAPTURE_RESOLUTION:512,DENSITY_DISSIPATION:1,VELOCITY_DISSIPATION:.2,PRESSURE:.8,PRESSURE_ITERATIONS:20,CURL:30,SPLAT_RADIUS:.25,SPLAT_FORCE:6e3,SHADING:!0,COLORFUL:!0,COLOR_UPDATE_SPEED:10,PAUSED:!1,BACK_COLOR:{r:0,g:0,b:0},TRANSPARENT:!1,BLOOM:!0,BLOOM_ITERATIONS:8,BLOOM_RESOLUTION:256,BLOOM_INTENSITY:.8,BLOOM_THRESHOLD:.6,BLOOM_SOFT_KNEE:.7,SUNRAYS:!0,SUNRAYS_RESOLUTION:196,SUNRAYS_WEIGHT:1};function Ze(){this.id=-1,this.texcoordX=0,this.texcoordY=0,this.prevTexcoordX=0,this.prevTexcoordY=0,this.deltaX=0,this.deltaY=0,this.down=!1,this.moved=!1,this.color=[30,0,300]}var X=[],Ne=[];X.push(new Ze);var{gl:o,ext:k}=ai(D);$e()&&(_.DYE_RESOLUTION=512);k.supportLinearFiltering||(_.DYE_RESOLUTION=512,_.SHADING=!1,_.BLOOM=!1,_.SUNRAYS=!1);li();function ai(i){let s={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1},a=i.getContext("webgl2",s),d=!!a;d||(a=i.getContext("webgl",s)||i.getContext("experimental-webgl",s));let h,g;d?(a.getExtension("EXT_color_buffer_float"),g=a.getExtension("OES_texture_float_linear")):(h=a.getExtension("OES_texture_half_float"),g=a.getExtension("OES_texture_half_float_linear")),a.clearColor(0,0,0,1);let x=d?a.HALF_FLOAT:h.HALF_FLOAT_OES,y,T,I;return d?(y=ie(a,a.RGBA16F,a.RGBA,x),T=ie(a,a.RG16F,a.RG,x),I=ie(a,a.R16F,a.RED,x)):(y=ie(a,a.RGBA,a.RGBA,x),T=ie(a,a.RGBA,a.RGBA,x),I=ie(a,a.RGBA,a.RGBA,x)),ga("send","event",d?"webgl2":"webgl",y==null?"not supported":"supported"),{gl:a,ext:{formatRGBA:y,formatRG:T,formatR:I,halfFloatTexType:x,supportLinearFiltering:g}}}function ie(i,s,a,d){if(!si(i,s,a,d))switch(s){case i.R16F:return ie(i,i.RG16F,i.RG,d);case i.RG16F:return ie(i,i.RGBA16F,i.RGBA,d);default:return null}return{internalFormat:s,format:a}}function si(i,s,a,d){let h=i.createTexture();i.bindTexture(i.TEXTURE_2D,h),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,s,4,4,0,a,d,null);let g=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,h,0),i.checkFramebufferStatus(i.FRAMEBUFFER)==i.FRAMEBUFFER_COMPLETE}function li(){var i=new dat.GUI({width:300});i.add(_,"DYE_RESOLUTION",{high:1024,medium:512,low:256,"very low":128}).name("quality").onFinishChange(Ue),i.add(_,"SIM_RESOLUTION",{32:32,64:64,128:128,256:256}).name("sim resolution").onFinishChange(Ue),i.add(_,"DENSITY_DISSIPATION",0,4).name("density diffusion"),i.add(_,"VELOCITY_DISSIPATION",0,4).name("velocity diffusion"),i.add(_,"PRESSURE",0,1).name("pressure"),i.add(_,"CURL",0,50).name("vorticity").step(1),i.add(_,"SPLAT_RADIUS",.01,1).name("splat radius"),i.add(_,"SHADING").name("shading").onFinishChange(Be),i.add(_,"COLORFUL").name("colorful"),i.add(_,"PAUSED").name("paused").listen(),i.add({fun:()=>{Ne.push(parseInt(Math.random()*20)+5)}},"fun").name("Random splats");let s=i.addFolder("Bloom");s.add(_,"BLOOM").name("enabled").onFinishChange(Be),s.add(_,"BLOOM_INTENSITY",.1,2).name("intensity"),s.add(_,"BLOOM_THRESHOLD",0,1).name("threshold");let a=i.addFolder("Sunrays");a.add(_,"SUNRAYS").name("enabled").onFinishChange(Be),a.add(_,"SUNRAYS_WEIGHT",.3,1).name("weight");let d=i.addFolder("Capture");d.addColor(_,"BACK_COLOR").name("background color"),d.add(_,"TRANSPARENT").name("transparent"),d.add({fun:ui},"fun").name("take screenshot");let h=i.add({fun:()=>{window.open("https://github.com/PavelDoGreat/WebGL-Fluid-Simulation"),ga("send","event","link button","github")}},"fun").name("Github");h.__li.className="cr function bigFont",h.__li.style.borderLeft="3px solid #8C8C8C";let g=document.createElement("span");h.domElement.parentElement.appendChild(g),g.className="icon github";let x=i.add({fun:()=>{ga("send","event","link button","twitter"),window.open("https://twitter.com/PavelDoGreat")}},"fun").name("Twitter");x.__li.className="cr function bigFont",x.__li.style.borderLeft="3px solid #8C8C8C";let y=document.createElement("span");x.domElement.parentElement.appendChild(y),y.className="icon twitter";let T=i.add({fun:()=>{ga("send","event","link button","discord"),window.open("https://discordapp.com/invite/CeqZDDE")}},"fun").name("Discord");T.__li.className="cr function bigFont",T.__li.style.borderLeft="3px solid #8C8C8C";let I=document.createElement("span");T.domElement.parentElement.appendChild(I),I.className="icon discord";let M=i.add({fun:()=>{ga("send","event","link button","app"),window.open("http://onelink.to/5b58bn")}},"fun").name("Check out mobile app");M.__li.className="cr function appBigFont",M.__li.style.borderLeft="3px solid #00FF7F";let se=document.createElement("span");M.domElement.parentElement.appendChild(se),se.className="icon app",$e()&&i.close()}function $e(){return/Mobi|Android/i.test(navigator.userAgent)}function ui(){let i=be(_.CAPTURE_RESOLUTION),s=V(i.width,i.height,k.formatRGBA.internalFormat,k.formatRGBA.format,k.halfFloatTexType,o.NEAREST);Bt(s);let a=ci(s);a=di(a,s.width,s.height);let h=fi(a,s.width,s.height).toDataURL();hi("fluid.png",h),URL.revokeObjectURL(h)}function ci(i){o.bindFramebuffer(o.FRAMEBUFFER,i.fbo);let s=i.width*i.height*4,a=new Float32Array(s);return o.readPixels(0,0,i.width,i.height,o.RGBA,o.FLOAT,a),a}function di(i,s,a){let d=new Uint8Array(i.length),h=0;for(let g=a-1;g>=0;g--)for(let x=0;x<s;x++){let y=g*s*4+x*4;d[y+0]=Ae(i[h+0])*255,d[y+1]=Ae(i[h+1])*255,d[y+2]=Ae(i[h+2])*255,d[y+3]=Ae(i[h+3])*255,h+=4}return d}function Ae(i){return Math.min(Math.max(i,0),1)}function fi(i,s,a){let d=document.createElement("canvas"),h=d.getContext("2d");d.width=s,d.height=a;let g=h.createImageData(s,a);return g.data.set(i),h.putImageData(g,0,0),d}function hi(i,s){let a=document.createElement("a");a.download=i,a.href=s,document.body.appendChild(a),a.click(),document.body.removeChild(a)}var Je=class{constructor(s,a){this.vertexShader=s,this.fragmentShaderSource=a,this.programs=[],this.activeProgram=null,this.uniforms=[]}setKeywords(s){let a=0;for(let h=0;h<s.length;h++)a+=nn(s[h]);let d=this.programs[a];if(d==null){let h=F(o.FRAGMENT_SHADER,this.fragmentShaderSource,s);d=Ct(this.vertexShader,h),this.programs[a]=d}d!=this.activeProgram&&(this.uniforms=Dt(d),this.activeProgram=d)}bind(){o.useProgram(this.activeProgram)}},N=class{constructor(s,a){this.uniforms={},this.program=Ct(s,a),this.uniforms=Dt(this.program)}bind(){o.useProgram(this.program)}};function Ct(i,s){let a=o.createProgram();return o.attachShader(a,i),o.attachShader(a,s),o.linkProgram(a),o.getProgramParameter(a,o.LINK_STATUS)||console.trace(o.getProgramInfoLog(a)),a}function Dt(i){let s=[],a=o.getProgramParameter(i,o.ACTIVE_UNIFORMS);for(let d=0;d<a;d++){let h=o.getActiveUniform(i,d).name;s[h]=o.getUniformLocation(i,h)}return s}function F(i,s,a){s=mi(s,a);let d=o.createShader(i);return o.shaderSource(d,s),o.compileShader(d),o.getShaderParameter(d,o.COMPILE_STATUS)||console.trace(o.getShaderInfoLog(d)),d}function mi(i,s){if(s==null)return i;let a="";return s.forEach(d=>{a+="#define "+d+`
`}),a+i}var U=F(o.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),pi=F(o.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        float offset = 1.33333333;
        vL = vUv - texelSize * offset;
        vR = vUv + texelSize * offset;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),_i=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;
        sum += texture2D(uTexture, vL) * 0.35294117;
        sum += texture2D(uTexture, vR) * 0.35294117;
        gl_FragColor = sum;
    }
`),vi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`),gi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`),bi=F(o.FRAGMENT_SHADER,`
    precision mediump float;

    uniform vec4 color;

    void main () {
        gl_FragColor = color;
    }
`),xi=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float aspectRatio;

    #define SCALE 25.0

    void main () {
        vec2 uv = floor(vUv * SCALE * vec2(aspectRatio, 1.0));
        float v = mod(uv.x + uv.y, 2.0);
        v = v * 0.1 + 0.8;
        gl_FragColor = vec4(vec3(v), 1.0);
    }
`),Ei=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform sampler2D uBloom;
    uniform sampler2D uSunrays;
    uniform sampler2D uDithering;
    uniform vec2 ditherScale;
    uniform vec2 texelSize;

    vec3 linearToGamma (vec3 color) {
        color = max(color, vec3(0));
        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
    }

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;

    #ifdef SHADING
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
        c *= diffuse;
    #endif

    #ifdef BLOOM
        vec3 bloom = texture2D(uBloom, vUv).rgb;
    #endif

    #ifdef SUNRAYS
        float sunrays = texture2D(uSunrays, vUv).r;
        c *= sunrays;
    #ifdef BLOOM
        bloom *= sunrays;
    #endif
    #endif

    #ifdef BLOOM
        float noise = texture2D(uDithering, vUv * ditherScale).r;
        noise = noise * 2.0 - 1.0;
        bloom += noise / 255.0;
        bloom = linearToGamma(bloom);
        c += bloom;
    #endif

        float a = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c, a);
    }
`,yi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec3 curve;
    uniform float threshold;

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        float br = max(c.r, max(c.g, c.b));
        float rq = clamp(br - curve.x, 0.0, curve.y);
        rq = curve.z * rq * rq;
        c *= max(rq, br - threshold) / max(br, 0.0001);
        gl_FragColor = vec4(c, 0.0);
    }
`),wi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum;
    }
`),Ti=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform float intensity;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum * intensity;
    }
`),Si=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        vec4 c = texture2D(uTexture, vUv);
        float br = max(c.r, max(c.g, c.b));
        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);
        gl_FragColor = c;
    }
`),Ri=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float weight;

    #define ITERATIONS 16

    void main () {
        float Density = 0.3;
        float Decay = 0.95;
        float Exposure = 0.7;

        vec2 coord = vUv;
        vec2 dir = vUv - 0.5;

        dir *= 1.0 / float(ITERATIONS) * Density;
        float illuminationDecay = 1.0;

        float color = texture2D(uTexture, vUv).a;

        for (int i = 0; i < ITERATIONS; i++)
        {
            coord -= dir;
            float col = texture2D(uTexture, coord).a;
            color += col * illuminationDecay * weight;
            illuminationDecay *= Decay;
        }

        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);
    }
`),Ai=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
    }
`),Ci=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;

        vec2 iuv = floor(st);
        vec2 fuv = fract(st);

        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main () {
    #ifdef MANUAL_FILTERING
        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
        vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
    #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
    }`,k.supportLinearFiltering?null:["MANUAL_FILTERING"]),Di=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;

        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }

        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`),Oi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
`),Li=F(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;

        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;

        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),Fi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`),Bi=F(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),L=(o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),o.STATIC_DRAW),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),o.STATIC_DRAW),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.enableVertexAttribArray(0),(i,s=!1)=>{i==null?(o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.bindFramebuffer(o.FRAMEBUFFER,null)):(o.viewport(0,0,i.width,i.height),o.bindFramebuffer(o.FRAMEBUFFER,i.fbo)),s&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)),o.drawElements(o.TRIANGLES,6,o.UNSIGNED_SHORT,0)}),P,S,qe,Qe,ee,et,ne=[],ke,Ot,xt=Pi("LDR_LLL1_0.png"),ve=new N(pi,_i),Et=new N(U,vi),Ve=new N(U,gi),yt=new N(U,bi),wt=new N(U,xi),Ce=new N(U,yi),ge=new N(U,wi),De=new N(U,Ti),Tt=new N(U,Si),Ye=new N(U,Ri),$=new N(U,Ai),G=new N(U,Ci),je=new N(U,Di),We=new N(U,Oi),ae=new N(U,Li),Oe=new N(U,Fi),Le=new N(U,Bi),te=new Je(U,Ei);function Ue(){let i=be(_.SIM_RESOLUTION),s=be(_.DYE_RESOLUTION),a=k.halfFloatTexType,d=k.formatRGBA,h=k.formatRG,g=k.formatR,x=k.supportLinearFiltering?o.LINEAR:o.NEAREST;o.disable(o.BLEND),P==null?P=Ke(s.width,s.height,d.internalFormat,d.format,a,x):P=St(P,s.width,s.height,d.internalFormat,d.format,a,x),S==null?S=Ke(i.width,i.height,h.internalFormat,h.format,a,x):S=St(S,i.width,i.height,h.internalFormat,h.format,a,x),qe=V(i.width,i.height,g.internalFormat,g.format,a,o.NEAREST),Qe=V(i.width,i.height,g.internalFormat,g.format,a,o.NEAREST),ee=Ke(i.width,i.height,g.internalFormat,g.format,a,o.NEAREST),Ni(),ki()}function Ni(){let i=be(_.BLOOM_RESOLUTION),s=k.halfFloatTexType,a=k.formatRGBA,d=k.supportLinearFiltering?o.LINEAR:o.NEAREST;et=V(i.width,i.height,a.internalFormat,a.format,s,d),ne.length=0;for(let h=0;h<_.BLOOM_ITERATIONS;h++){let g=i.width>>h+1,x=i.height>>h+1;if(g<2||x<2)break;let y=V(g,x,a.internalFormat,a.format,s,d);ne.push(y)}}function ki(){let i=be(_.SUNRAYS_RESOLUTION),s=k.halfFloatTexType,a=k.formatR,d=k.supportLinearFiltering?o.LINEAR:o.NEAREST;ke=V(i.width,i.height,a.internalFormat,a.format,s,d),Ot=V(i.width,i.height,a.internalFormat,a.format,s,d)}function V(i,s,a,d,h,g){o.activeTexture(o.TEXTURE0);let x=o.createTexture();o.bindTexture(o.TEXTURE_2D,x),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,g),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,g),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,a,i,s,0,d,h,null);let y=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,y),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,x,0),o.viewport(0,0,i,s),o.clear(o.COLOR_BUFFER_BIT);let T=1/i,I=1/s;return{texture:x,fbo:y,width:i,height:s,texelSizeX:T,texelSizeY:I,attach(M){return o.activeTexture(o.TEXTURE0+M),o.bindTexture(o.TEXTURE_2D,x),M}}}function Ke(i,s,a,d,h,g){let x=V(i,s,a,d,h,g),y=V(i,s,a,d,h,g);return{width:i,height:s,texelSizeX:x.texelSizeX,texelSizeY:x.texelSizeY,get read(){return x},set read(T){x=T},get write(){return y},set write(T){y=T},swap(){let T=x;x=y,y=T}}}function Ui(i,s,a,d,h,g,x){let y=V(s,a,d,h,g,x);return Et.bind(),o.uniform1i(Et.uniforms.uTexture,i.attach(0)),L(y),y}function St(i,s,a,d,h,g,x){return i.width==s&&i.height==a||(i.read=Ui(i.read,s,a,d,h,g,x),i.write=V(s,a,d,h,g,x),i.width=s,i.height=a,i.texelSizeX=1/s,i.texelSizeY=1/a),i}function Pi(i){let s=o.createTexture();o.bindTexture(o.TEXTURE_2D,s),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.REPEAT),o.texImage2D(o.TEXTURE_2D,0,o.RGB,1,1,0,o.RGB,o.UNSIGNED_BYTE,new Uint8Array([255,255,255]));let a={texture:s,width:1,height:1,attach(h){return o.activeTexture(o.TEXTURE0+h),o.bindTexture(o.TEXTURE_2D,s),h}},d=new Image;return d.onload=()=>{a.width=d.width,a.height=d.height,o.bindTexture(o.TEXTURE_2D,s),o.texImage2D(o.TEXTURE_2D,0,o.RGB,o.RGB,o.UNSIGNED_BYTE,d)},d.src=i,a}function Be(){let i=[];_.SHADING&&i.push("SHADING"),_.BLOOM&&i.push("BLOOM"),_.SUNRAYS&&i.push("SUNRAYS"),te.setKeywords(i)}Be();Ue();Nt(parseInt(Math.random()*20)+5);var Rt=Date.now(),Fe=0;Lt();function Lt(){let i=Ii();Ft()&&Ue(),Mi(i),Hi(),_.PAUSED||zi(i),Bt(null),requestAnimationFrame(Lt)}function Ii(){let i=Date.now(),s=(i-Rt)/1e3;return s=Math.min(s,.016666),Rt=i,s}function Ft(){let i=j(D.clientWidth),s=j(D.clientHeight);return D.width!=i||D.height!=s?(D.width=i,D.height=s,!0):!1}function Mi(i){_.COLORFUL&&(Fe+=i*_.COLOR_UPDATE_SPEED,Fe>=1&&(Fe=en(Fe,0,1),X.forEach(s=>{s.color=tt()})))}function Hi(){Ne.length>0&&Nt(Ne.pop()),X.forEach(i=>{i.moved&&(i.moved=!1,Ki(i))})}function zi(i){o.disable(o.BLEND),We.bind(),o.uniform2f(We.uniforms.texelSize,S.texelSizeX,S.texelSizeY),o.uniform1i(We.uniforms.uVelocity,S.read.attach(0)),L(Qe),ae.bind(),o.uniform2f(ae.uniforms.texelSize,S.texelSizeX,S.texelSizeY),o.uniform1i(ae.uniforms.uVelocity,S.read.attach(0)),o.uniform1i(ae.uniforms.uCurl,Qe.attach(1)),o.uniform1f(ae.uniforms.curl,_.CURL),o.uniform1f(ae.uniforms.dt,i),L(S.write),S.swap(),je.bind(),o.uniform2f(je.uniforms.texelSize,S.texelSizeX,S.texelSizeY),o.uniform1i(je.uniforms.uVelocity,S.read.attach(0)),L(qe),Ve.bind(),o.uniform1i(Ve.uniforms.uTexture,ee.read.attach(0)),o.uniform1f(Ve.uniforms.value,_.PRESSURE),L(ee.write),ee.swap(),Oe.bind(),o.uniform2f(Oe.uniforms.texelSize,S.texelSizeX,S.texelSizeY),o.uniform1i(Oe.uniforms.uDivergence,qe.attach(0));for(let a=0;a<_.PRESSURE_ITERATIONS;a++)o.uniform1i(Oe.uniforms.uPressure,ee.read.attach(1)),L(ee.write),ee.swap();Le.bind(),o.uniform2f(Le.uniforms.texelSize,S.texelSizeX,S.texelSizeY),o.uniform1i(Le.uniforms.uPressure,ee.read.attach(0)),o.uniform1i(Le.uniforms.uVelocity,S.read.attach(1)),L(S.write),S.swap(),G.bind(),o.uniform2f(G.uniforms.texelSize,S.texelSizeX,S.texelSizeY),k.supportLinearFiltering||o.uniform2f(G.uniforms.dyeTexelSize,S.texelSizeX,S.texelSizeY);let s=S.read.attach(0);o.uniform1i(G.uniforms.uVelocity,s),o.uniform1i(G.uniforms.uSource,s),o.uniform1f(G.uniforms.dt,i),o.uniform1f(G.uniforms.dissipation,_.VELOCITY_DISSIPATION),L(S.write),S.swap(),k.supportLinearFiltering||o.uniform2f(G.uniforms.dyeTexelSize,P.texelSizeX,P.texelSizeY),o.uniform1i(G.uniforms.uVelocity,S.read.attach(0)),o.uniform1i(G.uniforms.uSource,P.read.attach(1)),o.uniform1f(G.uniforms.dissipation,_.DENSITY_DISSIPATION),L(P.write),P.swap()}function Bt(i){_.BLOOM&&Yi(P.read,et),_.SUNRAYS&&(ji(P.read,P.write,ke),Wi(ke,Ot,1)),i==null||!_.TRANSPARENT?(o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.enable(o.BLEND)):o.disable(o.BLEND),_.TRANSPARENT||Gi(i,$i(_.BACK_COLOR)),i==null&&_.TRANSPARENT&&Xi(i),Vi(i)}function Gi(i,s){yt.bind(),o.uniform4f(yt.uniforms.color,s.r,s.g,s.b,1),L(i)}function Xi(i){wt.bind(),o.uniform1f(wt.uniforms.aspectRatio,D.width/D.height),L(i)}function Vi(i){let s=i==null?o.drawingBufferWidth:i.width,a=i==null?o.drawingBufferHeight:i.height;if(te.bind(),_.SHADING&&o.uniform2f(te.uniforms.texelSize,1/s,1/a),o.uniform1i(te.uniforms.uTexture,P.read.attach(0)),_.BLOOM){o.uniform1i(te.uniforms.uBloom,et.attach(1)),o.uniform1i(te.uniforms.uDithering,xt.attach(2));let d=tn(xt,s,a);o.uniform2f(te.uniforms.ditherScale,d.x,d.y)}_.SUNRAYS&&o.uniform1i(te.uniforms.uSunrays,ke.attach(3)),L(i)}function Yi(i,s){if(ne.length<2)return;let a=s;o.disable(o.BLEND),Ce.bind();let d=_.BLOOM_THRESHOLD*_.BLOOM_SOFT_KNEE+1e-4,h=_.BLOOM_THRESHOLD-d,g=d*2,x=.25/d;o.uniform3f(Ce.uniforms.curve,h,g,x),o.uniform1f(Ce.uniforms.threshold,_.BLOOM_THRESHOLD),o.uniform1i(Ce.uniforms.uTexture,i.attach(0)),L(a),ge.bind();for(let y=0;y<ne.length;y++){let T=ne[y];o.uniform2f(ge.uniforms.texelSize,a.texelSizeX,a.texelSizeY),o.uniform1i(ge.uniforms.uTexture,a.attach(0)),L(T),a=T}o.blendFunc(o.ONE,o.ONE),o.enable(o.BLEND);for(let y=ne.length-2;y>=0;y--){let T=ne[y];o.uniform2f(ge.uniforms.texelSize,a.texelSizeX,a.texelSizeY),o.uniform1i(ge.uniforms.uTexture,a.attach(0)),o.viewport(0,0,T.width,T.height),L(T),a=T}o.disable(o.BLEND),De.bind(),o.uniform2f(De.uniforms.texelSize,a.texelSizeX,a.texelSizeY),o.uniform1i(De.uniforms.uTexture,a.attach(0)),o.uniform1f(De.uniforms.intensity,_.BLOOM_INTENSITY),L(s)}function ji(i,s,a){o.disable(o.BLEND),Tt.bind(),o.uniform1i(Tt.uniforms.uTexture,i.attach(0)),L(s),Ye.bind(),o.uniform1f(Ye.uniforms.weight,_.SUNRAYS_WEIGHT),o.uniform1i(Ye.uniforms.uTexture,s.attach(0)),L(a)}function Wi(i,s,a){ve.bind();for(let d=0;d<a;d++)o.uniform2f(ve.uniforms.texelSize,i.texelSizeX,0),o.uniform1i(ve.uniforms.uTexture,i.attach(0)),L(s),o.uniform2f(ve.uniforms.texelSize,0,i.texelSizeY),o.uniform1i(ve.uniforms.uTexture,s.attach(0)),L(i)}function Ki(i){let s=i.deltaX*_.SPLAT_FORCE,a=i.deltaY*_.SPLAT_FORCE;kt(i.texcoordX,i.texcoordY,s,a,i.color)}function Nt(i){for(let s=0;s<i;s++){let a=tt();a.r*=10,a.g*=10,a.b*=10;let d=Math.random(),h=Math.random(),g=1e3*(Math.random()-.5),x=1e3*(Math.random()-.5);kt(d,h,g,x,a)}}function kt(i,s,a,d,h){$.bind(),o.uniform1i($.uniforms.uTarget,S.read.attach(0)),o.uniform1f($.uniforms.aspectRatio,D.width/D.height),o.uniform2f($.uniforms.point,i,s),o.uniform3f($.uniforms.color,a,d,0),o.uniform1f($.uniforms.radius,Ji(_.SPLAT_RADIUS/100)),L(S.write),S.swap(),o.uniform1i($.uniforms.uTarget,P.read.attach(0)),o.uniform3f($.uniforms.color,h.r,h.g,h.b),L(P.write),P.swap()}function Ji(i){let s=D.width/D.height;return s>1&&(i*=s),i}D.addEventListener("mousedown",i=>{let s=j(i.offsetX),a=j(i.offsetY),d=X.find(h=>h.id==-1);d==null&&(d=new Ze),Ut(d,-1,s,a)});D.addEventListener("mousemove",i=>{let s=X[0];if(!s.down)return;let a=j(i.offsetX),d=j(i.offsetY);Pt(s,a,d)});window.addEventListener("mouseup",()=>{It(X[0])});D.addEventListener("touchstart",i=>{i.preventDefault();let s=i.targetTouches;for(;s.length>=X.length;)X.push(new Ze);for(let a=0;a<s.length;a++){let d=j(s[a].pageX),h=j(s[a].pageY);Ut(X[a+1],s[a].identifier,d,h)}});D.addEventListener("touchmove",i=>{i.preventDefault();let s=i.targetTouches;for(let a=0;a<s.length;a++){let d=X[a+1];if(!d.down)continue;let h=j(s[a].pageX),g=j(s[a].pageY);Pt(d,h,g)}},!1);window.addEventListener("touchend",i=>{let s=i.changedTouches;for(let a=0;a<s.length;a++){let d=X.find(h=>h.id==s[a].identifier);d!=null&&It(d)}});window.addEventListener("keydown",i=>{i.code==="KeyP"&&(_.PAUSED=!_.PAUSED),i.key===" "&&Ne.push(parseInt(Math.random()*20)+5)});function Ut(i,s,a,d){i.id=s,i.down=!0,i.moved=!1,i.texcoordX=a/D.width,i.texcoordY=1-d/D.height,i.prevTexcoordX=i.texcoordX,i.prevTexcoordY=i.texcoordY,i.deltaX=0,i.deltaY=0,i.color=tt()}function Pt(i,s,a){i.prevTexcoordX=i.texcoordX,i.prevTexcoordY=i.texcoordY,i.texcoordX=s/D.width,i.texcoordY=1-a/D.height,i.deltaX=qi(i.texcoordX-i.prevTexcoordX),i.deltaY=Qi(i.texcoordY-i.prevTexcoordY),i.moved=Math.abs(i.deltaX)>0||Math.abs(i.deltaY)>0}function It(i){i.down=!1}function qi(i){let s=D.width/D.height;return s<1&&(i*=s),i}function Qi(i){let s=D.width/D.height;return s>1&&(i/=s),i}function tt(){let i=Zi(Math.random(),1,1);return i.r*=.15,i.g*=.15,i.b*=.15,i}function Zi(i,s,a){let d,h,g,x,y,T,I,M;switch(x=Math.floor(i*6),y=i*6-x,T=a*(1-s),I=a*(1-y*s),M=a*(1-(1-y)*s),x%6){case 0:d=a,h=M,g=T;break;case 1:d=I,h=a,g=T;break;case 2:d=T,h=a,g=M;break;case 3:d=T,h=I,g=a;break;case 4:d=M,h=T,g=a;break;case 5:d=a,h=T,g=I;break}return{r:d,g:h,b:g}}function $i(i){return{r:i.r/255,g:i.g/255,b:i.b/255}}function en(i,s,a){let d=a-s;return d==0?s:(i-s)%d+s}function be(i){let s=o.drawingBufferWidth/o.drawingBufferHeight;s<1&&(s=1/s);let a=Math.round(i),d=Math.round(i*s);return o.drawingBufferWidth>o.drawingBufferHeight?{width:d,height:a}:{width:a,height:d}}function tn(i,s,a){return{x:s/i.width,y:a/i.height}}function j(i){let s=window.devicePixelRatio||1;return Math.floor(i*s)}function nn(i){if(i.length==0)return 0;let s=0;for(let a=0;a<i.length;a++)s=(s<<5)-s+i.charCodeAt(a),s|=0;return s}});window.ga=window.ga||function(){};window.dat=bt();Mt();})();
