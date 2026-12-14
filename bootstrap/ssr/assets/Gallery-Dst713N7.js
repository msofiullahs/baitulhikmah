import { t as _sfc_main$1 } from "./Pagination-DiptkPBm.js";
import { t as _sfc_main$2 } from "./PublicLayout-nSL3x1BI.js";
import { Fragment, createBlock, createCommentVNode, createVNode, openBlock, renderList, toDisplayString, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Public/Gallery.vue
var _sfc_main = {
	__name: "Gallery",
	__ssrInlineRender: true,
	props: { photos: Object },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$2, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"${_scopeId}><h1 class="text-3xl font-bold text-[#0d5c3e] sm:text-4xl"${_scopeId}>Galeri</h1><p class="mt-2 text-gray-600"${_scopeId}>Foto dan video kegiatan masjid.</p>`);
						if (!__props.photos.data.length) _push(`<p class="mt-8 rounded-xl border bg-white p-8 text-center text-gray-600"${_scopeId}> Belum ada foto atau video di galeri. </p>`);
						else {
							_push(`<div class="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3"${_scopeId}><!--[-->`);
							ssrRenderList(__props.photos.data, (photo) => {
								_push(`<figure class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"${_scopeId}>`);
								if (photo.image_url) _push(`<a${ssrRenderAttr("href", photo.image_url)}${ssrRenderAttr("aria-label", "Lihat foto ukuran penuh: " + photo.title)} class="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700"${_scopeId}><img${ssrRenderAttr("src", photo.image_url)}${ssrRenderAttr("alt", photo.title)} loading="lazy" decoding="async" class="aspect-[4/3] w-full bg-gray-100 object-cover"${_scopeId}></a>`);
								else if (photo.video) _push(`<iframe${ssrRenderAttr("src", photo.video.embed_url)}${ssrRenderAttr("title", photo.title)} loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" class="${ssrRenderClass([["Instagram", "TikTok"].includes(photo.video.provider) ? "h-[560px]" : "min-h-[200px] aspect-video", "block w-full bg-gray-100"])}"${_scopeId}></iframe>`);
								else _push(`<!---->`);
								_push(`<figcaption class="p-4"${_scopeId}><h2 class="break-words text-lg font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(photo.title)}</h2>`);
								if (photo.caption) _push(`<p class="mt-1 whitespace-pre-line break-words text-sm text-gray-600"${_scopeId}>${ssrInterpolate(photo.caption)}</p>`);
								else _push(`<!---->`);
								if (photo.video) _push(`<a${ssrRenderAttr("href", photo.video.url)} target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-sm font-semibold text-emerald-800 hover:underline"${_scopeId}> Buka di ${ssrInterpolate(photo.video.provider)}</a>`);
								else _push(`<!---->`);
								_push(`</figcaption></figure>`);
							});
							_push(`<!--]--></div>`);
						}
						_push(ssrRenderComponent(_sfc_main$1, {
							class: "mt-8",
							links: __props.photos.links
						}, null, _parent, _scopeId));
						_push(`</section>`);
					} else return [createVNode("section", { class: "mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8" }, [
						createVNode("h1", { class: "text-3xl font-bold text-[#0d5c3e] sm:text-4xl" }, "Galeri"),
						createVNode("p", { class: "mt-2 text-gray-600" }, "Foto dan video kegiatan masjid."),
						!__props.photos.data.length ? (openBlock(), createBlock("p", {
							key: 0,
							class: "mt-8 rounded-xl border bg-white p-8 text-center text-gray-600"
						}, " Belum ada foto atau video di galeri. ")) : (openBlock(), createBlock("div", {
							key: 1,
							class: "mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.photos.data, (photo) => {
							return openBlock(), createBlock("figure", {
								key: photo.id,
								class: "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
							}, [photo.image_url ? (openBlock(), createBlock("a", {
								key: 0,
								href: photo.image_url,
								"aria-label": "Lihat foto ukuran penuh: " + photo.title,
								class: "block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700"
							}, [createVNode("img", {
								src: photo.image_url,
								alt: photo.title,
								loading: "lazy",
								decoding: "async",
								class: "aspect-[4/3] w-full bg-gray-100 object-cover"
							}, null, 8, ["src", "alt"])], 8, ["href", "aria-label"])) : photo.video ? (openBlock(), createBlock("iframe", {
								key: 1,
								src: photo.video.embed_url,
								title: photo.title,
								loading: "lazy",
								allow: "encrypted-media; fullscreen; picture-in-picture",
								allowfullscreen: "",
								referrerpolicy: "strict-origin-when-cross-origin",
								class: ["block w-full bg-gray-100", ["Instagram", "TikTok"].includes(photo.video.provider) ? "h-[560px]" : "min-h-[200px] aspect-video"]
							}, null, 10, ["src", "title"])) : createCommentVNode("", true), createVNode("figcaption", { class: "p-4" }, [
								createVNode("h2", { class: "break-words text-lg font-semibold text-gray-900" }, toDisplayString(photo.title), 1),
								photo.caption ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mt-1 whitespace-pre-line break-words text-sm text-gray-600"
								}, toDisplayString(photo.caption), 1)) : createCommentVNode("", true),
								photo.video ? (openBlock(), createBlock("a", {
									key: 1,
									href: photo.video.url,
									target: "_blank",
									rel: "noopener noreferrer",
									class: "mt-3 inline-block text-sm font-semibold text-emerald-800 hover:underline"
								}, " Buka di " + toDisplayString(photo.video.provider), 9, ["href"])) : createCommentVNode("", true)
							])]);
						}), 128))])),
						createVNode(_sfc_main$1, {
							class: "mt-8",
							links: __props.photos.links
						}, null, 8, ["links"])
					])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Gallery.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
