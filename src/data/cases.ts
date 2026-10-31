// One source for the work page list, its detail panes and the prompt's `cat <case>` command.
// Order follows the Results Bank: strongest first, then the recent uSERP cases, then the older sites.
export interface CaseBarRow { k: string; v: string; pct: number }
export interface CaseStudy {
  slug: string;
  name: string;
  hint: string;
  industry: string;
  term: string;
  data: string;
  stats: { num: string; lbl: string }[];
  compare?: { caption: string; rows: CaseBarRow[] };
  story: string;
  site?: { href: string; label: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: 'saas',
    name: 'workforce analytics saas',
    hint: 'non-branded traffic doubled in six months',
    industry: 'B2B SaaS',
    term: 'jul to dec 2024 (uSERP)',
    data: 'third-party traffic estimates',
    stats: [
      { num: '2x', lbl: 'estimated non-branded organic traffic a month (14,388 to 28,774)' },
      { num: '+32%', lbl: 'total organic traffic, same six months' },
    ],
    compare: {
      caption: 'estimated non-branded traffic a month, 0 to 30K',
      rows: [
        { k: 'jul 2024', v: '14,388', pct: 48.0 },
        { k: 'dec 2024', v: '28,774', pct: 95.9 },
      ],
    },
    story: "a workforce analytics SaaS client I ran SEO for at uSERP, from the engagement's jul 2024 start until I moved on in dec 2024. over those six months its non-branded organic traffic doubled, while traffic on its own brand name fell 16%.",
  },
  {
    slug: 'glossary',
    name: 'cybersecurity saas',
    hint: 'linked glossary pages +61%, unlinked +3.5%',
    industry: 'B2B SaaS',
    term: 'oct 2025 to now (uSERP)',
    data: "the client's search console, non-branded clicks",
    stats: [
      { num: '+60.9%', lbl: 'non-branded clicks to the 14 glossary pages we built links to (885 to 1,424 per 90 days)' },
      { num: '+3.5%', lbl: 'the 77 glossary pages without links, same windows' },
    ],
    compare: {
      caption: 'non-branded clicks per 90 days, the 14 linked pages, 0 to 1,500',
      rows: [
        { k: 'start', v: '885', pct: 59.0 },
        { k: 'latest', v: '1,424', pct: 94.9 },
      ],
    },
    story: "a cybersecurity SaaS client I've run SEO for at uSERP since oct 2025. I set which pages get links, and the client signs off. comparing my first 90 days (oct 20, 2025 to jan 17, 2026) with the latest 90 (jul 21 to oct 18, 2026), the 14 glossary pages we pointed links at grew non-branded clicks 60.9%, while the 77 glossary pages without links grew 3.5%. the comparison covers glossary pages only.",
  },
  {
    slug: 'tours',
    name: 'WWII tour operator',
    hint: 'two history articles, 271 to 1,892 clicks',
    industry: 'travel and tours',
    term: 'nov 2025 to jul 2026 (uSERP)',
    data: "the client's search console, clicks",
    stats: [
      { num: '7x', lbl: 'search clicks to two history articles, year over year (271 to 1,892, jun 15 to jul 31)' },
      { num: '+8%', lbl: 'the rest of the site, same weeks' },
    ],
    compare: {
      caption: 'search clicks to the two articles, jun 15 to jul 31, 0 to 2,000',
      rows: [
        { k: '2025', v: '271', pct: 13.6 },
        { k: '2026', v: '1,892', pct: 94.6 },
      ],
    },
    story: "a WWII tour operator I ran SEO for at uSERP from nov 2025 to jul 2026. my on-page audit covered two of its history articles, the client shipped the fixes in march and may 2026, and we pointed links at both. over the same seven weeks a year apart, their search clicks went from 271 to 1,892, while the rest of the site grew about 8%.",
  },
  {
    slug: 'au-store',
    name: 'australian e-commerce store',
    hint: 'audited a 71% click drop in two days',
    industry: 'multi-country e-commerce',
    term: 'oct 2026 (uSERP)',
    data: "the client's search console, clicks",
    stats: [
      { num: '2 days', lbl: 'to audit a sitewide ranking loss: clicks down 71% in 30 days (1,427 to 418)' },
      { num: '3 days', lbl: 'after the audit, the client approved its stalled link program' },
    ],
    compare: {
      caption: 'clicks, 30 days before and after mid-june 2026, 0 to 1,500',
      rows: [
        { k: 'before', v: '1,427', pct: 95.1 },
        { k: 'after', v: '418', pct: 27.9 },
      ],
    },
    story: "a multi-country e-commerce client held off on link building for its australian store until someone explained why that store's clicks fell 71% in a month. I audited the store against the client's other country sites in two days and sent a short summary with the technical details behind it. three days later the client approved the link program.",
  },
  {
    slug: 'barcode',
    name: 'barcode scanning saas',
    hint: '13 competing URLs, consolidated in 10 days',
    industry: 'self-serve B2B SaaS',
    term: 'dec 2024 audit, then SEO lead jan to may 2025',
    data: 'third-party traffic estimates',
    stats: [
      { num: '13', lbl: 'barcode generator URLs competing for the same searches (about 12,500 estimated visits a month)' },
      { num: '10 days', lbl: 'until the founder shipped the flat URLs and 301s I recommended' },
    ],
    story: "a self-serve barcode scanning SaaS where I led SEO. its free barcode generators were spread across 13 URLs that competed for the same searches. I recommended one flat URL per tool with 301 redirects from the old ones, and the founder shipped it for the generators 10 days after my audit, then for the decoders. I also re-targeted its 18 solution pages to commercial keywords.",
  },
  {
    slug: 'namechk',
    name: 'namechk',
    hint: '+129% organic traffic',
    industry: 'username and domain checker',
    term: 'nov 2018 to may 2024 (wired rhino)',
    data: 'third-party traffic estimates',
    stats: [
      { num: '+129%', lbl: 'estimated organic traffic a month' },
      { num: '+43%', lbl: 'referring domains (2,452 to 3,518)' },
    ],
    compare: {
      caption: 'estimated monthly traffic, 0 to 90K',
      rows: [
        { k: 'from', v: '35,706', pct: 39.7 },
        { k: 'to', v: '81,759', pct: 90.8 },
      ],
    },
    story: "another site in wired rhino's portfolio, where I ran off-page SEO. traffic had been flat the year before I started. during my time there it rose 129% and its referring domains 43%.",
    site: { href: 'https://namechk.com/', label: 'namechk.com' },
  },
  {
    slug: 'chamber',
    name: 'chamber of commerce',
    hint: '16 to a 74,530 monthly peak',
    industry: 'B2B directory',
    term: 'nov 2018 to may 2024 (wired rhino)',
    data: 'third-party traffic estimates',
    stats: [
      { num: '74,530', lbl: 'peak monthly traffic, nov 2022 (from 16)' },
      { num: '3,177', lbl: 'top-3 ranking positions (from 0)' },
    ],
    compare: {
      caption: 'estimated monthly traffic, 0 to 75K',
      rows: [
        { k: 'from', v: '16', pct: 0.02 },
        { k: 'peak', v: '74,530', pct: 99.4 },
      ],
    },
    story: "a business directory in wired rhino's own site portfolio. I led its off-page SEO and digital PR: press releases, broken links, resource pages. pure link building, no content. its estimated traffic peaked at 74,530 in nov 2022 and was 31,392 when I left in may 2024.",
    site: { href: 'https://www.chamberofcommerce.org/', label: 'chamberofcommerce.org' },
  },
  {
    slug: 'bigcommerce',
    name: 'bigcommerce',
    hint: 'link outreach, ~500K monthly visits',
    industry: 'e-commerce platform',
    term: 'jun to oct 2018 (at agency)',
    data: 'third-party traffic estimate',
    stats: [
      { num: '~500K', lbl: 'estimated monthly organic visits while I worked on it' },
    ],
    story: "early agency work at organic growth marketing, where I built link outreach campaigns for bigcommerce: cloud and headless commerce, holiday, and affiliate lists. bigcommerce was pre-IPO. they'd go on to have the biggest first-day pop of 2020 (+201%). 60,000+ merchants, sony and toyota among them.",
    site: { href: 'https://www.bigcommerce.com/', label: 'bigcommerce.com' },
  },
];
