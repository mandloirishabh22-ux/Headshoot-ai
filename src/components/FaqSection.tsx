import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp, CheckCircle, Smartphone } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  category: "biometrics" | "payment" | "technology";
}

const FAQ_DATA: FaqItem[] = [
  {
    category: "biometrics",
    question: "Are these images compliant with official US & International Passport agencies?",
    answer: "Yes! If you select the 'Passport Photo' style pack, our AI will generate images strictly centered against a neutral off-white background with biometric flat lighting, ensuring compatibility with US State Department, UK Passport Office, and Canadian biometric passport requirements."
  },
  {
    category: "payment",
    question: "Do you offer refunds if the generated headshots don't suit my style?",
    answer: "Since GPU rendering and facial enhancement involve direct, paid cloud AI API costs, we cannot issue standard refunds on successful generations. However, if our real-time quality analyzer detects a blurry photo before generation, we warn you. If you are unsatisfied, contact our 24/7 client desk and we'll regenerate your pack free of charge!"
  },
  {
    category: "technology",
    question: "How does the AI process my selfie to create realistic headshots?",
    answer: "AI Headshot Pro utilizes advanced multimodal diffusion models. We analyze your uploaded facial geometry (eyes, nose, mouth proportions) to create an initial blueprint, then seamlessly apply professional hairstyles, studio backdrop layers, and high-contrast corporate lighting while retaining 100% of your likeness and real identity."
  },
  {
    category: "biometrics",
    question: "What types of photos should I upload for the best output?",
    answer: "For premium, pristine results, we strongly recommend: 1) A crisp, non-blurry, high-resolution smartphone photo. 2) Neutral daytime or indoor white lighting. 3) Facing directly towards the camera. 4) A light, solid-color single background."
  },
  {
    category: "payment",
    question: "Which payment gateways do you support?",
    answer: "We support fully encrypted modern card payments processed by Stripe, including Visa, MasterCard, American Express, Discover, Apple Pay, and Google Pay. There are no recurring fees—you pay once per generation!"
  },
  {
    category: "technology",
    question: "What kinds of style packs do I get in my bundle?",
    answer: "Every standard $4.99 bundle instantly unlocks 1) Professional Business Headshot, 2) LinkedIn Profile Photo, 3) Biometric Passport Size Photo, 4) Isolated Clean Background Version, and 5) Premium Studio Portrait. All 5 images are rendered at high resolutions and available for instant download."
  }
];export default function FaqSection() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQ_DATA.filter(
    item =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-none">
          Frequently Answered Questions
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 font-medium">
          Everything you need to know about preparing your photo, biometric compliance, and custom payment options.
        </p>
      </div>

      {/* SEARCH BOX */}
      <div className="mt-8 relative max-w-md mx-auto">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          id="faq-search-input"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions (e.g., passport, quality)..."
          className="block w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 shadow-sm placeholder-slate-450 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-all font-medium"
        />
      </div>

      {/* ACCORDION GRID */}
      <div className="mt-12 space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition"
              >
                <button
                  id={`faq-btn-toggle-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left font-extrabold text-slate-900 hover:bg-slate-50/50 transition-colors cursor-pointer"
                >
                  <span className="text-base leading-tight pr-4">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-blue-600 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="border-t border-slate-50 px-6 py-4.5 bg-slate-50/30">
                    <p className="text-sm text-slate-650 leading-relaxed whitespace-pre-line font-medium">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 rounded-2xl border border-dashed border-slate-200 bg-slate-50/30">
            <p className="text-sm text-slate-500 font-medium">No questions match your search scope. Try another keyword!</p>
          </div>
        )}
      </div>

      {/* PREPARATION GUIDE SUB-BANNER */}
      <div className="mt-16 overflow-hidden rounded-3xl bg-blue-50/50 border border-blue-100/50 p-8 sm:p-10">
        <div className="md:flex md:items-center md:justify-between md:gap-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-blue-750">
              <Smartphone className="h-3.5 w-3.5" /> Perfect Upload Checklist
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-slate-900 leading-snug">
              How to avoid blur warnings and get 10/10 AI portraits
            </h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed font-semibold">
              Our server-side face analyzer parses lighting consistency and eye focus. For flawless studio depth, stand 2-3 feet from a window with bright daylight.
            </p>
          </div>
          <div className="mt-6 shrink-0 md:mt-0 flex flex-col gap-2.5 bg-white p-6 rounded-2xl shadow-xl shadow-slate-100 border border-blue-50/50">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" /> Direct frontal view (no angles)
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" /> Natural lighting (no pixelation)
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" /> Solid wall context (high contrast)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
