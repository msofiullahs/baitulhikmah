import { computed, mergeProps, ref, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
//#region resources/js/Components/RupiahInput.vue
var _sfc_main = {
	__name: "RupiahInput",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: [String, Number],
			default: ""
		},
		wholeRupiah: Boolean
	},
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const input = ref(null);
		function format(value) {
			const [whole, fraction] = String(value ?? "").split(".");
			const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
			return fraction === void 0 || props.wholeRupiah && /^0+$/.test(fraction) ? grouped : grouped + "," + fraction;
		}
		const displayValue = computed(() => format(props.modelValue));
		__expose({ focus: (options) => input.value?.focus(options) });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<input${ssrRenderAttrs(mergeProps({
				ref_key: "input",
				ref: input,
				type: "text",
				inputmode: __props.wholeRupiah ? "numeric" : "decimal",
				value: displayValue.value
			}, _attrs))}>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/RupiahInput.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
