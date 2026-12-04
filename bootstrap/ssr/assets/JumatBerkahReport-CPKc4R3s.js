import { createTextVNode, mergeProps, unref, useSSRContext, withCtx } from "vue";
import { Link } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Components/JumatBerkahReport.vue
var _sfc_main = {
	__name: "JumatBerkahReport",
	__ssrInlineRender: true,
	props: {
		friday: String,
		currentFriday: String,
		weeks: Array,
		summary: Object,
		meals: Array,
		mealFriday: String,
		routeName: String
	},
	setup(__props) {
		const date = new Intl.DateTimeFormat("id-ID", {
			day: "numeric",
			month: "long",
			year: "numeric",
			timeZone: "UTC"
		});
		const currency = new Intl.NumberFormat("id-ID", {
			style: "currency",
			currency: "IDR",
			maximumFractionDigits: 0
		});
		const digits = new Intl.NumberFormat("id-ID");
		const formatDate = (value) => date.format(/* @__PURE__ */ new Date(value + "T00:00:00Z"));
		const balances = [
			{
				key: "opening",
				label: "Saldo dari minggu lalu"
			},
			{
				key: "incoming",
				label: "Donasi uang"
			},
			{
				key: "expenses",
				label: "Pengeluaran"
			},
			{
				key: "closing",
				label: "Saldo akhir"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="flex flex-wrap items-end gap-3"><label class="block grow sm:max-w-sm"><span class="mb-1 block font-semibold text-gray-800">Pilih minggu</span><select${ssrRenderAttr("value", __props.friday)} class="min-h-11 w-full rounded-lg border-gray-300 bg-white"><!--[-->`);
			ssrRenderList(__props.weeks, (week) => {
				_push(`<option${ssrRenderAttr("value", week)}> Jumat, ${ssrInterpolate(formatDate(week))}${ssrInterpolate(week === __props.currentFriday ? " (minggu ini)" : "")}</option>`);
			});
			_push(`<!--]--></select></label>`);
			if (__props.friday !== __props.currentFriday) _push(ssrRenderComponent(unref(Link), {
				href: _ctx.route(__props.routeName),
				class: "inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-[#0d5c3e] hover:bg-green-50"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Kembali ke minggu ini `);
					else return [createTextVNode(" Kembali ke minggu ini ")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div><section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6"><h2 class="text-lg font-bold text-gray-900">Laporan keuangan</h2><dl class="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-4"><!--[-->`);
			ssrRenderList(balances, ({ key, label }) => {
				_push(`<div class="${ssrRenderClass([key === "closing" ? "bg-[#e8f5ee]" : "bg-gray-50", "min-w-0 rounded-lg p-3"])}"><dt class="text-sm text-gray-700">${ssrInterpolate(label)}</dt><dd class="${ssrRenderClass([__props.summary[key] < 0 ? "text-red-700" : "text-gray-900", "break-words font-bold"])}">${ssrInterpolate(unref(currency).format(__props.summary[key]))}</dd></div>`);
			});
			_push(`<!--]--></dl></section><section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6"><h2 class="text-lg font-bold text-gray-900">Donasi makanan dan minuman</h2>`);
			if (__props.mealFriday) _push(`<p class="mt-1 text-sm text-gray-600">Jumat, ${ssrInterpolate(formatDate(__props.mealFriday))}</p>`);
			else _push(`<!---->`);
			if (!__props.meals.length) _push(`<p class="mt-2 text-sm text-gray-600">Belum ada donasi makanan atau minuman yang tercatat ${ssrInterpolate(__props.mealFriday ? "untuk tanggal tersebut" : "untuk minggu ini")}.</p>`);
			else {
				_push(`<ul class="mt-2 divide-y divide-gray-100"><!--[-->`);
				ssrRenderList(__props.meals, (entry) => {
					_push(`<li class="flex items-baseline justify-between gap-4 py-2.5"><span class="min-w-0 break-words">${ssrInterpolate(entry.item)}</span><span class="min-w-0 break-words text-right font-semibold">${ssrInterpolate(unref(digits).format(entry.quantity))} ${ssrInterpolate(entry.unit)}</span></li>`);
				});
				_push(`<!--]--></ul>`);
			}
			_push(`</section></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/JumatBerkahReport.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
