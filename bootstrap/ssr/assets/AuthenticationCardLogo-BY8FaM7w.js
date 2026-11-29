import { createVNode, mergeProps, unref, useSSRContext, withCtx } from "vue";
import { Link, usePage } from "@inertiajs/vue3";
import { ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
//#region resources/js/Components/AuthenticationCardLogo.vue
var _sfc_main = {
	__name: "AuthenticationCardLogo",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Link), mergeProps({
				href: "/",
				class: "block"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img src="/assets/mbh-horizontal.png"${ssrRenderAttr("alt", unref(page).props.mosqueBranding?.nama_masjid || "Masjid Baitul Hikmah")} class="h-16 w-56 max-w-full object-contain sm:h-20 sm:w-64"${_scopeId}>`);
					else return [createVNode("img", {
						src: "/assets/mbh-horizontal.png",
						alt: unref(page).props.mosqueBranding?.nama_masjid || "Masjid Baitul Hikmah",
						class: "h-16 w-56 max-w-full object-contain sm:h-20 sm:w-64"
					}, null, 8, ["alt"])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/AuthenticationCardLogo.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
