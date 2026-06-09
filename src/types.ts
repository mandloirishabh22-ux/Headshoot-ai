export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  amount: number;
  paymentStatus: "pending" | "succeeded" | "failed";
  stripePaymentId: string;
  upsells: {
    extraHeadshots: boolean;
    highRes4K: boolean;
    additionalStyles: boolean;
  };
  createdAt: string;
}

export interface GeneratedImage {
  id: string;
  userId: string;
  imageUrl: string;
  imageType: "business_headshot" | "linkedin_profile" | "passport_size" | "clean_background" | "premium_studio" | "extra_style_1" | "extra_style_2";
  style: string;
  createdAt: string;
}

export interface TransactionRecord {
  id: string;
  paymentId: string;
  amount: number;
  status: string;
  createdAt: string;
}

export type HeadshotStyle =
  | "corporate"
  | "linkedin"
  | "casual"
  | "startup"
  | "realestate"
  | "passport"
  | "interview";

export interface StyleDetails {
  id: HeadshotStyle;
  label: string;
  description: string;
  clothing: string;
  background: string;
  lighting: string;
}

export const HEADSHOT_STYLES: StyleDetails[] = [
  {
    id: "corporate",
    label: "Corporate Executive",
    description: "High-end corporate portrait with deep dark background and professional sharp suit.",
    clothing: "Dark executive suit, white collar shirt, optional tie/blazer",
    background: "Classic textured slate grey studio backdrop",
    lighting: "Rembrandt professional studio lighting with soft keylight",
  },
  {
    id: "linkedin",
    label: "LinkedIn Professional",
    description: "Modern, approachable professional look optimized for high visibility on social platforms.",
    clothing: "Sharp smart-casual clothing, neat collar, contemporary styling",
    background: "Warm wooden accents, subtle modern office blur",
    lighting: "Bright natural window lighting, clean fill shadows",
  },
  {
    id: "casual",
    label: "Business Casual",
    description: "Relaxed yet completely professional portrait with warm, approachable tones.",
    clothing: "Premium knitwear, elegant shirt or linen jacket",
    background: "Soft architectural city blur or garden foliage",
    lighting: "Golden hour glow, inviting warm softbox",
  },
  {
    id: "startup",
    label: "Startup Founder",
    description: "Energetic, visionary look blending modern casual elements with professional polish.",
    clothing: "High-quality dark t-shirt, minimalist jacket, or hoodie/blazer fusion",
    background: "Minimalist industrial loft, exposed brick blur",
    lighting: "Cool modern ringlight, high-contrast dynamic profile",
  },
  {
    id: "realestate",
    label: "Real Estate Agent",
    description: "Highly trustworthy, welcoming, and high-impact portrait radiating confidence.",
    clothing: "Stylish tailored suit, brilliant crisp colors, modern jewelry accents",
    background: "Contemporary high-end residential interiors",
    lighting: "Diffused outdoor daylight, high key studio accents",
  },
  {
    id: "passport",
    label: "Passport Photo",
    description: "Official biometric-compliant passport background and neutral frontal positioning.",
    clothing: "High-contrast simple solid crew neck or collar",
    background: "Plain stark off-white, light gray bio-compliant backdrop",
    lighting: "Flat shadows, high frontal even lighting",
  },
  {
    id: "interview",
    label: "Job Interview Style",
    description: "Polished, clean-shaven corporate appearance designed to make an excellent interview impression.",
    clothing: "Crisp white or light blue shirt, navy blazer, clean lines",
    background: "Clean light architectural workspace",
    lighting: "Bright symmetrical light, polished clean focus",
  }
];
