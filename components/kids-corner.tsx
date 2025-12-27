"use client"

import { Card } from "@/components/ui/card"

export function KidsCorner() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#FFA500] text-white px-6 py-2 rounded-full mb-4 transform -rotate-2 shadow-lg">
            <span className="font-bold">🎨 Kids Corner</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">
            Fun Plumbing Facts for Kids! 🚰
          </h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Teaching the next generation about the wonderful world of plumbing!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-[#E5F5FF] border-4 border-[#87CEEB] rounded-3xl shadow-lg hover-wiggle text-center animate-bounce-in">
            <div className="text-6xl mb-4">💧</div>
            <h3 className="text-xl font-bold text-[#333] mb-3 text-balance">Did You Know?</h3>
            <p className="text-[#555] leading-relaxed text-pretty">
              A leaky faucet can waste 3,000 gallons of water per year! That's enough to fill a swimming pool! 🏊
            </p>
          </Card>

          <Card
            className="p-6 bg-[#FFE5E5] border-4 border-[#FF6B6B] rounded-3xl shadow-lg hover-wiggle text-center animate-bounce-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="text-6xl mb-4">🚽</div>
            <h3 className="text-xl font-bold text-[#333] mb-3 text-balance">Cool Fact!</h3>
            <p className="text-[#555] leading-relaxed text-pretty">
              Toilets use about 27% of all water in your home. Modern toilets use way less than old ones! 🌊
            </p>
          </Card>

          <Card
            className="p-6 bg-[#E8F5E9] border-4 border-[#4CAF50] rounded-3xl shadow-lg hover-wiggle text-center animate-bounce-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="text-6xl mb-4">🔧</div>
            <h3 className="text-xl font-bold text-[#333] mb-3 text-balance">Fun Tip!</h3>
            <p className="text-[#555] leading-relaxed text-pretty">
              Never flush toys, paper towels, or wipes down the toilet - only toilet paper! 🚫
            </p>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <img
            src="/cartoon-kids-learning-about-plumbing-colorful-illu.jpg"
            alt="Kids learning about plumbing"
            className="mx-auto max-w-2xl w-full rounded-3xl shadow-lg border-4 border-[#FFA500]"
          />
        </div>
      </div>
    </section>
  )
}
