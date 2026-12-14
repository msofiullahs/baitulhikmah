import { computed, mergeProps, ref, unref, useSSRContext, watch } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { XMarkIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Components/PublicContentDialog.vue
var _sfc_main = {
	__name: "PublicContentDialog",
	__ssrInlineRender: true,
	props: { item: {
		type: Object,
		default: null
	} },
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const dialog = ref(null);
		const title = computed(() => props.item?.nama ?? props.item?.judul);
		const image = computed(() => props.item?.poster ?? props.item?.gambar ?? props.item?.foto_url);
		const description = computed(() => props.item?.deskripsi ?? props.item?.isi);
		const schedule = computed(() => [props.item?.tanggal, props.item?.waktu].filter(Boolean).join(" · "));
		watch([dialog, () => props.item], ([element, item]) => {
			if (!element) return;
			if (item && !dialog.value.open) dialog.value.showModal();
			else if (!item && dialog.value.open) dialog.value.close();
		}, { flush: "post" });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<dialog${ssrRenderAttrs(mergeProps({
				ref_key: "dialog",
				ref: dialog,
				"aria-labelledby": "public-content-title",
				class: "fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-xl bg-white p-0 text-gray-800 shadow-2xl backdrop:bg-black/60"
			}, _attrs))}>`);
			if (__props.item) {
				_push(`<article><header class="sticky top-0 flex items-start justify-between gap-4 bg-primary px-5 py-4 text-white"><h2 id="public-content-title" class="min-w-0 break-words text-xl font-bold">${ssrInterpolate(title.value)}</h2><button autofocus type="button" aria-label="Tutup" class="shrink-0 rounded focus-visible:outline focus-visible:outline-2">`);
				_push(ssrRenderComponent(unref(XMarkIcon), { class: "h-6 w-6" }, null, _parent));
				_push(`</button></header>`);
				if (image.value) _push(`<img${ssrRenderAttr("src", image.value)}${ssrRenderAttr("alt", title.value)} class="max-h-[65dvh] w-full bg-gray-100 object-contain">`);
				else _push(`<!---->`);
				_push(`<div class="space-y-2 p-5 sm:p-6"><p class="text-xs font-semibold uppercase text-primary">${ssrInterpolate((__props.item.kategori ?? __props.item.tipe)?.replaceAll("_", " "))}</p>`);
				if (__props.item.status === "dibatalkan") _push(`<p class="font-semibold text-red-800">Dibatalkan</p>`);
				else _push(`<!---->`);
				if (__props.item.recurrence_label) _push(`<p class="font-medium text-primary">${ssrInterpolate(__props.item.recurrence_label)}</p>`);
				else _push(`<!---->`);
				if (schedule.value || __props.item.published_at) _push(`<p class="text-sm text-gray-600">${ssrInterpolate(schedule.value || __props.item.published_at)}</p>`);
				else _push(`<!---->`);
				if (__props.item.lokasi) _push(`<p class="text-sm text-gray-600">${ssrInterpolate(__props.item.lokasi)}</p>`);
				else _push(`<!---->`);
				if (description.value) _push(`<p class="whitespace-pre-wrap break-words leading-relaxed text-gray-700">${ssrInterpolate(description.value)}</p>`);
				else _push(`<!---->`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</div></article>`);
			} else _push(`<!---->`);
			_push(`</dialog>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/PublicContentDialog.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
