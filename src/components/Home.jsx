import './Home.css'
import IconGrid from './IconGrid.jsx'

export default function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-copy">
      
        <h1>AI training for Students and creators</h1>
        <p>
          Discover practical AI courses, tools, and learning paths that help you
          build smarter workflows and faster product experiences.
        </p>
      </div>
      <div className="home-visual" aria-hidden="true">
        <div className="visual-card large">AI</div>
        <div className="visual-card small">TOOLS</div>
      </div>
      <IconGrid />
    </section>
  )
}
