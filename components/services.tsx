"use client"

import { Card } from "@/components/ui/card"

export function Services() {
  const services = [
    {
      title: "Emergency Repairs",
      description: "Burst pipe? We're there fast! 24/7 emergency service.",
      icon: "🚨",
      color: "#FF6B6B",
      bgColor: "#FFE5E5",
    },
    {
      title: "Drain Cleaning",
      description: "Unclog those stubborn drains with our expert tools!",
      icon: "🌊",
      color: "#87CEEB",
      bgColor: "#E5F5FF",
    },
    {
      title: "Water Heater",
      description: "Installation, repair, and maintenance of all water heaters.",
      icon: "♨️",
      color: "#FFA500",
      bgColor: "#FFF3E0",
    },
    {
      title: "Leak Detection",
      description: "We find hidden leaks before they become big problems!",
      icon: "🔍",
      color: "#4CAF50",
      bgColor: "#E8F5E9",
    },
    {
      title: "Pipe Installation",
      description: "New construction or replacement - we do it all!",
      icon: "🔧",
      color: "#9C27B0",
      bgColor: "#F3E5F5",
    },
    {
      title: "Bathroom Remodel",
      description: "Transform your bathroom with our expert plumbing work!",
      icon: "🛁",
      color: "#FF6B6B",
      bgColor: "#FFE5E5",
    },
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-[#FFF8DC]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#87CEEB] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">🛠️ Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">
            We Fix All Your Plumbing Woes!
          </h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            From tiny drips to major repairs, we handle it all with expertise and care! 💧
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover-wiggle border-4 border-white shadow-lg rounded-3xl transition-transform hover:scale-105"
              style={{ backgroundColor: service.bgColor, animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 shadow-md mx-auto"
                style={{ backgroundColor: service.color }}
              >
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#333] mb-3 text-center text-balance">{service.title}</h3>
              <p className="text-[#555] text-center leading-relaxed text-pretty">{service.description}</p>
              <div className="mt-4 text-center">
                <button
                  className="text-white font-bold px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  style={{ backgroundColor: service.color }}
                >
                  Learn More →
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
