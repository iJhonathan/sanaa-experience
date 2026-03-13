import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import MetodoSanaa from './components/MetodoSanaa'
import Technologies from './components/Technologies'
import Specialists from './components/Specialists'
import Blog from './components/Blog'
import Appointment from './components/Appointment'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <MetodoSanaa />
        <Technologies />
        <Specialists />
        <Blog />
        <Appointment />
      </main>
      <Footer />
    </div>
  )
}

export default App
