import {
  Competency,
  SkillGroup,
  Project,
  TimelineEntry,
  Certification,
  Publication,
} from "./types";

export const profile = {
  name: "Alok",
  headline: "Civil Engineering Undergraduate",
  institution: "Delhi Technological University",
  subheading:
    "Focused on structural engineering, underground infrastructure, computational methods and sustainable construction — building toward a career in research-driven civil engineering.",
  location: "New Delhi, India",
  email: "alok.civileng@example.com",
  linkedin: "https://linkedin.com/in/alok-civileng",
  github: "https://github.com/alok-civileng",
};

export const about = {
  paragraphs: [
    "I am a Civil Engineering undergraduate at Delhi Technological University, working at the intersection of structural design, underground infrastructure and computational engineering. My interest lies in applying rigorous analysis and modern computational tools to the design of resilient, sustainable civil infrastructure.",
    "Alongside my core engineering coursework, I am pursuing a Psychology Honours degree through IGNOU, which has sharpened how I approach research methodology, statistical reasoning and collaborative problem-solving — skills I bring directly into engineering research and site work.",
    "I completed a structural engineering internship with the Central Public Works Department (CPWD), where I worked on drawing review, site supervision and quantity documentation for public infrastructure projects. That experience confirmed my interest in large-scale, publicly significant engineering work — the kind undertaken at CERN.",
  ],
  interests: [
    "Structural Engineering",
    "Tunnel Engineering",
    "Infrastructure Design",
    "Programming for Engineering",
  ],
};

export const timeline: TimelineEntry[] = [
  {
    year: "2022",
    title: "Commenced B.Tech, Civil Engineering",
    place: "Delhi Technological University",
    description: "Began undergraduate study with a focus on structural and geotechnical fundamentals.",
  },
  {
    year: "2023",
    title: "Enrolled in Psychology Honours",
    place: "IGNOU",
    description: "Added a parallel degree to strengthen research methodology and statistical analysis skills.",
  },
  {
    year: "2024",
    title: "Structural Engineering Internship",
    place: "CPWD",
    description: "Worked on site supervision, drawing verification and documentation for public works projects.",
  },
  {
    year: "2025",
    title: "Independent Research Projects",
    place: "DTU",
    description: "Developed computational tools for structural analysis, crack detection and infrastructure monitoring.",
  },
  {
    year: "2026",
    title: "CERN Technical Studentship — Application",
    place: "CERN, Geneva",
    description: "Applying to contribute to civil and structural engineering work supporting CERN's infrastructure.",
  },
];

export const competencies: Competency[] = [
  { title: "Structural Engineering", description: "Analysis and design of RCC and steel structural systems under static and dynamic loading." },
  { title: "Geotechnical Engineering", description: "Soil behaviour, foundation design and ground investigation for infrastructure projects." },
  { title: "Tunnel Engineering", description: "Underground excavation methods, support systems and structural behaviour in tunnelling." },
  { title: "Surveying", description: "Total station and levelling techniques for accurate site and topographic data." },
  { title: "Construction Management", description: "Planning, scheduling and resource coordination across the project lifecycle." },
  { title: "Infrastructure Planning", description: "Long-term planning of transportation, water and public infrastructure systems." },
  { title: "BIM", description: "Building Information Modelling for coordinated, data-rich design documentation." },
  { title: "Project Planning", description: "Sequencing, critical path analysis and resource-loaded scheduling." },
  { title: "Engineering Documentation", description: "Precise technical drawings, specifications and reporting." },
  { title: "Python for Engineering", description: "Custom computational tools for structural and data analysis workflows." },
  { title: "Data Analysis", description: "Statistical processing of survey, monitoring and experimental data." },
  { title: "Technical Research", description: "Literature review, methodology design and applied research documentation." },
];

export const skills: SkillGroup[] = [
  {
    group: "Engineering",
    items: [
      { name: "Structural Analysis", level: 85 },
      { name: "Steel Structures", level: 75 },
      { name: "RCC Design", level: 82 },
      { name: "Transportation Engineering", level: 68 },
      { name: "Water Resources", level: 65 },
      { name: "Soil Mechanics", level: 78 },
      { name: "Surveying", level: 80 },
      { name: "Tunnel Engineering", level: 72 },
      { name: "Construction Management", level: 70 },
    ],
  },
  {
    group: "Software",
    items: [
      { name: "AutoCAD", level: 88 },
      { name: "Revit", level: 74 },
      { name: "STAAD.Pro", level: 80 },
      { name: "ETABS", level: 76 },
      { name: "Primavera P6", level: 65 },
      { name: "Civil 3D", level: 70 },
      { name: "Excel", level: 90 },
      { name: "Power BI", level: 68 },
    ],
  },
  {
    group: "Programming",
    items: [
      { name: "Python", level: 84 },
      { name: "NumPy", level: 78 },
      { name: "Pandas", level: 80 },
      { name: "Git", level: 72 },
      { name: "MATLAB", level: 66 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "underground-tunnel-structural-analysis",
    title: "Underground Tunnel Structural Analysis",
    category: "Structural / Tunnel Engineering",
    overview: "Structural evaluation of a shallow-depth tunnel cross-section under varying overburden and surcharge loads.",
    problem: "Existing design guidance did not account for site-specific soil-structure interaction at the proposed depth.",
    approach: "Built a finite-element model of the lining, calibrated soil parameters against field data, and ran load-case comparisons.",
    technologies: ["STAAD.Pro", "AutoCAD", "Python"],
    outcome: "Identified a 12% reduction in required lining thickness versus the conservative baseline design.",
    github: "https://github.com/alok-civileng/tunnel-structural-analysis",
    caseStudyAvailable: true,
  },
  {
    slug: "rcc-beam-design-calculator",
    title: "RCC Beam Design Calculator",
    category: "Computational Engineering",
    overview: "A Python tool that automates limit-state design checks for reinforced concrete beams per IS 456.",
    problem: "Manual RCC design checks are repetitive and error-prone across multiple load combinations.",
    approach: "Implemented flexure, shear and deflection checks as a modular Python library with a simple input interface.",
    technologies: ["Python", "NumPy", "Pandas"],
    outcome: "Cut design-check turnaround time by roughly 70% for routine beam sizing tasks.",
    github: "https://github.com/alok-civileng/rcc-beam-calculator",
    caseStudyAvailable: true,
  },
  {
    slug: "construction-planning-dashboard",
    title: "Construction Planning Dashboard",
    category: "Construction Management",
    overview: "A Power BI dashboard tracking schedule variance and resource allocation for a simulated site programme.",
    problem: "Project stakeholders lacked a consolidated, real-time view of schedule and cost performance.",
    approach: "Modelled a Primavera P6 schedule, exported progress data, and built interactive Power BI reporting views.",
    technologies: ["Primavera P6", "Power BI", "Excel"],
    outcome: "Delivered a reusable dashboard template adopted for two subsequent coursework projects.",
    caseStudyAvailable: true,
  },
  {
    slug: "ai-based-crack-detection",
    title: "AI-Based Crack Detection",
    category: "Computational Engineering",
    overview: "An image-based crack detection pipeline for concrete surface inspection.",
    problem: "Manual visual inspection of concrete surfaces is slow and inconsistent across inspectors.",
    approach: "Trained a lightweight image classification model on labelled surface-crack image sets and evaluated detection accuracy.",
    technologies: ["Python", "NumPy", "Pandas"],
    outcome: "Achieved reliable crack flagging suitable as a first-pass triage tool ahead of manual inspection.",
    github: "https://github.com/alok-civileng/crack-detection",
    caseStudyAvailable: true,
  },
  {
    slug: "smart-infrastructure-monitoring",
    title: "Smart Infrastructure Monitoring",
    category: "Infrastructure / Data Systems",
    overview: "A conceptual sensor-data framework for continuous structural health monitoring of bridge assets.",
    problem: "Periodic manual inspection misses gradual degradation between inspection cycles.",
    approach: "Designed a sensor layout and data pipeline concept, with Python scripts to process simulated strain and vibration data.",
    technologies: ["Python", "Pandas", "Excel"],
    outcome: "Produced a monitoring framework proposal presented as part of a departmental research seminar.",
    caseStudyAvailable: true,
  },
  {
    slug: "campus-traffic-analysis",
    title: "Campus Traffic Analysis",
    category: "Transportation Engineering",
    overview: "Traffic volume and level-of-service study of key intersections around the DTU campus.",
    problem: "Recurring congestion at campus access points lacked a data-backed explanation.",
    approach: "Collected turning-movement counts, processed data in Python, and applied HCM-based level-of-service analysis.",
    technologies: ["Python", "Excel", "AutoCAD"],
    outcome: "Recommended signal-timing adjustments projected to reduce peak-hour delay at the primary junction.",
    github: "https://github.com/alok-civileng/campus-traffic-analysis",
    caseStudyAvailable: true,
  },
  {
    slug: "sustainable-building-design",
    title: "Sustainable Building Design",
    category: "Sustainable Construction",
    overview: "Design proposal for a low-carbon academic building incorporating passive cooling and material efficiency.",
    problem: "Conventional design briefs rarely quantify embodied carbon at the concept stage.",
    approach: "Modelled the structure in Revit, ran daylight and thermal comfort studies, and estimated embodied carbon by material.",
    technologies: ["Revit", "AutoCAD", "Excel"],
    outcome: "Proposed design reduced estimated embodied carbon by 18% versus a conventional RCC baseline.",
    caseStudyAvailable: true,
  },
  {
    slug: "survey-data-processing",
    title: "Survey Data Processing",
    category: "Surveying",
    overview: "Automated processing pipeline converting raw total-station survey data into contour and levels output.",
    problem: "Manual reduction of total-station field data was slow and inconsistent across survey teams.",
    approach: "Built a Python script to parse raw field data, apply corrections, and generate contour-ready datasets.",
    technologies: ["Python", "Civil 3D", "Excel"],
    outcome: "Reduced survey data processing time from a full day to under an hour per site.",
    github: "https://github.com/alok-civileng/survey-data-processing",
    caseStudyAvailable: true,
  },
  {
    slug: "stormwater-drainage-design",
    title: "Stormwater Drainage Design",
    category: "Water Resources",
    overview: "Storm drainage network design for a campus precinct using rational-method peak flow estimation.",
    problem: "Existing drainage infrastructure was undersized for revised rainfall intensity data.",
    approach: "Calculated catchment runoff, sized pipe network in Civil 3D, and validated against updated IDF curves.",
    technologies: ["Civil 3D", "Excel", "AutoCAD"],
    outcome: "Proposed network sizing accommodated a 25-year design storm with adequate freeboard.",
    caseStudyAvailable: true,
  },
  {
    slug: "bridge-structural-analysis",
    title: "Bridge Structural Analysis",
    category: "Structural Engineering",
    overview: "Load-rating analysis of a simply supported RCC girder bridge under IRC loading.",
    problem: "The bridge required a current load rating ahead of a planned capacity review.",
    approach: "Modelled the superstructure in STAAD.Pro and applied IRC Class A and 70R loading combinations.",
    technologies: ["STAAD.Pro", "AutoCAD", "Excel"],
    outcome: "Confirmed adequate rating for Class A loading with a documented restriction for 70R loading.",
    github: "https://github.com/alok-civileng/bridge-load-rating",
    caseStudyAvailable: true,
  },
  {
    slug: "construction-safety-risk-assessment",
    title: "Construction Safety Risk Assessment",
    category: "Construction Management",
    overview: "A structured risk register and mitigation framework for a mid-rise building construction programme.",
    problem: "Site risk documentation was inconsistent across trade packages.",
    approach: "Developed a standardised risk-scoring matrix and mapped mitigation measures to each identified hazard.",
    technologies: ["Excel", "Primavera P6"],
    outcome: "Framework adopted as a template for coursework-based site safety planning exercises.",
    caseStudyAvailable: true,
  },
  {
    slug: "bim-building-model",
    title: "BIM Building Model",
    category: "BIM",
    overview: "A coordinated architectural-structural BIM model for a multi-storey academic building.",
    problem: "Design coordination between structural and architectural drawings was previously manual and error-prone.",
    approach: "Developed a shared Revit model with clash detection across structural and architectural disciplines.",
    technologies: ["Revit", "AutoCAD"],
    outcome: "Resolved 30+ design clashes prior to documentation, ahead of traditional drawing-based coordination.",
    caseStudyAvailable: true,
  },
];

export const internship = {
  organisation: "Central Public Works Department (CPWD)",
  role: "Civil Engineering Intern",
  timeline: "May 2024 — July 2024",
  responsibilities: [
    "Reviewed structural and architectural drawings for ongoing public works projects.",
    "Assisted site engineers with quantity take-offs and material verification.",
    "Supported site supervision during RCC pour and formwork inspection stages.",
    "Prepared daily progress documentation and site condition reports.",
  ],
  achievements: [
    "Identified a drawing discrepancy in reinforcement detailing, flagged and corrected before execution.",
    "Contributed to a streamlined daily reporting format adopted by the site team.",
  ],
};

export const education = [
  {
    institution: "Delhi Technological University",
    degree: "B.Tech, Civil Engineering",
    coursework: [
      "Structural Analysis",
      "Design of RCC Structures",
      "Geotechnical Engineering",
      "Surveying & Geomatics",
      "Transportation Engineering",
      "Construction Technology & Management",
    ],
  },
  {
    institution: "IGNOU",
    degree: "Psychology Honours",
    coursework: ["Research Methodology", "Statistics for Behavioural Research", "Cognitive Psychology"],
  },
];

export const researchInterests = [
  "Structural Engineering",
  "Underground Structures",
  "Infrastructure Asset Management",
  "Computational Civil Engineering",
  "Digital Construction",
  "Smart Infrastructure",
];

export const certifications: Certification[] = [
  { name: "AutoCAD", issuer: "Autodesk" },
  { name: "Python for Engineers", issuer: "Coursera" },
  { name: "Advanced Excel", issuer: "Microsoft" },
  { name: "Revit Fundamentals", issuer: "Autodesk" },
  { name: "Primavera P6", issuer: "Oracle" },
  { name: "ETABS Structural Design", issuer: "CSI" },
];

export const publications: Publication[] = [
  {
    title: "Soil-Structure Interaction Effects in Shallow Urban Tunnels",
    status: "In Progress",
    summary: "Investigating the influence of overburden variation on lining stress distribution.",
  },
  {
    title: "A Lightweight Computational Framework for RCC Design Checks",
    status: "Draft",
    summary: "Documenting the methodology behind an open Python-based RCC design tool.",
  },
  {
    title: "Data-Driven Structural Health Monitoring for Campus Infrastructure",
    status: "Planned",
    summary: "Proposed study on low-cost sensor networks for continuous asset monitoring.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Competencies", href: "#competencies" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "Certifications", href: "#certifications" },
  { label: "Publications", href: "#publications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
