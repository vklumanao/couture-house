import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"

function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        title="About TOM MONDALO"
        subtitle="A Filipino couture house in Mindanao devoted to elegance, craftsmanship, and personal expression."
        image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-20 md:py-24">
        <div className="luxury-container grid gap-8 md:grid-cols-2">
          <article className="surface-card p-8 md:p-10">
            <p className="label-text">Brand Story</p>
            <p className="mt-4 text-sm leading-relaxed theme-muted md:text-base">
              Founded with a vision to elevate Filipino couture from Mindanao to the world, TOM MONDALO crafts garments that embody modern refinement while honoring local artistry and detail.
            </p>
          </article>

          <article className="surface-card p-8 md:p-10">
            <p className="label-text">Design Philosophy</p>
            <p className="mt-4 text-sm leading-relaxed theme-muted md:text-base">
              Each silhouette is designed around individuality, balancing architectural structure with graceful movement to ensure the wearer feels seen, poised, and unforgettable.
            </p>
          </article>

          <article className="surface-card p-8 md:p-10">
            <p className="label-text">Craftsmanship</p>
            <p className="mt-4 text-sm leading-relaxed theme-muted md:text-base">
              We combine couture pattern-making, hand-applied embellishment, and precision fittings to create statement pieces built with patience, discipline, and artistic intent.
            </p>
          </article>

          <article className="surface-card p-8 md:p-10">
            <p className="label-text">Worldwide Inquiries</p>
            <p className="mt-4 text-sm leading-relaxed theme-muted md:text-base">
              While based in Mindanao, TOM MONDALO accepts inquiries worldwide, offering remote consultations and structured couture processes for local and international clients.
            </p>
          </article>
        </div>
      </section>
    </PageTransition>
  )
}

export default AboutPage


