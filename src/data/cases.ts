// One source for the work page list, its detail panes and the prompt's `cat <case>` command.
export interface CaseBarRow { k: string; v: string; pct: number }
export interface CaseStudy {
  slug: string;
  name: string;
  hint: string;
  industry: string;
  term: string;
  stats: { num: string; lbl: string }[];
  compare?: { caption: string; rows: CaseBarRow[] };
  story: string;
  site?: { href: string; label: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: 'chamber',
    name: 'chamber of commerce',
    hint: '16 to a 74,530 monthly peak',
    industry: 'B2B directory',
    term: 'nov 2018 to may 2024 (wired rhino)',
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
    slug: 'saas',
    name: 'workforce analytics saas',
    hint: 'non-branded traffic doubled in six months',
    industry: 'B2B SaaS',
    term: 'jul to dec 2024 (uSERP)',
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
    slug: 'namechk',
    name: 'namechk',
    hint: '+129% organic traffic',
    industry: 'username and domain checker',
    term: 'nov 2018 to may 2024 (wired rhino)',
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
    slug: 'bigcommerce',
    name: 'bigcommerce',
    hint: 'link outreach, ~500K monthly visits',
    industry: 'e-commerce platform',
    term: 'jun to oct 2018 (at agency)',
    stats: [
      { num: '~500K', lbl: 'estimated monthly organic visits while I worked on it' },
    ],
    story: "early agency work at organic growth marketing, where I built link outreach campaigns for bigcommerce: cloud and headless commerce, holiday, and affiliate lists. bigcommerce was pre-IPO. they'd go on to have the biggest first-day pop of 2020 (+201%). 60,000+ merchants, sony and toyota among them.",
    site: { href: 'https://www.bigcommerce.com/', label: 'bigcommerce.com' },
  },
];
