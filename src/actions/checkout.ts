"use server";

import Stripe from "stripe";
import { headers } from "next/headers";
import { createClient } from "@/infrastructure/supabase/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2026-02-25.clover", // Updated to the latest known API version
});

export async function createCheckoutSession(_answers: Record<string, string>) {
  // Validate auth
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Must be logged in to create a checkout session");
  }

  // Create Checkout Session
  const headersList = await headers();
  const domain = headersList.get("origin") || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    customer_email: user.email,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "Plan de Entrenamiento 100% Personalizado por IA",
            description: "Tu hoja de ruta de 30 días para transformar tu cuerpo.",
          },
          unit_amount: 399, // $3.99
        },
        quantity: 1,
      },
    ],
    metadata: {
      userId: user.id,
      // We pass the stringified answers in metadata to process it on webhook completion.
      // Note: Stripe metadata has a 500 character limit per value and max 50 keys.
      // So it's better to store answers in Supabase DB with a session ID,
      // and only pass the DB row ID in metadata.
      // For this implementation, we assume we will save to DB first.
      answersReference: "temp-integration-save-db-first", 
    },
    mode: "payment",
    success_url: `${domain}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${domain}/wizard`,
  });

  return { url: session.url };
}
