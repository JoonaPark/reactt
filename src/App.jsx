import React from 'react'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <section className="hero">
        <div className="hero-copy">
          <span className="badge">Portfolio Landing</span>
          <h1>Crafting polished digital experiences for modern brands.</h1>
          <p>
            I build one-page portfolio websites with clean interactions, strong
            visual hierarchy, and smooth mobile-first responsiveness.
            Present your story clearly and make it easy for visitors to take action.
          </p>
          <div className="cta-group">
            <button className="button-primary">View My Work</button>
            <button className="button-secondary">Contact Me</button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div>
              <h2>Featured project</h2>
              <p>
                A brand landing page with subtle motion, strong typography,
                and conversion-ready calls-to-action designed for portfolio
                engagement.
              </p>
            </div>
            <div className="stats">
              <div className="stat">
                <strong>12+</strong>
                Case studies
              </div>
              <div className="stat">
                <strong>5</strong>
                Years experience
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cards">
          <article className="card">
            <h3>Design Systems</h3>
            <p>
              Consistent visual language, refined spacing, and responsive UI
              structure that scales from mobile to desktop.
            </p>
          </article>
          <article className="card">
            <h3>Brand Messaging</h3>
            <p>
              Clear headlines, strong storytelling, and polished content blocks
              to keep your visitors engaged.
            </p>
          </article>
          <article className="card">
            <h3>Fast Delivery</h3>
            <p>
              Optimized frontend code and fast-loading bundle delivery for a
              seamless first impression.
            </p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Your Name — Portfolio landing page built with React + Vite</p>
        <p>Designed for modern personal branding.</p>
      </footer>
    </div>
  )
}
