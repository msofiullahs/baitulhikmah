import { t as _sfc_main$1 } from "./JumatBerkahReport-CPKc4R3s.js";
import { t as _sfc_main$2 } from "./PublicLayout-CEmUPf8a.js";
import { createVNode, mergeProps, unref, useSSRContext, withCtx } from "vue";
import { Head } from "@inertiajs/vue3";
import { ssrRenderComponent } from "vue/server-renderer";
//#region resources/js/Pages/Public/JumatBerkah.vue
var _sfc_main = {
	__name: "JumatBerkah",
	__ssrInlineRender: true,
	props: {
		friday: String,
		currentFriday: String,
		weeks: Array,
		summary: Object,
		meals: Array,
		mealFriday: String
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$2, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: "Jumat Berkah" }, null, _parent, _scopeId));
						_push(`<main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"${_scopeId}><h1 class="mb-6 text-3xl font-bold text-[#0d5c3e] sm:text-4xl"${_scopeId}>Jumat Berkah</h1>`);
						_push(ssrRenderComponent(_sfc_main$1, mergeProps(props, { "route-name": "public.jumat-berkah" }), null, _parent, _scopeId));
						_push(`</main>`);
					} else return [createVNode(unref(Head), { title: "Jumat Berkah" }), createVNode("main", { class: "mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12" }, [createVNode("h1", { class: "mb-6 text-3xl font-bold text-[#0d5c3e] sm:text-4xl" }, "Jumat Berkah"), createVNode(_sfc_main$1, mergeProps(props, { "route-name": "public.jumat-berkah" }), null, 16)])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/JumatBerkah.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
