import Navbar from './Navbar'
import Footer from './Footer'

export default function LandingLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </div>
  )
}
