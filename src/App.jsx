import Hero, { Header } from './components/Hero.jsx'
import { Declaration, Marquee, Stats, Strategy, History, Admission, Footer } from './components/Sections.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Declaration />
        <Marquee />
        <Stats />
        <Strategy />
        <Marquee />
        <History />
        <Admission />
      </main>
      <Footer />
    </>
  )
}
