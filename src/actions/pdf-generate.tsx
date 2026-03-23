import React from "react";
import { Page, Text, View, Document, StyleSheet, renderToStream } from "@react-pdf/renderer";
import { createAdminClient } from "@/infrastructure/supabase/admin";

// Simple bold modern styles
const styles = StyleSheet.create({
  page: { flexDirection: "column", backgroundColor: "#020617", color: "#f8fafc", padding: 40 },
  header: { fontSize: 28, marginBottom: 20, textAlign: "center", color: "#34d399", fontWeight: "bold" },
  section: { margin: 10, padding: 10, borderBottom: "1px solid #1e293b" },
  text: { fontSize: 12, lineHeight: 1.5, color: "#cbd5e1" },
  branding: { fontSize: 10, position: "absolute", bottom: 20, left: 40, color: "#475569" },
});

// A component that takes the AI plain text and converts it into a visually appealing document
const FitnessPlanPDF = ({ planText }: { planText: string }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.header}>Tu Plan AIFitTutor a Medida</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.text}>{planText}</Text>
      </View>
      <Text style={styles.branding}>Generado por AIFitTutor © 2026. Prohibida su distribución no autorizada.</Text>
    </Page>
  </Document>
);

export async function generateAndUploadPDF(planText: string, userId: string) {
  // 1. Generate PDF Stream
  const stream = await renderToStream(<FitnessPlanPDF planText={planText} />);

  // Convert Node Stream to ArrayBuffer for uploading
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const pdfBuffer = Buffer.concat(chunks);

  // 2. Upload to Supabase Storage
  const supabase = createAdminClient();
  const fileName = `plans/${userId}_${Date.now()}.pdf`;

  const { error } = await supabase.storage
    .from("fitness_plans")
    .upload(fileName, pdfBuffer, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) {
    console.error("Error uploading PDF:", error);
    throw error;
  }

  // 3. Create a signed URL valid for 24 hours (86400 seconds)
  const { data: signedUrlData, error: signedUrlError } = await supabase.storage
    .from("fitness_plans")
    .createSignedUrl(fileName, 86400);

  if (signedUrlError) {
    console.error("Error generating signed URL:", signedUrlError);
    throw signedUrlError;
  }

  return signedUrlData.signedUrl;
}
