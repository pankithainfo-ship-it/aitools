const services = [
  'AI design assets',
  'Natural language automation',
  'Data and analytics tools',
  'Content generation engine',
]

import './Services.css'

export default function Services() {
  return (
    <section className="page-section services-section" id="services">
      <div className="section-header">
        <p className="eyebrow">Services</p>
        <h2>The AI capabilities we offer.</h2>
      </div>
      <div className="card-grid">
        {services.map((service) => (
          <div key={service} className="feature-card">
            <h3>{service}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}
