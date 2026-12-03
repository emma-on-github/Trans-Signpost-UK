export type PageId =
  | 'home'
  | 'about'
  | 'myth-busting'
  | 'healthcare'
  | 'legal-rights'
  | 'change-names'
  | 'support';

export interface OfficialLink {
  label: string;
  url: string;
  source: string;
}

export interface RecentDevelopment {
  title: string;
  date: string;
  summary: string;
  points: string[];
  links: OfficialLink[];
}

export interface GuidanceBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: { title: string; detail: string }[];
  comparison?: {
    headers: string[];
    rows: string[][];
  };
  links?: OfficialLink[];
}

export interface MythItem {
  id: string;
  category: 'Law & Rights' | 'Healthcare' | 'Identification';
  myth: string;
  fact: string;
  detail: string;
  source: OfficialLink;
}

export interface SupportOrganisation {
  id: string;
  name: string;
  region: 'National' | 'England' | 'Scotland' | 'Wales' | 'Northern Ireland';
  focus: 'Helpline' | 'Youth & Families' | 'Legal & Advocacy' | 'Health & Community';
  description: string;
  phone?: string;
  hours?: string;
  url: string;
  websiteLabel: string;
}

export interface GuidanceSection {
  id: Exclude<PageId, 'home' | 'about'>;
  navLabel: string;
  title: string;
  shortDescription: string;
  intro: string;
  lastVerified: string;
  inBrief: string[];
  recentDevelopments: RecentDevelopment;
  blocks: GuidanceBlock[];
}

export interface CrisisHelpline {
  name: string;
  number: string;
  telHref: string;
  availability: string;
  note: string;
}

export const SITE_META = {
  name: 'Trans Signpost UK',
  tagline: 'Clear, factual guidance for trans people in the UK',
  maintainer: 'Emma Hicks',
  lastVerified: 'December 2026',
  heroImage: '/assets/aistudio/Trans_Signpost_UK_Wayfinding_40332b0d.png',
  heroImageAlt:
    'Trans Signpost UK illustration featuring a directional signpost pointing to UK Law, NHS Pathways, GOV.UK, and Charities alongside the tagline Clear, factual guidance for trans people in the UK',
};

export const CRISIS_HELPLINES: CrisisHelpline[] = [
  {
    name: 'Emergency',
    number: '999',
    telHref: 'tel:999',
    availability: '24/7',
    note: 'Immediate danger or life-threatening emergency',
  },
  {
    name: 'NHS 111',
    number: '111',
    telHref: 'tel:111',
    availability: '24/7',
    note: 'Urgent medical or mental health help',
  },
  {
    name: 'Samaritans',
    number: '116 123',
    telHref: 'tel:116123',
    availability: 'Free, 24/7',
    note: 'Confidential emotional support for anyone in distress',
  },
  {
    name: 'Switchboard LGBT+',
    number: '0800 0119 100',
    telHref: 'tel:08000119100',
    availability: '10am–10pm daily',
    note: 'Free helpline for LGBT+ communities',
  },
  {
    name: 'MindLine Trans+',
    number: '0300 330 5468',
    telHref: 'tel:03003305468',
    availability: 'Mon & Fri, 8pm–midnight',
    note: 'Emotional and mental health support for trans and non-binary people',
  },
];

export const START_HERE_CARDS: {
  id: PageId;
  index: string;
  title: string;
  summary: string;
  actionLabel: string;
}[] = [
  {
    id: 'about',
    index: '01',
    title: 'About Trans Signpost UK',
    summary:
      'Read why this independent hub exists, how information is verified against official UK sources, and how to use it safely.',
    actionLabel: 'Read mission & verification',
  },
  {
    id: 'myth-busting',
    index: '02',
    title: 'Myth-busting',
    summary:
      'Evidence-based facts addressing common misunderstandings about UK law, healthcare, passports, and everyday rights.',
    actionLabel: 'Explore myth-busting',
  },
  {
    id: 'healthcare',
    index: '03',
    title: 'Healthcare',
    summary:
      'How NHS adult referrals (including GNRSS in England), GP shared care, HRT prepayment certificates, and private pathways work.',
    actionLabel: 'Explore healthcare guide',
  },
  {
    id: 'legal-rights',
    index: '04',
    title: 'Legal Rights',
    summary:
      'Protections under the Equality Act 2010, the August 2026 EHRC Code of Practice, Gender Recognition Certificates, and UK nation differences.',
    actionLabel: 'Explore legal rights',
  },
  {
    id: 'change-names',
    index: '05',
    title: 'Change Names',
    summary:
      'Using an unenrolled deed poll or statutory declaration across England, Wales, Scotland, and NI, plus updating NHS, passport, and DVLA records.',
    actionLabel: 'Explore name change steps',
  },
  {
    id: 'support',
    index: '06',
    title: 'Support Organisations',
    summary:
      'Vetted UK charities, peer support groups, advocacy services, and helplines across England, Scotland, Wales, and Northern Ireland.',
    actionLabel: 'Find support services',
  },
];

export const ABOUT_CONTENT = {
  title: 'About Trans Signpost UK',
  lead: 'Why this resource exists, how information is checked, and our AI transparency statement',
  missionParagraphs: [
    'Trans people in the UK face increasing misinformation and barriers to essential services. Navigating healthcare referrals, legal protections, or routine paperwork like updating a passport or GP record can feel overwhelming when accurate facts are buried beneath conflicting commentary.',
    'Trans Signpost UK exists as an independent, calm, and practical starting point. Its purpose is simple: to set out plain-English, verifiable information grounded in official UK law, NHS commissioning guidance, and established charitable sources.',
    'This site does not run adverts, collect personal analytics, or publish opinion pieces. Where laws or NHS pathways differ across England, Scotland, Wales, and Northern Ireland, those differences are clearly noted alongside direct links to primary sources.',
  ],
  editorialStandards: [
    {
      heading: 'Primary official sources first',
      detail:
        'Legal and administrative procedures are cross-checked against GOV.UK, legislation.gov.uk, the Equality and Human Rights Commission (EHRC), ACAS, Citizens Advice, NHS England, NHSBSA, and devolved UK NHS bodies.',
    },
    {
      heading: 'AI-assisted drafting & human review',
      detail:
        'Portions of the plain-English text, summaries, and site structure on Trans Signpost UK were generated or organised with the assistance of AI tools and reviewed against official UK guidance. Always confirm time-sensitive medical or legal steps with official bodies.',
    },
    {
      heading: 'Privacy by design',
      detail:
        'There are no user accounts, tracking cookies, or backend databases. Only your chosen accessibility display settings and local checklist progress are stored in your browser.',
    },
    {
      heading: 'In-context updates',
      detail:
        'Rather than maintaining a separate news feed, relevant policy, NHS, and legal updates are placed directly inside each topic section so guidance stays accurate in context.',
    },
  ],
};

export const MYTH_ITEMS: MythItem[] = [
  {
    id: 'myth-grc-id',
    category: 'Identification',
    myth: 'You need a Gender Recognition Certificate (GRC) to change your name, passport, driving licence, or NHS gender marker.',
    fact: 'You do not need a GRC to update any everyday UK identification or your NHS patient record.',
    detail:
      'In England, Wales, and Northern Ireland, you can change your name using an unenrolled deed poll or a statutory declaration (in Scotland, a statutory declaration is standard). HM Passport Office and the DVLA update gender markers using a doctor or medical consultant letter confirming your change of gender is likely to be permanent—or a GRC if you have one. NHS GP practices update names and gender markers on request without requiring a GRC.',
    source: {
      label: 'GOV.UK: Changing gender on your UK passport',
      url: 'https://www.gov.uk/changing-passport-information/gender',
      source: 'GOV.UK',
    },
  },
  {
    id: 'myth-equality-act',
    category: 'Law & Rights',
    myth: 'You are only protected from discrimination at work or in shops if you have undergone medical treatment or hold a GRC.',
    fact: 'Under Section 7 of the Equality Act 2010 (Great Britain), the protected characteristic of gender reassignment applies without requiring surgery, hormones, or a GRC.',
    detail:
      'Section 7 of the Equality Act 2010 protects anyone who is proposing to undergo, is undergoing, or has undergone a process (or part of a process) for the purpose of reassigning their sex by changing physiological or other attributes. This includes social transition alone. You remain protected from direct discrimination, indirect discrimination, harassment, and victimisation.',
    source: {
      label: 'EHRC: Gender reassignment discrimination',
      url: 'https://www.equalityhumanrights.com/equality/equality-act-2010/your-rights-under-equality-act-2010/gender-reassignment-discrimination',
      source: 'EHRC',
    },
  },
  {
    id: 'myth-enrolled-deed-poll',
    category: 'Identification',
    myth: 'A deed poll must be "enrolled" at the Royal Courts of Justice or bought from a paid agency to be legally valid.',
    fact: 'An unenrolled deed poll (or statutory declaration) is accepted across UK banks, HM Passport Office, DVLA, HMRC, and the NHS.',
    detail:
      'Enrolling a deed poll at the Royal Courts of Justice costs £50.32 and permanently publishes your old name, new name, and home address in The London Gazette online—creating a searchable public record. For privacy and safety, most people use a free, private unenrolled deed poll or a statutory declaration witnessed by a solicitor.',
    source: {
      label: 'GOV.UK: Change your name by deed poll',
      url: 'https://www.gov.uk/change-name-deed-poll',
      source: 'GOV.UK',
    },
  },
  {
    id: 'myth-gp-referral',
    category: 'Healthcare',
    myth: 'Your GP must obtain local Integrated Care Board (ICB) funding pre-approval or mental health sign-off before referring an adult to an NHS gender clinic.',
    fact: 'In England, adults do not need local ICB funding pre-approval or a psychiatric assessment prior to an NHS gender clinic referral.',
    detail:
      'NHS England commissions adult gender dysphoria services centrally. New adult referrals in England are routed through the NHS Gender National Referral Support Service (GNRSS) into a single national waiting list. While a GP is not required to prescribe bridging hormones themselves, GMC ethical guidance states they should make an onward specialist referral when clinically requested.',
    source: {
      label: 'NHS: How to find an NHS gender dysphoria clinic',
      url: 'https://www.nhs.uk/nhs-services/how-to-find-an-nhs-gender-dysphoria-clinic/',
      source: 'NHS',
    },
  },
  {
    id: 'myth-supreme-court-protection',
    category: 'Law & Rights',
    myth: 'The April 2025 UK Supreme Court judgment and August 2026 EHRC Code removed Equality Act protections for trans people.',
    fact: 'Trans people remain explicitly protected against discrimination and harassment under the gender reassignment characteristic in the Equality Act 2010.',
    detail:
      'In April 2025, the UK Supreme Court ruled in For Women Scotland Ltd v The Scottish Ministers that "sex", "man", and "woman" in the Equality Act 2010 refer to biological sex, and the EHRC updated its statutory Code of Practice for Services, Public Functions and Associations (in force August 2026) regarding single-sex exemptions. Both the Court and the EHRC affirmed that trans people continue to hold clear statutory protection from gender-reassignment discrimination, harassment, and victimisation.',
    source: {
      label: 'Citizens Advice: Discrimination because of gender reassignment',
      url: 'https://www.citizensadvice.org.uk/law-and-courts/discrimination/discrimination-because-of-sex-or-sexual-orientation/discrimination-because-of-gender-reassignment/',
      source: 'Citizens Advice',
    },
  },
  {
    id: 'myth-shared-care-ban',
    category: 'Healthcare',
    myth: 'GPs are banned across the UK from entering shared care agreements or arranging blood tests for trans patients.',
    fact: 'Shared care is not banned; GP practices make individual clinical and capacity decisions guided by GMC and BMA frameworks.',
    detail:
      'GP surgeries are independent contractors and are not legally required to accept private shared care requests. However, many practices continue shared care with NHS gender services, and GMC guidance advises doctors to consider patient safety and harm-reduction blood monitoring when a patient is already taking hormone therapy.',
    source: {
      label: 'GMC: Trans healthcare ethical hub guidance',
      url: 'https://www.gmc-uk.org/ethical-guidance/ethical-hub/trans-healthcare',
      source: 'General Medical Council',
    },
  },
];

export const SUPPORT_ORGANISATIONS: SupportOrganisation[] = [
  {
    id: 'switchboard',
    name: 'Switchboard LGBT+ Helpline',
    region: 'National',
    focus: 'Helpline',
    description:
      'Confidential listening service run by trained LGBT+ volunteers offering information, support, and signposting by phone, email, and instant chat.',
    phone: '0800 0119 100',
    hours: '10am–10pm every day',
    url: 'https://switchboard.lgbt/',
    websiteLabel: 'switchboard.lgbt',
  },
  {
    id: 'mindline-trans',
    name: 'MindLine Trans+',
    region: 'National',
    focus: 'Helpline',
    description:
      'A confidential emotional and mental health support helpline specifically for people who identify as trans, agender, genderfluid, or non-binary, and their allies.',
    phone: '0300 330 5468',
    hours: 'Mondays & Fridays, 8pm–midnight',
    url: 'https://mindinsomerset.org.uk/our-services/adult-one-to-one-support/mindline-trans/',
    websiteLabel: 'mindinsomerset.org.uk/mindline-trans',
  },
  {
    id: 'gendered-intelligence',
    name: 'Gendered Intelligence',
    region: 'National',
    focus: 'Youth & Families',
    description:
      'Trans-led charity providing youth groups (ages 8–30), family support, educational resources, and a dedicated Support Line for trans young people and parents.',
    phone: '0800 640 8046',
    hours: 'Support line hours listed online',
    url: 'https://genderedintelligence.co.uk/',
    websiteLabel: 'genderedintelligence.co.uk',
  },
  {
    id: 'mermaids',
    name: 'Mermaids',
    region: 'National',
    focus: 'Youth & Families',
    description:
      'Support for trans, non-binary, and gender-diverse children, young people up to age 25, and their families via helpline, webchat, and moderated community forums.',
    phone: '0808 801 0400',
    hours: 'Monday–Friday, 1pm–8:30pm',
    url: 'https://mermaidsuk.org.uk/',
    websiteLabel: 'mermaidsuk.org.uk',
  },
  {
    id: 'transactual',
    name: 'TransActual',
    region: 'National',
    focus: 'Legal & Advocacy',
    description:
      'Trans-led advocacy organisation publishing plain-English UK fact sheets on healthcare rights, legal protections, and workplace guidance.',
    url: 'https://transactual.org.uk/',
    websiteLabel: 'transactual.org.uk',
  },
  {
    id: 'galop',
    name: 'Galop',
    region: 'National',
    focus: 'Legal & Advocacy',
    description:
      'The UK’s LGBT+ anti-abuse charity, offering specialist confidential support for hate crime, domestic abuse, and conversion practice survivors.',
    phone: '0800 999 5428',
    hours: 'Mon–Thu 10am–8:30pm, Fri 10am–4:30pm',
    url: 'https://galop.org.uk/',
    websiteLabel: 'galop.org.uk',
  },
  {
    id: 'citizens-advice',
    name: 'Citizens Advice',
    region: 'National',
    focus: 'Legal & Advocacy',
    description:
      'Free, confidential advice on employment rights, discrimination under the Equality Act, benefits, housing, and public services.',
    url: 'https://www.citizensadvice.org.uk/',
    websiteLabel: 'citizensadvice.org.uk',
  },
  {
    id: 'lgbt-foundation',
    name: 'LGBT Foundation',
    region: 'England',
    focus: 'Health & Community',
    description:
      'National charity based in Greater Manchester offering a helpline, trans advocacy, peer groups, sexual health testing, and the Indigo Gender Service partnership.',
    phone: '0345 3 30 30 30',
    hours: 'Weekdays, 9am–9pm',
    url: 'https://lgbt.foundation/',
    websiteLabel: 'lgbt.foundation',
  },
  {
    id: 'spectra',
    name: 'Spectra',
    region: 'England',
    focus: 'Health & Community',
    description:
      'London-based peer-led charity delivering trans-inclusive counselling, peer mentoring, social groups, and sexual health services.',
    url: 'https://spectra-london.org.uk/',
    websiteLabel: 'spectra-london.org.uk',
  },
  {
    id: 'cliniq',
    name: 'cliniQ',
    region: 'England',
    focus: 'Health & Community',
    description:
      'Holistic sexual health and wellbeing clinic run for trans, non-binary, and gender-diverse people in London (King’s College Hospital & 56 Dean Street).',
    url: 'https://cliniq.org.uk/',
    websiteLabel: 'cliniq.org.uk',
  },
  {
    id: 'scottish-trans',
    name: 'Scottish Trans',
    region: 'Scotland',
    focus: 'Legal & Advocacy',
    description:
      'Part of the Equality Network, providing Scotland-specific guidance on healthcare, legal rights, statutory declarations, and equality policy.',
    url: 'https://www.scottishtrans.org/',
    websiteLabel: 'scottishtrans.org',
  },
  {
    id: 'lgbt-health-scotland',
    name: 'LGBT Health and Wellbeing (Scotland)',
    region: 'Scotland',
    focus: 'Health & Community',
    description:
      'Community events, trans social spaces, counselling, and the LGBT Helpline Scotland across Edinburgh, Glasgow, and nationwide.',
    phone: '0800 464 7000',
    hours: 'Tue/Wed/Thu 12–9pm, Sun 1–6pm',
    url: 'https://www.lgbthealth.org.uk/',
    websiteLabel: 'lgbthealth.org.uk',
  },
  {
    id: 'umbrella-cymru',
    name: 'Umbrella Cymru',
    region: 'Wales',
    focus: 'Health & Community',
    description:
      'Gender and sexual identity support specialist charity across Wales, working alongside the Welsh Gender Service to offer peer support and advocacy.',
    url: 'https://www.umbrellacymru.co.uk/',
    websiteLabel: 'umbrellacymru.co.uk',
  },
  {
    id: 'rainbow-project',
    name: 'The Rainbow Project',
    region: 'Northern Ireland',
    focus: 'Health & Community',
    description:
      'Health, wellbeing, advocacy, and counselling services for LGBTQIA+ people in Northern Ireland, with centres in Belfast and Derry/Londonderry.',
    phone: '028 9031 9030',
    hours: 'Office hours Monday–Friday',
    url: 'https://www.rainbow-project.org/',
    websiteLabel: 'rainbow-project.org',
  },
  {
    id: 'sail-ni',
    name: 'SAIL NI (Support, Acceptance, Information, Learning)',
    region: 'Northern Ireland',
    focus: 'Youth & Families',
    description:
      'Peer-led support and advocacy organisation for trans, non-binary, and gender-variant people and their families across Northern Ireland.',
    url: 'https://www.sailni.com/',
    websiteLabel: 'sailni.com',
  },
];

export const GUIDANCE_SECTIONS: Record<
  Exclude<PageId, 'home' | 'about'>,
  GuidanceSection
> = {
  'myth-busting': {
    id: 'myth-busting',
    navLabel: 'Myth-busting',
    title: 'Myth-busting',
    shortDescription: 'Evidence-based facts countering common UK misconceptions',
    intro:
      'Public discussion about trans people in the UK often mixes up different laws, clinical guidelines, and everyday rules. Below are common misconceptions set side by side with verified facts from UK legislation, GOV.UK, EHRC, and NHS guidance.',
    lastVerified: 'December 2026',
    inBrief: [
      'You do not need a Gender Recognition Certificate (GRC) to change your name, passport, driving licence, or NHS details.',
      'Under Section 7 of the Equality Act 2010 (Great Britain), protections against discrimination and harassment still apply without medical treatment.',
      'In England and Wales, both free unenrolled deed polls and statutory declarations are legally accepted without court enrolment.',
    ],
    recentDevelopments: {
      title: 'Recent UK Developments: Draft Conversion Practices Bill & Statutory Guidance Clarity',
      date: 'Updated December 2026',
      summary:
        'Active UK parliamentary scrutiny in November–December 2026 and the EHRC’s statutory Code of Practice (in force since August 2026) have prompted widespread online commentary; checking official sources separates confirmed law from draft proposals.',
      points: [
        'Draft Conversion Practices Bill (England & Wales): A Joint Parliamentary Committee heard legal and stakeholder evidence through late November 2026 (including King’s Counsel evidence on 30 November) and is due to report by 22 January 2027. It remains a draft bill under scrutiny, not enacted law.',
        'Equality Act 2010 protections: Statutory protection against direct discrimination, indirect discrimination, harassment, and victimisation on grounds of gender reassignment remains in force across Great Britain.',
        'Everyday ID & NHS records: Updating UK passports, driving licences, bank accounts, and NHS patient records still does not require a Gender Recognition Certificate.',
      ],
      links: [
        {
          label: 'EHRC: Equality Act 2010 Rights & Code of Practice',
          url: 'https://www.equalityhumanrights.com/equality/equality-act-2010',
          source: 'EHRC',
        },
        {
          label: 'UK Parliament: Committees & Pre-Legislative Scrutiny',
          url: 'https://committees.parliament.uk/',
          source: 'UK Parliament',
        },
        {
          label: 'Citizens Advice: Gender Reassignment Discrimination',
          url: 'https://www.citizensadvice.org.uk/law-and-courts/discrimination/discrimination-because-of-sex-or-sexual-orientation/discrimination-because-of-gender-reassignment/',
          source: 'Citizens Advice',
        },
      ],
    },
    blocks: [
      {
        id: 'how-to-verify',
        heading: 'How to spot reliable UK information',
        paragraphs: [
          'Because UK law and healthcare rules are frequently summarised inaccurately online, checking the primary source can save significant stress.',
        ],
        bullets: [
          'Check whether a rule applies across Great Britain (Equality Act 2010), only in Northern Ireland, or only within a specific devolved NHS body.',
          'Distinguish between statutory guidance currently in force (such as the August 2026 EHRC Code of Practice) and commentary or draft proposals.',
          'Check primary official websites—gov.uk, nhs.uk, legislation.gov.uk, equalityhumanrights.com, acas.org.uk, or citizensadvice.org.uk—before acting on legal or medical claims.',
        ],
      },
    ],
  },

  healthcare: {
    id: 'healthcare',
    navLabel: 'Healthcare',
    title: 'Healthcare',
    shortDescription:
      'NHS Gender Identity Clinics, GNRSS referrals, GP shared care, HRT prepayment, and private pathways',
    intro:
      'Trans healthcare in the UK is organised separately across NHS England, NHS Scotland, NHS Wales, and Health and Social Care (HSC) Northern Ireland. Knowing how referrals, prescriptions, and blood monitoring work helps you navigate your care calmly.',
    lastVerified: 'December 2026',
    inBrief: [
      'In England, new adult referrals go through the NHS Gender National Referral Support Service (GNRSS) into a single national waiting list.',
      'Adults in England do not need local ICB funding pre-approval or a psychiatric sign-off before a GP referral is submitted.',
      'The NHS HRT Prepayment Certificate (£19.80 for 12 months in England) covers eligible oestrogen items; testosterone requires a standard PPC if you pay for prescriptions.',
    ],
    recentDevelopments: {
      title: 'Recent UK Developments: GNRSS National Waiting List, PATHWAYS Trial & HRT PPC',
      date: 'Updated December 2026',
      summary:
        'From November 2026, NHS England moved adult gender referrals onto a centralised national waiting list while under-18 restrictions and specialist research safeguards continue.',
      points: [
        'NHS England GNRSS national waiting list (November 2026): New adult referrals in England must now go via the Gender National Referral Support Service (GNRSS) into a single national waiting list rather than directly to individual clinics; existing patients did not need to re-apply and kept their original referral dates.',
        'Regional NHS hubs & waiting times: Specialist services in England (such as TransPlus, Indigo, CMAGIC, East of England, and Sussex) continue operating alongside legacy clinics, though multi-year waits remain high.',
        'Under-18 pathways & PATHWAYS trial: Routine NHS prescribing of GnRH puberty blockers for under-18s remains prohibited following the Cass Review (with bans also covering private/EEA prescriptions). Following MHRA protocol reviews and High Court clearance, NHS access to puberty blockers for minors remains restricted exclusively to the formal PATHWAYS research trial via regional CYP hubs.',
        'Prescription costs in England: An NHS HRT PPC costs £19.80 for 12 months and covers unlimited eligible oestrogen prescriptions (saving money on 3+ items per year at £9.90 each). Testosterone preparations remain excluded and require a standard 3-month or 12-month PPC.',
      ],
      links: [
        {
          label: 'NHS England: Gender National Referral Support Service (GNRSS)',
          url: 'https://www.genderreferralservice.nhs.uk/',
          source: 'NHS England GNRSS',
        },
        {
          label: 'NHS: Gender Dysphoria & Finding a Clinic',
          url: 'https://www.nhs.uk/conditions/gender-dysphoria/',
          source: 'NHS',
        },
        {
          label: 'NHSBSA: HRT Prescription Prepayment Certificate',
          url: 'https://www.nhsbsa.nhs.uk/help-nhs-prescription-costs/nhs-hormone-replacement-therapy-prescription-prepayment-certificate-hrt-ppc',
          source: 'NHSBSA',
        },
      ],
    },
    blocks: [
      {
        id: 'nhs-pathways',
        heading: 'NHS gender services across the four UK nations',
        paragraphs: [
          'Adult gender services are commissioned differently depending on where you are registered with a GP.',
        ],
        comparison: {
          headers: ['Nation', 'Service Structure', 'Adult Referral Route'],
          rows: [
            [
              'England',
              'NHS Gender National Referral Support Service (GNRSS) linking adult Gender Dysphoria Clinics and regional hubs',
              'GP referral routed centrally via GNRSS (no local ICB funding pre-approval required). Existing waiting-list dates remain protected.',
            ],
            [
              'Scotland',
              '4 regional Gender Identity Clinics (Sandyford Glasgow, Chalmers Edinburgh, Aberdeen, Inverness)',
              'GP referral or direct self-referral depending on your NHS Health Board (for example, Sandyford and Chalmers).',
            ],
            [
              'Wales',
              'Welsh Gender Service (Cardiff) supported by Local Gender Teams across Health Boards',
              'GP referral directly to the Welsh Gender Service.',
            ],
            [
              'Northern Ireland',
              'Brackenburn Clinic (Belfast Health & Social Care Trust)',
              'GP or community mental health team referral; waiting times remain severely extended.',
            ],
          ],
        },
        links: [
          {
            label: 'NHS Wales: Welsh Gender Service',
            url: 'https://cavuhb.nhs.wales/our-services/welsh-gender-service/',
            source: 'NHS Wales',
          },
          {
            label: 'NHS Inform Scotland: Gender Identity Clinics',
            url: 'https://www.nhsinform.scot/healthy-living/gender-identity/',
            source: 'NHS Inform',
          },
        ],
      },
      {
        id: 'gp-referrals',
        heading: 'Getting a GP referral and preparing for your appointment',
        paragraphs: [
          'Your GP does not need to diagnose gender dysphoria before referring you to an adult NHS service. Their role is to record your request and submit basic health information.',
        ],
        steps: [
          {
            title: '1. Book a GP appointment or send an online consultation',
            detail:
              'Ask clearly for a referral to an NHS adult gender dysphoria service. You can use the simple sample letter below if you prefer to put your request in writing.',
          },
          {
            title: '2. Request written confirmation',
            detail:
              'Ask your surgery for a copy of the referral letter and, a few weeks later, confirm with GNRSS or your regional clinic that your referral has been logged.',
          },
          {
            title: '3. Ask about fertility preservation early',
            detail:
              'If you may want biological children in future, ask your GP about local NHS ICB or Health Board funding for egg or sperm storage before starting hormone therapy.',
          },
        ],
      },
      {
        id: 'shared-care-bloods',
        heading: 'Shared care, prescriptions, and blood tests',
        paragraphs: [
          'Shared care means a specialist gender clinician recommends hormone therapy and monitoring intervals, while your GP surgery issues NHS prescriptions and arranges routine blood tests.',
          'GP practices are independent contractors and are not legally obliged to accept shared care—particularly from private clinics. However, General Medical Council (GMC) guidance advises doctors to prioritise patient safety and consider harm-reduction blood testing where a patient is already taking hormones.',
        ],
        bullets: [
          'Prescription costs: Prescriptions are free in Scotland, Wales, and Northern Ireland. In England, an HRT PPC (£19.80/year) covers eligible oestrogen items, while a standard PPC covers testosterone and other regular medicines.',
          'If a GP declines shared care: Ask politely for the practice’s reasoning in writing. You remain entitled to register with another GP surgery in your catchment area.',
          'Harm-reduction blood monitoring: Even if a GP will not prescribe hormones, they may agree to run safety blood tests (hormone levels, liver function, full blood count, lipids) or you can attend an inclusive clinic such as cliniQ or 56 Dean Street.',
        ],
        links: [
          {
            label: 'GMC: Trans healthcare ethical hub guidance',
            url: 'https://www.gmc-uk.org/ethical-guidance/ethical-hub/trans-healthcare',
            source: 'General Medical Council',
          },
        ],
      },
      {
        id: 'private-pathways',
        heading: 'Private healthcare pathways and safety checks',
        paragraphs: [
          'Because NHS waits can span several years, some adults choose private gender clinics. Checking credentials beforehand protects both your health and your finances.',
        ],
        bullets: [
          'Check UK regulator registration: Verify clinicians on the GMC, HCPC, or NMC registers, and check clinic regulation with the Care Quality Commission (CQC) in England, Healthcare Improvement Scotland, HIW (Wales), or RQIA (NI).',
          'Confirm shared care before paying: Ask your GP surgery whether they will work with that specific private clinic—many practices only share care with UK-registered, CQC-regulated specialists.',
          'Budget for full ongoing costs: If your GP declines shared care, you will need to cover private prescription and blood test fees alongside appointments.',
        ],
      },
    ],
  },

  'legal-rights': {
    id: 'legal-rights',
    navLabel: 'Legal Rights',
    title: 'Legal Rights',
    shortDescription:
      'Equality Act 2010 protections, the August 2026 EHRC Code of Practice, GRCs, workplace rights, and UK nation differences',
    intro:
      'UK equality and privacy laws give trans people enforceable protections at work, in education, in housing, and when using services. Understanding recent court rulings alongside ongoing statutory protections helps you know where you stand.',
    lastVerified: 'December 2026',
    inBrief: [
      'Trans people in Great Britain remain strongly protected against discrimination and harassment under the gender reassignment characteristic in the Equality Act 2010.',
      'Following the April 2025 Supreme Court ruling, the EHRC’s updated Code of Practice (in force since 5 August 2026) sets out rules on biological sex and single-sex exemptions.',
      'A Gender Recognition Certificate updates birth, marriage, and death records and triggers Section 22 privacy protections, but is not needed for everyday ID.',
    ],
    recentDevelopments: {
      title: 'Recent UK Developments: Parliamentary Scrutiny of EHRC Code & Draft Conversion Bill',
      date: 'Updated December 2026',
      summary:
        'Following the August 2026 commencement of the revised EHRC Code of Practice, both the UK and Scottish Parliaments conducted formal scrutiny through November–December 2026.',
      points: [
        'EHRC Statutory Code of Practice (in force since 5 August 2026): Replaced the 2011 Services Code across Great Britain, setting out how providers apply biological sex definitions from the April 2025 Supreme Court ruling alongside proportionate single-sex or separate-sex exemptions.',
        'Scottish Parliament inquiry (November 2026): The Equalities, Human Rights and Civil Justice Committee held oral evidence sessions on 12, 19, and 26 November 2026 with Police Scotland, NHS Scotland, equality groups, and the Equalities Minister examining how public services are implementing the Code.',
        'Draft Conversion Practices Bill scrutiny (November–December 2026): The UK Joint Parliamentary Committee took legal evidence through late November 2026 ahead of its reporting deadline of 22 January 2027.',
        'Ongoing statutory protections: Both Section 7 of the Equality Act 2010 (gender reassignment discrimination and harassment) and Section 22 of the Gender Recognition Act 2004 (privacy of official records) remain legally enforceable.',
      ],
      links: [
        {
          label: 'EHRC: Equality Act 2010 & Statutory Codes',
          url: 'https://www.equalityhumanrights.com/equality/equality-act-2010',
          source: 'EHRC',
        },
        {
          label: 'Scottish Parliament: Committees Directory',
          url: 'https://www.parliament.scot/chamber-and-committees/committees',
          source: 'Scottish Parliament',
        },
        {
          label: 'ACAS: Supporting trans people at work',
          url: 'https://www.acas.org.uk/supporting-trans-people-at-work',
          source: 'ACAS',
        },
        {
          label: 'GOV.UK: Apply for a Gender Recognition Certificate',
          url: 'https://www.gov.uk/apply-gender-recognition-certificate',
          source: 'GOV.UK',
        },
      ],
    },
    blocks: [
      {
        id: 'equality-act',
        heading: 'Protection under the Equality Act 2010 (England, Scotland, Wales)',
        paragraphs: [
          'In Great Britain, "gender reassignment" is a protected characteristic under Section 7 of the Equality Act 2010. You are protected if you are proposing to undergo, are undergoing, or have undergone a process (or part of a process) of reassigning your sex—whether medical or purely social.',
        ],
        bullets: [
          'Direct discrimination: Treating someone less favourably because they are trans or perceived to be trans.',
          'Indirect discrimination: Applying a blanket policy that puts trans people at a particular disadvantage unless it is objectively justified as a proportionate means of achieving a legitimate aim.',
          'Harassment: Unwanted conduct related to gender reassignment that violates your dignity or creates an intimidating, hostile, degrading, humiliating, or offensive environment.',
          'Victimisation: Treating someone unfairly because they have raised or supported a discrimination complaint.',
        ],
        links: [
          {
            label: 'EHRC: Gender reassignment discrimination',
            url: 'https://www.equalityhumanrights.com/equality/equality-act-2010/your-rights-under-equality-act-2010/gender-reassignment-discrimination',
            source: 'EHRC',
          },
        ],
      },
      {
        id: 'grc',
        heading: 'Gender Recognition Certificates (GRC)',
        paragraphs: [
          'A Gender Recognition Certificate updates your legal sex for birth, marriage, and death certificates, and for certain HMRC and State Pension purposes (note: following the April 2025 Supreme Court ruling, a GRC does not alter biological sex definitions under the Equality Act 2010). A GRC is not required for changing your name, UK passport, driving licence, or NHS patient record.',
        ],
        steps: [
          {
            title: '1. Standard Route eligibility',
            detail:
              'You must be 18 or over, have a formal medical diagnosis of gender dysphoria, have lived in your affirmed gender for at least 2 years, and intend to do so permanently. The HMCTS application fee is £5 (or free with fee remission).',
          },
          {
            title: '2. Alternative and Overseas Routes',
            detail:
              'An Alternative Route covers applicants who have lived in their affirmed gender for 6+ years (meeting statutory criteria) or hold legal recognition from an approved overseas country or territory.',
          },
          {
            title: '3. Section 22 Privacy Protection',
            detail:
              'Once you hold a GRC or have applied for one, Section 22 of the Gender Recognition Act 2004 makes it an offence for someone who learned of your gender history in an official capacity (such as an employer or public official) to disclose it without consent, subject to narrow statutory exceptions.',
          },
        ],
        links: [
          {
            label: 'GOV.UK: Apply for a Gender Recognition Certificate',
            url: 'https://www.gov.uk/apply-gender-recognition-certificate',
            source: 'GOV.UK',
          },
        ],
      },
      {
        id: 'workplace-rights',
        heading: 'Workplace rights and confidentiality',
        paragraphs: [
          'Employers across the UK have legal duties to prevent discrimination and handle employee transition records confidentially.',
        ],
        bullets: [
          'Time off for appointments: Under the Equality Act 2010, employers must not treat absences for gender reassignment appointments or treatment less favourably than absences for sickness or other medical care.',
          'Confidentiality and UK GDPR: Previous names and transition history are confidential personal data. Only staff with a genuine operational need (such as payroll for HMRC compliance) should have access.',
          'If problems arise: Keep dated written notes, use your employer’s grievance process, and contact ACAS (0300 123 1100) or your trade union early, as employment tribunal time limits are usually 3 months minus 1 day.',
        ],
      },
      {
        id: 'devolved-differences',
        heading: 'Differences across the four UK nations',
        paragraphs: [
          'While the Gender Recognition Act 2004, HM Passport Office, and HMRC operate UK-wide, equality and hate crime statutes differ across Great Britain and Northern Ireland.',
        ],
        comparison: {
          headers: ['Jurisdiction', 'Key Equality Law', 'Notes'],
          rows: [
            [
              'England & Wales',
              'Equality Act 2010 & August 2026 EHRC Code of Practice',
              'Covers employment, education, housing, and services. Hate crime sentencing uplift applies to transgender identity hostility.',
            ],
            [
              'Scotland',
              'Equality Act 2010 & Hate Crime and Public Order (Scotland) Act 2021',
              'Equalities governed by the Equality Act 2010; Scottish criminal law includes explicit statutory aggravation for prejudice relating to transgender identity.',
            ],
            [
              'Northern Ireland',
              'Sex Discrimination (Gender Reassignment) Regulations (NI) 1999 & Section 75 Northern Ireland Act 1998',
              'The Equality Act 2010 does not apply in NI; protection operates through NI-specific regulations. Contact the Equality Commission for Northern Ireland for local advice.',
            ],
          ],
        },
        links: [
          {
            label: 'Equality Commission for Northern Ireland',
            url: 'https://www.equalityni.org/',
            source: 'ECNI',
          },
        ],
      },
    ],
  },

  'change-names': {
    id: 'change-names',
    navLabel: 'Change Names',
    title: 'Change Names',
    shortDescription:
      'Unenrolled deed polls and statutory declarations in England, Wales, Scotland, and NI, plus updating official UK records',
    intro:
      'Changing your name in the UK is straightforward. Below is how the legal options work across all four nations—including both unenrolled deed polls and statutory declarations in England and Wales—and the best order for updating official records.',
    lastVerified: 'December 2026',
    inBrief: [
      'In England and Wales, you can legally change your name using either a free private unenrolled deed poll OR a statutory declaration signed before a solicitor or magistrate.',
      'Enrolling a deed poll at court (£50.32) publishes your old name, new name, and home address in The London Gazette—so most people avoid enrolment for privacy.',
      'Updating your driving licence or passport first makes updating banks, HMRC, and your GP record much smoother.',
    ],
    recentDevelopments: {
      title: 'Recent UK Developments: Passport, Deed Poll, Statutory Declaration & NHS Record Guidance',
      date: 'Updated December 2026',
      summary:
        'Official GOV.UK, HM Passport Office, and NHS England Primary Care Support England (PCSE) procedures confirm identity updates remain accessible without a GRC.',
      points: [
        'HM Passport Office: Accepts either an original unenrolled deed poll or a statutory declaration alongside proof you are using your new name (such as a bank statement or utility bill). Updating an M/F passport gender marker requires either a doctor/consultant letter confirming permanence or a GRC.',
        'NHS England & PCSE adult registration updates: GP practices update patient names on request and can process adult gender-marker updates via PCSE—commonly issuing a new NHS number and redacted record transfer so previous details stay private, while advising patients to review sex-specific screening invitations with their GP.',
        'Private vs. court enrolment: Court enrolment at the Royal Courts of Justice (£50.32) remains strictly optional and publishes details in The London Gazette; bringing your own printed Statutory Declaration keeps solicitor charges to the low witnessing fee rather than £50–£150+ drafting fees.',
      ],
      links: [
        {
          label: 'GOV.UK: Change your name by deed poll',
          url: 'https://www.gov.uk/change-name-deed-poll',
          source: 'GOV.UK',
        },
        {
          label: 'GOV.UK: Changing gender on your UK passport',
          url: 'https://www.gov.uk/changing-passport-information/gender',
          source: 'GOV.UK',
        },
        {
          label: 'NHS PCSE: Adoption and gender reassignment registration processes',
          url: 'https://pcse.england.nhs.uk/services/patient-registrations/adoption-and-gender-reassignment-processes',
          source: 'PCSE / NHS England',
        },
      ],
    },
    blocks: [
      {
        id: 'deed-poll-vs-stat-dec',
        heading: 'Deed Polls and Statutory Declarations across the UK',
        paragraphs: [
          'Under UK law, your chosen document depends on where you live and what is easiest for you to witness:',
          'Important cost note for Statutory Declarations: the standard statutory fee (often around £5–£35) covers witnessing your signature only. If you ask a solicitor to draft, check, or print the declaration for you, they will charge separate legal fees (often £50–£150+). Preparing and printing your own wording before the appointment keeps costs to the witnessing fee alone.',
        ],
        comparison: {
          headers: ['Nation', 'Accepted Options', 'Cost & Privacy Notes'],
          rows: [
            [
              'England & Wales',
              'Unenrolled Deed Poll (aged 16+) OR Statutory Declaration of Name Change',
              'An unenrolled deed poll is free to write yourself and sign with two independent adult witnesses (100% private). Alternatively, a Statutory Declaration signed before a UK solicitor, commissioner for oaths, or magistrate is also legally valid and useful if you do not have two witnesses (the low statutory fee covers witnessing only—asking a solicitor to draft, check, or print it incurs separate legal fees, often £50–£150+).',
            ],
            [
              'England & Wales (Optional Court Enrolment)',
              'Enrolled Deed Poll (Royal Courts of Justice)',
              '£50.32 court fee. Permanently publishes your old name, new name, and home address in The London Gazette online—generally avoided by trans people for privacy.',
            ],
            [
              'Scotland',
              'Statutory Declaration of Name Change or NRS official recording',
              'A Statutory Declaration signed before a Notary Public or Justice of the Peace (bring your own printed copy so you only pay the witnessing fee, rather than drafting/checking fees of £50–£150+), or an official change recorded with National Records of Scotland (NRS) if born or adopted in Scotland.',
            ],
            [
              'Northern Ireland',
              'Unenrolled Deed Poll or Statutory Declaration',
              'Free DIY unenrolled deed poll or a Statutory Declaration signed before a solicitor/commissioner for oaths (witnessing fee only if you bring your own printed declaration; drafting, checking, or printing costs extra, often £50–£150+). Both are widely accepted by banks, DVA, and HM Passport Office.',
            ],
          ],
        },
      },
      {
        id: 'updating-records',
        heading: 'Recommended order for updating UK records',
        paragraphs: [
          'Updating one primary photo ID first makes updating banks, employers, and utilities much smoother. Most people start with their driving licence (free) or passport.',
        ],
        steps: [
          {
            title: '1. Prepare multiple original copies of your deed poll or statutory declaration',
            detail:
              'If using an unenrolled deed poll, print and sign 3 to 5 identical originals with your witnesses. If using a statutory declaration, ask the solicitor or notary for certified copies at the same appointment so you can send documents to multiple organisations at once.',
          },
          {
            title: '2. Update your Driving Licence (DVLA / DVA NI)',
            detail:
              'Complete a D1 paper application form (from Post Offices) and enclose your original deed poll or statutory declaration, plus a brief cover letter if updating your encoded gender marker and title. Updating a name and gender on a photocard licence is free unless renewing an expired photo.',
          },
          {
            title: '3. Update your UK Passport (HM Passport Office)',
            detail:
              'Apply online or by paper form. You will need your deed poll or statutory declaration, evidence of using your new name (such as a bank statement, payslip, or council tax bill), and—if updating the M/F marker—either a medical letter confirming permanence or a GRC.',
          },
          {
            title: '4. Update your GP and NHS records',
            detail:
              'Write to your GP practice manager requesting a name, title, and (if desired) gender marker update. Changing your gender marker triggers a new NHS number (or CHI number in Scotland) so previous details are not shown on hospital wristbands or clinic screens.',
          },
          {
            title: '5. Contact HMRC Special Section D',
            detail:
              'HMRC keeps restricted records for trans taxpayers so previous details are not disclosed casually to employers. Contact HMRC Public Department 1 / Special Section D to update your name and restrict your record (changing legal sex with HMRC requires a GRC).',
          },
        ],
        links: [
          {
            label: 'GOV.UK: Change your name on your driving licence',
            url: 'https://www.gov.uk/change-name-driving-licence',
            source: 'GOV.UK',
          },
          {
            label: 'GOV.UK: Tell HMRC about a change of name or gender',
            url: 'https://www.gov.uk/tell-hmrc-change-of-details/gender-change',
            source: 'GOV.UK',
          },
          {
            label: 'NHS PCSE: Registering a patient gender change',
            url: 'https://pcse.england.nhs.uk/services/patient-registrations/adoption-and-gender-reassignment-processes',
            source: 'PCSE / NHS England',
          },
        ],
      },
    ],
  },

  support: {
    id: 'support',
    navLabel: 'Support',
    title: 'Support Organisations',
    shortDescription:
      'Vetted UK charities, helplines, advocacy groups, and regional support across England, Scotland, Wales, and Northern Ireland',
    intro:
      'You do not have to navigate healthcare, paperwork, or life transitions alone. Below is a vetted directory of established UK charities, confidential helplines, legal advice services, and regional community groups across all four nations.',
    lastVerified: 'December 2026',
    inBrief: [
      'For urgent crisis support 24/7, call 999, NHS 111, or Samaritans (116 123).',
      'Switchboard LGBT+ (0800 0119 100) is open daily 10am–10pm; MindLine Trans+ (0300 330 5468) is open Mon & Fri 8pm–midnight.',
      'Regional charities exist across England, Scotland, Wales, and Northern Ireland for local peer groups and advocacy.',
    ],
    recentDevelopments: {
      title: 'Recent UK Developments: Charity Research, Milestones & Helpline Access',
      date: 'Updated December 2026',
      summary:
        'Established UK charities published major community findings and marked milestone anniversaries through November–December 2026 while keeping support lines open.',
      points: [
        'Stonewall "LGBTQ+ Life in the UK: 2026" report: Released in late autumn 2026 (surveying around 3,500 respondents), highlighting that while 48% felt general social acceptance had risen over the past decade, 80% of trans+ respondents felt pessimistic about future equality and 45% reported experiencing harassment or intimidation in the past year.',
        'Mermaids 30th anniversary & youth/family helplines: Marked 30 years since its founding through Trans Awareness Week (November 2026), continuing scheduled helpline/webchat hours alongside 24/7 crisis text support via Shout (text SHOUT to 85258).',
        'Switchboard & peer-navigation support: Switchboard LGBT+ operates on freephone 0800 0119 100 daily (10am–10pm), Brighton & Hove LGBT Switchboard marked its 50th anniversary in late November 2026, and regional peer-navigation teams (such as LGBT Foundation, Umbrella Cymru, and Spectra) continue helping patients on NHS waiting lists.',
      ],
      links: [
        {
          label: 'Switchboard LGBT+ National Helpline',
          url: 'https://switchboard.lgbt/',
          source: 'Switchboard LGBT+',
        },
        {
          label: 'Stonewall: LGBTQ+ Life in the UK Research',
          url: 'https://www.stonewall.org.uk/',
          source: 'Stonewall',
        },
        {
          label: 'Mermaids UK: Support & Helpline',
          url: 'https://mermaidsuk.org.uk/',
          source: 'Mermaids',
        },
        {
          label: 'NHS: Mental health services',
          url: 'https://www.nhs.uk/nhs-services/mental-health-services/',
          source: 'NHS',
        },
      ],
    },
    blocks: [
      {
        id: 'choosing-support',
        heading: 'How to use these services safely',
        paragraphs: [
          'Every organisation listed below is a registered UK charity, statutory body, or established community provider.',
        ],
        bullets: [
          'For immediate distress or crisis, always use 999, NHS 111, or Samaritans (116 123) first—they are staffed 24 hours a day.',
          'For workplace disputes or discrimination claims, contact ACAS (0300 123 1100) or Citizens Advice early, as employment tribunal time limits are usually 3 months minus 1 day.',
          'For local social groups, check your nearest LGBT+ centre or youth service—many run dedicated peer groups both in person and online.',
        ],
      },
    ],
  },
};

export const REQUIRED_DISCLAIMER_PARAGRAPHS = [
  'The information on Trans Signpost UK is provided for general signposting and informational purposes only and does not constitute legal, medical, financial, or professional advice. While care is taken to align content with current UK law, NHS pathways, and official procedures, policies and legislation may change. You should always verify details directly with official sources (such as GOV.UK, NHS, EHRC, Citizens Advice, or ACAS) or seek qualified professional advice before acting on any information on this site.',
  'Trans Signpost UK is an independent, non-commercial project. It is not affiliated with, endorsed by, or connected to the NHS, any UK government department, or any external charity, publication, or organisation with a similar name. Any similarity in naming is coincidental.',
  'Content Transparency (AI-Assisted Content): Portions of the plain-English explanations, summaries, and sample template text on this website were generated or structured with the assistance of AI tools and reviewed against official UK sources. External links are provided strictly for convenience and no responsibility is accepted for third-party content.',
];

export const UNENROLLED_DEED_POLL_TEMPLATE = `BY THIS DEED OF CHANGE OF NAME made by myself, the undersigned [NEW FULL NAME] of [YOUR FULL HOME ADDRESS], formerly known as [OLD FULL NAME], a British Citizen (or resident of the United Kingdom):

1. I absolutely and entirely renounce, relinquish, and abandon the use of my former name of [OLD FULL NAME] and assume, adopt, and determine to take and use from the date hereof the name of [NEW FULL NAME] in substitution for my former name of [OLD FULL NAME].

2. I shall at all times hereafter in all records, deeds, documents, and other writings, and in all actions and proceedings, as well as in all dealings and transactions and on all occasions whatsoever, use and subscribe the said name of [NEW FULL NAME] as my name in substitution for my former name of [OLD FULL NAME].

3. I authorise and request all persons to designate, describe, and address me by the assumed name of [NEW FULL NAME] only.

IN WITNESS WHEREOF I have hereunto subscribed my adopted and substituted name of [NEW FULL NAME] and also my former name of [OLD FULL NAME] on this [DAY] day of [MONTH], [YEAR].

Signed as a deed by the above-named:
New Signature: _______________________   ([NEW FULL NAME])
Old Signature: _______________________   ([OLD FULL NAME])

In the presence of Witness 1:
Signature: ___________________________
Full Name: ___________________________
Address: _____________________________

In the presence of Witness 2:
Signature: ___________________________
Full Name: ___________________________
Address: _____________________________`;

export const NAME_CHANGE_CHECKLIST_ITEMS = [
  { id: 'deed-poll', label: 'Prepare and sign 3–5 original copies of your deed poll or statutory declaration' },
  { id: 'dvla', label: 'Update driving licence (D1 form + original deed poll or statutory declaration, free for name/gender change)' },
  { id: 'passport', label: 'Update UK passport (deed poll or statutory declaration + proof of usage + medical letter/GRC if updating gender marker)' },
  { id: 'nhs', label: 'Write to GP practice to update name, title, and request new NHS/CHI number if updating gender marker' },
  { id: 'hmrc', label: 'Notify HMRC (Special Section D / Public Department 1 for restricted trans taxpayer records)' },
  { id: 'banks', label: 'Update bank accounts, building societies, credit cards, and pension providers' },
  { id: 'employer', label: 'Update employer HR/payroll records, DBS certificate (sensitive applications team), and university/exam boards' },
  { id: 'electoral', label: 'Update Electoral Register (and request anonymous registration if needed for personal safety) and council tax' },
];

export const GP_REFERRAL_LETTER_TEMPLATE = `Dear Dr [GP Surname] / Practice Team,

Name: [Your Full Name]
Date of birth: [Your Date of Birth]
NHS number (if known): [Your NHS Number]

I would like to request a referral to an NHS adult gender dysphoria service (via the NHS Gender National Referral Support Service in England, or my local NHS gender identity clinic).

Please could you let me know if you need any routine checks (such as blood pressure or baseline blood tests) to complete the referral, and send me confirmation once it has been submitted?

Thank you for your help.

Best wishes,
[Your Full Name]
[Your Phone Number / Email]`;

export interface GlossaryTerm {
  term: string;
  meaning: string;
  section: Exclude<PageId, 'home' | 'about'>;
}

export const KEY_UK_TERMS: GlossaryTerm[] = [
  {
    term: 'GNRSS (Gender National Referral Support Service)',
    meaning:
      'The centralised NHS England referral service that routes new adult gender clinic referrals into a single national waiting list.',
    section: 'healthcare',
  },
  {
    term: 'GDC / GIC (Gender Dysphoria / Identity Clinic)',
    meaning:
      'Specialist NHS clinics that assess gender dysphoria and oversee NHS-funded hormone therapy, speech therapy, and surgical referrals.',
    section: 'healthcare',
  },
  {
    term: 'Shared Care Agreement',
    meaning:
      'An arrangement where a gender specialist recommends hormone dosing and your GP surgery issues NHS prescriptions and performs routine blood tests.',
    section: 'healthcare',
  },
  {
    term: 'HRT PPC (Prescription Prepayment Certificate)',
    meaning:
      'An NHS England certificate (£19.80 for 12 months) covering eligible oestrogen prescriptions. Prescriptions are free in Scotland, Wales, and Northern Ireland.',
    section: 'healthcare',
  },
  {
    term: 'GRC (Gender Recognition Certificate)',
    meaning:
      'A legal certificate under the Gender Recognition Act 2004 that updates your legal sex for birth, marriage, and death records. Not required for passports, driving licences, or NHS records.',
    section: 'legal-rights',
  },
  {
    term: 'Equality Act 2010 & EHRC Code of Practice',
    meaning:
      'Great Britain law protecting gender reassignment under Section 7, read alongside the August 2026 EHRC statutory Code of Practice on services and single-sex exemptions.',
    section: 'legal-rights',
  },
  {
    term: 'Unenrolled Deed Poll / Statutory Declaration',
    meaning:
      'Both are accepted across England, Wales, and Northern Ireland to change your name privately; in Scotland, a Statutory Declaration is the standard route.',
    section: 'change-names',
  },
  {
    term: 'PCSE (Primary Care Support England)',
    meaning:
      'The NHS England administrative service that issues a new NHS number and transfers redacted medical history when you update your gender marker at a GP.',
    section: 'change-names',
  },
];
