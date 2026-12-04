import { t as _sfc_main$1 } from "./PublicLayout-CEmUPf8a.js";
import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, renderList, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { Head } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Public/Schedule/Sholat.vue
var _sfc_main = {
	__name: "Sholat",
	__ssrInlineRender: true,
	props: {
		schedules: Array,
		today: String,
		period: String,
		expectedDays: Number
	},
	setup(__props) {
		const props = __props;
		const sources = computed(() => new Set(props.schedules.map((day) => day.source)));
		const mixedSources = computed(() => sources.value.size > 1);
		const prayers = [
			["subuh", "Subuh"],
			["dzuhur", "Zuhur"],
			["ashar", "Asar"],
			["maghrib", "Magrib"],
			["isya", "Isya"]
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$1, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: "Jadwal Sholat Sidoarjo" }, null, _parent, _scopeId));
						_push(`<main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"${_scopeId}><h1 class="text-3xl font-bold text-[#0d5c3e] sm:text-4xl"${_scopeId}>Jadwal Sholat Sidoarjo</h1><p class="mt-2 text-gray-700"${_scopeId}>${ssrInterpolate(__props.period)} · WIB</p><div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#0d5c3e]"${_scopeId}>`);
						if (sources.value.has("aladhan")) _push(`<a href="https://aladhan.com/prayer-times-api" class="underline"${_scopeId}>Perhitungan AlAdhan · Metode Kemenag</a>`);
						else _push(`<!---->`);
						if (sources.value.has("sihat")) _push(`<a href="https://sihat.kemenag.go.id/jadwal-salat" class="underline"${_scopeId}>Sumber: Kementerian Agama Republik Indonesia (SIHAT)</a>`);
						else _push(`<!---->`);
						_push(`</div>`);
						if (__props.schedules.length < __props.expectedDays) _push(`<div class="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-900" role="status"${_scopeId}>${ssrInterpolate(__props.schedules.length ? "Sebagian tanggal belum tersedia." : "Jadwal belum tersedia di situs ini.")} <a href="https://sihat.kemenag.go.id/jadwal-salat" class="font-semibold underline"${_scopeId}>Lihat jadwal resmi di SIHAT</a>. </div>`);
						else _push(`<!---->`);
						if (__props.schedules.length) {
							_push(`<div class="mt-6 grid gap-3 sm:gap-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-gray-200"${_scopeId}><div aria-hidden="true" class="hidden grid-cols-[2fr_repeat(5,1fr)] gap-2 bg-[#0d5c3e] px-4 py-3 font-semibold text-white sm:grid"${_scopeId}><span${_scopeId}>Tanggal</span><!--[-->`);
							ssrRenderList(prayers, ([key, label]) => {
								_push(`<span${_scopeId}>${ssrInterpolate(label)}</span>`);
							});
							_push(`<!--]--></div><!--[-->`);
							ssrRenderList(__props.schedules, (day) => {
								_push(`<article class="${ssrRenderClass([day.date === __props.today ? "bg-green-50" : "bg-white", "rounded-xl border border-gray-200 px-4 py-3 sm:grid sm:grid-cols-[2fr_5fr] sm:gap-2 sm:rounded-none sm:border-0 sm:border-b"])}"${_scopeId}><h2 class="mb-3 text-sm font-semibold sm:mb-0"${_scopeId}>${ssrInterpolate(day.label)}`);
								if (day.date === __props.today) _push(`<span class="block text-xs text-[#0d5c3e]"${_scopeId}>Hari ini</span>`);
								else _push(`<!---->`);
								if (mixedSources.value) _push(`<span class="block text-xs text-gray-600"${_scopeId}>${ssrInterpolate(day.source === "sihat" ? "SIHAT" : "AlAdhan")}</span>`);
								else _push(`<!---->`);
								_push(`</h2><dl class="grid grid-cols-5 gap-2"${_scopeId}><!--[-->`);
								ssrRenderList(prayers, ([key, label]) => {
									_push(`<div${_scopeId}><dt class="text-xs text-gray-600 sm:sr-only"${_scopeId}>${ssrInterpolate(label)}</dt><dd class="text-sm font-semibold tabular-nums"${_scopeId}>${ssrInterpolate(day[key])}</dd></div>`);
								});
								_push(`<!--]--></dl></article>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<!---->`);
						_push(`</main>`);
					} else return [createVNode(unref(Head), { title: "Jadwal Sholat Sidoarjo" }), createVNode("main", { class: "mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12" }, [
						createVNode("h1", { class: "text-3xl font-bold text-[#0d5c3e] sm:text-4xl" }, "Jadwal Sholat Sidoarjo"),
						createVNode("p", { class: "mt-2 text-gray-700" }, toDisplayString(__props.period) + " · WIB", 1),
						createVNode("div", { class: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#0d5c3e]" }, [sources.value.has("aladhan") ? (openBlock(), createBlock("a", {
							key: 0,
							href: "https://aladhan.com/prayer-times-api",
							class: "underline"
						}, "Perhitungan AlAdhan · Metode Kemenag")) : createCommentVNode("", true), sources.value.has("sihat") ? (openBlock(), createBlock("a", {
							key: 1,
							href: "https://sihat.kemenag.go.id/jadwal-salat",
							class: "underline"
						}, "Sumber: Kementerian Agama Republik Indonesia (SIHAT)")) : createCommentVNode("", true)]),
						__props.schedules.length < __props.expectedDays ? (openBlock(), createBlock("div", {
							key: 0,
							class: "mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-900",
							role: "status"
						}, [
							createTextVNode(toDisplayString(__props.schedules.length ? "Sebagian tanggal belum tersedia." : "Jadwal belum tersedia di situs ini.") + " ", 1),
							createVNode("a", {
								href: "https://sihat.kemenag.go.id/jadwal-salat",
								class: "font-semibold underline"
							}, "Lihat jadwal resmi di SIHAT"),
							createTextVNode(". ")
						])) : createCommentVNode("", true),
						__props.schedules.length ? (openBlock(), createBlock("div", {
							key: 1,
							class: "mt-6 grid gap-3 sm:gap-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-gray-200"
						}, [createVNode("div", {
							"aria-hidden": "true",
							class: "hidden grid-cols-[2fr_repeat(5,1fr)] gap-2 bg-[#0d5c3e] px-4 py-3 font-semibold text-white sm:grid"
						}, [createVNode("span", null, "Tanggal"), (openBlock(), createBlock(Fragment, null, renderList(prayers, ([key, label]) => {
							return createVNode("span", { key }, toDisplayString(label), 1);
						}), 64))]), (openBlock(true), createBlock(Fragment, null, renderList(__props.schedules, (day) => {
							return openBlock(), createBlock("article", {
								key: day.date,
								class: [day.date === __props.today ? "bg-green-50" : "bg-white", "rounded-xl border border-gray-200 px-4 py-3 sm:grid sm:grid-cols-[2fr_5fr] sm:gap-2 sm:rounded-none sm:border-0 sm:border-b"]
							}, [createVNode("h2", { class: "mb-3 text-sm font-semibold sm:mb-0" }, [
								createTextVNode(toDisplayString(day.label), 1),
								day.date === __props.today ? (openBlock(), createBlock("span", {
									key: 0,
									class: "block text-xs text-[#0d5c3e]"
								}, "Hari ini")) : createCommentVNode("", true),
								mixedSources.value ? (openBlock(), createBlock("span", {
									key: 1,
									class: "block text-xs text-gray-600"
								}, toDisplayString(day.source === "sihat" ? "SIHAT" : "AlAdhan"), 1)) : createCommentVNode("", true)
							]), createVNode("dl", { class: "grid grid-cols-5 gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(prayers, ([key, label]) => {
								return createVNode("div", { key }, [createVNode("dt", { class: "text-xs text-gray-600 sm:sr-only" }, toDisplayString(label), 1), createVNode("dd", { class: "text-sm font-semibold tabular-nums" }, toDisplayString(day[key]), 1)]);
							}), 64))])], 2);
						}), 128))])) : createCommentVNode("", true)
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Schedule/Sholat.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
