export type QuestionType = "text" | "number" | "select" | "radio" | "multi-select" | "textarea" | "info";

export interface QuestionOption {
  label: string;
  value: string;
}

export interface WizardQuestion {
  id: string;
  title: string;
  description?: string;
  type: QuestionType;
  options?: QuestionOption[];
  placeholder?: string;
  required?: boolean;
  image?: string;
}

export const wizardQuestions: WizardQuestion[] = [
  {
    id: "genero",
    title: "¿Cuál es tu sexo biológico?",
    description: "Utilizamos esto para cálculos precisos del metabolismo basal (BMR).",
    type: "radio",
    options: [
      { label: "Masculino", value: "masculino" },
      { label: "Femenino", value: "femenino" },
    ],
    required: true,
    image: "/images/image_b00kozb00kozb00k.webp",
  },
  {
    id: "edad",
    title: "¿Qué edad tienes?",
    type: "number",
    placeholder: "Ej: 28",
    required: true,
  },
  {
    id: "altura",
    title: "¿Cuál es tu altura en centímetros?",
    type: "number",
    placeholder: "Ej: 175",
    required: true,
  },
  {
    id: "peso_actual",
    title: "¿Cuál es tu peso actual en kg?",
    type: "number",
    placeholder: "Ej: 75",
    required: true,
  },
  {
    id: "peso_objetivo",
    title: "¿Cuál es tu peso objetivo en kg?",
    type: "number",
    placeholder: "Ej: 70",
    required: true,
  },
  {
    id: "info_bmi",
    title: "Análisis Inicial",
    description: "Calculando tu Índice de Masa Corporal (IMC) y metabolismo basal ideal basado en tus datos...",
    type: "info",
    image: "/images/wizard/wizard_bmi_data_1774188481856.png",
  },
  {
    id: "tipo_cuerpo",
    title: "¿Cómo describirías tu tipo de cuerpo actual?",
    type: "radio",
    options: [
      { label: "Ectomorfo (Delgado, dificultad para ganar músculo/grasa)", value: "ectomorfo" },
      { label: "Mesomorfo (Atlético, gana músculo/grasa moderadamente)", value: "mesomorfo" },
      { label: "Endomorfo (Contextura ancha, facilidad para ganar peso)", value: "endomorfo" },
    ],
    required: true,
  },
  {
    id: "objetivo_principal",
    title: "¿Cuál es tu objetivo principal?",
    type: "radio",
    options: [
      { label: "Pérdida de grasa extrema", value: "perdida_grasa" },
      { label: "Aumento de masa muscular", value: "aumento_muscular" },
      { label: "Recomposición (Perder grasa y ganar músculo)", value: "recomposicion" },
      { label: "Rendimiento y resistencia física", value: "rendimiento" },
    ],
    required: true,
    image: "/images/image_ls8um3ls8um3ls8u.webp",
  },
  {
    id: "nivel_experiencia",
    title: "¿Cuál es tu nivel de experiencia entrenando?",
    type: "radio",
    options: [
      { label: "Principiante absoluto (0-6 meses)", value: "principiante" },
      { label: "Intermedio (6 meses - 2 años)", value: "intermedio" },
      { label: "Avanzado (+2 años entrenando constante)", value: "avanzado" },
    ],
    required: true,
  },
  {
    id: "dias_entrenamiento",
    title: "¿Cuántos días a la semana puedes entrenar de forma realista?",
    type: "radio",
    options: [
      { label: "2-3 días", value: "2_3" },
      { label: "4 días", value: "4" },
      { label: "5 días", value: "5" },
      { label: "6-7 días", value: "6_7" },
    ],
    required: true,
  },
  {
    id: "tiempo_sesion",
    title: "¿Cuánto tiempo puedes dedicar a cada sesión de entrenamiento?",
    type: "radio",
    options: [
      { label: "30-45 minutos rápidos", value: "30_45" },
      { label: "45-60 minutos estándar", value: "45_60" },
      { label: "60-90 minutos dedicados", value: "60_90" },
    ],
    required: true,
  },
  {
    id: "lugar_entrenamiento",
    title: "¿Dónde planeas entrenar principalmente?",
    type: "radio",
    options: [
      { label: "Gimnasio completamente equipado", value: "gimnasio" },
      { label: "Casa (con algunas mancuernas/bandas)", value: "casa_equipo" },
      { label: "Casa (solo peso corporal)", value: "casa_sin_equipo" },
      { label: "Parque / Calistenia al aire libre", value: "parque" },
    ],
    required: true,
  },
  {
    id: "lesiones",
    title: "¿Tienes alguna lesión importante o limitación física?",
    type: "textarea",
    placeholder: "Ej: Cirugía de menisco en 2021, hernia discal leve, o 'Ninguna'.",
    required: true,
  },
  {
    id: "enfermedades",
    title: "¿Padeces alguna enfermedad crónica o condición médica?",
    type: "textarea",
    placeholder: "Ej: Asma, Hipertensión, Diabetes, o 'Ninguna'.",
    required: true,
    image: "/images/image_xtb25jxtb25jxtb2.webp",
  },
  {
    id: "condicion_cardio",
    title: "¿Cómo describirías tu condición cardiovascular actual?",
    type: "radio",
    options: [
      { label: "Baja (Me canso rápido al subir escaleras)", value: "baja" },
      { label: "Media (Puedo trotar suave 15 min sin problema)", value: "media" },
      { label: "Alta (Hago cardio intenso/corro regularmente)", value: "alta" },
    ],
    required: true,
  },
  {
    id: "info_fitness",
    title: "Perfil Deportivo",
    description: "Hemos analizado tu experiencia y condición para adaptar el volumen e intensidad de tu plan. Estás a un paso de comenzar.",
    type: "info",
    image: "/images/wizard/wizard_motivation_1774188512977.png",
  },
  {
    id: "horas_sueno",
    title: "¿Cuántas horas duermes en promedio cada noche?",
    type: "radio",
    options: [
      { label: "Menos de 6 horas", value: "menos_6" },
      { label: "6 a 7 horas", value: "6_7" },
      { label: "7 a 8 horas", value: "7_8" },
      { label: "Más de 8 horas", value: "mas_8" },
    ],
    required: true,
  },
  {
    id: "nivel_estres",
    title: "¿Cuál es tu nivel de estrés diario?",
    description: "El estrés y el cortisol afectan la pérdida de grasa y recuperación.",
    type: "radio",
    options: [
      { label: "Bajo (Tranquilo)", value: "bajo" },
      { label: "Medio (Estrés laboral/diario normal)", value: "medio" },
      { label: "Alto (Ansiedad, presión constante)", value: "alto" },
    ],
    required: true,
  },
  {
    id: "tipo_dieta",
    title: "¿Sigues algún tipo de dieta o patrón alimenticio particular?",
    type: "select",
    options: [
      { label: "Ninguna en particular (Omnívoro flexible)", value: "ninguna" },
      { label: "Vegetariana", value: "vegetariana" },
      { label: "Vegana", value: "vegana" },
      { label: "Keto / Cetogénica", value: "keto" },
      { label: "Ayuno Intermitente", value: "ayuno" },
    ],
    required: true,
  },
  {
    id: "alimentos_preferidos",
    title: "Menciona 3 alimentos o comidas que amas y no quieres dejar.",
    type: "textarea",
    placeholder: "Nuestra IA intentará incluirlos en tu balance calórico. Ej: Pizza, chocolate oscuro, hamburguesas.",
    required: true,
  },
  {
    id: "alergias",
    title: "¿Tienes alergias o intolerancias alimentarias?",
    type: "textarea",
    placeholder: "Ej: Intolerancia a la lactosa, celiaquía infantil, alergia al maní, o 'Ninguna'.",
    required: true,
  },
  {
    id: "consumo_agua",
    title: "¿Cuánta agua bebes al día en promedio?",
    type: "radio",
    options: [
      { label: "Menos de 1 Litro", value: "menos_1" },
      { label: "De 1 a 2 Litros", value: "1_2" },
      { label: "De 2 a 3 Litros", value: "2_3" },
      { label: "Más de 3 Litros", value: "mas_3" },
    ],
    required: true,
  },
  {
    id: "info_water",
    title: "El Poder de la Hidratación",
    description: "Una hidratación consistente es esencial para un metabolismo eficiente y vitalidad real.",
    type: "info",
    image: "/images/wizard/wizard_hydration_1774188527230.png",
  },
  {
    id: "actividad_diaria",
    title: "¿Cómo es tu actividad física laboral o diaria (fuera del ejercicio)?",
    type: "radio",
    options: [
      { label: "Sedentaria (Trabajo de oficina, sentado gran parte del día)", value: "sedentaria" },
      { label: "Mínimamente activa (Caminar de vez en cuando, maestro, ventas)", value: "ligera" },
      { label: "Muy activa (Trabajo físico, construcción, mesero, cargas pesos)", value: "activa" },
    ],
    required: true,
  },
  {
    id: "consumo_alcohol",
    title: "¿Con qué frecuencia consumes alcohol (cervezas, vino, licores)?",
    type: "radio",
    options: [
      { label: "Nunca", value: "nunca" },
      { label: "Ocasional (1-2 veces al mes)", value: "ocasional" },
      { label: "Moderado (Cada fin de semana)", value: "moderado" },
      { label: "Frecuente (Varios días a la semana)", value: "frecuente" },
    ],
    required: true,
  },
  {
    id: "area_priorizar",
    title: "¿Qué parte de tu cuerpo te gustaría mejorar prioritariamente?",
    type: "radio",
    options: [
      { label: "Tren superior (Pecho, Espalda, Brazos, Hombros)", value: "superior" },
      { label: "Tren inferior (Piernas, Glúteos, Pantorrillas)", value: "inferior" },
      { label: "Core y abdomen firme", value: "core" },
      { label: "Proporción y tonificación general (Cuerpo completo)", value: "general" },
    ],
    required: true,
  },
  {
    id: "flexibilidad",
    title: "¿Cómo valorarías tu flexibilidad y movilidad general?",
    type: "radio",
    options: [
      { label: "Muy mala (Rígido, toco mis rodillas)", value: "mala" },
      { label: "Regular (Puedo hacer movimientos normales limitados)", value: "regular" },
      { label: "Buena (Deportista, hago yoga/estiramientos)", value: "buena" },
    ],
    required: true,
  },
  {
    id: "motivacion",
    title: "Por último, ¿Cuál es tu motivación REAL y PROFUNDA para iniciar esto hoy?",
    type: "textarea",
    placeholder: "Ej: Quiero mirarme al espejo y sentirme orgulloso, mi salud está empeorando, voy a casarme en 6 meses...",
    required: true,
  },
];
