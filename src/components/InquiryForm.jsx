import { useMemo, useState } from "react"

const initialState = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  location: "",
  budget: "",
  message: "",
  inspirationFile: "",
}

function InquiryForm() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const formspreeEndpoint = useMemo(() => "https://formspree.io/f/your-form-id", [])

  const validate = () => {
    const nextErrors = {}

    if (!formData.fullName.trim()) nextErrors.fullName = "Full name is required."
    if (!formData.email.trim()) nextErrors.email = "Email address is required."
    if (!formData.phone.trim()) nextErrors.phone = "Phone number is required."
    if (!formData.eventType) nextErrors.eventType = "Please select an event type."
    if (!formData.eventDate) nextErrors.eventDate = "Please choose your event date."
    if (!formData.location.trim()) nextErrors.location = "Event location is required."
    if (!formData.budget.trim()) nextErrors.budget = "Budget range is required."
    if (!formData.message.trim()) nextErrors.message = "Please share your vision."

    return nextErrors
  }

  const onChange = (event) => {
    const { name, value, files } = event.target
    if (name === "inspirationFile") {
      setFormData((prev) => ({ ...prev, inspirationFile: files?.[0]?.name || "" }))
      return
    }
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setSubmitted(true)
    setFormData(initialState)
  }

  const fieldClass = "form-field px-4 py-3 text-sm outline-none"

  return (
    <section className="py-20">
      <div className="luxury-container grid gap-12 lg:grid-cols-[1fr,1.2fr]">
        <aside>
          <p className="label-text">Inquiry</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Begin your couture consultation.</h2>
          <p className="mt-5 text-sm leading-relaxed theme-muted md:text-base">
            Share your event details, design direction, and timeline. Our team will respond with private consultation options.
          </p>
          <div className="mt-8 space-y-3 text-sm theme-muted">
            <p>Based in Mindanao</p>
            <p>Worldwide inquiries accepted</p>
            <p>Email: atelier@tommondalo.com</p>
            <p>Phone: +63 900 000 0000</p>
            <div className="pt-2">
              <p>Social: Facebook | Instagram | TikTok</p>
            </div>
          </div>
        </aside>

        <div className="surface-card p-7 md:p-10">
          <form action={formspreeEndpoint} method="POST" onSubmit={onSubmit} className="grid gap-5">
            <div>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={onChange}
                className={fieldClass}
              />
              {errors.fullName ? <p className="mt-1 text-xs text-red-700">{errors.fullName}</p> : null}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={onChange}
                  className={fieldClass}
                />
                {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={onChange}
                  className={fieldClass}
                />
                {errors.phone ? <p className="mt-1 text-xs text-red-700">{errors.phone}</p> : null}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={onChange}
                  className={fieldClass}
                >
                  <option value="">Event Type</option>
                  <option value="Bridal">Bridal</option>
                  <option value="Formal">Formal</option>
                  <option value="Pageant">Pageant</option>
                  <option value="Other">Other</option>
                </select>
                {errors.eventType ? <p className="mt-1 text-xs text-red-700">{errors.eventType}</p> : null}
              </div>
              <div>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={onChange}
                  className={fieldClass}
                />
                {errors.eventDate ? <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p> : null}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={formData.location}
                  onChange={onChange}
                  className={fieldClass}
                />
                {errors.location ? <p className="mt-1 text-xs text-red-700">{errors.location}</p> : null}
              </div>
              <div>
                <input
                  type="text"
                  name="budget"
                  placeholder="Budget Range"
                  value={formData.budget}
                  onChange={onChange}
                  className={fieldClass}
                />
                {errors.budget ? <p className="mt-1 text-xs text-red-700">{errors.budget}</p> : null}
              </div>
            </div>

            <div>
              <textarea
                name="message"
                rows="5"
                placeholder="Message / Design Inspiration"
                value={formData.message}
                onChange={onChange}
                className={fieldClass}
              />
              {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
            </div>

            <label className="surface-soft block border-dashed p-4 text-sm theme-muted">
              Optional Inspiration Upload
              <input type="file" name="inspirationFile" onChange={onChange} className="mt-3 block w-full text-sm" />
              <span className="mt-2 block text-xs">Attach pegs, references, or mood images (placeholder integration).</span>
            </label>

            <p className="text-xs theme-muted">
              Integration ready: replace the Formspree endpoint with your own, or connect the same fields to EmailJS.
            </p>

            <button type="submit" className="btn-outline w-full">
              Submit Inquiry
            </button>

            {submitted ? (
              <p className="text-sm text-green-700">Inquiry draft received. We will contact you after form integration is connected.</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  )
}

export default InquiryForm


