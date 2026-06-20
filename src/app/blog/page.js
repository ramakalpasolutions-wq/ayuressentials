import Link from 'next/link'

import Reveal from '@/components/ui/Reveal'
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger'
import connectMongoDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'

export const metadata = {
  title: 'Journal | Aarshadhaatu',
  description:
    'Read Ayurvedic insights, wellness rituals, herbal knowledge, and thoughtful guidance from Aarshadhaatu.',
}

const FALLBACK_POSTS = [
  {
    _id: '1',
    title: 'The Three Doshas Explained: Vata, Pitta & Kapha',
    slug: 'three-doshas-explained',
    excerpt:
      'Understand the core Ayurvedic constitutions and how they influence your body, mind, and daily balance.',
    category: 'Ayurveda Basics',
    readTime: '5 min read',
    publishedAt: '2024-01-15',
    coverImage: null,
    featured: true,
  },
  {
    _id: '2',
    title: 'Ashwagandha: The Ancient Adaptogen for Modern Stress',
    slug: 'ashwagandha-ancient-adaptogen',
    excerpt:
      'A closer look at one of Ayurveda’s most beloved herbs and its role in stress resilience and vitality.',
    category: 'Herbs',
    readTime: '6 min read',
    publishedAt: '2024-01-22',
    coverImage: null,
    featured: false,
  },
  {
    _id: '3',
    title: 'Morning Rituals for an Ayurvedic Lifestyle',
    slug: 'morning-rituals-ayurvedic-lifestyle',
    excerpt:
      'Simple rituals to begin your day with clarity, steadiness, and alignment according to Ayurvedic wisdom.',
    category: 'Lifestyle',
    readTime: '4 min read',
    publishedAt: '2024-02-02',
    coverImage: null,
    featured: false,
  },
  {
    _id: '4',
    title: 'Why Seasonal Eating Matters in Ayurveda',
    slug: 'seasonal-eating-ayurveda',
    excerpt:
      'Learn why food choices should evolve with the climate, and how seasonal living supports deeper balance.',
    category: 'Nutrition',
    readTime: '7 min read',
    publishedAt: '2024-02-11',
    coverImage: null,
    featured: false,
  },
  {
    _id: '5',
    title: 'The Power of Abhyanga: Self-Massage for Everyday Calm',
    slug: 'abhyanga-self-massage',
    excerpt:
      'A timeless self-care ritual that nourishes the nervous system, skin, and your sense of groundedness.',
    category: 'Rituals',
    readTime: '5 min read',
    publishedAt: '2024-03-01',
    coverImage: null,
    featured: false,
  },
  {
    _id: '6',
    title: 'Triphala and Digestive Balance',
    slug: 'triphala-digestive-balance',
    excerpt:
      'Explore how this classical herbal blend supports digestion, elimination, and gentle daily cleansing.',
    category: 'Herbs',
    readTime: '5 min read',
    publishedAt: '2024-03-14',
    coverImage: null,
    featured: false,
  },
]

const CATEGORIES = ['All', 'Ayurveda Basics', 'Herbs', 'Lifestyle', 'Nutrition', 'Rituals']

async function getPosts() {
  try {
    await connectMongoDB()

    const posts = await BlogPost.find({ published: true })
      .sort({ publishedAt: -1 })
      .lean()

    if (!posts || posts.length === 0) return FALLBACK_POSTS

    return posts.map((post) => ({
      ...post,
      _id: post._id.toString(),
      publishedAt: post.publishedAt?.toISOString?.() ?? post.publishedAt,
    }))
  } catch {
    return FALLBACK_POSTS
  }
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function CategoryBadge({ category }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
      style={{
        background: 'rgba(232, 180, 18, 0.08)',
        border: '1px solid rgba(232, 180, 18, 0.16)',
        color: 'var(--gold-light)',
      }}
    >
      {category}
    </span>
  )
}

function FeaturedPostCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="glass-gold block rounded-3xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="grid md:grid-cols-2">
        <div
          className="min-h-[260px] md:min-h-full flex items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at top left, rgba(232,180,18,0.18), transparent 55%), radial-gradient(circle at bottom right, rgba(74,124,89,0.18), transparent 50%), rgba(255,255,255,0.02)',
          }}
        >
          {post.coverImage ? (
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-7xl">🌿</span>
          )}
        </div>

        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 flex-wrap mb-4">
            <CategoryBadge category={post.category} />
            <span className="text-xs uppercase tracking-[0.25em] text-white/45">
              Featured
            </span>
          </div>

          <h2
            className="text-3xl md:text-4xl font-semibold leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
          >
            {post.title}
          </h2>

          <p className="text-white/70 leading-8 mb-6 line-clamp-3">{post.excerpt}</p>

          <div className="flex items-center gap-3 text-sm text-white/50">
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{post.readTime}</span>
            <span className="ml-auto" style={{ color: 'var(--gold-light)' }}>
              Read Article →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

function PostCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="glass block rounded-3xl overflow-hidden h-full transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className="aspect-[16/10] flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at top left, rgba(232,180,18,0.14), transparent 50%), radial-gradient(circle at bottom right, rgba(74,124,89,0.14), transparent 55%), rgba(255,255,255,0.02)',
        }}
      >
        {post.coverImage ? (
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-5xl">🍃</span>
        )}
      </div>

      <div className="p-6 flex flex-col h-[calc(100%-0px)]">
        <CategoryBadge category={post.category} />

        <h3
          className="text-2xl mt-4 mb-3 leading-snug line-clamp-2"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
        >
          {post.title}
        </h3>

        <p className="text-sm text-white/65 leading-7 line-clamp-3 flex-1">{post.excerpt}</p>

        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/10 text-xs text-white/45">
          <span>{formatDate(post.publishedAt)}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span className="ml-auto" style={{ color: 'var(--gold-light)' }}>
            Read →
          </span>
        </div>
      </div>
    </Link>
  )
}

export default async function BlogPage({ searchParams }) {
  const [posts, resolvedSearchParams] = await Promise.all([
    getPosts(),
    searchParams,
  ])

  const activeCategory = resolvedSearchParams?.category || 'All'

  const visiblePosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === activeCategory)

  const featuredPost =
    activeCategory === 'All'
      ? visiblePosts.find((post) => post.featured) || visiblePosts[0]
      : null

  const remainingPosts =
    activeCategory === 'All'
      ? visiblePosts.filter((post) => post._id !== featuredPost?._id)
      : visiblePosts

  return (
    <main className="galaxy-bg min-h-screen text-white">
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-20 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full blur-3xl"
            style={{ background: 'rgba(232, 180, 18, 0.08)' }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="glass-gold inline-flex items-center rounded-full px-4 py-2 text-sm font-medium mb-6">
              Aarshadhaatu Journal
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              className="text-4xl md:text-6xl font-semibold mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ayurveda, Rituals & <span className="gradient-text">Wellness Insights</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="max-w-2xl mx-auto text-white/70 leading-8">
              Thoughtful articles on herbs, balance, daily rituals, and natural living — written
              to bring ancient wisdom into a modern rhythm.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 pb-10">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <Link
                key={category}
                href={
                  category === 'All'
                    ? '/blog'
                    : `/blog?category=${encodeURIComponent(category)}`
                }
                className="rounded-full px-5 py-2 text-sm transition"
                style={
                  active
                    ? {
                        background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                        color: '#111',
                      }
                    : {
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.72)',
                      }
                }
              >
                {category}
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured */}
      {featuredPost && (
        <section className="px-4 pb-8">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <FeaturedPostCard post={featuredPost} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          {remainingPosts.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingPosts.map((post) => (
                <StaggerItem key={post._id}>
                  <PostCard post={post} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="glass rounded-3xl p-12 text-center">
              <p
                className="text-3xl mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No articles found
              </p>
              <p className="text-white/60 mb-5">
                There are no posts in this category yet.
              </p>
              <Link href="/blog" style={{ color: 'var(--gold-light)' }}>
                View all articles
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-8 md:p-12 text-center">
              <h2
                className="text-3xl md:text-4xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Stay close to the wisdom
              </h2>
              <p className="text-white/65 leading-8 mb-8 max-w-2xl mx-auto">
                Subscribe for thoughtful Ayurvedic insights, seasonal wellness guidance, and
                product updates from Aarshadhaatu.
              </p>

              <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-dark rounded-full px-5 py-3 flex-1"
                />
                <button
                  type="submit"
                  className="btn-shimmer rounded-full px-7 py-3 font-medium"
                  style={{
                    background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                    color: '#111',
                  }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}