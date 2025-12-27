"use client"

export function Footer() {
  return (
    <footer id="contact" className="bg-[#87CEEB] text-white pt-16 pb-8 rounded-t-[3rem] border-t-8 border-[#4CAF50]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover-wiggle">
                <svg viewBox="0 0 100 100" className="w-12 h-12">
                  <path
                    d="M40 20 L40 40 L20 40 L20 60 L40 60 L40 80 L60 80 L60 60 L80 60 L80 40 L60 40 L60 20 Z"
                    fill="#FFA500"
                    stroke="#333"
                    strokeWidth="3"
                  />
                  <circle cx="50" cy="50" r="8" fill="#87CEEB" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Happy Pipes</h3>
                <p className="text-sm">Since 2005 🎉</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Your friendly neighborhood plumbers, always ready to help with a smile! 😊
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span>🔧</span> Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Emergency Repairs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Drain Cleaning
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Water Heater Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Leak Detection
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Bathroom Remodeling
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span>ℹ️</span> Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFA500] transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span>📞</span> Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span>📱</span>
                <a href="tel:5551234567" className="hover:text-[#FFA500] transition-colors font-bold">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:info@happypipes.com" className="hover:text-[#FFA500] transition-colors">
                  info@happypipes.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>
                  123 Main Street
                  <br />
                  Your City, ST 12345
                </span>
              </li>
            </ul>

            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover-wiggle shadow-md"
              >
                <span className="text-[#87CEEB] text-xl">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover-wiggle shadow-md"
              >
                <span className="text-[#87CEEB] text-xl">𝕏</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover-wiggle shadow-md"
              >
                <span className="text-[#87CEEB] text-xl">in</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-4 border-dashed border-white/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 Happy Pipes Plumbing. All rights reserved. Made with ❤️</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#FFA500] transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-[#FFA500] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-block bg-[#FFA500] px-6 py-3 rounded-full shadow-lg transform rotate-1">
            <p className="font-bold">🌟 We're here for you 24/7! Call anytime! 🌟</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
