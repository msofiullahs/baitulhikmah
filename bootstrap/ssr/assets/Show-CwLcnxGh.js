import { t as _sfc_main$1 } from "./PublicLayout-CEmUPf8a.js";
import { createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { Head, Link } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
//#region resources/js/Pages/Public/Announcements/Show.vue
var _sfc_main = {
	__name: "Show",
	__ssrInlineRender: true,
	props: { announcement: {
		type: Object,
		required: true
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$1, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: __props.announcement.judul }, null, _parent, _scopeId));
						_push(`<div class="mx-auto max-w-4xl px-4 py-8 sm:py-12"${_scopeId}>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.announcements"),
							class: "mb-6 inline-block font-semibold text-primary hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` ← Semua Pengumuman `);
								else return [createTextVNode(" ← Semua Pengumuman ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<article class="overflow-hidden rounded-xl bg-white shadow-sm"${_scopeId}>`);
						if (__props.announcement.gambar) _push(`<img${ssrRenderAttr("src", __props.announcement.gambar)}${ssrRenderAttr("alt", __props.announcement.judul)} class="max-h-[32rem] w-full object-contain"${_scopeId}>`);
						else _push(`<!---->`);
						_push(`<div class="p-5 sm:p-8"${_scopeId}>`);
						if (__props.announcement.published_at) _push(`<p class="mb-2 text-sm text-gray-500"${_scopeId}>${ssrInterpolate(__props.announcement.published_at)}</p>`);
						else _push(`<!---->`);
						_push(`<h1 class="break-words text-2xl font-bold text-gray-900 sm:text-4xl"${_scopeId}>${ssrInterpolate(__props.announcement.judul)}</h1><div class="mt-5 whitespace-pre-wrap break-words leading-relaxed text-gray-700"${_scopeId}>${ssrInterpolate(__props.announcement.isi)}</div></div></article></div>`);
					} else return [createVNode(unref(Head), { title: __props.announcement.judul }, null, 8, ["title"]), createVNode("div", { class: "mx-auto max-w-4xl px-4 py-8 sm:py-12" }, [createVNode(unref(Link), {
						href: _ctx.route("public.announcements"),
						class: "mb-6 inline-block font-semibold text-primary hover:underline"
					}, {
						default: withCtx(() => [createTextVNode(" ← Semua Pengumuman ")]),
						_: 1
					}, 8, ["href"]), createVNode("article", { class: "overflow-hidden rounded-xl bg-white shadow-sm" }, [__props.announcement.gambar ? (openBlock(), createBlock("img", {
						key: 0,
						src: __props.announcement.gambar,
						alt: __props.announcement.judul,
						class: "max-h-[32rem] w-full object-contain"
					}, null, 8, ["src", "alt"])) : createCommentVNode("", true), createVNode("div", { class: "p-5 sm:p-8" }, [
						__props.announcement.published_at ? (openBlock(), createBlock("p", {
							key: 0,
							class: "mb-2 text-sm text-gray-500"
						}, toDisplayString(__props.announcement.published_at), 1)) : createCommentVNode("", true),
						createVNode("h1", { class: "break-words text-2xl font-bold text-gray-900 sm:text-4xl" }, toDisplayString(__props.announcement.judul), 1),
						createVNode("div", { class: "mt-5 whitespace-pre-wrap break-words leading-relaxed text-gray-700" }, toDisplayString(__props.announcement.isi), 1)
					])])])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Announcements/Show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
