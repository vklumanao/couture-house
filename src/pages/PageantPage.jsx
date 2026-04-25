import { Link } from "react-router-dom"
import CTASection from "../components/CTASection"
import GalleryGrid from "../components/GalleryGrid"
import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"
import { galleries } from "../data/content"

function PageantPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Pageant Couture"
        subtitle="Stage-focused gowns created for radiance, confidence, and unforgettable runway impact."
        image="https://images.unsplash.com/photo-1583391733981-84939aee5f93?auto=format&fit=crop&w=1700&q=80"
      />

      <section className="py-20 md:py-24">
        <div className="luxury-container grid gap-10 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div>
            <p className="label-text">Pageant Atelier</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Command the stage with movement, light, and proportion.</h2>
            <p className="mt-6 text-sm leading-relaxed theme-muted md:text-base">
              Our pageant gowns are engineered to perform under lights and cameras, balancing dramatic detail,
              strategic shaping, and couture finishes that amplify elegance and confidence.
            </p>
            <Link to="/contact" className="btn-outline mt-8">
              Inquire for Pageant Couture
            </Link>
          </div>
          <GalleryGrid images={galleries.pageant} altPrefix="Pageant couture look" />
        </div>
      </section>

      <CTASection
        title="When the spotlight arrives, your gown should speak first."
        description="Work with TOM MONDALO to craft a couture pageant piece tailored for performance and poise."
        buttonLabel="Inquire for Pageant Couture"
        buttonLink="/contact"
      />
    </PageTransition>
  )
}

export default PageantPage


