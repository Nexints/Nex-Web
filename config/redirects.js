const shortcuts = {
    "/discord": "https://discord.gg/pDjFj3DZbU",
    "/voca": "https://discord.gg/invite/Ht7B5Urr9y",
    "/stoat": "https://stt.gg/qZNY1p7s",
    "/terms": "/tos",
    "/v3": "/",
    "/v3/privacy": "/privacy",
    "/v3/copyright": "/copyright",
    "/v3/tos": "/tos"
};

const sonolus = "https://sono.nexint.ca";

function getRedirect(requestUrl) {
    const url = new URL(requestUrl, "http://localhost");
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (Object.hasOwn(shortcuts, pathname)) {
        return {
            status: 308,
            location: shortcuts[pathname] + url.search
        };
    }

    // Keep the original query and any level identifier intact.
    const chartPath = url.pathname.replace(/^\/v3(?=\/charts(?:\/|$))/, "");

    if (chartPath === "/charts" || chartPath.startsWith("/charts/")) {
        return {
            status: 308,
            location: sonolus + chartPath.replace(/^\/charts/, "/levels") + url.search
        };
    }

    if (url.pathname === "/levels" || url.pathname.startsWith("/levels/")) {
        return {
            status: 308,
            location: sonolus + url.pathname + url.search
        };
    }

    if (url.pathname === "/renderer" || url.pathname.startsWith("/renderer/")) {
        return {
            status: 307,
            location: sonolus + url.pathname + url.search
        };
    }

    return null;
}

module.exports = { getRedirect };
