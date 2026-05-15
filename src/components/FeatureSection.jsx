import './FeatureSection.css'

const features = [
  {
    title: 'Unified workspace',
    detail: 'Manage AI tools, prompts, and workflows from a single, collaborative hub.',
  },
  {
    title: 'Instant automation',
    detail: 'Build reusable automations with templates that adapt to your team’s needs.',
  },
  {
    title: 'Data-backed decisions',
    detail: 'Turn model outputs into actionable insights with dashboards and results tracking.',
  },
  {
    title: 'Secure by design',
    detail: 'Control access, audit actions, and keep AI workflows safe for enterprise use.',
  },
]

export default function FeatureSection() {
  return (
    <section className="feature-section" id="features">
      <div className="feature-intro">
        <p className="eyebrow">Designed for creators and teams</p>
        <h2>Everything you need for AI-powered work.</h2>
        <p>
          AITOOLS brings design, code, voice, data, and automation together so
          every project moves from idea to launch with confidence.
        </p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <div key={feature.title} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
