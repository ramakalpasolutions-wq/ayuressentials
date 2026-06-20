import Link from 'next/link'

import Reveal from '@/components/ui/Reveal'
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger'

export const metadata = {
  title: 'About Us | Aarshadhaatu',
  description:
    'Learn about Aarshadhaatu, our mission, values, and commitment to authentic Ayurvedic wellness.',
}

const stats = [
  { value: '1L+', label: 'Happy Customers' },
  { value: '200+', label: 'Products' },
  { value: '50+', label: 'Farm Partners' },
  { value: '15+', label: 'Countries Served' },
]

const values = [
  {
    icon: '🌿',
    title: 'Authenticity',
    description:
      'We stay rooted in classical Ayurvedic wisdom while maintaining purity in every formulation.',
  },
  {
    icon: '✨',
    title: 'Purity',
    description:
      'No shortcuts, no harmful fillers — only carefully selected herbs and ingredients.',
  },
  {
    icon: '🌎',
    title: 'Sustainability',
    description:
      'We work with mindful sourcing partners and support responsible harvesting practices.',
  },
  {
    icon: '🕉️',
    title: 'Holistic Wellness',
    description:
      'We believe healing is not just physical — it includes balance of body, mind, and lifestyle.',
  },
]

const journey = [
  { year: '2015', text: 'Aarshadhaatu was founded with a vision to revive authentic Ayurveda for modern lives.' },
  { year: '2017', text: 'We launched our first core wellness range inspired by classical formulations.' },
  { year: '2019', text: 'We expanded sourcing partnerships with trusted herbal growers and farms.' },
  { year: '2021', text: 'Crossed our first major milestone with a growing community of loyal customers.' },
  { year: '2023', text: 'Scaled our catalog and improved access to premium Ayurvedic wellness products.' },
  { year: '2024', text: 'Continuing to blend timeless Ayurvedic knowledge with a refined modern experience.' },
]

const team = [
  {
    name: 'Dr. Arjun Sharma',
    role: 'Founder & Ayurvedic Consultant',
    bio: 'With decades of experience in Ayurvedic practice, he leads the brand vision with authenticity and depth.',
    initials: 'AS',
  },
  {
    name: 'Priya Mehta',
    role: 'Head of Product Development',
    bio: 'Priya focuses on ingredient quality, formulation refinement, and maintaining product integrity.',
    initials: 'PM',
  },
  {
    name: 'Rahul Gupta',
    role: 'Operations & Sourcing',
    bio: 'Rahul ensures smooth sourcing, fulfillment, and long-term relationships with trusted partners.',
    initials: 'RG',
  },
]

export default function AboutPage() {
  return (
    <main className="galaxy-bg min-h-screen text-white">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-16 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full blur-3xl"
            style={{ background: 'rgba(232, 180, 18, 0.08)' }}
          />
          <div
            className="absolute right-10 top-40 w-[260px] h-[260px] rounded-full blur-3xl"
            style={{ background: 'rgba(74, 124, 89, 0.08)' }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <Reveal>
            <span className="glass-gold inline-flex items-center rounded-full px-4 py-2 text-sm font-medium mb-6">
              Our Story
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              className="text-4xl md:text-6xl font-semibold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Rooted in Tradition, <span className="gradient-text">Refined for Today</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="max-w-3xl mx-auto text-base md:text-lg text-white/70 leading-8">
              Aarshadhaatu was created to bring the richness of Ayurveda into modern daily life.
              Our approach is simple: preserve ancient wisdom, honor the purity of nature, and
              craft a wellness experience that feels timeless, elegant, and trustworthy.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 pb-6">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((item) => (
              <StaggerItem key={item.label}>
                <div className="glass-dark rounded-2xl p-6 text-center h-full">
                  <div
                    className="text-3xl md:text-4xl font-semibold mb-2"
                    style={{ color: 'var(--gold)' }}
                  >
                    {item.value}
                  </div>
                  <p className="text-sm text-white/60">{item.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Mission */}
      <section className="section-pad px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <div>
              <p
                className="uppercase tracking-[0.25em] text-xs mb-4"
                style={{ color: 'var(--gold-light)' }}
              >
                Our Mission
              </p>

              <h2
                className="text-3xl md:text-5xl font-semibold leading-tight mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Bringing Ayurveda back into the rhythm of everyday life
              </h2>

              <div className="space-y-5 text-white/70 leading-8">
                <p>
                  We believe wellness should feel grounded, natural, and deeply nourishing. That
                  is why Aarshadhaatu is built around authentic ingredients, classical inspiration,
                  and a strong respect for Ayurvedic philosophy.
                </p>
                <p>
                  From sourcing herbs to shaping the customer experience, every step is guided by
                  intention, purity, and a commitment to long-term well-being instead of quick fixes.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="glass rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl"
                style={{ background: 'rgba(232, 180, 18, 0.10)' }}
              />
              <blockquote className="relative z-10">
                <p
                  className="text-2xl md:text-3xl leading-relaxed mb-6"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
                >
                  “Ayurveda is not only a system of healing — it is an art of living in harmony
                  with nature.”
                </p>
                <cite className="not-italic text-sm text-white/60">
                  — Aarshadhaatu Philosophy
                </cite>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p
                className="uppercase tracking-[0.25em] text-xs mb-4"
                style={{ color: 'var(--gold-light)' }}
              >
                Our Values
              </p>
              <h2
                className="text-3xl md:text-5xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                What guides every decision we make
              </h2>
              <p className="text-white/65 leading-8">
                Everything we do is centered around trust, elegance, and deep respect for the
                natural intelligence of Ayurvedic wellness.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="glass rounded-3xl p-6 h-full transition-transform duration-300 hover:-translate-y-1">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3
                    className="text-2xl mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-white/65 leading-7 text-sm">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Journey */}
      <section className="section-pad px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <p
                className="uppercase tracking-[0.25em] text-xs mb-4"
                style={{ color: 'var(--gold-light)' }}
              >
                Our Journey
              </p>
              <h2
                className="text-3xl md:text-5xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Milestones along the way
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            <div
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(232,180,18,0.55), rgba(74,124,89,0.3), transparent)',
              }}
            />

            <div className="space-y-10">
              {journey.map((item, index) => (
                <Reveal key={item.year} delay={index * 0.06}>
                  <div
                    className={`relative flex items-start ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div
                      className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-2 w-3 h-3 rounded-full"
                      style={{
                        background: 'var(--gold)',
                        boxShadow: '0 0 0 6px rgba(232,180,18,0.12)',
                      }}
                    />

                    <div
                      className={`ml-12 md:ml-0 md:w-1/2 ${
                        index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                      }`}
                    >
                      <div className="glass-dark rounded-2xl p-5">
                        <p className="text-lg font-semibold mb-2" style={{ color: 'var(--gold)' }}>
                          {item.year}
                        </p>
                        <p className="text-white/65 leading-7">{item.text}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p
                className="uppercase tracking-[0.25em] text-xs mb-4"
                style={{ color: 'var(--gold-light)' }}
              >
                The Team
              </p>
              <h2
                className="text-3xl md:text-5xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The people behind Aarshadhaatu
              </h2>
              <p className="text-white/65 leading-8">
                A blend of Ayurvedic insight, product care, and thoughtful operations.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="glass rounded-3xl p-7 text-center h-full transition-transform duration-300 hover:-translate-y-1">
                  <div
                    className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-2xl font-semibold mb-5"
                    style={{
                      background: 'linear-gradient(135deg, var(--gold), var(--forest))',
                      color: '#111',
                    }}
                  >
                    {member.initials}
                  </div>

                  <h3
                    className="text-2xl mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--gold-light)' }}>
                    {member.role}
                  </p>
                  <p className="text-white/65 leading-7 text-sm">{member.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="glass-gold rounded-3xl p-8 md:p-12 text-center">
              <h2
                className="text-3xl md:text-5xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Begin your wellness journey
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto leading-8 mb-8">
                Explore our Ayurvedic collection crafted with care, heritage, and a modern sense
                of refinement.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/shop"
                  className="btn-shimmer rounded-full px-8 py-3 font-medium"
                  style={{
                    background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                    color: '#111',
                  }}
                >
                  Shop Now
                </Link>

                <Link
                  href="/blog"
                  className="glass rounded-full px-8 py-3 font-medium text-white/90 hover:text-white transition"
                >
                  Read Our Journal
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}