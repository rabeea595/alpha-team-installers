import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/src/data/blogPosts';
import { BUSINESS_INFO } from '@/src/data/business';
import { SeoHead, buildBreadcrumbSchema } from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { SmoothImage } from '@/src/components/SmoothImage';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';

export function BlogIndexPage() {
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Drywall Tips & Guides for Oregon Homeowners | Alpha Team"
        description="Practical drywall guides on Portland repair pricing, Level 4 vs Level 5 finishes, water damage, framing, and texture matching from Alpha Team."
        canonicalPath="/blog/"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Alpha Team Drywall Tips and Guides',
            url: `${BUSINESS_INFO.domain}/blog/`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
          ]),
        ]}
      />

      <HeroSection
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        kicker="Guides & Project Planning"
        h1="Drywall Tips and Guides for Oregon Property Owners"
        quickAnswer="Clear, practical answers on drywall repair pricing, choosing between Level 4 and Level 5 finishing, handling water-damaged ceilings, light-gauge metal stud framing, basement planning, and texture matching."
      />

      <section className="bg-[#F3F6FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter drywall blog guides by topic"
            className="flex flex-wrap items-center gap-2 mb-10 p-1.5 bg-[#E6EDF5] border border-[#DCE4EE] rounded-full w-fit"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#365E84] text-white shadow-sm'
                      : 'text-[#546375] hover:text-[#162235]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <MotionCard3D key={post.slug} className="flex">
                <article className="w-full group bg-white border border-[#DCE4EE] rounded-xl overflow-hidden flex flex-col">
                  <Link
                    to={post.path}
                    className="block aspect-[4/3] overflow-hidden bg-[#162235]"
                  >
                    <SmoothImage
                      asset={post.heroImage}
                      alt={post.heroAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#546375] mb-1.5">
                        {post.category} · {post.readingTime}
                      </p>
                      <h2 className="text-xl font-bold text-[#162235] leading-snug">
                        <Link to={post.path} className="hover:text-[#365E84] transition-colors">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#546375]">{post.excerpt}</p>
                    </div>
                    <div className="pt-4 border-t border-[#DCE4EE]">
                      <Link
                        to={post.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] transition-colors"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </MotionCard3D>
            ))}
          </div>
        </div>
      </section>

      <EstimateCTA />
    </>
  );
}
