/**
 * Leadership team. All people, roles, and biographies below are original
 * placeholder content — TODO: replace with real (approved) names, roles,
 * and biographies before launch. Profiles render at /team/:slug.
 */
const TEAM = [
  {
    slug: 'maya-tremblay',
    name: 'Maya Tremblay',
    role: 'Regional Director of Operations',
    region: 'Ontario & Atlantic',
    initials: 'MT',
    tone: 'blue',
    teaser: 'Two decades turning understaffed units into stable, well-run floors.',
    bio: [
      'Maya came up through long-term care operations, running multi-site homes where roster gaps were the daily reality. She joined Mediline to build the kind of staffing partner she wished she could have called: one that answers quickly, tells the truth about availability, and sends professionals she would trust on her own floor.',
      'Today she leads our regional recruiter teams across Ontario and Atlantic Canada, chairs every quarterly account review, and personally audits the service levels behind our largest contracts. When a facility has a problem nobody else can solve, it usually lands on Maya’s desk — and it usually leaves with a plan.',
    ],
    expertise: [
      'Long-term care operations',
      'Multi-site account management',
      'Service-level audits & improvement plans',
    ],
  },
  {
    slug: 'david-okafor',
    name: 'David Okafor',
    role: 'Director of Clinical Services',
    region: 'National',
    tone: 'green',
    initials: 'DO',
    credential: 'RN, BScN',
    teaser: 'A practicing RN who vets every clinical competency we place.',
    bio: [
      'David has spent his nursing career across hospital medicine, complex continuing care, and long-term care — including years as a frontline RN before moving into clinical education. That dual perspective shapes how Mediline screens, matches, and supports every nurse we send out.',
      'He owns our competency framework end to end: skills validation, medication administration certification, and the clinical spot-checks that keep placements honest. Facilities that ask “will this nurse actually manage my acuity?” get their answer from David’s team, not from a brochure.',
    ],
    expertise: [
      'Clinical competency validation',
      'Acuity-matched nurse placement',
      'Infection prevention & control oversight',
    ],
  },
  {
    slug: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Manager, Scheduling & Workforce Coordination',
    region: 'Ontario',
    tone: 'blue',
    initials: 'PS',
    teaser: 'The person facilities call at 5:58 a.m. when a shift opens at 7.',
    bio: [
      'Priya runs the dispatch desk that clients actually experience: fill requests triaged in minutes, orientation packages sent before day one, and a roster deep enough that a cancellation rarely becomes a crisis. She built our same-day fill protocol and still reviews every escalation personally.',
      'Her background is healthcare administration with a specialization in workforce scheduling, and she is known among clients for one habit above all — she calls back. If Priya says she will confirm a shift by two o’clock, it is confirmed by two o’clock.',
    ],
    expertise: [
      'Same-day shift dispatch',
      'Orientation & onboarding programs',
      'Escalation & urgent-fill coordination',
    ],
  },
  {
    slug: 'grace-lin',
    name: 'Grace Lin',
    role: 'Client Partnerships Manager',
    region: 'Ontario & Quebec',
    tone: 'green',
    initials: 'GL',
    teaser: 'Onboards every new facility and stays in their corner after.',
    bio: [
      'Grace is the first voice most new clients hear. She walks administrators and directors of care through onboarding, maps their recurring coverage patterns, and sets up the reporting cadence that keeps everyone honest — coverage summaries, fill-rate reviews, and quarterly business check-ins.',
      'Before Mediline she managed vendor relationships for a retirement residence group, so she reads contracts the way clients do. Grace believes a partnership is measured in the first ninety days, and she works those ninety days like it.',
    ],
    expertise: [
      'Facility onboarding',
      'Coverage pattern analysis',
      'Quarterly service reviews',
    ],
  },
  {
    slug: 'marc-belanger',
    name: 'Marc Bélanger',
    role: 'Field Operations Manager',
    region: 'Northern, Rural & Remote',
    tone: 'blue',
    initials: 'MB',
    teaser: 'Places great staff where the map gets thin — and keeps them there.',
    bio: [
      'Marc handles the placements most agencies avoid: northern communities, single-provider towns, and fly-in rotational contracts. He builds relationships with local colleges, coordinates travel and accommodation, and makes sure a placement three hundred kilometres from head office still gets weekly check-ins.',
      'He grew up in a small northern town where the retirement home was one of the few steady employers, and he staffs those communities with genuine respect for what it takes to live and work there. Retention in his region consistently outperforms the industry average — he considers that the whole job.',
    ],
    expertise: [
      'Remote & fly-in placements',
      'Travel and rotational contracts',
      'Community & college partnerships',
    ],
  },
  {
    slug: 'amara-nwosu',
    name: 'Amara Nwosu',
    role: 'Talent Acquisition Lead',
    region: 'National',
    tone: 'green',
    initials: 'AN',
    teaser: 'Builds the bench: college pipelines, screening, and retention.',
    bio: [
      'Amara owns everything about how professionals join Mediline — recruitment partnerships with nursing and PSW programs, structured interviews, reference scoring, and the retention programs that keep good people on our roster instead of drifting to the next offer.',
      'She tracks a simple metric: not just how many professionals we place, but how long they stay and how often clients request them back by name. When that number climbs, she considers the week a success.',
    ],
    expertise: [
      'College & program partnerships',
      'Structured screening & interviews',
      'Retention & back-request tracking',
    ],
  },
  {
    slug: 'sofia-marchetti',
    name: 'Sofia Marchetti',
    role: 'Compliance & Quality Manager',
    region: 'National',
    tone: 'blue',
    initials: 'SM',
    teaser: 'Keeps every credential file inspector-ready, continuously.',
    bio: [
      'Sofia maintains the compliance engine behind every placement: registration checks with the issuing colleges, vulnerable sector screening, immunization records with expiry tracking, and employment validation. Files are monitored continuously — not assembled the week before an inspection.',
      'Her background is healthcare quality and accreditation, and she writes our audit summaries in the language ministry inspectors actually use. Clients regularly tell us her credential packages made their survey week the calmest they have had.',
    ],
    expertise: [
      'Credential audit & tracking',
      'Ministry-ready reporting',
      'Immunization & expiry monitoring',
    ],
  },
]

export default TEAM