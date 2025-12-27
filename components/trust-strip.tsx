"use client"

export function TrustStrip() {
  const badges = [
    { icon: "✓", text: "Licensed & Insured", color: "#4CAF50" },
    { icon: "⭐", text: "500+ 5-Star Reviews", color: "#FFA500" },
    { icon: "👨‍👩‍👧‍👦", text: "Family Owned", color: "#FF6B6B" },
    { icon: "📅", text: "Since 2005", color: "#87CEEB" },
  ]

  return (
    <section className="py-12 bg-white border-y-4 border-dashed border-[#87CEEB]">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-[#FFF8DC] px-6 py-4 rounded-full shadow-lg hover-wiggle border-3 border-white"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-md"
                style={{ backgroundColor: badge.color }}
              >
                {badge.icon}
              </div>
              <span className="font-bold text-[#333]">{badge.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <div className="bg-[#87CEEB] text-white px-8 py-4 rounded-full shadow-lg transform -rotate-1">
            <p className="font-bold text-lg">🎉 Over 18 Years of Happy Customers! 🎉</p>
          </div>
        </div>
      </div>
    </section>
  )
}
