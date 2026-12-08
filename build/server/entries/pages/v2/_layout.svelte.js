import { c as head } from "../../../chunks/server2.js";
// src/routes/v2/+layout.svelte
function _layout($$renderer, $$props) {
	let { children } = $$props;
	head("oq8wee", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Nexint's Website</title>`);
		});
	});
	children($$renderer);
	$$renderer.push(`<!---->`);
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map