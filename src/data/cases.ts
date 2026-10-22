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
      caption: 'ahrefs monthly traffic, 0 to 75K',
      rows: [
        { k: 'from', v: '16', pct: 0.02 },
        { k: 'peak', v: '74,530', pct: 99.4 },
      ],
    },
    story: "a business directory in wired rhino's own site portfolio. I led its off-page SEO and digital PR: press releases, broken links, resource pages. pure link building, no content. its ahrefs traffic peaked at 74,530 in nov 2022 and was 31,392 when I left in may 2024.",
    site: { href: 'https://www.chamberofcommerce.org/', label: 'chamberofcommerce.org' },
  },
  {
    slug: 'edtech',
    name: 'edtech client',
    hint: '50 to 83 AI overview citations',
    industry: 'edtech',
    term: 'jun 2026 to now (uSERP)',
    stats: [
      { num: '83', lbl: 'US searches citing it in google AI overviews (from 50)' },
      { num: '+66%', lbl: 'jul 1 to oct 4, 2026' },
    ],
    compare: {
      caption: 'US searches with an AI overview citation, 0 to 100',
      rows: [
        { k: 'jul 1', v: '50', pct: 50 },
        { k: 'oct 4', v: '83', pct: 83 },
      ],
    },
    story: "I've run SEO for this edtech client since june 2026. between jul 1 and oct 4, 2026, the US searches where google's AI overviews cite it went from 50 to 83. ahrefs data.",
  },
  {
    slug: 'namechk',
    name: 'namechk',
    hint: '+129% organic traffic',
    industry: 'username and domain checker',
    term: 'nov 2018 to may 2024 (wired rhino)',
    stats: [
      { num: '+129%', lbl: 'ahrefs organic traffic a month' },
      { num: '+43%', lbl: 'referring domains (2,452 to 3,518)' },
    ],
    compare: {
      caption: 'ahrefs monthly traffic, 0 to 90K',
      rows: [
        { k: 'from', v: '35,706', pct: 39.7 },
        { k: 'to', v: '81,759', pct: 90.8 },
      ],
    },
    story: "another site in wired rhino's portfolio, where I ran off-page SEO. traffic had been flat the year before I started. during my time there it rose 129% and its referring domains 43%.",
    site: { href: 'https://namechk.com/', label: 'namechk.com' },
  },
  {
    slug: 'form-health',
    name: 'form health',
    hint: '+84% top-3 positions',
    industry: 'telehealth obesity medicine',
    term: 'may to dec 2024 (uSERP)',
    stats: [
      { num: '+84%', lbl: 'top-3 ranking positions' },
      { num: '+78%', lbl: 'referring domains (348 to 620)' },
    ],
    compare: {
      caption: 'top-3 ranking positions, 0 to 1,500',
      rows: [
        { k: 'from', v: '792', pct: 52.8 },
        { k: 'to', v: '1,456', pct: 97.1 },
      ],
    },
    story: 'I ran SEO for form health from may to december 2024. during that time its top-3 ranking positions rose 84% and its referring domains 78%, while similar sites stayed flat on top-3 rankings and gained 20% in referring domains. ahrefs data.',
    site: { href: 'https://www.formhealth.co/', label: 'formhealth.co' },
  },
  {
    slug: 'bigcommerce',
    name: 'bigcommerce',
    hint: '+18% monthly traffic',
    industry: 'e-commerce platform',
    term: 'apr to nov 2018 (at agency)',
    stats: [
      { num: '+18%', lbl: 'ahrefs organic traffic a month' },
      { num: '+2,722', lbl: 'top-3 ranking positions' },
    ],
    compare: {
      caption: 'ahrefs monthly traffic, 0 to 520K',
      rows: [
        { k: 'from', v: '425,768', pct: 81.9 },
        { k: 'to', v: '502,470', pct: 96.6 },
      ],
    },
    story: "early agency work at organic growth marketing, where I supported bigcommerce's technical and on-page SEO. bigcommerce was pre-IPO. they'd go on to have the biggest first-day pop of 2020 (+201%). 60,000+ merchants, sony and toyota among them.",
    site: { href: 'https://www.bigcommerce.com/', label: 'bigcommerce.com' },
  },
];
