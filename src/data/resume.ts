import type { ResumeData } from '../types/resume';
import profilePhotoUrl from '../assets/leandro-profile.jpg';

export const resumeData: ResumeData = {
  profile: {
    specCode: 'DOC // CAREER-BLUEPRINT v2.0',
    name: 'Leandro Augusto de Oliveira Araujo',
    shortName: 'LEANDRO ARAUJO',
    headline: 'Systems & Business Analyst • Senior Java & Web Engineer',
    subheadline: '15+ Years Bridging Business Analysis & Software Engineering -> U.S. Business/Systems Analyst & Forward Deployed Engineer',
    location: 'Riverview (Tampa Bay), FL',
    workAuthorization: 'Authorized to work in the U.S. without sponsorship',
    languages: 'Bilingual English–Portuguese',
    yearsExperience: '15+ Years',
    summary:
      'Bilingual systems analyst and software engineer with 15+ years across government tax authorities, digital banking, and enterprise platforms. Proven track record translating complex regulatory and business rules into scalable software—from high-traffic Java/Spring Boot microservices and Angular portals to legacy JSP/Servlet, C#, and PHP modernization. Seeking a long-term U.S. role as a Business/Systems Analyst or Forward Deployed Engineer.',
    photoUrl: profilePhotoUrl,
    photoAlt: 'Portrait of Leandro Augusto de Oliveira Araujo',
    contacts: [
      {
        label: 'Email',
        value: 'leandroa_oliveira@hotmail.com',
        href: 'mailto:leandroa_oliveira@hotmail.com'
      },
      {
        label: 'Phone',
        value: '(813) 278-3341',
        href: 'tel:+18132783341'
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/leandro--araujo',
        href: 'https://www.linkedin.com/in/leandro--araujo',
        external: true
      },
      {
        label: 'Location',
        value: 'Riverview (Tampa Bay), FL',
        href: '#contact'
      }
    ],
    education: {
      degree: "Bachelor's Degree in Computer Science",
      institution: 'Universidade Católica de Pernambuco (UNICAP)',
      location: 'Brazil',
      year: '2011'
    }
  },

  metrics: [
    {
      code: 'KPI-01',
      value: '27,000+',
      label: 'Daily Portal Users',
      context: 'High-traffic SEFAZ-PE government taxpayer platform'
    },
    {
      code: 'KPI-02',
      value: 'R$24B (~$4.5B)',
      label: 'Credit Portfolio Supported',
      context: 'Digital-bank microservices & data models at Inter&Co'
    },
    {
      code: 'KPI-03',
      value: '80% Faster',
      label: 'Payment Execution (~5m -> 60s)',
      context: 'Workflow & SQL/JVM tuning cutting in-person visits by 40%'
    },
    {
      code: 'KPI-04',
      value: '~R$500M',
      label: 'Tax Recovery Revenue',
      context: 'Special Tax Credit Recovery programs (SEFAZ-PE, 2016)'
    }
  ],

  milestones: [
    {
      id: 'node-01-unisys',
      code: 'NODE-01',
      phase: 'past',
      tracks: ['analyst', 'development'],
      period: 'Oct 2010 – Jul 2015',
      role: 'Systems Analyst (2013–2015) / Software Developer (2010–2013)',
      analystPerspectiveTitle: 'Systems Analyst (Promoted from Developer)',
      developmentPerspectiveTitle: 'Java Software Developer -> Systems Analyst',
      organization: 'Unisys',
      location: 'Brazil',
      summary:
        'Started as a Java web developer building government tax systems and earned promotion to Systems Analyst in 2013, leading IBM DB2 data modeling and stakeholder requirements gathering.',
      analystHighlights: [
        'Gathered and structured requirements directly with government stakeholders using IBM Rational Requirements Composer.',
        'Led IBM DB2 data modeling and analysis activities to support business reporting and operational workflows.',
        'Proposed system enhancements improving usability, performance, and alignment with public-sector tax processes.'
      ],
      engineeringHighlights: [
        'Engineered and sustained Java-based web tax systems used by government bodies and taxpayers in Pernambuco state.',
        'Built web modules using Java 6/7, JSP, Servlets, XML, and SOAP services on IBM WebSphere and IBM RAD.',
        'Developed operational reporting outputs with Jasper Reports and tuned IBM DB2 queries.'
      ],
      architectureNotes:
        'Established the core dual-skill foundation: connecting relational data modeling (IBM DB2) and formal requirements engineering directly to J2EE web architecture.',
      techStack: ['Java 6/7', 'JSP', 'Servlets', 'XML', 'SOAP', 'IBM DB2', 'WebSphere', 'IBM RAD', 'Jasper Reports'],
      artifacts: ['IBM Rational Requirements', 'IBM DB2 ER Models', 'SOAP Contracts', 'Jasper Reports']
    },
    {
      id: 'node-02-policentro',
      code: 'NODE-02',
      phase: 'past',
      tracks: ['analyst', 'development'],
      period: 'Aug 2015 – Jun 2019',
      role: 'Systems Analyst — E-Fisco Tax Platform',
      analystPerspectiveTitle: 'Systems Analyst (Fiscal Business & Technical Liaison)',
      developmentPerspectiveTitle: 'Systems Analyst / Java Performance & Backend Engineer',
      organization: 'Policentro (for SEFAZ-PE)',
      location: 'Brazil',
      impactMetric: '80% faster payments (~5m -> 60s) • 40% fewer in-person visits • ~R$500M revenue',
      summary:
        'Served as the key bridge between fiscal business units and engineering teams on the E-Fisco state tax platform, redesigning critical workflows and optimizing runtime bottlenecks.',
      analystHighlights: [
        'Translated complex fiscal legislation and tax rules into validated system specifications on the E-Fisco platform.',
        'Redesigned online tax payment workflows, contributing to a 40% reduction in in-person taxpayer service visits.',
        'Supported Special Tax Credit Recovery programs generating approximately R$500M in revenue (2016) with end-to-end compliance traceability.'
      ],
      engineeringHighlights: [
        'Cut online payment execution time by 80% (from ~5 minutes to ~60 seconds) through CPU, memory, scaling, and SQL query optimization.',
        'Implemented and tested fiscal use cases in Java 7, JSP, Servlets, HTML/CSS on WebSphere 8 and IBM DB2.',
        'Validated production deployments and optimized backend transaction flows for high-volume fiscal deadlines.'
      ],
      architectureNotes:
        'Demonstrated how business-process redesign paired with JVM and SQL bottleneck profiling produces measurable civic and financial impact.',
      techStack: ['Java 7', 'JSP', 'Servlets', 'HTML/CSS', 'IBM RAD', 'WebSphere 8', 'IBM DB2'],
      artifacts: ['Fiscal Business Rules', 'Workflow Redesign Specs', 'SQL Tuning Benchmarks', 'UAT Test Cases']
    },
    {
      id: 'node-03-datainfo',
      code: 'NODE-03',
      phase: 'past',
      tracks: ['analyst', 'development'],
      period: 'Jun 2019 – Jan 2020',
      role: 'Senior Systems Analyst',
      analystPerspectiveTitle: 'Senior Systems Analyst (Solution Design)',
      developmentPerspectiveTitle: 'Senior Systems Analyst / Enterprise Java Developer',
      organization: 'Datainfo (IT Solutions)',
      location: 'Brazil',
      summary:
        'Owned end-to-end requirements analysis and modular Java web implementation for enterprise enhancements, applying classic object-oriented design patterns and SOAP/REST integrations.',
      analystHighlights: [
        'Analyzed business needs and translated enhancement requests into scalable, maintainable technical specifications.',
        'Contributed to solution design reviews aligning system architecture with evolving operational workflows.'
      ],
      engineeringHighlights: [
        'Developed modular backend Java 7 services paired with JSP, Servlets, JavaScript, and jQuery front ends.',
        'Built enterprise SOAP and REST integrations applying Singleton, Builder, Factory, DAO, and Facade design patterns on JBoss & IBM DB2.'
      ],
      architectureNotes:
        'Formalized reusable integration patterns (DAO, Facade, Factory) and clean separation between web presentation (JSP/Servlets) and enterprise service layers.',
      techStack: ['Java 7', 'JSP', 'Servlets', 'JavaScript', 'jQuery', 'SOAP', 'REST', 'JBoss', 'IBM DB2'],
      artifacts: ['Solution Design Specs', 'SOAP/REST Integrations', 'GoF Pattern Modules']
    },
    {
      id: 'node-04-samsung',
      code: 'NODE-04',
      phase: 'past',
      tracks: ['development'],
      period: 'Jan 2020 – Jan 2021',
      role: 'Software Engineer — Samsung Global R&D Collaboration',
      developmentPerspectiveTitle: 'Software Engineer (C#/UWP & Android/PHP)',
      organization: 'UFPE — Samsung Project',
      location: 'Brazil (with HQ in South Korea)',
      impactMetric: '250+ test users on wearable health mobile platform',
      summary:
        'Expanded multi-stack engineering breadth across desktop C#/UWP and mobile/backend Android Java + PHP in direct collaboration with Samsung headquarters teams in South Korea.',
      analystHighlights: [
        'Collaborated across international R&D stakeholders in South Korea and Brazil to align feature requirements and usability testing.'
      ],
      engineeringHighlights: [
        'Developed and enhanced photo/image editor features for Samsung Gallery (PC/laptop) using C# and UWP.',
        'Built a mobile health application (Android Java + PHP backend + PostgreSQL) tested by 250+ users, estimating health metrics from smartwatch data.'
      ],
      architectureNotes:
        'Proved cross-ecosystem versatility—delivering desktop client engineering in C#/UWP alongside mobile-to-PHP API integration backed by PostgreSQL.',
      techStack: ['C#', 'UWP', 'Android Java', 'PHP', 'PostgreSQL'],
      artifacts: ['Samsung Gallery C#/UWP Modules', 'Wearable Data API (PHP)', '250-User Field Trial']
    },
    {
      id: 'node-05-interco',
      code: 'NODE-05',
      phase: 'past',
      tracks: ['analyst', 'development'],
      period: 'Mar 2021 – Nov 2022',
      role: 'Business Analyst / Senior Software Engineer',
      analystPerspectiveTitle: 'Business Analyst / Software Engineer (Digital Banking)',
      developmentPerspectiveTitle: 'Senior Software Engineer (Java Microservices & Cloud)',
      organization: 'Inter&Co (Digital Bank / Fintech)',
      location: 'Brazil',
      impactMetric: 'R$24B (~$4.5B USD) loan & credit portfolio supported',
      summary:
        'Bridged fintech business teams and cloud-native engineering to deliver auditable data models and scalable Java/Spring Boot microservices supporting a R$24B credit portfolio.',
      analystHighlights: [
        'Partnered with credit and risk teams to define solutions, business rules, and acceptance criteria for a R$24B (~$4.5B USD) portfolio.',
        'Designed and validated relational data models converting unstructured Excel workflows into structured, auditable databases.',
        'Supported user adoption through documentation, training, and cross-functional stakeholder alignment.'
      ],
      engineeringHighlights: [
        'Engineered high-availability Java 11/17 and Spring Boot microservices deployed with Docker and Kubernetes on AWS (S3, EC2).',
        'Optimized PostgreSQL and SQL Server schemas, enforced TDD with JUnit & Mockito, and improved incident response with New Relic.'
      ],
      architectureNotes:
        'Transitioned manual spreadsheet processes into event-ready, auditable microservices with strict API contracts and automated observability.',
      techStack: ['Java 11/17', 'Spring Boot', 'AWS (S3, EC2)', 'Kubernetes', 'Docker', 'PostgreSQL', 'SQL Server', 'New Relic', 'JUnit', 'Mockito'],
      artifacts: ['API Contracts', 'Auditable Credit Data Models', 'Spring Boot Microservices', 'Acceptance Criteria']
    },
    {
      id: 'node-06-sefaz-current',
      code: 'NODE-06',
      phase: 'current',
      tracks: ['analyst', 'development'],
      period: 'Jan 2023 – Present',
      role: 'Senior Systems Analyst / Software Engineer',
      analystPerspectiveTitle: 'Senior Systems Analyst — Digisystem (for SEFAZ-PE)',
      developmentPerspectiveTitle: 'Systems Analyst / Software Engineer — SEFAZ-PE via Digisystem',
      organization: 'SEFAZ-PE (via G4F -> Datainfo -> Digisystem)',
      location: 'Remote from Florida, USA',
      impactMetric: '27,000+ daily active users • Continuous project tenure since Jan 2023',
      summary:
        'Serving remotely from Florida on a continuous state tax portal engagement (employer transitions: G4F 2023–2025, Datainfo 2025–2026, Digisystem 2026–Present), leading both systems analysis and legacy-to-microservices modernization.',
      analystHighlights: [
        'Act as primary liaison between business stakeholders and technical squads for a government portal serving 27,000+ daily users.',
        'Translate complex regulatory and operational mandates into functional specifications, data-flow analyses, and API integration plans.',
        'Perform solution reviews and quality assessments for maintainability, performance, and architectural standards.'
      ],
      engineeringHighlights: [
        'Design and build RESTful APIs with Java 17+ and Spring Boot while modernizing monolithic EJB/JSP/Servlet systems into modular microservices.',
        'Deliver full-SDLC features spanning Angular front ends, MySQL persistence, Docker containers, Argo CI/CD, and Grafana observability.'
      ],
      architectureNotes:
        'Operating as a de facto Solution Bridge: decomposing legacy J2EE monoliths (EJB/JSP/Servlets) incrementally into Spring Boot + Angular capabilities without disrupting 27k+ daily users.',
      techStack: ['Java 8 and 17+', 'Spring Boot', 'Angular', 'EJB', 'JSP', 'Servlets', 'Docker', 'MySQL', 'Grafana', 'Argo'],
      artifacts: ['Functional & Tech Specs', 'Strangler-Pattern Microservices', 'Grafana Dashboards', 'CI/CD Code Reviews']
    },
    {
      id: 'node-07-us-bsa-fde',
      code: 'GOAL-01',
      phase: 'future',
      tracks: ['architecture', 'analyst', 'development'],
      period: '2026 – 2027 Target',
      role: 'Business / Systems Analyst or Forward Deployed Engineer (U.S.)',
      organization: 'Future Career Goal — Near-Term U.S. Horizon',
      location: 'Tampa Bay, FL / Remote U.S.',
      impactMetric: 'Target: Establish Long-Term U.S. Track Record Across Business & Engineering',
      summary:
        'Establish a long-term U.S. role as a Business/Systems Analyst or Forward Deployed Engineer—partnering directly with U.S. stakeholders to translate operational needs into working Java, Spring Boot, Angular, C#, and SQL solutions.',
      analystHighlights: [
        'Lead U.S. stakeholder discovery, requirements elicitation, process mapping, and functional specifications for enterprise and fintech teams.',
        'Bridge business domain experts and engineering squads with clear user stories, acceptance criteria, data reconciliation, and UAT leadership.'
      ],
      engineeringHighlights: [
        'Deliver rapid client-facing integrations, REST APIs, and full-stack modules using Java, Spring Boot, Angular, C#, PHP, and relational databases.',
        'Modernize legacy web workflows (JSP/Servlets/EJB) and troubleshoot production bottlenecks using Grafana, New Relic, and Docker.'
      ],
      architectureNotes:
        'Directly aligns with 15+ years of proven hybrid execution—from SEFAZ-PE fiscal modernization and Inter&Co banking data models to client-facing engineering.',
      techStack: ['Java / Spring Boot', 'Angular', 'C# / PHP', 'REST & SOAP APIs', 'PostgreSQL / DB2 / SQL Server', 'AWS & Docker', 'Jira / Confluence'],
      artifacts: ['BRDs & Functional Specs', 'API Integration Contracts', 'UAT Plans & Runbooks']
    },
    {
      id: 'node-08-lead-bsa-fde',
      code: 'GOAL-02',
      phase: 'future',
      tracks: ['architecture'],
      period: '2028+ Target',
      role: 'Senior / Lead Forward Deployed Engineer & Systems Strategist',
      organization: 'Future Career Goal — U.S. Growth Horizon',
      location: 'United States',
      impactMetric: 'Target: End-to-End Client Delivery & Cross-Domain Leadership',
      summary:
        'Grow within a U.S. organization as a go-to senior hybrid specialist—owning complex client deployments, system integrations, and cross-functional technical-business alignment.',
      analystHighlights: [
        'Own multi-system requirements strategy, regulatory compliance mapping, and measurable business-impact validation.',
        'Partner with product and leadership teams to shape roadmaps grounded in real customer workflows and data quality.'
      ],
      engineeringHighlights: [
        'Lead production deployments across cloud-native Java/Spring Boot, Angular, AWS/Kubernetes, and relational SQL platforms.',
        'Mentor analysts and engineers in translating ambiguous business problems into reliable, observable software.'
      ],
      architectureNotes:
        'Natural progression uniting hands-on JSP/Servlet/PHP/C# delivery and Systems/Business Analysis into senior U.S. customer-facing engineering leadership.',
      techStack: ['Java 17 & Spring Boot', 'Angular', 'AWS & Kubernetes', 'Event-Driven Integrations', 'Grafana & New Relic', 'Data Governance'],
      artifacts: ['Client Integration Blueprints', 'Process & Data Models', 'Production Readiness Reviews']
    }
  ],

  capabilities: [
    {
      code: 'CAP-01',
      title: 'Business & Systems Analysis',
      track: 'analyst',
      description: 'Translating regulatory rules, stakeholder needs, and complex workflows into clear, testable specifications.',
      items: [
        'Requirements Elicitation & BRDs',
        'Business Process Analysis (BPMN)',
        'Stakeholder Facilitation',
        'Functional & Technical Specs',
        'User Stories & Acceptance Criteria',
        'UAT Support & User Training',
        'Risk & Impact Analysis',
        'IBM Rational Requirements Composer',
        'Agile / Scrum (Jira, Confluence)'
      ]
    },
    {
      code: 'CAP-02',
      title: 'Backend & Enterprise Web',
      track: 'development',
      description: '15+ years building and modernizing mission-critical enterprise and government web platforms.',
      items: [
        'Java (6 / 7 / 8 / 11 / 17)',
        'Spring Boot & Microservices',
        'JSP & Servlets',
        'J2EE / EJB',
        'C# & UWP',
        'PHP',
        'RESTful APIs & SOAP / XML',
        'Design Patterns (DAO, Facade, Factory)',
        'TDD (JUnit, Mockito)'
      ]
    },
    {
      code: 'CAP-03',
      title: 'Frontend, Data & Reporting',
      track: 'development',
      description: 'Responsive web interfaces paired with relational data modeling, reconciliation, and SQL optimization.',
      items: [
        'Angular & TypeScript',
        'JavaScript & jQuery',
        'HTML5 / CSS3',
        'IBM DB2',
        'PostgreSQL',
        'MySQL & SQL Server',
        'Data Modeling & Reconciliation',
        'Jasper Reports',
        'Power BI Familiarity'
      ]
    },
    {
      code: 'CAP-04',
      title: 'Cloud, DevOps & Integration Delivery',
      track: 'architecture',
      description: 'Production cloud delivery, observability, and cross-system integration foundations.',
      items: [
        'AWS (S3, EC2, SQS, SNS)',
        'Docker & Kubernetes',
        'CI/CD & Argo',
        'Grafana & New Relic',
        'Swagger / OpenAPI',
        'Legacy-to-Microservices Modernization',
        'Distributed Systems & API Design',
        'Event-Driven Concepts (Kafka familiarity)',
        'Git & Code Review Governance'
      ]
    }
  ],

  futureGoals: [
    {
      code: 'HORIZON-01',
      horizon: 'Immediate Focus (2026–2027)',
      targetRole: 'Business / Systems Analyst (U.S.)',
      focusArea: 'Establish U.S. Track Record Translating Business Needs into Reliable Systems',
      linkedMilestoneId: 'node-06-sefaz-current',
      objectives: [
        'Leverage U.S. work authorization (no sponsorship required) and English–Portuguese fluency in a long-term U.S. organization.',
        'Lead requirements elicitation, process analysis, data reconciliation, and UAT across enterprise and regulated domains.'
      ],
      enablers: ['BRDs & User Stories', 'SQL & Data Modeling', 'Stakeholder Alignment', 'UAT Leadership']
    },
    {
      code: 'HORIZON-02',
      horizon: 'Target Hybrid Track (2026–2028)',
      targetRole: 'Forward Deployed Engineer (U.S.)',
      focusArea: 'Client-Facing Engineering Bridging Stakeholders & Production Code',
      linkedMilestoneId: 'node-07-us-bsa-fde',
      objectives: [
        'Embed directly with U.S. business and product teams to scope workflows, build REST APIs, and ship full-stack Java/Angular/C# solutions.',
        'Accelerate legacy-to-modern migrations (JSP/Servlets/EJB to Spring Boot) with strong observability and measurable operational impact.'
      ],
      enablers: ['Java & Spring Boot', 'Angular / C# / PHP', 'REST APIs & AWS', 'Grafana & New Relic']
    },
    {
      code: 'HORIZON-03',
      horizon: 'Long-Term Growth (2028+)',
      targetRole: 'Senior / Lead Hybrid Specialist',
      focusArea: 'Cross-Domain Client Delivery & Technical-Business Leadership',
      linkedMilestoneId: 'node-08-lead-bsa-fde',
      objectives: [
        'Grow into a long-term U.S. technical anchor owning critical integrations, platform modernization, and measurable business outcomes.',
        'Mentor analysts and engineers to collaborate seamlessly from requirements discovery through production deployment.'
      ],
      enablers: ['Full-SDLC Ownership', 'Cloud & Docker/K8s', 'Data Quality & Governance', 'Team Mentorship']
    }
  ]
};
