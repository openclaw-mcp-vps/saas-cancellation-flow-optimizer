export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          SaaS Churn Reduction
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Customers at the{" "}
          <span className="text-[#58a6ff]">Cancel Button</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A/B test cancellation flow designs, serve personalized retention offers, and capture exit feedback — all with a single JavaScript snippet.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Reducing Churn — $17/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            ["40%", "Avg churn reduction"],
            ["2 min", "Integration time"],
            ["∞", "A/B test variants"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center">
          {[
            ["Embeddable Widget", "Drop in a JS snippet. Works with any stack — React, Vue, plain HTML."],
            ["A/B Testing Engine", "Run unlimited variants of offers, copy, and survey questions simultaneously."],
            ["Exit Analytics", "See exactly why customers leave and which offers convert best."]
          ].map(([title, desc]) => (
            <div key={title as string}>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-8 text-sm">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$17<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited A/B test variants",
              "Embeddable JS widget + REST API",
              "Retention offer templates",
              "Exit survey builder",
              "Real-time analytics dashboard",
              "Up to 10,000 cancellation events/mo"
            ].map(item => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How do I integrate CancelFlow?",
              "Add a single JavaScript snippet to your app. When a user clicks cancel, our widget intercepts and shows your configured retention flow. No backend changes needed."
            ],
            [
              "What counts as a cancellation event?",
              "Any time a user triggers your cancellation flow — whether they complete it, accept an offer, or proceed to cancel. Up to 10,000 events per month are included."
            ],
            [
              "Can I customize the offers and surveys?",
              "Yes. Use the dashboard to create retention offers (discounts, pauses, plan downgrades) and exit survey questions. A/B test different combinations to find what works best."
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#21262d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2 text-sm">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} CancelFlow. All rights reserved.
      </footer>
    </main>
  );
}
