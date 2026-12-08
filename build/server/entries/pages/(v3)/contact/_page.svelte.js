import { b as escape_html, d as sanitize_props, f as slot, g as attr, m as getContext, p as spread_props, s as ensure_array_like, t as attr_class } from "../../../../chunks/server2.js";
import "../../../../chunks/index-server.js";
import { n as Gamepad_2, t as Play } from "../../../../chunks/play.js";
import { t as Icon } from "../../../../chunks/Icon.js";
// node_modules/lucide-svelte/dist/icons/earth.svelte
function Earth($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
	Icon($$renderer, spread_props([
		{ name: "earth" },
		$$sanitized_props,
		{
			/**
			* @component @name Earth
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjEuNTQgMTVIMTdhMiAyIDAgMCAwLTIgMnY0LjU0IiAvPgogIDxwYXRoIGQ9Ik03IDMuMzRWNWEzIDMgMCAwIDAgMyAzYTIgMiAwIDAgMSAyIDJjMCAxLjEuOSAyIDIgMmEyIDIgMCAwIDAgMi0yYzAtMS4xLjktMiAyLTJoMy4xNyIgLz4KICA8cGF0aCBkPSJNMTEgMjEuOTVWMThhMiAyIDAgMCAwLTItMmEyIDIgMCAwIDEtMi0ydi0xYTIgMiAwIDAgMC0yLTJIMi4wNSIgLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/earth
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M21.54 15H17a2 2 0 0 0-2 2v4.54" }],
				["path", { "d": "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }],
				["path", { "d": "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }],
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "10"
				}]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
// node_modules/lucide-svelte/dist/icons/headphones.svelte
function Headphones($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
	Icon($$renderer, spread_props([
		{ name: "headphones" },
		$$sanitized_props,
		{
			/**
			* @component @name Headphones
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAxNGgzYTIgMiAwIDAgMSAyIDJ2M2EyIDIgMCAwIDEtMiAySDVhMiAyIDAgMCAxLTItMnYtN2E5IDkgMCAwIDEgMTggMHY3YTIgMiAwIDAgMS0yIDJoLTFhMiAyIDAgMCAxLTItMnYtM2EyIDIgMCAwIDEgMi0yaDMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/headphones
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [["path", { "d": "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
// node_modules/lucide-svelte/dist/icons/mail.svelte
function Mail($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
	Icon($$renderer, spread_props([
		{ name: "mail" },
		$$sanitized_props,
		{
			/**
			* @component @name Mail
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMjIgNy04Ljk5MSA1LjcyN2EyIDIgMCAwIDEtMi4wMDkgMEwyIDciIC8+CiAgPHJlY3QgeD0iMiIgeT0iNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjE2IiByeD0iMiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/mail
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [["path", { "d": "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }], ["rect", {
				"x": "2",
				"y": "4",
				"width": "20",
				"height": "16",
				"rx": "2"
			}]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
// src/routes/(v3)/contact/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getContext("theme");
		const CONFIG = { contact: {
			name: "Contact",
			desc: "Contact me!",
			content: [
				{
					name: "main contact",
					id: "3main",
					content: [
						{
							name: "Odysee",
							content: "My odysee account!",
							keywords: ["Personal"],
							type: "Social Media",
							url: "https://odysee.com/@Nexint:4",
							color: "hover:bg-cyan-200 dark:hover:bg-cyan-800",
							iconColor: "bg-gradient-to-tr from-blue-500 to-purple-500",
							icon: Gamepad_2,
							iconHex: "#ffffff"
						},
						{
							name: "YouTube",
							content: "My YouTube Platform!",
							keywords: ["Business"],
							type: "Social Media",
							url: "https://www.youtube.com/@Nexint",
							color: "hover:bg-red-200 dark:hover:bg-red-800",
							iconColor: "bg-gradient-to-tr from-blue-500 to-purple-500",
							icon: Play,
							iconHex: "#ffd0d0"
						},
						{
							name: "E-mail",
							content: "Business E-mail.",
							keywords: ["Business"],
							type: "Direct Message",
							url: "mailto:business@nexint.ca",
							color: "hover:bg-red-200 dark:hover:bg-red-800",
							iconColor: "bg-gradient-to-tr from-blue-500 to-purple-500",
							icon: Mail,
							iconHex: "#ffd0d0"
						}
					]
				},
				{
					name: "Servers",
					content: "Stoat / Discord servers"
				},
				{
					name: "discord servers lol",
					id: "2",
					content: [{
						name: "Stoat",
						content: "My personal stoat server!",
						keywords: ["Personal"],
						type: "personal",
						url: "https://stoat.nexint.ca/",
						color: "hover:bg-cyan-200 dark:hover:bg-cyan-800",
						iconColor: "bg-gradient-to-tr from-blue-500 to-purple-500",
						icon: Earth,
						iconHex: "#ffd0d0"
					}, {
						name: "Discord",
						content: "My personal discord server!",
						keywords: ["Personal", "Business"],
						type: "business",
						url: "https://discord.nexint.ca/",
						color: "hover:bg-red-200 dark:hover:bg-red-800",
						iconColor: "bg-gradient-to-tr from-blue-500 to-purple-500",
						icon: Headphones,
						iconHex: "#ffd0d0"
					}]
				}
			]
		} };
		$$renderer.push(`<section class="animate-fade-in-up mx-auto w-full max-w-7xl min-w-0 px-3 py-6 sm:px-6 sm:py-10 md:px-10 lg:px-12"><div class="mx-auto max-w-screen-xl px-1 sm:px-5 md:px-20"><div class="flex flex-row md:flex-row items-center gap-12 relative mt-10"><div class="w-full md:text-left text-center z-10 delay-100"><p class="text-black dark:text-cyan-100 mt-2 text-4xl">${escape_html(CONFIG.contact.name)}</p></div></div> <div class="flex flex-row md:flex-row items-center gap-12 relative mb-5"><div class="w-full md:text-left text-center z-10 delay-100"><p class="text-black dark:text-cyan-200 mt-2 text-2xl">${escape_html(CONFIG.contact.desc)}</p></div></div> <div class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"></div> <!--[-->`);
		const each_array = ensure_array_like(CONFIG.contact.content);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let term = each_array[idx];
			if (term.id === "3main") {
				$$renderer.push(`<!--[0--><div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10"><!--[-->`);
				const each_array_1 = ensure_array_like(term.content);
				for (let idx = 0, $$length = each_array_1.length; idx < $$length; idx++) {
					let text = each_array_1[idx];
					$$renderer.push(`<a${attr("href", text.url)}${attr_class(`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`)}><div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> <div class="flex items-center mb-4"><div${attr_class(`p-2 ${text.iconColor} rounded-lg text-blue-700 dark:text-blue-400 mr-4`)}>`);
					if (text.icon) {
						$$renderer.push("<!--[-->");
						text.icon($$renderer, {
							size: 20,
							color: text.iconHex
						});
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
					$$renderer.push(`</div> <div class="text-xs font-bold tracking-wider text-purple-400 uppercase transition-colors">${escape_html(text.type)}</div></div> <p class="text-black dark:text-cyan-200 text-xl">${escape_html(text.name)}</p> <p class="text-gray-400 dark:text-cyan-300 mt-2 mb-4 text-sm flex-grow">${escape_html(text.content)}</p> <div class="mt-auto pt-4 border-t border-gray-300"><div class="flex flex-wrap gap-2"><!--[-->`);
					const each_array_2 = ensure_array_like(text.keywords);
					for (let keywordIdx = 0, $$length = each_array_2.length; keywordIdx < $$length; keywordIdx++) {
						let text2 = each_array_2[keywordIdx];
						$$renderer.push(`<span${attr_class(`px-2.5 py-1 bg-blue-100 border border-blue-100 dark:bg-blue-950 dark:border-blue-900 ${text.color} text-sm font-semibold rounded-lg transition-colors duration-300 text-center text-gray-400 `)}>${escape_html(text2)}</span>`);
					}
					$$renderer.push(`<!--]--></div></div></a>`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else if (term.id === "3row") {
				$$renderer.push(`<!--[1--><div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10"><!--[-->`);
				const each_array_3 = ensure_array_like(term.content);
				for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
					let text = each_array_3[idx];
					$$renderer.push(`<div${attr_class(`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`)}><div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> <div class="flex items-center mb-4"><div${attr_class(`p-2 ${text.iconColor} rounded-lg text-blue-700 dark:text-blue-400 mr-4`)}>`);
					if (text.icon) {
						$$renderer.push("<!--[-->");
						text.icon($$renderer, {
							size: 20,
							color: text.iconHex
						});
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
					$$renderer.push(`</div> <div class="text-xs font-bold tracking-wider text-purple-400 uppercase transition-colors">${escape_html(text.name)}</div></div> <div class="mb-auto"><div class="flex flex-wrap gap-2"><!--[-->`);
					const each_array_4 = ensure_array_like(text.keywords);
					for (let keywordIdx = 0, $$length = each_array_4.length; keywordIdx < $$length; keywordIdx++) {
						let text2 = each_array_4[keywordIdx];
						$$renderer.push(`<span${attr_class(`px-2.5 py-1 bg-blue-50 border border-blue-100 dark:bg-blue-950 dark:border-blue-900 ${text.color} text-sm font-semibold rounded-lg transition-colors text-center text-gray-400 `)}>${escape_html(text2)}</span>`);
					}
					$$renderer.push(`<!--]--></div></div></div>`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else if (term.id === "2") {
				$$renderer.push(`<!--[2--><div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10"><!--[-->`);
				const each_array_5 = ensure_array_like(term.content);
				for (let idx = 0, $$length = each_array_5.length; idx < $$length; idx++) {
					let text = each_array_5[idx];
					$$renderer.push(`<a${attr("href", text.url)}${attr_class(`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`)}><div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> <div class="flex items-center mb-4"><div${attr_class(`p-2 ${text.iconColor} rounded-lg text-blue-700 dark:text-blue-400 mr-4`)}>`);
					if (text.icon) {
						$$renderer.push("<!--[-->");
						text.icon($$renderer, {
							size: 20,
							color: text.iconHex
						});
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
					$$renderer.push(`</div> <div class="text-xs font-bold tracking-wider text-purple-400 uppercase transition-colors">${escape_html(text.type)}</div></div> <p class="text-black dark:text-cyan-200 text-xl">${escape_html(text.name)}</p> <p class="text-gray-400 dark:text-cyan-300 mt-2 mb-4 text-sm flex-grow">${escape_html(text.content)}</p> <div class="mt-auto pt-4 border-t border-gray-300"><div class="flex flex-wrap gap-2"><!--[-->`);
					const each_array_6 = ensure_array_like(text.keywords);
					for (let keywordIdx = 0, $$length = each_array_6.length; keywordIdx < $$length; keywordIdx++) {
						let text2 = each_array_6[keywordIdx];
						$$renderer.push(`<span${attr_class(`px-2.5 py-1 bg-blue-50 border border-blue-100 dark:bg-blue-950 dark:border-blue-900 ${text.color} text-sm font-semibold rounded-lg transition-colors text-center text-gray-400 `)}>${escape_html(text2)}</span>`);
					}
					$$renderer.push(`<!--]--></div></div></a>`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push(`<!--[-1--><div><div class="flex flex-row md:flex-row items-center gap-12 relative mt-10"><div class="w-full md:text-left text-center z-10 delay-100"><p class="text-black dark:text-cyan-100 mt-2 text-4xl">${escape_html(term.name)}</p></div></div> <div class="flex flex-row md:flex-row items-center gap-12 relative mb-5"><div class="w-full md:text-left text-center z-10 delay-100"><p class="text-black dark:text-cyan-200 mt-2 text-2xl">${escape_html(term.content)}</p></div></div> <div class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"></div></div>`);
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map