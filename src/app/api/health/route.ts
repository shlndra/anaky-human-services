import { COMPANY_INFO } from "@/data/company";

export async function GET() {
  return Response.json({
    ok: true,
    service: COMPANY_INFO.name,
    partner: COMPANY_INFO.partnerName,
    timestamp: new Date().toISOString(),
  });
}
