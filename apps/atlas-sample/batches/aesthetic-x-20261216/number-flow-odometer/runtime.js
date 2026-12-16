"use strict";(()=>{var d=(s,i,e)=>{let t=document.createElement(s),[n,r]=Array.isArray(i)?[void 0,i]:[i,e];return n&&Object.assign(t,n),r?.forEach(a=>t.appendChild(a)),t},W=(s,i)=>i==="left"?s.offsetLeft:((s.offsetParent instanceof HTMLElement?s.offsetParent:null)?.offsetWidth??0)-s.offsetWidth-s.offsetLeft,B=s=>s.offsetWidth>0&&s.offsetHeight>0,U=(s,i)=>{typeof HTMLElement<"u"&&typeof customElements<"u"&&!customElements.get(s)&&customElements.define(s,i)};function z(s,i,{reverse:e=!1}={}){let t=s.length;for(let n=e?t-1:0;e?n>=0:n<t;e?n--:n++)i(s[n],n)}function X(s,i,e,t){let n=i.formatToParts(s);e&&n.unshift({type:"prefix",value:e}),t&&n.push({type:"suffix",value:t});let r=[],a=[],o=[],p=[],c={},y=m=>`${m}:${c[m]=(c[m]??-1)+1}`,g="",b=!1,O=!1;for(let m of n){g+=m.value;let l=m.type==="minusSign"||m.type==="plusSign"?"sign":m.type;l==="integer"?(b=!0,a.push(...m.value.split("").map(F=>({type:l,value:parseInt(F)})))):l==="group"?a.push({type:l,value:m.value}):l==="decimal"?(O=!0,o.push({type:l,value:m.value,key:y(l)})):l==="fraction"?o.push(...m.value.split("").map(F=>({type:l,value:parseInt(F),key:y(l),pos:-1-c[l]}))):(b||O?p:r).push({type:l,value:m.value,key:y(l)})}let j=[];for(let m=a.length-1;m>=0;m--){let l=a[m];j.unshift(l.type==="integer"?{...l,key:y(l.type),pos:c[l.type]}:{...l,key:y(l.type)})}return{pre:r,integer:j,fraction:o,post:p,valueAsString:g,value:typeof s=="string"?parseFloat(s):s}}var oe=String.raw,_=String.raw;var J=(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0})(),Y=typeof CSS<"u"&&CSS.supports&&CSS.supports("line-height","mod(1,1)"),E=typeof matchMedia<"u"?matchMedia("(prefers-reduced-motion: reduce)"):null,P="--_number-flow-d-opacity",M="--_number-flow-d-width",x="--_number-flow-dx",S="--_number-flow-d",Z=(()=>{try{return CSS.registerProperty({name:P,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:x,syntax:"<length>",inherits:!0,initialValue:"0px"}),CSS.registerProperty({name:M,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:S,syntax:"<number>",inherits:!0,initialValue:"0"}),!0}catch{return!1}})(),w="round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)",u=`calc(${w} * 2)`,H="var(--number-flow-mask-width, 0.5em)",f=`calc(${H} / var(--scale-x))`,N="#000 0, transparent 71%",le=_`
	:host {
		display: inline-block;
		direction: ltr;
		white-space: nowrap;
		isolation: isolate; /* for .number z-index */
		/* Technically this is only needed on the .number, but applying it here makes the ::selection the same height for the whole element: */
		line-height: 1;
	}

	.number,
	.number__inner {
		display: inline-block;
		transform-origin: left top;
	}

	:host([data-will-change]) :is(.number, .number__inner, .section, .digit, .digit__num, .symbol) {
		will-change: transform;
	}

	.number {
		--scale-x: calc(1 + var(${M}) / var(--width));
		transform: translateX(var(${x})) scaleX(var(--scale-x));

		margin: 0 calc(-1 * ${H});
		position: relative; /* for z-index */

		/* overflow: clip; /* helpful to not affect page layout, but breaks baseline alignment in Safari :/ */
		/* -webkit- prefixed properties have better support than unprefixed ones: */
		-webkit-mask-image:
			/* Horizontal: */
			linear-gradient(
				to right,
				transparent 0,
				#000 ${f},
				#000 calc(100% - ${f}),
				transparent
			),
			/* Vertical: */
				linear-gradient(
					to bottom,
					transparent 0,
					#000 ${u},
					#000 calc(100% - ${u}),
					transparent 100%
				),
			/* TL corner */ radial-gradient(at bottom right, ${N}),
			/* TR corner */ radial-gradient(at bottom left, ${N}),
			/* BR corner */ radial-gradient(at top left, ${N}),
			/* BL corner */ radial-gradient(at top right, ${N});
		-webkit-mask-size:
			100% calc(100% - ${u} * 2),
			calc(100% - ${f} * 2) 100%,
			${f} ${u},
			${f} ${u},
			${f} ${u},
			${f} ${u};
		-webkit-mask-position:
			center,
			center,
			top left,
			top right,
			bottom right,
			bottom left;
		-webkit-mask-repeat: no-repeat;
	}

	/* Small improvement for ::selection when not animating: */
	/* Reverted because you can see it change when char height < 1em: */
	/*.number:not(:has(.digit.is-spinning)) {
		-webkit-mask-image: none;
	}*/

	.number__inner {
		padding: ${w} ${H};
		/* invert parent's: */
		transform: scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${x})));
	}

	/* Put number underneath other sections. Negative z-index messed up text cursor and selection, weirdly: */
	:host > :not(.number) {
		z-index: 5;
	}

	.section,
	.symbol {
		display: inline-block;
		/* for exiting (> [inert]): */
		position: relative;
		isolation: isolate; /* also helpful for mix-blend-mode in symbol__value */
	}

	.section::after {
		/*
		 * We seem to need some type of character to ensure baseline alignment continues working
		 * even when empty
		 */
		content: '\200b'; /* zero-width space */
		display: inline-block;
	}

	.section--justify-left {
		transform-origin: center left;
	}

	.section--justify-right {
		transform-origin: center right;
	}

	.section > [inert],
	.symbol > [inert] {
		margin: 0 !important; /* to override any user styles */
		position: absolute !important; /* ^ */
		z-index: -1;
	}

	.digit {
		display: inline-block;
		position: relative;
		--c: var(--current) + var(${S});
	}

	.digit__num,
	.number .section::after {
		padding: ${w} 0;
	}

	.digit__num {
		display: inline-block;
		/* Claude + https://buildui.com/recipes/animated-counter */
		--offset-raw: mod(var(--length) + var(--n) - mod(var(--c), var(--length)), var(--length));
		--offset: calc(
			var(--offset-raw) - var(--length) * round(down, var(--offset-raw) / (var(--length) / 2), 1)
		);
		/* Technically we just need var(--offset)*100%, but clamping should reduce the layer size: */
		--y: clamp(-100%, var(--offset) * 100%, 100%);
		transform: translateY(var(--y));
	}

	.digit__num[inert] {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%) translateY(var(--y));
	}

	.digit:not(.is-spinning) .digit__num[inert] {
		display: none;
	}

	.symbol__value {
		display: inline-block;
		mix-blend-mode: plus-lighter; /* better crossfades e.g. + <-> - */
		white-space: pre; /* some symbols are spaces or thin spaces */
	}

	.section--justify-left .symbol > [inert] {
		left: 0;
	}

	.section--justify-right .symbol > [inert] {
		right: 0;
	}

	.animate-presence {
		opacity: calc(1 + var(${P}));
	}
`,$=le;var q=typeof HTMLElement<"u"?HTMLElement:class{},G=_`
	:host {
		display: inline-block;
		direction: ltr;
		white-space: nowrap;
		line-height: 1;
	}

	span {
		display: inline-block;
	}

	:host([data-will-change]) span {
		will-change: transform;
	}

	.number,
	.digit {
		padding: ${w} 0;
	}

	.symbol {
		white-space: pre; /* some symbols are spaces or thin spaces */
	}
`;var Q=(s="")=>_`
	:where(number-flow${s}) {
		line-height: 1;
	}

	number-flow${s} > span {
		font-kerning: none;
		display: inline-block;
		padding: ${u} 0;
	}
`;var ee=Y&&J&&Z,v=class extends q{constructor(){super();this.created=!1;this.batched=!1;this._preUpdated=!1;let{animated:e,...t}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,t)}get animated(){return this._animated}set animated(e){this.animated!==e&&(this._animated=e,this.shadowRoot?.getAnimations().forEach(t=>t.finish()))}set data(e){if(e==null||e===this._data)return;let{pre:t,integer:n,fraction:r,post:a,value:o}=e;if(this.created){let p=this._data;this._data=e,this.computedTrend=typeof this.trend=="function"?this.trend(p.value,o):this.trend,this.computedAnimated=ee&&this._animated&&(!this.respectMotionPreference||!E?.matches)&&B(this)&&this.ownerDocument.visibilityState==="visible",this.plugins?.forEach(c=>c.onUpdate?.(e,p,this)),this.batched||this.willUpdate(),this._pre.update(t),this._num.update({integer:n,fraction:r}),this._post.update(a),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:"open"});try{this._internals??(this._internals=this.attachInternals()),this._internals.role="img"}catch{}let p=document.createElement("style");this.nonce&&(p.nonce=this.nonce),p.textContent=$,this.shadowRoot.appendChild(p),this._pre=new k(this,t,{justify:"right",part:"left"}),this.shadowRoot.appendChild(this._pre.el),this._num=new I(this,n,r),this.shadowRoot.appendChild(this._num.el),this._post=new k(this,a,{justify:"left",part:"right"}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){this._preUpdated=ee&&this._animated&&(!this.respectMotionPreference||!E?.matches)&&this.ownerDocument.visibilityState==="visible",this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event("animationsstart")),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(t=>t.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event("animationsfinish")),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};v.defaultProps={transformTiming:{duration:900,easing:"linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"},spinTiming:void 0,opacityTiming:{duration:450,easing:"ease-out"},animated:!0,trend:(e,t)=>Math.sign(t-e),respectMotionPreference:!0,plugins:void 0,digits:void 0};var I=class{constructor(i,e,t,{className:n,...r}={}){this.flow=i;this._integer=new L(i,e,{justify:"right",part:"integer"}),this._fraction=new L(i,t,{justify:"left",part:"fraction"}),this._inner=d("span",{className:"number__inner"},[this._integer.el,this._fraction.el]),this.el=d("span",{...r,part:"number",className:`number ${n??""}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:i,fraction:e}){this._integer.update(i),this._fraction.update(e)}didUpdate(){let i=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let e=this._prevLeft-i.left,t=this.el.offsetWidth,n=this._prevWidth-t;this.el.style.setProperty("--width",String(t)),this.el.animate({[x]:[`${e}px`,"0px"],[M]:[n,0]},{...this.flow.transformTiming,composite:"accumulate"})}},R=class{constructor(i,e,{justify:t,className:n,...r},a){this.flow=i;this.children=new Map;this.onCharRemove=i=>()=>{this.children.delete(i)};this.justify=t;let o=e.map(p=>this.addChar(p).el);this.el=d("span",{...r,className:`section section--justify-${t} ${n??""}`},a?a(o):o)}addChar(i,{startDigitsAtZero:e=!1,...t}={}){let n=i.type==="integer"||i.type==="fraction"?new C(this,i.type,e?0:i.value,i.pos,{...t,onRemove:this.onCharRemove(i.key)}):new V(this,i.type,i.value,{...t,onRemove:this.onCharRemove(i.key)});return this.children.set(i.key,n),n}unpop(i){i.el.removeAttribute("inert"),i.el.style.top="",i.el.style[this.justify]=""}pop(i){i.forEach(e=>{e.el.style.top=`${e.el.offsetTop}px`,e.el.style[this.justify]=`${W(e.el,this.justify)}px`}),i.forEach(e=>{e.el.setAttribute("inert",""),e.present=!1})}addNewAndUpdateExisting(i){let e=new Map,t=new Map,n=this.justify==="left",r=n?"prepend":"append";if(z(i,a=>{let o;this.children.has(a.key)?(o=this.children.get(a.key),t.set(a,o),this.unpop(o),o.present=!0):(o=this.addChar(a,{startDigitsAtZero:!0,animateIn:!0}),e.set(a,o)),this.el[r](o.el)},{reverse:n}),this.flow.computedAnimated){let a=this.el.getBoundingClientRect();e.forEach(o=>{o.willUpdate(a)})}e.forEach((a,o)=>{a.update(o.value)}),t.forEach((a,o)=>{a.update(o.value)})}willUpdate(){let i=this.el.getBoundingClientRect();this._prevOffset=i[this.justify],this.children.forEach(e=>e.willUpdate(i))}didUpdate(){let i=this.el.getBoundingClientRect();this.children.forEach(n=>n.didUpdate(i));let e=i[this.justify],t=this._prevOffset-e;t&&this.children.size&&this.el.animate({transform:[`translateX(${t}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}},L=class extends R{update(i){let e=new Map;this.children.forEach((t,n)=>{i.find(r=>r.key===n)||e.set(n,t),this.unpop(t)}),this.addNewAndUpdateExisting(i),e.forEach(t=>{t instanceof C&&t.update(0)}),this.pop(e)}},k=class extends R{update(i){let e=new Map;this.children.forEach((t,n)=>{i.find(r=>r.key===n)||e.set(n,t)}),this.pop(e),this.addNewAndUpdateExisting(i)}},T=class{constructor(i,e,{onRemove:t,animateIn:n=!1}={}){this.flow=i;this.el=e;this._present=!0;this._remove=()=>{this.el.remove(),this._onRemove?.()};this.el.classList.add("animate-presence"),this.flow.computedAnimated&&n&&this.el.animate({[P]:[-.9999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),this._onRemove=t}get present(){return this._present}set present(i){if(this._present!==i){if(this._present=i,i?this.el.removeAttribute("inert"):this.el.setAttribute("inert",""),!this.flow.computedAnimated){i||this._remove();return}this.el.style.setProperty("--_number-flow-d-opacity",i?"0":"-.999"),this.el.animate({[P]:i?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),i?this.flow.removeEventListener("animationsfinish",this._remove):this.flow.addEventListener("animationsfinish",this._remove,{once:!0})}}},K=class extends T{constructor(e,t,n,r){super(e.flow,n,r);this.section=e;this.value=t;this.el=n}},C=class extends K{constructor(e,t,n,r,a){let o=(e.flow.digits?.[r]?.max??9)+1,p=Array.from({length:o}).map((y,g)=>{let b=d("span",{className:"digit__num"},[document.createTextNode(String(g))]);return g!==n&&b.setAttribute("inert",""),b.style.setProperty("--n",String(g)),b}),c=d("span",{part:`digit ${t}-digit`,className:"digit"},p);c.style.setProperty("--current",String(n)),c.style.setProperty("--length",String(o));super(e,n,c,a);this.pos=r;this._onAnimationsFinish=()=>{this.el.classList.remove("is-spinning")};this._numbers=p,this.length=o}willUpdate(e){let t=this.el.getBoundingClientRect();this._prevValue=this.value;let n=t[this.section.justify]-e[this.section.justify],r=t.width/2;this._prevCenter=this.section.justify==="left"?n+r:n-r}update(e){this.el.style.setProperty("--current",String(e)),this._numbers.forEach((t,n)=>n===e?t.removeAttribute("inert"):t.setAttribute("inert","")),this.value=e}didUpdate(e){let t=this.el.getBoundingClientRect(),n=t[this.section.justify]-e[this.section.justify],r=t.width/2,a=this.section.justify==="left"?n+r:n-r,o=this._prevCenter-a;o&&this.el.animate({transform:[`translateX(${o}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"});let p=this.getDelta();p&&(this.el.classList.add("is-spinning"),this.el.animate({[S]:[-p,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:"accumulate"}),this.flow.addEventListener("animationsfinish",this._onAnimationsFinish,{once:!0}))}getDelta(){if(this.flow.plugins)for(let n of this.flow.plugins){let r=n.getDelta?.(this.value,this._prevValue,this);if(r!=null)return r}let e=this.value-this._prevValue,t=this.flow.computedTrend||Math.sign(e);return t<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:t>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:e}},V=class extends K{constructor(e,t,n,r){let a=d("span",{className:"symbol__value",textContent:n});super(e,n,d("span",{part:`symbol ${t}`,className:"symbol"},[a]),r);this.type=t;this._children=new Map;this._onChildRemove=e=>()=>{this._children.delete(e)};this._children.set(n,new T(this.flow,a,{onRemove:this._onChildRemove(n)}))}willUpdate(e){if(this.type==="decimal")return;let t=this.el.getBoundingClientRect();this._prevOffset=t[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let t=this._children.get(this.value);t&&(t.present=!1);let n=this._children.get(e);if(n)n.present=!0;else{let r=d("span",{className:"symbol__value",textContent:e});this.el.appendChild(r),this._children.set(e,new T(this.flow,r,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type==="decimal")return;let n=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],r=this._prevOffset-n;r&&this.el.animate({transform:[`translateX(${r}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};var te=s=>[G,Q(s),$];var Ge=te(),me="number-flow-connect",ce="number-flow-update";var D=class extends v{constructor(){super(...arguments);this.connected=!1}connectedCallback(){this.connected=!0,this.dispatchEvent(new Event(me,{bubbles:!0}))}disconnectedCallback(){this.connected=!1}get value(){return this._value}update(e){(!this._formatter||this._prevFormat!==this.format||this._prevLocales!==this.locales)&&(this._formatter=new Intl.NumberFormat(this.locales,this.format),this._prevFormat=this.format,this._prevLocales=this.locales),e!=null&&(this._value=e),this.dispatchEvent(new Event(ce,{bubbles:!0})),this.data=X(this._value,this._formatter,this.numberPrefix,this.numberSuffix)}};U("number-flow",D);var[ie,ne,re]=document.querySelectorAll("number-flow");ie.format={style:"currency",currency:"USD"};ne.format={notation:"compact",maximumFractionDigits:1};re.format={style:"percent",maximumFractionDigits:1};var A=[129.99,48200,.734],se=()=>{ie.update(A[0]),ne.update(A[1]),re.update(A[2])},ae=()=>{A=[Math.round((20+Math.random()*480)*100)/100,Math.round(Math.random()*24e5),Math.random()],se()};se();document.getElementById("shuffle").addEventListener("click",ae);setInterval(ae,2400);})();
