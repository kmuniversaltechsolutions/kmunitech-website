import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { PRODUCTS, SITE } from '../data/siteConfig';

export default function Products() {
  const [products, setProducts] = React.useState(() => {
    try {
      const stored = localStorage.getItem('km_unitech_admin_content');
      return stored ? JSON.parse(stored).products || PRODUCTS : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  useEffect(() => {
    document.title = `Products — ${SITE.name}`;

    const handleContentUpdate = (event) => {
      if (event.detail?.products) setProducts(event.detail.products);
    };
    window.addEventListener('km-content-updated', handleContentUpdate);
    return () => window.removeEventListener('km-content-updated', handleContentUpdate);
  }, []);

  return (
    <>
      {/* Clear, non-contradictory hero copy */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] bg-eng-grid py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[12px] text-[#64748B]">
            <Link to="/" className="hover:text-[#0A1628]">
              Home
            </Link>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0A1628]">Products</span>
          </nav>

          <div className="max-w-2xl">
            <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1628] sm:text-[44px]">
              Platforms built in-house
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#475569]">
              Through its diverse products – UniVers, UniLink, Pharmverse, and Nivora – KM UniTech aims to connect people, simplify processes, and create meaningful digital experiences. Our vision is to drive innovation and make technology accessible, impactful, and beneficial for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Product specification cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="space-y-8">
            {products.map((product, idx) => (
              <article
                key={product.id}
                id={product.id}
                className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3.5">
                  <div className="flex items-center gap-3 font-mono text-[12px] text-[#64748B]">
                    <span>0{idx + 1}</span>
                    <span className="text-[#CBD5E1]">/</span>
                    <span>{product.category}</span>
                    <span className="text-[#CBD5E1]">/</span>
                    <span>{product.version}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      product.statusTone === 'live'
                        ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                        : 'border-[#CBD5E1] bg-white text-[#475569]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        product.statusTone === 'live' ? 'bg-[#16A34A]' : 'bg-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    {product.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3.5">
                      {product.logo && (
                        <img
                          src={product.logo}
                          alt={`${product.name} logo`}
                          className={`${
                            product.id === 'universe' ? 'h-16 w-16' : 'h-12 w-12'
                          } shrink-0 rounded-lg border border-[#E2E8F0] object-cover`}
                        />
                      )}
                      <h2 className="text-[28px] font-bold tracking-[-0.025em] text-[#0A1628]">
                        {product.name}
                      </h2>
                    </div>
                    <p className="mt-1.5 text-[15.5px] font-medium text-[#1D4ED8]">
                      {product.tagline}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#475569]">
                      {product.description}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {product.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-[13.5px] text-[#334155]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      {product.external ? (
                        <a
                          href={product.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                        >
                          {product.ctaLabel}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={product.ctaHref}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
                        >
                          {product.ctaLabel}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Clean specification table */}
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:col-span-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                      Platform Specifications
                    </p>
                    <dl className="mt-4 divide-y divide-[#E2E8F0]">
                      {product.specs.map((spec) => (
                        <div
                          key={spec.key}
                          className="flex items-center justify-between gap-4 py-3 text-[13.5px]"
                        >
                          <dt className="text-[#64748B]">{spec.key}</dt>
                          <dd className="text-right font-medium text-[#0A1628]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                      <div className="flex items-center justify-between gap-4 py-3 text-[13.5px]">
                        <dt className="text-[#64748B]">Maintained By</dt>
                        <dd className="font-medium text-[#0A1628]">{SITE.name}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Summary table for quick comparison */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="03"
            eyebrow="At a Glance"
            title="Platform status matrix"
          />
          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[560px] text-left text-[13.5px]">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Platform</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-4 font-semibold text-[#0A1628]">{p.name}</td>
                    <td className="px-5 py-4 text-[#475569]">{p.category}</td>
                    <td className="px-5 py-4 font-mono text-[12px] text-[#334155]">
                      {p.status}
                    </td>
                    <td className="px-5 py-4">
                      {p.external ? (
                        <a
                          href={p.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline"
                        >
                          universe.kmunitech.in
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={p.ctaHref}
                          className="font-medium text-[#1D4ED8] hover:underline"
                        >
                          Request early access
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
