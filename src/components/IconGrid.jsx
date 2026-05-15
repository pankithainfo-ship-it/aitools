import './IconGrid.css'
import AiToolCard from './AiToolCard.jsx'
import aiTools from '../data/aiTools.js'

export default function IconGrid() {
  return (
    <section className="tool-grid-section" id="tools">
      <div className="section-header">
        <p className="eyebrow">20 AI icons</p>
        <h2>Our AI icon library</h2>
      </div>
      <div className="tool-grid">
        {aiTools.map((tool) => (
          <AiToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  )
}
