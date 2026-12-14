import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-BOaGB7Aw.js";
import { t as _sfc_main$1 } from "./PublicLayout-nSL3x1BI.js";
import { t as _sfc_main$2 } from "./PublicContentDialog--8iIfPSL.js";
import { Fragment, TransitionGroup, computed, createBlock, createCommentVNode, createTextVNode, createVNode, onBeforeUnmount, onMounted, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, vShow, withCtx, withDirectives } from "vue";
import { Link, usePage } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, MapPinIcon, MegaphoneIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Pages/Public/Home.vue
var _sfc_main = {
	__name: "Home",
	__ssrInlineRender: true,
	props: {
		jadwal_sholat: Object,
		sholat_region: String,
		announcements: Array,
		upcoming_activities: Array,
		next_jumat: Object,
		finance_highlight: Object
	},
	setup(__props) {
		const selectedContent = ref(null);
		const formatRupiah = (num) => "Rp " + Number(num).toLocaleString("id-ID");
		const page = usePage();
		const profile = computed(() => page.props.mosqueProfile);
		const heroSlides = computed(() => [{
			src: "/assets/logo-nu.svg",
			alt: "Logo NU"
		}, {
			src: profile.value.logo_url || "/assets/mbh-original.png",
			alt: profile.value.nama_masjid
		}]);
		const currentSlide = ref(0);
		let slideTimer = null;
		const nextSlide = () => {
			currentSlide.value = (currentSlide.value + 1) % heroSlides.value.length;
		};
		const prevSlide = () => {
			currentSlide.value = (currentSlide.value - 1 + heroSlides.value.length) % heroSlides.value.length;
		};
		const goToSlide = (index) => {
			currentSlide.value = index;
			restartSlider();
		};
		const pauseSlider = () => clearInterval(slideTimer);
		const restartSlider = () => {
			pauseSlider();
			slideTimer = setInterval(nextSlide, 4e3);
		};
		onMounted(() => {
			slideTimer = setInterval(nextSlide, 4e3);
		});
		onBeforeUnmount(() => clearInterval(slideTimer));
		const sholatTimes = [
			{
				name: "Subuh",
				key: "subuh",
				icon: "🌅"
			},
			{
				name: "Dzuhur",
				key: "dzuhur",
				icon: "☀️"
			},
			{
				name: "Ashar",
				key: "ashar",
				icon: "🌤️"
			},
			{
				name: "Maghrib",
				key: "maghrib",
				icon: "🌇"
			},
			{
				name: "Isya",
				key: "isya",
				icon: "🌙"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$1, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="bg-[#0d5c3e] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-20 relative overflow-hidden" data-v-e8b6499b${_scopeId}><div class="absolute inset-0 opacity-5" style="${ssrRenderStyle({ "background-image": "url('data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" })}" data-v-e8b6499b${_scopeId}></div><div class="grid max-w-7xl mx-auto px-4 sm:px-6 relative items-center gap-6 md:grid-cols-2 md:gap-8" data-v-e8b6499b${_scopeId}><div class="min-w-0 max-w-3xl text-center md:text-left" data-v-e8b6499b${_scopeId}><h1 class="mb-3 break-words text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" data-v-e8b6499b${_scopeId}> Selamat Datang di <span class="block" data-v-e8b6499b${_scopeId}>${ssrInterpolate(profile.value.nama_masjid)}</span></h1>`);
						if (profile.value.alamat) {
							_push(`<p class="mb-6 flex items-start justify-center gap-2 text-base opacity-90 md:justify-start lg:mb-8 lg:text-xl" data-v-e8b6499b${_scopeId}>`);
							_push(ssrRenderComponent(unref(MapPinIcon), { class: "mt-0.5 h-5 w-5 shrink-0" }, null, _parent, _scopeId));
							_push(`<span class="min-w-0 break-words" data-v-e8b6499b${_scopeId}>${ssrInterpolate(profile.value.alamat)}</span></p>`);
						} else _push(`<!---->`);
						_push(`<div class="flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-start" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.schedule.pengajian"),
							class: "bg-[#c9a96e] text-[#0d5c3e] px-3 py-3 text-sm sm:px-6 sm:text-base rounded-lg font-semibold hover:bg-[#b8944f] transition shadow-lg"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Lihat Jadwal `);
								else return [createTextVNode(" Lihat Jadwal ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.finance"),
							class: "bg-white/10 backdrop-blur border-2 border-white/30 text-white px-3 py-3 text-sm sm:px-6 sm:text-base rounded-lg font-semibold hover:bg-white/20 transition"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Laporan Keuangan `);
								else return [createTextVNode(" Laporan Keuangan ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></div><div class="flex min-w-0 justify-center md:justify-end" data-v-e8b6499b${_scopeId}><div class="relative w-full max-w-[16rem] sm:max-w-xs md:max-w-sm group" data-v-e8b6499b${_scopeId}><div class="relative overflow-hidden aspect-video" data-v-e8b6499b${_scopeId}><!--[-->`);
						ssrRenderList(heroSlides.value, (slide, index) => {
							_push(`<img${ssrRenderAttr("src", slide.src)}${ssrRenderAttr("alt", slide.alt)} class="hero-slide-image absolute inset-0 w-full h-full object-contain p-3 md:p-6" style="${ssrRenderStyle(currentSlide.value === index ? null : { display: "none" })}" data-v-e8b6499b${_scopeId}>`);
						});
						_push(`<!--]--><button type="button" aria-label="Sebelumnya" class="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/30 text-white md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/50 transition" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(ChevronLeftIcon), { class: "w-5 h-5" }, null, _parent, _scopeId));
						_push(`</button><button type="button" aria-label="Berikutnya" class="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/30 text-white md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/50 transition" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(ChevronRightIcon), { class: "w-5 h-5" }, null, _parent, _scopeId));
						_push(`</button></div><div class="flex justify-center gap-1 md:mt-2" data-v-e8b6499b${_scopeId}><!--[-->`);
						ssrRenderList(heroSlides.value, (slide, index) => {
							_push(`<button type="button"${ssrRenderAttr("aria-label", "Slide " + (index + 1))}${ssrRenderAttr("aria-pressed", currentSlide.value === index)} class="grid h-11 w-11 place-items-center" data-v-e8b6499b${_scopeId}><span class="${ssrRenderClass([currentSlide.value === index ? "w-8 bg-[#c9a96e]" : "w-2.5 bg-white/40 hover:bg-white/70", "h-2.5 rounded-full transition-all"])}" data-v-e8b6499b${_scopeId}></span></button>`);
						});
						_push(`<!--]--></div></div></div></div></section><section class="max-w-7xl mx-auto px-4 -mt-12 relative z-10" data-v-e8b6499b${_scopeId}><div class="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 border border-gray-100" data-v-e8b6499b${_scopeId}><div class="flex items-center gap-3 mb-6" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(ClockIcon), { class: "w-6 h-6 text-[#0d5c3e]" }, null, _parent, _scopeId));
						_push(`<h2 class="text-xl font-bold text-gray-800" data-v-e8b6499b${_scopeId}>Jadwal Sholat Sidoarjo Hari Ini</h2></div>`);
						if (__props.jadwal_sholat) {
							_push(`<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4" data-v-e8b6499b${_scopeId}><!--[-->`);
							ssrRenderList(sholatTimes, (sholat) => {
								_push(`<div class="min-w-0 text-center p-2 sm:p-4 bg-gradient-to-br from-[#0d5c3e]/5 to-[#0d5c3e]/10 rounded-xl border border-[#0d5c3e]/10" data-v-e8b6499b${_scopeId}><div aria-hidden="true" class="text-2xl mb-2" data-v-e8b6499b${_scopeId}>${ssrInterpolate(sholat.icon)}</div><p class="text-sm text-gray-600 font-medium" data-v-e8b6499b${_scopeId}>${ssrInterpolate(sholat.name)}</p><p class="break-words text-lg sm:text-2xl font-bold text-[#0d5c3e] mt-1" data-v-e8b6499b${_scopeId}>${ssrInterpolate(__props.jadwal_sholat[sholat.key])}</p></div>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<p class="rounded-lg bg-amber-50 p-4 text-sm text-amber-900" data-v-e8b6499b${_scopeId}> Jadwal hari ini belum tersimpan di situs ini. <a${ssrRenderAttr("href", "https://sihat.kemenag.go.id/widget/jadwal?wilayah=" + encodeURIComponent(__props.sholat_region))} class="font-semibold underline" data-v-e8b6499b${_scopeId}>Lihat waktu sholat hari ini di SIHAT</a>. </p>`);
						_push(`<div class="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm" data-v-e8b6499b${_scopeId}>`);
						if (__props.jadwal_sholat?.source === "aladhan") _push(`<a href="https://aladhan.com/prayer-times-api" class="text-gray-600 underline" data-v-e8b6499b${_scopeId}>Perhitungan AlAdhan · Metode Kemenag</a>`);
						else _push(`<a href="https://sihat.kemenag.go.id/jadwal-salat" class="text-gray-600 underline" data-v-e8b6499b${_scopeId}>Sumber: Kementerian Agama Republik Indonesia (SIHAT)</a>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.schedule.sholat"),
							class: "inline-flex min-h-11 items-center font-semibold text-[#0d5c3e]"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Lihat jadwal lengkap →`);
								else return [createTextVNode("Lihat jadwal lengkap →")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></div></section><section class="max-w-7xl mx-auto px-4 py-16" data-v-e8b6499b${_scopeId}><div class="text-center mb-10" data-v-e8b6499b${_scopeId}><h2 class="text-3xl font-bold text-gray-800" data-v-e8b6499b${_scopeId}>Transparansi Keuangan</h2><p class="text-gray-500 mt-2" data-v-e8b6499b${_scopeId}>Laporan ${ssrInterpolate(__props.finance_highlight.bulan)}</p></div><div class="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-v-e8b6499b${_scopeId}><div class="min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-[#0d5c3e]" data-v-e8b6499b${_scopeId}><p class="text-gray-500 text-sm font-medium" data-v-e8b6499b${_scopeId}>Total Pemasukan</p><p class="break-words text-2xl sm:text-4xl font-bold text-[#0d5c3e] mt-2" data-v-e8b6499b${_scopeId}>${ssrInterpolate(formatRupiah(__props.finance_highlight.total_pemasukan))}</p></div><div class="min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-[#c9a96e]" data-v-e8b6499b${_scopeId}><p class="text-gray-500 text-sm font-medium" data-v-e8b6499b${_scopeId}>Total Pengeluaran</p><p class="break-words text-2xl sm:text-4xl font-bold text-[#c9a96e] mt-2" data-v-e8b6499b${_scopeId}>${ssrInterpolate(formatRupiah(__props.finance_highlight.total_pengeluaran))}</p></div><div class="min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-gray-600" data-v-e8b6499b${_scopeId}><p class="text-gray-500 text-sm font-medium" data-v-e8b6499b${_scopeId}>Total Saldo</p><p class="break-words text-2xl sm:text-4xl font-bold text-gray-800 mt-2" data-v-e8b6499b${_scopeId}>${ssrInterpolate(formatRupiah(__props.finance_highlight.total_saldo))}</p><p class="mt-2 text-xs text-gray-500" data-v-e8b6499b${_scopeId}>Akumulasi pemasukan dan pengeluaran</p></div></div><div class="text-center mt-8" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.finance"),
							class: "inline-flex items-center gap-2 text-[#0d5c3e] font-semibold hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Lihat Laporan Lengkap → `);
								else return [createTextVNode(" Lihat Laporan Lengkap → ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></section><section class="bg-gray-100 py-16" data-v-e8b6499b${_scopeId}><div class="max-w-7xl mx-auto px-4" data-v-e8b6499b${_scopeId}><div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8" data-v-e8b6499b${_scopeId}><div class="flex items-center gap-3" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(CalendarIcon), { class: "w-6 h-6 text-[#0d5c3e]" }, null, _parent, _scopeId));
						_push(`<h2 class="text-2xl font-bold text-gray-800" data-v-e8b6499b${_scopeId}>Kegiatan</h2></div>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.schedule.pengajian"),
							class: "text-[#0d5c3e] font-semibold hover:underline text-sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Lihat Semua →`);
								else return [createTextVNode("Lihat Semua →")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						if (__props.upcoming_activities.length) {
							_push(`<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-e8b6499b${_scopeId}><!--[-->`);
							ssrRenderList(__props.upcoming_activities, (act) => {
								_push(`<div class="relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition border border-gray-100" data-v-e8b6499b${_scopeId}><button type="button"${ssrRenderAttr("aria-label", act.nama)} aria-haspopup="dialog" class="absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary" data-v-e8b6499b${_scopeId}></button>`);
								if (act.poster) _push(`<img${ssrRenderAttr("src", act.poster)} alt="" loading="lazy" class="h-40 w-full object-cover" data-v-e8b6499b${_scopeId}>`);
								else _push(`<!---->`);
								_push(`<div class="p-5" data-v-e8b6499b${_scopeId}><span class="text-xs text-[#0d5c3e] font-semibold uppercase" data-v-e8b6499b${_scopeId}>${ssrInterpolate(act.kategori)}</span>`);
								if (act.status === "dibatalkan") _push(`<span class="ml-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800" data-v-e8b6499b${_scopeId}> Dibatalkan </span>`);
								else _push(`<!---->`);
								_push(`<h3 class="font-bold text-lg text-gray-800 mt-1" data-v-e8b6499b${_scopeId}>${ssrInterpolate(act.nama)}</h3>`);
								if (act.recurrence_label) _push(`<p class="mt-2 text-sm font-semibold text-[#0d5c3e]" data-v-e8b6499b${_scopeId}>${ssrInterpolate(act.recurrence_label)}</p>`);
								else _push(`<!---->`);
								if (act.tanggal || act.waktu) _push(`<p class="mt-2 text-sm text-gray-500" data-v-e8b6499b${_scopeId}>${ssrInterpolate([act.tanggal, act.waktu].filter(Boolean).join(" · "))}</p>`);
								else _push(`<!---->`);
								_push(`<p class="text-sm text-gray-500 flex items-center gap-1 mt-1" data-v-e8b6499b${_scopeId}>`);
								_push(ssrRenderComponent(unref(MapPinIcon), { class: "w-4 h-4" }, null, _parent, _scopeId));
								_push(` ${ssrInterpolate(act.lokasi)}</p></div></div>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<p class="text-gray-500 text-center py-12" data-v-e8b6499b${_scopeId}>Belum ada kegiatan terjadwal</p>`);
						_push(`</div></section>`);
						if (__props.next_jumat) {
							_push(`<section class="max-w-7xl mx-auto px-4 py-16" data-v-e8b6499b${_scopeId}><div class="bg-gradient-to-r from-[#0d5c3e] to-[#1a7a52] rounded-2xl p-8 md:p-12 text-white" data-v-e8b6499b${_scopeId}><div class="flex items-center gap-2 mb-4" data-v-e8b6499b${_scopeId}>`);
							_push(ssrRenderComponent(unref(MegaphoneIcon), { class: "w-6 h-6" }, null, _parent, _scopeId));
							_push(`<span class="text-sm font-semibold uppercase tracking-wider" data-v-e8b6499b${_scopeId}>Khatib Jumat Berikutnya</span></div><h2 class="text-3xl font-bold mb-2" data-v-e8b6499b${_scopeId}>${ssrInterpolate(__props.next_jumat.tanggal_jumat)}</h2><p class="text-xl opacity-90 mb-6" data-v-e8b6499b${_scopeId}>Tema: ${ssrInterpolate(__props.next_jumat.tema || "Belum ditentukan")}</p><div class="grid md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/20" data-v-e8b6499b${_scopeId}><div data-v-e8b6499b${_scopeId}><p class="text-sm opacity-75" data-v-e8b6499b${_scopeId}>Khatib</p><p class="font-bold text-lg" data-v-e8b6499b${_scopeId}>${ssrInterpolate(__props.next_jumat.khatib?.nama || "-")}</p></div><div data-v-e8b6499b${_scopeId}><p class="text-sm opacity-75" data-v-e8b6499b${_scopeId}>Imam</p><p class="font-bold text-lg" data-v-e8b6499b${_scopeId}>${ssrInterpolate(__props.next_jumat.imam?.nama || "-")}</p></div><div data-v-e8b6499b${_scopeId}><p class="text-sm opacity-75" data-v-e8b6499b${_scopeId}>Muadzin</p><p class="font-bold text-lg" data-v-e8b6499b${_scopeId}>${ssrInterpolate(__props.next_jumat.muadzin?.nama || "-")}</p></div></div></div></section>`);
						} else _push(`<!---->`);
						_push(`<section class="max-w-7xl mx-auto px-4 py-16" data-v-e8b6499b${_scopeId}><div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8" data-v-e8b6499b${_scopeId}><div class="flex items-center gap-3" data-v-e8b6499b${_scopeId}>`);
						_push(ssrRenderComponent(unref(MegaphoneIcon), { class: "w-6 h-6 text-[#0d5c3e]" }, null, _parent, _scopeId));
						_push(`<h2 class="text-2xl font-bold text-gray-800" data-v-e8b6499b${_scopeId}>Pengumuman Terbaru</h2></div>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.announcements"),
							class: "text-[#0d5c3e] font-semibold hover:underline text-sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Lihat Semua →`);
								else return [createTextVNode("Lihat Semua →")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						if (__props.announcements.length) {
							_push(`<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-e8b6499b${_scopeId}><!--[-->`);
							ssrRenderList(__props.announcements, (ann) => {
								_push(`<div class="relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition border border-gray-100" data-v-e8b6499b${_scopeId}><button type="button"${ssrRenderAttr("aria-label", ann.judul)} aria-haspopup="dialog" class="absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary" data-v-e8b6499b${_scopeId}></button>`);
								if (ann.gambar) _push(`<img${ssrRenderAttr("src", ann.gambar)} alt="" loading="lazy" class="h-40 w-full object-cover" data-v-e8b6499b${_scopeId}>`);
								else _push(`<!---->`);
								_push(`<div class="p-5" data-v-e8b6499b${_scopeId}>`);
								if (ann.tipe === "urgent") _push(`<span class="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded mb-2" data-v-e8b6499b${_scopeId}>PENTING</span>`);
								else _push(`<!---->`);
								_push(`<h3 class="font-bold text-lg text-gray-800" data-v-e8b6499b${_scopeId}>${ssrInterpolate(ann.judul)}</h3>`);
								if (ann.isi) _push(`<p class="mt-2 text-sm text-gray-600 line-clamp-3" data-v-e8b6499b${_scopeId}>${ssrInterpolate(ann.isi)}</p>`);
								else _push(`<!---->`);
								if (ann.published_at) _push(`<p class="mt-2 text-sm text-gray-500" data-v-e8b6499b${_scopeId}>${ssrInterpolate(ann.published_at)}</p>`);
								else _push(`<!---->`);
								_push(`</div></div>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<p class="py-8 text-center text-gray-500" data-v-e8b6499b${_scopeId}>Belum ada pengumuman yang terbit.</p>`);
						_push(`</section>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							item: selectedContent.value,
							onClose: ($event) => selectedContent.value = null
						}, null, _parent, _scopeId));
					} else return [
						createVNode("section", { class: "bg-[#0d5c3e] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-20 relative overflow-hidden" }, [createVNode("div", {
							class: "absolute inset-0 opacity-5",
							style: { "background-image": "url('data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }
						}), createVNode("div", { class: "grid max-w-7xl mx-auto px-4 sm:px-6 relative items-center gap-6 md:grid-cols-2 md:gap-8" }, [createVNode("div", { class: "min-w-0 max-w-3xl text-center md:text-left" }, [
							createVNode("h1", { class: "mb-3 break-words text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" }, [createTextVNode(" Selamat Datang di "), createVNode("span", { class: "block" }, toDisplayString(profile.value.nama_masjid), 1)]),
							profile.value.alamat ? (openBlock(), createBlock("p", {
								key: 0,
								class: "mb-6 flex items-start justify-center gap-2 text-base opacity-90 md:justify-start lg:mb-8 lg:text-xl"
							}, [createVNode(unref(MapPinIcon), { class: "mt-0.5 h-5 w-5 shrink-0" }), createVNode("span", { class: "min-w-0 break-words" }, toDisplayString(profile.value.alamat), 1)])) : createCommentVNode("", true),
							createVNode("div", { class: "flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-start" }, [createVNode(unref(Link), {
								href: _ctx.route("public.schedule.pengajian"),
								class: "bg-[#c9a96e] text-[#0d5c3e] px-3 py-3 text-sm sm:px-6 sm:text-base rounded-lg font-semibold hover:bg-[#b8944f] transition shadow-lg"
							}, {
								default: withCtx(() => [createTextVNode(" Lihat Jadwal ")]),
								_: 1
							}, 8, ["href"]), createVNode(unref(Link), {
								href: _ctx.route("public.finance"),
								class: "bg-white/10 backdrop-blur border-2 border-white/30 text-white px-3 py-3 text-sm sm:px-6 sm:text-base rounded-lg font-semibold hover:bg-white/20 transition"
							}, {
								default: withCtx(() => [createTextVNode(" Laporan Keuangan ")]),
								_: 1
							}, 8, ["href"])])
						]), createVNode("div", { class: "flex min-w-0 justify-center md:justify-end" }, [createVNode("div", {
							class: "relative w-full max-w-[16rem] sm:max-w-xs md:max-w-sm group",
							onMouseenter: pauseSlider,
							onMouseleave: ($event) => restartSlider()
						}, [createVNode("div", { class: "relative overflow-hidden aspect-video" }, [
							createVNode(TransitionGroup, { name: "hero-slide" }, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(heroSlides.value, (slide, index) => {
									return withDirectives((openBlock(), createBlock("img", {
										key: slide.src,
										src: slide.src,
										alt: slide.alt,
										class: "hero-slide-image absolute inset-0 w-full h-full object-contain p-3 md:p-6"
									}, null, 8, ["src", "alt"])), [[vShow, currentSlide.value === index]]);
								}), 128))]),
								_: 1
							}),
							createVNode("button", {
								type: "button",
								"aria-label": "Sebelumnya",
								onClick: ($event) => prevSlide(),
								class: "absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/30 text-white md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/50 transition"
							}, [createVNode(unref(ChevronLeftIcon), { class: "w-5 h-5" })], 8, ["onClick"]),
							createVNode("button", {
								type: "button",
								"aria-label": "Berikutnya",
								onClick: ($event) => goToSlide((currentSlide.value + 1) % heroSlides.value.length),
								class: "absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/30 text-white md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/50 transition"
							}, [createVNode(unref(ChevronRightIcon), { class: "w-5 h-5" })], 8, ["onClick"])
						]), createVNode("div", { class: "flex justify-center gap-1 md:mt-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(heroSlides.value, (slide, index) => {
							return openBlock(), createBlock("button", {
								key: "dot-" + slide.src,
								type: "button",
								"aria-label": "Slide " + (index + 1),
								onClick: ($event) => goToSlide(index),
								"aria-pressed": currentSlide.value === index,
								class: "grid h-11 w-11 place-items-center"
							}, [createVNode("span", { class: ["h-2.5 rounded-full transition-all", currentSlide.value === index ? "w-8 bg-[#c9a96e]" : "w-2.5 bg-white/40 hover:bg-white/70"] }, null, 2)], 8, [
								"aria-label",
								"onClick",
								"aria-pressed"
							]);
						}), 128))])], 40, ["onMouseleave"])])])]),
						createVNode("section", { class: "max-w-7xl mx-auto px-4 -mt-12 relative z-10" }, [createVNode("div", { class: "bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 border border-gray-100" }, [
							createVNode("div", { class: "flex items-center gap-3 mb-6" }, [createVNode(unref(ClockIcon), { class: "w-6 h-6 text-[#0d5c3e]" }), createVNode("h2", { class: "text-xl font-bold text-gray-800" }, "Jadwal Sholat Sidoarjo Hari Ini")]),
							__props.jadwal_sholat ? (openBlock(), createBlock("div", {
								key: 0,
								class: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4"
							}, [(openBlock(), createBlock(Fragment, null, renderList(sholatTimes, (sholat) => {
								return createVNode("div", {
									key: sholat.key,
									class: "min-w-0 text-center p-2 sm:p-4 bg-gradient-to-br from-[#0d5c3e]/5 to-[#0d5c3e]/10 rounded-xl border border-[#0d5c3e]/10"
								}, [
									createVNode("div", {
										"aria-hidden": "true",
										class: "text-2xl mb-2"
									}, toDisplayString(sholat.icon), 1),
									createVNode("p", { class: "text-sm text-gray-600 font-medium" }, toDisplayString(sholat.name), 1),
									createVNode("p", { class: "break-words text-lg sm:text-2xl font-bold text-[#0d5c3e] mt-1" }, toDisplayString(__props.jadwal_sholat[sholat.key]), 1)
								]);
							}), 64))])) : (openBlock(), createBlock("p", {
								key: 1,
								class: "rounded-lg bg-amber-50 p-4 text-sm text-amber-900"
							}, [
								createTextVNode(" Jadwal hari ini belum tersimpan di situs ini. "),
								createVNode("a", {
									href: "https://sihat.kemenag.go.id/widget/jadwal?wilayah=" + encodeURIComponent(__props.sholat_region),
									class: "font-semibold underline"
								}, "Lihat waktu sholat hari ini di SIHAT", 8, ["href"]),
								createTextVNode(". ")
							])),
							createVNode("div", { class: "mt-4 flex flex-wrap items-center justify-between gap-3 text-sm" }, [__props.jadwal_sholat?.source === "aladhan" ? (openBlock(), createBlock("a", {
								key: 0,
								href: "https://aladhan.com/prayer-times-api",
								class: "text-gray-600 underline"
							}, "Perhitungan AlAdhan · Metode Kemenag")) : (openBlock(), createBlock("a", {
								key: 1,
								href: "https://sihat.kemenag.go.id/jadwal-salat",
								class: "text-gray-600 underline"
							}, "Sumber: Kementerian Agama Republik Indonesia (SIHAT)")), createVNode(unref(Link), {
								href: _ctx.route("public.schedule.sholat"),
								class: "inline-flex min-h-11 items-center font-semibold text-[#0d5c3e]"
							}, {
								default: withCtx(() => [createTextVNode("Lihat jadwal lengkap →")]),
								_: 1
							}, 8, ["href"])])
						])]),
						createVNode("section", { class: "max-w-7xl mx-auto px-4 py-16" }, [
							createVNode("div", { class: "text-center mb-10" }, [createVNode("h2", { class: "text-3xl font-bold text-gray-800" }, "Transparansi Keuangan"), createVNode("p", { class: "text-gray-500 mt-2" }, "Laporan " + toDisplayString(__props.finance_highlight.bulan), 1)]),
							createVNode("div", { class: "grid md:grid-cols-3 gap-6 max-w-5xl mx-auto" }, [
								createVNode("div", { class: "min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-[#0d5c3e]" }, [createVNode("p", { class: "text-gray-500 text-sm font-medium" }, "Total Pemasukan"), createVNode("p", { class: "break-words text-2xl sm:text-4xl font-bold text-[#0d5c3e] mt-2" }, toDisplayString(formatRupiah(__props.finance_highlight.total_pemasukan)), 1)]),
								createVNode("div", { class: "min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-[#c9a96e]" }, [createVNode("p", { class: "text-gray-500 text-sm font-medium" }, "Total Pengeluaran"), createVNode("p", { class: "break-words text-2xl sm:text-4xl font-bold text-[#c9a96e] mt-2" }, toDisplayString(formatRupiah(__props.finance_highlight.total_pengeluaran)), 1)]),
								createVNode("div", { class: "min-w-0 bg-white p-5 sm:p-8 rounded-2xl shadow-md border-t-4 border-gray-600" }, [
									createVNode("p", { class: "text-gray-500 text-sm font-medium" }, "Total Saldo"),
									createVNode("p", { class: "break-words text-2xl sm:text-4xl font-bold text-gray-800 mt-2" }, toDisplayString(formatRupiah(__props.finance_highlight.total_saldo)), 1),
									createVNode("p", { class: "mt-2 text-xs text-gray-500" }, "Akumulasi pemasukan dan pengeluaran")
								])
							]),
							createVNode("div", { class: "text-center mt-8" }, [createVNode(unref(Link), {
								href: _ctx.route("public.finance"),
								class: "inline-flex items-center gap-2 text-[#0d5c3e] font-semibold hover:underline"
							}, {
								default: withCtx(() => [createTextVNode(" Lihat Laporan Lengkap → ")]),
								_: 1
							}, 8, ["href"])])
						]),
						createVNode("section", { class: "bg-gray-100 py-16" }, [createVNode("div", { class: "max-w-7xl mx-auto px-4" }, [createVNode("div", { class: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8" }, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(unref(CalendarIcon), { class: "w-6 h-6 text-[#0d5c3e]" }), createVNode("h2", { class: "text-2xl font-bold text-gray-800" }, "Kegiatan")]), createVNode(unref(Link), {
							href: _ctx.route("public.schedule.pengajian"),
							class: "text-[#0d5c3e] font-semibold hover:underline text-sm"
						}, {
							default: withCtx(() => [createTextVNode("Lihat Semua →")]),
							_: 1
						}, 8, ["href"])]), __props.upcoming_activities.length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.upcoming_activities, (act) => {
							return openBlock(), createBlock("div", {
								key: act.id,
								class: "relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition border border-gray-100"
							}, [
								createVNode("button", {
									type: "button",
									"aria-label": act.nama,
									"aria-haspopup": "dialog",
									class: "absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
									onClick: ($event) => selectedContent.value = act
								}, null, 8, ["aria-label", "onClick"]),
								act.poster ? (openBlock(), createBlock("img", {
									key: 0,
									src: act.poster,
									alt: "",
									loading: "lazy",
									class: "h-40 w-full object-cover"
								}, null, 8, ["src"])) : createCommentVNode("", true),
								createVNode("div", { class: "p-5" }, [
									createVNode("span", { class: "text-xs text-[#0d5c3e] font-semibold uppercase" }, toDisplayString(act.kategori), 1),
									act.status === "dibatalkan" ? (openBlock(), createBlock("span", {
										key: 0,
										class: "ml-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800"
									}, " Dibatalkan ")) : createCommentVNode("", true),
									createVNode("h3", { class: "font-bold text-lg text-gray-800 mt-1" }, toDisplayString(act.nama), 1),
									act.recurrence_label ? (openBlock(), createBlock("p", {
										key: 1,
										class: "mt-2 text-sm font-semibold text-[#0d5c3e]"
									}, toDisplayString(act.recurrence_label), 1)) : createCommentVNode("", true),
									act.tanggal || act.waktu ? (openBlock(), createBlock("p", {
										key: 2,
										class: "mt-2 text-sm text-gray-500"
									}, toDisplayString([act.tanggal, act.waktu].filter(Boolean).join(" · ")), 1)) : createCommentVNode("", true),
									createVNode("p", { class: "text-sm text-gray-500 flex items-center gap-1 mt-1" }, [createVNode(unref(MapPinIcon), { class: "w-4 h-4" }), createTextVNode(" " + toDisplayString(act.lokasi), 1)])
								])
							]);
						}), 128))])) : (openBlock(), createBlock("p", {
							key: 1,
							class: "text-gray-500 text-center py-12"
						}, "Belum ada kegiatan terjadwal"))])]),
						__props.next_jumat ? (openBlock(), createBlock("section", {
							key: 0,
							class: "max-w-7xl mx-auto px-4 py-16"
						}, [createVNode("div", { class: "bg-gradient-to-r from-[#0d5c3e] to-[#1a7a52] rounded-2xl p-8 md:p-12 text-white" }, [
							createVNode("div", { class: "flex items-center gap-2 mb-4" }, [createVNode(unref(MegaphoneIcon), { class: "w-6 h-6" }), createVNode("span", { class: "text-sm font-semibold uppercase tracking-wider" }, "Khatib Jumat Berikutnya")]),
							createVNode("h2", { class: "text-3xl font-bold mb-2" }, toDisplayString(__props.next_jumat.tanggal_jumat), 1),
							createVNode("p", { class: "text-xl opacity-90 mb-6" }, "Tema: " + toDisplayString(__props.next_jumat.tema || "Belum ditentukan"), 1),
							createVNode("div", { class: "grid md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/20" }, [
								createVNode("div", null, [createVNode("p", { class: "text-sm opacity-75" }, "Khatib"), createVNode("p", { class: "font-bold text-lg" }, toDisplayString(__props.next_jumat.khatib?.nama || "-"), 1)]),
								createVNode("div", null, [createVNode("p", { class: "text-sm opacity-75" }, "Imam"), createVNode("p", { class: "font-bold text-lg" }, toDisplayString(__props.next_jumat.imam?.nama || "-"), 1)]),
								createVNode("div", null, [createVNode("p", { class: "text-sm opacity-75" }, "Muadzin"), createVNode("p", { class: "font-bold text-lg" }, toDisplayString(__props.next_jumat.muadzin?.nama || "-"), 1)])
							])
						])])) : createCommentVNode("", true),
						createVNode("section", { class: "max-w-7xl mx-auto px-4 py-16" }, [createVNode("div", { class: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-8" }, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(unref(MegaphoneIcon), { class: "w-6 h-6 text-[#0d5c3e]" }), createVNode("h2", { class: "text-2xl font-bold text-gray-800" }, "Pengumuman Terbaru")]), createVNode(unref(Link), {
							href: _ctx.route("public.announcements"),
							class: "text-[#0d5c3e] font-semibold hover:underline text-sm"
						}, {
							default: withCtx(() => [createTextVNode("Lihat Semua →")]),
							_: 1
						}, 8, ["href"])]), __props.announcements.length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.announcements, (ann) => {
							return openBlock(), createBlock("div", {
								key: ann.id,
								class: "relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition border border-gray-100"
							}, [
								createVNode("button", {
									type: "button",
									"aria-label": ann.judul,
									"aria-haspopup": "dialog",
									class: "absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
									onClick: ($event) => selectedContent.value = ann
								}, null, 8, ["aria-label", "onClick"]),
								ann.gambar ? (openBlock(), createBlock("img", {
									key: 0,
									src: ann.gambar,
									alt: "",
									loading: "lazy",
									class: "h-40 w-full object-cover"
								}, null, 8, ["src"])) : createCommentVNode("", true),
								createVNode("div", { class: "p-5" }, [
									ann.tipe === "urgent" ? (openBlock(), createBlock("span", {
										key: 0,
										class: "inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded mb-2"
									}, "PENTING")) : createCommentVNode("", true),
									createVNode("h3", { class: "font-bold text-lg text-gray-800" }, toDisplayString(ann.judul), 1),
									ann.isi ? (openBlock(), createBlock("p", {
										key: 1,
										class: "mt-2 text-sm text-gray-600 line-clamp-3"
									}, toDisplayString(ann.isi), 1)) : createCommentVNode("", true),
									ann.published_at ? (openBlock(), createBlock("p", {
										key: 2,
										class: "mt-2 text-sm text-gray-500"
									}, toDisplayString(ann.published_at), 1)) : createCommentVNode("", true)
								])
							]);
						}), 128))])) : (openBlock(), createBlock("p", {
							key: 1,
							class: "py-8 text-center text-gray-500"
						}, "Belum ada pengumuman yang terbit."))]),
						createVNode(_sfc_main$2, {
							item: selectedContent.value,
							onClose: ($event) => selectedContent.value = null
						}, null, 8, ["item", "onClose"])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Home.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Home_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-e8b6499b"]]);
//#endregion
export { Home_default as default };
