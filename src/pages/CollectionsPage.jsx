import CollectionCard from "../components/CollectionCard"
import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"
import { featuredCollections } from "../data/content"

function CollectionsPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Collections"
        subtitle="Explore TOM MONDALO's couture pillars: Bridal Couture, Formal Wear, and Pageant Gowns."
        image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1700&q=80"
      />

      <section className="py-20 md:py-24">
        <div className="luxury-container">
          <div className="grid gap-7 md:grid-cols-3">
            {featuredCollections.map((collection) => (
              <CollectionCard key={collection.title} {...collection} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div className="luxury-container">
          <p className="label-text">Gallery Preview</p>
          <div className="mt-6 grid gap-5 md:grid-cols-5">
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
              alt="Collection editorial 1"
              className="h-80 w-full object-cover md:col-span-3"
            />
            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
              alt="Collection editorial 2"
              className="h-80 w-full object-cover md:col-span-2"
            />
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
              alt="Collection editorial 3"
              className="h-80 w-full object-cover md:col-span-2"
            />
            <img
              src="https://images.unsplash.com/photo-1583391733981-84939aee5f93?auto=format&fit=crop&w=1200&q=80"
              alt="Collection editorial 4"
              className="h-80 w-full object-cover md:col-span-3"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default CollectionsPage

