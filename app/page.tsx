'use client'
import { useRouter } from "next/navigation";
export default function Home() {
  const router=useRouter()
  const handleContactUs=()=>{
    router.push('/contact')
  }
  const handleConsultation=()=>{
    router.push('/contact')
  }
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1>Building Modern Software Solutions</h1>
        <p>
          We help businesses grow using scalable, secure, and high-performance
          software.
        </p>
        <button className="btn" onClick={handleConsultation}>Get a Free Consultation</button>
      </section>

      {/* Features */}
      <section className="features">
        <div>
          <h3>🚀 Fast Development</h3>
          <p>Quick delivery using modern technologies.</p>
        </div>
        <div>
          <h3>🔒 Secure Solutions</h3>
          <p>Security best practices built-in.</p>
        </div>
        <div>
          <h3>☁️ Cloud Ready</h3>
          <p>Scalable and cloud-native systems.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Let’s Build Something Great Together</h2>
        <button className="btn light" onClick={handleContactUs}>Contact Us</button>
      </section>
    </>
  );
}
