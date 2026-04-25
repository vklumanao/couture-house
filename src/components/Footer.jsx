import { Link } from "react-router-dom"
import BrandLogo from "./BrandLogo"

function Footer() {
  return (
    <footer className="site-footer">
      <div className="luxury-container grid gap-10 md:grid-cols-3">
        <div>
          <BrandLogo variant="light" withTagline className="block w-[230px]" />
          <p className="mt-6 text-sm text-white/70">Bridal | Formal | Pageant</p>
          <p className="mt-2 text-sm text-white/70">Based in Mindanao | Worldwide Inquiries</p>
        </div>

        <div>
          <p className="label-text text-white/60">Quick Links</p>
          <div className="mt-5 flex flex-col gap-2 text-sm">
            <Link to="/about" className="hover:text-champagne">About</Link>
            <Link to="/collections" className="hover:text-champagne">Collections</Link>
            <Link to="/bridal" className="hover:text-champagne">Bridal</Link>
            <Link to="/formal" className="hover:text-champagne">Formal</Link>
            <Link to="/pageant" className="hover:text-champagne">Pageant</Link>
            <Link to="/contact" className="hover:text-champagne">Inquiry</Link>
          </div>
        </div>

        <div>
          <p className="label-text text-white/60">Social</p>
          <div className="mt-5 flex flex-col gap-2 text-sm">
            <a href="#" className="hover:text-champagne">Facebook</a>
            <a href="#" className="hover:text-champagne">Instagram</a>
            <a href="#" className="hover:text-champagne">TikTok</a>
            <a href="mailto:atelier@tommondalo.com" className="hover:text-champagne">
              atelier@tommondalo.com
            </a>
            <a href="tel:+639000000000" className="hover:text-champagne">+63 900 000 0000</a>
          </div>
        </div>
      </div>
      <div className="luxury-container mt-10 border-t border-white/10 pt-6 text-xs text-white/55">
        © {new Date().getFullYear()} TOM MONDALO. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
