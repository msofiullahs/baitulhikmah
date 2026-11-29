import { t as _sfc_main$1 } from "./InputError-DXJH4Bz-.js";
import { t as _sfc_main$2 } from "./InputLabel-BrItThsh.js";
import { t as _sfc_main$3 } from "./PrimaryButton-B1NJcOT8.js";
import { t as _sfc_main$4 } from "./TextInput-Deywsrn-.js";
import { t as AuthenticationCard_default } from "./AuthenticationCard-Ch6j-axF.js";
import { t as _sfc_main$5 } from "./AuthenticationCardLogo-BY8FaM7w.js";
import { t as _sfc_main$6 } from "./PasswordInput-DQ74e0cX.js";
import { createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, toDisplayString, unref, useSSRContext, withCtx, withModifiers } from "vue";
import { Head, Link, useForm } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
//#region resources/js/Pages/Auth/Login.vue
var _sfc_main = {
	__name: "Login",
	__ssrInlineRender: true,
	props: {
		canResetPassword: Boolean,
		status: String
	},
	setup(__props) {
		const form = useForm({
			username: "",
			password: ""
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: "Masuk" }, null, _parent));
			_push(ssrRenderComponent(AuthenticationCard_default, null, {
				logo: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_sfc_main$5, null, null, _parent, _scopeId));
					else return [createVNode(_sfc_main$5)];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.status) _push(`<div class="mb-4 font-medium text-sm text-green-600"${_scopeId}>${ssrInterpolate(__props.status)}</div>`);
						else _push(`<!---->`);
						_push(`<form${_scopeId}><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "username",
							value: "Nama pengguna"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$4, {
							id: "username",
							modelValue: unref(form).username,
							"onUpdate:modelValue": ($event) => unref(form).username = $event,
							type: "text",
							class: "mt-1 block w-full",
							required: "",
							autofocus: "",
							autocomplete: "username"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							class: "mt-2",
							message: unref(form).errors.username
						}, null, _parent, _scopeId));
						_push(`</div><div class="mt-4"${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "password",
							value: "Kata sandi"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$6, {
							id: "password",
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							class: "mt-1 block w-full",
							required: "",
							autocomplete: "current-password"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							class: "mt-2",
							message: unref(form).errors.password
						}, null, _parent, _scopeId));
						_push(`</div><div class="mt-4 flex flex-wrap items-center justify-end gap-4"${_scopeId}>`);
						if (__props.canResetPassword) _push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("password.request"),
							class: "underline text-sm text-gray-600 hover:text-gray-900"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Lupa kata sandi? `);
								else return [createTextVNode(" Lupa kata sandi? ")];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(ssrRenderComponent(_sfc_main$3, {
							class: { "opacity-25": unref(form).processing },
							disabled: unref(form).processing
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(form).processing ? "Sedang masuk…" : "Masuk")}`);
								else return [createTextVNode(toDisplayString(unref(form).processing ? "Sedang masuk…" : "Masuk"), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></form>`);
					} else return [__props.status ? (openBlock(), createBlock("div", {
						key: 0,
						class: "mb-4 font-medium text-sm text-green-600"
					}, toDisplayString(__props.status), 1)) : createCommentVNode("", true), createVNode("form", { onSubmit: withModifiers(($event) => unref(form).post(_ctx.route("login")), ["prevent"]) }, [
						createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "username",
								value: "Nama pengguna"
							}),
							createVNode(_sfc_main$4, {
								id: "username",
								modelValue: unref(form).username,
								"onUpdate:modelValue": ($event) => unref(form).username = $event,
								type: "text",
								class: "mt-1 block w-full",
								required: "",
								autofocus: "",
								autocomplete: "username"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_sfc_main$1, {
								class: "mt-2",
								message: unref(form).errors.username
							}, null, 8, ["message"])
						]),
						createVNode("div", { class: "mt-4" }, [
							createVNode(_sfc_main$2, {
								for: "password",
								value: "Kata sandi"
							}),
							createVNode(_sfc_main$6, {
								id: "password",
								modelValue: unref(form).password,
								"onUpdate:modelValue": ($event) => unref(form).password = $event,
								class: "mt-1 block w-full",
								required: "",
								autocomplete: "current-password"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_sfc_main$1, {
								class: "mt-2",
								message: unref(form).errors.password
							}, null, 8, ["message"])
						]),
						createVNode("div", { class: "mt-4 flex flex-wrap items-center justify-end gap-4" }, [__props.canResetPassword ? (openBlock(), createBlock(unref(Link), {
							key: 0,
							href: _ctx.route("password.request"),
							class: "underline text-sm text-gray-600 hover:text-gray-900"
						}, {
							default: withCtx(() => [createTextVNode(" Lupa kata sandi? ")]),
							_: 1
						}, 8, ["href"])) : createCommentVNode("", true), createVNode(_sfc_main$3, {
							class: { "opacity-25": unref(form).processing },
							disabled: unref(form).processing
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(form).processing ? "Sedang masuk…" : "Masuk"), 1)]),
							_: 1
						}, 8, ["class", "disabled"])])
					], 40, ["onSubmit"])];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Login.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
