"use client"

export function WhyChooseUs() {
  const features = [
    {
      title: "24/7 Emergency Service",
      description: "Pipes don't sleep, and neither do we! Available anytime.",
      icon: "⏰",
      stat: "24/7",
      color: "#87CEEB",
    },
    {
      title: "Upfront Pricing",
      description: "No hidden fees or surprises. You'll know the cost before we start!",
      icon: "💰",
      stat: "$0",
      statLabel: "Hidden Fees",
      color: "#4CAF50",
    },
    {
      title: "Fast Response",
      description: "Average arrival time under 60 minutes for emergencies!",
      icon: "⚡",
      stat: "< 60min",
      color: "#FFA500",
    },
    {
      title: "Satisfaction Guaranteed",
      description: "100% satisfaction or we make it right - that's our promise!",
      icon: "✓",
      stat: "100%",
      color: "#FF6B6B",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#FFA500] text-white px-6 py-2 rounded-full mb-4 transform rotate-2 shadow-lg">
            <span className="font-bold">⭐ Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">We're Simply the Best! 🏆</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Here's why thousands of happy customers trust us with their plumbing needs!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-[#FFF8DC] rounded-3xl border-4 border-white shadow-lg hover-wiggle animate-bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 shadow-md"
                style={{ backgroundColor: feature.color }}
              >
                {feature.icon}
              </div>
              <div className="mb-4">
                <div className="text-4xl font-bold mb-1" style={{ color: feature.color }}>
                  {feature.stat}
                </div>
                {feature.statLabel && <div className="text-sm text-[#555] font-semibold">{feature.statLabel}</div>}
              </div>
              <h3 className="text-xl font-bold text-[#333] mb-3 text-balance">{feature.title}</h3>
              <p className="text-[#555] leading-relaxed text-pretty">{feature.description}</p>
              <div className="mt-4">
                <span
                  className="inline-block bg-white px-4 py-2 rounded-full shadow-sm border-2"
                  style={{ borderColor: feature.color }}
                >
                  <span className="font-bold" style={{ color: feature.color }}>
                    ✓ Guaranteed
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
