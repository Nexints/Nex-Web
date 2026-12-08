
const { createServer } = require("node:http");
const { getRedirect } = require("../config/redirects.js");
const { log } = require("@nexint/lumina/core/log.mjs");

let server = null;

module.exports = {
    persist: true,

    async execute() {
        const { handler } = await import(
            "../build/handler.js"
        );

        const host = process.env.HOST ?? "0.0.0.0";
        const port = Number(process.env.PORT ?? 3000);

        server = createServer((request, response) => {
            const redirect = getRedirect(request.url);

            if (redirect) {
                response.writeHead(redirect.status, {
                    Location: redirect.location
                });

                return response.end();
            }

            return handler(request, response);
        });

        await new Promise((resolve, reject) => {
            server.once("error", reject);

            server.listen(port, host, () => {
                server.off("error", reject);
                resolve();
            });
        });

        log.success(
            `SvelteKit listening on ${host}:${port}`
        );
    },

    async health() {
        if (!server) return false;

        return server.listening;
    },

    async refresh() {
        log.info(
            "SvelteKit requires a full restart for build updates."
        );
    },

    async close() {
        if (!server) return;

        const instance = server;

        server = null;

        await new Promise((resolve, reject) => {
            instance.close(error => {
                if (error) return reject(error);

                resolve();
            });

            instance.closeAllConnections();
        });

        log.info("SvelteKit server closed.");
    }
};
