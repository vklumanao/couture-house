import logoDark from "../assets/logo-dark.svg"
import logoLight from "../assets/logo-light.svg"
import logoDarkPng from "../assets/logo-dark.png"
import logoLightPng from "../assets/logo-light.png"

function BrandLogo({ variant = "light", className = "", withTagline = false }) {
  const src = variant === "dark" ? logoDark : logoLight
  const fallback = variant === "dark" ? logoDarkPng : logoLightPng
  const alt = withTagline ? "TOM MONDALO Filipino Couture House" : "TOM MONDALO"

  return (
    <picture className={className}>
      <source srcSet={src} type="image/svg+xml" />
      <img src={fallback} alt={alt} className="h-auto w-full object-contain" />
    </picture>
  )
}

export default BrandLogo
