import { About } from "@/components/about"
import { ContactForm } from "@/components/contact-form"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <About />
      <ContactForm />
    </>
  )
}
