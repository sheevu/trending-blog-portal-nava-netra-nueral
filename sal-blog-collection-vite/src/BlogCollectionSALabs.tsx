import { useMemo, useState, useEffect } from "react";
import { Search, Filter, Clock, ArrowRight, Star, TrendingUp, Newspaper, BookOpen, Sparkles, Globe, Mail, Send, Share2, X, Menu, Flame, BadgePercent } from "lucide-react";

const BASE = "https://www.sudarshan-ai-labs.com/";

const categories = [
  "All",
  "AI Insights",
  "MSME Growth",
  "Automation",
  "Tools",
  "Success Stories",
  "Case Studies",
];

const catGradient = (cat: string) => {
  switch (cat) {
    case "AI Insights":
      return "from-indigo-600 via-fuchsia-500 to-cyan-500";
    case "MSME Growth":
      return "from-emerald-600 via-teal-500 to-lime-500";
    case "Automation":
      return "from-sky-600 via-cyan-500 to-indigo-500";
    case "Tools":
      return "from-amber-600 via-orange-500 to-yellow-500";
    case "Success Stories":
      return "from-rose-600 via-pink-500 to-violet-500";
    case "Case Studies":
      return "from-purple-600 via-indigo-500 to-blue-500";
    default:
      return "from-indigo-600 via-cyan-500 to-emerald-500";
  }
};

type BlogItem = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: number;
  featured: boolean;
  popular: boolean;
  imageAlt: string;
};

const blogData: BlogItem[] = [
  { id: "b1", title: "Why 90% of Kirana Stores in India Lose Sales Daily — And the ₹89 Digital Dukaan Fix (2025 Guide)", excerpt: "Missed calls, manual diaries, zero online presence. The ₹89 WhatsApp dukaan fixes it with AI CRM, auto-billing, and Hindi support.", category: "MSME Growth", author: "Sudarshan Editorial", date: "2025-08-20", readingTime: 6, featured: true, popular: true, imageAlt: "Kirana store going digital via WhatsApp" },
  { id: "b2", title: "From Samose to Sales: Launch an Online Store for Just ₹89", excerpt: "₹89 beats ₹50,000 websites. Turn WhatsApp into your sales channel with AI chatbot, Hindi CRM, and hyperlocal ads.", category: "AI Insights", author: "Sudarshan Editorial", date: "2025-08-18", readingTime: 7, featured: true, popular: true, imageAlt: "Street vendor selling chai and snacks with QR/online orders" },
  { id: "b3", title: "WhatsApp Is the New Dukaan: How Lucknow Retailers Win Back Customers", excerpt: "500M Indians on WhatsApp. Use broadcasts, Status, and AI CRM to double orders without commissions.", category: "Automation", author: "Sudarshan Editorial", date: "2025-08-16", readingTime: 5, featured: false, popular: true, imageAlt: "WhatsApp orders lighting up for a local grocery" },
  { id: "b4", title: "Case Study 2025: A Chai Stall in UP Earned ₹15,000 Extra with AI Tools", excerpt: "Broadcast lists, micro-offers, and ₹100/day ads turned evening peaks into steady profit.", category: "Case Studies", author: "Sudarshan Editorial", date: "2025-08-14", readingTime: 6, featured: true, popular: false, imageAlt: "Chai stall with digital ordering poster" },
  { id: "b5", title: "Digital India 2027: Why MSMEs Must Start with Sudarshan’s ₹89 Store Today", excerpt: "Align with ONDC & DPIIT push. Cheapest entry: AI marketing + WhatsApp CRM for local retailers.", category: "MSME Growth", author: "Sudarshan Editorial", date: "2025-08-12", readingTime: 8, featured: false, popular: true, imageAlt: "MSME growth graph with India map" },
  { id: "b6", title: "Pen-Paper vs AI OCR: The Real Cost of Manual Billing for Kiranas", excerpt: "OCR + CRM turns handwritten bills into sales reports, reminders, and repeat orders.", category: "Tools", author: "Sudarshan Editorial", date: "2025-08-10", readingTime: 5, featured: false, popular: false, imageAlt: "Phone scanning a notebook bill to digitize" },
  { id: "b7", title: "Beat Blinkit, Zepto, Instamart — With Your Own ₹89 Dukaan", excerpt: "Own your customer list. Zero commission. AI upsell bundles and loyalty discounts.", category: "Success Stories", author: "Sudarshan Editorial", date: "2025-08-08", readingTime: 7, featured: false, popular: true, imageAlt: "Local grocery triumphing over big delivery apps" },
  { id: "b8", title: "Google My Business Playbook for Lucknow MSMEs (2025)", excerpt: "Rank in Hazratganj, Alambagh, Indira Nagar with reviews, photos, and posts.", category: "MSME Growth", author: "Sudarshan Editorial", date: "2025-08-07", readingTime: 6, featured: false, popular: true, imageAlt: "GMB dashboard with India map" },
  { id: "b9", title: "AI Ad Copy that Sells: Hindi + Hinglish Templates for Meta Ads", excerpt: "Steal these hooks for CTR > 3.5% in Lucknow retail niches.", category: "AI Insights", author: "Sudarshan Editorial", date: "2025-08-06", readingTime: 5, featured: false, popular: true, imageAlt: "Ad copy examples on phone" },
  { id: "b10", title: "Invoice OCR → Sales CRM: A No-Code Flow for Kiranas", excerpt: "Google Drive + Apps Script + Sheet automations for DPR and reminders.", category: "Automation", author: "Sudarshan Editorial", date: "2025-08-05", readingTime: 7, featured: false, popular: false, imageAlt: "OCR pipeline diagram" },
  { id: "b11", title: "WhatsApp Broadcasts: Do’s & Don’ts (TRAI-friendly)", excerpt: "Avoid spam, segment buyers, use Status + CTAs for repeat orders.", category: "Tools", author: "Sudarshan Editorial", date: "2025-08-04", readingTime: 4, featured: false, popular: true, imageAlt: "WhatsApp interface with broadcast list" },
  { id: "b12", title: "Case Study: Indira Nagar Stationery Shop Doubled AOV with Bundles", excerpt: "₹99 combo offers + school reopening calendar boosted margins.", category: "Case Studies", author: "Sudarshan Editorial", date: "2025-08-03", readingTime: 6, featured: true, popular: true, imageAlt: "Stationery store with bundle offer poster" },
  { id: "b13", title: "Local SEO for Tiffin Services: Rank & Convert in 14 Days", excerpt: "Menu schema, college hostels targeting, lunchtime WhatsApp reminders.", category: "MSME Growth", author: "Sudarshan Editorial", date: "2025-08-02", readingTime: 6, featured: false, popular: false, imageAlt: "Tiffin service containers with QR" },
  { id: "b14", title: "Festival Sales Planner: Ganesh Chaturthi → Diwali Offers Calendar", excerpt: "Plug-and-play calendar with creatives and copy in Hinglish.", category: "Success Stories", author: "Sudarshan Editorial", date: "2025-08-01", readingTime: 8, featured: false, popular: true, imageAlt: "Festival lights with sale tags" },
];

type NewsItem = { id: string; title: string; tag: string; date: string; };
const trendingNews: NewsItem[] = [
  { id: "n1", title: "UP Startup Policy push: MSME digitization grants—how to align", tag: "Policy", date: "2025-08-20" },
  { id: "n2", title: "ONDC expands grocery pilots in Tier-2 cities—Lucknow in focus", tag: "ONDC", date: "2025-08-19" },
  { id: "n3", title: "RBI alerts on payment fraud—MSME WhatsApp safety checklist", tag: "Security", date: "2025-08-18" },
  { id: "n4", title: "Google rolls out AI Overviews in India—SEO changes for MSMEs", tag: "SEO", date: "2025-08-17" },
];

function Badge({ children, className = "" }: {children: React.ReactNode; className?: string}) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

function Card({ children }: {children: React.ReactNode}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
      {children}
    </div>
  );
}

function BlogCard({ item, onOpen }: {item: BlogItem; onOpen: (item: BlogItem)=>void}) {
  const grad = catGradient(item.category);
  return (
    <Card>
      <a href={BASE} aria-label={`Open ${item.title}`} target="_blank" rel="noopener noreferrer">
        <div className={`h-40 w-full rounded-t-2xl bg-gradient-to-br ${grad} opacity-95`}/>
      </a>
      <div className="p-4 md:p-5">
        <div className="mb-2 flex items-center gap-2">
          <Badge className="bg-emerald-50 text-emerald-700">{item.category}</Badge>
          {item.featured && (
            <Badge className="bg-indigo-50 text-indigo-700"><Star className="mr-1 h-3 w-3" /> Editor’s Pick</Badge>
          )}
          {item.popular && (
            <Badge className="bg-amber-50 text-amber-700"><TrendingUp className="mr-1 h-3 w-3" /> Popular</Badge>
          )}
        </div>
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-slate-900">
          {item.title}
        </h3>
        <p className="mb-4 line-clamp-3 text-slate-600">{item.excerpt}</p>
        <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {item.readingTime} min read</span>
          <span>{new Date(item.date).toLocaleDateString()}</span>
        </div>
        <a
          href={BASE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${item.title}`}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
          onClick={(e) => {
            e.preventDefault();
            onOpen(item);
            window.open(BASE, "_blank");
          }}
        >
          Read Now <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </Card>
  );
}

function Drawer({ open, onClose, children }: {open: boolean; onClose: ()=>void; children: React.ReactNode}) {
  return (
    <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-md transform bg-white p-5 shadow-2xl transition ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Sidebar"
      >
        <button onClick={onClose} aria-label="Close sidebar" className="mb-4 rounded-xl border px-3 py-2 text-slate-600 hover:bg-slate-50">
          <X className="h-5 w-5" />
        </button>
        {children}
      </aside>
    </div>
  );
}

function NewsletterForm() {
  return (
    <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
      <label className="block text-sm font-medium text-slate-700">Get weekly AI growth blogs in your inbox</label>
      <input
        type="email"
        required
        placeholder="you@business.com"
        className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:border-slate-500 focus:outline-none"
      />
      <a href={`${BASE}subscribe`} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 font-semibold text-white transition hover:bg-emerald-700">
        <Mail className="h-4 w-4" /> Subscribe
      </a>
    </form>
  );
}

function EditorsPicks({ items, onOpen }: {items: BlogItem[]; onOpen: (item: BlogItem)=>void}) {
  const picks = items.filter((i) => i.featured).slice(0, 6);
  if (!picks.length) return null;
  return (
    <section className="mx-auto mt-10 max-w-6xl px-4">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-indigo-600" />
        <h2 className="text-xl font-bold">Editor’s Picks</h2>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
        {picks.map((p) => (
          <div key={p.id} className="min-w-[280px] max-w-xs">
            <BlogCard item={p} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BlogCollectionSALabs() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [sort, setSort] = useState("Latest");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detail, setDetail] = useState<BlogItem | null>(null);

  const filtered = useMemo(() => {
    let items = blogData.filter((b) =>
      (selectedCat === "All" || b.category === selectedCat) &&
      (b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase()))
    );

    if (sort === "Latest") items = items.sort((a, b) => +new Date(b.date) - +new Date(a.date));
    if (sort === "Top") items = items.sort((a, b) => (Number(b.popular) - Number(a.popular)) || (b.readingTime - a.readingTime));
    if (sort === "Trending") items = items.sort((a, b) => Number(b.featured) - Number(a.featured));

    return items;
  }, [query, selectedCat, sort]);

  useEffect(() => {
    document.title = "Sudarshan AI Labs — Blog Collection";
  }, []);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sudarshan AI Labs",
    url: BASE,
    logo: "https://static.wixstatic.com/media/820129_89748948125c4c8297b8e393b684f76e~mv2.png",
    sameAs: [
      `${BASE}`,
      "https://www.linkedin.com/company/sudarshan-ai-labs/",
      "https://x.com/SudarshanAILabs",
    ],
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Sudarshan AI Labs — Blog",
    url: `${BASE}blog`,
    inLanguage: "en-IN",
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <a href={BASE} target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500" aria-label="Sudarshan AI Labs logo" />
            <div>
              <p className="text-sm font-semibold leading-tight">Sudarshan AI Labs</p>
              <p className="text-xs text-slate-500">Empowering MSMEs with AI & Digital Growth</p>
            </div>
          </div>
          <nav className="hidden items-center gap-5 text-sm md:flex">
            {[
              { label: "Home", href: BASE },
              { label: "Blog", href: `${BASE}blog` },
              { label: "Categories", href: `${BASE}blog` },
              { label: "Case Studies", href: `${BASE}case-studies` },
              { label: "About", href: `${BASE}about` },
              { label: "Contact", href: `${BASE}contact` },
              { label: "Subscribe", href: `${BASE}subscribe` },
            ].map((i) => (
              <a key={i.label} href={i.href} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900">
                {i.label}
              </a>
            ))}
          </nav>
          <button className="rounded-xl border px-3 py-2 text-slate-700 hover:bg-slate-50 md:hidden" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-cyan-50 to-emerald-50" />
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
            <Newspaper className="h-4 w-4" /> Curated for Indian startups, entrepreneurs & small business owners
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Discover AI Trends, Digital Growth Strategies, and MSME Success Stories
          </h1>
          <p className="max-w-2xl text-slate-600">
            Bold, readable insights on AI, digital marketing, MSME growth and tools. Built for Bharat.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={`${BASE}subscribe`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">
              <Mail className="h-4 w-4" /> Subscribe
            </a>
            <a href={`${BASE}submit`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-semibold text-slate-800 hover:bg-slate-50">
              <Send className="h-4 w-4" /> Submit Your Blog
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid gap-4 md:grid-cols-3">
          {[{icon: Flame, title: "Free Consultation", subtitle: "Book a 15‑min growth call", href: `${BASE}consult`}, {icon: BadgePercent, title: "AI Marketplace", subtitle: "₹89 store & tools", href: `${BASE}marketplace`}, {icon: Sparkles, title: "Collaboration", subtitle: "Partner with SAL", href: `${BASE}partner`}].map(({icon:Icon,title,subtitle,href}) => (
            <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:shadow-md">
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-slate-600">{subtitle}</p>
              </div>
              <Icon className="h-6 w-6 text-indigo-600" />
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-6 max-w-6xl px-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
            <input
              aria-label="Search blogs"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: WhatsApp store, OCR billing, MSME, Google Ads…"
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-3 text-slate-800 placeholder-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-slate-500" />
            <select
              aria-label="Sort blogs"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 focus:border-slate-500 focus:outline-none"
            >
              <option>Latest</option>
              <option>Top</option>
              <option>Trending</option>
            </select>
          </div>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCat(c)}
              className={`rounded-full border px-3 py-1 text-sm transition ${selectedCat === c ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <EditorsPicks items={blogData} onOpen={setDetail} />

      <section className="mx-auto mt-8 max-w-6xl px-4">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-amber-600" />
          <h2 className="text-xl font-bold">Trending News</h2>
          <a className="ml-auto text-sm font-semibold text-indigo-700 hover:underline" href={`${BASE}news`} target="_blank" rel="noopener noreferrer">View all →</a>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {trendingNews.map((n) => (
            <a key={n.id} href={BASE} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
              <div className="mb-1 flex items-center gap-2 text-xs text-slate-600">
                <Badge className="bg-slate-100 text-slate-700">{n.tag}</Badge>
                <span>• {new Date(n.date).toLocaleDateString()}</span>
              </div>
              <p className="font-medium">{n.title}</p>
            </a>
          ))}
        </div>
      </section>

      <main className="mx-auto mt-8 max-w-6xl px-4 pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <BlogCard key={item.id} item={item} onOpen={setDetail} />
          ))}
        </div>
      </main>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Search</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try: ₹89 store"
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-3 text-slate-800 placeholder-slate-400 focus:border-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div id="subscribe" className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <NewsletterForm />
          </div>

          <div className="rounded-2xl border border-slate-200 p-4">
            <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold"><Globe className="h-4 w-4 text-indigo-600" /> MSME Scheme Highlight</h3>
            <p className="text-sm text-slate-600">Explore ONDC, Udyam & DPIIT programs that support digital MSMEs.</p>
            <a href={`${BASE}schemes`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-indigo-700 hover:underline">View schemes →</a>
          </div>

          <div id="submit" className="rounded-2xl border border-slate-200 p-4">
            <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold"><BookOpen className="h-4 w-4 text-emerald-600" /> Submit Your Blog</h3>
            <p className="text-sm text-slate-600">Have a case study or AI tool tutorial? Share it with the community.</p>
            <a href={`${BASE}submit`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-emerald-700 hover:underline">Open submission form →</a>
          </div>
        </div>
      </Drawer>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDetail(null)} aria-hidden="true" />
          <article className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-4">
              <h3 className="text-lg font-bold">{detail.title}</h3>
              <button onClick={() => setDetail(null)} aria-label="Close" className="rounded-xl border px-3 py-2 hover:bg-slate-50"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-4">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Clock className="h-4 w-4" /> {detail.readingTime} min read
                <span>•</span>
                <span>{new Date(detail.date).toLocaleDateString()}</span>
                <span>•</span>
                <span>{detail.author}</span>
              </div>
              <p className="text-slate-700">{detail.excerpt}</p>
              <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                Full article coming soon. Use the CTA below to consult or subscribe.
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`${BASE}subscribe`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"><Mail className="h-4 w-4" /> Subscribe</a>
                <button className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-semibold hover:bg-slate-50"><Share2 className="h-4 w-4" /> Share</button>
              </div>
            </div>
          </article>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-6 md:grid-cols-4">
            <div>
              <p className="font-semibold">Sudarshan AI Labs</p>
              <p className="text-sm text-slate-600">Affordable AI-enabled digital growth for MSMEs.</p>
            </div>
            <div>
              <p className="mb-2 font-semibold">Links</p>
              <ul className="space-y-1 text-sm text-slate-600">
                <li><a href={`${BASE}privacy`} target="_blank" rel="noopener noreferrer" className="hover:underline">Privacy Policy</a></li>
                <li><a href={`${BASE}terms`} target="_blank" rel="noopener noreferrer" className="hover:underline">Terms</a></li>
                <li><a href={`${BASE}schemes`} target="_blank" rel="noopener noreferrer" className="hover:underline">MSME Schemes</a></li>
                <li><a href={`${BASE}contact`} target="_blank" rel="noopener noreferrer" className="hover:underline">Contact</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold">Categories</p>
              <ul className="space-y-1 text-sm text-slate-600">
                {categories.filter((c) => c !== "All").map((c) => (
                  <li key={c}><a href={`${BASE}blog`} target="_blank" rel="noopener noreferrer" className="hover:underline">{c}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold">Subscribe</p>
              <NewsletterForm />
            </div>
          </div>
          <div className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} Sudarshan AI Labs. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
