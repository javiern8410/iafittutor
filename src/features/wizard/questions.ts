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

export const getWizardQuestions = (t: (key: string) => string): WizardQuestion[] => [
  {
    id: "genero",
    title: t("genero.title"),
    description: t("genero.description"),
    type: "radio",
    options: [
      { label: t("genero.options.masculino"), value: "masculino" },
      { label: t("genero.options.femenino"), value: "femenino" },
    ],
    required: true,
    image: "/images/image_b00kozb00kozb00k.webp",
  },
  {
    id: "edad",
    title: t("edad.title"),
    type: "number",
    placeholder: t("edad.placeholder"),
    required: true,
  },
  {
    id: "altura",
    title: t("altura.title"),
    type: "number",
    placeholder: t("altura.placeholder"),
    required: true,
  },
  {
    id: "peso_actual",
    title: t("peso_actual.title"),
    type: "number",
    placeholder: t("peso_actual.placeholder"),
    required: true,
  },
  {
    id: "peso_objetivo",
    title: t("peso_objetivo.title"),
    type: "number",
    placeholder: t("peso_objetivo.placeholder"),
    required: true,
  },
  {
    id: "info_bmi",
    title: t("info_bmi.title"),
    description: t("info_bmi.description"),
    type: "info",
    image: "/images/wizard/wizard_bmi_data_1774188481856.png",
  },
  {
    id: "tipo_cuerpo",
    title: t("tipo_cuerpo.title"),
    type: "radio",
    options: [
      { label: t("tipo_cuerpo.options.ectomorfo"), value: "ectomorfo" },
      { label: t("tipo_cuerpo.options.mesomorfo"), value: "mesomorfo" },
      { label: t("tipo_cuerpo.options.endomorfo"), value: "endomorfo" },
    ],
    required: true,
  },
  {
    id: "objetivo_principal",
    title: t("objetivo_principal.title"),
    type: "radio",
    options: [
      { label: t("objetivo_principal.options.perdida_grasa"), value: "perdida_grasa" },
      { label: t("objetivo_principal.options.aumento_muscular"), value: "aumento_muscular" },
      { label: t("objetivo_principal.options.recomposicion"), value: "recomposicion" },
      { label: t("objetivo_principal.options.rendimiento"), value: "rendimiento" },
    ],
    required: true,
    image: "/images/image_ls8um3ls8um3ls8u.webp",
  },
  {
    id: "nivel_experiencia",
    title: t("nivel_experiencia.title"),
    type: "radio",
    options: [
      { label: t("nivel_experiencia.options.principiante"), value: "principiante" },
      { label: t("nivel_experiencia.options.intermedio"), value: "intermedio" },
      { label: t("nivel_experiencia.options.avanzado"), value: "avanzado" },
    ],
    required: true,
  },
  {
    id: "dias_entrenamiento",
    title: t("dias_entrenamiento.title"),
    type: "radio",
    options: [
      { label: t("dias_entrenamiento.options.2_3"), value: "2_3" },
      { label: t("dias_entrenamiento.options.4"), value: "4" },
      { label: t("dias_entrenamiento.options.5"), value: "5" },
      { label: t("dias_entrenamiento.options.6_7"), value: "6_7" },
    ],
    required: true,
  },
  {
    id: "tiempo_sesion",
    title: t("tiempo_sesion.title"),
    type: "radio",
    options: [
      { label: t("tiempo_sesion.options.30_45"), value: "30_45" },
      { label: t("tiempo_sesion.options.45_60"), value: "45_60" },
      { label: t("tiempo_sesion.options.60_90"), value: "60_90" },
    ],
    required: true,
  },
  {
    id: "lugar_entrenamiento",
    title: t("lugar_entrenamiento.title"),
    type: "radio",
    options: [
      { label: t("lugar_entrenamiento.options.gimnasio"), value: "gimnasio" },
      { label: t("lugar_entrenamiento.options.casa_equipo"), value: "casa_equipo" },
      { label: t("lugar_entrenamiento.options.casa_sin_equipo"), value: "casa_sin_equipo" },
      { label: t("lugar_entrenamiento.options.parque"), value: "parque" },
    ],
    required: true,
  },
  {
    id: "lesiones",
    title: t("lesiones.title"),
    type: "textarea",
    placeholder: t("lesiones.placeholder"),
    required: true,
  },
  {
    id: "enfermedades",
    title: t("enfermedades.title"),
    type: "textarea",
    placeholder: t("enfermedades.placeholder"),
    required: true,
    image: "/images/image_xtb25jxtb25jxtb2.webp",
  },
  {
    id: "condicion_cardio",
    title: t("condicion_cardio.title"),
    type: "radio",
    options: [
      { label: t("condicion_cardio.options.baja"), value: "baja" },
      { label: t("condicion_cardio.options.media"), value: "media" },
      { label: t("condicion_cardio.options.alta"), value: "alta" },
    ],
    required: true,
  },
  {
    id: "info_fitness",
    title: t("info_fitness.title"),
    description: t("info_fitness.description"),
    type: "info",
    image: "/images/wizard/wizard_motivation_1774188512977.png",
  },
  {
    id: "horas_sueno",
    title: t("horas_sueno.title"),
    type: "radio",
    options: [
      { label: t("horas_sueno.options.menos_6"), value: "menos_6" },
      { label: t("horas_sueno.options.6_7"), value: "6_7" },
      { label: t("horas_sueno.options.7_8"), value: "7_8" },
      { label: t("horas_sueno.options.mas_8"), value: "mas_8" },
    ],
    required: true,
  },
  {
    id: "nivel_estres",
    title: t("nivel_estres.title"),
    description: t("nivel_estres.description"),
    type: "radio",
    options: [
      { label: t("nivel_estres.options.bajo"), value: "bajo" },
      { label: t("nivel_estres.options.medio"), value: "medio" },
      { label: t("nivel_estres.options.alto"), value: "alto" },
    ],
    required: true,
  },
  {
    id: "tipo_dieta",
    title: t("tipo_dieta.title"),
    type: "select",
    options: [
      { label: t("tipo_dieta.options.ninguna"), value: "ninguna" },
      { label: t("tipo_dieta.options.vegetariana"), value: "vegetariana" },
      { label: t("tipo_dieta.options.vegana"), value: "vegana" },
      { label: t("tipo_dieta.options.keto"), value: "keto" },
      { label: t("tipo_dieta.options.ayuno"), value: "ayuno" },
    ],
    required: true,
  },
  {
    id: "alimentos_preferidos",
    title: t("alimentos_preferidos.title"),
    type: "textarea",
    placeholder: t("alimentos_preferidos.placeholder"),
    required: true,
  },
  {
    id: "alergias",
    title: t("alergias.title"),
    type: "textarea",
    placeholder: t("alergias.placeholder"),
    required: true,
  },
  {
    id: "consumo_agua",
    title: t("consumo_agua.title"),
    type: "radio",
    options: [
      { label: t("consumo_agua.options.menos_1"), value: "menos_1" },
      { label: t("consumo_agua.options.1_2"), value: "1_2" },
      { label: t("consumo_agua.options.2_3"), value: "2_3" },
      { label: t("consumo_agua.options.mas_3"), value: "mas_3" },
    ],
    required: true,
  },
  {
    id: "info_water",
    title: t("info_water.title"),
    description: t("info_water.description"),
    type: "info",
    image: "/images/wizard/wizard_hydration_1774188527230.png",
  },
  {
    id: "actividad_diaria",
    title: t("actividad_diaria.title"),
    type: "radio",
    options: [
      { label: t("actividad_diaria.options.sedentaria"), value: "sedentaria" },
      { label: t("actividad_diaria.options.ligera"), value: "ligera" },
      { label: t("actividad_diaria.options.activa"), value: "activa" },
    ],
    required: true,
  },
  {
    id: "consumo_alcohol",
    title: t("consumo_alcohol.title"),
    type: "radio",
    options: [
      { label: t("consumo_alcohol.options.nunca"), value: "nunca" },
      { label: t("consumo_alcohol.options.ocasional"), value: "ocasional" },
      { label: t("consumo_alcohol.options.moderado"), value: "moderado" },
      { label: t("consumo_alcohol.options.frecuente"), value: "frecuente" },
    ],
    required: true,
  },
  {
    id: "area_priorizar",
    title: t("area_priorizar.title"),
    type: "radio",
    options: [
      { label: t("area_priorizar.options.superior"), value: "superior" },
      { label: t("area_priorizar.options.inferior"), value: "inferior" },
      { label: t("area_priorizar.options.core"), value: "core" },
      { label: t("area_priorizar.options.general"), value: "general" },
    ],
    required: true,
  },
  {
    id: "flexibilidad",
    title: t("flexibilidad.title"),
    type: "radio",
    options: [
      { label: t("flexibilidad.options.mala"), value: "mala" },
      { label: t("flexibilidad.options.regular"), value: "regular" },
      { label: t("flexibilidad.options.buena"), value: "buena" },
    ],
    required: true,
  },
  {
    id: "motivacion",
    title: t("motivacion.title"),
    type: "textarea",
    placeholder: t("motivacion.placeholder"),
    required: true,
  },
];
