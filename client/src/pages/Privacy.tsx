import PublicLayout from "@/components/PublicLayout";
import { Link } from "wouter";
import { useSiteContent } from "@/hooks/useSiteContent";
import { shippingCents } from "@shared/workshop";

const heading = "text-[#3E2723] text-xl mt-10 mb-3";
const cinzel = { fontFamily: "Cinzel, serif" };

export default function Privacy() {
  const { content } = useSiteContent();
  const email = content.contact_email || "ToddBoswellArt@gmail.com";
  const mail = <a href={`mailto:${email}`} className="underline">{email}</a>;

  return (
    <PublicLayout>
      <div className="pt-24 pb-16 bg-[#3E2723]">
        <div className="container text-center">
          <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
            The Fine Print
          </p>
          <h1 className="text-[#F5F0EB] text-4xl md:text-5xl font-cinzel" style={cinzel}>
            Privacy and returns
          </h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-2xl mx-auto bg-white border border-[#D7CCC8] rounded-lg p-8 md:p-10 text-[#5D4037] leading-relaxed space-y-3" style={{ fontFamily: "Lora, serif" }}>
          <p>I'm Todd Boswell. I carve the pieces and I run this site. Here is what I keep, what I do with it, and what happens if a piece isn't right.</p>

          <h2 className={heading} style={cinzel}>What I keep</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>When you order:</strong> your name, email, what you bought, and your phone number and shipping address if you give them.</li>
            <li><strong>When you write to me or ask about a piece:</strong> your name, your email and your message.</li>
            <li><strong>When you join the list:</strong> your email address. Write to me and I'll take you off.</li>
          </ul>
          <p>I use it to make your piece, get it to you and answer you. I don't sell it or trade it.</p>

          <h2 className={heading} style={cinzel}>Who else handles it</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Railway</strong> runs the site and holds the orders and messages.</li>
            <li><strong>Venmo or Stripe</strong> takes your payment, on its own page. I never see your card number.</li>
            <li><strong>Resend</strong> can carry my email replies to you.</li>
            <li><strong>Whoever delivers your package</strong> gets your name and address.</li>
            <li><strong>Google</strong> supplies the lettering on some pages, so it can see that your browser asked for it.</li>
          </ul>

          <h2 className={heading} style={cinzel}>What stays on your device</h2>
          <p>Your cart, and a commission idea you've started, are saved in your own browser. There are no ads here and no visitor tracking.</p>

          <h2 className={heading} style={cinzel}>See it, fix it or delete it</h2>
          <p>Write to {mail} and I'll show you what I have, correct it or delete it. I may need to hold on to a record of a sale for taxes.</p>

          <h2 id="shipping" className={heading} style={cinzel}>Shipping and pickup</h2>
          <p>Pick up in Omaha by arrangement, or I'll ship kitchen orders for ${(shippingCents / 100).toFixed(2)}. For originals and commissions, we agree on shipping before you pay.</p>

          <h2 id="returns" className={heading} style={cinzel}>Returns</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>It arrived damaged, or it's the wrong piece:</strong> write to me within 14 days and send a photo. I'll repair it, replace it or give you your money back, and I'll cover the shipping.</li>
            <li><strong>You changed your mind:</strong> send it back unused within 14 days and I'll refund what you paid for the piece. The shipping is yours.</li>
            <li><strong>I made it just for you:</strong> I can't take back a custom piece because you changed your mind. If it's damaged or it isn't what we agreed on, I'll make it right.</li>
          </ul>

          <p className="pt-6">Questions? <Link href="/contact" className="underline">Ask me</Link>.</p>
          <p className="text-sm text-[#8D6E63]">Last updated December 28, 2026.</p>
        </div>
      </div>
    </PublicLayout>
  );
}
