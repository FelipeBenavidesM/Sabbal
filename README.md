# SABBAL Limitada — Sitio Web Next.js

Sitio web profesional para SABBAL Limitada, firma de abogados en Puerto Montt, Chile.

## Stack Tecnológico

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Resend** para envío de emails transaccionales

## Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx              # Layout raíz (Navbar, Footer, WhatsApp)
│   ├── page.tsx                # Página principal (Home)
│   ├── not-found.tsx           # Página 404
│   ├── privacidad/page.tsx     # Política de privacidad
│   ├── api/
│   │   └── contact/route.ts    # API endpoint formulario de contacto
│   └── servicios/
│       ├── laboral-familia/page.tsx
│       ├── gestion-patrimonial/page.tsx
│       └── inmobiliario-terrenos/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── WhatsAppButton.tsx
│   │   └── Reveal.tsx          # Animación scroll reveal
│   └── forms/
│       └── ContactForm.tsx     # Formulario reutilizable con validación
├── lib/
│   ├── config.ts               # ⭐ Config central (colores, rutas, datos empresa)
│   └── email.ts                # Servicio de email (Resend API)
├── types/
│   └── index.ts                # TypeScript types compartidos
└── styles/
    └── globals.css
```

## Instalación y Uso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copiar el archivo de ejemplo y completar los valores:

```bash
cp .env.local.example .env.local
```

Editar `.env.local`:

```env
# Obtener API key gratuita en https://resend.com
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Email que recibirá los formularios de contacto
CONTACT_RECIPIENT_EMAIL=contacto@sabbal.cl

# Email "desde" (debe ser un dominio verificado en Resend)
# En desarrollo/testing puedes usar: onboarding@resend.dev
CONTACT_FROM_EMAIL=noreply@sabbal.cl

# Número WhatsApp (formato internacional sin + ni espacios)
NEXT_PUBLIC_WHATSAPP_NUMBER=56912345678
```

### 3. Correr en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

### 4. Build para producción

```bash
npm run build
npm start
```

---

## Configuración de Email (Resend)

1. Crear cuenta gratuita en [resend.com](https://resend.com)
2. Obtener API Key desde el dashboard
3. **Para producción**: Verificar tu dominio (`sabbal.cl`) en Resend → Domains
4. **Para desarrollo/testing**: Usar `onboarding@resend.dev` como `CONTACT_FROM_EMAIL` (solo puede enviar a tu propio email)

---

## Personalización

### Datos de la empresa
Editar **`src/lib/config.ts`** para cambiar:
- Nombre, email, dirección
- Número de WhatsApp
- Ítems del menú de navegación

### Colores
Los colores principales están definidos en `tailwind.config.ts`:
- `mate-gold`: `#b48608` — color dorado principal
- `primary-container`: `#131b2e` — azul oscuro marino

### Agregar nuevas páginas
Crear `src/app/nueva-pagina/page.tsx` y Next.js la detecta automáticamente.

---

## Despliegue

### Vercel (recomendado, gratis)
1. Push a GitHub
2. Importar en [vercel.com](https://vercel.com)
3. Agregar variables de entorno en el dashboard de Vercel
4. ¡Listo!

### Otras plataformas
Compatible con cualquier plataforma que soporte Node.js:
- Railway, Render, DigitalOcean, AWS, etc.

---

## Páginas

| URL | Descripción |
|-----|-------------|
| `/` | Home principal |
| `/servicios/laboral-familia` | Página Derecho Laboral & Familia |
| `/servicios/gestion-patrimonial` | Página Gestión Patrimonial |
| `/servicios/inmobiliario-terrenos` | Página Inmobiliario & Terrenos |
| `/privacidad` | Política de privacidad |
| `/api/contact` | POST endpoint formulario (interno) |
