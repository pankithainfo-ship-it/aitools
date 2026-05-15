const testimonials = [
  {
    name: 'Nina Patel',
    quote: 'AITOOLS helped our team launch faster and collaborate more clearly.',
  },
  {
    name: 'Marcus Lee',
    quote: 'The icon library and tools make every prototype feel polished.',
  },
  {
    name: 'Leah Kim',
    quote: 'I love how everything feels cohesive — from AI utilities to page layout.',
  },
]

import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="page-section testimonials-section" id="testimonials">
      <div className="section-header">
        <p className="eyebrow">Testimonials</p>
        <h2>What teams say about AITOOLS.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div key={item.name} className="testimonial-card">
            <p>“{item.quote}”</p>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
