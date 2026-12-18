import { prisma } from "../src/lib/prisma";
import { hashPassword } from "../src/lib/password";
import { initials } from "../src/lib/utils";

const programmeSeeds = [
  {
    slug: "product-management",
    title: "Product Management",
    category: "Product Management",
    level: "Intermediate",
    duration: "16 Weeks",
    format: "Live online cohort + LMS",
    summary:
      "Learn customer discovery, outcome-driven roadmapping, backlog prioritisation, and cross-functional launch leadership.",
    overview:
      "A practical product management programme for professionals who need to move from idea to measurable product outcomes. Learners work through discovery, prioritisation, launch planning, adoption, and post-launch learning using real workplace artefacts.",
    audience:
      "Aspiring product managers, delivery leads, business analysts, founders, and professionals transitioning into product roles.",
    objectives: [
      "Frame customer problems and product opportunities clearly",
      "Build outcome-led roadmaps and prioritisation frameworks",
      "Lead launch readiness across product, engineering, design, and operations",
      "Measure adoption, retention, and product performance",
    ],
    modules: [
      "Product discovery and customer research",
      "Outcome roadmapping and prioritisation",
      "Requirements, stories, and launch readiness",
      "Metrics, experimentation, and product analytics",
      "Stakeholder communication and product leadership",
    ],
    skills: [
      "Customer discovery",
      "Product strategy",
      "Backlog prioritisation",
      "Launch planning",
      "Product analytics",
    ],
    deliverables: [
      "Product brief and discovery notes",
      "Outcome roadmap",
      "Prioritised backlog",
      "Launch readiness checklist",
      "Product metrics dashboard plan",
    ],
    schedule: "Next cohort: January 2027 · two live sessions per week",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "blue",
    imageUrl: "/images/programmes/product-management.svg",
    featured: true,
  },
  {
    slug: "project-management",
    title: "Project Management",
    category: "Project & Programme",
    level: "Intermediate",
    duration: "16 Weeks",
    format: "Live online cohort + practical labs",
    summary:
      "Develop structured planning, scope governance, risk mitigation, and delivery leadership skills across agile and hybrid environments.",
    overview:
      "This programme helps learners run projects with confidence by combining practical planning tools, RAID management, stakeholder communication, and delivery rituals used in live teams.",
    audience:
      "Project coordinators, team leads, analysts, operations staff, and professionals preparing for formal project delivery roles.",
    objectives: [
      "Create realistic plans, budgets, and dependency maps",
      "Manage scope, risk, issues, and stakeholder expectations",
      "Facilitate agile and hybrid delivery ceremonies",
      "Report progress with clarity to sponsors and teams",
    ],
    modules: [
      "Project initiation and stakeholder mapping",
      "Scope, schedule, and RAID management",
      "Agile and hybrid delivery practices",
      "Risk, issue, and change control",
      "Reporting, retrospective, and handover",
    ],
    skills: [
      "Project planning",
      "RAID management",
      "Stakeholder communication",
      "Agile delivery",
      "Delivery reporting",
    ],
    deliverables: [
      "Project charter",
      "RAID register",
      "Delivery plan",
      "Status report pack",
      "Retrospective recommendations",
    ],
    schedule: "Next cohort: February 2027 · live labs weekly",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "green",
    imageUrl: "/images/programmes/project-management.svg",
    featured: true,
  },
  {
    slug: "business-analysis",
    title: "Business Analysis",
    category: "Business & Change",
    level: "Intermediate",
    duration: "16 Weeks",
    format: "Live workshops + case clinics",
    summary:
      "Master requirements elicitation, process mapping, stakeholder alignment, and change documentation used across technology teams.",
    overview:
      "Business analysis is the bridge between business needs and technical delivery. This programme trains learners to ask better questions, document requirements, model processes, and support change with evidence.",
    audience:
      "Analysts, product owners, operations teams, consultants, and career changers moving into business analysis.",
    objectives: [
      "Elicit and validate business requirements",
      "Map current and future-state processes",
      "Write clear user stories and acceptance criteria",
      "Support implementation and benefits tracking",
    ],
    modules: [
      "Discovery interviews and stakeholder analysis",
      "Process mapping and gap analysis",
      "Requirements documentation and user stories",
      "Solution assessment and traceability",
      "Change readiness and benefits measurement",
    ],
    skills: [
      "Requirements elicitation",
      "Process modelling",
      "User story writing",
      "Stakeholder management",
      "Change documentation",
    ],
    deliverables: [
      "Stakeholder map",
      "As-Is and To-Be process maps",
      "Requirements backlog",
      "User story pack",
      "Change impact assessment",
    ],
    schedule: "Next cohort: January 2027 · weekly clinics",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "amber",
    imageUrl: "/images/programmes/business-analysis.svg",
    featured: true,
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    category: "Data Analysis",
    level: "Intermediate",
    duration: "16 Weeks",
    format: "Live labs + portfolio project",
    summary:
      "Build practical capability in querying datasets, structuring BI dashboards, and translating operational metrics into commercial decisions.",
    overview:
      "Learn to turn raw operational data into decision-ready insight. The programme covers SQL-style querying concepts, dashboard design, data quality, and stakeholder storytelling.",
    audience:
      "Analysts, operations professionals, finance teams, product managers, and anyone building data confidence.",
    objectives: [
      "Query and clean structured datasets",
      "Design dashboards around business questions",
      "Identify data quality and reporting risks",
      "Present insights that support decisions",
    ],
    modules: [
      "Data literacy and business questions",
      "Querying and dataset preparation",
      "Dashboard design and KPI selection",
      "Data quality and interpretation",
      "Insight storytelling and recommendations",
    ],
    skills: [
      "Data querying",
      "SQL concepts",
      "BI dashboarding",
      "Data quality",
      "Insight communication",
    ],
    deliverables: [
      "Analytical dataset",
      "Executive dashboard",
      "KPI dictionary",
      "Data quality notes",
      "Insight presentation",
    ],
    schedule: "Next cohort: February 2027 · hands-on labs",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "violet",
    imageUrl: "/images/programmes/data-analysis.svg",
    featured: true,
  },
  {
    slug: "change-management",
    title: "Change Management",
    category: "Business & Change",
    level: "Intermediate",
    duration: "16 Weeks",
    format: "Live cohorts + stakeholder clinics",
    summary:
      "Lead people-centred organisational transitions, stakeholder readiness, communications, and adoption sustainability across technology programmes.",
    overview:
      "Technology change fails when people are not ready. This programme helps learners plan adoption, communicate change, manage resistance, and measure whether new ways of working are actually embedding.",
    audience:
      "Transformation leads, programme managers, HR business partners, operations managers, and internal change champions.",
    objectives: [
      "Assess organisational readiness and impact",
      "Build stakeholder and communication plans",
      "Manage resistance and adoption risks",
      "Measure behaviour change and benefits",
    ],
    modules: [
      "Change impact and stakeholder analysis",
      "Readiness assessment and adoption planning",
      "Communication and training strategy",
      "Resistance management and coaching",
      "Benefits tracking and sustainability",
    ],
    skills: [
      "Change impact assessment",
      "Stakeholder engagement",
      "Communication planning",
      "Resistance management",
      "Benefits realisation",
    ],
    deliverables: [
      "Change impact map",
      "Stakeholder engagement plan",
      "Communication plan",
      "Adoption risk register",
      "Benefits tracking framework",
    ],
    schedule: "Next cohort: March 2027 · live clinics",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "rose",
    imageUrl: "/images/programmes/change-management.svg",
    featured: true,
  },
  {
    slug: "programme-management",
    title: "Programme Management",
    category: "Project & Programme",
    level: "Advanced",
    duration: "16 Weeks",
    format: "Executive labs + portfolio simulation",
    summary:
      "Govern multi-project portfolios, cross-workstream dependencies, strategic benefits realisation, and executive steering alignment.",
    overview:
      "For experienced delivery professionals ready to operate at programme level. Learners practise dependency governance, benefits tracking, executive reporting, and portfolio-level decision making.",
    audience:
      "Senior project managers, programme leads, PMO professionals, and delivery managers moving into strategic governance roles.",
    objectives: [
      "Coordinate multiple workstreams and dependencies",
      "Align delivery with strategic outcomes",
      "Govern benefits, risks, and executive decisions",
      "Build board-ready programme reporting",
    ],
    modules: [
      "Programme governance and operating model",
      "Dependency and risk management",
      "Benefits realisation and value tracking",
      "Executive stakeholder management",
      "Portfolio prioritisation and decision forums",
    ],
    skills: [
      "Programme governance",
      "Dependency management",
      "Benefits realisation",
      "Executive reporting",
      "Portfolio prioritisation",
    ],
    deliverables: [
      "Programme blueprint",
      "Dependency map",
      "Benefits realisation plan",
      "Executive dashboard",
      "Governance decision log",
    ],
    schedule: "Next cohort: March 2027 · advanced labs",
    priceLabel: "Official tuition fee pending confirmation",
    priceAmount: 0,
    currency: "GBP",
    imageTone: "navy",
    imageUrl: "/images/programmes/programme-management.svg",
    featured: true,
  },
] as const;

const facilitatorSeeds = [
  {
    slug: "amara-okafor",
    name: "Amara Okafor",
    initials: "AO",
    title: "Lead Facilitator — Product Management",
    organization: "Product leadership practitioner",
    bio: "Amara has supported product teams across discovery, launch readiness, and adoption programmes. Her teaching focuses on practical decision-making, customer evidence, and measurable product outcomes.",
    expertise: ["Product discovery", "Outcome roadmapping", "Launch readiness", "Product analytics"],
    programmes: ["Product Management", "AI for Product Managers"],
    photoTone: "blue",
    featured: true,
  },
  {
    slug: "daniel-whitfield",
    name: "Daniel Whitfield",
    initials: "DW",
    title: "Senior Project & Programme Governance Lead",
    organization: "Delivery and transformation practitioner",
    bio: "Daniel has delivered cross-functional technology programmes and now teaches RAID management, dependency governance, benefits tracking, and executive reporting.",
    expertise: ["Project governance", "Programme blueprints", "RAID management", "Benefits realisation"],
    programmes: ["Project Management", "Programme Management"],
    photoTone: "green",
    featured: true,
  },
  {
    slug: "fatima-bello",
    name: "Fatima Bello",
    initials: "FB",
    title: "Business Analysis & Change Specialist",
    organization: "Business change practitioner",
    bio: "Fatima helps organisations translate ambiguous stakeholder needs into requirements, process improvements, and change plans that teams can actually adopt.",
    expertise: ["Requirements elicitation", "Process mapping", "Change impact", "Stakeholder alignment"],
    programmes: ["Business Analysis", "Change Management"],
    photoTone: "amber",
    featured: true,
  },
  {
    slug: "lucy-mensah",
    name: "Lucy Mensah",
    initials: "LM",
    title: "Data & BI Practice Lead",
    organization: "Analytics practitioner",
    bio: "Lucy turns operational data into decision-ready dashboards and teaches learners how to ask better business questions before touching a dataset.",
    expertise: ["SQL concepts", "BI dashboarding", "Data quality", "Insight storytelling"],
    programmes: ["Data Analysis"],
    photoTone: "violet",
    featured: true,
  },
  {
    slug: "tunde-adeyemi",
    name: "Tunde Adeyemi",
    initials: "TA",
    title: "Mentorship & Career Transition Coach",
    organization: "Industry mentor",
    bio: "Tunde supports learners through career transitions, portfolio reviews, interview preparation, and the first 90 days in a new role.",
    expertise: ["Career transition", "Portfolio review", "Interview coaching", "Workplace readiness"],
    programmes: ["Mentorship Programme"],
    photoTone: "rose",
    featured: true,
  },
];

const learningPathSeeds = [
  {
    slug: "business-data-analysis-pathway",
    title: "Business & Data Analysis Pathway",
    summary:
      "A progressive route for professionals who want to connect stakeholder discovery, requirements work, and analytical reporting.",
    audience: "Business analysts, operations teams, and data-curious professionals",
    duration: "16–32 Weeks",
    level: "Beginner → Intermediate",
    outcomes: [
      "Frame business problems accurately",
      "Elicit requirements and map processes",
      "Query and interpret datasets",
      "Present insights that influence decisions",
    ],
    competencies: ["Stakeholder discovery", "Process mapping", "SQL concepts", "BI storytelling"],
    stages: [
      { title: "Business Analysis Foundations", programmeSlug: "business-analysis", level: "Intermediate", note: "Frame business problems, map As-Is/To-Be processes, and define KPIs." },
      { title: "Data Analysis & BI Reporting", programmeSlug: "data-analysis", level: "Intermediate", note: "Build analytical capability and executive dashboards." },
    ],
    featured: true,
  },
  {
    slug: "product-leadership-change-pathway",
    title: "Product Leadership & Organisational Change Pathway",
    summary:
      "For professionals moving from delivery into product leadership and organisational change roles.",
    audience: "Product managers, programme leads, and transformation professionals",
    duration: "32–48 Weeks",
    level: "Intermediate → Advanced",
    outcomes: [
      "Lead discovery and prioritisation",
      "Manage launch and adoption",
      "Align stakeholders around change",
      "Measure outcomes and benefits",
    ],
    competencies: ["Product strategy", "Launch leadership", "Change management", "Benefits realisation"],
    stages: [
      { title: "Product Management", programmeSlug: "product-management", level: "Intermediate", note: "Customer discovery, roadmapping, and launch readiness." },
      { title: "Change Management", programmeSlug: "change-management", level: "Intermediate", note: "Adoption planning, communication, and resistance management." },
      { title: "Programme Management", programmeSlug: "programme-management", level: "Advanced", note: "Portfolio governance and executive alignment." },
    ],
    featured: true,
  },
  {
    slug: "project-delivery-leadership-pathway",
    title: "Project Delivery to Programme Leadership Pathway",
    summary:
      "A route for delivery professionals who want to move from managing projects to governing programmes.",
    audience: "Project managers, PMO professionals, and delivery leads",
    duration: "16–32 Weeks",
    level: "Intermediate → Advanced",
    outcomes: [
      "Run disciplined project delivery",
      "Manage RAID and dependencies",
      "Coordinate multiple workstreams",
      "Report strategically to executives",
    ],
    competencies: ["Planning", "RAID management", "Dependency governance", "Executive reporting"],
    stages: [
      { title: "Project Management", programmeSlug: "project-management", level: "Intermediate", note: "Planning, scope governance, and delivery rituals." },
      { title: "Programme Management", programmeSlug: "programme-management", level: "Advanced", note: "Portfolio governance and benefits realisation." },
    ],
    featured: true,
  },
];

const resourceSeeds = [
  {
    slug: "requirements-elicitation-checklist",
    title: "Requirements Elicitation Checklist",
    type: "Guide",
    category: "Business Analysis",
    excerpt: "A practical checklist for running discovery interviews and turning ambiguity into testable requirements.",
    content:
      "Use this checklist before, during, and after stakeholder interviews. Capture context, constraints, success measures, assumptions, and open questions. Convert findings into user stories with clear acceptance criteria and traceability back to the business problem.",
    featured: true,
  },
  {
    slug: "executive-dashboard-design-guide",
    title: "Executive Dashboard Design Guide",
    type: "Guide",
    category: "Data Analysis",
    excerpt: "Design decision-ready dashboards that answer leadership questions instead of displaying every available metric.",
    content:
      "Start with the decision the dashboard must support. Choose a small set of KPIs, define targets and thresholds, and remove decorative visuals that do not change action. Include data-quality notes and ownership for each metric.",
    featured: true,
  },
  {
    slug: "raid-register-template",
    title: "RAID Register Template Guide",
    type: "Template",
    category: "Project Management",
    excerpt: "Structure risks, assumptions, issues, and dependencies so delivery teams can act early.",
    content:
      "A RAID register should capture owner, likelihood, impact, mitigation, review date, and escalation path. Review it in every delivery meeting and connect high-priority items to the programme risk view.",
    featured: true,
  },
  {
    slug: "change-readiness-assessment",
    title: "Change Readiness Assessment",
    type: "Assessment",
    category: "Change Management",
    excerpt: "Assess stakeholder impact, communication needs, training gaps, and adoption risks before launch.",
    content:
      "Evaluate sponsorship, stakeholder awareness, capability gaps, workflow disruption, and resistance signals. Use the result to prioritise engagement activities and measure adoption after go-live.",
    featured: false,
  },
  {
    slug: "product-launch-readiness-webinar",
    title: "Product Launch Readiness Webinar",
    type: "Webinar",
    category: "Events",
    excerpt: "A recorded-style workshop on positioning, enablement, metrics, and post-launch learning.",
    content:
      "This session covers launch artefacts, stakeholder comms, support readiness, success metrics, and the first 30-day review rhythm for product teams.",
    featured: true,
  },
  {
    slug: "data-storytelling-for-leaders",
    title: "Data Storytelling for Leaders",
    type: "Article",
    category: "Insights",
    excerpt: "Turn analysis into a clear recommendation that executives can act on.",
    content:
      "Strong data storytelling starts with the decision, not the chart. Frame the question, show the evidence, explain the trade-off, and recommend the next action with an owner and date.",
    featured: false,
  },
];

const eventSeeds = [
  {
    title: "AI for Product Managers Masterclass",
    type: "Masterclass",
    dateLabel: "January 2027",
    location: "Online",
    description: "A focused live clinic on using AI responsibly across discovery, prioritisation, launch planning, and product measurement.",
    ctaLabel: "View masterclass",
    published: true,
  },
  {
    title: "Corporate Capability Workshop",
    type: "Corporate",
    dateLabel: "February 2027",
    location: "UK & Online",
    description: "A practical session for leadership teams exploring data, product, and delivery capability-building options.",
    ctaLabel: "Enquire",
    published: true,
  },
  {
    title: "Alumni Networking Evening",
    type: "Community",
    dateLabel: "March 2027",
    location: "Warrington & Online",
    description: "Connect with facilitators, alumni, and programme graduates to share career progress and workplace outcomes.",
    ctaLabel: "Join community",
    published: true,
  },
];

const testimonialSeeds = [
  {
    name: "Jessica Morgan",
    role: "Business Analyst",
    programme: "Business Analysis",
    quote:
      "The programme changed how I run discovery sessions. I left with a requirements pack I could actually use in my current role.",
    outcome: "Promoted to senior analyst six months after completion.",
    order: 1,
  },
  {
    name: "David Clarke",
    role: "Project Coordinator",
    programme: "Project Management",
    quote:
      "I finally understood RAID management as a decision tool rather than admin. The templates made my weekly reporting much clearer.",
    outcome: "Now leads delivery for a cross-functional digital team.",
    order: 2,
  },
  {
    name: "Amina Yusuf",
    role: "Data Analyst",
    programme: "Data Analysis",
    quote:
      "The dashboard clinic forced me to think about the business question first. My stakeholders stopped asking for more charts and started asking better questions.",
    outcome: "Built an executive KPI dashboard used across operations.",
    order: 3,
  },
  {
    name: "Tom Becker",
    role: "Product Owner",
    programme: "Product Management",
    quote:
      "The most useful part was the launch readiness checklist. It helped me coordinate product, design, and support without endless meetings.",
    outcome: "Led two product launches with clearer adoption metrics.",
    order: 4,
  },
  {
    name: "Ngozi Eze",
    role: "Operations Manager",
    programme: "Change Management",
    quote:
      "I underestimated how much resistance planning mattered. The stakeholder map and communication plan saved us during a difficult rollout.",
    outcome: "Completed a process transformation with 92% team adoption.",
    order: 5,
  },
  {
    name: "Samuel Reid",
    role: "Delivery Manager",
    programme: "Programme Management",
    quote:
      "The portfolio simulation was intense but realistic. I now run governance meetings with much more confidence.",
    outcome: "Moved into a programme leadership role.",
    order: 6,
  },
];

const successStorySeeds = [
  {
    name: "Jessica Morgan",
    role: "Business Analyst",
    programme: "Business Analysis",
    quote:
      "I joined with spreadsheet experience and limited stakeholder exposure. The structured clinics gave me language and artefacts I could use immediately.",
    outcome: "Promoted to senior analyst within six months.",
    challenge: "Needed to move from operational reporting into requirements-led delivery.",
    result: "Led a process redesign project and received formal recognition from her manager.",
  },
  {
    name: "Amina Yusuf",
    role: "Data Analyst",
    programme: "Data Analysis",
    quote:
      "I could write queries but struggled to explain what the numbers meant to leadership. The storytelling module changed that.",
    outcome: "Created a decision dashboard adopted by operations and finance.",
    challenge: "Dashboards were technically correct but rarely led to decisions.",
    result: "Reduced weekly reporting preparation time and improved forecast accuracy.",
  },
  {
    name: "Ngozi Eze",
    role: "Operations Manager",
    programme: "Change Management",
    quote:
      "The readiness assessment helped us identify managers who needed coaching before go-live rather than after complaints arrived.",
    outcome: "Achieved strong adoption across three business units.",
    challenge: "A major workflow change faced resistance from frontline teams.",
    result: "Completed rollout with minimal disruption and sustained adoption.",
  },
];

async function main() {
  for (const programme of programmeSeeds) {
    await prisma.programme.upsert({
      where: { slug: programme.slug },
      update: programme,
      create: { ...programme, objectives: [...programme.objectives], modules: [...programme.modules], skills: [...programme.skills], deliverables: [...programme.deliverables] },
    });
  }

  const facilitatorIds = new Map<string, string>();
  for (const facilitator of facilitatorSeeds) {
    const record = await prisma.facilitator.upsert({
      where: { slug: facilitator.slug },
      update: { ...facilitator, expertise: [...facilitator.expertise], programmes: [...facilitator.programmes] },
      create: { ...facilitator, expertise: [...facilitator.expertise], programmes: [...facilitator.programmes] },
    });
    facilitatorIds.set(facilitator.slug, record.id);
  }

  const programmeIds = new Map<string, string>();
  for (const programme of programmeSeeds) {
    const record = await prisma.programme.findUnique({ where: { slug: programme.slug } });
    if (record) programmeIds.set(programme.slug, record.id);
  }

  for (const programme of programmeSeeds) {
    const programmeId = programmeIds.get(programme.slug);
    if (!programmeId) continue;
    await prisma.courseModule.deleteMany({ where: { programmeId } });
    const moduleTitles = (Array.isArray(programme.modules) ? programme.modules : []) as string[];
    await prisma.courseModule.createMany({
      data: moduleTitles.map((title: string, index: number) => ({
        programmeId,
        title,
        summary: `Applied module ${index + 1} for ${programme.title}.`,
        content: `This module helps learners apply ${title.toLowerCase()} through facilitator-led practice, templates, and workplace deliverables.`,
        durationMinutes: 45 + index * 10,
        order: index,
        published: true,
      })),
    });
  }

  const masterclassSeeds = [
    {
      slug: "executive-bi-storytelling",
      title: "Executive BI Storytelling & Decision Dashboards",
      category: "Data Analysis",
      level: "Intermediate",
      summary: "Turn cluttered operational spreadsheets into clear executive decision dashboards.",
      description:
        "An intensive practical clinic on dashboard design, metric selection, visual hierarchy, and presenting insight to decision-makers.",
      facilitatorSlug: "lucy-mensah",
      programmeSlug: "data-analysis",
      dateLabel: "Next date pending confirmation",
      timeLabel: "18:00 – 20:30 GMT",
      duration: "2.5 Hours",
      format: "Live online workshop",
      priceLabel: "Official workshop fee pending confirmation",
      priceAmount: 0,
      imageUrl: "/images/programmes/data-analysis.svg",
      status: "open",
      featured: true,
    },
    {
      slug: "stakeholder-discovery-change-clinic",
      title: "High-Impact Stakeholder Discovery & Change Impact Clinic",
      category: "Business & Change",
      level: "Intermediate",
      summary: "Run structured discovery interviews and translate ambiguous requests into testable criteria.",
      description:
        "Practice stakeholder interviews, change impact mapping, and requirements framing with guided feedback from a facilitator.",
      facilitatorSlug: "fatima-bello",
      programmeSlug: "business-analysis",
      dateLabel: "Next date pending confirmation",
      timeLabel: "10:00 – 13:00 GMT",
      duration: "3 Hours",
      format: "Live online intensive",
      priceLabel: "Official workshop fee pending confirmation",
      priceAmount: 0,
      imageUrl: "/images/programmes/business-analysis.svg",
      status: "open",
      featured: true,
    },
    {
      slug: "outcome-roadmapping-prioritisation",
      title: "Outcome-Driven Product Roadmapping & Prioritisation",
      category: "Product Management",
      level: "Intermediate",
      summary: "Build roadmaps that connect customer problems, outcomes, and delivery trade-offs.",
      description:
        "A hands-on session for product managers and delivery leads on outcome framing, prioritisation models, and roadmap communication.",
      facilitatorSlug: "amara-okafor",
      programmeSlug: "product-management",
      dateLabel: "Next date pending confirmation",
      timeLabel: "17:00 – 19:30 GMT",
      duration: "2.5 Hours",
      format: "Live online workshop",
      priceLabel: "Official workshop fee pending confirmation",
      priceAmount: 0,
      imageUrl: "/images/programmes/product-management.svg",
      status: "open",
      featured: true,
    },
    {
      slug: "programme-dependencies-benefits",
      title: "Mastering Programme Dependencies & Benefits Realisation",
      category: "Project & Programme",
      level: "Advanced",
      summary: "Coordinate cross-workstream dependencies and track benefits from planning to realisation.",
      description:
        "An advanced clinic for programme leads on dependency mapping, benefits baselines, governance forums, and executive reporting.",
      facilitatorSlug: "daniel-whitfield",
      programmeSlug: "programme-management",
      dateLabel: "Next date pending confirmation",
      timeLabel: "09:30 – 12:30 GMT",
      duration: "3 Hours",
      format: "Live online intensive",
      priceLabel: "Official workshop fee pending confirmation",
      priceAmount: 0,
      imageUrl: "/images/programmes/programme-management.svg",
      status: "open",
      featured: true,
    },
  ];

  for (const masterclass of masterclassSeeds) {
    const { facilitatorSlug, programmeSlug, ...data } = masterclass;
    await prisma.masterclass.upsert({
      where: { slug: data.slug },
      update: {
        ...data,
        facilitatorId: facilitatorIds.get(facilitatorSlug) ?? null,
        programmeId: programmeIds.get(programmeSlug) ?? null,
      },
      create: {
        ...data,
        facilitatorId: facilitatorIds.get(facilitatorSlug) ?? null,
        programmeId: programmeIds.get(programmeSlug) ?? null,
      },
    });
  }

  for (const path of learningPathSeeds) {
    await prisma.learningPath.upsert({
      where: { slug: path.slug },
      update: { ...path, outcomes: [...path.outcomes], competencies: [...path.competencies], stages: path.stages },
      create: { ...path, outcomes: [...path.outcomes], competencies: [...path.competencies], stages: path.stages },
    });
  }

  for (const resource of resourceSeeds) {
    await prisma.resource.upsert({
      where: { slug: resource.slug },
      update: resource,
      create: resource,
    });
  }

  for (const [index, event] of eventSeeds.entries()) {
    const existing = await prisma.eventItem.findFirst({ where: { title: event.title } });
    if (existing) {
      await prisma.eventItem.update({ where: { id: existing.id }, data: event });
    } else {
      await prisma.eventItem.create({ data: { ...event, published: true } });
    }
    void index;
  }

  for (const testimonial of testimonialSeeds) {
    const name = testimonial.name;
    const record = await prisma.testimonial.findFirst({ where: { name, programme: testimonial.programme } });
    const data = { ...testimonial, initials: initials(name) };
    if (record) {
      await prisma.testimonial.update({ where: { id: record.id }, data });
    } else {
      await prisma.testimonial.create({ data });
    }
  }

  for (const story of successStorySeeds) {
    const record = await prisma.successStory.findFirst({ where: { name: story.name, programme: story.programme } });
    const data = { ...story, initials: initials(story.name) };
    if (record) {
      await prisma.successStory.update({ where: { id: record.id }, data });
    } else {
      await prisma.successStory.create({ data });
    }
  }

  await prisma.user.upsert({
    where: { email: "learner@mentorpartners.test" },
    update: { name: "Alex Learner", role: "learner", passwordHash: hashPassword("Learner123!") },
    create: { email: "learner@mentorpartners.test", name: "Alex Learner", role: "learner", passwordHash: hashPassword("Learner123!") },
  });

  await prisma.user.upsert({
    where: { email: "admin@mentorpartners.test" },
    update: { name: "Mentor Partners Admin", role: "admin", passwordHash: hashPassword("Admin123!") },
    create: { email: "admin@mentorpartners.test", name: "Mentor Partners Admin", role: "admin", passwordHash: hashPassword("Admin123!") },
  });

  const announcements = [
    { title: "January cohorts open for enrolment", body: "Product Management, Business Analysis, and Data Analysis have priority enrolment windows open." },
    { title: "New masterclass dates being confirmed", body: "Facilitators are reviewing schedules for January and February practitioner clinics." },
    { title: "LMS replay library updated", body: "Selected session recordings and templates are available inside the learner dashboard." },
  ];
  for (const announcement of announcements) {
    const existing = await prisma.announcement.findFirst({ where: { title: announcement.title } });
    if (!existing) await prisma.announcement.create({ data: announcement });
  }

  const assignments = [
    { title: "Discovery interview plan", programmeSlug: "business-analysis", programmeName: "Business Analysis", description: "Prepare a stakeholder interview guide and success criteria.", dueDate: "Week 2" },
    { title: "RAID register draft", programmeSlug: "project-management", programmeName: "Project Management", description: "Document risks, assumptions, issues, and dependencies for your project case.", dueDate: "Week 3" },
    { title: "Executive dashboard mock-up", programmeSlug: "data-analysis", programmeName: "Data Analysis", description: "Design a dashboard around one leadership decision.", dueDate: "Week 4" },
    { title: "Launch readiness checklist", programmeSlug: "product-management", programmeName: "Product Management", description: "Map launch dependencies across product, design, engineering, and support.", dueDate: "Week 5" },
  ];
  for (const assignment of assignments) {
    const programmeId = programmeIds.get(assignment.programmeSlug) ?? null;
    const data = {
      title: assignment.title,
      programmeName: assignment.programmeName,
      description: assignment.description,
      dueDate: assignment.dueDate,
      programmeId,
    };
    const existing = await prisma.assignment.findFirst({ where: { title: assignment.title, programmeName: assignment.programmeName } });
    if (existing) {
      await prisma.assignment.update({ where: { id: existing.id }, data });
    } else {
      await prisma.assignment.create({ data });
    }
  }

  const learner = await prisma.user.findUnique({ where: { email: "learner@mentorpartners.test" } });
  const productProgramme = await prisma.programme.findUnique({ where: { slug: "product-management" } });
  if (learner && productProgramme) {
    const enrollment = await prisma.enrollment.upsert({
      where: { reference: "MP-DEMO-001" },
      update: { status: "active", userId: learner.id, programmeId: productProgramme.id },
      create: {
        reference: "MP-DEMO-001",
        kind: "programme",
        programmeId: productProgramme.id,
        userId: learner.id,
        learnerName: learner.name,
        email: learner.email,
        phone: "+44 7700 000000",
        cohort: "January 2027",
        amount: 0,
        currency: "GBP",
        status: "active",
      },
    });

    await prisma.payment.upsert({
      where: { reference: "PAY-DEMO-001" },
      update: { status: "paid", enrollmentId: enrollment.id },
      create: { reference: "PAY-DEMO-001", enrollmentId: enrollment.id, amount: 0, currency: "GBP", method: "invoice", status: "paid" },
    });

    await prisma.progress.upsert({
      where: { id: `${enrollment.id}-progress` },
      update: {},
      create: { id: `${enrollment.id}-progress`, userId: learner.id, enrollmentId: enrollment.id, completedModules: 3, totalModules: 5, score: 86 },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
