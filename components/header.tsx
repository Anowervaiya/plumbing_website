"use client"

import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm shadow-lg rounded-b-[2rem] border-b-4 border-[#87CEEB]">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-[#87CEEB] rounded-full flex items-center justify-center shadow-lg hover-wiggle">
            <svg viewBox="0 0 100 100" className="w-12 h-12">
              <path
                d="M40 20 L40 40 L20 40 L20 60 L40 60 L40 80 L60 80 L60 60 L80 60 L80 40 L60 40 L60 20 Z"
                fill="#FFA500"
                stroke="#333"
                strokeWidth="3"
              />
              <circle cx="50" cy="50" r="8" fill="#FFF" />
              <circle cx="35" cy="35" r="3" fill="#333" />
              <path d="M55 35 Q60 30 65 35" stroke="#333" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#333] text-balance">Happy Pipes Plumbing</h1>
            <p className="text-sm text-[#4CAF50] font-semibold">Fixing leaks, spreading smiles! 😊</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-[#333] hover:text-[#87CEEB] font-semibold transition-colors">
            Services
          </a>
          <a href="#team" className="text-[#333] hover:text-[#87CEEB] font-semibold transition-colors">
            Our Team
          </a>
          <a href="#testimonials" className="text-[#333] hover:text-[#87CEEB] font-semibold transition-colors">
            Reviews
          </a>
          <a href="#contact" className="text-[#333] hover:text-[#87CEEB] font-semibold transition-colors">
            Contact
          </a>
        </nav>

        <Button className="bg-[#FF6B6B] hover:bg-[#FFA500] text-white rounded-full px-6 py-6 shadow-lg font-bold hover-wiggle">
          <Phone className="mr-2" />
          Call Now!
        </Button>
      </div>
    </header>
  )
}
