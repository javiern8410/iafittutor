"use server";

import { createAdminClient } from "@/infrastructure/supabase/admin";
import { generateFitnessPlan } from "./ai-generate";
import { generateAndUploadPDF } from "./pdf-generate";
import { sendFitnessPlanEmail } from "./email-send";

export async function processPlanGeneration(planId: string, sessionId: string) {
  console.log(`🚀 [Generation] Starting for plan: ${planId}`);
  const supabase = createAdminClient();

  // 1. Fetch the pending plan and answers
  const { data: plan, error: fetchError } = await supabase
    .from("fitness_plans")
    .select("*")
    .eq("id", planId)
    .single();

  if (fetchError || !plan) {
    console.error("❌ [Generation] Plan fetch error:", fetchError);
    throw new Error("No se pudo encontrar el plan para generar.");
  }

  // SECURITY CHECK: Verify that the provided session ID matches the one in the DB
  if (plan.stripe_session_id !== sessionId) {
    console.error(`❌ [Security] Unauthorized generation attempt. Expected ${plan.stripe_session_id}, got ${sessionId}`);
    throw new Error("No estás autorizado para generar este plan.");
  }

  console.log(`✅ [Generation] Plan fetched and authorized. Status: ${plan.status}`);

  if (plan.status === "completed") {
    console.log("ℹ️ [Generation] Plan already completed, returning stored URL.");
    return { success: true, alreadyDone: true, pdfUrl: plan.pdf_url as string | undefined };
  }

  // Read locale stored at checkout time (fallback to "es")
  const locale: string = (plan.locale as string) || "es";
  console.log(`🌐 [Generation] Locale: ${locale}`);

  try {
    // 2. AI TEXT GENERATION
    const answers = plan.survey_answers as Record<string, string> | null;
    if (!answers) {
      throw new Error("No se encontraron respuestas para este plan.");
    }

    console.log("🤖 [Generation] Calling AI to generate plan text...");
    const planText = await generateFitnessPlan(answers, locale);
    console.log(`✅ [Generation] AI text generated. Length: ${planText?.length ?? 0} chars`);

    // 3. PDF GENERATION & STORAGE UPLOAD
    console.log("📄 [Generation] Generating and uploading PDF...");
    if (!planText) {
      throw new Error("No se pudo generar el texto del plan.");
    }
    const signedUrl = await generateAndUploadPDF(planText, plan.user_id, locale);
    console.log(`✅ [Generation] PDF uploaded. Signed URL: ${signedUrl?.substring(0, 80)}...`);

    // 4. SEND EMAIL VIA RESEND (non-blocking)
    try {
      const { data: userData } = await supabase.auth.admin.getUserById(plan.user_id);
      const targetEmail = userData?.user?.email;
      console.log("Target email:", targetEmail);
      if (!targetEmail) {
        console.warn("⚠️ [Generation] Could not determine email, skipping email send.");
      } else {
        console.log(`📧 [Generation] Sending email to: ${targetEmail}`);
        await sendFitnessPlanEmail(targetEmail, signedUrl);
        console.log("✅ [Generation] Email sent successfully.");
      }
    } catch (emailError: any) {
      console.error("⚠️ [Generation] Email delivery failed (Non-blocking):", emailError.message || emailError);
    }

    // 5. UPDATE DB STATUS
    console.log("💾 [Generation] Updating DB status to 'completed'...");
    const { error: updateError } = await supabase
      .from("fitness_plans")
      .update({
        status: "completed",
        pdf_url: signedUrl,
        plan_summary: { generated_at: new Date().toISOString() }
      })
      .eq("id", planId);

    if (updateError) {
      console.error("⚠️ [Generation] DB update error:", updateError);
    } else {
      console.log("✅ [Generation] DB updated to 'completed'.");
    }

    return { success: true, pdfUrl: signedUrl };
  } catch (error) {
    console.error("❌ [Generation] Master Generation Error:", error);
    await supabase
      .from("fitness_plans")
      .update({ status: "error" })
      .eq("id", planId);
    throw new Error("Error crítico durante la generación del plan.");
  }
}
