import { motion } from "framer-motion"

function GalleryGrid({ images, altPrefix = "Couture Look" }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <motion.figure
          key={`${image}-${index}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          className="group relative h-72 overflow-hidden"
        >
          <img
            src={image}
            alt={`${altPrefix} ${index + 1}`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100" />
        </motion.figure>
      ))}
    </div>
  )
}

export default GalleryGrid

