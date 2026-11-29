import { t as AdminLayout_default } from "./AdminLayout-BUC77gai.js";
import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, mergeProps, openBlock, renderList, toDisplayString, unref, useSSRContext, vModelText, withCtx, withDirectives, withModifiers } from "vue";
import { Link, useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Settings/General.vue
var _sfc_main = {
	__name: "General",
	__ssrInlineRender: true,
	props: { settings: Object },
	setup(__props) {
		const props = __props;
		const form = useForm({
			kop_surat: props.settings.kop_surat ?? "",
			kota_sholat: props.settings.kota_sholat ?? "",
			warna_tema: props.settings.warna_tema || "#3B82F6"
		});
		const submitForm = () => {
			form.post(route("settings.general.update"), {
				preserveScroll: true,
				onSuccess: () => form.defaults()
			});
		};
		const resetForm = () => form.resetAndClearErrors();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(AdminLayout_default, mergeProps({ title: "Pengaturan Umum" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="space-y-6"${_scopeId}><div class="border-b pb-4"${_scopeId}><h1 class="text-2xl font-bold text-gray-900"${_scopeId}>Pengaturan Umum</h1><p class="text-gray-600 mt-1"${_scopeId}>Konfigurasi dasar sistem manajemen masjid</p></div><form class="bg-white rounded-lg shadow p-6 space-y-6"${_scopeId}><p class="text-sm text-gray-600"${_scopeId}> Kelola identitas, alamat, kontak, logo, dan koordinat di `);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("settings.masjid"),
							class: "font-medium text-blue-700 underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Profil Masjid`);
								else return [createTextVNode("Profil Masjid")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`. </p><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Template Kop Surat</label><textarea rows="4" placeholder="Template kop surat untuk dokumen resmi..." class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}>${ssrInterpolate(unref(form).kop_surat)}</textarea><p class="text-xs text-gray-500 mt-1"${_scopeId}>Gunakan variabel: {nama_masjid}, {alamat}, {no_telepon}, {email}</p></div><div class="border-t pt-6"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Jadwal Sholat</h3><div class="grid grid-cols-1 gap-6"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kota (untuk jadwal sholat)</label><input${ssrRenderAttr("value", unref(form).kota_sholat)} type="text" placeholder="Contoh: Jakarta" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}><p class="text-xs text-gray-500 mt-1"${_scopeId}>Nama kota sesuai API myquran.com</p></div></div></div><div class="border-t pt-6"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Tampilan</h3><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Warna Tema Utama</label><div class="flex items-center space-x-3 mt-2"${_scopeId}><input${ssrRenderAttr("value", unref(form).warna_tema)} type="color" class="h-10 w-20 rounded-md border-gray-300 shadow-sm"${_scopeId}><span class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(unref(form).warna_tema)}</span></div></div></div>`);
						if (_ctx.$page.props.flash?.success) _push(`<p role="status" class="text-sm text-green-700"${_scopeId}>${ssrInterpolate(_ctx.$page.props.flash.success)}</p>`);
						else _push(`<!---->`);
						if (unref(form).hasErrors) {
							_push(`<ul role="alert" class="list-disc space-y-1 pl-5 text-sm text-red-700"${_scopeId}><!--[-->`);
							ssrRenderList(unref(form).errors, (error, field) => {
								_push(`<li${_scopeId}>${ssrInterpolate(error)}</li>`);
							});
							_push(`<!--]--></ul>`);
						} else _push(`<!---->`);
						_push(`<div class="flex justify-end space-x-3 pt-6 border-t"${_scopeId}><button type="button" class="btn-secondary"${_scopeId}>Reset</button><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="btn-primary disabled:opacity-50"${_scopeId}>Simpan Pengaturan</button></div></form></div>`);
					} else return [createVNode("div", { class: "space-y-6" }, [createVNode("div", { class: "border-b pb-4" }, [createVNode("h1", { class: "text-2xl font-bold text-gray-900" }, "Pengaturan Umum"), createVNode("p", { class: "text-gray-600 mt-1" }, "Konfigurasi dasar sistem manajemen masjid")]), createVNode("form", {
						onSubmit: withModifiers(submitForm, ["prevent"]),
						class: "bg-white rounded-lg shadow p-6 space-y-6"
					}, [
						createVNode("p", { class: "text-sm text-gray-600" }, [
							createTextVNode(" Kelola identitas, alamat, kontak, logo, dan koordinat di "),
							createVNode(unref(Link), {
								href: _ctx.route("settings.masjid"),
								class: "font-medium text-blue-700 underline"
							}, {
								default: withCtx(() => [createTextVNode("Profil Masjid")]),
								_: 1
							}, 8, ["href"]),
							createTextVNode(". ")
						]),
						createVNode("div", null, [
							createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Template Kop Surat"),
							withDirectives(createVNode("textarea", {
								"onUpdate:modelValue": ($event) => unref(form).kop_surat = $event,
								rows: "4",
								placeholder: "Template kop surat untuk dokumen resmi...",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kop_surat]]),
							createVNode("p", { class: "text-xs text-gray-500 mt-1" }, "Gunakan variabel: {nama_masjid}, {alamat}, {no_telepon}, {email}")
						]),
						createVNode("div", { class: "border-t pt-6" }, [createVNode("h3", { class: "text-lg font-medium mb-4" }, "Jadwal Sholat"), createVNode("div", { class: "grid grid-cols-1 gap-6" }, [createVNode("div", null, [
							createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kota (untuk jadwal sholat)"),
							withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).kota_sholat = $event,
								type: "text",
								placeholder: "Contoh: Jakarta",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kota_sholat]]),
							createVNode("p", { class: "text-xs text-gray-500 mt-1" }, "Nama kota sesuai API myquran.com")
						])])]),
						createVNode("div", { class: "border-t pt-6" }, [createVNode("h3", { class: "text-lg font-medium mb-4" }, "Tampilan"), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Warna Tema Utama"), createVNode("div", { class: "flex items-center space-x-3 mt-2" }, [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).warna_tema = $event,
							type: "color",
							class: "h-10 w-20 rounded-md border-gray-300 shadow-sm"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).warna_tema]]), createVNode("span", { class: "text-sm text-gray-600" }, toDisplayString(unref(form).warna_tema), 1)])])]),
						_ctx.$page.props.flash?.success ? (openBlock(), createBlock("p", {
							key: 0,
							role: "status",
							class: "text-sm text-green-700"
						}, toDisplayString(_ctx.$page.props.flash.success), 1)) : createCommentVNode("", true),
						unref(form).hasErrors ? (openBlock(), createBlock("ul", {
							key: 1,
							role: "alert",
							class: "list-disc space-y-1 pl-5 text-sm text-red-700"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(form).errors, (error, field) => {
							return openBlock(), createBlock("li", { key: field }, toDisplayString(error), 1);
						}), 128))])) : createCommentVNode("", true),
						createVNode("div", { class: "flex justify-end space-x-3 pt-6 border-t" }, [createVNode("button", {
							type: "button",
							onClick: resetForm,
							class: "btn-secondary"
						}, "Reset"), createVNode("button", {
							type: "submit",
							disabled: unref(form).processing,
							class: "btn-primary disabled:opacity-50"
						}, "Simpan Pengaturan", 8, ["disabled"])])
					], 32)])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Settings/General.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
