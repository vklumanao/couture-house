import InquiryForm from "../components/InquiryForm"
import PageHeader from "../components/PageHeader"
import PageTransition from "../components/PageTransition"

function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Contact & Inquiry"
        subtitle="Tell us about your event and vision. We welcome local and worldwide couture inquiries."
        image="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1700&q=80"
      />
      <InquiryForm />
    </PageTransition>
  )
}

export default ContactPage

