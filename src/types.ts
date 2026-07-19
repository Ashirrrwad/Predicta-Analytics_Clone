export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProductItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  ctaText: string;
  ctaLink: string;
  mockupType: "marketing" | "ecommerce" | "finance" | "seo";
}

export interface IntegrationItem {
  name: string;
  category: string;
  iconColor: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export type PageRoute = "home" | "products" | "pricing" | "services" | "consulting" | "contact";

export type PageFaqMap = Record<
  "general" | "marketing" | "ecommerce" | "finance" | "pricing" | "consulting" | "seo" | "ppc" | "social" | "whitelabel" | "services",
  FaqEntry[]
>;

export interface DemoFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  areaOfInterest: string;
  message: string;
}
