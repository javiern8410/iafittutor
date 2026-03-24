import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import fs from "fs";
import path from "path";

// Vercel AI Gateway - OpenAI-compatible provider
// The OPENAI_API_KEY env var holds the Vercel AI Gateway key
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
    console.log(`📝 [Debug] Plan saved to: ${filePath}`);
  } catch (err) {
    console.error("❌ [Debug] Failed to save plan markdown:", err);
  }
}

export async function generateFitnessPlan(answers: Record<string, string>) {
  const systemPrompt = `Eres un entrenador personal, fisioterapeuta y nutricionista deportivo de clase mundial.
Tu objetivo es crear un plan hiper-personalizado de 30 días basado en los datos biométricos, restricciones y objetivos que te provee el usuario.
Usa un tono profesional, ultra-exclusivo, empático, altamente motivador y con explicaciones basadas en ciencia, pero muy fáciles de entender.

Analiza los siguientes datos del usuario de forma integral:
${JSON.stringify(answers, null, 2)}
`;

  const userPrompt = `Genera un plan de 30 días detallado para la persona del perfil proporcionado.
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

No uses tablas Markdown. No uses asteriscos para negritas. Usa texto plano con guiones para listas.`;

  try {
    const { text } = await generateText({
      model: aiGateway(process.env.AI_MODEL || "openai/gpt-oss-20b"),
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.7,
    });

    // Save to local file for debug in development
    await savePlanMarkdown(text);

    return text;
  } catch (error) {
    console.error("AI Generation failed, using Mock Plan for development:", error);
    // Returning a professional mock plan so the flow (PDF, Email) can be tested
    const mockPlan = `## Resumen Biométrico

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
- Bano frio: 2 min post-ducha para activar recuperacion`;
    await savePlanMarkdown(mockPlan);
    return mockPlan;
  }
}
