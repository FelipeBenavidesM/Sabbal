// ============================================================
// SABBAL Limitada - Shared TypeScript Types
// ============================================================

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  service?: string;
}

export interface ContactFormState {
  status: "idle" | "loading" | "success" | "error";
  message?: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  items?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  whatsapp: string;
  email: string;
  address: string;
}
