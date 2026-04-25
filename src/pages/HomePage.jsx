import AboutSection from "../components/AboutSection"
import CollectionCard from "../components/CollectionCard"
import CTASection from "../components/CTASection"
import HeroSection from "../components/HeroSection"
import PageTransition from "../components/PageTransition"
import { featuredCollections } from "../data/content"

function HomePage() {
  return (
    <PageTransition>
      <HeroSection />

      <section className="py-20 md:py-24">
        <div className="luxury-container text-center">
          <p className="label-text">Introduction</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-4xl leading-tight md:text-5xl">
            A couture house where precision, elegance, and Filipino identity meet.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed theme-muted md:text-base">
            TOM MONDALO is a Filipino couture house based in Mindanao, creating refined bridal, formal, and pageant pieces for clients who seek elegance, presence, and individuality.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div className="luxury-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="label-text">Featured Collections</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Signature categories</h2>
            </div>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {featuredCollections.map((collection) => (
              <CollectionCard key={collection.title} {...collection} />
            ))}
          </div>
        </div>
      </section>

      <AboutSection />

      <CTASection
        title="Reserve your private design consultation."
        description="From first sketch to final fitting, each piece is crafted to celebrate your story with confidence and distinction."
        buttonLabel="Make an Inquiry"
        buttonLink="/contact"
      />
    </PageTransition>
  )
}

export default HomePage


