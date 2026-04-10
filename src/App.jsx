import { useState, useEffect } from 'react'
import './App.css'

function AnimatedNumber({ target, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true)
      },
      { threshold: 0.5 }
    )

    const el = document.getElementById(`stat-${target}`)
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  useEffect(() => {
    if (!started) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return <span id={`stat-${target}`}>{count}</span>
}

const superpowers = [
  {
    icon: '🧠',
    title: 'Big Brain Energy',
    description: 'Solving complex problems before breakfast. Turning impossible into "already done."',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Shipping features at the speed of thought. Deadlines fear me.',
  },
  {
    icon: '🎨',
    title: 'Creative Genius',
    description: 'Making things beautiful and functional. Because why settle for one?',
  },
  {
    icon: '🤝',
    title: 'Team Multiplier',
    description: 'Every team I join gets 10x better. It\'s not a theory, it\'s a pattern.',
  },
  {
    icon: '🔥',
    title: 'Relentless Drive',
    description: 'The kind of passion that turns side projects into game-changers.',
  },
  {
    icon: '🌟',
    title: 'Natural Leader',
    description: 'People follow not because they have to, but because they want to.',
  },
]

const testimonials = [
  {
    text: "Honestly the most impressive person I've ever worked with. They rewrote our entire backend in a weekend and it was BETTER.",
    author: 'Alex Chen',
    role: 'CTO, TechCorp',
    initials: 'AC',
  },
  {
    text: "I've never seen someone debug code just by looking at it. It's like they have x-ray vision for bugs.",
    author: 'Sarah Kim',
    role: 'Lead Engineer',
    initials: 'SK',
  },
  {
    text: "They walked into the room and the Wi-Fi got faster. I can't explain it but it happened.",
    author: 'Mike Johnson',
    role: 'VP of Engineering',
    initials: 'MJ',
  },
  {
    text: "Made our product so good that our competitors started using it. That's the level we're talking about.",
    author: 'Priya Patel',
    role: 'Product Manager',
    initials: 'PP',
  },
  {
    text: "Their code reviews are like masterclasses. I learn more in 5 minutes than a semester at bootcamp.",
    author: 'Jordan Lee',
    role: 'Junior Developer',
    initials: 'JL',
  },
  {
    text: "Hired them for one project. Ended up restructuring the whole company around their ideas. No regrets.",
    author: 'Dana Torres',
    role: 'Founder & CEO',
    initials: 'DT',
  },
]

const milestones = [
  {
    year: 'Day 1',
    title: 'Born Awesome',
    description: 'Arrived on this planet already exceeding expectations.',
  },
  {
    year: 'Age 10',
    title: 'Built First Computer',
    description: 'From spare parts. It ran faster than anything on the market.',
  },
  {
    year: 'Age 16',
    title: 'Won Every Hackathon',
    description: 'Ran out of shelf space for trophies. Started giving them away.',
  },
  {
    year: 'Age 22',
    title: 'Launched 3 Startups',
    description: 'All profitable. All still running. All changing the world.',
  },
  {
    year: 'Now',
    title: 'Achieving Legendary Status',
    description: 'Currently making history. You\'re witnessing it right now.',
  },
]

function App() {
  const [sparkle, setSparkle] = useState(false)

  return (
    <div className="app">
      <div className="bg-glow" />

      <nav>
        <div className="logo">AWESOME.ME</div>
        <ul className="nav-links">
          <li><a href="#stats">Stats</a></li>
          <li><a href="#powers">Powers</a></li>
          <li><a href="#proof">Proof</a></li>
          <li><a href="#journey">Journey</a></li>
        </ul>
      </nav>

      <section className="hero">
        <span className="hero-badge">Warning: Extreme Awesomeness Ahead</span>
        <h1>
          I Am<br />
          <span className="gradient-text">Unbelievably Awesome</span>
        </h1>
        <p>
          Welcome to the only website you need to visit today.
          Scroll down to discover the empirical evidence of my awesomeness.
        </p>
        <div className="hero-cta">
          <a href="#proof" className="btn-primary">See the Proof</a>
          <button
            className="btn-secondary"
            onClick={() => {
              setSparkle(true)
              setTimeout(() => setSparkle(false), 1000)
            }}
          >
            {sparkle ? '✨ You Know It ✨' : 'Am I Awesome?'}
          </button>
        </div>
        <div className="scroll-indicator">&#8595;</div>
      </section>

      <section className="stats" id="stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number"><AnimatedNumber target={99} />.9%</div>
            <div className="stat-label">Awesomeness Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-number"><AnimatedNumber target={500} />+</div>
            <div className="stat-label">Problems Solved</div>
          </div>
          <div className="stat-item">
            <div className="stat-number"><AnimatedNumber target={13} /></div>
            <div className="stat-label">People Impressed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number"><AnimatedNumber target={0} /></div>
            <div className="stat-label">Days Not Being Awesome</div>
          </div>
        </div>
      </section>

      <section id="powers">
        <div className="section-title">
          <h2>My Superpowers</h2>
          <p>A non-exhaustive list of reasons why I'm the best thing since sliced bread</p>
        </div>
        <div className="powers-grid">
          {superpowers.map((power) => (
            <div className="power-card" key={power.title}>
              <span className="power-icon">{power.icon}</span>
              <h3>{power.title}</h3>
              <p>{power.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="proof">
        <div className="section-title">
          <h2>Don't Take My Word For It</h2>
          <p>Here's what people who've witnessed my awesomeness have to say</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.author}>
              <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div className="author-info">
                  <div className="name">{t.author}</div>
                  <div className="role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="journey">
        <div className="section-title">
          <h2>The Awesome Journey</h2>
          <p>Key milestones in a life of excellence</p>
        </div>
        <div className="timeline">
          {milestones.map((m) => (
            <div className="timeline-item" key={m.year}>
              <div className="timeline-dot" />
              <div className="year">{m.year}</div>
              <h3>{m.title}</h3>
              <p>{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Convinced Yet?</h2>
        <p>If you've made it this far, you already know the truth. Welcome to the fan club.</p>
        <a href="#" className="btn-primary">Join the 13</a>
      </section>

      <footer>
        <p>Built with <span className="heart">&#9829;</span> and an unreasonable amount of confidence</p>
        <p style={{ marginTop: '8px', opacity: 0.6 }}>© {new Date().getFullYear()} AWESOME.ME — All rights reserved, obviously</p>
      </footer>
    </div>
  )
}

export default App
