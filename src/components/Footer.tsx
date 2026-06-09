import React from "react";
import { Camera, Heart } from "lucide-react";

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-100">
                <Camera className="h-4.5 w-4.5" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 tracking-tight uppercase">AI Headshot <span className="text-blue-600">Pro</span></span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-slate-500 leading-relaxed font-medium">
              Generating studio-grade business, LinkedIn, and passport headshots using world-class multimodal facial AI models. Trusted by over 45,000 corporate leaders, visionaries, and job applicants worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Product</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button id="foot-link-home" onClick={() => setView("home")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  Hero Showcase
                </button>
              </li>
              <li>
                <button id="foot-link-pricing" onClick={() => setView("pricing")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  Licensing & Plans
                </button>
              </li>
              <li>
                <button id="foot-link-faq" onClick={() => setView("faq")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  FAQ & Guide
                </button>
              </li>
              <li>
                <button id="foot-link-contact" onClick={() => setView("contact")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  Support & Help
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Pages */}
          <div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button id="foot-link-privacy" onClick={() => setView("privacy")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button id="foot-link-terms" onClick={() => setView("terms")} className="text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer uppercase tracking-wider transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center sm:text-left font-semibold uppercase tracking-wider">
            &copy; {new Date().getFullYear()} AI Headshot Pro. All rights reserved. Secure Stripe checkout.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold uppercase tracking-widest">
            <span>Powered by Gemini &amp; Stripe</span>
            <div className="h-1.5 w-1.5 rounded-full bg-slate-200"></div>
            <span>Encrypted Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
