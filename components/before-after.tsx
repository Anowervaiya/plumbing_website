"use client"

export function BeforeAfter() {
  const projects = [
    {
      before: "/old-rusty-pipes-before.jpg",
      after: "/new-shiny-pipes-after.jpg",
      title: "Pipe Replacement",
      description: "From rusty to reliable! Complete pipe overhaul.",
    },
    {
      before: "/clogged-drain-before.jpg",
      after: "/clean-drain-after.jpg",
      title: "Drain Cleaning",
      description: "Stubborn clog eliminated! Water flows perfectly.",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#87CEEB] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">📸 Our Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Before & After Magic! ✨</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            See the amazing transformations we create for our customers!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="animate-bounce-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="bg-[#FFF8DC] p-6 rounded-3xl border-4 border-white shadow-lg">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                    <div className="absolute -top-3 -left-3 bg-[#FF6B6B] text-white px-4 py-2 rounded-full shadow-md transform -rotate-6 z-10">
                      <span className="font-bold">Before 😞</span>
                    </div>
                    <div className="relative border-4 border-[#FF6B6B] rounded-2xl overflow-hidden shadow-md">
                      <img
                        src={project.before || "/placeholder.svg"}
                        alt="Before"
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -top-3 -right-3 bg-[#4CAF50] text-white px-4 py-2 rounded-full shadow-md transform rotate-6 z-10">
                      <span className="font-bold">After 😊</span>
                    </div>
                    <div className="relative border-4 border-[#4CAF50] rounded-2xl overflow-hidden shadow-md">
                      <img src={project.after || "/placeholder.svg"} alt="After" className="w-full h-48 object-cover" />
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="text-center mb-4">
                  <svg className="w-full h-12" viewBox="0 0 200 50">
                    <path d="M 10 25 L 190 25" stroke="#FFA500" strokeWidth="4" markerEnd="url(#arrowhead)" />
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#FFA500" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-[#333] mb-2 text-center text-balance">{project.title}</h3>
                <p className="text-[#555] text-center leading-relaxed text-pretty">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
