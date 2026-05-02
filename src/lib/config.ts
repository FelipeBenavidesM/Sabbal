// ============================================================
// SABBAL Limitada - Site Configuration
// Central place to update company info
// ============================================================

import type { SiteConfig, NavItem, ServiceCard } from "@/types";

export const siteConfig: SiteConfig = {
  name: "SABBAL Limitada",
  description:
    "Soluciones legales e inmobiliarias con base en el sur de Chile. Especialistas en derecho laboral, familiar, gestión patrimonial e inmobiliaria en Puerto Montt y la Región de Los Lagos.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.sabbal.cl",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56912345678",
  email: "contacto@sabbal.cl",
  address: "Calle San Juan 450, Of. 802, Puerto Montt",
};

export const navItems: NavItem[] = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Contacto", href: "/#contacto" },
];

export const services: ServiceCard[] = [
  {
    id: "laboral-familia",
    title: "Laboral & Familia",
    description:
      "Defensa especializada en conflictos laborales y familiares con enfoque humano y estratégico ante tribunales.",
    icon: "groups",
    href: "/servicios/laboral-familia",
    items: ["Defensa Laboral", "Derecho Familiar", "Divorcios", "Mediación"],
  },
  {
    id: "gestion-patrimonial",
    title: "Gestión Patrimonial",
    description:
      "Protección y regularización estratégica de activos hereditarios en toda la Región de Los Lagos.",
    icon: "account_balance",
    href: "/servicios/gestion-patrimonial",
    items: [
      "Posesión Efectiva",
      "Planificación Hereditaria",
      "Inscripciones CBR",
      "Impuesto Herencia",
    ],
  },
  {
    id: "inmobiliario-terrenos",
    title: "Inmobiliario & Terrenos",
    description:
      "Expertos en geografía y normativa de terrenos rurales y urbanos. Desde la compra hasta la subdivisión.",
    icon: "potted_plant",
    href: "/servicios/inmobiliario-terrenos",
    items: [
      "Subdivisiones",
      "Corretaje",
      "Saneamiento de Títulos",
      "Juicios de Precario",
    ],
  },
];

export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  if (message) return `${base}?text=${encodeURIComponent(message)}`;
  return base;
};
