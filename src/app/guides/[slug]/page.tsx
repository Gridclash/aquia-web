import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import guides from "@/data/guides.json";
import { SITE, buildGuestyDeepLink } from "@/config/site";

type Guide = (typeof guides)[number];

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.titleTag || `${guide.title} | AQUIA Anguilla`,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: {
      title: guide.titleTag || guide.title,
      description: guide.description,
      url: `${SITE.domain}/guides/${guide.slug}/`,
      images: ["/og/default.png"],
    },
  };
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-[#141517]">{part.slice(2, -2)}</strong>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const href = linkMatch[2];
      const external = href.startsWith("http");
      return (
        <a
          key={i}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-[#9C7A3C] underline underline-offset-2 hover:text-[#7A5E29]"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function MarkdownBlocks({ body }: { body: string }) {
  const lines = body.split("\n");
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      nodes.push(
        <h2 key={i} className="font-serif text-2xl md:text-3xl text-[#141517] pt-6 pb-2 border-b border-[#E5DFD3]">
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      nodes.push(
        <h3 key={i} className="font-serif text-xl text-[#141517] pt-4">
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (row: string) =>
          row
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim());
        const headers = parseRow(tableLines[0]);
        const rows = tableLines.slice(2).map(parseRow);
        nodes.push(
          <div key={`tbl-${i}`} className="overflow-x-auto my-4 rounded-xl border border-[#E5DFD3] bg-white">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-[#F3EFE6] text-[#141517]">
                <tr>
                  {headers.map((h, hi) => (
                    <th key={hi} className="px-4 py-3 font-semibold border-b border-[#E5DFD3] whitespace-nowrap">
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-[#3A3732]">
                {rows.map((r, ri) => (
                  <tr key={ri} className="hover:bg-[#FAF8F5]">
                    {r.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 align-top">
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="list-disc pl-6 space-y-2 text-[#3A3732] leading-relaxed">
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it)}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      nodes.push(
        <ol key={`ol-${i}`} className="list-decimal pl-6 space-y-2 text-[#3A3732] leading-relaxed">
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it)}</li>
          ))}
        </ol>
      );
      continue;
    }
    nodes.push(
      <p key={i} className="text-[#3A3732] leading-relaxed text-base">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div className="space-y-4">{nodes}</div>;
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide: Guide | undefined = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const directUrl = buildGuestyDeepLink("2027-01-15", "2027-01-19", 10);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AQUIA Anguilla", item: SITE.domain },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.domain}/guides/` },
      { "@type": "ListItem", position: 3, name: guide.title, item: `${SITE.domain}/guides/${guide.slug}/` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#141517] pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {guide.faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guide.faqJsonLd) }} />
      )}

      <header className="border-b border-[#E5DFD3] bg-[#FAF8F5]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <Link href="/" className="font-serif tracking-[0.28em] text-lg md:text-xl text-[#9C7A3C] shrink-0">AQUIA</Link>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#55524C]">
            <Link href="/guides/" className="hover:text-[#9C7A3C]">All Guides</Link>
            <Link href="/trade" className="hidden sm:inline hover:text-[#9C7A3C]">Advisors</Link>
            <a href={directUrl} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 rounded bg-[#9C7A3C] text-white font-semibold whitespace-nowrap">
              Book Direct
            </a>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 pt-10 space-y-6">
        <nav className="text-xs font-mono uppercase tracking-[0.2em] text-[#9C7A3C]">
          <Link href="/" className="hover:underline">AQUIA Anguilla</Link> &rsaquo;{" "}
          <Link href="/guides/" className="hover:underline">Planning Guides</Link>
        </nav>

        <h1 className="font-serif text-3xl md:text-5xl text-[#141517] leading-tight">{guide.title}</h1>
        {guide.description && (
          <p className="text-base md:text-lg text-[#55524C] leading-relaxed border-l-2 border-[#9C7A3C] pl-4">
            {guide.description}
          </p>
        )}

        <MarkdownBlocks body={guide.body} />

        <section className="mt-12 rounded-2xl border border-[#D4B475] bg-[#141517] text-[#F5F1E8] p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4B475]">Direct Booking Advantage &bull; Save up to 17% vs. OTAs</div>
            <h2 className="font-serif text-2xl mt-1">Reserve AQUIA Anguilla Direct</h2>
            <p className="text-sm text-[#C9C1B4] mt-1">
              7 bedrooms (sleeps 13) &bull; 2-min walk to quiet white-sand beach &bull; $0 cleaning fee &bull; +13% GenST &amp; +10% Service Charge.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider hover:bg-[#e5c98e]"
            >
              Check 2027–2029 Availability &rarr;
            </a>
            <a
              href={`mailto:${SITE.conciergeEmail}?subject=${encodeURIComponent(`AQUIA Inquiry — ${guide.title}`)}`}
              className="px-5 py-3 rounded-lg border border-[#D4B475]/50 text-[#D4B475] text-xs font-bold uppercase tracking-wider hover:bg-[#D4B475]/10"
            >
              Email Concierge
            </a>
          </div>
        </section>
        <footer className="mt-14 pt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B665D]">
          <span>AQUIA Anguilla &middot; West End &middot; Operated by Vastward Ltd.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-[#9C7A3C]">Estate</Link>
            <Link href="/guides/" className="hover:text-[#9C7A3C]">All Guides</Link>
            <Link href="/trade/" className="hover:text-[#9C7A3C]">Advisors</Link>
            <Link href="/terms/" className="hover:text-[#9C7A3C]">Terms</Link>
            <Link href="/privacy/" className="hover:text-[#9C7A3C]">Privacy</Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
