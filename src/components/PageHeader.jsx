import { motion } from "framer-motion"

function PageHeader({ title, subtitle, image }) {
  return (
    <section
      className="relative isolate flex min-h-[52vh] items-end overflow-hidden pt-24"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(17,17,17,.72), rgba(17,17,17,.3)), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="luxury-container pb-16 pt-20 text-white md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="label-text text-white/70"
        >
          TOM MONDALO
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.1 }}
          className="mt-3 max-w-4xl text-5xl leading-tight md:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.2 }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 md:text-base"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  )
}

export default PageHeader

