import './AiToolCard.css'

export default function AiToolCard({ tool }) {
  return (
    <article className="tool-card">
      <span className={`tool-icon ${tool.color}`} aria-hidden="true">
        {tool.icon}
      </span>
      <p>{tool.name}</p>
    </article>
  )
}
