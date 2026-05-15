const posts = [
  { title: 'AI workflows for faster launches', link: '#' },
  { title: 'Design better interfaces with icons', link: '#' },
  { title: 'Why teams choose one AI toolkit', link: '#' },
]

import './Blog.css'

export default function Blog() {
  return (
    <section className="page-section blog-section" id="blog">
      <div className="section-header">
        <p className="eyebrow">Blog</p>
        <h2>Latest from the AITOOLS blog.</h2>
      </div>
      <div className="card-grid">
        {posts.map((post) => (
          <a key={post.title} className="blog-card" href={post.link}>
            <h3>{post.title}</h3>
          </a>
        ))}
      </div>
    </section>
  )
}
