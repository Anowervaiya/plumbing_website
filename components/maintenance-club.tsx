"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function MaintenanceClub() {
  const benefits = [
    "✓ Annual plumbing inspection",
    "✓ Priority emergency service",
    "✓ 15% off all repairs",
    "✓ No overtime charges",
    "✓ Water heater flush",
    "✓ Drain maintenance",
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF8DC] to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#4CAF50] text-white px-6 py-2 rounded-full mb-4 transform rotate-2 shadow-lg">
            <span className="font-bold">💎 Maintenance Club</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">Join Our VIP Club! 🌟</h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Get exclusive benefits and keep your plumbing in perfect shape year-round!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-[#87CEEB] to-[#4CAF50] border-4 border-white shadow-2xl rounded-3xl animate-bounce-in">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-white rounded-3xl p-6 shadow-lg mb-6 transform -rotate-2">
                  <img src="/illustrated-vip-membership-card-plumbing.jpg" alt="Membership card" className="w-full" />
                </div>
              </div>

              <div className="text-white">
                <h3 className="text-3xl font-bold mb-6 text-balance">Member Benefits Include:</h3>
                <div className="space-y-3 mb-6">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-white/20 px-4 py-3 rounded-full backdrop-blur-sm"
                    >
                      <span className="text-2xl">✓</span>
                      <span className="font-bold text-lg">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white text-[#333] p-6 rounded-3xl shadow-lg mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#555]">Only</p>
                      <p className="text-4xl font-bold text-[#FFA500]">
                        $199<span className="text-xl">/year</span>
                      </p>
                      <p className="text-sm text-[#555]">Save hundreds on repairs!</p>
                    </div>
                    <div className="text-6xl">🎉</div>
                  </div>
                </div>

                <Button className="w-full bg-[#FFA500] hover:bg-[#FF6B6B] text-white text-xl font-bold py-7 rounded-full shadow-lg hover-wiggle">
                  Join Now & Save!
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
