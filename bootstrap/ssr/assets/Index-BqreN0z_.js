import { t as _sfc_main$1 } from "./RupiahInput-BiTfV11k.js";
import { t as AdminLayout_default } from "./AdminLayout-Bp-oUdvw.js";
import { t as _sfc_main$2 } from "./JumatBerkahReport-CPKc4R3s.js";
import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, nextTick, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, vModelRadio, vModelText, watch, withCtx, withDirectives, withModifiers } from "vue";
import { Head, router, useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseEqual, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/utils/downloadTableImage.js
function wrapText(context, text, width) {
	const lines = [];
	for (const paragraph of text.split(/\r?\n/)) {
		let line = "";
		for (const word of paragraph.trim().split(/\s+/)) {
			const candidate = line ? `${line} ${word}` : word;
			if (context.measureText(candidate).width <= width) {
				line = candidate;
				continue;
			}
			if (line) lines.push(line);
			line = "";
			for (const character of word) {
				if (context.measureText(line + character).width > width) {
					lines.push(line);
					line = "";
				}
				line += character;
			}
		}
		lines.push(line);
	}
	return lines;
}
async function downloadTableImage({ title, subtitle, columns, rows, filename }) {
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("2d");
	const margin = 24;
	const cellWidth = 190;
	const padding = 12;
	const lineHeight = 22;
	const dataFont = "16px sans-serif";
	const headerFont = "bold 16px sans-serif";
	const tableWidth = cellWidth * columns.length;
	const tableTop = 98;
	context.font = dataFont;
	const wrappedRows = rows.map((row) => row.map((cell) => wrapText(context, cell || "–", cellWidth - 2 * padding)));
	const heights = wrappedRows.map((row) => Math.max(...row.map((cell) => cell.length)) * lineHeight + 2 * padding);
	const headerHeight = 44;
	const height = 142 + heights.reduce((total, rowHeight) => total + rowHeight, 0) + margin;
	const scale = Math.min(2, 4096 / height, Math.sqrt(16e6 / ((tableWidth + 2 * margin) * height)));
	if (scale < .75) throw new Error("Table exceeds the image size limit");
	canvas.width = Math.ceil((tableWidth + 2 * margin) * scale);
	canvas.height = Math.ceil(height * scale);
	context.scale(scale, scale);
	context.textBaseline = "top";
	context.fillStyle = "#fff";
	context.fillRect(0, 0, canvas.width / scale, canvas.height / scale);
	context.fillStyle = "#1f2937";
	context.font = "bold 28px sans-serif";
	context.fillText(title, margin, margin);
	context.font = dataFont;
	context.fillText(subtitle, margin, 62);
	let top = tableTop;
	function drawRow(cells, rowHeight, background, foreground, font) {
		context.font = font;
		cells.forEach((lines, index) => {
			const left = margin + index * cellWidth;
			context.fillStyle = background;
			context.fillRect(left, top, cellWidth, rowHeight);
			context.strokeStyle = "#d1d5db";
			context.strokeRect(left, top, cellWidth, rowHeight);
			context.fillStyle = foreground;
			lines.forEach((line, lineIndex) => context.fillText(line, left + padding, top + padding + lineIndex * lineHeight));
		});
		top += rowHeight;
	}
	drawRow(columns.map((column) => [column]), headerHeight, "#0d5c3e", "#fff", headerFont);
	wrappedRows.forEach((row, index) => drawRow(row, heights[index], index % 2 ? "#f3f4f6" : "#fff", "#1f2937", dataFont));
	const image = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
	if (!image) throw new Error("PNG encoding failed");
	const url = URL.createObjectURL(image);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
//#endregion
//#region resources/js/Pages/JumatBerkah/Index.vue
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: {
		friday: String,
		currentFriday: String,
		today: String,
		weeks: Array,
		summary: Object,
		meals: Array,
		entries: Array,
		columns: Array,
		weekLabel: String
	},
	setup(__props) {
		const props = __props;
		const types = {
			donation: "Donasi uang",
			expense: "Pengeluaran",
			meal: "Makanan / minuman"
		};
		const units = [
			"bungkus",
			"pack",
			"cup",
			"kotak",
			"botol",
			"porsi",
			"buah",
			"loyang"
		];
		const defaultDonationDate = (friday) => friday === props.currentFriday ? props.today : "";
		const form = useForm({
			friday: props.friday,
			donation_date: defaultDonationDate(props.friday),
			type: "meal",
			quantity: "",
			item: "",
			unit: "",
			donor: "",
			note: ""
		});
		const editingId = ref(null);
		const mealInput = ref(null);
		const quantityInput = ref(null);
		const imageError = ref("");
		const exportingImage = ref(false);
		async function exportImage() {
			imageError.value = "";
			exportingImage.value = true;
			try {
				await downloadTableImage({
					title: "Catatan Jumat Berkah",
					subtitle: `Jumat, ${props.weekLabel}`,
					columns: props.columns,
					rows: props.entries.map((entry) => entry.cells),
					filename: `jumat-berkah-${props.friday}.png`
				});
			} catch {
				imageError.value = "Gambar gagal dibuat. Gunakan Unduh PDF jika tabel terlalu panjang.";
			} finally {
				exportingImage.value = false;
			}
		}
		function reset(friday = props.friday) {
			const type = form.type;
			form.reset();
			form.friday = friday;
			form.donation_date = defaultDonationDate(friday);
			form.type = type;
			form.clearErrors();
			editingId.value = null;
		}
		watch(() => props.friday, (friday) => {
			imageError.value = "";
			reset(friday);
		});
		function startEdit(entry) {
			form.clearErrors();
			editingId.value = entry.id;
			Object.assign(form, {
				friday: props.friday,
				donation_date: entry.donation_date ?? "",
				type: entry.type,
				quantity: entry.quantity,
				item: entry.item ?? "",
				unit: entry.unit ?? "",
				donor: entry.donor ?? "",
				note: entry.note ?? ""
			});
			document.getElementById("jumat-entry-form")?.scrollIntoView({ block: "start" });
		}
		function save() {
			const options = {
				preserveScroll: true,
				onSuccess: async (page) => {
					const wasEditing = Boolean(editingId.value);
					reset(page.props.friday);
					if (!wasEditing) {
						await nextTick();
						(form.type === "meal" ? mealInput.value : quantityInput.value)?.focus({ preventScroll: true });
					}
				}
			};
			if (editingId.value) form.put(route("jumat-berkah.update", editingId.value), options);
			else form.post(route("jumat-berkah.store"), options);
		}
		function remove(entry) {
			if (window.confirm("Hapus catatan ini dari laporan?")) router.delete(route("jumat-berkah.destroy", entry.id), {
				preserveScroll: true,
				onSuccess: () => {
					if (editingId.value === entry.id) reset();
				}
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(AdminLayout_default, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Head), { title: "Kelola Jumat Berkah" }, null, _parent, _scopeId));
						_push(`<div class="mx-auto max-w-5xl space-y-6"${_scopeId}><h1 class="text-2xl font-bold text-gray-900 sm:text-3xl"${_scopeId}>Jumat Berkah</h1><form id="jumat-entry-form" class="scroll-mt-20 rounded-xl border border-gray-200 bg-white p-4 sm:p-6"${_scopeId}><h2 class="text-lg font-bold"${_scopeId}>${ssrInterpolate(editingId.value ? "Ubah catatan" : "Tambah catatan")}</h2><div class="mt-4 grid gap-4 sm:grid-cols-2"${_scopeId}><fieldset${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="min-w-0 sm:col-span-2"${_scopeId}><legend class="mb-2 text-sm font-semibold"${_scopeId}>Jenis catatan</legend><div class="grid gap-2 sm:grid-cols-3"${_scopeId}><!--[-->`);
						ssrRenderList(types, (label, type) => {
							_push(`<label class="${ssrRenderClass([unref(form).type === type ? "border-[#0d5c3e] bg-green-50" : "border-gray-300", "flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium"])}"${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).type, type)) ? " checked" : ""} type="radio" name="type"${ssrRenderAttr("value", type)}${_scopeId}> ${ssrInterpolate(label)}</label>`);
						});
						_push(`<!--]--></div>`);
						if (unref(form).errors.type) _push(`<p class="mt-1 text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.type)}</p>`);
						else _push(`<!---->`);
						_push(`</fieldset><label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Tanggal Jumat</span><input${ssrRenderAttr("value", unref(form).friday)} type="date"${ssrRenderAttr("max", __props.currentFriday)} required class="mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300"${_scopeId}>`);
						if (unref(form).errors.friday) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.friday)}</span>`);
						else _push(`<!---->`);
						_push(`</label>`);
						if (unref(form).type !== "expense") {
							_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Tanggal Donasi <span class="font-normal text-gray-600"${_scopeId}>(opsional)</span></span><input${ssrRenderAttr("value", unref(form).donation_date)} type="date"${ssrRenderAttr("max", __props.today)} class="mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300"${_scopeId}>`);
							if (unref(form).errors.donation_date) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.donation_date)}</span>`);
							else _push(`<!---->`);
							_push(`</label>`);
						} else _push(`<!---->`);
						if (unref(form).type === "meal") {
							_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Nama makanan atau minuman</span><input${ssrRenderAttr("value", unref(form).item)} type="text" maxlength="100" required placeholder="Contoh: Nasi campur" class="mt-1 min-h-11 w-full rounded-lg border-gray-300"${_scopeId}>`);
							if (unref(form).errors.item) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.item)}</span>`);
							else _push(`<!---->`);
							_push(`</label>`);
						} else _push(`<!---->`);
						_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>${ssrInterpolate(unref(form).type === "meal" ? "Jumlah" : "Nominal (Rp)")}</span>`);
						if (unref(form).type === "meal") _push(`<input${ssrRenderAttr("value", unref(form).quantity)} type="text" inputmode="numeric" pattern="[0-9]+" required placeholder="Contoh: 100" class="mt-1 min-h-11 w-full rounded-lg border-gray-300"${_scopeId}>`);
						else _push(ssrRenderComponent(_sfc_main$1, {
							ref_key: "quantityInput",
							ref: quantityInput,
							modelValue: unref(form).quantity,
							"onUpdate:modelValue": ($event) => unref(form).quantity = $event,
							"whole-rupiah": "",
							required: "",
							placeholder: "Contoh: 100.000",
							class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
						}, null, _parent, _scopeId));
						if (unref(form).errors.quantity) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.quantity)}</span>`);
						else _push(`<!---->`);
						_push(`</label>`);
						if (unref(form).type === "meal") {
							_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Satuan</span><input${ssrRenderAttr("value", unref(form).unit)} list="jumat-meal-units" required maxlength="30" placeholder="Contoh: bungkus, pack, cup" class="mt-1 min-h-11 w-full rounded-lg border-gray-300"${_scopeId}><datalist id="jumat-meal-units"${_scopeId}><!--[-->`);
							ssrRenderList(units, (unit) => {
								_push(`<option${ssrRenderAttr("value", unit)}${_scopeId}></option>`);
							});
							_push(`<!--]--></datalist>`);
							if (unref(form).errors.unit) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.unit)}</span>`);
							else _push(`<!---->`);
							_push(`</label>`);
						} else _push(`<!---->`);
						if (unref(form).type !== "expense") {
							_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Donatur atau sumber <span class="font-normal text-gray-600"${_scopeId}>(opsional)</span></span><input${ssrRenderAttr("value", unref(form).donor)} maxlength="100" placeholder="Contoh: Hamba Allah" class="mt-1 min-h-11 w-full rounded-lg border-gray-300"${_scopeId}>`);
							if (unref(form).errors.donor) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.donor)}</span>`);
							else _push(`<!---->`);
							_push(`</label>`);
						} else _push(`<!---->`);
						_push(`<label class="block min-w-0"${_scopeId}><span class="block text-sm font-semibold"${_scopeId}>Catatan <span class="font-normal text-gray-600"${_scopeId}>(opsional)</span></span><input${ssrRenderAttr("value", unref(form).note)} maxlength="255" class="mt-1 min-h-11 w-full rounded-lg border-gray-300"${_scopeId}>`);
						if (unref(form).errors.note) _push(`<span class="block text-sm text-red-700" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.note)}</span>`);
						else _push(`<!---->`);
						_push(`</label></div><div class="mt-5 grid gap-2 sm:flex"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="min-h-12 rounded-lg bg-[#0d5c3e] px-5 font-semibold text-white disabled:opacity-60"${_scopeId}>${ssrInterpolate(unref(form).processing ? "Menyimpan…" : "Simpan catatan")}</button>`);
						if (editingId.value) _push(`<button type="button"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="min-h-12 rounded-lg border border-gray-300 px-5 font-semibold"${_scopeId}>Batal ubah</button>`);
						else _push(`<!---->`);
						_push(`</div></form>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							friday: __props.friday,
							"current-friday": __props.currentFriday,
							weeks: __props.weeks,
							summary: __props.summary,
							meals: __props.meals,
							"route-name": "jumat-berkah.index"
						}, null, _parent, _scopeId));
						_push(`<section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3"${_scopeId}><div${_scopeId}><h2 id="weekly-entries-title" class="text-lg font-bold"${_scopeId}>Catatan minggu terpilih</h2><p class="text-sm text-gray-600"${_scopeId}>Jumat, ${ssrInterpolate(__props.weekLabel)}</p></div>`);
						if (__props.entries.length) _push(`<div class="flex flex-wrap gap-2"${_scopeId}><a${ssrRenderAttr("href", _ctx.route("jumat-berkah.export.pdf", { week: __props.friday }))} class="inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50"${_scopeId}>Unduh PDF</a><button type="button"${ssrIncludeBooleanAttr(exportingImage.value) ? " disabled" : ""} class="min-h-11 rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60"${_scopeId}>Unduh PNG</button></div>`);
						else _push(`<!---->`);
						_push(`</div>`);
						if (imageError.value) _push(`<p role="alert" class="mt-2 text-sm text-red-700"${_scopeId}>${ssrInterpolate(imageError.value)}</p>`);
						else _push(`<!---->`);
						if (!__props.entries.length) _push(`<p class="mt-4 text-sm text-gray-600"${_scopeId}>Belum ada catatan untuk minggu ini.</p>`);
						else {
							_push(`<div class="mt-4 overflow-x-auto rounded-lg border border-gray-200" tabindex="0" role="region" aria-labelledby="weekly-entries-title"${_scopeId}><table class="w-full min-w-[52rem] text-left text-sm" aria-labelledby="weekly-entries-title"${_scopeId}><thead class="bg-gray-50 text-gray-700"${_scopeId}><tr${_scopeId}><!--[-->`);
							ssrRenderList(__props.columns, (column) => {
								_push(`<th scope="col" class="px-3 py-3"${_scopeId}>${ssrInterpolate(column)}</th>`);
							});
							_push(`<!--]--><th scope="col" class="px-3 py-3"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-gray-100"${_scopeId}><!--[-->`);
							ssrRenderList(__props.entries, (entry) => {
								_push(`<tr class="align-top even:bg-gray-50/60"${_scopeId}><!--[-->`);
								ssrRenderList(entry.cells, (cell, index) => {
									_push(`<td class="max-w-56 whitespace-pre-line break-words px-3 py-3"${_scopeId}>${ssrInterpolate(cell || "–")}</td>`);
								});
								_push(`<!--]--><td class="px-3 py-2"${_scopeId}><div class="flex gap-1"${_scopeId}><button type="button" class="min-h-11 rounded-lg border border-gray-300 px-3 font-semibold"${_scopeId}>Ubah</button><button type="button" class="min-h-11 rounded-lg px-3 font-semibold text-red-700 hover:bg-red-50"${_scopeId}>Hapus</button></div></td></tr>`);
							});
							_push(`<!--]--></tbody></table></div>`);
						}
						_push(`</section></div>`);
					} else return [createVNode(unref(Head), { title: "Kelola Jumat Berkah" }), createVNode("div", { class: "mx-auto max-w-5xl space-y-6" }, [
						createVNode("h1", { class: "text-2xl font-bold text-gray-900 sm:text-3xl" }, "Jumat Berkah"),
						createVNode("form", {
							id: "jumat-entry-form",
							onSubmit: withModifiers(save, ["prevent"]),
							class: "scroll-mt-20 rounded-xl border border-gray-200 bg-white p-4 sm:p-6"
						}, [
							createVNode("h2", { class: "text-lg font-bold" }, toDisplayString(editingId.value ? "Ubah catatan" : "Tambah catatan"), 1),
							createVNode("div", { class: "mt-4 grid gap-4 sm:grid-cols-2" }, [
								createVNode("fieldset", {
									disabled: unref(form).processing,
									class: "min-w-0 sm:col-span-2"
								}, [
									createVNode("legend", { class: "mb-2 text-sm font-semibold" }, "Jenis catatan"),
									createVNode("div", { class: "grid gap-2 sm:grid-cols-3" }, [(openBlock(), createBlock(Fragment, null, renderList(types, (label, type) => {
										return createVNode("label", {
											key: type,
											class: ["flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium", unref(form).type === type ? "border-[#0d5c3e] bg-green-50" : "border-gray-300"]
										}, [withDirectives(createVNode("input", {
											"onUpdate:modelValue": ($event) => unref(form).type = $event,
											type: "radio",
											name: "type",
											value: type
										}, null, 8, ["onUpdate:modelValue", "value"]), [[vModelRadio, unref(form).type]]), createTextVNode(" " + toDisplayString(label), 1)], 2);
									}), 64))]),
									unref(form).errors.type ? (openBlock(), createBlock("p", {
										key: 0,
										class: "mt-1 text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.type), 1)) : createCommentVNode("", true)
								], 8, ["disabled"]),
								createVNode("label", { class: "block min-w-0" }, [
									createVNode("span", { class: "block text-sm font-semibold" }, "Tanggal Jumat"),
									withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).friday = $event,
										type: "date",
										max: __props.currentFriday,
										required: "",
										class: "mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue", "max"]), [[vModelText, unref(form).friday]]),
									unref(form).errors.friday ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.friday), 1)) : createCommentVNode("", true)
								]),
								unref(form).type !== "expense" ? (openBlock(), createBlock("label", {
									key: 0,
									class: "block min-w-0"
								}, [
									createVNode("span", { class: "block text-sm font-semibold" }, [createTextVNode("Tanggal Donasi "), createVNode("span", { class: "font-normal text-gray-600" }, "(opsional)")]),
									withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).donation_date = $event,
										type: "date",
										max: __props.today,
										class: "mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue", "max"]), [[vModelText, unref(form).donation_date]]),
									unref(form).errors.donation_date ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.donation_date), 1)) : createCommentVNode("", true)
								])) : createCommentVNode("", true),
								unref(form).type === "meal" ? (openBlock(), createBlock("label", {
									key: 1,
									class: "block min-w-0"
								}, [
									createVNode("span", { class: "block text-sm font-semibold" }, "Nama makanan atau minuman"),
									withDirectives(createVNode("input", {
										ref_key: "mealInput",
										ref: mealInput,
										"onUpdate:modelValue": ($event) => unref(form).item = $event,
										type: "text",
										maxlength: "100",
										required: "",
										placeholder: "Contoh: Nasi campur",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).item]]),
									unref(form).errors.item ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.item), 1)) : createCommentVNode("", true)
								])) : createCommentVNode("", true),
								createVNode("label", { class: "block min-w-0" }, [
									createVNode("span", { class: "block text-sm font-semibold" }, toDisplayString(unref(form).type === "meal" ? "Jumlah" : "Nominal (Rp)"), 1),
									unref(form).type === "meal" ? withDirectives((openBlock(), createBlock("input", {
										key: 0,
										"onUpdate:modelValue": ($event) => unref(form).quantity = $event,
										type: "text",
										inputmode: "numeric",
										pattern: "[0-9]+",
										required: "",
										placeholder: "Contoh: 100",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(form).quantity]]) : (openBlock(), createBlock(_sfc_main$1, {
										key: 1,
										ref_key: "quantityInput",
										ref: quantityInput,
										modelValue: unref(form).quantity,
										"onUpdate:modelValue": ($event) => unref(form).quantity = $event,
										"whole-rupiah": "",
										required: "",
										placeholder: "Contoh: 100.000",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])),
									unref(form).errors.quantity ? (openBlock(), createBlock("span", {
										key: 2,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.quantity), 1)) : createCommentVNode("", true)
								]),
								unref(form).type === "meal" ? (openBlock(), createBlock("label", {
									key: 2,
									class: "block min-w-0"
								}, [
									createVNode("span", { class: "block text-sm font-semibold" }, "Satuan"),
									withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).unit = $event,
										list: "jumat-meal-units",
										required: "",
										maxlength: "30",
										placeholder: "Contoh: bungkus, pack, cup",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).unit]]),
									createVNode("datalist", { id: "jumat-meal-units" }, [(openBlock(), createBlock(Fragment, null, renderList(units, (unit) => {
										return createVNode("option", {
											key: unit,
											value: unit
										}, null, 8, ["value"]);
									}), 64))]),
									unref(form).errors.unit ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.unit), 1)) : createCommentVNode("", true)
								])) : createCommentVNode("", true),
								unref(form).type !== "expense" ? (openBlock(), createBlock("label", {
									key: 3,
									class: "block min-w-0"
								}, [
									createVNode("span", { class: "block text-sm font-semibold" }, [createTextVNode("Donatur atau sumber "), createVNode("span", { class: "font-normal text-gray-600" }, "(opsional)")]),
									withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).donor = $event,
										maxlength: "100",
										placeholder: "Contoh: Hamba Allah",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donor]]),
									unref(form).errors.donor ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.donor), 1)) : createCommentVNode("", true)
								])) : createCommentVNode("", true),
								createVNode("label", { class: "block min-w-0" }, [
									createVNode("span", { class: "block text-sm font-semibold" }, [createTextVNode("Catatan "), createVNode("span", { class: "font-normal text-gray-600" }, "(opsional)")]),
									withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(form).note = $event,
										maxlength: "255",
										class: "mt-1 min-h-11 w-full rounded-lg border-gray-300"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).note]]),
									unref(form).errors.note ? (openBlock(), createBlock("span", {
										key: 0,
										class: "block text-sm text-red-700",
										role: "alert"
									}, toDisplayString(unref(form).errors.note), 1)) : createCommentVNode("", true)
								])
							]),
							createVNode("div", { class: "mt-5 grid gap-2 sm:flex" }, [createVNode("button", {
								type: "submit",
								disabled: unref(form).processing,
								class: "min-h-12 rounded-lg bg-[#0d5c3e] px-5 font-semibold text-white disabled:opacity-60"
							}, toDisplayString(unref(form).processing ? "Menyimpan…" : "Simpan catatan"), 9, ["disabled"]), editingId.value ? (openBlock(), createBlock("button", {
								key: 0,
								type: "button",
								disabled: unref(form).processing,
								onClick: ($event) => reset(),
								class: "min-h-12 rounded-lg border border-gray-300 px-5 font-semibold"
							}, "Batal ubah", 8, ["disabled", "onClick"])) : createCommentVNode("", true)])
						], 32),
						createVNode(_sfc_main$2, {
							friday: __props.friday,
							"current-friday": __props.currentFriday,
							weeks: __props.weeks,
							summary: __props.summary,
							meals: __props.meals,
							"route-name": "jumat-berkah.index"
						}, null, 8, [
							"friday",
							"current-friday",
							"weeks",
							"summary",
							"meals"
						]),
						createVNode("section", { class: "rounded-xl border border-gray-200 bg-white p-4 sm:p-6" }, [
							createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [createVNode("div", null, [createVNode("h2", {
								id: "weekly-entries-title",
								class: "text-lg font-bold"
							}, "Catatan minggu terpilih"), createVNode("p", { class: "text-sm text-gray-600" }, "Jumat, " + toDisplayString(__props.weekLabel), 1)]), __props.entries.length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "flex flex-wrap gap-2"
							}, [createVNode("a", {
								href: _ctx.route("jumat-berkah.export.pdf", { week: __props.friday }),
								class: "inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50"
							}, "Unduh PDF", 8, ["href"]), createVNode("button", {
								type: "button",
								disabled: exportingImage.value,
								onClick: exportImage,
								class: "min-h-11 rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60"
							}, "Unduh PNG", 8, ["disabled"])])) : createCommentVNode("", true)]),
							imageError.value ? (openBlock(), createBlock("p", {
								key: 0,
								role: "alert",
								class: "mt-2 text-sm text-red-700"
							}, toDisplayString(imageError.value), 1)) : createCommentVNode("", true),
							!__props.entries.length ? (openBlock(), createBlock("p", {
								key: 1,
								class: "mt-4 text-sm text-gray-600"
							}, "Belum ada catatan untuk minggu ini.")) : (openBlock(), createBlock("div", {
								key: 2,
								class: "mt-4 overflow-x-auto rounded-lg border border-gray-200",
								tabindex: "0",
								role: "region",
								"aria-labelledby": "weekly-entries-title"
							}, [createVNode("table", {
								class: "w-full min-w-[52rem] text-left text-sm",
								"aria-labelledby": "weekly-entries-title"
							}, [createVNode("thead", { class: "bg-gray-50 text-gray-700" }, [createVNode("tr", null, [(openBlock(true), createBlock(Fragment, null, renderList(__props.columns, (column) => {
								return openBlock(), createBlock("th", {
									key: column,
									scope: "col",
									class: "px-3 py-3"
								}, toDisplayString(column), 1);
							}), 128)), createVNode("th", {
								scope: "col",
								class: "px-3 py-3"
							}, "Aksi")])]), createVNode("tbody", { class: "divide-y divide-gray-100" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.entries, (entry) => {
								return openBlock(), createBlock("tr", {
									key: entry.id,
									class: "align-top even:bg-gray-50/60"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(entry.cells, (cell, index) => {
									return openBlock(), createBlock("td", {
										key: index,
										class: "max-w-56 whitespace-pre-line break-words px-3 py-3"
									}, toDisplayString(cell || "–"), 1);
								}), 128)), createVNode("td", { class: "px-3 py-2" }, [createVNode("div", { class: "flex gap-1" }, [createVNode("button", {
									type: "button",
									onClick: ($event) => startEdit(entry),
									class: "min-h-11 rounded-lg border border-gray-300 px-3 font-semibold"
								}, "Ubah", 8, ["onClick"]), createVNode("button", {
									type: "button",
									onClick: ($event) => remove(entry),
									class: "min-h-11 rounded-lg px-3 font-semibold text-red-700 hover:bg-red-50"
								}, "Hapus", 8, ["onClick"])])])]);
							}), 128))])])]))
						])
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JumatBerkah/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
