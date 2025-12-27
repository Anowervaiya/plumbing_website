"use client"

export function Process() {
  const steps = [
    {
      number: "1",
      title: "Call Us",
      description: "Give us a ring! We're friendly and ready to help.",
      icon: "📞",
      color: "#87CEEB",
    },
    {
      number: "2",
      title: "We Come Quick",
      description: "Our team arrives fast with all the right tools!",
      icon: "🚐",
      color: "#FFA500",
    },
    {
      number: "3",
      title: "Fix It Right",
      description: "Expert repairs done properly the first time.",
      icon: "🔧",
      color: "#4CAF50",
    }
    
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#4CAF50] text-white px-6 py-2 rounded-full mb-4 transform rotate-2 shadow-lg">
            <span className="font-bold">⚡ How It Works</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Super Simple Process!</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            We make getting your plumbing fixed as easy as 1-2-3-4! 🎉
          </p>
        </div>

        <div className="relative ">
          <div className="grid md:grid-cols-3 gap-24 w-full mx-auto text-center relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center animate-bounce-in mx-auto"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative mb-6">
                  <div
                    className="w-32 h-32 rounded-full mx-auto flex items-center justify-center text-5xl shadow-xl border-4 border-white hover-wiggle"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="absolute -top-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-4"
                    style={{ borderColor: step.color }}
                  >
                    <span className="text-2xl font-bold" style={{ color: step.color }}>
                      {step.number}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#333] mb-3 text-balance">{step.title}</h3>
                <p className="text-[#555] leading-relaxed text-pretty">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Connecting arrows */}
          <div className="hidden md:block absolute top-16 left-52 w-full h-1 z-0">
            <svg className="w-full h-20" preserveAspectRatio="none">
              <path
                d="M 100 10 Q 250 30 400 10 T 700 10 T 1000 10"
                stroke="#87CEEB"
                strokeWidth="4"
                fill="none"
                strokeDasharray="10,10"
              />
            </svg>
          </div>
        </div>

        <div className="mt-12 text-center">
          <img
            src="/cartoon-plumber-character-walking-with-toolbox-han.jpg"
            alt="Plumber walking"
            className="mx-auto max-w-xs hover-wiggle"
          />
        </div>
      </div>
    </section>
  )
}
