import { NextResponse } from "next/server";
import Stripe from "stripe";
import { processPlanGeneration } from "@/actions/generation";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2026-02-25.clover",
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const payload = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig || !endpointSecret) {
    return NextResponse.json({ error: "Missing webhook secret or signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Webhook error";
    console.error(`Webhook Error: ${errorMessage}`);
    return NextResponse.json({ error: `Webhook Error: ${errorMessage}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const planId = session.metadata?.planId;

    if (planId) {
      console.log("✅ Checkout Session Completed. Starting background generation for Plan:", planId);

      // We trigger the generation. processPlanGeneration checks if it's already done
      // via the UI flow. This is a safety measure.
      try {
        await processPlanGeneration(planId, session.id);
        console.log("🚀 Background generation successful for Plan:", planId);
      } catch (error) {
        console.error("❌ Background generation FAILED for Plan:", planId, error);
      }
    } else {
      console.warn("⚠️ No planId found in session metadata.");
    }
  }

  return NextResponse.json({ received: true });
}
