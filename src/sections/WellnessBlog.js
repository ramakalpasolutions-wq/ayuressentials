'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';
import Button from '@/components/ui/Button';
import { blogPosts } from '@/data/products';

export default function WellnessBlog() {
  return (
    <section className="relative section-pad galaxy-bg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">Knowledge Hub</span>
            <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 text-balance">
              Wellness <span className="gradient-text">Blog</span>
            </h2>
          </div>
          <Button as={Link} href="/blog" variant="ghost" size="sm">
            View All Articles <ArrowRight size={15} />
          </Button>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {blogPosts.map((post) => (
            <StaggerItem key={post.id}>
              <Link href={`/blog/${post.slug}`} data-cursor-hover>
                <article className="group glass rounded-2xl overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-400">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-black/60 backdrop-blur-sm text-gold-300 text-xs px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-lg text-cream mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-cream/55 text-sm line-clamp-2 mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-cream/40">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
