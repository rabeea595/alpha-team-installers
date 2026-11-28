import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getBlogPostBySlug } from '@/src/data/blogPosts';
import { BUSINESS_INFO } from '@/src/data/business';
import { SeoHead, buildBreadcrumbSchema } from '@/src/components/SeoHead';
import { Breadcrumbs } from '@/src/components/Breadcrumbs';
import { SmoothImage } from '@/src/components/SmoothImage';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';
import { NotFoundPage } from './NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedPosts = post.relatedPostSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    author: {
      '@type': 'Organization',
      name: BUSINESS_INFO.legalName,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_INFO.legalName,
    },
    mainEntityOfPage: `${BUSINESS_INFO.domain}${post.path}`,
  };

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.metaDescription}
        canonicalPath={post.path}
        ogType="article"
        schemas={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
            { name: post.title, path: post.path },
          ]),
        ]}
      />

      {/* Article Header */}
      <section className="bg-hero-mist text-[#162235] border-b border-[#DCE4EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog/' },
              { label: post.category },
            ]}
            variant="light"
          />
          <p className="text-xs font-mono-spec font-semibold text-[#365E84] mb-2">
            {post.category} · {post.publishedDate} · {post.readingTime}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#162235]">
            {post.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#546375] max-w-3xl">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Main Article Body + TOC Sidebar */}
      <article className="bg-white py-14 sm:py-16 border-b border-[#DCE4EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#F3F6FA]">
              <SmoothImage
                asset={post.heroImage}
                alt={post.heroAlt}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {post.introParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base sm:text-lg leading-relaxed text-[#162235]">
                  {paragraph}
                </p>
              ))}
            </div>

            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="pt-6 border-t border-[#DCE4EE] space-y-4 scroll-mt-24"
              >
                <h2 className="text-2xl font-extrabold text-[#162235]">{section.heading}</h2>
                {section.paragraphs?.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#546375]">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-1">
                    {section.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-4 h-4 text-[#365E84] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="text-[15px] leading-relaxed text-[#546375]">
                          {b.label && <strong className="text-[#162235]">{b.label}: </strong>}
                          {b.text}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {section.comparisonTable && (
                  <div className="overflow-x-auto border border-[#DCE4EE] rounded-xl mt-4">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-[#162235] text-white">
                        <tr>
                          {section.comparisonTable.headers.map((header) => (
                            <th key={header} className="px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE4EE] bg-white">
                        {section.comparisonTable.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 ${
                                  cellIdx === 0 ? 'font-bold text-[#162235]' : 'text-[#546375]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <MotionCard3D>
              <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-3">
                <h2 className="text-base font-extrabold text-[#162235]">In This Guide</h2>
                <nav aria-label="Article table of contents">
                  <ul className="space-y-2 text-sm">
                    {post.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-[#546375] hover:text-[#365E84] font-medium transition-colors"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </MotionCard3D>

            <MotionCard3D>
              <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-4">
                <h2 className="text-base font-extrabold text-[#162235]">Related Service</h2>
                <Link
                  to={post.relatedServicePath}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235]"
                >
                  <span>{post.relatedServiceLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <div className="pt-3 border-t border-[#DCE4EE]">
                  <h3 className="text-sm font-bold text-[#162235] mb-2">Service Areas Referenced</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.relatedCities.map((c) => (
                      <Link
                        key={c.path}
                        to={c.path}
                        className="px-3 py-1.5 bg-[#F3F6FA] border border-[#DCE4EE] rounded-full text-xs font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84]"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </MotionCard3D>

            {relatedPosts.length > 0 && (
              <MotionCard3D>
                <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-3">
                  <h2 className="text-base font-extrabold text-[#162235]">More Drywall Guides</h2>
                  <ul className="space-y-3">
                    {relatedPosts.map((rp) => (
                      <li key={rp.slug}>
                        <Link
                          to={rp.path}
                          className="text-sm font-semibold text-[#162235] hover:text-[#365E84] transition-colors block"
                        >
                          {rp.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard3D>
            )}
          </aside>
        </div>
      </article>

      <EstimateCTA preselectedService={post.relatedServiceLabel} />
    </>
  );
}
