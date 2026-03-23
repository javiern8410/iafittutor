# AIFitTutor ⚡

AIFitTutor es una plataforma de vanguardia impulsada por Inteligencia Artificial diseñada para revolucionar la forma en que las personas abordan su transformación física. Utilizando modelos avanzados de procesamiento biométrico, la plataforma genera planes de entrenamiento y nutrición 100% personalizados en menos de 3 minutos.

## 🚀 Características Principales

- **Cuestionario Biométrico Inteligente (Wizard):** Análisis profundo de 25 variables críticas (Tasa Metabólica, historial médico, morfología, etc.).
- **Motor de Cálculo IA:** Generación algorítmica de volumen de entrenamiento al fallo muscular y distribución de macronutrientes.
- **Planes Maestro en PDF:** Generación instantánea de roadmaps interactivos en formato PDF Premium.
- **Diseño Ultra-Premium:** Interfaz moderna con Glassmorphism, animaciones fluidas con Framer Motion y una experiencia de usuario de primer nivel.
- **Pagos Seguros:** Integración completa con Stripe para un acceso instantáneo al plan.

## 🛠️ Stack Tecnológico

El proyecto está construido con las tecnologías más modernas de la industria:

### Frontend & Framework
- **Next.js 16 (App Router):** Estructura de rutas moderna y optimizada.
- **React 19:** Utilizando las últimas capacidades de concurrencia y componentes de servidor.
- **Tailwind CSS 4:** Estilado atómico de alto rendimiento con variables CSS nativas.
- **Framer Motion & Lucide React:** Animaciones sofisticadas e iconografía consistente.
- **Shadcn UI:** Componentes de interfaz de usuario accesibles y elegantes.

### Backend & Integraciones
- **Vercel AI SDK & OpenAI:** Procesamiento de lenguaje natural y lógica de generación de planes.
- **Supabase (Auth & SSR):** Gestión de usuarios y persistencia de datos.
- **Stripe:** Procesamiento de pagos globales y webhooks seguros.
- **Resend:** Infraestructura de envío de correos electrónicos transaccionales.
- **@react-pdf/renderer:** Motor de generación dinámica de documentos PDF.

### Gestión de Estado
- **Zustand:** Estado global ligero y eficiente para el flujo del cuestionario.

## 🛠️ Instalación y Desarrollo

Sigue estos pasos para ejecutar el proyecto localmente:

1.  **Clonar el repositorio:**
    ```bash
    git clone [url-del-repositorio]
    cd iafittutor
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env.local` basado en `.env.example` y añade tus claves de:
    - OpenAI API Key
    - Supabase URL & Anon Key
    - Stripe Secret & Publishable Keys
    - Resend API Key

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## 📁 Estructura del Proyecto

- `src/app`: Rutas principales y lógica de la aplicación (Landing, Wizard, Checkout).
- `src/components`: Componentes de UI reutilizables y secciones de la landing page.
- `src/actions`: Server Actions para manejo de correos, pagos y lógica de servidor.
- `src/store`: Gestión de estado global con Zustand.
- `public`: Activos estáticos, imágenes y tipografías.

## 📄 Licencia

Este proyecto es privado. Todos los derechos reservados © 2026 Inteligencia Aplicada al Fitness.
