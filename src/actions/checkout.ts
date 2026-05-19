"use server";

import Stripe from "stripe";
import { headers } from "next/headers";
import { createClient } from "@/infrastructure/supabase/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2026-02-25.clover",
});
const PLAN_GENERATIONS_LIMIT_PER_USER = 10;
const MIN_REQUIRED_ANSWERS = ["genero", "edad", "altura", "peso_actual", "objetivo_principal"];

const ERROR_MESSAGES: Record<string, Record<string, string>> = {
  en: {
    not_logged_in: "Must be logged in to create a checkout session.",
    too_many_pending: "You already have too many pending plans. Complete or cancel existing ones before creating a new one.",
    missing_answers: "Your answers were not found. Please complete the questionnaire again.",
    db_save: "Error saving the plan draft.",
  },
  es: {
    not_logged_in: "Debes iniciar sesión para crear un plan.",
    too_many_pending: "Ya tienes demasiados planes pendientes. Completa o cancela los existentes antes de crear uno nuevo.",
    missing_answers: "No se encontraron tus respuestas del cuestionario. Por favor, vuelve a realizar el diagnóstico.",
    db_save: "Error al guardar el borrador del plan.",
  },
};

export async function createCheckoutSession(
  answers: Record<string, string>,
  locale: string = "es"
) {
  // 1. Validate auth
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(ERROR_MESSAGES[locale]?.not_logged_in ?? ERROR_MESSAGES.en.not_logged_in);
  }

  // 2. Rate limiting: max PLAN_GENERATIONS_LIMIT_PER_USER pending plans per user
  const { count } = await supabase
    .from("fitness_plans")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .in("status", ["pending", "generating"]);

  if (count && count >= PLAN_GENERATIONS_LIMIT_PER_USER) {
    throw new Error(ERROR_MESSAGES[locale]?.too_many_pending ?? ERROR_MESSAGES.en.too_many_pending);
  }

  // 3. Validate answers exist (prevents race condition with Zustand hydration)
  const missingFields = MIN_REQUIRED_ANSWERS.filter((f) => !answers[f]);
  if (missingFields.length > 0) {
    console.error("[Checkout] Missing required answers:", missingFields);
    throw new Error(ERROR_MESSAGES[locale]?.missing_answers ?? ERROR_MESSAGES.en.missing_answers);
  }

  // 4. Save Plan to DB as 'pending' (including locale for generation)
  const { data: plan, error: dbError } = await supabase
    .from("fitness_plans")
    .insert({
      user_id: user.id,
      status: "pending",
      survey_answers: answers,
      locale,
    })
    .select("id")
    .single();

  if (dbError) {
    console.error("DB Save Error:", dbError);
    throw new Error(ERROR_MESSAGES[locale]?.db_save ?? ERROR_MESSAGES.en.db_save);
  }

  // 5. Create Stripe Checkout Session
  const headersList = await headers();
  const domain = process.env.NEXT_PUBLIC_SITE_URL || headersList.get("origin") || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    customer_email: user.email,
    line_items: [
      {
        price: process.env.STRIPE_ITEM_PRICE_ID, // AIFitTutor Master Plan (EUR) PROD
        quantity: 1,
      },
    ],
    metadata: {
      userId: user.id,
      planId: plan.id,
      locale,
    },
    mode: "payment",
    success_url: `${domain}/${locale}/generating-plan?session_id={CHECKOUT_SESSION_ID}&plan_id=${plan.id}`,
    cancel_url: `${domain}/${locale}/checkout`,
  });

  // 6. Update the plan with the session ID for extra safety
  await supabase
    .from("fitness_plans")
    .update({ stripe_session_id: session.id })
    .eq("id", plan.id);

  return { url: session.url };
}
