import React from "react";
import { ShieldCheck, Info } from "lucide-react";

export function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
      
      <div className="border-b border-gray-100 pb-8 text-center sm:text-left">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 mb-4 mx-auto sm:mx-0">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: June 9, 2026</p>
      </div>

      <div className="prose prose-blue text-sm text-gray-600 leading-relaxed space-y-6">
        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">1. Biometric Alignment Protections</h2>
        <p>
          AI Headshot Pro is committed to protecting your personal facial biometrics. When you upload a selfie to our quality checker, the file is analyzed strictly to detect focus levels, pixelation, and camera alignment. The file is mapped temporarily in active RAM to compile your headshot styles.
        </p>

        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">2. Permanent Deletion of Original Profiles</h2>
        <p>
          We retain zero raw uploaded selfies. All original source files are programmatically destroyed and permanently deleted from our temporary storage nodes within 24 hours of successful generation. Your generated professional heads are pinned securely inside isolated Firestore containers for 30 days to facilitate custom client downloads.
        </p>

        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">3. Stripe Payment Encryption</h2>
        <p>
          All monetization runs strictly through Stripe's certified API endpoints. AI Headshot Pro never collects, stores, or processes credit card information, bank routing details, or biometric credentials. Payment sessions are protected using industry-standard TLS (Transport Layer Security) protocols.
        </p>
      </div>

    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
      
      <div className="border-b border-gray-100 pb-8 text-center sm:text-left">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 mb-4 mx-auto sm:mx-0">
          <Info className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Terms of Service</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: June 9, 2026</p>
      </div>

      <div className="prose prose-blue text-sm text-gray-600 leading-relaxed space-y-6">
        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">1. Professional Use Authorization</h2>
        <p>
          By uploading an photo profile, you guarantee that the portrait represents your personal identity or you hold written authorization from the primary owner. You may use our generated headshots for unrestricted commercial listings, including job boards, LinkedIn profiles, resume books, and real estate billboards.
        </p>

        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">2. GPU Rendering Credits &amp; Non-Refundable Fee Structure</h2>
        <p>
          Each generation triggers specialized multimodal model evaluations on GPU cloud resources. Because these API computations represent high real-world server, storage, and hosting costs, all purchases of the $4.99 professional bundle are final. No refunds are allowed except where transaction processing failures occur.
        </p>

        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">3. Simulated Liability Disclaimer</h2>
        <p>
          Our generated outputs do not represent legal forms or certified documents outside of passport photo structures conforming to biometrics. AI Headshot Pro holds zero liability for professional impacts resulting from your photo selections. Use outputs responsibly.
        </p>
      </div>

    </div>
  );
}
