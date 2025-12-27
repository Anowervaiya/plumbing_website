"use client"

export function ServiceMap() {
  const areas = [
    "Downtown",
    "Riverside",
    "Oakville",
    "Hillcrest",
    "Maple Grove",
    "Cedar Park",
    "Willow Creek",
    "Pine Valley",
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF8DC] to-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative animate-bounce-in">
            <img
              src="/cartoon-illustrated-city-landscape-with-plumbing-v.jpg"
              alt="Service area map"
              className="w-full rounded-3xl shadow-xl border-4 border-[#87CEEB]"
            />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-[#FFA500] text-white px-6 py-4 rounded-full shadow-lg hover-wiggle">
                <span className="text-2xl font-bold">🚐 We're Mobile!</span>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block bg-[#FF6B6B] text-white px-6 py-2 rounded-full mb-4 transform rotate-2 shadow-lg">
              <span className="font-bold">🗺️ Service Area</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Serving Your Neighborhood!</h2>
            <p className="text-xl text-[#555] mb-6 leading-relaxed text-pretty">
              We proudly serve these areas and more! If you don't see your area listed, give us a call - we might still
              cover it! 📞
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {areas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-[#FFF8DC] px-4 py-3 rounded-full border-2 border-[#87CEEB] shadow-sm hover-wiggle"
                >
                  <span className="text-2xl">✓</span>
                  <span className="font-bold text-[#333]">{area}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#4CAF50] text-white p-6 rounded-3xl shadow-lg">
              <p className="text-lg font-bold mb-2">🎉 Free Service Calls Within 10 Miles!</p>
              <p className="text-sm">No trip charge for customers in our core service area.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
