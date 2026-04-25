import { motion } from "framer-motion"

function AboutSection() {
  return (
    <section className="py-20 md:py-24">
      <div className="luxury-container grid gap-10 lg:grid-cols-[1.1fr,1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <p className="label-text">Craftsmanship</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
            Rooted in Filipino artistry, tailored for modern elegance.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed theme-muted md:text-base">
            Every TOM MONDALO piece begins with story and silhouette. From sculpted bodices to meticulous embellishment,
            our atelier in Mindanao creates couture garments that honor individuality while reflecting the grace of Filipino design.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed theme-muted md:text-base">
            We welcome private consultations for brides, formal clients, and titleholders from across the Philippines and around the world.
          </p>
        </motion.div>
        <motion.img
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=80"
          alt="Luxury couture detail"
          className="h-[520px] w-full object-cover shadow-luxe"
        />
      </div>
    </section>
  )
}

export default AboutSection


