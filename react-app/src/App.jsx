import { useEffect, useMemo, useRef, useState } from 'react'

const stats = [
  { label: 'Projects', value: 4, suffix: '+' },
  { label: 'Clients', value: 0, suffix: '+' },
  { label: 'Years', value: 3, suffix: '+' },
]

const services = [
  {
    icon: 'fas fa-code',
    title: 'Web Development',
    description: 'Building responsive and modern websites with the latest technologies',
  },
  {
    icon: 'fas fa-mobile-alt',
    title: 'Mobile Apps',
    description: 'Creating seamless mobile experiences for iOS and Android',
  },
  {
    icon: 'fas fa-paint-brush',
    title: 'UI/UX Design',
    description: 'Designing intuitive interfaces that users love to interact with',
  },
]

const skills = [
  { name: 'HTML/CSS', level: '90%' },
  { name: 'JavaScript', level: '85%' },
  { name: 'React', level: '80%' },
  { name: 'Node.js', level: '75%' },
]

const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Web Apps', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Design', value: 'design' },
]

const projects = [
  {
    title: 'Tellu',
    category: 'web',
    description: 'communication',
    tags: ['React', 'Node.js', 'MongoDB'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-github', url: '#' }],
    image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'bisoBET',
    category: 'mobile',
    description: 'Sports betting',
    tags: ['React Native', 'Firebase'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-github', url: '#' }],
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'HangoutX',
    category: 'design',
    description: 'Booking site',
    tags: ['React', 'Java'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-behance', url: '#' }],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'idk',
    category: 'web',
    description: 'yap',
    tags: ['Vue.js', 'Chart.js', 'API'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-github', url: '#' }],
    image: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'TellU again',
    category: 'mobile',
    description: 'Instant messaging platform',
    tags: ['react', 'MongoDB'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-github', url: '#' }],
    image: 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Modern UI Kit',
    category: 'design',
    description: 'Reusable component library',
    tags: ['Sketch', 'Design System'],
    links: [{ icon: 'fas fa-external-link-alt', url: '#' }, { icon: 'fab fa-dribbble', url: '#' }],
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
]

const testimonials = [
  {
    quote: 'Hes so bad',
    author: 'Galdan',
    role: 'Monk',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    quote: 'Hes ass',
    author: 'badma',
    role: 'Founder of idk',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    quote: 'Hes the best',
    author: 'idk',
    role: 'idk',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
]

const themeOptions = [
  { label: 'Classic', value: 'default', gradient: 'linear-gradient(135deg, #000 0%, #fff 100%)' },
  { label: 'Blue', value: 'blue', gradient: 'linear-gradient(135deg, #000428 0%, #004e92 100%)' },
  { label: 'Green', value: 'green', gradient: 'linear-gradient(135deg, #0f2027 0%, #2c5364 100%)' },
  { label: 'Red', value: 'red', gradient: 'linear-gradient(135deg, #1a0000 0%, #8b0000 100%)' },
  { label: 'Gold', value: 'gold', gradient: 'linear-gradient(135deg, #1a1a00 0%, #d4af37 100%)' },
  { label: 'My favorite', value: 'cyber', gradient: 'linear-gradient(135deg, #000 0%, #00ffff 100%)' },
]

const words = ['Developer', 'Designer', 'Freelancer', 'Creator']

const socialLinks = [
  { icon: 'fa-brands fa-github', url: '#', label: 'GitHub' },
  { icon: 'fa-brands fa-x-twitter', url: '#', label: 'Twitter' },
  { icon: 'fa-brands fa-instagram', url: '#', label: 'Instagram' },
]

const sectionIds = ['home', 'services', 'skills', 'projects', 'testimonials', 'contact']

const App = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [typedWord, setTypedWord] = useState(words[0])
  const [projectFilter, setProjectFilter] = useState('all')
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [themeModalOpen, setThemeModalOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'default')
  const [counterValues, setCounterValues] = useState(stats.map(() => 0))
  const [isSending, setIsSending] = useState(false)

  const statsRef = useRef(null)
  const cursorDotRef = useRef(null)
  const cursorOutlineRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let raf

    const type = () => {
      const currentWord = words[wordIndex]
      if (isDeleting) {
        charIndex = Math.max(charIndex - 1, 0)
      } else {
        charIndex = Math.min(charIndex + 1, currentWord.length)
      }
      setTypedWord(currentWord.substring(0, charIndex))

      let delay = 150
      if (!isDeleting && charIndex === currentWord.length) {
        delay = 2000
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        wordIndex = (wordIndex + 1) % words.length
        delay = 500
      } else if (isDeleting) {
        delay = 75
      }

      raf = window.setTimeout(type, delay)
    }

    raf = window.setTimeout(type, 500)
    return () => clearTimeout(raf)
  }, [])

  useEffect(() => {
    const { classList } = document.body
    classList.forEach((cls) => {
      if (cls.startsWith('theme-')) {
        classList.remove(cls)
      }
    })

    if (theme !== 'default') {
      classList.add(`theme-${theme}`)
    }

    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!statsRef.current) return

    let animationFrame
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1500
            const start = performance.now()

            const animate = (timestamp) => {
              const progress = Math.min((timestamp - start) / duration, 1)
              setCounterValues(stats.map((stat) => Math.round(stat.value * progress)))
              if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
              } else {
                observer.disconnect()
              }
            }

            animationFrame = requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(statsRef.current)
    return () => {
      observer.disconnect()
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX}px`
        cursorDotRef.current.style.top = `${e.clientY}px`
      }
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.animate(
          { left: `${e.clientX}px`, top: `${e.clientY}px` },
          { duration: 500, fill: 'forwards' }
        )
      }
    }

    const interactiveSelector = 'a, button, .service-box, .project-card'
    const interactiveElements = document.querySelectorAll(interactiveSelector)
    const scaleUp = () => {
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = 'translate(-50%, -50%) scale(1.5)'
      }
    }
    const scaleDown = () => {
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
      }
    }

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', scaleUp)
      el.addEventListener('mouseleave', scaleDown)
    })

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', scaleUp)
        el.removeEventListener('mouseleave', scaleDown)
      })
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' }
    )

    const animatedItems = document.querySelectorAll('.service-box, .project-card, .skill-box')
    animatedItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.particlesJS) {
      window.particlesJS('particles-js', {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: '#ffffff' },
          shape: { type: 'circle' },
          opacity: { value: 0.5, random: true },
          size: { value: 3, random: true },
          line_linked: {
            enable: true,
            distance: 150,
            color: '#ffffff',
            opacity: 0.2,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false,
          },
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'grab' },
            onclick: { enable: true, mode: 'push' },
            resize: true,
          },
          modes: {
            grab: { distance: 140, line_linked: { opacity: 0.5 } },
            push: { particles_nb: 4 },
          },
        },
        retina_detect: true,
      })
    }
  }, [])

  const filteredProjects = useMemo(
    () =>
      projects.map((project) => ({
        ...project,
        hidden: projectFilter !== 'all' && project.category !== projectFilter,
      })),
    [projectFilter]
  )

  const handleNavClick = (id) => {
    const section = document.getElementById(id)
    if (section) {
      const offset = section.offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }

  const showTestimonial = (index) => {
    setCurrentTestimonial(index)
  }

  const handleContactSubmit = () => {
    setIsSending(true)
    setTimeout(() => setIsSending(false), 3000)
  }

  return (
    <>
      <div className={`loader ${isLoading ? '' : 'fade-out'}`}>
        <div className="loader-content">
          <div className="loader-circle" />
          <h2>BiSoKoBa</h2>
        </div>
      </div>

      <div className="cursor-dot" data-cursor-dot ref={cursorDotRef} />
      <div className="cursor-outline" data-cursor-outline ref={cursorOutlineRef} />

      <header className={isScrolled ? 'scrolled' : ''}>
        <button className="logo" onClick={() => handleNavClick('home')}>
          BiSoKoBa
        </button>
        <nav>
          {sectionIds.map((id) => (
            <button
              key={id}
              className={activeSection === id ? 'active' : ''}
              onClick={() => handleNavClick(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
        <div className="theme-toggle" id="themeToggle" onClick={() => setThemeModalOpen(true)}>
          <i className="fas fa-palette" />
        </div>
      </header>

      <div id="particles-js" aria-hidden="true" />

      <section className="home" id="home">
        <div className="home-content">
          <h1>
            Hi, I am <span className="name">BiSoKoBa</span>
          </h1>
          <h3 className="typing-text">
            I&apos;m a <span className="typed-word">{typedWord}</span>
          </h3>
          <p>Crafting exceptional digital experiences through clean code and creative solutions</p>
          <div className="stats" ref={statsRef}>
            {stats.map((stat, index) => (
              <div className="stat-box" key={stat.label}>
                <h4>
                  <span className="counter" data-target={stat.value}>
                    {counterValues[index] || 0}
                  </span>
                  {stat.suffix}
                </h4>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="social-icons">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.url} aria-label={social.label}>
                <i className={social.icon} />
              </a>
            ))}
          </div>
          <button className="btn" onClick={() => handleNavClick('contact')}>
            Contact Me
          </button>
        </div>
        <div className="home-img">
          <div className="img-wrapper">
            <img src="/photo.jpg" alt="BiSoKoBa Profile" />
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <h2 className="section-title">
          My <span>Services</span>
        </h2>
        <div className="services-container">
          {services.map((service) => (
            <div className="service-box" key={service.title}>
              <i className={service.icon} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="skills" id="skills">
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>
        <div className="skills-container">
          {skills.map((skill) => (
            <div className="skill-box" key={skill.name}>
              <div className="skill-info">
                <span>{skill.name}</span>
                <span>{skill.level}</span>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: skill.level }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects" id="projects">
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
        <div className="project-filters">
          {projectFilters.map((filter) => (
            <button
              key={filter.value}
              className={`filter-btn ${projectFilter === filter.value ? 'active' : ''}`}
              onClick={() => setProjectFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className={`project-card ${project.hidden ? 'hide' : ''}`}
              data-category={project.category}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.icon} href={link.url}>
                        <i className={link.icon} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials" id="testimonials">
        <h2 className="section-title">
          Client <span>Reviews</span>
        </h2>
        <div className="testimonials-container">
          <div className="testimonial-slider">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}
              >
                <div className="testimonial-content">
                  <i className="fas fa-quote-left" />
                  <p>{testimonial.quote}</p>
                  <div className="testimonial-author">
                    <img src={testimonial.avatar} alt={testimonial.author} />
                    <div>
                      <h4>{testimonial.author}</h4>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-navigation">
            <button
              className="testimonial-btn prev"
              onClick={() =>
                showTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length)
              }
            >
              <i className="fas fa-chevron-left" />
            </button>
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => showTestimonial(index)}
                />
              ))}
            </div>
            <button
              className="testimonial-btn next"
              onClick={() => showTestimonial((currentTestimonial + 1) % testimonials.length)}
            >
              <i className="fas fa-chevron-right" />
            </button>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>
        <div className="contact-container">
          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="contact-form"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="access_key" value="ed532ad7-03c8-4eef-b71f-5f95982aae09" />
            <div className="form-group">
              <input type="text" id="name" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" id="email" name="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea id="message" name="message" placeholder="Your Message" rows="6" required />
            </div>
            <button type="submit" className="btn" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>BiSoKoBa</h3>
            <p>Creating digital excellence, one project at a time.</p>
            <div className="social-icons">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.url}>
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <button onClick={() => handleNavClick('home')}>Home</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')}>Services</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('projects')}>Projects</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')}>Contact</button>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <i className="fas fa-envelope" /> Badamdorjbadam0611@gmail.com
              </li>
              <li>
                <i className="fas fa-phone" /> +976 86220611
              </li>
              <li>
                <i className="fas fa-location-dot" /> Ulaanbaatar, MN
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 BiSoKoBa. All rights reserved.</p>
          <div className={`scroll-top ${isScrolled ? 'active' : ''}`} id="scrollTop" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <i className="fas fa-arrow-up" />
          </div>
        </div>
      </footer>

      {themeModalOpen && (
        <div className="theme-modal active" id="themeModal" onClick={(e) => e.target === e.currentTarget && setThemeModalOpen(false)}>
          <div className="theme-modal-content">
            <h3>Choose Your Theme</h3>
            <div className="theme-options">
              {themeOptions.map((option) => (
                <div
                  key={option.value}
                  className="theme-option"
                  onClick={() => {
                    setTheme(option.value)
                    setThemeModalOpen(false)
                  }}
                >
                  <div className="theme-preview" style={{ background: option.gradient }} />
                  <span>{option.label}</span>
                </div>
              ))}
            </div>
            <button className="close-modal" id="closeModal" onClick={() => setThemeModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default App
