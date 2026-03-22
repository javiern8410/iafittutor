import { NextResponse } from "next/server";
import Stripe from "stripe";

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
    
    // The payment was successful. We begin the execution pipeline:
    // 1. Fetch user's answers from DB (simulated by answersReference for now)
    // 2. Generate Plan with AI
    // 3. Generate PDF
    // 4. Save to Supabase
    // 5. Send with Resend

    console.log("✅ Checkout Session Completed:", session.id);
    
    // In a real scenario, fetch answers from DB using session.metadata.answersReference
    // const planText = await generateFitnessPlan(answers);
    // const pdfBuffer = await generatePDF(planText);
    // const url = await uploadToSupabase(pdfBuffer, session.metadata.userId);
    // await sendEmail(session.customer_details.email, url);
  }

  return NextResponse.json({ received: true });
}
