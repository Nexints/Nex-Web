import { create_server } from './index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["background.png","favicon.ico","pfp.png","robots.txt","v1/404.html","v1/about_me/index.html","v1/blog/Construction/index.html","v1/blog/index.html","v1/byte-ai/index.html","v1/byte-ai/privacy-policy/index.html","v1/CNAME","v1/discord/index.html","v1/images/favicon.ico","v1/images/final_Nexint_banner-alt.webp","v1/images/final_Nexint_banner.webp","v1/images/nexint_header.png","v1/images/pfp.png","v1/images/resurrection-concept-crucifixion-jesus-christ-cross-sunset.jpg","v1/index.html","v1/jquery.js","v1/js/copy.js","v1/js/scroll.js","v1/legal/index.html","v1/moonlitsky/index.html","v1/portfolio/index.html","v1/README.md","v1/secret/index.html","v1/secret/nexintisbad/index.html","v1/styles.css","v1/usage_terms/index.html","v2/legacy.css","v2/nojs.css","v2/videos.css"]),
	mime_types: {".png":"image/png",".ico":"image/x-icon",".txt":"text/plain",".html":"text/html",".webp":"image/webp",".jpg":"image/jpeg",".js":"text/javascript",".md":"text/markdown",".css":"text/css"},
	client: {start:"_app/immutable/entry/start.DwjM3J5G.js",app:"_app/immutable/entry/app.PmaFi1eX.js",imports:["_app/immutable/entry/start.DwjM3J5G.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/BEX9vkkT.js","_app/immutable/chunks/Ij_IuYuB.js","_app/immutable/chunks/DI0VM42Z.js","_app/immutable/entry/app.PmaFi1eX.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js')),
		__memo(() => import('./nodes/9.js')),
		__memo(() => import('./nodes/10.js')),
		__memo(() => import('./nodes/11.js')),
		__memo(() => import('./nodes/12.js')),
		__memo(() => import('./nodes/13.js')),
		__memo(() => import('./nodes/14.js')),
		__memo(() => import('./nodes/15.js')),
		__memo(() => import('./nodes/16.js')),
		__memo(() => import('./nodes/17.js')),
		__memo(() => import('./nodes/18.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/(v3)",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/(v3)/about",
			pattern: /^\/about\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/api/pages",
			pattern: /^\/api\/pages\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/api/pages/_server.js'))
		},
		{
			id: "/api/portfolio",
			pattern: /^\/api\/portfolio\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/api/portfolio/_server.js'))
		},
		{
			id: "/(v3)/contact",
			pattern: /^\/contact\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/(v3)/copyright",
			pattern: /^\/copyright\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/(v3)/portfolio",
			pattern: /^\/portfolio\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/(v3)/privacy",
			pattern: /^\/privacy\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 10 },
			endpoint: null
		},
		{
			id: "/(v3)/tos",
			pattern: /^\/tos\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,3,], leaf: 11 },
			endpoint: null
		},
		{
			id: "/v2",
			pattern: /^\/v2\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 12 },
			endpoint: null
		},
		{
			id: "/v2/blog",
			pattern: /^\/v2\/blog\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 13 },
			endpoint: null
		},
		{
			id: "/v2/privacy",
			pattern: /^\/v2\/privacy\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 14 },
			endpoint: null
		},
		{
			id: "/v2/tos",
			pattern: /^\/v2\/tos\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 15 },
			endpoint: null
		},
		{
			id: "/v2/videos",
			pattern: /^\/v2\/videos\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 16 },
			endpoint: null
		},
		{
			id: "/v2/videos/announcement",
			pattern: /^\/v2\/videos\/announcement\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 17 },
			endpoint: null
		},
		{
			id: "/v2/videos/graduating",
			pattern: /^\/v2\/videos\/graduating\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 18 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
export const server = create_server(manifest);