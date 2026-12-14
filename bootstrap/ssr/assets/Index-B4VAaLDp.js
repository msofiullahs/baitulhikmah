import { t as _sfc_main$1 } from "./Pagination-DiptkPBm.js";
import { t as _sfc_main$2 } from "./PublicLayout-nSL3x1BI.js";
import { Fragment, createBlock, createCommentVNode, createVNode, openBlock, renderList, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { ArchiveBoxIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Pages/Public/Inventory/Index.vue
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: { assets: Object },
	setup(__props) {
		const conditions = {
			baik: {
				label: "Baik",
				style: "bg-green-50 text-green-800"
			},
			rusak_ringan: {
				label: "Rusak Ringan",
				style: "bg-amber-50 text-amber-800"
			},
			rusak_berat: {
				label: "Rusak Berat",
				style: "bg-red-50 text-red-800"
			},
			dihapuskan: {
				label: "Dihapuskan",
				style: "bg-gray-100 text-gray-700"
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$2, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="bg-[#0d5c3e] pb-16 pt-12 text-white"${_scopeId}><div class="mx-auto max-w-7xl px-4"${_scopeId}><h1 class="mb-2 text-4xl font-bold"${_scopeId}>Inventaris Masjid</h1><p class="text-white/90"${_scopeId}>Daftar barang milik masjid beserta jumlah dan kondisinya.</p></div></section><div class="mx-auto -mt-6 max-w-7xl px-4"${_scopeId}>`);
						if (__props.assets.data.length) {
							_push(`<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"${_scopeId}><!--[-->`);
							ssrRenderList(__props.assets.data, (asset) => {
								_push(`<article class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"${_scopeId}>`);
								if (asset.foto_url) _push(`<img${ssrRenderAttr("src", asset.foto_url)}${ssrRenderAttr("alt", asset.nama)} loading="lazy" class="h-44 w-full bg-gray-50 object-contain"${_scopeId}>`);
								else {
									_push(`<div class="grid h-44 place-items-center bg-[#eaf4ef]" aria-hidden="true"${_scopeId}>`);
									_push(ssrRenderComponent(unref(ArchiveBoxIcon), { class: "h-12 w-12 text-[#0d5c3e]" }, null, _parent, _scopeId));
									_push(`</div>`);
								}
								_push(`<div class="p-5"${_scopeId}>`);
								if (asset.kategori) _push(`<p class="mb-1 text-sm font-medium text-[#0d5c3e]"${_scopeId}>${ssrInterpolate(asset.kategori)}</p>`);
								else _push(`<!---->`);
								_push(`<h2 class="break-words text-lg font-bold text-gray-800"${_scopeId}>${ssrInterpolate(asset.nama)}</h2><dl class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><dt class="text-gray-600"${_scopeId}>Jumlah</dt><dd class="font-semibold text-gray-800"${_scopeId}>${ssrInterpolate(asset.jumlah)}</dd></div>`);
								if (conditions[asset.kondisi]) _push(`<div${_scopeId}><dt class="sr-only"${_scopeId}>Kondisi</dt><dd class="${ssrRenderClass([conditions[asset.kondisi].style, "rounded-full px-3 py-1 font-medium"])}"${_scopeId}>${ssrInterpolate(conditions[asset.kondisi].label)}</dd></div>`);
								else _push(`<!---->`);
								_push(`</dl></div></article>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<p class="rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-600 shadow-sm"${_scopeId}> Belum ada inventaris pada halaman ini. </p>`);
						_push(`<div class="mt-6"${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$1, { links: __props.assets.links }, null, _parent, _scopeId));
						_push(`</div></div>`);
					} else return [createVNode("section", { class: "bg-[#0d5c3e] pb-16 pt-12 text-white" }, [createVNode("div", { class: "mx-auto max-w-7xl px-4" }, [createVNode("h1", { class: "mb-2 text-4xl font-bold" }, "Inventaris Masjid"), createVNode("p", { class: "text-white/90" }, "Daftar barang milik masjid beserta jumlah dan kondisinya.")])]), createVNode("div", { class: "mx-auto -mt-6 max-w-7xl px-4" }, [__props.assets.data.length ? (openBlock(), createBlock("div", {
						key: 0,
						class: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.assets.data, (asset) => {
						return openBlock(), createBlock("article", {
							key: asset.id,
							class: "overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
						}, [asset.foto_url ? (openBlock(), createBlock("img", {
							key: 0,
							src: asset.foto_url,
							alt: asset.nama,
							loading: "lazy",
							class: "h-44 w-full bg-gray-50 object-contain"
						}, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
							key: 1,
							class: "grid h-44 place-items-center bg-[#eaf4ef]",
							"aria-hidden": "true"
						}, [createVNode(unref(ArchiveBoxIcon), { class: "h-12 w-12 text-[#0d5c3e]" })])), createVNode("div", { class: "p-5" }, [
							asset.kategori ? (openBlock(), createBlock("p", {
								key: 0,
								class: "mb-1 text-sm font-medium text-[#0d5c3e]"
							}, toDisplayString(asset.kategori), 1)) : createCommentVNode("", true),
							createVNode("h2", { class: "break-words text-lg font-bold text-gray-800" }, toDisplayString(asset.nama), 1),
							createVNode("dl", { class: "mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("dt", { class: "text-gray-600" }, "Jumlah"), createVNode("dd", { class: "font-semibold text-gray-800" }, toDisplayString(asset.jumlah), 1)]), conditions[asset.kondisi] ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("dt", { class: "sr-only" }, "Kondisi"), createVNode("dd", { class: ["rounded-full px-3 py-1 font-medium", conditions[asset.kondisi].style] }, toDisplayString(conditions[asset.kondisi].label), 3)])) : createCommentVNode("", true)])
						])]);
					}), 128))])) : (openBlock(), createBlock("p", {
						key: 1,
						class: "rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-600 shadow-sm"
					}, " Belum ada inventaris pada halaman ini. ")), createVNode("div", { class: "mt-6" }, [createVNode(_sfc_main$1, { links: __props.assets.links }, null, 8, ["links"])])])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Inventory/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
