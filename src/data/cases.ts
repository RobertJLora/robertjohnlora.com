// One source for the work page list, its detail panes and the prompt's `cat <case>` command.
// The Work page groups these by what visitors want help with.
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
  insight?: string;
  site?: { href: string; label: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: 'portfolio',
    name: 'NameChk and ChamberofCommerce.org',
    hint: '359K to 1.63M estimated organic visits a year',
    industry: 'Publishing',
    term: '2019 to 2023 · Wired Rhino',
    data: 'Ahrefs monthly organic traffic estimates, all countries, summed by calendar year',
    stats: [
      { num: '4.5×', lbl: 'combined annual search traffic in 2023 compared with 2019' },
      { num: '+1.27M', lbl: 'estimated annual organic visits across these two sites' },
    ],
    compare: {
      caption: 'Combined estimated organic visits per year, scale to 1.7 million',
      rows: [
        {k:'2019',v:'359K',pct:21.12}, {k:'2020',v:'525K',pct:30.89},
        {k:'2021',v:'620K',pct:36.50}, {k:'2022',v:'1.16M',pct:68.30},
        {k:'2023',v:'1.63M',pct:95.85},
      ],
    },
    story: 'I led off-page SEO and digital PR at Wired Rhino from November 2018 to May 2024. I compared the first and last full calendar years I worked there. NameChk.com grew from 332,614 to 899,040 estimated organic visits. ChamberofCommerce.org grew from 26,365 to 730,329. Those totals cover just these two sites. They reflect everything that changed over those years, including work outside my team.',
  },
  {
    slug: 'press',
    name: 'Digital PR',
    hint: '6,323 links across 328 campaigns',
    industry: 'Publishing',
    term: 'Nov 2018 to Jul 2023 · Wired Rhino',
    data: 'Team campaign tracker, July 2023 export',
    stats: [
      { num: '6,323', lbl: 'links logged by our team across 328 campaigns, including syndicated coverage' },
      { num: '96', lbl: 'local TV news sites that linked to our research' },
    ],
    story: 'I led off-page SEO and digital PR for a group of websites at Wired Rhino. We turned public data into stories a local reporter could use. One study ranked cities by safety for trick-or-treaters. That campaign alone earned 183 links. Across the portfolio, The New York Times, TIME, CBS News and Today.com linked to our work. The total counts links recorded at the time, including stories that ran on multiple sites.',
  },
  {
    slug: 'saas',
    name: 'Workforce analytics',
    hint: 'estimated non-branded traffic doubled in six months',
    industry: 'B2B SaaS',
    term: 'July to December 2024',
    data: 'Ahrefs monthly organic traffic estimates, all countries',
    stats: [
      { num: '2×', lbl: 'estimated non-branded organic traffic a month (14,388 to 28,774)' },
      { num: '+32%', lbl: 'total organic traffic, same six months' },
    ],
    compare: {
      caption: 'estimated non-branded traffic a month, 0 to 30K',
      rows: [
        { k: 'jul 2024', v: '14,388', pct: 48.0 },
        { k: 'dec 2024', v: '28,774', pct: 95.9 },
      ],
    },
    story: "I ran SEO for a workforce analytics company at uSERP. By December, people searching without the brand name accounted for an estimated 28,774 monthly visits, up from 14,388 in July. Over the same period, estimated visits from searches for the brand fell 16%.",
  },
  {
    slug: 'ai',
    name: 'AI search visibility',
    hint: 'Only 3 of 148 citations led to priority service pages',
    industry: 'Recruiting',
    term: 'October 26 snapshot, November 2026 audit',
    data: 'AI search tracker, 120 prompts across ChatGPT, Gemini, Google AI Mode and AI Overviews',
    stats: [
      {num: '148', lbl: 'citations to 72 pages on the company’s site'},
      {num: '3', lbl: 'citations to the three priority service pages combined'},
    ],
    compare: {caption: 'Citations by destination, out of 148',rows:[
      {k:'Priority',v:'3',pct:2.03},{k:'Homepage',v:'14',pct:9.46},{k:'Local',v:'72',pct:48.65},{k:'Other',v:'59',pct:39.86}
    ]},
    story: 'The client wanted to know where it showed up when employers asked AI for a recruiter. I checked the pages each answer cited. Of the three service pages we prioritized, one got three citations. The other two got none. Meanwhile, city and state pages for one specialty picked up 72. I reviewed 135 directory and list pages and flagged 11 as high priority. One publisher ranked the firm first on a local list but didn’t link to it. I asked our team to follow up. Those citations tell us which pages appeared in answers. They don’t tell us who clicked.',
  },
  {
    slug: 'education',
    name: 'Online education',
    hint: 'Clicks from non-brand searches rose 117% year over year',
    industry: 'Online education',
    term: 'August 22 to November 20, 2025 and 2026',
    data: 'Google Search Console, all countries, web searches with a reported query',
    stats: [
      {num: '+117%',lbl:'clicks with common brand spellings excluded (381 to 827)'},
      {num: '+43%',lbl:'clicks with only the exact brand name excluded (1,286 to 1,834)'},
    ],
    compare: {caption:'Clicks with common brand variants excluded, scale to 1,000',rows:[
      {k:'2025',v:'381',pct:38.1},{k:'2026',v:'827',pct:82.7}
    ]},
    story: 'I started working with the in-house team in June 2026. A space in the company’s name let 629 clicks slip past our brand filter. Excluding common spellings from both years lowered the starting count from 1,286 to 381. That’s why the smaller gain in clicks shows up as the larger percentage.',
  },
  {
    slug: 'indexing',
    name: 'Technical SEO',
    hint: '23× as many Google impressions after a template fix',
    industry: 'Education · indexing and canonical tags',
    term: 'June 15 to August 19 vs. August 20 to October 24, 2026',
    data: 'Google Search Console, Canadian blog URLs, two 66-day periods',
    stats: [
      {num: '23×', lbl: 'as many impressions for Canadian blog pages'},
      {num: '58', lbl: 'clicks, up from 5'},
    ],
    story: 'The original HTML pointed Google to the right page. Then JavaScript rewrote the canonical tag, the address that tells Google which version to show. On 13 of 15 Canadian and UK posts, that address led to a missing page. I showed the team where the rewrite happened. On August 20 they fixed the template and shortened the URLs. The Canadian guides also entered their busy season, so the fix may explain only part of the increase.',
  },
  {
    slug: 'ai-tracking',
    name: 'AI search data',
    hint: '337,622 Google impressions looked like automated checks',
    industry: 'Enterprise software · GSC · AI tracking and clicks',
    term: 'April 2025 to August 2026',
    data: 'Google Search Console query export. I adapted Suganthan Mohanadasan’s classification method.',
    stats: [
      {num: '1.4M', lbl: 'impressions across 41,010 queries I flagged for review'},
      {num: '24%', lbl: 'of those impressions followed two patterns that suggested automation'},
    ],
    story: 'Which questions are worth writing about when software runs searches, too? I built a workflow to find repeated prompts in 16 months of search data. One prompt template repeated across hundreds of companies and products. Queries that looked like automated checks, including this template, accounted for 166,371 impressions and zero clicks. Another 171,251 impressions came from variations on one prompt template. I flagged both before estimating buyer demand. Search Console can’t identify who ran the searches.',
    insight: 'The queries that read like conversations generated 607,001 impressions and 172 clicks. Those are Google search clicks. The export can’t tell us which came from AI answers.',
  },
  {
    slug: 'bookings',
    name: 'Booking analytics',
    hint: 'Why did 2,717 bookings show $0 in revenue?',
    industry: 'Travel · analytics and GA4',
    term: 'July 20 to August 16, 2026',
    data: 'Google Analytics 4, rental purchases and sessions. Audit on August 17.',
    stats: [
      {num: '2,717', lbl: 'rental bookings recorded in 28 days'},
      {num: '$0', lbl: 'purchase revenue recorded in Google Analytics'},
    ],
    story: 'The rental team wanted to know why more visitors weren’t bringing in more revenue. I checked the booking data and found that Google Analytics counted purchases but showed zero revenue across every row. It also had no landing page for 136,376 of 941,328 sessions. Before comparing channels, I’d match the bookings to the reservation system and check how each purchase sends its value.',
  },
  {
    slug: 'telehealth',
    name: 'Telehealth',
    hint: 'Top-three rankings rose 84% from May to December',
    industry: 'Healthcare · Webflow migration',
    term: 'May to December 2024',
    data: 'Ahrefs, worldwide ranking positions including search features. A query can count in multiple countries.',
    stats: [
      {num: '+84%', lbl: 'top-three positions, from 792 to 1,456'},
      {num: '+78%', lbl: 'sites linking to the company, from 348 to 620'},
    ],
    story: 'I ran SEO for a telehealth company and checked redirects and page updates as the team moved the site to Webflow. The total number of first-page positions barely changed. The gain was at the top of the page, where the site finished December with 664 more top-three positions than in May.',
    compare: {caption:'Top-three ranking positions worldwide',rows:[
      {k:'May 2024',v:'792',pct:49.5},{k:'Dec 2024',v:'1,456',pct:91}
    ]},
  },
  {
    slug: 'engagement',
    name: 'Content strategy',
    hint: 'A guide to employee engagement grew from 39 to 219 clicks',
    industry: 'Employee communications software · link building',
    term: 'October 20, 2025 to January 17, 2026 vs. January 31 to April 30, 2026',
    data: 'Google Search Console, two 90-day periods',
    stats: [
      {num: '5.6×', lbl: 'as many Google clicks to the guide'},
      {num: '17.3', lbl: 'average search position, up from 38.0'},
    ],
    story: 'The guide was already appearing in more than 20,000 search results over 90 days, yet it earned just 39 clicks. I added it to our link plan in December and kept it there when we changed priorities in January. Of the 219 clicks in the second period, 166 came in April.',
  },
  {
    slug: 'cards',
    name: 'Business finance',
    hint: 'Average position went from 7.1 to 3.2. Daily clicks barely moved.',
    industry: 'Fintech · credit cards',
    term: 'January and February 2026, follow-up in May',
    data: 'Google Search Console, pages under the corporate cards URL',
    stats: [
      {num: '7.1 → 3.2', lbl: 'average position for the corporate cards pages'},
      {num: '816 → 775', lbl: 'monthly Google clicks, with three fewer days in February'},
    ],
    story: 'I took over SEO in December and reviewed which card pages the outreach team should prioritize. The corporate cards pages climbed in the rankings. Daily clicks edged up from 26 to 28, a much smaller change than the rankings suggested.',
    insight: 'In May, the team asked about a separate business credit cards page. I compared its backlinks with competitors and recommended clearer card comparisons over a link cleanup. I wanted readers to see fees, rewards and eligibility side by side.',
  },
  {
    slug: 'citations',
    name: 'AI citations',
    hint: 'How often did AI answers cite the company’s site?',
    industry: 'Employee communications · ChatGPT',
    term: 'October 2025 to January 2026',
    data: 'SearchPulse, 30 tracked prompts across five AI assistants',
    stats: [
      {num: '25% → 40%', lbl: 'citation rate across the tracked prompts'},
      {num: '5', lbl: 'existing pages the team updated in December'},
    ],
    story: 'I took over SEO in October 2025, when the team was already tracking citations. In December, the team updated five pages and published two articles. By January the citation rate had risen 15 percentage points. When I checked which pages showed up, I found that ChatGPT had cited one of the team’s new software comparison guides.',
    insight: 'This was a small set of prompts. The number of citations to the site fell the following month, so I’d keep tracking the individual pages before calling it a lasting change.',
  },
  {
    slug: 'ai-overviews',
    name: 'AI Overviews',
    hint: 'Google cited a guide more often. Did readers click?',
    industry: 'Online education · AI search',
    term: 'July 1 and October 4, 2026',
    data: 'Ahrefs US citation snapshots and Google Search Console page clicks for Q2 and Q3',
    stats: [
      {num: '9 → 16', lbl: 'US queries where Google’s AI Overview cited the guide'},
      {num: '198 → 169', lbl: 'quarterly clicks to the page'},
    ],
    story: 'I audited a guide to continuing education requirements. By October the team had implemented 10 of my 12 recommendations, including a summary readers could scan. On one search, Google cited the guide in its AI answer while the regular listing sat in fifth place. Counting that as a number-one ranking would have hidden what readers actually saw.',
    insight: 'I checked the page in Search Console. Clicks fell from the second quarter to the third. The citation snapshots alone couldn’t explain why.',
  },
  {
    slug: 'platform',
    name: 'SEO reporting',
    hint: 'What a four-year growth chart hid about a B2B software company',
    industry: 'B2B software',
    term: 'My review in November 2026',
    data: 'Ahrefs across all countries, including search features. Google Search Console for page clicks.',
    stats: [
      {num: '33×', lbl: 'as many first-page rankings during uSERP’s four-year engagement'},
      {num: '56%', lbl: 'of the recent drop in top-three rankings came from lost AI Overview citations'},
    ],
    compare: {caption:'Google clicks to the AI marketing guide',rows:[
      {k:'Nov 2025',v:'46',pct:23},{k:'Oct 2026',v:'188',pct:94}
    ]},
    story: 'In 2026, I reviewed content plans and audits for the account and analyzed four years of results for the team. The client went from 476 first-page rankings in November 2022 to 15,776 in October 2026. But rankings had peaked at 22,157 in June. I looked at the top three positions separately. Of the 2,537 positions lost since June, 1,433 were AI Overview citations that Ahrefs counts as a first-place result. Meanwhile, one guide the team refreshed was drawing four times as many monthly clicks as it had the previous November.',
  },
  {
    slug: 'recovery',
    name: 'Link recovery',
    hint: 'Which of 3,913 links were worth chasing?',
    industry: 'SEO agency',
    term: 'November 2026',
    data: 'Link exports and page checks, one record per source and destination pair',
    stats: [
      {num: '1,010',lbl: 'links were still live when I checked'},
      {num: '162',lbl: 'sites worth contacting after the review'},
    ],
    story: 'Before we asked anyone to put a link back, I checked whether it was missing. About a quarter of the links were still there. I narrowed the list to 271 requests across 162 sites and separated out 31 broken URLs we could fix ourselves. That gave the team a list of people to contact and a separate list for our own site.',
  },
  {
    slug: 'au-store',
    name: 'Australian retailer',
    hint: 'audited a 71% click drop in two days',
    industry: 'multi-country e-commerce',
    term: 'October 2026',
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
    story: "The team put link building on hold after clicks to its Australian store fell 71%. I compared it with the company’s other country sites and delivered the findings in two days. The client approved the program three days later.",
  },
  {
    slug: 'barcode',
    name: 'Barcode software',
    hint: '13 competing URLs, consolidated in 10 days',
    industry: 'self-serve B2B SaaS',
    term: 'December 2024 to May 2025',
    data: 'Ahrefs monthly organic traffic estimates, all countries',
    stats: [
      { num: '13', lbl: 'barcode generator URLs competing for the same searches (about 12,500 estimated visits a month)' },
      { num: '10 days', lbl: 'until the founder shipped the flat URLs and 301s I recommended' },
    ],
    story: "The company had 13 URLs competing for the same searches. I recommended one permanent address per barcode generator and redirects from the old pages. Ten days after the audit, the founder shipped the change, then applied the same pattern to the decoders.",
  },
  {
    slug: 'namechk',
    name: 'NameChk',
    hint: '+129% organic traffic',
    industry: 'username and domain checker',
    term: 'November 2018 to May 2024',
    data: 'Ahrefs monthly organic traffic estimates, all countries',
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
    story: "Traffic had been flat the year before I joined Wired Rhino. While I led off-page SEO, estimated monthly organic traffic grew 129% and the number of sites linking to NameChk grew 43%.",
    site: { href: 'https://namechk.com/', label: 'namechk.com' },
  },
  {
    slug: 'chamber',
    name: 'ChamberofCommerce.org',
    hint: 'Estimated traffic peaked at 74,530 visits a month',
    industry: 'B2B directory',
    term: 'November 2018 to May 2024',
    data: 'Ahrefs monthly organic traffic estimates, all countries',
    stats: [
      { num: '74,530', lbl: 'peak monthly traffic, November 2022 (from 16)' },
      { num: '3,177', lbl: 'top-3 ranking positions (from 0)' },
    ],
    compare: {
      caption: 'estimated monthly traffic, 0 to 75K',
      rows: [
        { k: 'from', v: '16', pct: 0.02 },
        { k: 'peak', v: '74,530', pct: 99.4 },
      ],
    },
    story: "I led off-page SEO and digital PR for this business directory. We pitched original research, found broken links and contacted the people who maintained resource pages. Estimated monthly traffic peaked at 74,530 in November 2022 and stood at 31,392 when I left in May 2024.",
    site: { href: 'https://www.chamberofcommerce.org/', label: 'chamberofcommerce.org' },
  },
  {
    slug: 'bigcommerce',
    name: 'BigCommerce',
    hint: 'Building publisher lists for an e-commerce platform',
    industry: 'e-commerce platform',
    term: 'June to October 2018',
    data: 'third-party traffic estimate',
    stats: [
      { num: '~500K', lbl: 'estimated monthly organic visits while I worked on it' },
    ],
    story: "In my first agency role at Organic Growth Marketing, I built outreach lists for BigCommerce. I looked for publishers covering headless commerce, cloud platforms and holiday shopping. The traffic estimate gives a sense of the site’s size when I worked on it.",
    site: { href: 'https://www.bigcommerce.com/', label: 'bigcommerce.com' },
  },
];
