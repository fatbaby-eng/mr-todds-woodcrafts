import PublicLayout from "@/components/PublicLayout";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { customOrderPaymentLink } from "@shared/payments";

export default function Pay() {
  const paid = new URLSearchParams(window.location.search).get("paid") === "thanks";
  const ready = customOrderPaymentLink.startsWith("https://buy.stripe.com/");

  return (
    <PublicLayout>
      <div className="pt-24 pb-16 bg-[#3E2723]">
        <div className="container text-center">
          <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
            Custom Orders
          </p>
          <h1 className="text-[#F5F0EB] text-4xl md:text-5xl font-cinzel" style={{ fontFamily: "Cinzel, serif" }}>
            {paid ? "Thank you" : "Pay for your piece"}
          </h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-xl mx-auto bg-white border border-[#D7CCC8] rounded-lg p-8 md:p-10">
          {paid ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
                <Check className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-[#3E2723] leading-relaxed mb-3" style={{ fontFamily: "Lora, serif" }}>
                Your payment went through. Stripe sends a receipt to your email.
              </p>
              <p className="text-[#5D4037] leading-relaxed mb-8" style={{ fontFamily: "Lora, serif" }}>
                I'll be in touch about timing as the piece comes along.
              </p>
              <Link href="/shop" className="inline-block rounded bg-[#3E2723] text-[#F5F0EB] px-6 py-3 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                Back to the shop
              </Link>
            </div>
          ) : (
            <>
              <p className="text-[#3E2723] leading-relaxed mb-4" style={{ fontFamily: "Lora, serif" }}>
                Every custom piece starts with a conversation. Once we've agreed on the piece, I send you a quote.
              </p>
              <ol className="space-y-3 mb-8 text-[#5D4037]" style={{ fontFamily: "Lora, serif" }}>
                <li><span className="font-semibold text-[#3E2723]">1.</span> Open the secure Stripe checkout below.</li>
                <li><span className="font-semibold text-[#3E2723]">2.</span> Enter the amount from your quote, deposit or full price, whichever I asked for.</li>
                <li><span className="font-semibold text-[#3E2723]">3.</span> Add your name or quote number so I can match it to your piece.</li>
              </ol>
              {ready ? (
                <a
                  href={customOrderPaymentLink}
                  rel="noopener"
                  className="block text-center rounded bg-[#3E2723] hover:bg-[#5D4037] text-[#F5F0EB] px-6 py-4 font-semibold transition-colors"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Pay with card
                </a>
              ) : (
                <p className="text-center text-sm text-[#8D6E63]" style={{ fontFamily: "Inter, sans-serif" }}>
                  Card payments open soon. Reply to your quote and I'll send a link.
                </p>
              )}
              <p className="text-xs text-[#8D6E63] mt-6 text-center" style={{ fontFamily: "Inter, sans-serif" }}>
                No quote yet? <Link href="/contact?subject=custom" className="underline">Start with a custom order request</Link>.
              </p>
            </>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
