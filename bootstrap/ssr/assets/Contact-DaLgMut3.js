import { t as _sfc_main$1 } from "./PublicLayout-CEmUPf8a.js";
import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, renderList, resolveDynamicComponent, toDisplayString, unref, useSSRContext, vModelText, withCtx, withDirectives, withModifiers } from "vue";
import { Head, useForm, usePage } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrRenderVNode } from "vue/server-renderer";
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Pages/Public/Contact.vue
var _sfc_main = {
	__name: "Contact",
	__ssrInlineRender: true,
	props: {
		pengurus: Array,
		map: Object
	},
	setup(__props) {
		const page = usePage();
		const profile = computed(() => page.props.mosqueProfile);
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
		].filter(({ key }) => profile.value[key]));
		const form = useForm({
			nama: "",
			email: "",
			subjek: "",
			pesan: ""
		});
		const submitContact = () => {
			form.post(route("public.contact.store"), { onSuccess: () => {
				form.reset();
			} });
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$1, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: "Kontak Kami" }, null, _parent, _scopeId));
						_push(`<section class="bg-gradient-to-br from-primary to-primary-light text-white py-16"${_scopeId}><div class="max-w-7xl mx-auto px-4 text-center"${_scopeId}><h1 class="text-4xl md:text-5xl font-bold mb-4"${_scopeId}>Hubungi Kami</h1><p class="text-lg opacity-90 max-w-2xl mx-auto"${_scopeId}>Kami siap melayani pertanyaan dan kebutuhan Anda</p></div></section><div class="max-w-7xl mx-auto px-4 -mt-10 relative z-10 pb-16"${_scopeId}><div class="grid md:grid-cols-2 gap-8"${_scopeId}><div class="min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8"${_scopeId}><h2 class="text-2xl font-bold text-gray-800 mb-6"${_scopeId}>Informasi Kontak</h2><div class="space-y-6"${_scopeId}><div class="flex items-start gap-4"${_scopeId}><div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"${_scopeId}>`);
						_push(ssrRenderComponent(unref(MapPinIcon), { class: "w-6 h-6 text-primary" }, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}><h3 class="font-semibold text-gray-800 mb-1"${_scopeId}>Alamat</h3><p class="text-gray-600 [overflow-wrap:anywhere]"${_scopeId}>${ssrInterpolate(profile.value.alamat || "-")}</p></div></div><div class="flex items-start gap-4"${_scopeId}><div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"${_scopeId}>`);
						_push(ssrRenderComponent(unref(PhoneIcon), { class: "w-6 h-6 text-primary" }, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}><h3 class="font-semibold text-gray-800 mb-1"${_scopeId}>Telepon / WhatsApp</h3>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.whatsapp_url ? "a" : "span"), {
							href: profile.value.whatsapp_url,
							class: "text-gray-600 [overflow-wrap:anywhere] hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(profile.value.no_telepon || "-")}`);
								else return [createTextVNode(toDisplayString(profile.value.no_telepon || "-"), 1)];
							}),
							_: 1
						}), _parent, _scopeId);
						_push(`</div></div><div class="flex items-start gap-4"${_scopeId}><div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"${_scopeId}>`);
						_push(ssrRenderComponent(unref(EnvelopeIcon), { class: "w-6 h-6 text-primary" }, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}><h3 class="font-semibold text-gray-800 mb-1"${_scopeId}>Email</h3>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent(profile.value.email_url ? "a" : "span"), {
							href: profile.value.email_url,
							class: "text-gray-600 [overflow-wrap:anywhere] hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(profile.value.email || "-")}`);
								else return [createTextVNode(toDisplayString(profile.value.email || "-"), 1)];
							}),
							_: 1
						}), _parent, _scopeId);
						_push(`</div></div></div>`);
						if (__props.pengurus.length) {
							_push(`<div class="mt-8 pt-8 border-t"${_scopeId}><h3 class="font-semibold text-gray-800 mb-4"${_scopeId}>Pengurus Ta&#39;mir</h3><div class="space-y-3"${_scopeId}><!--[-->`);
							ssrRenderList(__props.pengurus, (p) => {
								_push(`<div class="flex justify-between items-center pb-2 border-b last:border-0"${_scopeId}><div${_scopeId}><p class="font-medium text-gray-800"${_scopeId}>${ssrInterpolate(p.jabatan)}</p>`);
								if (p.nama) _push(`<p class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(p.nama)}</p>`);
								else _push(`<!---->`);
								_push(`</div>`);
								if (p.no_hp) _push(`<a${ssrRenderAttr("href", "https://wa.me/" + p.no_hp)} target="_blank" rel="noopener noreferrer" class="text-primary hover:text-primary-light text-sm font-medium"${_scopeId}>Hubungi</a>`);
								else _push(`<!---->`);
								_push(`</div>`);
							});
							_push(`<!--]--></div></div>`);
						} else _push(`<!---->`);
						if (socialLinks.value.length) {
							_push(`<div class="mt-8 border-t pt-8"${_scopeId}><h3 class="mb-4 font-semibold text-gray-800"${_scopeId}>Ikuti Kami di Media Sosial</h3><div class="flex flex-wrap gap-3"${_scopeId}><!--[-->`);
							ssrRenderList(socialLinks.value, ({ key, label }) => {
								_push(`<a${ssrRenderAttr("href", profile.value[key])}${ssrRenderAttr("aria-label", label)}${ssrRenderAttr("title", label)} target="_blank" rel="noopener noreferrer" class="flex h-11 w-11 items-center justify-center rounded-full bg-primary transition hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"${_scopeId}><img${ssrRenderAttr("src", `/assets/social/${key}.svg`)} alt="" class="h-5 w-5"${_scopeId}></a>`);
							});
							_push(`<!--]--></div></div>`);
						} else _push(`<!---->`);
						_push(`</div><div class="min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8"${_scopeId}><h2 class="text-2xl font-bold text-gray-800 mb-6"${_scopeId}>Kirim Pesan</h2><form class="space-y-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Nama Lengkap *</label><input${ssrRenderAttr("value", unref(form).nama)} type="text" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Masukkan nama Anda"${_scopeId}>`);
						if (unref(form).errors.nama) _push(`<span class="text-red-500 text-xs"${_scopeId}>${ssrInterpolate(unref(form).errors.nama)}</span>`);
						else _push(`<!---->`);
						_push(`</div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Email *</label><input${ssrRenderAttr("value", unref(form).email)} type="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="nama@email.com"${_scopeId}>`);
						if (unref(form).errors.email) _push(`<span class="text-red-500 text-xs"${_scopeId}>${ssrInterpolate(unref(form).errors.email)}</span>`);
						else _push(`<!---->`);
						_push(`</div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Subjek *</label><input${ssrRenderAttr("value", unref(form).subjek)} type="text" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Subjek pesan Anda"${_scopeId}>`);
						if (unref(form).errors.subjek) _push(`<span class="text-red-500 text-xs"${_scopeId}>${ssrInterpolate(unref(form).errors.subjek)}</span>`);
						else _push(`<!---->`);
						_push(`</div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Pesan *</label><textarea rows="5" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none" placeholder="Tulis pesan Anda di sini..."${_scopeId}>${ssrInterpolate(unref(form).pesan)}</textarea>`);
						if (unref(form).errors.pesan) _push(`<span class="text-red-500 text-xs"${_scopeId}>${ssrInterpolate(unref(form).errors.pesan)}</span>`);
						else _push(`<!---->`);
						_push(`</div><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"${_scopeId}>${ssrInterpolate(unref(form).processing ? "Mengirim..." : "Kirim Pesan")}</button></form></div></div>`);
						if (__props.map?.embed || __props.map?.directions) {
							_push(`<section class="mt-12 overflow-hidden rounded-xl bg-white shadow-lg"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3 border-b p-5 sm:p-6"${_scopeId}><h2 class="text-xl font-bold text-gray-800 sm:text-2xl"${_scopeId}>Lokasi Kami</h2>`);
							if (__props.map.directions) {
								_push(`<a${ssrRenderAttr("href", __props.map.directions)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-semibold text-primary hover:underline"${_scopeId}>`);
								_push(ssrRenderComponent(unref(MapPinIcon), { class: "h-5 w-5" }, null, _parent, _scopeId));
								_push(` Buka di Google Maps </a>`);
							} else _push(`<!---->`);
							_push(`</div>`);
							if (__props.map.embed) _push(`<iframe${ssrRenderAttr("src", __props.map.embed)} title="Peta lokasi masjid" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" class="block h-72 w-full border-0 sm:h-96"${_scopeId}></iframe>`);
							else _push(`<!---->`);
							_push(`</section>`);
						} else _push(`<!---->`);
						_push(`</div>`);
					} else return [
						createVNode(unref(Head), { title: "Kontak Kami" }),
						createVNode("section", { class: "bg-gradient-to-br from-primary to-primary-light text-white py-16" }, [createVNode("div", { class: "max-w-7xl mx-auto px-4 text-center" }, [createVNode("h1", { class: "text-4xl md:text-5xl font-bold mb-4" }, "Hubungi Kami"), createVNode("p", { class: "text-lg opacity-90 max-w-2xl mx-auto" }, "Kami siap melayani pertanyaan dan kebutuhan Anda")])]),
						createVNode("div", { class: "max-w-7xl mx-auto px-4 -mt-10 relative z-10 pb-16" }, [createVNode("div", { class: "grid md:grid-cols-2 gap-8" }, [createVNode("div", { class: "min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8" }, [
							createVNode("h2", { class: "text-2xl font-bold text-gray-800 mb-6" }, "Informasi Kontak"),
							createVNode("div", { class: "space-y-6" }, [
								createVNode("div", { class: "flex items-start gap-4" }, [createVNode("div", { class: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0" }, [createVNode(unref(MapPinIcon), { class: "w-6 h-6 text-primary" })]), createVNode("div", null, [createVNode("h3", { class: "font-semibold text-gray-800 mb-1" }, "Alamat"), createVNode("p", { class: "text-gray-600 [overflow-wrap:anywhere]" }, toDisplayString(profile.value.alamat || "-"), 1)])]),
								createVNode("div", { class: "flex items-start gap-4" }, [createVNode("div", { class: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0" }, [createVNode(unref(PhoneIcon), { class: "w-6 h-6 text-primary" })]), createVNode("div", null, [createVNode("h3", { class: "font-semibold text-gray-800 mb-1" }, "Telepon / WhatsApp"), (openBlock(), createBlock(resolveDynamicComponent(profile.value.whatsapp_url ? "a" : "span"), {
									href: profile.value.whatsapp_url,
									class: "text-gray-600 [overflow-wrap:anywhere] hover:underline"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(profile.value.no_telepon || "-"), 1)]),
									_: 1
								}, 8, ["href"]))])]),
								createVNode("div", { class: "flex items-start gap-4" }, [createVNode("div", { class: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0" }, [createVNode(unref(EnvelopeIcon), { class: "w-6 h-6 text-primary" })]), createVNode("div", null, [createVNode("h3", { class: "font-semibold text-gray-800 mb-1" }, "Email"), (openBlock(), createBlock(resolveDynamicComponent(profile.value.email_url ? "a" : "span"), {
									href: profile.value.email_url,
									class: "text-gray-600 [overflow-wrap:anywhere] hover:underline"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(profile.value.email || "-"), 1)]),
									_: 1
								}, 8, ["href"]))])])
							]),
							__props.pengurus.length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-8 pt-8 border-t"
							}, [createVNode("h3", { class: "font-semibold text-gray-800 mb-4" }, "Pengurus Ta'mir"), createVNode("div", { class: "space-y-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.pengurus, (p) => {
								return openBlock(), createBlock("div", {
									key: p.jabatan,
									class: "flex justify-between items-center pb-2 border-b last:border-0"
								}, [createVNode("div", null, [createVNode("p", { class: "font-medium text-gray-800" }, toDisplayString(p.jabatan), 1), p.nama ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-sm text-gray-600"
								}, toDisplayString(p.nama), 1)) : createCommentVNode("", true)]), p.no_hp ? (openBlock(), createBlock("a", {
									key: 0,
									href: "https://wa.me/" + p.no_hp,
									target: "_blank",
									rel: "noopener noreferrer",
									class: "text-primary hover:text-primary-light text-sm font-medium"
								}, "Hubungi", 8, ["href"])) : createCommentVNode("", true)]);
							}), 128))])])) : createCommentVNode("", true),
							socialLinks.value.length ? (openBlock(), createBlock("div", {
								key: 1,
								class: "mt-8 border-t pt-8"
							}, [createVNode("h3", { class: "mb-4 font-semibold text-gray-800" }, "Ikuti Kami di Media Sosial"), createVNode("div", { class: "flex flex-wrap gap-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(socialLinks.value, ({ key, label }) => {
								return openBlock(), createBlock("a", {
									key,
									href: profile.value[key],
									"aria-label": label,
									title: label,
									target: "_blank",
									rel: "noopener noreferrer",
									class: "flex h-11 w-11 items-center justify-center rounded-full bg-primary transition hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
								}, [createVNode("img", {
									src: `/assets/social/${key}.svg`,
									alt: "",
									class: "h-5 w-5"
								}, null, 8, ["src"])], 8, [
									"href",
									"aria-label",
									"title"
								]);
							}), 128))])])) : createCommentVNode("", true)
						]), createVNode("div", { class: "min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8" }, [createVNode("h2", { class: "text-2xl font-bold text-gray-800 mb-6" }, "Kirim Pesan"), createVNode("form", {
							onSubmit: withModifiers(submitContact, ["prevent"]),
							class: "space-y-4"
						}, [
							createVNode("div", null, [
								createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Nama Lengkap *"),
								withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).nama = $event,
									type: "text",
									required: "",
									class: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none",
									placeholder: "Masukkan nama Anda"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).nama]]),
								unref(form).errors.nama ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-red-500 text-xs"
								}, toDisplayString(unref(form).errors.nama), 1)) : createCommentVNode("", true)
							]),
							createVNode("div", null, [
								createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Email *"),
								withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).email = $event,
									type: "email",
									required: "",
									class: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none",
									placeholder: "nama@email.com"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).email]]),
								unref(form).errors.email ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-red-500 text-xs"
								}, toDisplayString(unref(form).errors.email), 1)) : createCommentVNode("", true)
							]),
							createVNode("div", null, [
								createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Subjek *"),
								withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).subjek = $event,
									type: "text",
									required: "",
									class: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none",
									placeholder: "Subjek pesan Anda"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).subjek]]),
								unref(form).errors.subjek ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-red-500 text-xs"
								}, toDisplayString(unref(form).errors.subjek), 1)) : createCommentVNode("", true)
							]),
							createVNode("div", null, [
								createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Pesan *"),
								withDirectives(createVNode("textarea", {
									"onUpdate:modelValue": ($event) => unref(form).pesan = $event,
									rows: "5",
									required: "",
									class: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none",
									placeholder: "Tulis pesan Anda di sini..."
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).pesan]]),
								unref(form).errors.pesan ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-red-500 text-xs"
								}, toDisplayString(unref(form).errors.pesan), 1)) : createCommentVNode("", true)
							]),
							createVNode("button", {
								type: "submit",
								disabled: unref(form).processing,
								class: "w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"
							}, toDisplayString(unref(form).processing ? "Mengirim..." : "Kirim Pesan"), 9, ["disabled"])
						], 32)])]), __props.map?.embed || __props.map?.directions ? (openBlock(), createBlock("section", {
							key: 0,
							class: "mt-12 overflow-hidden rounded-xl bg-white shadow-lg"
						}, [createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 border-b p-5 sm:p-6" }, [createVNode("h2", { class: "text-xl font-bold text-gray-800 sm:text-2xl" }, "Lokasi Kami"), __props.map.directions ? (openBlock(), createBlock("a", {
							key: 0,
							href: __props.map.directions,
							target: "_blank",
							rel: "noopener noreferrer",
							class: "inline-flex items-center gap-2 font-semibold text-primary hover:underline"
						}, [createVNode(unref(MapPinIcon), { class: "h-5 w-5" }), createTextVNode(" Buka di Google Maps ")], 8, ["href"])) : createCommentVNode("", true)]), __props.map.embed ? (openBlock(), createBlock("iframe", {
							key: 0,
							src: __props.map.embed,
							title: "Peta lokasi masjid",
							loading: "lazy",
							allowfullscreen: "",
							referrerpolicy: "strict-origin-when-cross-origin",
							class: "block h-72 w-full border-0 sm:h-96"
						}, null, 8, ["src"])) : createCommentVNode("", true)])) : createCommentVNode("", true)])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Contact.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
