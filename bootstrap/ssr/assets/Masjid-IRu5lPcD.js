import { t as AdminLayout_default } from "./AdminLayout-Bp-oUdvw.js";
import { t as UploadField_default } from "./UploadField-ZiEq04hx.js";
import { Fragment, createBlock, createCommentVNode, createVNode, mergeProps, openBlock, renderList, toDisplayString, unref, useSSRContext, vModelText, withCtx, withDirectives, withModifiers } from "vue";
import { useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Settings/Masjid.vue
var _sfc_main = {
	__name: "Masjid",
	__ssrInlineRender: true,
	props: {
		settings: Object,
		officers: Object
	},
	setup(__props) {
		const props = __props;
		const officerFields = Object.keys(props.officers).flatMap((role) => [role + "_nama", role + "_hp"]);
		const form = useForm({
			...Object.fromEntries(officerFields.map((field) => [field, props.settings[field] ?? ""])),
			nama_masjid: props.settings.nama_masjid ?? "",
			nama_tamir: props.settings.nama_tamir ?? "",
			sejarah: props.settings.sejarah ?? "",
			alamat: props.settings.alamat ?? "",
			kelurahan: props.settings.kelurahan ?? "",
			kecamatan: props.settings.kecamatan ?? "",
			kota: props.settings.kota ?? "",
			provinsi: props.settings.provinsi ?? "",
			kode_pos: props.settings.kode_pos ?? "",
			latitude: props.settings.latitude ?? "",
			longitude: props.settings.longitude ?? "",
			no_telepon: props.settings.no_telepon ?? "",
			email: props.settings.email ?? "",
			website: props.settings.website ?? "",
			facebook: props.settings.facebook ?? "",
			instagram: props.settings.instagram ?? "",
			twitter: props.settings.twitter ?? "",
			youtube: props.settings.youtube ?? "",
			tiktok: props.settings.tiktok ?? "",
			whatsapp_group: props.settings.whatsapp_group ?? "",
			logo: null,
			foto: null,
			jam_buka: props.settings.jam_buka ?? "",
			jam_tutup: props.settings.jam_tutup ?? ""
		});
		const resetForm = () => {
			form.resetAndClearErrors();
		};
		const submitForm = () => {
			form.post(route("settings.masjid.update"), {
				preserveScroll: true,
				onSuccess: () => {
					form.logo = null;
					form.foto = null;
					form.defaults();
					resetForm();
				}
			});
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(AdminLayout_default, mergeProps({ title: "Profil Masjid" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="space-y-6"${_scopeId}><div class="border-b pb-4"${_scopeId}><h1 class="text-2xl font-bold text-gray-900"${_scopeId}>Profil Masjid</h1><p class="text-gray-600 mt-1"${_scopeId}>Informasi detail masjid dan kontak pengurus</p></div><form class="bg-white rounded-lg shadow p-6 space-y-6"${_scopeId}><div class="border-b pb-4"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Informasi Dasar</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Nama Masjid</label><input${ssrRenderAttr("value", unref(form).nama_masjid)} type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Nama Ta&#39;mir/Ketua</label><input${ssrRenderAttr("value", unref(form).nama_tamir)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div><div class="mt-4"${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Sejarah Singkat</label><textarea rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}>${ssrInterpolate(unref(form).sejarah)}</textarea></div></div><div class="border-b pb-4"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Alamat &amp; Lokasi</h3><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Alamat Lengkap</label><textarea rows="3" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}>${ssrInterpolate(unref(form).alamat)}</textarea></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kelurahan</label><input${ssrRenderAttr("value", unref(form).kelurahan)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kecamatan</label><input${ssrRenderAttr("value", unref(form).kecamatan)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kota/Kabupaten</label><input${ssrRenderAttr("value", unref(form).kota)} type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Provinsi</label><input${ssrRenderAttr("value", unref(form).provinsi)} type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kode Pos</label><input${ssrRenderAttr("value", unref(form).kode_pos)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Latitude</label><input${ssrRenderAttr("value", unref(form).latitude)} type="text" placeholder="-6.2088" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Longitude</label><input${ssrRenderAttr("value", unref(form).longitude)} type="text" placeholder="106.8456" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div></div><div class="border-b pb-4"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Kontak</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>No. Telepon</label><input${ssrRenderAttr("value", unref(form).no_telepon)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Email</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div><div class="mt-4"${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Website</label><input${ssrRenderAttr("value", unref(form).website)} type="url" placeholder="https://masjidcontoh.com" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div><fieldset class="border-t pt-6"${_scopeId}><legend class="px-1 text-lg font-medium"${_scopeId}>Pengurus Ta’mir</legend><p class="mb-4 text-sm text-gray-600"${_scopeId}> Data ini tampil di halaman Kontak. Gunakan kode negara untuk WhatsApp, misalnya 6281234567890. </p><!--[-->`);
						ssrRenderList(__props.officers, (label, role) => {
							_push(`<div class="mb-4 grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label${ssrRenderAttr("for", role + "-nama")} class="block text-sm font-medium text-gray-700"${_scopeId}>Nama ${ssrInterpolate(label)}</label><input${ssrRenderAttr("id", role + "-nama")}${ssrRenderAttr("value", unref(form)[role + "_nama"])} type="text" maxlength="255" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label${ssrRenderAttr("for", role + "-hp")} class="block text-sm font-medium text-gray-700"${_scopeId}>WhatsApp ${ssrInterpolate(label)}</label><input${ssrRenderAttr("id", role + "-hp")}${ssrRenderAttr("value", unref(form)[role + "_hp"])} type="tel" inputmode="numeric" pattern="[1-9][0-9]{7,14}" placeholder="6281234567890" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div>`);
						});
						_push(`<!--]--></fieldset><div class="border-b pb-4"${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Social Media</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Facebook</label><input${ssrRenderAttr("value", unref(form).facebook)} type="url" placeholder="https://facebook.com/masjid" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Instagram</label><input${ssrRenderAttr("value", unref(form).instagram)} type="url" placeholder="https://instagram.com/masjid" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Twitter/X</label><input${ssrRenderAttr("value", unref(form).twitter)} type="url" placeholder="https://twitter.com/masjid" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>YouTube</label><input${ssrRenderAttr("value", unref(form).youtube)} type="url" placeholder="https://youtube.com/@masjid" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>TikTok</label><input${ssrRenderAttr("value", unref(form).tiktok)} type="url" placeholder="https://tiktok.com/@masjid" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>WhatsApp Group</label><input${ssrRenderAttr("value", unref(form).whatsapp_group)} type="url" placeholder="Link grup WhatsApp jamaah" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div></div><div${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Logo &amp; Foto Masjid</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}><label for="mosque-logo" class="block text-sm font-medium text-gray-700"${_scopeId}>Logo Masjid</label><div class="mt-1"${_scopeId}>`);
						_push(ssrRenderComponent(UploadField_default, {
							id: "mosque-logo",
							modelValue: unref(form).logo,
							"onUpdate:modelValue": ($event) => unref(form).logo = $event,
							accept: "image/jpeg,image/png,image/webp",
							"saved-path": __props.settings.logo_url,
							error: unref(form).errors.logo
						}, null, _parent, _scopeId));
						_push(`</div></div><div${_scopeId}><label for="mosque-foto" class="block text-sm font-medium text-gray-700"${_scopeId}>Foto Masjid</label><div class="mt-1"${_scopeId}>`);
						_push(ssrRenderComponent(UploadField_default, {
							id: "mosque-foto",
							modelValue: unref(form).foto,
							"onUpdate:modelValue": ($event) => unref(form).foto = $event,
							accept: "image/jpeg,image/png,image/webp",
							"saved-path": __props.settings.foto_url,
							error: unref(form).errors.foto
						}, null, _parent, _scopeId));
						_push(`</div></div></div></div><div${_scopeId}><h3 class="text-lg font-medium mb-4"${_scopeId}>Jam Operasional</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Buka Dari</label><input${ssrRenderAttr("value", unref(form).jam_buka)} type="time" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Sampai</label><input${ssrRenderAttr("value", unref(form).jam_tutup)} type="time" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div></div></div>`);
						if (_ctx.$page.props.flash?.success) _push(`<p role="status" class="text-sm text-green-700"${_scopeId}>${ssrInterpolate(_ctx.$page.props.flash.success)}</p>`);
						else _push(`<!---->`);
						if (unref(form).hasErrors) {
							_push(`<ul role="alert" class="list-disc space-y-1 pl-5 text-sm text-red-700"${_scopeId}><!--[-->`);
							ssrRenderList(unref(form).errors, (error, field) => {
								_push(`<li${_scopeId}>${ssrInterpolate(error)}</li>`);
							});
							_push(`<!--]--></ul>`);
						} else _push(`<!---->`);
						_push(`<div class="flex justify-end space-x-3 pt-6 border-t"${_scopeId}><button type="button" class="btn-secondary"${_scopeId}>Reset</button><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="btn-primary disabled:opacity-50"${_scopeId}>Simpan Profil Masjid</button></div></form></div>`);
					} else return [createVNode("div", { class: "space-y-6" }, [createVNode("div", { class: "border-b pb-4" }, [createVNode("h1", { class: "text-2xl font-bold text-gray-900" }, "Profil Masjid"), createVNode("p", { class: "text-gray-600 mt-1" }, "Informasi detail masjid dan kontak pengurus")]), createVNode("form", {
						onSubmit: withModifiers(submitForm, ["prevent"]),
						class: "bg-white rounded-lg shadow p-6 space-y-6"
					}, [
						createVNode("div", { class: "border-b pb-4" }, [
							createVNode("h3", { class: "text-lg font-medium mb-4" }, "Informasi Dasar"),
							createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Nama Masjid"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).nama_masjid = $event,
								type: "text",
								required: "",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).nama_masjid]])]), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Nama Ta'mir/Ketua"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).nama_tamir = $event,
								type: "text",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).nama_tamir]])])]),
							createVNode("div", { class: "mt-4" }, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Sejarah Singkat"), withDirectives(createVNode("textarea", {
								"onUpdate:modelValue": ($event) => unref(form).sejarah = $event,
								rows: "4",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).sejarah]])])
						]),
						createVNode("div", { class: "border-b pb-4" }, [
							createVNode("h3", { class: "text-lg font-medium mb-4" }, "Alamat & Lokasi"),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Alamat Lengkap"), withDirectives(createVNode("textarea", {
								"onUpdate:modelValue": ($event) => unref(form).alamat = $event,
								rows: "3",
								required: "",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).alamat]])]),
							createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-4" }, [
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kelurahan"), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).kelurahan = $event,
									type: "text",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kelurahan]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kecamatan"), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).kecamatan = $event,
									type: "text",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kecamatan]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kota/Kabupaten"), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).kota = $event,
									type: "text",
									required: "",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kota]])])
							]),
							createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-4" }, [createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Provinsi"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).provinsi = $event,
								type: "text",
								required: "",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).provinsi]])]), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kode Pos"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).kode_pos = $event,
								type: "text",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).kode_pos]])])]),
							createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-4" }, [createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Latitude"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).latitude = $event,
								type: "text",
								placeholder: "-6.2088",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).latitude]])]), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Longitude"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).longitude = $event,
								type: "text",
								placeholder: "106.8456",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).longitude]])])])
						]),
						createVNode("div", { class: "border-b pb-4" }, [
							createVNode("h3", { class: "text-lg font-medium mb-4" }, "Kontak"),
							createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "No. Telepon"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).no_telepon = $event,
								type: "text",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).no_telepon]])]), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Email"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).email = $event,
								type: "email",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).email]])])]),
							createVNode("div", { class: "mt-4" }, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Website"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).website = $event,
								type: "url",
								placeholder: "https://masjidcontoh.com",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).website]])])
						]),
						createVNode("fieldset", { class: "border-t pt-6" }, [
							createVNode("legend", { class: "px-1 text-lg font-medium" }, "Pengurus Ta’mir"),
							createVNode("p", { class: "mb-4 text-sm text-gray-600" }, " Data ini tampil di halaman Kontak. Gunakan kode negara untuk WhatsApp, misalnya 6281234567890. "),
							(openBlock(true), createBlock(Fragment, null, renderList(__props.officers, (label, role) => {
								return openBlock(), createBlock("div", {
									key: role,
									class: "mb-4 grid gap-3 sm:grid-cols-2"
								}, [createVNode("div", null, [createVNode("label", {
									for: role + "-nama",
									class: "block text-sm font-medium text-gray-700"
								}, "Nama " + toDisplayString(label), 9, ["for"]), withDirectives(createVNode("input", {
									id: role + "-nama",
									"onUpdate:modelValue": ($event) => unref(form)[role + "_nama"] = $event,
									type: "text",
									maxlength: "255",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["id", "onUpdate:modelValue"]), [[vModelText, unref(form)[role + "_nama"]]])]), createVNode("div", null, [createVNode("label", {
									for: role + "-hp",
									class: "block text-sm font-medium text-gray-700"
								}, "WhatsApp " + toDisplayString(label), 9, ["for"]), withDirectives(createVNode("input", {
									id: role + "-hp",
									"onUpdate:modelValue": ($event) => unref(form)[role + "_hp"] = $event,
									type: "tel",
									inputmode: "numeric",
									pattern: "[1-9][0-9]{7,14}",
									placeholder: "6281234567890",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["id", "onUpdate:modelValue"]), [[vModelText, unref(form)[role + "_hp"]]])])]);
							}), 128))
						]),
						createVNode("div", { class: "border-b pb-4" }, [createVNode("h3", { class: "text-lg font-medium mb-4" }, "Social Media"), createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Facebook"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).facebook = $event,
								type: "url",
								placeholder: "https://facebook.com/masjid",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).facebook]])]),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Instagram"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).instagram = $event,
								type: "url",
								placeholder: "https://instagram.com/masjid",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).instagram]])]),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Twitter/X"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).twitter = $event,
								type: "url",
								placeholder: "https://twitter.com/masjid",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).twitter]])]),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "YouTube"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).youtube = $event,
								type: "url",
								placeholder: "https://youtube.com/@masjid",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).youtube]])]),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "TikTok"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).tiktok = $event,
								type: "url",
								placeholder: "https://tiktok.com/@masjid",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).tiktok]])]),
							createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "WhatsApp Group"), withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => unref(form).whatsapp_group = $event,
								type: "url",
								placeholder: "Link grup WhatsApp jamaah",
								class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).whatsapp_group]])])
						])]),
						createVNode("div", null, [createVNode("h3", { class: "text-lg font-medium mb-4" }, "Logo & Foto Masjid"), createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [createVNode("div", null, [createVNode("label", {
							for: "mosque-logo",
							class: "block text-sm font-medium text-gray-700"
						}, "Logo Masjid"), createVNode("div", { class: "mt-1" }, [createVNode(UploadField_default, {
							id: "mosque-logo",
							modelValue: unref(form).logo,
							"onUpdate:modelValue": ($event) => unref(form).logo = $event,
							accept: "image/jpeg,image/png,image/webp",
							"saved-path": __props.settings.logo_url,
							error: unref(form).errors.logo
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"saved-path",
							"error"
						])])]), createVNode("div", null, [createVNode("label", {
							for: "mosque-foto",
							class: "block text-sm font-medium text-gray-700"
						}, "Foto Masjid"), createVNode("div", { class: "mt-1" }, [createVNode(UploadField_default, {
							id: "mosque-foto",
							modelValue: unref(form).foto,
							"onUpdate:modelValue": ($event) => unref(form).foto = $event,
							accept: "image/jpeg,image/png,image/webp",
							"saved-path": __props.settings.foto_url,
							error: unref(form).errors.foto
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"saved-path",
							"error"
						])])])])]),
						createVNode("div", null, [createVNode("h3", { class: "text-lg font-medium mb-4" }, "Jam Operasional"), createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Buka Dari"), withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).jam_buka = $event,
							type: "time",
							class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).jam_buka]])]), createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Sampai"), withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).jam_tutup = $event,
							type: "time",
							class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).jam_tutup]])])])]),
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
						}, "Simpan Profil Masjid", 8, ["disabled"])])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Settings/Masjid.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
