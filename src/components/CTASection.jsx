import { Link } from "react-router-dom"

function CTASection({ title, description, buttonLabel, buttonLink }) {
  return (
    <section className="cta-shell">
      <div className="luxury-container text-center">
        <p className="label-text text-white/60">Consultation</p>
        <h2 className="mt-4 text-4xl md:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">{description}</p>
        <Link to={buttonLink} className="btn-primary mt-10">
          {buttonLabel}
        </Link>
      </div>
    </section>
  )
}

export default CTASection

