import { r as json } from "../../../../chunks/exports.js";
import { t as pages } from "../../../../chunks/pages.js";
// src/routes/api/portfolio/+server.js
function GET() {
	return json(pages, { headers: { "Access-Control-Allow-Origin": "*" } });
}
export { GET };

//# sourceMappingURL=_server.js.map