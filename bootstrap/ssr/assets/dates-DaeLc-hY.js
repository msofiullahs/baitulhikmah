//#region resources/js/utils/dates.js
var timeZone = "Asia/Jakarta";
var calendarDate = new Intl.DateTimeFormat("id-ID", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC"
});
var jakartaDate = new Intl.DateTimeFormat("en-CA", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	timeZone
});
var jakartaTimestamp = new Intl.DateTimeFormat("id-ID", {
	day: "numeric",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
	timeZone
});
var jakartaDay = new Intl.DateTimeFormat("id-ID", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone
});
function formatCalendarDate(value, options) {
	if (!value) return "-";
	const date = /* @__PURE__ */ new Date(value.slice(0, 10) + "T00:00:00Z");
	return options ? new Intl.DateTimeFormat("id-ID", {
		...options,
		timeZone: "UTC"
	}).format(date) : calendarDate.format(date);
}
function jakartaDateInput(value = /* @__PURE__ */ new Date()) {
	const parts = Object.fromEntries(jakartaDate.formatToParts(new Date(value)).map(({ type, value }) => [type, value]));
	return [
		parts.year,
		parts.month,
		parts.day
	].join("-");
}
function formatJakartaTimestamp(value, { dateOnly = false } = {}) {
	if (!value) return "-";
	return (dateOnly ? jakartaDay : jakartaTimestamp).format(new Date(value));
}
function formatJakartaAppointment(value) {
	return value ? formatJakartaTimestamp(value + "+07:00") : "-";
}
//#endregion
export { jakartaDateInput as i, formatJakartaAppointment as n, formatJakartaTimestamp as r, formatCalendarDate as t };
