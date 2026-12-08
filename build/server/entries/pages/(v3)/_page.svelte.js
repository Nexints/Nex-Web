import { b as escape_html, c as head, g as attr, m as getContext, s as ensure_array_like, t as attr_class } from "../../../chunks/server2.js";
import "../../../chunks/index-server.js";
// src/routes/(v3)/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const theme = getContext("theme");
		const CONFIG = {
			personal: {
				name: "Nexint",
				blurb: "Hi, I'm Nexint!",
				initials: "Nex.",
				title: "Coder / Content Creator",
				profileImage: "/pfp.png",
				paragraph: ["Working to make the best videos, code and projects for you!", "Check out the rest of this website!"],
				bioParagraph: "Working to make the best videos and projects for you!",
				bioParagraph2: "I suck at a lot of things :P"
			},
			backgrounds: {
				light: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
				dark: "/background.png"
			}
		};
		head("y3trfz", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="Website that hosts Nexint services" content="small website lol"/>`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Nexint's Website!</title>`);
			});
		});
		$$renderer.push(`<main class="flex flex-1 items-center justify-center pb-[clamp(2rem,6vh,5rem)]"><section class="w-full animate-fade-in-up"><div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-10"><div class="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-12"><div${attr_class(`w-48 h-48 sm:w-64 sm:h-64 shrink-0 rounded-full p-1 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-2xl relative group ${theme.isDarkMode ? "customDarkCSS" : ""} transition duration-500`)}><div class="w-full h-full bg-cyan-200 rounded-full overflow-hidden flex items-center justify-center relative transition-colors duration-500"><img${attr("src", CONFIG.personal.profileImage)} alt="PFP" class="w-full h-full object-cover group-hover:scale-110 filter group-hover:brightness-90 transition duration-500"/></div></div> <div class="min-w-0 w-full md:w-2/3 text-center md:text-left z-10 animate-fade-in-up delay-100 hover:animate-fade-in-up"><div${attr_class(`bg-white dark:bg-black/50 dark:hover:backdrop-blur-md ${theme.isDarkMode ? "customDarkCSS" : ""} rounded-4xl px-6 py-8 ring shadow-xl ring-gray-900/5 transition duration-500 hover:scale-105`)}><p class="text-black dark:text-cyan-100 text-center mt-2 text-5xl">${escape_html(CONFIG.personal.blurb)}</p> <p class="text-center text-gray-700 dark:text-cyan-200 mt-2 text-2xl">${escape_html(CONFIG.personal.title)}</p> <!--[-->`);
		const each_array = ensure_array_like(CONFIG.personal.paragraph);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let text = each_array[idx];
			$$renderer.push(`<p class="mt-2 text-center text-xl text-gray-500 dark:text-cyan-300">${escape_html(text)}</p>`);
		}
		$$renderer.push(`<!--]--> <a href="https://the-gospel.xyz" class="block text-center text-gray-500 dark:text-cyan-400 mt-2 text-sm">Jesus Loves You</a></div></div></div></div></section></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map