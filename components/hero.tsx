"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-[#FFF8DC] to-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-bounce-in">
            <div className="inline-block bg-[#4CAF50] text-white px-6 py-3 rounded-full shadow-lg transform -rotate-2">
              <p className="font-bold">⭐ Serving Happy Customers Since 2005!</p>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-[#333] leading-tight text-balance">
              Your Friendly Neighborhood Plumbers! 🔧
            </h1>

            <div className="relative inline-block">
              <div className="absolute -left-4 -top-2 w-24 h-24 bg-[#87CEEB] rounded-full opacity-20 animate-pulse"></div>
              <p className="text-xl text-[#555] leading-relaxed relative z-10 text-pretty">
                Got a drip? Need a fix? We're here to help with a smile! Professional plumbing service you can trust. 💧
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="bg-[#FFA500] hover:bg-[#FF6B6B] text-white rounded-full px-8 py-7 text-lg shadow-lg font-bold hover-wiggle">
                Get Free Quote
                <ArrowRight className="ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-4 border-[#87CEEB] text-[#87CEEB] hover:bg-[#87CEEB] hover:text-white rounded-full px-8 py-7 text-lg font-bold hover-wiggle bg-transparent"
              >
                <Phone className="mr-2" />
                (555) 123-4567
              </Button>
            </div>
          </div>

          <div className="relative animate-bounce-in">
            <div className="relative">
              <img
                src="/friendly-cartoon-plumber-character-waving-with-wre.jpg"
                alt="Happy plumber mascot"
                className="w-full max-w-md mx-auto hover-wiggle"
              />
              <div className="absolute top-10 -right-4 bg-white border-4 border-[#87CEEB] rounded-3xl p-4 shadow-xl transform rotate-6 animate-pulse">
                <p className="text-2xl font-bold text-[#FFA500]">24/7</p>
                <p className="text-sm font-semibold text-[#333]">Available!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="#87CEEB" />
        </svg>
      </div>
      <div className="absolute top-20 right-10 w-24 h-24 opacity-20">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="#4CAF50" />
        </svg>
      </div>
    </section>
  )
}
