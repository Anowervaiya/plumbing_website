"use client"

import { Card } from "@/components/ui/card"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Downtown",
      text: "Best plumbing service ever! They fixed our burst pipe at 2am and were so friendly. Highly recommend! 🌟",
      rating: 5,
      photo: "/happy-woman-smiling.png",
    },
    {
      name: "Mike Chen",
      location: "Riverside",
      text: "Fair prices, excellent work, and they even cleaned up after! These folks are the real deal. ⭐",
      rating: 5,
      photo: "/happy-man-smiling.png",
    },
    {
      name: "Emily Rodriguez",
      location: "Oakville",
      text: "Called them for a clogged drain. Fast, professional, and super nice! Will definitely call again. 💯",
      rating: 5,
      photo: "/happy-woman-professional.jpg",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-[#FFF8DC]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#4CAF50] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">💬 Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Our Customers Love Us! ❤️</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Don't just take our word for it - here's what our happy customers say!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-white rounded-3xl border-4 border-[#87CEEB] shadow-lg hover-wiggle relative animate-bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Speech bubble pointer */}
              <div className="absolute -top-4 left-8 w-8 h-8 bg-white border-l-4 border-t-4 border-[#87CEEB] transform rotate-45"></div>

              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <img
                    src={testimonial.photo || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-[#FFA500] shadow-md"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#333] text-lg">{testimonial.name}</h4>
                  <p className="text-[#555] text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      d="M12 2 L15 8.5 L22 9.5 L17 14.5 L18 21.5 L12 18 L6 21.5 L7 14.5 L2 9.5 L9 8.5 Z"
                      fill="#FFA500"
                      stroke="#333"
                      strokeWidth="1"
                    />
                  </svg>
                ))}
              </div>

              <p className="text-[#555] leading-relaxed text-pretty">{testimonial.text}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-[#FF6B6B] text-white px-8 py-4 rounded-full shadow-lg transform rotate-1">
            <p className="font-bold text-2xl">⭐ 500+ Five-Star Reviews! ⭐</p>
          </div>
        </div>
      </div>
    </section>
  )
}
