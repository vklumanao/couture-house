import { Link } from "react-router-dom"
import CTASection from "../components/CTASection"
import GalleryGrid from "../components/GalleryGrid"
import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"
import { galleries } from "../data/content"

function BridalPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Bridal Couture"
        subtitle="Custom bridal gowns designed with grace, structure, and meaningful detail for your most important day."
        image="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1700&q=80"
      />

      <section className="py-20 md:py-24">
        <div className="luxury-container grid gap-10 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div>
            <p className="label-text">Bridal Atelier</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Tailored for your story, handcrafted for timeless photographs.</h2>
            <p className="mt-6 text-sm leading-relaxed theme-muted md:text-base">
              From elegant ceremony gowns to dramatic reception looks, our bridal process includes silhouette development,
              custom detailing, and couture fittings that prioritize comfort, confidence, and heirloom quality.
            </p>
            <Link to="/contact" className="btn-outline mt-8">
              Start Your Bridal Inquiry
            </Link>
          </div>
          <GalleryGrid images={galleries.bridal} altPrefix="Bridal couture look" />
        </div>
      </section>

      <CTASection
        title="Your gown should feel as extraordinary as your moment."
        description="Begin with a private consultation and let our atelier shape a bridal piece made exclusively for you."
        buttonLabel="Start Your Bridal Inquiry"
        buttonLink="/contact"
      />
    </PageTransition>
  )
}

export default BridalPage


