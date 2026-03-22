import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

export async function generateFitnessPlan(answers: Record<string, string>) {
  const systemPrompt = `Eres un entrenador personal, fisioterapeuta y nutricionista deportivo de clase mundial.
Tu objetivo es crear un plan hiper-personalizado de 30 días basado en los datos biométricos, restricciones y objetivos que te provee el usuario.
Usa un tono profesional, ultra-exclusivo, empático, altamente motivador y con explicaciones basadas en ciencia, pero muy fáciles de entender.

Analiza los siguientes datos del usuario de forma integral:
${JSON.stringify(answers, null, 2)}
`;

  const userPrompt = `Genera un plan de 30 días detallado para la persona del perfil proporcionado.
El documento final debe incluir:
1. Resumen Biométrico y Análisis de la situación inicial.
2. Rutina de entrenamiento semanal progresiva detallada por fases (Fase 1: Semana 1-2, Fase 2: Semana 3-4), incluyendo días de descanso, series, repeticiones y tiempos bajo tensión según sus restricciones.
3. Pautas nutricionales (cálculo de calorías aproximadas, desglose de macronutrientes, y 3 ejemplos de comidas adaptadas a sus preferencias).
4. Protocolo de recuperación activa, manejo de estrés y optimización del sueño.

Asegúrate de no usar formatos Markdown imposibles de leer en PDF. Estructura bien las secciones.`;

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: systemPrompt,
    prompt: userPrompt,
    // Add custom advanced parameters, e.g.
    temperature: 0.7,
  });

  return text;
}
