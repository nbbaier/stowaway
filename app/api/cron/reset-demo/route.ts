import type { NextRequest } from "next/server";

import { deleteAllTrips, isDbConfigured } from "@/lib/db";
import { isDemoMode } from "@/lib/demo";
import { PRIVATE_NAMESPACE_ID } from "@/lib/namespace";

export const dynamic = "force-dynamic";

export const GET = async (request: NextRequest): Promise<Response> => {
  const secret = process.env.CRON_SECRET;
  if (
    secret === undefined ||
    secret === "" ||
    request.headers.get("authorization") !== `Bearer ${secret}`
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  // Never delete trips from a private deployment.
  if (!isDemoMode() || !isDbConfigured()) {
    return Response.json({ reset: false });
  }

  const deletedTrips = await deleteAllTrips(PRIVATE_NAMESPACE_ID);
  return Response.json({ reset: true, deletedTrips });
};
