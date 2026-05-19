import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  renderToStream,
  Image,
  Svg,
  Defs,
  LinearGradient,
  Stop,
  Rect,
} from "@react-pdf/renderer";
import { createAdminClient } from "@/infrastructure/supabase/admin";

// ─────────────────────────────────────────────────────────────
// COLORS & DESIGN TOKENS
// ─────────────────────────────────────────────────────────────
const C = {
  black: "#070b14",
  darkBg: "#0d1117",
  cardDark: "#161d2b",
  cardMid: "#1c2535",
  borderDark: "#1e2d40",
  green: "#34d399",
  greenDark: "#059669",
  greenLight: "#6ee7b7",
  orange: "#f97316",
  orangeLight: "#fdba74",
  blue: "#60a5fa",
  blueDark: "#1d4ed8",
  purple: "#a78bfa",
  purpleDark: "#7c3aed",
  white: "#ffffff",
  offWhite: "#f1f5f9",
  muted: "#94a3b8",
  textBody: "#cbd5e1",
  textSub: "#64748b",
};

// ─────────────────────────────────────────────────────────────
// LOCALISED LABELS
// ─────────────────────────────────────────────────────────────
const PDF_LABELS = {
  es: {
    poweredBy: "POWERED BY AI",
    eyebrow: "⚡ PLAN PERSONALIZADO EXCLUSIVO",
    coverTitle1: "TU PLAN",
    coverTitleAccent: "MAESTRO",
    coverTitle2: "DE 30 DÍAS",
    coverSubtitle: "Entrenamiento · Nutrición · Recuperación",
    validUntil: "VÁLIDO HASTA:",
    aiCertified: "IA CERTIFICADA",
    pageHeaderSection: "CONTENIDO DEL PLAN",
    indexEyebrow: "LO QUE ENCONTRARÁS",
    indexHeading: "Tu Hoja de Ruta\nCompleta",
    indexSubtitles: [
      "Análisis biométrico completo",
      "Rutina semanal progresiva",
      "Macros y ejemplos de comidas",
      "Sueño, estrés y movilidad",
    ],
    stats: [
      { value: "30", label: "DÍAS DE PLAN" },
      { value: "4", label: "ÁREAS CLAVE" },
      { value: "100%", label: "PERSONALIZADO" },
      { value: "IA", label: "CERTIFICADO" },
    ],
    disclaimer: "Este plan ha sido creado específicamente para ti por la inteligencia artificial de AIFitTutor, entrenada con metodologías de entrenadores de élite, fisioterapeutas y nutricionistas deportivos. Consulta a tu médico antes de comenzar cualquier programa de ejercicio intenso.",
    sectionLabels: ["ANÁLISIS", "ENTRENAMIENTO", "NUTRICIÓN", "RECUPERACIÓN"],
    workoutTitle: "📅 Planificación Semanal",
    workoutDetails: "📋 Detalles y Progresión",
    footerLeft: "AIFitTutor · Plan Personal · Confidencial",
    backTitle: "Tu entrenador personal\nimpulsado por Inteligencia Artificial",
    copyright: "© 2026 AIFitTutor · Todos los derechos reservados · Documento confidencial y personal",
    dateLocale: "es-ES",
  },
  en: {
    poweredBy: "POWERED BY AI",
    eyebrow: "⚡ YOUR EXCLUSIVE PERSONALISED PLAN",
    coverTitle1: "YOUR MASTER",
    coverTitleAccent: "PLAN",
    coverTitle2: "30 DAYS",
    coverSubtitle: "Training · Nutrition · Recovery",
    validUntil: "VALID UNTIL:",
    aiCertified: "AI CERTIFIED",
    pageHeaderSection: "PLAN CONTENTS",
    indexEyebrow: "WHAT YOU WILL FIND",
    indexHeading: "Your Complete\nRoadmap",
    indexSubtitles: [
      "Full biometric analysis",
      "Progressive weekly routine",
      "Macros & meal examples",
      "Sleep, stress & mobility",
    ],
    stats: [
      { value: "30", label: "DAY PLAN" },
      { value: "4", label: "KEY AREAS" },
      { value: "100%", label: "PERSONALISED" },
      { value: "AI", label: "CERTIFIED" },
    ],
    disclaimer: "This plan was created specifically for you by AIFitTutor's artificial intelligence, trained on methodologies from elite coaches, physiotherapists, and sports nutritionists. Consult your doctor before starting any intense exercise program.",
    sectionLabels: ["ANALYSIS", "TRAINING", "NUTRITION", "RECOVERY"],
    workoutTitle: "📅 Weekly Schedule",
    workoutDetails: "📋 Details & Progression",
    footerLeft: "AIFitTutor · Personal Plan · Confidential",
    backTitle: "Your personal trainer\npowered by Artificial Intelligence",
    copyright: "© 2026 AIFitTutor · All rights reserved · Confidential and personal document",
    dateLocale: "en-GB",
  },
};

type PdfLabels = typeof PDF_LABELS.es;

// Section theme definitions
const SECTION_THEMES = [
  { color: C.blue, dark: C.blueDark, light: "#1e3a5f", label: "01" },
  { color: C.green, dark: C.greenDark, light: "#052e16", label: "02" },
  { color: C.orange, dark: "#9a3412", light: "#431407", label: "03" },
  { color: C.purple, dark: C.purpleDark, light: "#2e1065", label: "04" },
];

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // ── PAGES
  coverPage: {
    flexDirection: "column",
    backgroundColor: C.black,
    position: "relative",
    padding: 0,
  },
  contentPage: {
    flexDirection: "column",
    backgroundColor: C.darkBg,
    padding: 0,
  },

  // ── COVER
  coverOverlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
  },
  coverTopBand: {
    backgroundColor: "rgba(0,0,0,0.0)",
    paddingHorizontal: 36,
    paddingTop: 28,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 10,
  },
  coverLogo: {
    fontSize: 14,
    fontWeight: "bold",
    color: C.green,
    letterSpacing: 2,
  },
  coverLogoSub: {
    fontSize: 8,
    color: C.muted,
    letterSpacing: 3,
    marginTop: 1,
  },
  coverDate: {
    fontSize: 8,
    color: C.muted,
    letterSpacing: 1,
  },
  coverHeroArea: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 0,
  },
  coverHeroImage: {
    width: "100%",
    height: 500,
    objectFit: "cover",
  },
  coverGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 400,
  },
  coverTitleBlock: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 36,
    paddingBottom: 40,
  },
  coverEyebrow: {
    fontSize: 9,
    color: C.green,
    letterSpacing: 4,
    fontWeight: "bold",
    marginBottom: 8,
  },
  coverTitle: {
    fontSize: 46,
    fontWeight: "bold",
    color: C.white,
    lineHeight: 1.05,
    marginBottom: 14,
  },
  coverTitleAccent: {
    fontSize: 46,
    fontWeight: "bold",
    color: C.green,
    lineHeight: 1.05,
  },
  coverSubtitleBand: {
    backgroundColor: C.green,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  coverSubtitle: {
    fontSize: 11,
    color: C.black,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  coverDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginBottom: 16,
  },
  coverFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  coverFooterText: {
    fontSize: 8,
    color: C.muted,
  },
  coverBadge: {
    backgroundColor: "rgba(52,211,153,0.15)",
    borderWidth: 1,
    borderColor: C.green,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  coverBadgeText: {
    fontSize: 7,
    color: C.green,
    letterSpacing: 1,
    fontWeight: "bold",
  },

  // ── PAGE HEADER
  pageHeader: {
    paddingHorizontal: 36,
    paddingTop: 24,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: C.borderDark,
  },
  pageHeaderLogo: {
    fontSize: 10,
    color: C.green,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  pageHeaderTitle: {
    fontSize: 8,
    color: C.muted,
    letterSpacing: 1,
  },

  // ── SECTION HEADER BANNER
  sectionBanner: {
    paddingHorizontal: 36,
    paddingVertical: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  sectionNumber: {
    fontSize: 56,
    fontWeight: "bold",
    opacity: 0.25,
    lineHeight: 1,
  },
  sectionTitleGroup: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 8,
    letterSpacing: 3,
    fontWeight: "bold",
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: C.white,
    lineHeight: 1.2,
  },
  sectionAccentBar: {
    height: 3,
    width: 40,
    marginTop: 8,
    borderRadius: 2,
  },

  // ── CONTENT AREA
  contentArea: {
    flex: 1,
    paddingHorizontal: 36,
    paddingTop: 20,
    paddingBottom: 20,
  },

  // ── TEXT BLOCKS
  paragraph: {
    fontSize: 10,
    color: C.textBody,
    lineHeight: 1.7,
    marginBottom: 10,
  },
  highlightBox: {
    backgroundColor: C.cardMid,
    borderLeftWidth: 3,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    borderRadius: 2,
  },
  highlightText: {
    fontSize: 10,
    color: C.offWhite,
    lineHeight: 1.6,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 6,
    alignItems: "flex-start",
  },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 4,
    marginRight: 10,
    flexShrink: 0,
  },
  bulletText: {
    fontSize: 10,
    color: C.textBody,
    lineHeight: 1.6,
    flex: 1,
  },
  subheading: {
    fontSize: 12,
    fontWeight: "bold",
    color: C.offWhite,
    marginTop: 14,
    marginBottom: 6,
    letterSpacing: 0.3,
  },

  // ── TABLE
  table: {
    marginTop: 14,
    marginBottom: 14,
    borderRadius: 4,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
  },
  tableHeaderCell: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: "center",
  },
  tableHeaderText: {
    fontSize: 7,
    fontWeight: "bold",
    color: C.white,
    letterSpacing: 1,
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: C.borderDark,
  },
  tableCell: {
    flex: 1,
    paddingVertical: 7,
    paddingHorizontal: 5,
  },
  tableCellText: {
    fontSize: 8,
    color: C.textBody,
    lineHeight: 1.5,
    textAlign: "center",
  },
  tableRowAlt: {
    backgroundColor: C.cardMid,
  },

  // ── STAT CARDS (for cover page or index)
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: C.cardDark,
    borderWidth: 1,
    borderColor: C.borderDark,
    padding: 12,
    alignItems: "center",
    borderRadius: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: C.white,
    lineHeight: 1.2,
  },
  statLabel: {
    fontSize: 7,
    color: C.muted,
    letterSpacing: 1,
    marginTop: 3,
    textAlign: "center",
  },

  // ── INDEX PAGE
  indexGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 20,
    paddingHorizontal: 36,
  },
  indexCard: {
    width: "47%",
    backgroundColor: C.cardDark,
    borderWidth: 1,
    borderColor: C.borderDark,
    padding: 18,
    borderRadius: 4,
  },
  indexCardNum: {
    fontSize: 28,
    fontWeight: "bold",
    opacity: 0.3,
    lineHeight: 1,
    marginBottom: 6,
  },
  indexCardTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: C.white,
    lineHeight: 1.3,
    marginBottom: 4,
  },
  indexCardSub: {
    fontSize: 8,
    color: C.muted,
  },

  // ── FOOTER
  pageFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 36,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: C.borderDark,
  },
  footerText: {
    fontSize: 7,
    color: C.textSub,
  },
  footerPageNum: {
    fontSize: 7,
    color: C.green,
    fontWeight: "bold",
  },
});

// ─────────────────────────────────────────────────────────────
// PARSER
// ─────────────────────────────────────────────────────────────
interface PlanSection {
  title: string;
  content: string;
  lines: string[];
}

function parsePlanText(planText: string): PlanSection[] {
  const sections: PlanSection[] = [];

  // Split by ## or numbered headings like "1." "2." at start of line
  const raw = planText
    .replace(/\*\*(.*?)\*\*/g, "$1") // strip markdown bold
    .replace(/\*(.*?)\*/g, "$1")     // strip italic
    .replace(/#{1,3}\s/g, "## ");    // normalise headings

  const parts = raw.split(/^##\s+/m).filter(Boolean);

  for (const part of parts) {
    const [titleLine, ...rest] = part.split("\n");
    const title = titleLine.trim().replace(/^\d+\.\s*/, "");
    const content = rest.join("\n").trim();
    if (!title) continue;
    const lines = content
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    sections.push({ title, content, lines });
  }

  // Fallback: split by numbered lines if no ## found
  if (sections.length === 0) {
    const numbered = planText.split(/\n(?=\d+\.)/);
    for (const part of numbered) {
      const [titleLine, ...rest] = part.split("\n");
      const title = titleLine.trim();
      const content = rest.join("\n").trim();
      if (!title) continue;
      const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
      sections.push({ title, content, lines });
    }
  }

  return sections.slice(0, 4); // max 4 main sections
}

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function detectWorkoutTable(lines: string[]): { days: string[]; exercises: string[][] } | null {
  const dayNames = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo",
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const dayLines: Record<string, string[]> = {};
  let currentDay = "";

  for (const line of lines) {
    const matched = dayNames.find((d) => line.startsWith(d) || line.includes(d + ":"));
    if (matched) {
      currentDay = matched;
      dayLines[currentDay] = [];
      const rest = line.replace(matched, "").replace(/^[:\-–\s]+/, "").trim();
      if (rest) dayLines[currentDay].push(rest);
    } else if (currentDay && line.startsWith("-")) {
      dayLines[currentDay].push(line.replace(/^-\s*/, ""));
    }
  }

  const days = Object.keys(dayLines);
  if (days.length < 3) return null;

  const maxItems = Math.max(...days.map((d) => dayLines[d].length));
  const exercises: string[][] = Array.from({ length: maxItems }, (_, i) =>
    days.map((d) => dayLines[d][i] ?? "")
  );

  return { days: days.slice(0, 6), exercises };
}

function renderBullets(lines: string[], color: string) {
  return lines.slice(0, 20).map((line, i) => {
    if (line.startsWith("-") || line.startsWith("•")) {
      const txt = line.replace(/^[-•]\s*/, "");
      return (
        <View key={i} style={styles.bulletRow}>
          <View style={[styles.bulletDot, { backgroundColor: color }]} />
          <Text style={styles.bulletText}>{txt}</Text>
        </View>
      );
    }
    if (line.match(/^(Fase|Phase|Semana|Week|Objetivo|Goal|Note)/i)) {
      return <Text key={i} style={styles.subheading}>{line}</Text>;
    }
    return (
      <View key={i} style={[styles.highlightBox, { borderLeftColor: color }]}>
        <Text style={styles.highlightText}>{line}</Text>
      </View>
    );
  });
}

// ─────────────────────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────────────────────
function PageFooter({ page, total, labels }: { page: number; total: number; labels: PdfLabels }) {
  return (
    <View style={styles.pageFooter}>
      <Text style={styles.footerText}>{labels.footerLeft}</Text>
      <Text style={styles.footerPageNum}>{page} / {total}</Text>
    </View>
  );
}

function PageHeader({ sectionName }: { sectionName: string }) {
  return (
    <View style={styles.pageHeader}>
      <Text style={styles.pageHeaderLogo}>AIFITTUTOR</Text>
      <Text style={styles.pageHeaderTitle}>{sectionName.toUpperCase()}</Text>
    </View>
  );
}

function CoverPage({ labels }: { labels: PdfLabels }) {
  const today = new Date();
  const dateStr = today.toLocaleDateString(labels.dateLocale, {
    day: "2-digit", month: "long", year: "numeric",
  });
  const expiry = new Date(today);
  expiry.setDate(expiry.getDate() + 30);
  const expiryStr = expiry.toLocaleDateString(labels.dateLocale, {
    day: "2-digit", month: "long", year: "numeric",
  });

  return (
    <Page size="A4" style={styles.coverPage}>
      {/* Athlete hero image */}
      <Image
        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&q=95"
        style={{
          position: "absolute",
          top: 0, left: 0,
          width: "100%",
          height: "99.9%",
          objectFit: "cover",
        }}
      />

      {/* Dark gradient overlay from bottom using SVG */}
      <Svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
        <Defs>
          <LinearGradient id="coverGrad" x1="0" y1="0.35" x2="0" y2="1">
            <Stop offset="0" stopColor={C.black} stopOpacity={0} />
            <Stop offset="0.7" stopColor={C.black} stopOpacity={0.6} />
            <Stop offset="1" stopColor={C.black} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        {/* Semi-transparent overall overlay */}
        <Rect x="0" y="0" width="100%" height="100%" fill={C.black} fillOpacity={0.55} />
        {/* Bottom gradient */}
        <Rect x="0" y="35%" width="100%" height="65%" fill="url(#coverGrad)" />
      </Svg>

      {/* Top nav bar */}
      <View style={styles.coverTopBand}>
        <View>
          <Text style={styles.coverLogo}>AIFITTUTOR</Text>
          <Text style={styles.coverLogoSub}>{labels.poweredBy}</Text>
        </View>
        <Text style={styles.coverDate}>{dateStr}</Text>
      </View>

      {/* Title block at the bottom */}
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <View style={styles.coverTitleBlock}>
          <Text style={styles.coverEyebrow}>{labels.eyebrow}</Text>

          <Text style={styles.coverTitle}>
            {labels.coverTitle1}{"\n"}
            <Text style={styles.coverTitleAccent}>{labels.coverTitleAccent}</Text>
            {"\n"}{labels.coverTitle2}
          </Text>

          <View style={styles.coverSubtitleBand}>
            <Text style={styles.coverSubtitle}>
              {labels.coverSubtitle}
            </Text>
          </View>

          <View style={styles.coverDivider} />

          <View style={styles.coverFooter}>
            <Text style={styles.coverFooterText}>
              {labels.validUntil} {expiryStr}
            </Text>
            <View style={styles.coverBadge}>
              <Text style={styles.coverBadgeText}>{labels.aiCertified}</Text>
            </View>
          </View>
        </View>
      </View>
    </Page>
  );
}

function IndexPage({ sections, labels }: { sections: PlanSection[]; labels: PdfLabels }) {

  return (
    <Page size="A4" style={styles.contentPage}>
      <PageHeader sectionName={labels.pageHeaderSection} />

      {/* Hero heading */}
      <View style={{ paddingHorizontal: 36, paddingTop: 28, paddingBottom: 8 }}>
        <Text style={{ fontSize: 8, color: C.green, letterSpacing: 3, fontWeight: "bold", marginBottom: 6 }}>
          {labels.indexEyebrow}
        </Text>
        <Text style={{ fontSize: 26, fontWeight: "bold", color: C.white, lineHeight: 1.2 }}>
          {labels.indexHeading}
        </Text>
        <View style={{ height: 3, width: 50, backgroundColor: C.green, marginTop: 10 }} />
      </View>

      {/* Section cards */}
      <View style={styles.indexGrid}>
        {sections.slice(0, 4).map((sec, i) => {
          const theme = SECTION_THEMES[i] ?? SECTION_THEMES[0];
          return (
            <View key={i} style={[styles.indexCard, { borderTopWidth: 3, borderTopColor: theme.color }]}>
              <Text style={[styles.indexCardNum, { color: theme.color }]}>{String(i + 1).padStart(2, "0")}</Text>
              <Text style={styles.indexCardTitle}>{sec.title}</Text>
              <Text style={styles.indexCardSub}>{labels.indexSubtitles[i] ?? ""}</Text>
            </View>
          );
        })}
      </View>

      {/* Stats row */}
      <View style={[styles.statsRow, { paddingHorizontal: 36, marginTop: 20 }]}>
        {labels.stats.map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={[styles.statValue, { color: i === 0 ? C.green : i === 2 ? C.orange : C.white }]}>
              {s.value}
            </Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Disclaimer */}
      <View style={{ paddingHorizontal: 36, marginTop: 16 }}>
        <View style={[styles.highlightBox, { borderLeftColor: C.green, backgroundColor: "rgba(52,211,153,0.07)" }]}>
          <Text style={{ fontSize: 9, color: C.muted, lineHeight: 1.6 }}>
            {labels.disclaimer}
          </Text>
        </View>
      </View>

      <View style={{ flex: 1 }} />
      <PageFooter page={2} total={6} labels={labels} />
    </Page>
  );
}

function SectionPage({
  section,
  sectionIndex,
  pageNum,
  totalPages,
  labels,
}: {
  section: PlanSection;
  sectionIndex: number;
  pageNum: number;
  totalPages: number;
  labels: PdfLabels;
}) {
  const theme = SECTION_THEMES[sectionIndex] ?? SECTION_THEMES[0];
  const workout = sectionIndex === 1 ? detectWorkoutTable(section.lines) : null;

  return (
    <Page size="A4" style={styles.contentPage}>
      <PageHeader sectionName={section.title} />

      {/* Section banner */}
      <View style={[styles.sectionBanner, { backgroundColor: theme.light }]}>
        <Text style={[styles.sectionNumber, { color: theme.color }]}>{theme.label}</Text>
        <View style={styles.sectionTitleGroup}>
          <Text style={[styles.sectionLabel, { color: theme.color }]}>
            {labels.sectionLabels[sectionIndex] ?? "SECTION"}
          </Text>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={[styles.sectionAccentBar, { backgroundColor: theme.color }]} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.contentArea}>
        {workout ? (
          <>
            {/* Workout table */}
            <Text style={[styles.subheading, { color: theme.color, marginBottom: 12 }]}>
              {labels.workoutTitle}
            </Text>
            <View style={styles.table}>
              <View style={[styles.tableHeader, { backgroundColor: theme.dark }]}>
                {workout.days.map((day, i) => (
                  <View key={i} style={styles.tableHeaderCell}>
                    <Text style={styles.tableHeaderText}>{day.substring(0, 3).toUpperCase()}</Text>
                  </View>
                ))}
              </View>
              {workout.exercises.map((row, ri) => (
                <View key={ri} style={[styles.tableRow, ri % 2 === 1 ? styles.tableRowAlt : {}]}>
                  {row.map((cell, ci) => (
                    <View key={ci} style={styles.tableCell}>
                      <Text style={styles.tableCellText}>{cell}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
            {/* Remaining content after table */}
            <Text style={[styles.subheading, { color: theme.color, marginTop: 8 }]}>
              {labels.workoutDetails}
            </Text>
            {renderBullets(section.lines, theme.color)}
          </>
        ) : (
          renderBullets(section.lines, theme.color)
        )}
      </View>

      <PageFooter page={pageNum} total={totalPages} labels={labels} />
    </Page>
  );
}

function BackCoverPage({ labels }: { labels: PdfLabels }) {
  return (
    <Page size="A4" style={[styles.contentPage, { justifyContent: "center", alignItems: "center" }]}>
      <Image
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
        style={{
          position: "absolute", top: 0, left: 0,
          width: "100%", height: "99.9%",
          objectFit: "cover", opacity: 0.15,
        }}
      />
      <View style={{ alignItems: "center", paddingHorizontal: 60 }}>
        <Text style={{ fontSize: 36, fontWeight: "bold", color: C.green, letterSpacing: 4, marginBottom: 10 }}>
          AIFITTUTOR
        </Text>
        <View style={{ height: 2, width: 80, backgroundColor: C.green, marginBottom: 20 }} />
        <Text style={{ fontSize: 14, color: C.offWhite, textAlign: "center", lineHeight: 1.6, marginBottom: 24 }}>
          {labels.backTitle}
        </Text>
        <View style={[styles.coverSubtitleBand, { alignSelf: "center" }]}>
          <Text style={styles.coverSubtitle}>🚀 aifittutor.com</Text>
        </View>
      </View>
      <Text style={[styles.footerText, { position: "absolute", bottom: 24 }]}>
        {labels.copyright}
      </Text>
    </Page>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN DOCUMENT
// ─────────────────────────────────────────────────────────────
const FitnessPlanPDF = ({ planText, locale }: { planText: string; locale: string }) => {
  const sections = parsePlanText(planText);
  const totalPages = sections.length + 3;
  const labels: PdfLabels = PDF_LABELS[locale === "en" ? "en" : "es"];

  return (
    <Document
      title={locale === "en" ? "Your Master Plan AIFitTutor" : "Tu Plan Maestro AIFitTutor"}
      author="AIFitTutor"
      subject={locale === "en" ? "Personalised 30-Day Fitness Plan" : "Plan de Fitness Personalizado 30 Días"}
      keywords={locale === "en" ? "fitness, training, nutrition, personalised plan" : "fitness, entrenamiento, nutrición, plan personalizado"}
    >
      {/* 1. Cover */}
      <CoverPage labels={labels} />

      {/* 2. Index */}
      <IndexPage sections={sections} labels={labels} />

      {/* 3. Content sections */}
      {sections.map((sec, i) => (
        <SectionPage
          key={i}
          section={sec}
          sectionIndex={i}
          pageNum={i + 3}
          totalPages={totalPages}
          labels={labels}
        />
      ))}

      {/* 4. Back cover */}
      <BackCoverPage labels={labels} />
    </Document>
  );
};

// ─────────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────────
export async function generateAndUploadPDF(planText: string, userId: string, locale: string = "es") {
  const stream = await renderToStream(<FitnessPlanPDF planText={planText} locale={locale} />);

  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const pdfBuffer = Buffer.concat(chunks);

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

  const { data: signedUrlData, error: signedUrlError } = await supabase.storage
    .from("fitness_plans")
    .createSignedUrl(fileName, 86400);

  if (signedUrlError) {
    console.error("Error generating signed URL:", signedUrlError);
    throw signedUrlError;
  }

  return signedUrlData.signedUrl;
}
