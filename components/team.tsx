"use client"

import { Card } from "@/components/ui/card"

export function Team() {
  const team = [
    {
      name: "Joe Smith",
      role: "Master Plumber & Owner",
      bio: "20+ years fixing pipes and making friends!",
      photo: "/friendly-middle-aged-plumber-smiling.jpg",
    },
    {
      name: "Maria Garcia",
      role: "Lead Technician",
      bio: "Expert in emergency repairs and water heaters.",
      photo: "/friendly-female-plumber-smiling.jpg",
    },
    {
      name: "Tom Wilson",
      role: "Senior Plumber",
      bio: "Specializes in drain cleaning and leak detection.",
      photo: "/friendly-young-plumber-smiling.jpg",
    },
  ]

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-[#FFF8DC] to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#FF6B6B] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">👨‍🔧 Our Team</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Meet Your Friendly Plumbers!</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            We're not just plumbers - we're your neighbors who care! 🏠
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card
              key={index}
              className="p-6 text-center hover-wiggle border-4 border-[#87CEEB] rounded-3xl shadow-xl bg-white animate-bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative inline-block mb-4">
                <div className="absolute -inset-4 bg-[#87CEEB] rounded-3xl transform rotate-3"></div>
                <img
                  src={member.photo || "/placeholder.svg"}
                  alt={member.name}
                  className="relative z-10 w-48 h-48 rounded-3xl object-cover border-4 border-white shadow-lg mx-auto"
                />
                {/* Decorative tools */}
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-[#FFA500] rounded-full flex items-center justify-center shadow-lg border-4 border-white z-20">
                  <span className="text-2xl">🔧</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#333] mb-2 text-balance">{member.name}</h3>
              <p className="text-[#87CEEB] font-bold mb-3">{member.role}</p>
              <p className="text-[#555] leading-relaxed text-pretty">{member.bio}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
