import { motion } from "framer-motion"
import { Link } from "react-router-dom"

function CollectionCard({ title, description, image, link }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="surface-card group overflow-hidden"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-70" />
      </div>
      <div className="space-y-4 px-6 py-7 md:px-8">
        <h3 className="text-3xl">{title}</h3>
        <p className="text-sm leading-relaxed theme-muted">{description}</p>
        <Link to={link} className="btn-outline">
          Explore
        </Link>
      </div>
    </motion.article>
  )
}

export default CollectionCard


