import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TrustStrip } from "@/components/trust-strip"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Team } from "@/components/team"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { BeforeAfter } from "@/components/before-after"
import { ServiceMap } from "@/components/service-map"
import { KidsCorner } from "@/components/kids-corner"
import { MaintenanceClub } from "@/components/maintenance-club"
import { Blog } from "@/components/blog"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <Team />
        <WhyChooseUs />
        <Testimonials />
        <BeforeAfter />
        <ServiceMap />
        <KidsCorner />
        <MaintenanceClub />
        <Blog />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
