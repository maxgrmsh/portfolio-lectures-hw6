import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// Обробник створюємо під час запиту, а не при імпорті: у режимі GitHub він вимагає
// KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET і KEYSTATIC_SECRET,
// а збірка (next build) має проходити й без них.
export const GET = (req: Request) => makeRouteHandler({ config }).GET(req);
export const POST = (req: Request) => makeRouteHandler({ config }).POST(req);
