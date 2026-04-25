import { Link } from "react-router-dom"
import CTASection from "../components/CTASection"
import GalleryGrid from "../components/GalleryGrid"
import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"
import { galleries } from "../data/content"

function FormalPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Formal Wear"
        subtitle="Evening gowns and formal dresses for milestone celebrations, galas, and distinguished occasions."
        image="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1700&q=80"
      />

      <section className="py-20 md:py-24">
        <div className="luxury-container grid gap-10 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div>
            <p className="label-text">Formal Couture</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">A polished silhouette for moments that demand presence.</h2>
            <p className="mt-6 text-sm leading-relaxed theme-muted md:text-base">
              Designed for black-tie affairs and special occasions, our formal wear focuses on flattering cut,
              fluid movement, and understated luxury that remains timeless long after the event.
            </p>
            <Link to="/contact" className="btn-outline mt-8">
              Inquire for Formal Wear
            </Link>
          </div>
          <GalleryGrid images={galleries.formal} altPrefix="Formal couture look" />
        </div>
      </section>

      <CTASection
        title="Define your evening signature with couture precision."
        description="Book a consultation to commission a formal piece shaped to your style, occasion, and confidence."
        buttonLabel="Inquire for Formal Wear"
        buttonLink="/contact"
      />
    </PageTransition>
  )
}

export default FormalPage


