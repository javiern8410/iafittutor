"use server";

import { createAdminClient } from "@/infrastructure/supabase/admin";

export type PlanStatusResult =
  | { success: true; alreadyDone?: boolean; pdfUrl?: string }
  | { alreadyClaimed: true }
  | { success: true; pdfUrl: string };

export async function getPlanStatus(planId: string, sessionId: string) {
  const supabase = createAdminClient();

  const { data: plan, error } = await supabase
    .from("fitness_plans")
    .select("status, pdf_url, stripe_session_id")
    .eq("id", planId)
    .single();

  if (error || !plan) {
    return { status: "not_found" as const };
  }

  if (plan.stripe_session_id !== sessionId) {
    return { status: "unauthorized" as const };
  }

  return {
    status: plan.status as string,
    pdfUrl: plan.pdf_url as string | undefined,
  };
}
