import { useEffect, useState, useRef } from 'react'
import './App.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '01',
    name: 'SmartSense',
    category: 'IoT / Web Development',
    year: '2026',
    description:
      'An attendance monitoring system using ESP32 Bluetooth proximity, a Wi-Fi backend, MongoDB and Telegram notifications.',
    highlights: [
      'Proximity-based check-ins via ESP32 BLE',
      'MongoDB record storage & API backend',
      'Automated Telegram status alerts',
    ],
    stack: ['ESP32', 'MongoDB', 'Web Development'],
visual: 'smart',
repoUrl: 'https://github.com/shivaniprogrammer/SmartSense',
repoLabel: 'GitHub Repository',
},
{
  number: '02',
  name: 'Spokio',
  category: 'Assistive Technology',
  year: '2026',
  description:
    'An assistive communication app designed around quick phrases and text-to-speech functionality.',
  highlights: [
    'Quick-phrase cards for fast replies',
    'Multilingual text-to-speech output',
    'Built for low-friction mobile use',
  ],
  stack: ['React Native', 'Expo', 'JavaScript'],
  visual: 'spokio',
  repoUrl: 'https://github.com/sujitahariprasad',
  repoLabel: 'GitHub Repositories',
},  {
    number: '03',
    name: 'Zenova Sports',
    category: 'E-commerce',
    year: '2026',
    description:
      'An e-commerce experience focused on product presentation, intuitive navigation and visual identity.',
    highlights: [
      'Structured catalog & product cards',
      'Express-backed storefront routes',
      'Responsive editorial layout',
    ],
  stack: ['HTML', 'CSS', 'JavaScript', 'Express'],
visual: 'zenova',
repoUrl: 'https://github.com/sujitahariprasad/ZenovaSports-Final',
repoLabel: 'GitHub Repository',
},
]

const deckItems = [
  {
    number: '01',
     type: 'type',
  label: 'EDUCATION',
  title: 'Academic Background',

  image:
      'https://cdn.prod.website-files.com/6284943f887c4094af5abb07/6764208682ea45da460f7e39_67641db513e8857c1d0e7ff9_Padma%2520Seshadri%2520Bala%2520Bhavan%252C%2520Chennai.jpeg',
  collegeImage:
      'https://assets.findmycollege.com/FMC_IMAGES/18489/assets/easwari-engineering-college-chennai.jpg',

  details: [
    'Padma Seshadhri Bala Bhavan Senior Secondary School, Chennai',
    'Easwari Engineering College',
    'B.E. Computer Science and Engineering',
    '2nd Year',
  ],
},
  {
    number: '02',
    type: 'geometry',
    label: 'CODING JOURNEY',
    title: 'Learning Through Practice',
    image:
  'https://leetcard.jacoblin.cool/_Sujita?theme=dark&colors=F7EDE2,EFDCC9,35231B,766052,AC4F2C,AC4F2C,AC4F2C,AC4F2C&cache=60',
    details: [
      'LeetCode',
      'Data Structures and Algorithms',
      'C++ problem solving',
      'Continuous coding practice',
      
    ],
    link: 'https://leetcode.com/u/_Sujita/',
    linkText: 'VIEW LEETCODE PROFILE',
  },
  {
    number: '03',
    type: 'interface',
    label: 'HACKATHONS',
    title: 'Building With Teams',
    
   photos: [
  {
    src: '/hackathons/ssn.png',
    alt: 'SSN Innovente Hackathon',
  },
  {
    src: '/hackathons/isro.png',
    alt: 'Bharatiya Antariksh Hackathon',
  },
  {
    src: '/hackathons/devarena.png',
    alt: 'DEV ARENA Hackathon',
  },
  {
    src: '/hackathons/jeppiar.jpeg',
    alt: 'HackRush at Jeppiaar',
  },
  {
    src: '/hackathons/ssncertificate.png',
    alt: 'SSN participation certificate',
  },
],
    details: [
      "SSN Invente '26",
      "Bharatiya Antariksh Hackathon '26",
      'Build with Bharat',
      "HackRush '26 — Jeppiaar",
      'And more hackathons & innovation challenges',
    ],
  },
  {
  number: '04',
  type: 'composition',
  label: 'LEARNING & EXPERIENCE',
  title: 'Beyond the Classroom',

photos: [
  {
    src: '/experience/Cisco.png',
    alt: 'Cisco Networking Academy',
  },
  {
    src: '/experience/fita.png',
    alt: 'FITA Academy C and C++',
  },
],

  details: [
    'Cisco Networking Academy',
    'FITA Academy — C/C++',
  ],
},
{
  number: '05',
  type: 'composition',
  label: 'CAMPUS INVOLVEMENT',
  title: 'Beyond the Code',
  photos: [
    {
      src: '/voe/voe.jpeg',
      alt: 'VOE campus involvement',
    },
    {
      src: '/voe/team%20voe.jpeg',
      alt: 'VOE Event Management Team',
    },
    {
      src: '/voe/voe%20logo.jpeg',
      alt: 'VOE logo',
    },
  ],
  details: [
    'VOE — Event Management Team',
    'Event planning and coordination',
    'Teamwork and collaboration',
  ],
},
]

const skills = [
  'C',
  'C++',
  'Java',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'React Native',
  'Expo',
  'Figma',
  'Git',
]

const milestones = [
  {
    number: '01',
    title: 'The foundation',
    subtitle: 'Learning how things work.',
    description:
      'Building a strong foundation in computer science, programming fundamentals and problem solving.',
    status: 'IN PROGRESS',
  },
  {
    number: '02',
    title: 'The exploration',
    subtitle: 'Where design meets development.',
    description:
      'Exploring UI/UX, wireframing and the process of turning ideas into usable experiences.',
    status: 'EXPERIENCE',
  },
  {
    number: '03',
    title: 'The building',
    subtitle: 'Turning ideas into projects.',
    description:
      'Learning by building projects like SmartSense, Spokio and Zenova Sports.',
    status: 'BUILDING',
  },
  {
    number: '04',
    title: 'What comes next',
    subtitle: 'Getting better, one step at a time.',
    description:
      'Strengthening technical skills, problem solving and creating more meaningful projects.',
    status: 'ONGOING',
  },
]

const roles = [
  'creative developer',
  'proactive learner',
  'problem solver',
  'curious experimenter',
]

function DeckArtwork({ type }) {
  if (type === 'type') {
    return (
      <div className="deck-art deck-art-type">
        <span className="art-index">TYPE STUDY — 001</span>
        <div className="type-layout">
          <span>F</span>
          <span>O</span>
          <span>R</span>
          <span>M</span>
        </div>
        <span className="art-footer">SHAPE / SCALE / SPACE</span>
      </div>
    )
  }

  if (type === 'geometry') {
    return (
      <div className="deck-art deck-art-geometry">
        <div className="geo-grid" />
        <div className="geo-circle geo-circle-one" />
        <div className="geo-circle geo-circle-two" />
        <div className="geo-line geo-line-one" />
        <div className="geo-line geo-line-two" />
        <span className="art-index">GEOMETRY — 002</span>
      </div>
    )
  }

  if (type === 'interface') {
    return (
      <div className="deck-art deck-art-interface">
        <div className="interface-top">
          <span />
          <span />
          <span />
        </div>

        <div className="interface-content">
          <div className="interface-sidebar">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="interface-main">
            <div className="interface-heading" />
            <div className="interface-block large" />
            <div className="interface-row">
              <div />
              <div />
            </div>
          </div>
        </div>

        <span className="art-index">LAYOUT STUDY — 003</span>
      </div>
    )
  }

  if (type === 'composition') {
    return (
      <div className="deck-art deck-art-composition">
        <div className="composition-shape shape-one" />
        <div className="composition-shape shape-two" />
        <div className="composition-shape shape-three" />
        <div className="composition-frame" />
        <span className="art-index">COMPOSITION — 004</span>
      </div>
    )
  }

  return (
    <div className="deck-art deck-art-glass">
      <div className="glass-orb" />
      <div className="glass-panel" />
      <div className="glass-highlight" />
      <span className="art-index">MATERIAL STUDY — 005</span>
    </div>
  )
}

/* FLIPPABLE PROJECT CARD */

function ProjectCard({ project }) {
  const [flipped, setFlipped] = useState(false)

  const toggleFlip = () => setFlipped((prev) => !prev)

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleFlip()
    }
  }

  return (
    <article
      className={`project-card ${flipped ? 'is-flipped' : ''}`}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${project.name} — click to ${flipped ? 'show preview' : 'view details and repository'}`}
    >
      <div className="project-card-inner">
        {/* FRONT */}
        <div className="project-card-face project-card-front">
          <div className="project-card-top">
            <span>{project.number} / 03</span>
            <span>{project.year}</span>
          </div>

          <div className={`project-card-visual ${project.visual}`}>
            {project.visual === 'smart' && (
              <div className="smart-art">
                <div className="smart-ring">
                  <span>SMART</span>
                  <strong>SENSE</strong>
                </div>
                <span className="art-caption">CONNECTED / MONITORED</span>
              </div>
            )}

            {project.visual === 'spokio' && (
              <div className="spokio-art">
                <div className="speech-bubble">Hello!</div>
                <div className="speech-bubble second">How are you?</div>
                <span className="art-caption">COMMUNICATION / MADE SIMPLE</span>
              </div>
            )}

            {project.visual === 'zenova' && (
              <div className="zenova-art">
                <span className="zenova-word">ZENOVA</span>
                <span className="zenova-sub">SPORTS / 2026</span>
                <div className="zenova-circle">Z</div>
              </div>
            )}
          </div>

          <div className="project-card-info">
            <span className="showcase-category">
              {project.category} / {project.year}
            </span>

            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <span className="flip-hint">CLICK TO FLIP ↻</span>
          </div>
        </div>

        {/* BACK */}
        <div className="project-card-face project-card-back">
          <div className="project-card-top">
            <span>{project.number} / DETAILS</span>
            <span>{project.category}</span>
          </div>

          <div className="project-back-body">
            <h3>{project.name}</h3>
            <p className="project-back-summary">{project.description}</p>

            <ul className="project-highlights">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="project-tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="project-back-actions">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-repo-link"
              onClick={(e) => e.stopPropagation()}
            >
              {project.repoLabel} ↗
            </a>

            <button
              type="button"
              className="project-flip-back"
              onClick={(e) => {
                e.stopPropagation()
                setFlipped(false)
              }}
            >
              Flip back ↺
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

/* DEVELOPER ID CARD */

function DeveloperCard() {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [shine, setShine] = useState({ x: 50, y: 50 })

  const handlePointerMove = (event) => {
    if (!cardRef.current || event.pointerType === 'touch') return

    const rect = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    setTilt({
      x: (0.5 - y) * 16,
      y: (x - 0.5) * 16,
    })

    setShine({
      x: x * 100,
      y: y * 100,
    })
  }

  const resetCard = () => {
    setTilt({ x: 0, y: 0 })
    setShine({ x: 50, y: 50 })
  }

  return (
    <div className="developer-card-wrap">
      <div
        className="developer-card"
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetCard}
        style={{
          '--rotate-x': `${tilt.x}deg`,
          '--rotate-y': `${tilt.y}deg`,
          '--shine-x': `${shine.x}%`,
          '--shine-y': `${shine.y}%`,
        }}
      >
        <div className="id-card-shine" />

        <div className="id-card-top">
          <span>DEVELOPER IDENTITY</span>
          <span>SH / 026</span>
        </div>

       <div className="id-card-symbol">
  <img src="/identity-card/photo2.jpeg" alt="Sujita" />
  <i>✳</i>
</div>

        <div className="id-card-details">
          <span className="id-card-label">IDENTITY / 001</span>

          <h3>
            Sujita
            <br />
            Hariprasad<span>.</span>
          </h3>

          <p>Computer Science Student</p>
        </div>

        <div className="id-card-divider" />

        <div className="id-card-meta">
          <div>
            <span>FOCUS</span>
            <strong>Development</strong>
          </div>

          <div>
            <span>INTERESTS</span>
            <strong>Web / UI/UX / IoT</strong>
          </div>

          <div>
            <span>BASED IN</span>
            <strong>Chennai, India</strong>
          </div>
        </div>

        <div className="id-card-bottom">
          <span>CURIOUS BY NATURE</span>
          <span className="id-card-status">
            <i /> CURRENTLY LEARNING
          </span>
        </div>
      </div>

      <div className="card-orbit orbit-one" />
      <div className="card-orbit orbit-two" />

      <span className="card-side-note">DIGITAL IDENTITY / 2026</span>
    </div>
  )
}

/* MAIN APP */

function App() {
  const [activeCard, setActiveCard] = useState(null)
  const [educationPhoto, setEducationPhoto] = useState(false)
  const [hackathonPage, setHackathonPage] = useState(0)
  const [experiencePage, setExperiencePage] = useState(0)
  const [voePage, setVoePage] = useState(0)
  const [roleIndex, setRoleIndex] = useState(0)

  const deckRef = useRef(null)
const handleNavClick = (event) => {
  const href = event.currentTarget.getAttribute('href')

  if (!href || !href.startsWith('#')) return

  const target = document.querySelector(href)

  if (!target) return

  event.preventDefault()

  const deck = deckRef.current

  // Hide the card section during navigation
  if (deck) {
    gsap.set(deck, { autoAlpha: 0 })
  }


  const top =
    target.getBoundingClientRect().top + window.scrollY - 90

  window.scrollTo(0, top)
  window.history.pushState(null, '', href)
    ScrollTrigger.update()

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (deck) {
        gsap.set(deck, { autoAlpha: 1 })
      }
    })
  })
}
  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  // Mouse-follow glow
  useEffect(() => {
    const moveGlow = (event) => {
      document.documentElement.style.setProperty('--cx', `${event.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${event.clientY}px`)
    }

    window.addEventListener('pointermove', moveGlow)

    return () => window.removeEventListener('pointermove', moveGlow)
  }, [])

  // Changing role text
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2600)

    return () => clearInterval(interval)
  }, [])

  // Reading progress
  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight

      const progress = scrollable > 0 ? window.scrollY / scrollable : 0

      document.documentElement.style.setProperty(
        '--scroll-progress',
        progress
      )
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  // Card deck animation
  useEffect(() => {
    const section = deckRef.current

    if (!section) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 751px) and (prefers-reduced-motion: no-preference)',
      () => {
        const cards = gsap.utils.toArray(
          section.querySelectorAll('.deck-card')
        )

        const fanX = [-375, -225, -75, 75, 225, 375]
        const fanY = [30, 0, -25, -25, 0, 30]
        const fanRotation = [-18, -11, -4, 4, 11, 18]
        const fanScale = [0.7, 0.82, 0.94, 0.94, 0.82, 0.7]

        const focusIndex = 2

        const cardFooters = cards.map((card) =>
          card.querySelector('.deck-card-footer')
        )

        gsap.set(cards, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 0.72,
          autoAlpha: 0.65,
          transformOrigin: '50% 50%',
        })

        gsap.set(cards[focusIndex], {
          autoAlpha: 1,
        })

        gsap.set(cardFooters, {
          autoAlpha: 0,
        })

        gsap.set(cardFooters[focusIndex], {
          autoAlpha: 1,
        })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=1500',
          pin: true,
scrub: true,
anticipatePin: 1,
invalidateOnRefresh: true,
fastScrollEnd: true,
          },
        })

        timeline.to(
          cards,
          {
            x: (index) => fanX[index],
            y: (index) => fanY[index],
            rotation: (index) => fanRotation[index],
            scale: (index) => fanScale[index],
            autoAlpha: 1,
            duration: 1,
            stagger: 0.04,
            ease: 'none',
          },
          0
        )

        timeline.to(
          cardFooters,
          {
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.04,
            ease: 'none',
          },
          0.5
        )

        cards.forEach((card, index) => {
          if (index === focusIndex) return

          timeline.to(
            card,
            {
              x: 0,
              y: 15,
              rotation: 0,
              scale: 0.76,
              autoAlpha: 0.16,
              duration: 0.8,
              ease: 'power2.inOut',
            },
            1.15
          )
        })

        const nonFocusedFooters = cardFooters.filter((_, i) => i !== focusIndex)

        timeline.to(
          nonFocusedFooters,
          {
            autoAlpha: 0,
            duration: 0.35,
            ease: 'none',
          },
          1.15
        )

        timeline.to(
          cards[focusIndex],
          {
            x: 0,
            y: -5,
            rotation: 0,
            scale: 1.08,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power2.inOut',
          },
          1.15
        )
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <main>
      <div className="reading-progress" />
      <div className="cursor-glow" />

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          SH<span>.</span>
        </a>

   <div className="nav-links">
  <a href="#about" onClick={handleNavClick}>About</a>
  <a href="#work" onClick={handleNavClick}>Work</a>
  <a href="#internships" onClick={handleNavClick}>Internships</a>
  <a href="#contact" onClick={handleNavClick}>Contact</a>

  <a
    href="/resume/Sujita_Hariprasad_Resume.pdf"
    target="_blank"
    rel="noreferrer"
  >
    Resume
  </a>
</div>

<a href="#contact" className="nav-availability">
  <span /> Available for opportunities
</a>
</nav>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-topline reveal">
          <span>PORTFOLIO / 2026</span>
          <span>CHENNAI, INDIA</span>
        </div>

        <div className="hero-layout">
          <div className="hero-main">
            <p className="eyebrow reveal">HELLO, I'M SUJITA HARIPRASAD</p>

            <h1 className="hero-title reveal">
              I turn ideas
              <br />
              into something
              <br />
              <span>
                real<span className="title-period">.</span>
              </span>
            </h1>

            <div className="hero-bottom reveal">
              <div className="role-line">
                <span>I'm a</span>
                <strong key={roleIndex}>
                  {roles[roleIndex]}
                  <i className="typing-cursor" />
                </strong>
              </div>

              <p>
                A computer science student exploring technology, design and
                the possibilities in between.
              </p>

             <a
  href="#work"
  className="text-link"
  onClick={handleNavClick}
>
  SEE WHAT I'VE BUILT<span>↗</span>
</a>
            </div>
          </div>
        </div>

        <div className="hero-footer reveal">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>01 — 04</span>
        </div>
      </section>

      {/* ABOUT */}
     <section className="about section-wrap about-spacing" id="about">
        <div className="section-label reveal">
          <span>01</span>
          <span>ABOUT ME</span>
        </div>

        <div className="about-layout">
          <div className="about-copy reveal">
            <h2 className="section-heading">
              Curious by nature.
              <br />
              <em>Driven by ideas.</em>
            </h2>

            <p className="about-lead">
                I like figuring out how things work, questioning how they could work
  better, and turning what I imagine into something real.
            </p>

            <p>
              As a Computer Science student, I'm exploring the space where software
  development, problem-solving and design meet. From building applications
  to experimenting with new technologies, I enjoy understanding not just
  what works, but why it works.
            </p>

            <p>
              Every project, challenge and new experience gives me a chance to learn
  something different. I'm still finding my direction, strengthening my
  fundamentals and becoming a more independent builder — one idea at a time.
            </p>

            <div className="about-signature">
              <span>THE PERSON BEHIND THE PROJECTS</span>
              <span>SH. ↗</span>
            </div>
          </div>

          <DeveloperCard />
        </div>
      </section>

      
      {/* PERSONAL PROFILE DECK */}
      <section className="deck-section" ref={deckRef}>
        <div className="deck-topline">
          <span>PERSONAL ARCHIVE / 2026</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

        <div className="deck-stage">
          {deckItems.map((item) => (
            <article
              className={`deck-card deck-card-${item.type} ${
                activeCard === item.number ? 'deck-card-active' : ''
              }`}
              key={item.number}
              onClick={() =>
                setActiveCard(activeCard === item.number ? null : item.number)
              }
            >
              <div className="deck-card-header">
               <span>{item.number} / 05</span>
                <span>{item.label}</span>
              </div>

              <div className="deck-card-content">
                {item.number === '01' && activeCard === '01' ? (
                  <div
                    className="education-photo-book"
                    onClick={(event) => {
                      event.stopPropagation()
                      setEducationPhoto((previous) => !previous)
                    }}
                  >
                    <div
                      className={`education-photo-page ${
                        educationPhoto ? 'education-photo-flipped' : ''
                      }`}
                    >
                      <img
                        src={item.image}
                        alt="Padma Seshadhri Bala Bhavan Senior Secondary School"
                        className="education-photo-school"
                      />

                      <img
                        src={item.collegeImage}
                        alt="Easwari Engineering College"
                        className="education-photo-college"
                      />
                    </div>

                    <span className="education-photo-hint">
                      CLICK PHOTO TO TURN ↗
                    </span>
                  </div>
                ) : item.number === '01' ? (
                  <div className="education-card-cover">
                    <span>EDUCATION</span>
                    <h3>My Academic Journey</h3>
                    <p>CLICK TO EXPLORE ↗</p>
                  </div>
                ) : item.number === '02' ? (
                  <a
                    href="https://leetcode.com/u/_Sujita/"
                    target="_blank"
                    rel="noreferrer"
                    className="leetcode-card-image"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <img
                      src={item.image}
                      alt="LeetCode statistics"
                    />
                  </a>
                ) : item.number === '03' && activeCard === '03' ? (
                  <div className="hackathon-book">
                    <div
                      className="hackathon-book-page"
                      onClick={(event) => {
                        event.stopPropagation()
                        setHackathonPage((previous) =>
                          (previous + 1) % item.photos.length
                        )
                      }}
                    >
                      <img
                        src={item.photos[hackathonPage].src}
                        alt={item.photos[hackathonPage].alt}
                        key={hackathonPage}
                      />
                    </div>
                  </div>
                ) : item.number === '03' ? (
                  <div className="hackathon-card-cover">
                    <span>HACKATHON ARCHIVE</span>
                    <h3>Building With Teams</h3>
                    <p>OPEN MEMORIES ↗</p>
                  </div>
                ) : item.number === '04' && activeCard === '04' ? (
                  <div className="hackathon-book">
                    <div
                      className="hackathon-book-page"
                      onClick={(event) => {
                        event.stopPropagation()
                        setExperiencePage((previous) =>
                          (previous + 1) % item.photos.length
                        )
                      }}
                    >
                      <img
                        src={item.photos[experiencePage].src}
                        alt={item.photos[experiencePage].alt}
                        key={experiencePage}
                      />
                    </div>
                  </div>
                ) : item.number === '04' ? (
                  <div className="hackathon-card-cover">
                    <span>LEARNING & EXPERIENCE</span>
                    <h3>Beyond the Classroom</h3>
                    <p>OPEN MEMORIES ↗</p>
                  </div>
                ) : item.number === '05' && activeCard === '05' ? (
                  <div className="hackathon-book">
                    <div
                      className="hackathon-book-page"
                      onClick={(event) => {
                        event.stopPropagation()
                        setVoePage((previous) =>
                          (previous + 1) % item.photos.length
                        )
                      }}
                    >
                      <img
                        src={item.photos[voePage].src}
                        alt={item.photos[voePage].alt}
                        key={voePage}
                      />
                    </div>
                  </div>
                ) : item.number === '05' ? (
                  <div className="hackathon-card-cover">
                    <span>CAMPUS INVOLVEMENT</span>
                    <h3>Beyond the Code</h3>
                    <p>OPEN MEMORIES ↗</p>
                  </div>
                ) : (
                  <DeckArtwork type={item.type} />
                )}
              </div>

              <div
                className={`deck-card-footer ${
                  activeCard === item.number ? 'deck-card-active-content' : ''
                }`}
              >
                <strong>{item.title}</strong>

                <ul className="deck-card-details">
                  {item.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="deck-card-link"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {item.linkText} ↗
                  </a>
                )}

                <span className="deck-card-caption">
                  {item.label} / 2026
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="deck-bottomline">
          <span>EDUCATION / EXPERIENCE / INVOLVEMENT</span>
          <span>01 — 05</span>
        </div>
      </section>

      {/* CENTERED 3-CARD FLIP GRID */}
      <section className="work section-wrap section-space" id="work">
        <div className="section-label reveal">
          <span>02</span>
          <span>SELECTED WORK</span>
        </div>

        <div className="work-heading reveal">
          <h2 className="section-heading">
            Things I've <em>made.</em>
          </h2>

          <p>
            Click any card to flip for project highlights and repository links.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.number} />
          ))}
        </div>
      </section>

      {/* TOOLKIT */}
      <section className="toolkit section-wrap section-space" id="toolkit">
        <div className="section-label reveal">
          <span>03</span>
          <span>MY TOOLKIT</span>
        </div>

        <div className="toolkit-heading reveal">
          <h2 className="section-heading">
            Tools of the <em>trade.</em>
          </h2>

          <p>
            Technologies and tools I'm learning, using and experimenting with.
          </p>
        </div>

        <div className="skill-window">
          <div className="skill-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`first-${index}`}>
                {skill}<i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <div className="skill-window second-window">
  <div className="skill-track reverse">
    {[...skills].reverse().concat([...skills].reverse()).map(
      (skill, index) => (
        <span key={`second-${index}`}>
          {skill}<i>✳</i>
        </span>
      )
    )}
  </div>
</div>

{/* SOFT SKILLS */}
<div className="soft-skills">
  <p className="soft-skills-label">BEYOND THE CODE</p>

  <div className="soft-skills-list">
    {[
      'Problem Solving',
      'Communication',
      'Team Collaboration',
      'Adaptability',
      'Creative Thinking',
      'Time Management',
    ].map((skill, index) => (
      <span key={index} className="soft-skill-item">
        {skill}
      </span>
    ))}
  </div>
</div>
</section>

{/* INTERNSHIPS */}
<section className="roadmap section-wrap section-space" id="internships">
  <div className="section-label reveal">
    <span>04</span>
    <span>INTERNSHIPS & EXPERIENCE</span>
  </div>

  <div className="roadmap-heading reveal">
    <h2 className="section-heading">
      Learning through.
      <br />
      <em>doing.</em>
    </h2>

    <p>
      Experiences that helped me explore development, design
      and the process of turning ideas into working solutions.
    </p>
  </div>

  <div className="timeline">

    {/* CODEALPHA */}
<article className="timeline-item">
      <div className="timeline-number">01</div>

      <div className="timeline-content">
        <span className="timeline-status">FULL STACK DEVELOPMENT</span>
        <h3>CodeAlpha</h3>
        <h4>Full Stack Development Intern</h4>

        <p>
          Selected for the CodeAlpha internship program,
          exploring full-stack development through practical
          project work and web development tasks.
        </p>

        <p>
          <strong>Project — Zenova Sports</strong>
          <br />
          Developed an e-commerce website for a sports-focused
          store, working on product presentation, storefront
          design and the web development experience.
        </p>

        <div className="internship-tags">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Express</span>
          <span>E-commerce</span>
        </div>

        <span className="internship-duration">
          JUNE 2026 — JULY 2026
        </span>
      </div>

      <span className="timeline-symbol">↗</span>
    </article>

    {/* THIRANEX */}
    <article className="timeline-item">
      <div className="timeline-number">02</div>

      <div className="timeline-content">
        <span className="timeline-status">UI/UX DESIGN</span>
        <h3>Thiranex</h3>
        <h4>UI/UX Design Intern</h4>

        <p>
          Explored the fundamentals of user interface and
          experience design through wireframing, visual
          design and usability-focused assignments.
        </p>

        <p>
          <strong>Key Work</strong>
          <br />
          Created wireframes for five mobile application
          screens using Figma, worked on a Spotify-inspired
          dark interface redesign with teal accents, and
          prepared a usability report for Campus Connect.
        </p>

        <div className="internship-tags">
          <span>Figma</span>
          <span>Wireframing</span>
          <span>UI Design</span>
          <span>UX Research</span>
          <span>Usability</span>
        </div>
      </div>

      <span className="timeline-symbol">↗</span>
    </article>

  </div>
</section>

      {/* CONTACT */}
      <footer className="contact section-wrap section-space" id="contact">
        <div className="section-label reveal">
          <span>05</span>
          <span>GET IN TOUCH</span>
        </div>

        <div className="contact-content reveal">
          <p className="eyebrow">HAVE AN IDEA? LET'S CONNECT.</p>

          <h2>
            Let's make
            <br />
            something <em>matter.</em>
          </h2>

          <div className="contact-socials">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sujitahariprasad%40gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              EMAIL ME <span>↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sujitahariprasad/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>

          <a
  href="https://github.com/sujitahariprasad"
  target="_blank"
  rel="noreferrer"
>
  GitHub ↗
</a>

            <a
              href="https://leetcode.com/u/_Sujita/"
              target="_blank"
              rel="noreferrer"
            >
              LEETCODE ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>SUJITA HARIPRASAD © 2026</span>

         <a
  href="https://github.com/sujitahariprasad"
  target="_blank"
  rel="noreferrer"
>
  GITHUB ↗
</a>

          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App