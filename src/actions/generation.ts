"use server";

import { createAdminClient } from "@/infrastructure/supabase/admin";
import { generateFitnessPlan } from "./ai-generate";
import { generateAndUploadPDF } from "./pdf-generate";
import { sendFitnessPlanEmail } from "./email-send";

export async function processPlanGeneration(planId: string) {
  const supabase = createAdminClient();

  // 1. Fetch the pending plan and answers
  // Using admin client to bypass RLS for background processes
  const { data: plan, error: fetchError } = await supabase
    .from("fitness_plans")
    .select("*")
    .eq("id", planId)
    .single();

  if (fetchError || !plan) {
    console.error("Plan fetch error:", fetchError);
    throw new Error("No se pudo encontrar el plan para generar.");
  }

  if (plan.status === "completed") {
    return { success: true, alreadyDone: true };
  }

  try {
    // 2. AI TEXT GENERATION
    const answers = plan.survey_answers as Record<string, string> | null;
    if (!answers) {
      throw new Error("No se encontraron respuestas para este plan.");
    }
    
    const planText = await generateFitnessPlan(answers);

    // 3. PDF GENERATION & STORAGE UPLOAD
    // Returns a signed URL valid for 24h
    const signedUrl = await generateAndUploadPDF(planText, plan.user_id);

    // 4. SEND EMAIL VIA RESEND
    try {
      const { data: userData } = await supabase.auth.admin.getUserById(plan.user_id);
      const targetEmail = userData?.user?.email;
      
      if (!targetEmail) {
        console.warn("Could not determine email, skipping email send.");
      } else {
        await sendFitnessPlanEmail(targetEmail, signedUrl);
      }
    } catch (emailError: any) {
      console.error("Email delivery failed (Non-blocking):", emailError.message || emailError);
      // We don't throw here so the user can still see their plan in the UI
    }

    // 5. UPDATE DB STATUS
    await supabase
      .from("fitness_plans")
      .update({ 
        status: "completed",
        pdf_url: signedUrl,
        plan_summary: { generated_at: new Date().toISOString() }
      })
      .eq("id", planId);

    return { success: true, pdfUrl: signedUrl };
  } catch (error) {
    console.error("Master Generation Error:", error);
    await supabase
      .from("fitness_plans")
      .update({ status: "error" })
      .eq("id", planId);
    throw new Error("Error crítico durante la generación del plan.");
  }
}
