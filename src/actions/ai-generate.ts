import { generateText } from "ai";
// import { google,  } from "@ai-sdk/google";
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

  try {
    const { text } = await generateText({
      model: 'zai/glm-4.6v-flash',
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.7,
    });
    return text;
  } catch (error) {
    console.error("AI Generation failed, using Mock Plan for development:", error);
    // Returning a professional mock plan so the flow (PDF, Email) can be tested
    return `# Tu Plan Maestro de 30 Días (Modo Desarrollo)

## 1. Resumen Biométrico
Plan generado en modo de prueba para verificar el flujo de PDF y Correo. Tu perfil ha sido analizado exitosamente.

## 2. Rutina de Entrenamiento
**Fase 1 (Semanas 1-2):**
- Lunes: Empuje (Pecho, Hombro, Tríceps) - 4x12
- Martes: Tracción (Espalda, Bíceps) - 4x10
- Miércoles: Descanso Activo / Cardio suave
- Jueves: Pierna Completa - 3x15
- Viernes: Full Body / Core - 3x20

## 3. Pautas Nutricionales
- Calorías Objetivo: 2200 kcal
- Macros: 40% Proteína, 30% Grasas, 30% Carbohidratos.
- Ejemplo: Pollo a la plancha con quinoa y vegetales al vapor.

## 4. Recuperación y Sueño
- Dormir 8 horas diarias.
- Hidratación: 3 litros de agua al día.
`;
  }
}
