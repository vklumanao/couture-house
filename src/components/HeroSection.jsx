import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const heroImage =
  "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1800&q=80"

function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(17,17,17,.83), rgba(17,17,17,.45)), url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="luxury-container text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52 }}
          className="label-text text-white/65"
        >
          Filipino Couture House
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.1 }}
          className="mx-auto mt-4 max-w-4xl text-5xl leading-[1.05] md:text-7xl"
        >
          TOM MONDALO
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.2 }}
          className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-white/85 md:text-lg"
        >
          Filipino Couture House for Bridal, Formal, and Pageant Excellence
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/collections" className="btn-primary">
            View Collections
          </Link>
          <Link to="/contact" className="btn-secondary">
            Make an Inquiry
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

