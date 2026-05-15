import './SignIn.css'

export default function SignIn() {
  return (
    <section className="page-section signin-section" id="signin">
      <div className="section-header">
        <p className="eyebrow">Sign in</p>
        <h2>Access your AITOOLS workspace.</h2>
      </div>
      <div className="signin-panel">
        <button className="button primary">Sign in to AITOOLS</button>
      </div>
    </section>
  )
}
