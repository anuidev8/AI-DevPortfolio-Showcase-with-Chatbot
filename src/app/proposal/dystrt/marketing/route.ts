import { renderPlan } from "../_plan/server";

export const dynamic = "force-dynamic";

export const GET = (request: Request) => renderPlan("marketing", request);
