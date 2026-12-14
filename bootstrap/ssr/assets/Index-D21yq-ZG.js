import { t as _sfc_main$1 } from "./Modal-BvPUMxG4.js";
import { t as _sfc_main$2 } from "./InputError-DXJH4Bz-.js";
import { t as _sfc_main$3 } from "./PrimaryButton-B1NJcOT8.js";
import { t as _sfc_main$4 } from "./SecondaryButton-BD33s9TB.js";
import { t as AdminLayout_default } from "./AdminLayout-Bp-oUdvw.js";
import { t as UploadField_default } from "./UploadField-BxyOkc6g.js";
import { t as _sfc_main$5 } from "./Pagination-DiptkPBm.js";
import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, vModelText, withCtx, withDirectives, withModifiers } from "vue";
import { Head, Link, router, useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Gallery/Index.vue
var formId = "gallery-entry-form";
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: { photos: Object },
	setup(__props) {
		const props = __props;
		const editing = ref(null);
		const showingForm = ref(false);
		const videoMode = ref(false);
		const deleting = ref(false);
		const form = useForm({
			title: "",
			caption: "",
			image: null,
			video_url: ""
		});
		function openForm(photo = null, asVideo = false) {
			form.reset();
			form.clearErrors();
			editing.value = photo;
			videoMode.value = asVideo || !!photo?.video;
			form.title = photo?.title ?? "";
			form.caption = photo?.caption ?? "";
			form.video_url = photo?.video?.url ?? "";
			showingForm.value = true;
		}
		function submit() {
			const url = editing.value ? route("gallery.update", editing.value.id) : route("gallery.store");
			form.transform((data) => editing.value ? {
				...data,
				_method: "PUT"
			} : data).post(url, {
				forceFormData: true,
				preserveScroll: true,
				onSuccess: () => {
					showingForm.value = false;
				}
			});
		}
		function remove(photo) {
			if (deleting.value || !window.confirm(`Hapus “${photo.title}” dari galeri?`)) return;
			router.delete(route("gallery.destroy", photo.id), {
				preserveScroll: true,
				onStart: () => {
					deleting.value = true;
				},
				onFinish: () => {
					deleting.value = false;
				},
				onSuccess: () => {
					if (!props.photos.data.length && props.photos.prev_page_url) router.visit(props.photos.prev_page_url);
				}
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(AdminLayout_default, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: "Kelola Galeri" }, null, _parent, _scopeId));
						_push(`<div class="flex flex-wrap items-center justify-between gap-4"${_scopeId}><h1 class="text-2xl font-bold text-gray-900 sm:text-3xl"${_scopeId}>Kelola Galeri</h1><div class="flex flex-wrap items-center gap-3"${_scopeId}>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("public.gallery"),
							class: "rounded-md px-2 py-2 text-sm font-semibold text-emerald-800 hover:underline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Lihat galeri publik `);
								else return [createTextVNode(" Lihat galeri publik ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$4, {
							type: "button",
							onClick: ($event) => openForm(null, true)
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Tambah video`);
								else return [createTextVNode("Tambah video")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$3, {
							type: "button",
							onClick: ($event) => openForm()
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Tambah foto`);
								else return [createTextVNode("Tambah foto")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></div>`);
						if (!__props.photos.data.length) _push(`<p class="mt-6 rounded-xl border bg-white p-8 text-center text-gray-600"${_scopeId}> Belum ada foto atau video di galeri. </p>`);
						else {
							_push(`<div class="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"${_scopeId}><!--[-->`);
							ssrRenderList(__props.photos.data, (photo) => {
								_push(`<article class="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white"${_scopeId}>`);
								if (photo.image_url) _push(`<img${ssrRenderAttr("src", photo.image_url)}${ssrRenderAttr("alt", photo.title)} loading="lazy" decoding="async" class="aspect-[4/3] w-full bg-gray-100 object-cover"${_scopeId}>`);
								else if (photo.video) _push(`<div class="grid aspect-[4/3] place-items-center bg-gray-100"${_scopeId}><a${ssrRenderAttr("href", photo.video.url)} target="_blank" rel="noopener noreferrer" class="rounded-md px-3 py-2 text-sm font-semibold text-emerald-800 hover:underline"${_scopeId}> Buka video di ${ssrInterpolate(photo.video.provider)}</a></div>`);
								else _push(`<!---->`);
								_push(`<div class="flex-1 p-4"${_scopeId}><h2 class="break-words font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(photo.title)}</h2>`);
								if (photo.caption) _push(`<p class="mt-1 whitespace-pre-line break-words text-sm text-gray-600"${_scopeId}>${ssrInterpolate(photo.caption)}</p>`);
								else _push(`<!---->`);
								_push(`</div><div class="flex gap-2 border-t px-3 py-2"${_scopeId}><button type="button" class="min-h-11 px-2 text-sm font-semibold text-emerald-800 hover:underline"${_scopeId}> Ubah </button><button type="button"${ssrIncludeBooleanAttr(deleting.value) ? " disabled" : ""} class="min-h-11 px-2 text-sm font-semibold text-red-700 hover:underline disabled:opacity-50"${_scopeId}> Hapus </button></div></article>`);
							});
							_push(`<!--]--></div>`);
						}
						_push(ssrRenderComponent(_sfc_main$5, {
							class: "mt-6",
							links: __props.photos.links
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							show: showingForm.value,
							title: (editing.value ? "Ubah " : "Tambah ") + (videoMode.value ? "video" : "foto"),
							onClose: ($event) => !unref(form).processing && (showingForm.value = false)
						}, {
							footer: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_sfc_main$4, {
										disabled: unref(form).processing,
										onClick: ($event) => showingForm.value = false
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Batal`);
											else return [createTextVNode("Batal")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(_sfc_main$3, {
										type: "submit",
										form: formId,
										disabled: unref(form).processing,
										class: "ms-3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Simpan`);
											else return [createTextVNode("Simpan")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(_sfc_main$4, {
									disabled: unref(form).processing,
									onClick: ($event) => showingForm.value = false
								}, {
									default: withCtx(() => [createTextVNode("Batal")]),
									_: 1
								}, 8, ["disabled", "onClick"]), createVNode(_sfc_main$3, {
									type: "submit",
									form: formId,
									disabled: unref(form).processing,
									class: "ms-3"
								}, {
									default: withCtx(() => [createTextVNode("Simpan")]),
									_: 1
								}, 8, ["disabled"])];
							}),
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form${ssrRenderAttr("id", formId)} class="space-y-4"${_scopeId}><div${_scopeId}><label for="gallery-title" class="block font-medium text-gray-900"${_scopeId}>Judul</label><input id="gallery-title"${ssrRenderAttr("value", unref(form).title)} required maxlength="150" class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"${_scopeId}>`);
									_push(ssrRenderComponent(_sfc_main$2, {
										class: "mt-1",
										message: unref(form).errors.title
									}, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><label for="gallery-caption" class="block font-medium text-gray-900"${_scopeId}>Keterangan (opsional)</label><textarea id="gallery-caption" rows="3" maxlength="1000" class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"${_scopeId}>${ssrInterpolate(unref(form).caption)}</textarea>`);
									_push(ssrRenderComponent(_sfc_main$2, {
										class: "mt-1",
										message: unref(form).errors.caption
									}, null, _parent, _scopeId));
									_push(`</div>`);
									if (videoMode.value) {
										_push(`<div${_scopeId}><label for="gallery-video" class="block font-medium text-gray-900"${_scopeId}>Tautan video</label><input id="gallery-video"${ssrRenderAttr("value", unref(form).video_url)} type="url" required maxlength="2048" aria-describedby="gallery-video-help" placeholder="https://" class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"${_scopeId}><p id="gallery-video-help" class="mt-1 text-xs text-gray-600"${_scopeId}> Gunakan tautan langsung ke video publik di YouTube, Instagram, TikTok, atau Facebook. </p>`);
										_push(ssrRenderComponent(_sfc_main$2, {
											class: "mt-1",
											message: unref(form).errors.video_url
										}, null, _parent, _scopeId));
										_push(`</div>`);
									} else {
										_push(`<div${_scopeId}><label for="gallery-image" class="block font-medium text-gray-900"${_scopeId}>${ssrInterpolate(editing.value ? "Ganti foto (opsional)" : "Foto")}</label>`);
										_push(ssrRenderComponent(UploadField_default, {
											id: "gallery-image",
											modelValue: unref(form).image,
											"onUpdate:modelValue": ($event) => unref(form).image = $event,
											accept: "image/jpeg,image/png,image/webp",
											required: !editing.value,
											"help-id": "gallery-image-help",
											error: unref(form).errors.image
										}, null, _parent, _scopeId));
										_push(`<p id="gallery-image-help" class="mt-1 text-xs text-gray-600"${_scopeId}>JPG, PNG, atau WebP. Maksimal 10 MB dan 26 megapiksel. Foto dikompresi otomatis.</p></div>`);
									}
									if (unref(form).processing) _push(`<p role="status"${_scopeId}>${ssrInterpolate(!videoMode.value && unref(form).progress ? `Mengunggah foto (${unref(form).progress.percentage}%)…` : "Menyimpan…")}</p>`);
									else _push(`<!---->`);
									_push(`</form>`);
								} else return [createVNode("form", {
									id: formId,
									class: "space-y-4",
									onSubmit: withModifiers(submit, ["prevent"])
								}, [
									createVNode("div", null, [
										createVNode("label", {
											for: "gallery-title",
											class: "block font-medium text-gray-900"
										}, "Judul"),
										withDirectives(createVNode("input", {
											id: "gallery-title",
											"onUpdate:modelValue": ($event) => unref(form).title = $event,
											required: "",
											maxlength: "150",
											class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
										}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).title]]),
										createVNode(_sfc_main$2, {
											class: "mt-1",
											message: unref(form).errors.title
										}, null, 8, ["message"])
									]),
									createVNode("div", null, [
										createVNode("label", {
											for: "gallery-caption",
											class: "block font-medium text-gray-900"
										}, "Keterangan (opsional)"),
										withDirectives(createVNode("textarea", {
											id: "gallery-caption",
											"onUpdate:modelValue": ($event) => unref(form).caption = $event,
											rows: "3",
											maxlength: "1000",
											class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
										}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).caption]]),
										createVNode(_sfc_main$2, {
											class: "mt-1",
											message: unref(form).errors.caption
										}, null, 8, ["message"])
									]),
									videoMode.value ? (openBlock(), createBlock("div", { key: 0 }, [
										createVNode("label", {
											for: "gallery-video",
											class: "block font-medium text-gray-900"
										}, "Tautan video"),
										withDirectives(createVNode("input", {
											id: "gallery-video",
											"onUpdate:modelValue": ($event) => unref(form).video_url = $event,
											type: "url",
											required: "",
											maxlength: "2048",
											"aria-describedby": "gallery-video-help",
											placeholder: "https://",
											class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
										}, null, 8, ["onUpdate:modelValue"]), [[
											vModelText,
											unref(form).video_url,
											void 0,
											{ trim: true }
										]]),
										createVNode("p", {
											id: "gallery-video-help",
											class: "mt-1 text-xs text-gray-600"
										}, " Gunakan tautan langsung ke video publik di YouTube, Instagram, TikTok, atau Facebook. "),
										createVNode(_sfc_main$2, {
											class: "mt-1",
											message: unref(form).errors.video_url
										}, null, 8, ["message"])
									])) : (openBlock(), createBlock("div", { key: 1 }, [
										createVNode("label", {
											for: "gallery-image",
											class: "block font-medium text-gray-900"
										}, toDisplayString(editing.value ? "Ganti foto (opsional)" : "Foto"), 1),
										createVNode(UploadField_default, {
											id: "gallery-image",
											modelValue: unref(form).image,
											"onUpdate:modelValue": ($event) => unref(form).image = $event,
											accept: "image/jpeg,image/png,image/webp",
											required: !editing.value,
											"help-id": "gallery-image-help",
											error: unref(form).errors.image
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"required",
											"error"
										]),
										createVNode("p", {
											id: "gallery-image-help",
											class: "mt-1 text-xs text-gray-600"
										}, "JPG, PNG, atau WebP. Maksimal 10 MB dan 26 megapiksel. Foto dikompresi otomatis.")
									])),
									unref(form).processing ? (openBlock(), createBlock("p", {
										key: 2,
										role: "status"
									}, toDisplayString(!videoMode.value && unref(form).progress ? `Mengunggah foto (${unref(form).progress.percentage}%)…` : "Menyimpan…"), 1)) : createCommentVNode("", true)
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(unref(Head), { title: "Kelola Galeri" }),
						createVNode("div", { class: "flex flex-wrap items-center justify-between gap-4" }, [createVNode("h1", { class: "text-2xl font-bold text-gray-900 sm:text-3xl" }, "Kelola Galeri"), createVNode("div", { class: "flex flex-wrap items-center gap-3" }, [
							createVNode(unref(Link), {
								href: _ctx.route("public.gallery"),
								class: "rounded-md px-2 py-2 text-sm font-semibold text-emerald-800 hover:underline"
							}, {
								default: withCtx(() => [createTextVNode(" Lihat galeri publik ")]),
								_: 1
							}, 8, ["href"]),
							createVNode(_sfc_main$4, {
								type: "button",
								onClick: ($event) => openForm(null, true)
							}, {
								default: withCtx(() => [createTextVNode("Tambah video")]),
								_: 1
							}, 8, ["onClick"]),
							createVNode(_sfc_main$3, {
								type: "button",
								onClick: ($event) => openForm()
							}, {
								default: withCtx(() => [createTextVNode("Tambah foto")]),
								_: 1
							}, 8, ["onClick"])
						])]),
						!__props.photos.data.length ? (openBlock(), createBlock("p", {
							key: 0,
							class: "mt-6 rounded-xl border bg-white p-8 text-center text-gray-600"
						}, " Belum ada foto atau video di galeri. ")) : (openBlock(), createBlock("div", {
							key: 1,
							class: "mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.photos.data, (photo) => {
							return openBlock(), createBlock("article", {
								key: photo.id,
								class: "flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white"
							}, [
								photo.image_url ? (openBlock(), createBlock("img", {
									key: 0,
									src: photo.image_url,
									alt: photo.title,
									loading: "lazy",
									decoding: "async",
									class: "aspect-[4/3] w-full bg-gray-100 object-cover"
								}, null, 8, ["src", "alt"])) : photo.video ? (openBlock(), createBlock("div", {
									key: 1,
									class: "grid aspect-[4/3] place-items-center bg-gray-100"
								}, [createVNode("a", {
									href: photo.video.url,
									target: "_blank",
									rel: "noopener noreferrer",
									class: "rounded-md px-3 py-2 text-sm font-semibold text-emerald-800 hover:underline"
								}, " Buka video di " + toDisplayString(photo.video.provider), 9, ["href"])])) : createCommentVNode("", true),
								createVNode("div", { class: "flex-1 p-4" }, [createVNode("h2", { class: "break-words font-semibold text-gray-900" }, toDisplayString(photo.title), 1), photo.caption ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mt-1 whitespace-pre-line break-words text-sm text-gray-600"
								}, toDisplayString(photo.caption), 1)) : createCommentVNode("", true)]),
								createVNode("div", { class: "flex gap-2 border-t px-3 py-2" }, [createVNode("button", {
									type: "button",
									class: "min-h-11 px-2 text-sm font-semibold text-emerald-800 hover:underline",
									onClick: ($event) => openForm(photo)
								}, " Ubah ", 8, ["onClick"]), createVNode("button", {
									type: "button",
									disabled: deleting.value,
									class: "min-h-11 px-2 text-sm font-semibold text-red-700 hover:underline disabled:opacity-50",
									onClick: ($event) => remove(photo)
								}, " Hapus ", 8, ["disabled", "onClick"])])
							]);
						}), 128))])),
						createVNode(_sfc_main$5, {
							class: "mt-6",
							links: __props.photos.links
						}, null, 8, ["links"]),
						createVNode(_sfc_main$1, {
							show: showingForm.value,
							title: (editing.value ? "Ubah " : "Tambah ") + (videoMode.value ? "video" : "foto"),
							onClose: ($event) => !unref(form).processing && (showingForm.value = false)
						}, {
							footer: withCtx(() => [createVNode(_sfc_main$4, {
								disabled: unref(form).processing,
								onClick: ($event) => showingForm.value = false
							}, {
								default: withCtx(() => [createTextVNode("Batal")]),
								_: 1
							}, 8, ["disabled", "onClick"]), createVNode(_sfc_main$3, {
								type: "submit",
								form: formId,
								disabled: unref(form).processing,
								class: "ms-3"
							}, {
								default: withCtx(() => [createTextVNode("Simpan")]),
								_: 1
							}, 8, ["disabled"])]),
							default: withCtx(() => [createVNode("form", {
								id: formId,
								class: "space-y-4",
								onSubmit: withModifiers(submit, ["prevent"])
							}, [
								createVNode("div", null, [
									createVNode("label", {
										for: "gallery-title",
										class: "block font-medium text-gray-900"
									}, "Judul"),
									withDirectives(createVNode("input", {
										id: "gallery-title",
										"onUpdate:modelValue": ($event) => unref(form).title = $event,
										required: "",
										maxlength: "150",
										class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).title]]),
									createVNode(_sfc_main$2, {
										class: "mt-1",
										message: unref(form).errors.title
									}, null, 8, ["message"])
								]),
								createVNode("div", null, [
									createVNode("label", {
										for: "gallery-caption",
										class: "block font-medium text-gray-900"
									}, "Keterangan (opsional)"),
									withDirectives(createVNode("textarea", {
										id: "gallery-caption",
										"onUpdate:modelValue": ($event) => unref(form).caption = $event,
										rows: "3",
										maxlength: "1000",
										class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).caption]]),
									createVNode(_sfc_main$2, {
										class: "mt-1",
										message: unref(form).errors.caption
									}, null, 8, ["message"])
								]),
								videoMode.value ? (openBlock(), createBlock("div", { key: 0 }, [
									createVNode("label", {
										for: "gallery-video",
										class: "block font-medium text-gray-900"
									}, "Tautan video"),
									withDirectives(createVNode("input", {
										id: "gallery-video",
										"onUpdate:modelValue": ($event) => unref(form).video_url = $event,
										type: "url",
										required: "",
										maxlength: "2048",
										"aria-describedby": "gallery-video-help",
										placeholder: "https://",
										class: "mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700"
									}, null, 8, ["onUpdate:modelValue"]), [[
										vModelText,
										unref(form).video_url,
										void 0,
										{ trim: true }
									]]),
									createVNode("p", {
										id: "gallery-video-help",
										class: "mt-1 text-xs text-gray-600"
									}, " Gunakan tautan langsung ke video publik di YouTube, Instagram, TikTok, atau Facebook. "),
									createVNode(_sfc_main$2, {
										class: "mt-1",
										message: unref(form).errors.video_url
									}, null, 8, ["message"])
								])) : (openBlock(), createBlock("div", { key: 1 }, [
									createVNode("label", {
										for: "gallery-image",
										class: "block font-medium text-gray-900"
									}, toDisplayString(editing.value ? "Ganti foto (opsional)" : "Foto"), 1),
									createVNode(UploadField_default, {
										id: "gallery-image",
										modelValue: unref(form).image,
										"onUpdate:modelValue": ($event) => unref(form).image = $event,
										accept: "image/jpeg,image/png,image/webp",
										required: !editing.value,
										"help-id": "gallery-image-help",
										error: unref(form).errors.image
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"required",
										"error"
									]),
									createVNode("p", {
										id: "gallery-image-help",
										class: "mt-1 text-xs text-gray-600"
									}, "JPG, PNG, atau WebP. Maksimal 10 MB dan 26 megapiksel. Foto dikompresi otomatis.")
								])),
								unref(form).processing ? (openBlock(), createBlock("p", {
									key: 2,
									role: "status"
								}, toDisplayString(!videoMode.value && unref(form).progress ? `Mengunggah foto (${unref(form).progress.percentage}%)…` : "Menyimpan…"), 1)) : createCommentVNode("", true)
							], 32)]),
							_: 1
						}, 8, [
							"show",
							"title",
							"onClose"
						])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Gallery/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
