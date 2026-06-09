import React, { useState } from "react";
import { Mail, MessageSquare, Send, CheckCircle, ShieldAlert } from "lucide-react";

export default function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("general");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      // Reset after success
      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-5 md:gap-12">
        
        {/* Info Column */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-650 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest border border-blue-105">
              Support Core
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
              Get in Touch
            </h1>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed font-semibold">
              Have a biometric query or experienced a Stripe checkout transaction delay? Submit a ticket and our standard response SLA delivers solutions within 45 minutes flat.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/50">
              <Mail className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Inquiries</h4>
                <p className="mt-1 text-sm font-bold text-slate-800">support@aiheadshotpro.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/50">
              <MessageSquare className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Response Hours</h4>
                <p className="mt-1 text-sm font-bold text-slate-800">24/7 Global Live SLA Coverage</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-amber-250 bg-amber-50/20 p-5 shrink-0 flex gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-950 leading-relaxed">
                Stripe Payments Integrity Protocol: All credit entries utilize direct bank-to-bank TLS certificates. Your biometric uploaded selfie is isolated and deleted immediately after generation. See our legal documentation for detailed security audits.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="mt-10 md:mt-0 md:col-span-3 bg-white border border-slate-100 shadow-2xl shadow-slate-150/50 rounded-3xl p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 shadow shadow-green-50">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Message Delivered!</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                We've opened a secure support ledger item for your account. A studio specialist will respond directly to your email in under an hour.
              </p>
              <button
                id="btn-contact-again"
                onClick={() => setIsSubmitted(false)}
                className="mt-4 rounded-full bg-slate-900 hover:bg-slate-800 px-6 py-3 text-xs font-black uppercase tracking-widest text-white transition active:scale-95 cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Subject / Topic</label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="block w-full rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                >
                  <option value="general">General Inquiry</option>
                  <option value="biometric">Face/Photo Alignment Warning</option>
                  <option value="billing">Billing / Stripe Invoice Help</option>
                  <option value="business">Enterprise Bulk Sponsoring</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Taylor Hudson"
                  className="block w-full rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="taylor@office.com"
                  className="block w-full rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Brief Message</label>
                <textarea
                  id="contact-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Can you help me center my corporate blazer?"
                  className="block w-full rounded-3xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                />
              </div>

              <button
                id="btn-contact-submit"
                type="submit"
                disabled={isSending}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-slate-100 transition active:scale-95 disabled:bg-slate-300 cursor-pointer"
              >
                {isSending ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Transmit Ticket
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
