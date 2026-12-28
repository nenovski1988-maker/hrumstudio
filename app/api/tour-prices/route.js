// Файл: app/api/tour-prices/route.js
// GET /api/tour-prices — цените за калкулатора (само публичните, без вътрешните сметки).
import { getTourPrices } from "../../lib/toursStore";

export async function GET() {
  const { prices } = await getTourPrices();
  return Response.json(
    { prices },
    { headers: { "cache-control": "public, max-age=60, s-maxage=300" } }
  );
}
