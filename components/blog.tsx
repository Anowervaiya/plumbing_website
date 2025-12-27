"use client"

import { Card } from "@/components/ui/card"

export function Blog() {
  const posts = [
    {
      title: "5 Signs You Need a New Water Heater",
      category: "Tips",
      icon: "♨️",
      color: "#FFA500",
      image: "/water-heater-illustration.jpg",
    },
    {
      title: "How to Prevent Frozen Pipes This Winter",
      category: "Maintenance",
      icon: "❄️",
      color: "#87CEEB",
      image: "/frozen-pipes-illustration.jpg",
    },
    {
      title: "DIY Plumbing: What You Can (and Can't) Do",
      category: "Guide",
      icon: "🔧",
      color: "#4CAF50",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#87CEEB] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">📚 Blog & Tips</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Helpful Plumbing Tips! 💡</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Expert advice to keep your plumbing running smoothly!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <Card
              key={index}
              className="overflow-hidden border-4 border-white shadow-lg rounded-3xl hover-wiggle bg-[#FFF8DC] animate-bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
                <div
                  className="absolute top-4 left-4 px-4 py-2 rounded-full shadow-md flex items-center gap-2"
                  style={{ backgroundColor: post.color }}
                >
                  <span className="text-2xl">{post.icon}</span>
                  <span className="font-bold text-white">{post.category}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#333] mb-3 text-balance">{post.title}</h3>
                <button
                  className="text-white font-bold px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  style={{ backgroundColor: post.color }}
                >
                  Read More →
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
