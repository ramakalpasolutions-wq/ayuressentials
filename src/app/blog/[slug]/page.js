import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Reveal from '@/components/ui/Reveal'
import connectMongoDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'

// ── Fallback content ──────────────────────────────────────────────────────
const FALLBACK_POSTS = {
  'three-doshas-explained': {
    title: 'The Three Doshas Explained: Vata, Pitta & Kapha',
    category: 'Ayurveda Basics',
    readTime: '5 min read',
    publishedAt: '2024-01-15',
    excerpt: 'Discover the foundational principles of Ayurvedic body types.',
    content: `
      <p>In Ayurveda, the three doshas — Vata, Pitta, and Kapha — are biological energies found throughout the human body and mind. They govern all physical and mental processes and provide every living being with an individual blueprint for health and fulfillment.</p>
      <h2>Vata Dosha</h2>
      <p>Vata is composed of space and air elements. It governs all movement in the body — the flow of breath, the pulsation of the heart, muscle contractions, and nerve impulses.</p>
      <h2>Pitta Dosha</h2>
      <p>Pitta is composed of fire and water elements. It governs digestion, absorption, assimilation, nutrition, metabolism, and body temperature.</p>
      <h2>Kapha Dosha</h2>
      <p>Kapha is composed of earth and water elements. It cements the elements in the body, providing structure to all things from a single cell to the powerful musculature of the body.</p>
    `,
  },
}

// ── Data fetching ─────────────────────────────────────────────────────────
async function getPost(slug) {
  try {
    await connectMongoDB()
    const post = await BlogPost.findOne({ slug, published: true }).lean()
    if (post) {
      return {
        ...post,
        _id: post._id.toString(),
        publishedAt: post.publishedAt?.toISOString?.() ?? post.publishedAt,
      }
    }
  } catch { /* fall through */ }

  // Fallback
  const fallback = FALLBACK_POSTS[slug]
  if (fallback) return { ...fallback, slug }
  return null
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: `${post.title} | Aarshadhaatu Blog`,
    description: post.excerpt,
  }
}

// ── Page ──────────────────────────────────────────────────────────────────
export default async function BlogPostPage({ params }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0a0a0a] text-white">

        {/* ── Header ── */}
        <section className="relative pt-32 pb-12 px-4">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm mb-8 transition-colors">
                ← Back to Blog
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                  {post.category}
                </span>
                <span className="text-gray-600 text-sm">{date}</span>
                <span className="text-gray-600 text-sm">·</span>
                <span className="text-gray-600 text-sm">{post.readTime}</span>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{post.title}</h1>
            </Reveal>

            {post.excerpt && (
              <Reveal delay={0.3}>
                <p className="text-xl text-gray-400 leading-relaxed border-l-2 border-emerald-500/50 pl-4">
                  {post.excerpt}
                </p>
              </Reveal>
            )}
          </div>
        </section>

        {/* ── Cover Image ── */}
        {post.coverImage && (
          <div className="max-w-4xl mx-auto px-4 mb-12">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full rounded-2xl object-cover aspect-video"
            />
          </div>
        )}

        {/* ── Content ── */}
        <section className="px-4 pb-24">
          <div
            className="max-w-3xl mx-auto prose prose-invert prose-emerald prose-lg
              prose-headings:text-white prose-p:text-gray-400 prose-p:leading-relaxed
              prose-a:text-emerald-400 prose-strong:text-white
              prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4"
            dangerouslySetInnerHTML={{ __html: post.content ?? '' }}
          />
        </section>

      </main>
      <Footer />
    </>
  )
}