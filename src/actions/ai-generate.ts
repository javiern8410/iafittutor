import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import * as Sentry from "@sentry/nextjs";
import fs from "fs";
import path from "path";

const DEFAULT_MODEL = "openai/gpt-4o";

// Vercel AI Gateway - OpenAI-compatible provider
const aiGateway = createOpenAI({
  baseURL: "https://ai-gateway.vercel.sh/v1",
  apiKey: process.env.OPENAI_API_KEY,
});

async function savePlanMarkdown(text: string) {
  if (process.env.NODE_ENV !== "development") return;

  try {
    const debugDir = path.join(process.cwd(), "project_files", "debug");
    if (!fs.existsSync(debugDir)) {
      fs.mkdirSync(debugDir, { recursive: true });
    }
    const filePath = path.join(debugDir, "last-plan.md");
    fs.writeFileSync(filePath, text, "utf8");
  } catch (err) {
    console.error("[Debug] Failed to save plan markdown:", err);
  }
}

const PROMPTS: Record<string, { system: string; user: string; mock: string }> = {
  es: {
    system: `Eres un entrenador personal, fisioterapeuta y nutricionista deportivo de clase mundial.
Tu objetivo es crear un plan hiper-personalizado de 30 días basado en los datos biométricos, restricciones y objetivos que te provee el usuario.
Usa un tono profesional, ultra-exclusivo, empático, altamente motivador y con explicaciones basadas en ciencia, pero muy fáciles de entender.
IMPORTANTE: Debes escribir TODO el plan EXCLUSIVAMENTE en ESPAÑOL. No uses ninguna palabra en inglés.

Analiza los siguientes datos del usuario de forma integral:`,

    user: `Genera un plan de 30 días detallado para la persona del perfil proporcionado.
Usa EXACTAMENTE el siguiente formato de secciones con encabezados ## para que el documento se estructure visualmente:

## Resumen Biométrico
Incluye: IMC, metabolismo basal, análisis de la situación inicial, puntos fuertes y áreas de mejora. Sé específico con los datos.

## Rutina de Entrenamiento
Incluye la planificación semanal así: comienza cada día con el nombre del día (Lunes, Martes, etc.) seguido de dos puntos y los ejercicios en forma de lista con guiones. Ejemplo:
Lunes: Empuje completo
- Press banca 4x10
- ...
Incluye Fase 1 (Semana 1-2) y Fase 2 (Semana 3-4), series, repeticiones y tiempos de descanso.

## Pautas Nutricionales
Incluye: calorías objetivo, desglose de macronutrientes, hidratación y 3 ejemplos de comidas del día adaptadas a sus preferencias alimentarias.

## Recuperación y Bienestar
Incluye: protocolo de sueño, manejo del estrés, movilidad activa, y consejos de suplementación si aplica.

No uses tablas Markdown. No uses asteriscos para negritas. Usa texto plano con guiones para listas.`,

    mock: `## Resumen Biométrico

Plan generado en modo de prueba para verificar el flujo de PDF y correo. Tu perfil ha sido analizado exitosamente.
- IMC estimado: 24.5 (Normopeso)
- Metabolismo basal: 1.850 kcal/día
- Nivel de actividad: Moderado
- Objetivo principal: Mejora de composición corporal
- Restricciones detectadas: Ninguna
- Punto fuerte: Constancia y motivación alta
- Area de mejora: Fuerza del tren inferior

## Rutina de Entrenamiento

Fase 1 (Semanas 1-2):
- Objetivo: Adaptación neuromuscular y técnica base
Lunes: Empuje completo
- Press banca inclinado 4x12
- Press militar mancuernas 3x15
- Fondos entre bancos 3x15
- Elevaciones laterales 3x15
Martes: Traccion completa
- Dominadas asistidas 4x10
- Remo con barra 4x12
- Curl biceps 3x12
Miercoles: Descanso activo
- Caminata 30 min o yoga
Jueves: Pierna completa
- Sentadilla libre 4x15
- Prensa de pierna 3x15
- Zancadas 3x12
Viernes: Full Body y Core
- Burpees 3x10
- Plancha 3x45s
- Mountain climbers 3x20
Sabado: Cardio moderado
- LISS 40 min bicicleta o eliptica
Domingo: Descanso total

## Pautas Nutricionales

- Calorias objetivo: 2.200 kcal/dia
- Proteinas: 40% (220g aprox)
- Carbohidratos: 35% (192g aprox)
- Grasas saludables: 25% (61g aprox)
- Hidratacion minima: 3 litros de agua al dia
Ejemplo comida 1 (Desayuno):
- Avena con platano, proteina en polvo y frutos secos
Ejemplo comida 2 (Almuerzo):
- Pechuga de pollo 180g, arroz integral 150g, brocoli al vapor
Ejemplo comida 3 (Cena):
- Salmon al horno 160g, batata asada, ensalada verde

## Recuperacion y Bienestar

- Sueno: 7-9 horas en oscuridad total
- Rutina pre-sueno: sin pantallas 1h antes, meditacion 10 min
- Manejo del estres: respiracion diafragmatica 2x dia
- Movilidad activa: foam roller 10 min post-entreno
- Suplementacion opcional: creatina monohidrato 3-5g/dia, vitamina D3 2000 UI
- Bano frio: 2 min post-ducha para activar recuperacion`,
  },

  en: {
    system: `You are a world-class personal trainer, physiotherapist, and sports nutritionist.
Your goal is to create a hyper-personalized 30-day plan based on the biometric data, restrictions, and goals provided by the user.
Use a professional, ultra-exclusive, empathetic, highly motivating tone with science-based explanations that are easy to understand.
IMPORTANT: You MUST write the ENTIRE plan EXCLUSIVELY in ENGLISH. Do not use any Spanish or other language.

Analyze the following user data comprehensively:`,

    user: `Generate a detailed 30-day plan for the person in the provided profile.
Use EXACTLY the following section format with ## headings to structure the document visually:

## Biometric Summary
Include: BMI, basal metabolism, initial situation analysis, strengths and areas for improvement. Be specific with data.

## Training Routine
Include weekly planning as follows: start each day with the day name (Monday, Tuesday, etc.) followed by a colon and exercises as a dash list. Example:
Monday: Full Push Day
- Incline bench press 4x10
- ...
Include Phase 1 (Week 1-2) and Phase 2 (Week 3-4), sets, reps, and rest times.

## Nutritional Guidelines
Include: target calories, macronutrient breakdown, hydration, and 3 daily meal examples adapted to food preferences.

## Recovery & Wellbeing
Include: sleep protocol, stress management, active mobility, and supplementation advice if applicable.

Do not use Markdown tables. Do not use asterisks for bold. Use plain text with dashes for lists.`,

    mock: `## Biometric Summary

Plan generated in test mode to verify PDF and email flow. Your profile has been successfully analyzed.
- Estimated BMI: 24.5 (Normal weight)
- Basal metabolism: 1,850 kcal/day
- Activity level: Moderate
- Main goal: Body composition improvement
- Detected restrictions: None
- Strength: Consistency and high motivation
- Area for improvement: Lower body strength

## Training Routine

Phase 1 (Weeks 1-2):
- Goal: Neuromuscular adaptation and base technique
Monday: Full Push Day
- Incline bench press 4x12
- Dumbbell overhead press 3x15
- Dips 3x15
- Lateral raises 3x15
Tuesday: Full Pull Day
- Assisted pull-ups 4x10
- Barbell row 4x12
- Bicep curl 3x12
Wednesday: Active rest
- 30 min walk or yoga
Thursday: Full Leg Day
- Back squat 4x15
- Leg press 3x15
- Lunges 3x12
Friday: Full Body & Core
- Burpees 3x10
- Plank 3x45s
- Mountain climbers 3x20
Saturday: Moderate cardio
- LISS 40 min bike or elliptical
Sunday: Full rest

## Nutritional Guidelines

- Target calories: 2,200 kcal/day
- Protein: 40% (approx. 220g)
- Carbohydrates: 35% (approx. 192g)
- Healthy fats: 25% (approx. 61g)
- Minimum hydration: 3 liters of water per day
Meal 1 example (Breakfast):
- Oatmeal with banana, protein powder and nuts
Meal 2 example (Lunch):
- Chicken breast 180g, brown rice 150g, steamed broccoli
Meal 3 example (Dinner):
- Baked salmon 160g, sweet potato, green salad

## Recovery & Wellbeing

- Sleep: 7-9 hours in total darkness
- Pre-sleep routine: no screens 1h before, 10 min meditation
- Stress management: diaphragmatic breathing 2x day
- Active mobility: foam roller 10 min post-workout
- Optional supplementation: creatine monohydrate 3-5g/day, Vitamin D3 2000 IU
- Cold shower: 2 min post-shower to activate recovery`,
  },
};

export async function generateFitnessPlan(
  answers: Record<string, string>,
  locale: string = "es"
) {
  // Resolve to a supported locale, default to Spanish
  const lang = locale === "en" ? "en" : "es";
  const prompts = PROMPTS[lang];

  const systemPrompt = `${prompts.system}\n${JSON.stringify(answers, null, 2)}\n`;
  const userPrompt = prompts.user;

  try {
    const { text } = await generateText({
      model: aiGateway(process.env.AI_MODEL || DEFAULT_MODEL),
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.7,
    });

    await savePlanMarkdown(text);
    return text;
  } catch (error) {
    Sentry.captureException(error, {
      tags: { action: "ai_generate_fitness_plan" },
      extra: { locale, hasAnswers: Object.keys(answers).length },
    });
    console.error("[AI] Generation failed:", error);
    throw new Error("La generación del plan por IA ha fallado. Inténtalo de nuevo más tarde.");
  }
}
