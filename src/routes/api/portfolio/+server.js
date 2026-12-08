import { json } from "@sveltejs/kit";
import { pages } from "../../../lib/pages.js";

export function GET() {
    return json(pages, { headers: { "Access-Control-Allow-Origin": "*" } });
}
