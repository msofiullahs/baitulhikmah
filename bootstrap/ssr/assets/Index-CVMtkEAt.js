import { t as _sfc_main$1 } from "./Modal-CLSC5svO.js";
import { t as AdminLayout_default } from "./AdminLayout-BUC77gai.js";
import { t as _sfc_main$2 } from "./Pagination-DiptkPBm.js";
import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, mergeProps, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, vModelCheckbox, vModelSelect, vModelText, withCtx, withDirectives, withKeys, withModifiers } from "vue";
import { router, useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Ziswaf/Mustahiq/Index.vue
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: {
		mustahiqs: Object,
		counts: Object,
		filters: Object
	},
	setup(__props) {
		const props = __props;
		const showModal = ref(false);
		const search = ref(props.filters?.search ?? "");
		const filterCategory = ref(props.filters?.kategori ?? "");
		const editingId = ref(null);
		const isEditing = computed(() => editingId.value !== null);
		const form = useForm({
			nama: "",
			kategori: "",
			alamat: "",
			no_hp: "",
			catatan: "",
			status: "aktif"
		});
		const countByCategory = (category) => props.counts?.[category] ?? 0;
		const totalMustahiqs = computed(() => Object.values(props.counts ?? {}).reduce((sum, value) => sum + Number(value), 0));
		const applyFilters = () => {
			router.get(route("ziswaf.mustahiq.index"), {
				search: search.value,
				kategori: filterCategory.value
			}, { preserveState: true });
		};
		const resetForm = () => {
			form.resetAndClearErrors();
			editingId.value = null;
		};
		const submitForm = () => {
			const options = { onSuccess: () => {
				showModal.value = false;
				resetForm();
			} };
			if (isEditing.value) form.put(route("mustahiq.update", editingId.value), options);
			else form.post(route("mustahiq.store"), options);
		};
		const editMustahiq = (mustahiq) => {
			form.resetAndClearErrors();
			Object.assign(form, {
				nama: mustahiq.nama,
				kategori: mustahiq.kategori,
				alamat: mustahiq.alamat ?? "",
				no_hp: mustahiq.no_hp ?? "",
				catatan: mustahiq.catatan ?? "",
				status: mustahiq.status
			});
			editingId.value = mustahiq.id;
			showModal.value = true;
		};
		const deleteMustahiq = (id) => {
			if (confirm("Apakah Anda yakin ingin menghapus mustahik ini?")) router.delete(route("mustahiq.destroy", id));
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(AdminLayout_default, mergeProps({ title: "Mustahik ZISWAF" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="space-y-6"${_scopeId}><div class="flex justify-between items-center"${_scopeId}><div class="flex items-center gap-4"${_scopeId}><a${ssrRenderAttr("href", _ctx.route("ziswaf.donations.index"))} class="text-gray-500 hover:text-primary transition flex items-center gap-1"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"${_scopeId}></path></svg> Kembali </a><h1 class="text-2xl font-bold text-gray-900"${_scopeId}>Data Mustahik (Penerima ZISWAF)</h1></div><button class="btn-primary"${_scopeId}><i class="fas fa-plus mr-2"${_scopeId}></i>Tambah Mustahik </button></div><div class="grid grid-cols-1 md:grid-cols-4 gap-4"${_scopeId}><div class="bg-white rounded-lg shadow p-4"${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Total Mustahik</div><div class="text-2xl font-bold text-blue-600"${_scopeId}>${ssrInterpolate(totalMustahiqs.value)}</div></div><div class="bg-white rounded-lg shadow p-4"${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Fakir</div><div class="text-2xl font-bold text-red-600"${_scopeId}>${ssrInterpolate(countByCategory("fakir"))}</div></div><div class="bg-white rounded-lg shadow p-4"${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Miskin</div><div class="text-2xl font-bold text-orange-600"${_scopeId}>${ssrInterpolate(countByCategory("miskin"))}</div></div><div class="bg-white rounded-lg shadow p-4"${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Asnaf Lainnya</div><div class="text-2xl font-bold text-green-600"${_scopeId}>${ssrInterpolate(totalMustahiqs.value - countByCategory("fakir") - countByCategory("miskin"))}</div></div></div><div class="bg-white rounded-lg shadow p-4"${_scopeId}><div class="flex gap-4"${_scopeId}><input${ssrRenderAttr("value", search.value)} type="text" placeholder="Cari nama mustahik..." class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"${_scopeId}><select class="px-4 py-2 border rounded-lg"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "") : ssrLooseEqual(filterCategory.value, "")) ? " selected" : ""}${_scopeId}>Semua Kategori</option><option value="fakir"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "fakir") : ssrLooseEqual(filterCategory.value, "fakir")) ? " selected" : ""}${_scopeId}>Fakir</option><option value="miskin"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "miskin") : ssrLooseEqual(filterCategory.value, "miskin")) ? " selected" : ""}${_scopeId}>Miskin</option><option value="amil"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "amil") : ssrLooseEqual(filterCategory.value, "amil")) ? " selected" : ""}${_scopeId}>Amil</option><option value="mualaf"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "mualaf") : ssrLooseEqual(filterCategory.value, "mualaf")) ? " selected" : ""}${_scopeId}>Muallaf</option><option value="riqab"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "riqab") : ssrLooseEqual(filterCategory.value, "riqab")) ? " selected" : ""}${_scopeId}>Riqab (Budak)</option><option value="gharimin"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "gharimin") : ssrLooseEqual(filterCategory.value, "gharimin")) ? " selected" : ""}${_scopeId}>Gharimin (Berhutang)</option><option value="fisabilillah"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "fisabilillah") : ssrLooseEqual(filterCategory.value, "fisabilillah")) ? " selected" : ""}${_scopeId}>Sabilillah</option><option value="ibnu_sabil"${ssrIncludeBooleanAttr(Array.isArray(filterCategory.value) ? ssrLooseContain(filterCategory.value, "ibnu_sabil") : ssrLooseEqual(filterCategory.value, "ibnu_sabil")) ? " selected" : ""}${_scopeId}>Ibnu Sabil</option></select><button type="button" class="btn-secondary"${_scopeId}>Cari</button></div></div><div class="bg-white rounded-lg shadow overflow-hidden"${_scopeId}><table class="min-w-full divide-y divide-gray-200"${_scopeId}><thead class="bg-gray-50"${_scopeId}><tr${_scopeId}><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>Nama</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>Kategori (Asnaf)</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>Alamat</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>No. HP</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>Status</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"${_scopeId}>Aksi</th></tr></thead><tbody class="bg-white divide-y divide-gray-200"${_scopeId}><!--[-->`);
						ssrRenderList(__props.mustahiqs.data, (mustahiq) => {
							_push(`<tr${_scopeId}><td class="px-6 py-4 whitespace-nowrap"${_scopeId}>${ssrInterpolate(mustahiq.nama)}</td><td class="px-6 py-4 whitespace-nowrap"${_scopeId}><span class="px-2 py-1 text-xs rounded-full capitalize bg-blue-100 text-blue-800"${_scopeId}>${ssrInterpolate(mustahiq.kategori.replace("_", " "))}</span></td><td class="px-6 py-4 text-sm text-gray-500"${_scopeId}>${ssrInterpolate(mustahiq.alamat)}</td><td class="px-6 py-4 whitespace-nowrap"${_scopeId}>${ssrInterpolate(mustahiq.no_hp || "-")}</td><td class="px-6 py-4 whitespace-nowrap"${_scopeId}><span class="${ssrRenderClass([mustahiq.status === "aktif" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800", "px-2 py-1 text-xs rounded-full"])}"${_scopeId}>${ssrInterpolate(mustahiq.status === "aktif" ? "Aktif" : "Nonaktif")}</span></td><td class="px-6 py-4 whitespace-nowrap text-sm font-medium"${_scopeId}><button class="text-blue-600 hover:text-blue-900 mr-3"${_scopeId}>Edit</button><button class="text-red-600 hover:text-red-900"${_scopeId}>Hapus</button></td></tr>`);
						});
						_push(`<!--]--></tbody></table></div>`);
						_push(ssrRenderComponent(_sfc_main$2, { links: __props.mustahiqs.links }, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							show: showModal.value,
							onClose: ($event) => showModal.value = false,
							"max-width": "lg"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="p-6 space-y-4"${_scopeId}><h2 class="text-xl font-bold"${_scopeId}>${ssrInterpolate(isEditing.value ? "Edit" : "Tambah")} Mustahik</h2><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Nama Lengkap</label><input${ssrRenderAttr("value", unref(form).nama)} type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Kategori (Asnaf)</label><select required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "") : ssrLooseEqual(unref(form).kategori, "")) ? " selected" : ""}${_scopeId}>Pilih Kategori</option><option value="fakir"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "fakir") : ssrLooseEqual(unref(form).kategori, "fakir")) ? " selected" : ""}${_scopeId}>Fakir - Tidak punya harta &amp; tenaga</option><option value="miskin"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "miskin") : ssrLooseEqual(unref(form).kategori, "miskin")) ? " selected" : ""}${_scopeId}>Miskin - Punya sedikit harta</option><option value="amil"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "amil") : ssrLooseEqual(unref(form).kategori, "amil")) ? " selected" : ""}${_scopeId}>Amil - Pengelola ZISWAF</option><option value="mualaf"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "mualaf") : ssrLooseEqual(unref(form).kategori, "mualaf")) ? " selected" : ""}${_scopeId}>Muallaf - Baru masuk Islam</option><option value="riqab"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "riqab") : ssrLooseEqual(unref(form).kategori, "riqab")) ? " selected" : ""}${_scopeId}>Riqab - Budak/Hamba Sahaya</option><option value="gharimin"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "gharimin") : ssrLooseEqual(unref(form).kategori, "gharimin")) ? " selected" : ""}${_scopeId}>Gharimin - Orang Berhutang</option><option value="fisabilillah"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "fisabilillah") : ssrLooseEqual(unref(form).kategori, "fisabilillah")) ? " selected" : ""}${_scopeId}>Sabilillah - Pejuang di Jalan Allah</option><option value="ibnu_sabil"${ssrIncludeBooleanAttr(Array.isArray(unref(form).kategori) ? ssrLooseContain(unref(form).kategori, "ibnu_sabil") : ssrLooseEqual(unref(form).kategori, "ibnu_sabil")) ? " selected" : ""}${_scopeId}>Ibnu Sabil - Musafir Kehabisan Bekal</option></select></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Alamat</label><textarea rows="3" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}>${ssrInterpolate(unref(form).alamat)}</textarea></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>No. HP</label><input${ssrRenderAttr("value", unref(form).no_hp)} type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}>Catatan/Kondisi Khusus</label><textarea rows="2" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}>${ssrInterpolate(unref(form).catatan)}</textarea></div>`);
									if (isEditing.value) _push(`<div${_scopeId}><label class="flex items-center"${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).status, "aktif")) ? " checked" : ""} type="checkbox" class="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500"${_scopeId}><span class="ml-2 text-sm text-gray-700"${_scopeId}>Aktif</span></label></div>`);
									else _push(`<!---->`);
									if (unref(form).hasErrors) {
										_push(`<ul role="alert" class="list-disc pl-5 text-sm text-red-700"${_scopeId}><!--[-->`);
										ssrRenderList(unref(form).errors, (message, key) => {
											_push(`<li${_scopeId}>${ssrInterpolate(message)}</li>`);
										});
										_push(`<!--]--></ul>`);
									} else _push(`<!---->`);
									_push(`<div class="flex justify-end gap-3 pt-4"${_scopeId}><button type="button" class="btn-secondary"${_scopeId}>Batal</button><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(isEditing.value ? "Update" : "Simpan")}</button></div></form>`);
								} else return [createVNode("form", {
									onSubmit: withModifiers(submitForm, ["prevent"]),
									class: "p-6 space-y-4"
								}, [
									createVNode("h2", { class: "text-xl font-bold" }, toDisplayString(isEditing.value ? "Edit" : "Tambah") + " Mustahik", 1),
									createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Nama Lengkap"), withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).nama = $event,
										type: "text",
										required: "",
										class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).nama]])]),
									createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kategori (Asnaf)"), withDirectives(createVNode("select", {
										"onUpdate:modelValue": ($event) => unref(form).kategori = $event,
										required: "",
										class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, [
										createVNode("option", { value: "" }, "Pilih Kategori"),
										createVNode("option", { value: "fakir" }, "Fakir - Tidak punya harta & tenaga"),
										createVNode("option", { value: "miskin" }, "Miskin - Punya sedikit harta"),
										createVNode("option", { value: "amil" }, "Amil - Pengelola ZISWAF"),
										createVNode("option", { value: "mualaf" }, "Muallaf - Baru masuk Islam"),
										createVNode("option", { value: "riqab" }, "Riqab - Budak/Hamba Sahaya"),
										createVNode("option", { value: "gharimin" }, "Gharimin - Orang Berhutang"),
										createVNode("option", { value: "fisabilillah" }, "Sabilillah - Pejuang di Jalan Allah"),
										createVNode("option", { value: "ibnu_sabil" }, "Ibnu Sabil - Musafir Kehabisan Bekal")
									], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).kategori]])]),
									createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Alamat"), withDirectives(createVNode("textarea", {
										"onUpdate:modelValue": ($event) => unref(form).alamat = $event,
										rows: "3",
										required: "",
										class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).alamat]])]),
									createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "No. HP"), withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).no_hp = $event,
										type: "text",
										class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).no_hp]])]),
									createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Catatan/Kondisi Khusus"), withDirectives(createVNode("textarea", {
										"onUpdate:modelValue": ($event) => unref(form).catatan = $event,
										rows: "2",
										class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).catatan]])]),
									isEditing.value ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("label", { class: "flex items-center" }, [withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).status = $event,
										"true-value": "aktif",
										"false-value": "tidak_aktif",
										type: "checkbox",
										class: "rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(form).status]]), createVNode("span", { class: "ml-2 text-sm text-gray-700" }, "Aktif")])])) : createCommentVNode("", true),
									unref(form).hasErrors ? (openBlock(), createBlock("ul", {
										key: 1,
										role: "alert",
										class: "list-disc pl-5 text-sm text-red-700"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(form).errors, (message, key) => {
										return openBlock(), createBlock("li", { key }, toDisplayString(message), 1);
									}), 128))])) : createCommentVNode("", true),
									createVNode("div", { class: "flex justify-end gap-3 pt-4" }, [createVNode("button", {
										type: "button",
										onClick: ($event) => showModal.value = false,
										class: "btn-secondary"
									}, "Batal", 8, ["onClick"]), createVNode("button", {
										type: "submit",
										disabled: unref(form).processing,
										class: "btn-primary"
									}, toDisplayString(isEditing.value ? "Update" : "Simpan"), 9, ["disabled"])])
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "space-y-6" }, [
						createVNode("div", { class: "flex justify-between items-center" }, [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("a", {
							href: _ctx.route("ziswaf.donations.index"),
							class: "text-gray-500 hover:text-primary transition flex items-center gap-1"
						}, [(openBlock(), createBlock("svg", {
							xmlns: "http://www.w3.org/2000/svg",
							class: "w-5 h-5",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor"
						}, [createVNode("path", {
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2",
							d: "M10 19l-7-7m0 0l7-7m-7 7h18"
						})])), createTextVNode(" Kembali ")], 8, ["href"]), createVNode("h1", { class: "text-2xl font-bold text-gray-900" }, "Data Mustahik (Penerima ZISWAF)")]), createVNode("button", {
							onClick: ($event) => {
								resetForm();
								showModal.value = true;
							},
							class: "btn-primary"
						}, [createVNode("i", { class: "fas fa-plus mr-2" }), createTextVNode("Tambah Mustahik ")], 8, ["onClick"])]),
						createVNode("div", { class: "grid grid-cols-1 md:grid-cols-4 gap-4" }, [
							createVNode("div", { class: "bg-white rounded-lg shadow p-4" }, [createVNode("div", { class: "text-sm text-gray-500" }, "Total Mustahik"), createVNode("div", { class: "text-2xl font-bold text-blue-600" }, toDisplayString(totalMustahiqs.value), 1)]),
							createVNode("div", { class: "bg-white rounded-lg shadow p-4" }, [createVNode("div", { class: "text-sm text-gray-500" }, "Fakir"), createVNode("div", { class: "text-2xl font-bold text-red-600" }, toDisplayString(countByCategory("fakir")), 1)]),
							createVNode("div", { class: "bg-white rounded-lg shadow p-4" }, [createVNode("div", { class: "text-sm text-gray-500" }, "Miskin"), createVNode("div", { class: "text-2xl font-bold text-orange-600" }, toDisplayString(countByCategory("miskin")), 1)]),
							createVNode("div", { class: "bg-white rounded-lg shadow p-4" }, [createVNode("div", { class: "text-sm text-gray-500" }, "Asnaf Lainnya"), createVNode("div", { class: "text-2xl font-bold text-green-600" }, toDisplayString(totalMustahiqs.value - countByCategory("fakir") - countByCategory("miskin")), 1)])
						]),
						createVNode("div", { class: "bg-white rounded-lg shadow p-4" }, [createVNode("div", { class: "flex gap-4" }, [
							withDirectives(createVNode("input", {
								"onUpdate:modelValue": ($event) => search.value = $event,
								onKeyup: withKeys(applyFilters, ["enter"]),
								type: "text",
								placeholder: "Cari nama mustahik...",
								class: "flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
							}, null, 40, ["onUpdate:modelValue"]), [[vModelText, search.value]]),
							withDirectives(createVNode("select", {
								"onUpdate:modelValue": ($event) => filterCategory.value = $event,
								onChange: applyFilters,
								class: "px-4 py-2 border rounded-lg"
							}, [
								createVNode("option", { value: "" }, "Semua Kategori"),
								createVNode("option", { value: "fakir" }, "Fakir"),
								createVNode("option", { value: "miskin" }, "Miskin"),
								createVNode("option", { value: "amil" }, "Amil"),
								createVNode("option", { value: "mualaf" }, "Muallaf"),
								createVNode("option", { value: "riqab" }, "Riqab (Budak)"),
								createVNode("option", { value: "gharimin" }, "Gharimin (Berhutang)"),
								createVNode("option", { value: "fisabilillah" }, "Sabilillah"),
								createVNode("option", { value: "ibnu_sabil" }, "Ibnu Sabil")
							], 40, ["onUpdate:modelValue"]), [[vModelSelect, filterCategory.value]]),
							createVNode("button", {
								type: "button",
								onClick: applyFilters,
								class: "btn-secondary"
							}, "Cari")
						])]),
						createVNode("div", { class: "bg-white rounded-lg shadow overflow-hidden" }, [createVNode("table", { class: "min-w-full divide-y divide-gray-200" }, [createVNode("thead", { class: "bg-gray-50" }, [createVNode("tr", null, [
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "Nama"),
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "Kategori (Asnaf)"),
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "Alamat"),
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "No. HP"),
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "Status"),
							createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" }, "Aksi")
						])]), createVNode("tbody", { class: "bg-white divide-y divide-gray-200" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.mustahiqs.data, (mustahiq) => {
							return openBlock(), createBlock("tr", { key: mustahiq.id }, [
								createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, toDisplayString(mustahiq.nama), 1),
								createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, [createVNode("span", { class: "px-2 py-1 text-xs rounded-full capitalize bg-blue-100 text-blue-800" }, toDisplayString(mustahiq.kategori.replace("_", " ")), 1)]),
								createVNode("td", { class: "px-6 py-4 text-sm text-gray-500" }, toDisplayString(mustahiq.alamat), 1),
								createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, toDisplayString(mustahiq.no_hp || "-"), 1),
								createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, [createVNode("span", { class: [mustahiq.status === "aktif" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800", "px-2 py-1 text-xs rounded-full"] }, toDisplayString(mustahiq.status === "aktif" ? "Aktif" : "Nonaktif"), 3)]),
								createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm font-medium" }, [createVNode("button", {
									onClick: ($event) => editMustahiq(mustahiq),
									class: "text-blue-600 hover:text-blue-900 mr-3"
								}, "Edit", 8, ["onClick"]), createVNode("button", {
									onClick: ($event) => deleteMustahiq(mustahiq.id),
									class: "text-red-600 hover:text-red-900"
								}, "Hapus", 8, ["onClick"])])
							]);
						}), 128))])])]),
						createVNode(_sfc_main$2, { links: __props.mustahiqs.links }, null, 8, ["links"]),
						createVNode(_sfc_main$1, {
							show: showModal.value,
							onClose: ($event) => showModal.value = false,
							"max-width": "lg"
						}, {
							default: withCtx(() => [createVNode("form", {
								onSubmit: withModifiers(submitForm, ["prevent"]),
								class: "p-6 space-y-4"
							}, [
								createVNode("h2", { class: "text-xl font-bold" }, toDisplayString(isEditing.value ? "Edit" : "Tambah") + " Mustahik", 1),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Nama Lengkap"), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).nama = $event,
									type: "text",
									required: "",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).nama]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Kategori (Asnaf)"), withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => unref(form).kategori = $event,
									required: "",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, [
									createVNode("option", { value: "" }, "Pilih Kategori"),
									createVNode("option", { value: "fakir" }, "Fakir - Tidak punya harta & tenaga"),
									createVNode("option", { value: "miskin" }, "Miskin - Punya sedikit harta"),
									createVNode("option", { value: "amil" }, "Amil - Pengelola ZISWAF"),
									createVNode("option", { value: "mualaf" }, "Muallaf - Baru masuk Islam"),
									createVNode("option", { value: "riqab" }, "Riqab - Budak/Hamba Sahaya"),
									createVNode("option", { value: "gharimin" }, "Gharimin - Orang Berhutang"),
									createVNode("option", { value: "fisabilillah" }, "Sabilillah - Pejuang di Jalan Allah"),
									createVNode("option", { value: "ibnu_sabil" }, "Ibnu Sabil - Musafir Kehabisan Bekal")
								], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).kategori]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Alamat"), withDirectives(createVNode("textarea", {
									"onUpdate:modelValue": ($event) => unref(form).alamat = $event,
									rows: "3",
									required: "",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).alamat]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "No. HP"), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).no_hp = $event,
									type: "text",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).no_hp]])]),
								createVNode("div", null, [createVNode("label", { class: "block text-sm font-medium text-gray-700" }, "Catatan/Kondisi Khusus"), withDirectives(createVNode("textarea", {
									"onUpdate:modelValue": ($event) => unref(form).catatan = $event,
									rows: "2",
									class: "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).catatan]])]),
								isEditing.value ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("label", { class: "flex items-center" }, [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(form).status = $event,
									"true-value": "aktif",
									"false-value": "tidak_aktif",
									type: "checkbox",
									class: "rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(form).status]]), createVNode("span", { class: "ml-2 text-sm text-gray-700" }, "Aktif")])])) : createCommentVNode("", true),
								unref(form).hasErrors ? (openBlock(), createBlock("ul", {
									key: 1,
									role: "alert",
									class: "list-disc pl-5 text-sm text-red-700"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(form).errors, (message, key) => {
									return openBlock(), createBlock("li", { key }, toDisplayString(message), 1);
								}), 128))])) : createCommentVNode("", true),
								createVNode("div", { class: "flex justify-end gap-3 pt-4" }, [createVNode("button", {
									type: "button",
									onClick: ($event) => showModal.value = false,
									class: "btn-secondary"
								}, "Batal", 8, ["onClick"]), createVNode("button", {
									type: "submit",
									disabled: unref(form).processing,
									class: "btn-primary"
								}, toDisplayString(isEditing.value ? "Update" : "Simpan"), 9, ["disabled"])])
							], 32)]),
							_: 1
						}, 8, ["show", "onClose"])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Ziswaf/Mustahiq/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
