import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-BOaGB7Aw.js";
import { computed, mergeProps, ref, useSSRContext, watch } from "vue";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs } from "vue/server-renderer";
//#region resources/js/Components/UploadField.vue
var _sfc_main = {
	__name: "UploadField",
	__ssrInlineRender: true,
	props: {
		id: {
			type: String,
			required: true
		},
		modelValue: Object,
		accept: String,
		required: Boolean,
		helpId: String,
		savedPath: String,
		error: String
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const input = ref(null);
		ref(null);
		const cameraAccept = computed(() => props.accept?.split(",").map((type) => type.trim()).filter((type) => type.startsWith("image/")).join(","));
		const selectedUrl = ref(null);
		watch(() => props.modelValue, (file, _, onCleanup) => {
			if (!file) {
				if (input.value) input.value.value = "";
				return;
			}
			const url = URL.createObjectURL(file);
			selectedUrl.value = url;
			onCleanup(() => {
				URL.revokeObjectURL(url);
				selectedUrl.value = null;
			});
		});
		const savedUrl = computed(() => {
			if (!props.savedPath) return null;
			if (/^https?:\/\//i.test(props.savedPath) || /^\/(?!\/)/.test(props.savedPath)) return props.savedPath;
			return "/storage/" + props.savedPath;
		});
		const previewUrl = computed(() => selectedUrl.value || savedUrl.value);
		const isImage = computed(() => {
			const file = props.modelValue;
			const imageExtension = /\.(avif|gif|jpe?g|png|webp|bmp|heic|heif)$/i;
			return file ? file.type.startsWith("image/") || imageExtension.test(file.name) : imageExtension.test((props.savedPath || "").split(/[?#]/, 1)[0]);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-1 space-y-2" }, _attrs))} data-v-f30d98d5><input${ssrRenderAttr("id", __props.id)} type="file"${ssrRenderAttr("accept", __props.accept)}${ssrIncludeBooleanAttr(__props.required && !__props.modelValue) ? " required" : ""}${ssrRenderAttr("aria-describedby", [__props.helpId, __props.error && __props.id + "-error"].filter(Boolean).join(" ") || void 0)} class="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:font-medium hover:file:bg-gray-200" data-v-f30d98d5>`);
			if (cameraAccept.value) _push(`<!--[--><input type="file"${ssrRenderAttr("accept", cameraAccept.value)} capture="environment" hidden data-v-f30d98d5><button type="button" class="camera-button rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700" data-v-f30d98d5>Ambil Foto</button><!--]-->`);
			else _push(`<!---->`);
			if (previewUrl.value) {
				_push(`<div data-v-f30d98d5><a${ssrRenderAttr("href", previewUrl.value)} target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-primary hover:underline" data-v-f30d98d5>`);
				if (isImage.value) _push(`<img${ssrRenderAttr("src", previewUrl.value)}${ssrRenderAttr("alt", __props.modelValue ? "Pratinjau gambar baru" : "Gambar tersimpan")} class="max-h-40 max-w-full rounded-md border object-contain" data-v-f30d98d5>`);
				else _push(`<span data-v-f30d98d5>${ssrInterpolate(__props.modelValue ? "Buka " + __props.modelValue.name : "Buka lampiran tersimpan")}</span>`);
				_push(`</a></div>`);
			} else _push(`<!---->`);
			if (__props.error) _push(`<p${ssrRenderAttr("id", __props.id + "-error")} class="text-sm text-red-600" data-v-f30d98d5>${ssrInterpolate(__props.error)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/UploadField.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var UploadField_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-f30d98d5"]]);
//#endregion
export { UploadField_default as t };
