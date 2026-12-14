import { t as _sfc_main$1 } from "./Pagination-DiptkPBm.js";
import { t as _sfc_main$2 } from "./PublicLayout-nSL3x1BI.js";
import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, vModelSelect, withCtx, withDirectives } from "vue";
import { router } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { ArrowDownTrayIcon } from "@heroicons/vue/24/outline";
import { ArcElement, BarElement, CategoryScale, Chart, Legend, LineElement, LinearScale, PointElement, Title, Tooltip } from "chart.js";
import { Bar, Doughnut } from "vue-chartjs";
//#region resources/js/Pages/Public/Finance/Index.vue
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: {
		stats: Object,
		cashBalance: Object,
		monthly_chart: Object,
		categories_breakdown: Object,
		transactions: Object,
		filters: Object
	},
	setup(__props) {
		Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);
		const props = __props;
		const formatRupiah = (num) => "Rp " + Number(num).toLocaleString("id-ID");
		const selectedYear = ref(props.filters.selected_year);
		const selectedMonth = ref(props.filters.selected_month);
		const proofDialog = ref(null);
		const selectedProof = ref(null);
		const proofUrl = computed(() => {
			const path = selectedProof.value;
			if (!path) return null;
			return /^https?:\/\//i.test(path) || /^\/(?!\/)/.test(path) ? path : "/storage/" + path;
		});
		const proofIsPdf = computed(() => /\.pdf$/i.test((selectedProof.value || "").split(/[?#]/, 1)[0]));
		const showProof = (path) => {
			selectedProof.value = path;
			proofDialog.value.showModal();
		};
		const applyFilter = () => {
			router.get(route("public.finance"), {
				year: selectedYear.value,
				month: selectedMonth.value
			}, { preserveState: true });
		};
		const chartOptions = {
			responsive: true,
			maintainAspectRatio: false,
			plugins: { legend: { position: "top" } }
		};
		const barChartData = computed(() => ({
			labels: Object.keys(props.monthly_chart),
			datasets: [{
				label: "Pemasukan",
				backgroundColor: "#0d5c3e",
				data: Object.values(props.monthly_chart).map((v) => v.pemasukan)
			}, {
				label: "Pengeluaran",
				backgroundColor: "#c9a96e",
				data: Object.values(props.monthly_chart).map((v) => v.pengeluaran)
			}]
		}));
		const pemasukanChart = computed(() => ({
			labels: props.categories_breakdown.pemasukan.map((c) => c.nama),
			datasets: [{
				data: props.categories_breakdown.pemasukan.map((c) => c.total),
				backgroundColor: props.categories_breakdown.pemasukan.map((c) => c.warna)
			}]
		}));
		const pengeluaranChart = computed(() => ({
			labels: props.categories_breakdown.pengeluaran.map((c) => c.nama),
			datasets: [{
				data: props.categories_breakdown.pengeluaran.map((c) => c.total),
				backgroundColor: props.categories_breakdown.pengeluaran.map((c) => c.warna)
			}]
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$2, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="bg-[#0d5c3e] text-white py-12"${_scopeId}><div class="max-w-7xl mx-auto px-4"${_scopeId}><h1 class="text-4xl font-bold mb-2"${_scopeId}>Laporan Keuangan</h1><p class="opacity-90"${_scopeId}>Transparansi pengelolaan dana masjid untuk ${ssrInterpolate(__props.stats.bulan)} ${ssrInterpolate(__props.stats.tahun)}</p></div></section><div class="max-w-7xl mx-auto px-4 -mt-8"${_scopeId}><div class="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100"${_scopeId}><div class="flex flex-col md:flex-row gap-4 md:items-end"${_scopeId}><div class="flex-1"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Tahun</label><select class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0d5c3e] outline-none"${_scopeId}><!--[-->`);
						ssrRenderList(__props.filters.years, (y) => {
							_push(`<option${ssrRenderAttr("value", y)}${ssrIncludeBooleanAttr(Array.isArray(selectedYear.value) ? ssrLooseContain(selectedYear.value, y) : ssrLooseEqual(selectedYear.value, y)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(y)}</option>`);
						});
						_push(`<!--]--></select></div><div class="flex-1"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Bulan</label><select class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0d5c3e] outline-none"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(selectedMonth.value) ? ssrLooseContain(selectedMonth.value, null) : ssrLooseEqual(selectedMonth.value, null)) ? " selected" : ""}${_scopeId}>Semua Bulan</option><!--[-->`);
						ssrRenderList(__props.filters.months, (name, idx) => {
							_push(`<option${ssrRenderAttr("value", parseInt(idx))}${ssrIncludeBooleanAttr(Array.isArray(selectedMonth.value) ? ssrLooseContain(selectedMonth.value, parseInt(idx)) : ssrLooseEqual(selectedMonth.value, parseInt(idx))) ? " selected" : ""}${_scopeId}>${ssrInterpolate(name)}</option>`);
						});
						_push(`<!--]--></select></div><a${ssrRenderAttr("href", _ctx.route("public.finance.download", {
							year: selectedYear.value,
							month: selectedMonth.value
						}))} class="bg-[#c9a96e] text-[#0d5c3e] px-6 py-2 rounded-lg font-semibold hover:bg-[#b8944f] transition flex items-center justify-center gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(unref(ArrowDownTrayIcon), { class: "w-5 h-5" }, null, _parent, _scopeId));
						_push(` Download PDF </a></div></div><div class="${ssrRenderClass([__props.stats.saldo_bulan_lalu === null ? "lg:grid-cols-3" : "lg:grid-cols-4", "mb-8 grid gap-4 sm:grid-cols-2"])}"${_scopeId}>`);
						if (__props.stats.saldo_bulan_lalu !== null) _push(`<div class="rounded-xl border-l-4 border-gray-400 bg-white p-6 shadow-sm"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>Saldo Bulan Lalu</p><p class="mt-1 break-words text-2xl font-bold text-gray-700 sm:text-3xl"${_scopeId}>${ssrInterpolate(formatRupiah(__props.stats.saldo_bulan_lalu))}</p></div>`);
						else _push(`<!---->`);
						_push(`<div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#0d5c3e]"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>Total Pemasukan</p><p class="break-words text-2xl sm:text-3xl font-bold text-[#0d5c3e] mt-1"${_scopeId}>${ssrInterpolate(formatRupiah(__props.stats.total_pemasukan))}</p></div><div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#c9a96e]"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>Total Pengeluaran</p><p class="break-words text-2xl sm:text-3xl font-bold text-[#c9a96e] mt-1"${_scopeId}>${ssrInterpolate(formatRupiah(__props.stats.total_pengeluaran))}</p></div><div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-gray-600"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>Total Saldo</p><p class="break-words text-2xl sm:text-3xl font-bold text-gray-700 mt-1"${_scopeId}>${ssrInterpolate(formatRupiah(__props.stats.total_saldo))}</p></div></div><section class="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"${_scopeId}><h2 class="text-lg font-bold text-gray-800"${_scopeId}>Keberadaan Saldo</h2><p class="mt-1 text-sm text-gray-500"${_scopeId}>Saldo terkini yang dicatat pengurus</p><dl class="mt-4 grid gap-4 sm:grid-cols-2"${_scopeId}><div class="rounded-lg bg-gray-50 p-4"${_scopeId}><dt class="text-sm text-gray-600"${_scopeId}>Saldo Tunai</dt><dd class="mt-1 break-words text-lg font-bold text-[#0d5c3e]"${_scopeId}>${ssrInterpolate(__props.cashBalance.saldo_tunai === null ? "Belum dicatat" : formatRupiah(__props.cashBalance.saldo_tunai))}</dd></div><div class="rounded-lg bg-gray-50 p-4"${_scopeId}><dt class="text-sm text-gray-600"${_scopeId}>Saldo Rekening</dt><dd class="mt-1 break-words text-lg font-bold text-[#0d5c3e]"${_scopeId}>${ssrInterpolate(__props.cashBalance.saldo_rekening === null ? "Belum dicatat" : formatRupiah(__props.cashBalance.saldo_rekening))}</dd></div></dl></section><div class="grid lg:grid-cols-3 gap-6 mb-8"${_scopeId}><div class="min-w-0 lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100"${_scopeId}><h2 class="font-bold text-lg mb-4 text-gray-800"${_scopeId}>Grafik Bulanan ${ssrInterpolate(__props.stats.tahun)}</h2><div class="h-80"${_scopeId}>`);
						_push(ssrRenderComponent(unref(Bar), {
							data: barChartData.value,
							options: chartOptions
						}, null, _parent, _scopeId));
						_push(`</div></div><div class="space-y-6"${_scopeId}><div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100"${_scopeId}><h3 class="font-bold text-sm text-gray-700 mb-3"${_scopeId}>Pemasukan per Kategori</h3><div class="h-48"${_scopeId}>`);
						if (__props.categories_breakdown.pemasukan.length) _push(ssrRenderComponent(unref(Doughnut), {
							data: pemasukanChart.value,
							options: {
								responsive: true,
								maintainAspectRatio: false,
								plugins: { legend: { position: "bottom" } }
							}
						}, null, _parent, _scopeId));
						else _push(`<p class="text-center text-gray-400 text-sm py-8"${_scopeId}>Tidak ada data</p>`);
						_push(`</div></div><div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100"${_scopeId}><h3 class="font-bold text-sm text-gray-700 mb-3"${_scopeId}>Pengeluaran per Kategori</h3><div class="h-48"${_scopeId}>`);
						if (__props.categories_breakdown.pengeluaran.length) _push(ssrRenderComponent(unref(Doughnut), {
							data: pengeluaranChart.value,
							options: {
								responsive: true,
								maintainAspectRatio: false,
								plugins: { legend: { position: "bottom" } }
							}
						}, null, _parent, _scopeId));
						else _push(`<p class="text-center text-gray-400 text-sm py-8"${_scopeId}>Tidak ada data</p>`);
						_push(`</div></div></div></div><div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100"${_scopeId}><h2 class="font-bold text-lg mb-4 text-gray-800"${_scopeId}>Riwayat Transaksi</h2><div class="overflow-x-auto"${_scopeId}><table class="w-full text-sm"${_scopeId}><thead class="bg-gray-50 text-gray-600 uppercase text-xs"${_scopeId}><tr${_scopeId}><th class="px-4 py-3 text-left"${_scopeId}>Tanggal</th><th class="px-4 py-3 text-left"${_scopeId}>Kategori</th><th class="px-4 py-3 text-left"${_scopeId}>Keterangan</th><th class="px-4 py-3 text-right"${_scopeId}>Jumlah</th></tr></thead><tbody class="divide-y"${_scopeId}><!--[-->`);
						ssrRenderList(__props.transactions.data, (trx) => {
							_push(`<tr class="hover:bg-gray-50"${_scopeId}><td class="px-4 py-3"${_scopeId}>${ssrInterpolate(trx.tanggal)}</td><td class="px-4 py-3"${_scopeId}><span class="px-2 py-1 rounded-full text-xs font-semibold" style="${ssrRenderStyle({
								backgroundColor: trx.kategori.warna + "20",
								color: trx.kategori.warna
							})}"${_scopeId}>${ssrInterpolate(trx.kategori.nama)}</span></td><td class="px-4 py-3 text-gray-700"${_scopeId}>${ssrInterpolate(trx.keterangan)} `);
							if (trx.bukti) _push(`<div class="mt-1"${_scopeId}><button type="button" aria-haspopup="dialog" class="rounded-md border border-primary px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10"${_scopeId}> Lihat Bukti </button></div>`);
							else _push(`<!---->`);
							_push(`</td><td class="${ssrRenderClass([trx.jenis === "pemasukan" ? "text-[#0d5c3e]" : "text-[#c9a96e]", "px-4 py-3 text-right font-semibold"])}"${_scopeId}>${ssrInterpolate(trx.jenis === "pemasukan" ? "+" : "-")} ${ssrInterpolate(formatRupiah(trx.jumlah))}</td></tr>`);
						});
						_push(`<!--]-->`);
						if (__props.transactions.data.length === 0) _push(`<tr${_scopeId}><td colspan="4" class="px-4 py-12 text-center text-gray-500"${_scopeId}>Tidak ada transaksi pada periode ini</td></tr>`);
						else _push(`<!---->`);
						_push(`</tbody></table></div>`);
						_push(ssrRenderComponent(_sfc_main$1, {
							class: "mt-4",
							links: __props.transactions.links
						}, null, _parent, _scopeId));
						_push(`</div></div><dialog aria-labelledby="transaction-proof-title" class="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl bg-white p-0 shadow-xl backdrop:bg-black/50"${_scopeId}><div class="flex items-center justify-between gap-4 bg-primary px-5 py-3 text-white"${_scopeId}><h2 id="transaction-proof-title" class="text-lg font-semibold"${_scopeId}>Bukti Transaksi</h2><form method="dialog"${_scopeId}><button type="submit" autofocus class="rounded-md px-3 py-1 hover:bg-white/20"${_scopeId}>Tutup</button></form></div>`);
						if (proofUrl.value) {
							_push(`<div class="space-y-4 p-4"${_scopeId}>`);
							if (proofIsPdf.value) _push(`<iframe${ssrRenderAttr("src", proofUrl.value)} title="PDF bukti transaksi" class="h-[60vh] w-full rounded-md"${_scopeId}></iframe>`);
							else _push(`<img${ssrRenderAttr("src", proofUrl.value)} alt="Bukti transaksi" class="mx-auto max-h-[65vh] max-w-full object-contain"${_scopeId}>`);
							_push(`<a${ssrRenderAttr("href", proofUrl.value)} target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-primary underline"${_scopeId}> Buka di tab baru </a></div>`);
						} else _push(`<!---->`);
						_push(`</dialog>`);
					} else return [
						createVNode("section", { class: "bg-[#0d5c3e] text-white py-12" }, [createVNode("div", { class: "max-w-7xl mx-auto px-4" }, [createVNode("h1", { class: "text-4xl font-bold mb-2" }, "Laporan Keuangan"), createVNode("p", { class: "opacity-90" }, "Transparansi pengelolaan dana masjid untuk " + toDisplayString(__props.stats.bulan) + " " + toDisplayString(__props.stats.tahun), 1)])]),
						createVNode("div", { class: "max-w-7xl mx-auto px-4 -mt-8" }, [
							createVNode("div", { class: "bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100" }, [createVNode("div", { class: "flex flex-col md:flex-row gap-4 md:items-end" }, [
								createVNode("div", { class: "flex-1" }, [createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Tahun"), withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => selectedYear.value = $event,
									onChange: applyFilter,
									class: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0d5c3e] outline-none"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.filters.years, (y) => {
									return openBlock(), createBlock("option", {
										key: y,
										value: y
									}, toDisplayString(y), 9, ["value"]);
								}), 128))], 40, ["onUpdate:modelValue"]), [[vModelSelect, selectedYear.value]])]),
								createVNode("div", { class: "flex-1" }, [createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Bulan"), withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => selectedMonth.value = $event,
									onChange: applyFilter,
									class: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0d5c3e] outline-none"
								}, [createVNode("option", { value: null }, "Semua Bulan"), (openBlock(true), createBlock(Fragment, null, renderList(__props.filters.months, (name, idx) => {
									return openBlock(), createBlock("option", {
										key: idx,
										value: parseInt(idx)
									}, toDisplayString(name), 9, ["value"]);
								}), 128))], 40, ["onUpdate:modelValue"]), [[vModelSelect, selectedMonth.value]])]),
								createVNode("a", {
									href: _ctx.route("public.finance.download", {
										year: selectedYear.value,
										month: selectedMonth.value
									}),
									class: "bg-[#c9a96e] text-[#0d5c3e] px-6 py-2 rounded-lg font-semibold hover:bg-[#b8944f] transition flex items-center justify-center gap-2"
								}, [createVNode(unref(ArrowDownTrayIcon), { class: "w-5 h-5" }), createTextVNode(" Download PDF ")], 8, ["href"])
							])]),
							createVNode("div", { class: ["mb-8 grid gap-4 sm:grid-cols-2", __props.stats.saldo_bulan_lalu === null ? "lg:grid-cols-3" : "lg:grid-cols-4"] }, [
								__props.stats.saldo_bulan_lalu !== null ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-xl border-l-4 border-gray-400 bg-white p-6 shadow-sm"
								}, [createVNode("p", { class: "text-sm text-gray-500" }, "Saldo Bulan Lalu"), createVNode("p", { class: "mt-1 break-words text-2xl font-bold text-gray-700 sm:text-3xl" }, toDisplayString(formatRupiah(__props.stats.saldo_bulan_lalu)), 1)])) : createCommentVNode("", true),
								createVNode("div", { class: "bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#0d5c3e]" }, [createVNode("p", { class: "text-sm text-gray-500" }, "Total Pemasukan"), createVNode("p", { class: "break-words text-2xl sm:text-3xl font-bold text-[#0d5c3e] mt-1" }, toDisplayString(formatRupiah(__props.stats.total_pemasukan)), 1)]),
								createVNode("div", { class: "bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#c9a96e]" }, [createVNode("p", { class: "text-sm text-gray-500" }, "Total Pengeluaran"), createVNode("p", { class: "break-words text-2xl sm:text-3xl font-bold text-[#c9a96e] mt-1" }, toDisplayString(formatRupiah(__props.stats.total_pengeluaran)), 1)]),
								createVNode("div", { class: "bg-white p-6 rounded-xl shadow-sm border-l-4 border-gray-600" }, [createVNode("p", { class: "text-sm text-gray-500" }, "Total Saldo"), createVNode("p", { class: "break-words text-2xl sm:text-3xl font-bold text-gray-700 mt-1" }, toDisplayString(formatRupiah(__props.stats.total_saldo)), 1)])
							], 2),
							createVNode("section", { class: "mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm" }, [
								createVNode("h2", { class: "text-lg font-bold text-gray-800" }, "Keberadaan Saldo"),
								createVNode("p", { class: "mt-1 text-sm text-gray-500" }, "Saldo terkini yang dicatat pengurus"),
								createVNode("dl", { class: "mt-4 grid gap-4 sm:grid-cols-2" }, [createVNode("div", { class: "rounded-lg bg-gray-50 p-4" }, [createVNode("dt", { class: "text-sm text-gray-600" }, "Saldo Tunai"), createVNode("dd", { class: "mt-1 break-words text-lg font-bold text-[#0d5c3e]" }, toDisplayString(__props.cashBalance.saldo_tunai === null ? "Belum dicatat" : formatRupiah(__props.cashBalance.saldo_tunai)), 1)]), createVNode("div", { class: "rounded-lg bg-gray-50 p-4" }, [createVNode("dt", { class: "text-sm text-gray-600" }, "Saldo Rekening"), createVNode("dd", { class: "mt-1 break-words text-lg font-bold text-[#0d5c3e]" }, toDisplayString(__props.cashBalance.saldo_rekening === null ? "Belum dicatat" : formatRupiah(__props.cashBalance.saldo_rekening)), 1)])])
							]),
							createVNode("div", { class: "grid lg:grid-cols-3 gap-6 mb-8" }, [createVNode("div", { class: "min-w-0 lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100" }, [createVNode("h2", { class: "font-bold text-lg mb-4 text-gray-800" }, "Grafik Bulanan " + toDisplayString(__props.stats.tahun), 1), createVNode("div", { class: "h-80" }, [createVNode(unref(Bar), {
								data: barChartData.value,
								options: chartOptions
							}, null, 8, ["data"])])]), createVNode("div", { class: "space-y-6" }, [createVNode("div", { class: "bg-white rounded-xl shadow-sm p-6 border border-gray-100" }, [createVNode("h3", { class: "font-bold text-sm text-gray-700 mb-3" }, "Pemasukan per Kategori"), createVNode("div", { class: "h-48" }, [__props.categories_breakdown.pemasukan.length ? (openBlock(), createBlock(unref(Doughnut), {
								key: 0,
								data: pemasukanChart.value,
								options: {
									responsive: true,
									maintainAspectRatio: false,
									plugins: { legend: { position: "bottom" } }
								}
							}, null, 8, ["data"])) : (openBlock(), createBlock("p", {
								key: 1,
								class: "text-center text-gray-400 text-sm py-8"
							}, "Tidak ada data"))])]), createVNode("div", { class: "bg-white rounded-xl shadow-sm p-6 border border-gray-100" }, [createVNode("h3", { class: "font-bold text-sm text-gray-700 mb-3" }, "Pengeluaran per Kategori"), createVNode("div", { class: "h-48" }, [__props.categories_breakdown.pengeluaran.length ? (openBlock(), createBlock(unref(Doughnut), {
								key: 0,
								data: pengeluaranChart.value,
								options: {
									responsive: true,
									maintainAspectRatio: false,
									plugins: { legend: { position: "bottom" } }
								}
							}, null, 8, ["data"])) : (openBlock(), createBlock("p", {
								key: 1,
								class: "text-center text-gray-400 text-sm py-8"
							}, "Tidak ada data"))])])])]),
							createVNode("div", { class: "bg-white rounded-xl shadow-sm p-6 border border-gray-100" }, [
								createVNode("h2", { class: "font-bold text-lg mb-4 text-gray-800" }, "Riwayat Transaksi"),
								createVNode("div", { class: "overflow-x-auto" }, [createVNode("table", { class: "w-full text-sm" }, [createVNode("thead", { class: "bg-gray-50 text-gray-600 uppercase text-xs" }, [createVNode("tr", null, [
									createVNode("th", { class: "px-4 py-3 text-left" }, "Tanggal"),
									createVNode("th", { class: "px-4 py-3 text-left" }, "Kategori"),
									createVNode("th", { class: "px-4 py-3 text-left" }, "Keterangan"),
									createVNode("th", { class: "px-4 py-3 text-right" }, "Jumlah")
								])]), createVNode("tbody", { class: "divide-y" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.transactions.data, (trx) => {
									return openBlock(), createBlock("tr", {
										key: trx.id,
										class: "hover:bg-gray-50"
									}, [
										createVNode("td", { class: "px-4 py-3" }, toDisplayString(trx.tanggal), 1),
										createVNode("td", { class: "px-4 py-3" }, [createVNode("span", {
											class: "px-2 py-1 rounded-full text-xs font-semibold",
											style: {
												backgroundColor: trx.kategori.warna + "20",
												color: trx.kategori.warna
											}
										}, toDisplayString(trx.kategori.nama), 5)]),
										createVNode("td", { class: "px-4 py-3 text-gray-700" }, [createTextVNode(toDisplayString(trx.keterangan) + " ", 1), trx.bukti ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mt-1"
										}, [createVNode("button", {
											type: "button",
											"aria-haspopup": "dialog",
											onClick: ($event) => showProof(trx.bukti),
											class: "rounded-md border border-primary px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
										}, " Lihat Bukti ", 8, ["onClick"])])) : createCommentVNode("", true)]),
										createVNode("td", { class: ["px-4 py-3 text-right font-semibold", trx.jenis === "pemasukan" ? "text-[#0d5c3e]" : "text-[#c9a96e]"] }, toDisplayString(trx.jenis === "pemasukan" ? "+" : "-") + " " + toDisplayString(formatRupiah(trx.jumlah)), 3)
									]);
								}), 128)), __props.transactions.data.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
									colspan: "4",
									class: "px-4 py-12 text-center text-gray-500"
								}, "Tidak ada transaksi pada periode ini")])) : createCommentVNode("", true)])])]),
								createVNode(_sfc_main$1, {
									class: "mt-4",
									links: __props.transactions.links
								}, null, 8, ["links"])
							])
						]),
						createVNode("dialog", {
							ref_key: "proofDialog",
							ref: proofDialog,
							"aria-labelledby": "transaction-proof-title",
							onClose: ($event) => selectedProof.value = null,
							class: "m-auto w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl bg-white p-0 shadow-xl backdrop:bg-black/50"
						}, [createVNode("div", { class: "flex items-center justify-between gap-4 bg-primary px-5 py-3 text-white" }, [createVNode("h2", {
							id: "transaction-proof-title",
							class: "text-lg font-semibold"
						}, "Bukti Transaksi"), createVNode("form", { method: "dialog" }, [createVNode("button", {
							type: "submit",
							autofocus: "",
							class: "rounded-md px-3 py-1 hover:bg-white/20"
						}, "Tutup")])]), proofUrl.value ? (openBlock(), createBlock("div", {
							key: 0,
							class: "space-y-4 p-4"
						}, [proofIsPdf.value ? (openBlock(), createBlock("iframe", {
							key: 0,
							src: proofUrl.value,
							title: "PDF bukti transaksi",
							class: "h-[60vh] w-full rounded-md"
						}, null, 8, ["src"])) : (openBlock(), createBlock("img", {
							key: 1,
							src: proofUrl.value,
							alt: "Bukti transaksi",
							class: "mx-auto max-h-[65vh] max-w-full object-contain"
						}, null, 8, ["src"])), createVNode("a", {
							href: proofUrl.value,
							target: "_blank",
							rel: "noopener noreferrer",
							class: "text-sm font-medium text-primary underline"
						}, " Buka di tab baru ", 8, ["href"])])) : createCommentVNode("", true)], 40, ["onClose"])
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Finance/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
