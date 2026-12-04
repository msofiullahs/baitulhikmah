import { t as _sfc_main$1 } from "./InputError-DXJH4Bz-.js";
import { t as _sfc_main$2 } from "./InputLabel-BrItThsh.js";
import { t as _sfc_main$3 } from "./PrimaryButton-B1NJcOT8.js";
import { t as _sfc_main$4 } from "./TextInput-Deywsrn-.js";
import { t as AdminLayout_default } from "./AdminLayout-vIfZFIW0.js";
import { t as _sfc_main$5 } from "./PasswordInput-DQ74e0cX.js";
import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, openBlock, renderList, toDisplayString, unref, useSSRContext, vModelCheckbox, vModelSelect, withCtx, withDirectives, withModifiers } from "vue";
import { Head, Link, useForm } from "@inertiajs/vue3";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
//#region resources/js/Pages/Users/Create.vue
var _sfc_main = {
	__name: "Create",
	__ssrInlineRender: true,
	props: {
		roles: Array,
		user: Object
	},
	setup(__props) {
		const props = __props;
		const title = props.user ? "Edit User" : "Tambah User Baru";
		const form = useForm({
			name: props.user?.name ?? "",
			username: props.user?.username ?? "",
			email: props.user?.email ?? "",
			password: "",
			password_confirmation: "",
			role: props.user?.roles[0]?.name ?? "",
			is_active: props.user?.is_active ?? true
		});
		const submit = () => {
			if (props.user) form.put(route("users.update", props.user.id));
			else form.post(route("users.store"));
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: unref(title) }, null, _parent));
			_push(ssrRenderComponent(AdminLayout_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="py-6"${_scopeId}><div class="max-w-7xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="flex justify-between items-center mb-6"${_scopeId}><div${_scopeId}><h1 class="text-2xl font-bold text-gray-900"${_scopeId}>${ssrInterpolate(unref(title))}</h1></div></div><div class="bg-white rounded-lg shadow p-6"${_scopeId}><form${_scopeId}><div class="space-y-4"${_scopeId}><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "name",
							value: "Nama Lengkap"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$4, {
							id: "name",
							type: "text",
							class: "mt-1 block w-full",
							modelValue: unref(form).name,
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							required: "",
							autofocus: ""
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							message: unref(form).errors.name,
							class: "mt-2"
						}, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "username",
							value: "Username"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$4, {
							id: "username",
							type: "text",
							class: "mt-1 block w-full",
							modelValue: unref(form).username,
							"onUpdate:modelValue": ($event) => unref(form).username = $event,
							required: ""
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							message: unref(form).errors.username,
							class: "mt-2"
						}, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "email",
							value: "Email (Opsional)"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$4, {
							id: "email",
							type: "email",
							class: "mt-1 block w-full",
							modelValue: unref(form).email,
							"onUpdate:modelValue": ($event) => unref(form).email = $event
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							message: unref(form).errors.email,
							class: "mt-2"
						}, null, _parent, _scopeId));
						_push(`</div><div class="grid grid-cols-2 gap-4"${_scopeId}><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "password",
							value: __props.user ? "Password baru (opsional)" : "Password"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$5, {
							id: "password",
							modelValue: unref(form).password,
							"onUpdate:modelValue": ($event) => unref(form).password = $event,
							class: "mt-1 block w-full",
							required: !__props.user
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$1, {
							message: unref(form).errors.password,
							class: "mt-2"
						}, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "password_confirmation",
							value: "Konfirmasi Password"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$5, {
							id: "password_confirmation",
							modelValue: unref(form).password_confirmation,
							"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
							class: "mt-1 block w-full",
							required: !__props.user
						}, null, _parent, _scopeId));
						_push(`</div></div><div${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$2, {
							for: "role",
							value: "Role"
						}, null, _parent, _scopeId));
						_push(`<select id="role" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500" required${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "") : ssrLooseEqual(unref(form).role, "")) ? " selected" : ""}${_scopeId}>Pilih Role</option><!--[-->`);
						ssrRenderList(__props.roles, (role) => {
							_push(`<option${ssrRenderAttr("value", role.name)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, role.name) : ssrLooseEqual(unref(form).role, role.name)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(role.name)}</option>`);
						});
						_push(`<!--]--></select>`);
						_push(ssrRenderComponent(_sfc_main$1, {
							message: unref(form).errors.role,
							class: "mt-2"
						}, null, _parent, _scopeId));
						_push(`</div>`);
						if (__props.user) _push(`<label class="flex items-center gap-2 text-sm"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(unref(form).is_active) ? ssrLooseContain(unref(form).is_active, null) : unref(form).is_active) ? " checked" : ""} type="checkbox"${_scopeId}> Akun aktif </label>`);
						else _push(`<!---->`);
						_push(`</div><div class="mt-6 flex justify-end space-x-3"${_scopeId}>`);
						_push(ssrRenderComponent(unref(Link), {
							href: _ctx.route("users.index"),
							class: "rounded-md border px-4 py-2 text-sm font-semibold"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Batal`);
								else return [createTextVNode("Batal")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main$3, { disabled: unref(form).processing }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Simpan`);
								else return [createTextVNode("Simpan")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></form></div></div></div>`);
					} else return [createVNode("div", { class: "py-6" }, [createVNode("div", { class: "max-w-7xl mx-auto sm:px-6 lg:px-8" }, [createVNode("div", { class: "flex justify-between items-center mb-6" }, [createVNode("div", null, [createVNode("h1", { class: "text-2xl font-bold text-gray-900" }, toDisplayString(unref(title)), 1)])]), createVNode("div", { class: "bg-white rounded-lg shadow p-6" }, [createVNode("form", { onSubmit: withModifiers(submit, ["prevent"]) }, [createVNode("div", { class: "space-y-4" }, [
						createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "name",
								value: "Nama Lengkap"
							}),
							createVNode(_sfc_main$4, {
								id: "name",
								type: "text",
								class: "mt-1 block w-full",
								modelValue: unref(form).name,
								"onUpdate:modelValue": ($event) => unref(form).name = $event,
								required: "",
								autofocus: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_sfc_main$1, {
								message: unref(form).errors.name,
								class: "mt-2"
							}, null, 8, ["message"])
						]),
						createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "username",
								value: "Username"
							}),
							createVNode(_sfc_main$4, {
								id: "username",
								type: "text",
								class: "mt-1 block w-full",
								modelValue: unref(form).username,
								"onUpdate:modelValue": ($event) => unref(form).username = $event,
								required: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_sfc_main$1, {
								message: unref(form).errors.username,
								class: "mt-2"
							}, null, 8, ["message"])
						]),
						createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "email",
								value: "Email (Opsional)"
							}),
							createVNode(_sfc_main$4, {
								id: "email",
								type: "email",
								class: "mt-1 block w-full",
								modelValue: unref(form).email,
								"onUpdate:modelValue": ($event) => unref(form).email = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode(_sfc_main$1, {
								message: unref(form).errors.email,
								class: "mt-2"
							}, null, 8, ["message"])
						]),
						createVNode("div", { class: "grid grid-cols-2 gap-4" }, [createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "password",
								value: __props.user ? "Password baru (opsional)" : "Password"
							}, null, 8, ["value"]),
							createVNode(_sfc_main$5, {
								id: "password",
								modelValue: unref(form).password,
								"onUpdate:modelValue": ($event) => unref(form).password = $event,
								class: "mt-1 block w-full",
								required: !__props.user
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"required"
							]),
							createVNode(_sfc_main$1, {
								message: unref(form).errors.password,
								class: "mt-2"
							}, null, 8, ["message"])
						]), createVNode("div", null, [createVNode(_sfc_main$2, {
							for: "password_confirmation",
							value: "Konfirmasi Password"
						}), createVNode(_sfc_main$5, {
							id: "password_confirmation",
							modelValue: unref(form).password_confirmation,
							"onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
							class: "mt-1 block w-full",
							required: !__props.user
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"required"
						])])]),
						createVNode("div", null, [
							createVNode(_sfc_main$2, {
								for: "role",
								value: "Role"
							}),
							withDirectives(createVNode("select", {
								id: "role",
								"onUpdate:modelValue": ($event) => unref(form).role = $event,
								class: "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500",
								required: ""
							}, [createVNode("option", { value: "" }, "Pilih Role"), (openBlock(true), createBlock(Fragment, null, renderList(__props.roles, (role) => {
								return openBlock(), createBlock("option", {
									key: role.id,
									value: role.name
								}, toDisplayString(role.name), 9, ["value"]);
							}), 128))], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).role]]),
							createVNode(_sfc_main$1, {
								message: unref(form).errors.role,
								class: "mt-2"
							}, null, 8, ["message"])
						]),
						__props.user ? (openBlock(), createBlock("label", {
							key: 0,
							class: "flex items-center gap-2 text-sm"
						}, [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).is_active = $event,
							type: "checkbox"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(form).is_active]]), createTextVNode(" Akun aktif ")])) : createCommentVNode("", true)
					]), createVNode("div", { class: "mt-6 flex justify-end space-x-3" }, [createVNode(unref(Link), {
						href: _ctx.route("users.index"),
						class: "rounded-md border px-4 py-2 text-sm font-semibold"
					}, {
						default: withCtx(() => [createTextVNode("Batal")]),
						_: 1
					}, 8, ["href"]), createVNode(_sfc_main$3, { disabled: unref(form).processing }, {
						default: withCtx(() => [createTextVNode("Simpan")]),
						_: 1
					}, 8, ["disabled"])])], 32)])])])];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Create.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
