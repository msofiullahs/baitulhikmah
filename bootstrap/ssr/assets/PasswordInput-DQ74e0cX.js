import { computed, mergeProps, ref, unref, useSSRContext } from "vue";
import { ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { EyeIcon, EyeSlashIcon } from "@heroicons/vue/24/outline";
//#region resources/js/Components/PasswordInput.vue
var _sfc_main = /*@__PURE__*/ Object.assign({ inheritAttrs: false }, {
	__name: "PasswordInput",
	__ssrInlineRender: true,
	props: {
		modelValue: String,
		placeholder: String,
		required: Boolean,
		autocomplete: String
	},
	emits: ["update:modelValue"],
	setup(__props) {
		const showPassword = ref(false);
		const inputType = computed(() => {
			return showPassword.value ? "text" : "password";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative" }, _attrs))}><input${ssrRenderAttrs(mergeProps(_ctx.$attrs, {
				type: inputType.value,
				class: "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full pr-10",
				value: __props.modelValue,
				placeholder: __props.placeholder,
				required: __props.required,
				autocomplete: __props.autocomplete
			}))}><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"${ssrRenderAttr("aria-label", showPassword.value ? "Sembunyikan kata sandi" : "Tampilkan kata sandi")}${ssrRenderAttr("aria-pressed", showPassword.value)}>`);
			if (showPassword.value) _push(ssrRenderComponent(unref(EyeSlashIcon), { class: "h-5 w-5" }, null, _parent));
			else _push(ssrRenderComponent(unref(EyeIcon), { class: "h-5 w-5" }, null, _parent));
			_push(`</button></div>`);
		};
	}
});
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/PasswordInput.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
