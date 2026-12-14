import { Fragment, computed, createBlock, createTextVNode, createVNode, mergeProps, openBlock, ref, renderList, resolveDynamicComponent, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { Head, Link, usePage } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderSlot, ssrRenderStyle, ssrRenderVNode } from "vue/server-renderer";
import { ArrowRightOnRectangleIcon, Bars3Icon, EnvelopeIcon, MapPinIcon, PhoneIcon, XMarkIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Components/PublicSocialLinks.vue
var _sfc_main$1 = {
	__name: "PublicSocialLinks",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		const socialLinks = computed(() => [
			{
				key: "facebook",
				label: "Facebook"
			},
			{
				key: "instagram",
				label: "Instagram"
			},
			{
				key: "youtube",
				label: "YouTube"
			},
			{
				key: "tiktok",
				label: "TikTok"
			}
		].map((link) => ({
			...link,
			url: page.props.mosqueProfile[link.key]
		})).filter((link) => link.url));
		return (_ctx, _push, _parent, _attrs) => {
			if (socialLinks.value.length) {
				_push(`<div${ssrRenderAttrs(_attrs)}>`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`<div class="flex flex-wrap gap-3"><!--[-->`);
				ssrRenderList(socialLinks.value, ({ key, label, url }) => {
					_push(`<a${ssrRenderAttr("href", url)}${ssrRenderAttr("aria-label", label)}${ssrRenderAttr("title", label)} target="_blank" rel="noopener noreferrer" class="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-primary transition hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><img${ssrRenderAttr("src", `/assets/social/${key}.svg`)} alt="" class="h-5 w-5"></a>`);
				});
				_push(`<!--]--></div></div>`);
			} else _push(`<!---->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/PublicSocialLinks.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
//#endregion
//#region resources/js/Layouts/PublicLayout.vue
var logoSrc = "/assets/mbh-horizontal.png";
var _sfc_main = {
	__name: "PublicLayout",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		const seo = computed(() => page.props.seo);
		const profile = computed(() => page.props.mosqueProfile);
		const mobileMenuOpen = ref(false);
		const hasContactDetails = computed(() => profile.value.alamat_lengkap || profile.value.no_telepon || profile.value.email);
		const hasSocialLinks = computed(() => [
			"facebook",
			"instagram",
			"youtube",
			"tiktok"
		].some((key) => profile.value[key]));
		const navItems = [
			{
				name: "Keuangan",
				href: "public.finance"
			},
			{
				name: "Inventaris",
				href: "public.inventory"
			},
			{
				name: "Jadwal Sholat",
				href: "public.schedule.sholat"
			},
			{
				name: "Jumat Berkah",
				href: "public.jumat-berkah"
			},
			{
				name: "Jadwal",
				href: "public.schedule.pengajian"
			},
			{
				name: "Pengumuman",
				href: "public.announcements"
			},
			{
				name: "Galeri",
				href: "public.gallery"
			},
			{
				name: "Kontak",
				href: "public.contact"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			if (seo.value) _push(ssrRenderComponent(unref(Head), { title: seo.value.title }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<link head-key="canonical" rel="canonical"${ssrRenderAttr("href", seo.value.tags["og:url"])}${_scopeId}><!--[-->`);
						ssrRenderList(seo.value.tags, (content, key) => {
							_push(`<meta${ssrRenderAttrs(mergeProps({
								key,
								"head-key": key
							}, { ref_for: true }, key.startsWith("og:") ? { property: key } : { name: key }, { content }))}${_scopeId}>`);
						});
						_push(`<!--]-->`);
					} else return [createVNode("link", {
						"head-key": "canonical",
						rel: "canonical",
						href: seo.value.tags["og:url"]
					}, null, 8, ["href"]), (openBlock(true), createBlock(Fragment, null, renderList(seo.value.tags, (content, key) => {
						return openBlock(), createBlock("meta", mergeProps({
							key,
							"head-key": key
						}, { ref_for: true }, key.startsWith("og:") ? { property: key } : { name: key }, { content }), null, 16, ["head-key", "content"]);
					}), 128))];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div class="min-h-screen bg-gray-50 flex flex-col"><div class="bg-[#0d5c3e] py-2 text-xs text-white"><div class="mx-auto flex max-w-7xl flex-wrap gap-x-4 gap-y-1 px-4">`);
			if (hasContactDetails.value) {
				_push(`<div class="hidden flex-wrap gap-x-4 gap-y-1 md:flex">`);
				if (profile.value.alamat_lengkap) {
					_push(`<span class="flex items-start gap-1 [overflow-wrap:anywhere]">`);
					_push(ssrRenderComponent(unref(MapPinIcon), { class: "mt-0.5 h-3 w-3 shrink-0" }, null, _parent));
					_push(` ${ssrInterpolate(profile.value.alamat_lengkap)}</span>`);
				} else _push(`<!---->`);
				if (profile.value.no_telepon) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.whatsapp_url ? "a" : "span"), {
					href: profile.value.whatsapp_url,
					class: "flex items-center gap-1 hover:underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(PhoneIcon), { class: "h-3 w-3 shrink-0" }, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(profile.value.no_telepon)}`);
						} else return [createVNode(unref(PhoneIcon), { class: "h-3 w-3 shrink-0" }), createTextVNode(" " + toDisplayString(profile.value.no_telepon), 1)];
					}),
					_: 1
				}), _parent);
				else _push(`<!---->`);
				if (profile.value.email) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.email_url ? "a" : "span"), {
					href: profile.value.email_url,
					class: "flex items-center gap-1 [overflow-wrap:anywhere] hover:underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(EnvelopeIcon), { class: "h-3 w-3 shrink-0" }, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(profile.value.email)}`);
						} else return [createVNode(unref(EnvelopeIcon), { class: "h-3 w-3 shrink-0" }), createTextVNode(" " + toDisplayString(profile.value.email), 1)];
					}),
					_: 1
				}), _parent);
				else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(unref(Link), {
				href: _ctx.route("login"),
				class: "ml-auto flex shrink-0 items-center gap-1 whitespace-nowrap hover:underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(ArrowRightOnRectangleIcon), { class: "h-3 w-3 shrink-0" }, null, _parent, _scopeId));
						_push(` Login Admin `);
					} else return [createVNode(unref(ArrowRightOnRectangleIcon), { class: "h-3 w-3 shrink-0" }), createTextVNode(" Login Admin ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><nav class="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-200"><div class="max-w-7xl mx-auto px-4"><div class="flex h-16 items-center justify-between gap-3">`);
			_push(ssrRenderComponent(unref(Link), {
				href: _ctx.route("public.home"),
				class: "flex min-w-0 items-center"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", logoSrc)}${ssrRenderAttr("alt", profile.value.nama_masjid)} class="h-11 w-auto max-w-full object-contain object-left sm:h-14"${_scopeId}>`);
					else return [createVNode("img", {
						src: logoSrc,
						alt: profile.value.nama_masjid,
						class: "h-11 w-auto max-w-full object-contain object-left sm:h-14"
					}, null, 8, ["alt"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="hidden xl:flex items-center gap-1"><!--[-->`);
			ssrRenderList(navItems, (item) => {
				_push(ssrRenderComponent(unref(Link), {
					key: item.name,
					href: _ctx.route(item.href),
					class: ["whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition", _ctx.route().current(item.href) ? "bg-[#0d5c3e] text-white" : "text-gray-700 hover:bg-gray-100"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.name)}`);
						else return [createTextVNode(toDisplayString(item.name), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div><button type="button"${ssrRenderAttr("aria-label", mobileMenuOpen.value ? "Tutup menu" : "Buka menu")}${ssrRenderAttr("aria-expanded", mobileMenuOpen.value)} aria-controls="public-mobile-menu" class="grid h-11 w-11 shrink-0 place-items-center rounded-md text-gray-700 xl:hidden">`);
			if (!mobileMenuOpen.value) _push(ssrRenderComponent(unref(Bars3Icon), { class: "w-6 h-6" }, null, _parent));
			else _push(ssrRenderComponent(unref(XMarkIcon), { class: "w-6 h-6" }, null, _parent));
			_push(`</button></div><div id="public-mobile-menu" class="xl:hidden py-4 border-t" style="${ssrRenderStyle(mobileMenuOpen.value ? null : { display: "none" })}"><!--[-->`);
			ssrRenderList(navItems, (item) => {
				_push(ssrRenderComponent(unref(Link), {
					key: item.name,
					href: _ctx.route(item.href),
					class: "block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg",
					onClick: ($event) => mobileMenuOpen.value = false
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.name)}`);
						else return [createTextVNode(toDisplayString(item.name), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div></nav><main class="flex-grow">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main><footer class="bg-[#0d5c3e] text-white mt-12"><div class="max-w-7xl mx-auto px-4 py-9 sm:px-6 sm:py-12"><div class="grid gap-y-7 md:grid-cols-2 md:gap-x-8"><div class="min-w-0 break-words md:max-w-sm"><img${ssrRenderAttr("src", logoSrc)} alt="" width="1309" height="547" class="mb-4 h-auto w-36 max-w-full rounded-lg bg-white px-2 py-1"><h3 class="font-bold text-lg mb-4">${ssrInterpolate(profile.value.nama_masjid)}</h3><p class="text-sm text-gray-300">Masjid sebagai pusat ibadah, pendidikan, dan kegiatan sosial umat Islam.</p></div><div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 sm:gap-8"><div><h4 class="font-semibold mb-4">Menu</h4><ul class="space-y-2 text-sm text-gray-300"><!--[-->`);
			ssrRenderList(navItems, (item) => {
				_push(`<li>`);
				_push(ssrRenderComponent(unref(Link), {
					href: _ctx.route(item.href),
					class: "hover:text-[#c9a96e] transition"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.name)}`);
						else return [createTextVNode(toDisplayString(item.name), 1)];
					}),
					_: 2
				}, _parent));
				_push(`</li>`);
			});
			_push(`<!--]--></ul></div>`);
			if (hasContactDetails.value || hasSocialLinks.value) {
				_push(`<div><h4 class="font-semibold mb-4">Kontak</h4>`);
				if (hasContactDetails.value) {
					_push(`<ul class="space-y-2 text-sm text-gray-300 [overflow-wrap:anywhere]">`);
					if (profile.value.alamat_lengkap) _push(`<li>${ssrInterpolate(profile.value.alamat_lengkap)}</li>`);
					else _push(`<!---->`);
					if (profile.value.no_telepon) {
						_push(`<li>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.whatsapp_url ? "a" : "span"), {
							href: profile.value.whatsapp_url,
							class: "hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(profile.value.no_telepon)}`);
								else return [createTextVNode(toDisplayString(profile.value.no_telepon), 1)];
							}),
							_: 1
						}), _parent);
						_push(`</li>`);
					} else _push(`<!---->`);
					if (profile.value.email) {
						_push(`<li>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.email_url ? "a" : "span"), {
							href: profile.value.email_url,
							class: "hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(profile.value.email)}`);
								else return [createTextVNode(toDisplayString(profile.value.email), 1)];
							}),
							_: 1
						}), _parent);
						_push(`</li>`);
					} else _push(`<!---->`);
					_push(`</ul>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(_sfc_main$1, { class: { "mt-4": hasContactDetails.value } }, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></div><div class="border-t border-white/10 mt-8 pt-6 text-center text-sm text-gray-300 break-words"> © ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} ${ssrInterpolate(profile.value.nama_masjid)}. All rights reserved | Developed by <a href="https://lumendigital.id/" target="_blank" class="hover:text-[#c9a96e] transition">Lumendigital ID</a></div></div></footer></div><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/PublicLayout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main$1 as n, _sfc_main as t };
