// Javier García López — Personal Brand Website Script
// Zero-dependency ES module: i18n (EN/ES), Dark/Light theme, Scroll-Spy,
// Interactive Architecture Blueprint, Focus-Trapped Modals, Command Palette (Cmd+K).

const CASE_STUDIES = {
  ftth: {
    en: {
      title: 'Multi-vendor FTTH operations controller',
      client: 'Tier-1 Spanish Telecom Operator, 2024-2026',
      context:
        'Critical access-layer FTTH/GPON operations across multi-vendor OLTs relied on manual field and network procedures, creating rigid maintenance windows and operational error risk.',
      architecture:
        'Designed end-to-end from project inception on HCLTech Service Orchestrator as a centralized, deterministic operational engine for multi-vendor access operations.',
      decisions:
        'Enforced strict pre-execution safety checks (such as smartgroup controller swap/reset validation) and standardized operational workflows so every field or network intervention is repeatable and auditable. Later designated architecturally as the deterministic execution layer for fixed-access autonomous operations.',
      evidence:
        'Strong customer adoption and recognition with multiple production use cases running reliably without escalations, led alongside a 2-developer engineering team as principal architect and primary client technical counterpart.'
    },
    es: {
      title: 'Controlador de operaciones FTTH multifabricante',
      client: 'Operador tier-1 español, 2024-2026',
      context:
        'Las operaciones críticas de la capa de acceso FTTH/GPON sobre OLTs multifabricante dependían de procedimientos manuales con ventanas rígidas y riesgo de error operativo en servicio activo.',
      architecture:
        'Arquitectura diseñada de extremo a extremo desde el nacimiento del proyecto sobre HCLTech Service Orchestrator como motor operativo centralizado y determinista para operaciones de acceso multifabricante.',
      decisions:
        'Validaciones estrictas previas a ejecución (como la validación de swap/reset de controladoras por smartgroup) y flujos auditables y repetibles. Designado arquitectónicamente por el operador como la capa de ejecución determinista para futuras operaciones autónomas en acceso fijo.',
      evidence:
        'Alta tracción y reconocimiento directo del cliente con múltiples casos de uso implantados en producción sin escalados, liderando la arquitectura y un equipo de dos desarrolladores.'
    }
  },
  b2b: {
    en: {
      title: 'B2B internet orchestration and closed-loop diagnostics',
      client: 'Tier-1 Brazilian Telecom Operator, 2023-2026',
      context:
        'Entered a complex live B2B internet service orchestration program requiring production stabilization, platform evolution, and improved delivery predictability across distributed teams.',
      architecture:
        'Built on HCLTech Service Orchestrator aligned with TM Forum Open APIs: TMF641 (Service Ordering), TMF645 (Service Qualification SQM), TMF638/639 (Inventories), and TMF653 (Automated Diagnostics and Repair), also covering enterprise virtual PBX orchestration.',
      decisions:
        'Reorganized delivery governance across a peak 9-person Spain/India team, structured platform migration paths from v4 to v5, and designed an automated diagnostic and self-repair module under TM Forum TMF653.',
      evidence:
        'Reversed a critical delivery trajectory into stable production serving multiple B2B internet use cases, complemented by high-rated technical client workshops in 2024 and 2026.'
    },
    es: {
      title: 'Orquestación Internet B2B y diagnóstico automático',
      client: 'Operador tier-1 brasileño, 2023-2026',
      context:
        'Incorporación en un programa complejo de orquestación B2B en producción que exigía estabilización operativa, evolución funcional y coordinación entre equipos distribuidos.',
      architecture:
        'Plataforma sobre HCLTech Service Orchestrator alineada con TM Forum Open APIs: TMF641 (órdenes de servicio), TMF645 (cualificación SQM), TMF638/639 (inventarios) y TMF653 (diagnóstico y reparación automática), incluyendo centralita virtual empresarial.',
      decisions:
        'Coordinación técnica y de delivery de un equipo pico de 9 personas entre España e India, planificación de migración de plataforma y diseño de capacidades de bucle cerrado bajo TMF653.',
      evidence:
        'Reversión de una situación compleja hacia una operación estable en producción con multitud de casos de uso B2B en servicio y talleres técnicos con valoración muy positiva del cliente.'
    }
  },
  fiber: {
    en: {
      title: 'Fiber network change and impact calculation',
      client: 'Tier-1 Swiss Telecom Operator, SAFe Delivery',
      context:
        'Fiber access interventions required accurate pre-execution visibility into downstream service and topology impacts before executing network changes.',
      architecture:
        'Solution architecture on HCLTech Service Orchestrator modeling fiber intervention workflows and deterministic impact calculation across access network elements.',
      decisions:
        'Led architecture and development across a 5-person SAFe agile team, establishing clear design decisions jointly with the client Product Owner across PI planning cycles.',
      evidence:
        'Multiple production fiber change and impact calculation use cases delivered successfully, earning a formal written endorsement from the client Enterprise Architect and Product Owner.'
    },
    es: {
      title: 'Gestión de cambios e impacto en red de fibra',
      client: 'Operador tier-1 suizo, Entrega SAFe',
      context:
        'Las intervenciones en la red de acceso de fibra requerían calcular con precisión el impacto previo sobre servicios y topología antes de autorizar cambios en red.',
      architecture:
        'Arquitectura de solución sobre HCLTech Service Orchestrator modelando flujos de intervención y cálculo determinista de impacto en la red de acceso.',
      decisions:
        'Liderazgo de arquitectura y desarrollo con un equipo de 5 personas bajo metodología SAFe, validando decisiones conjuntas de diseño en cada ciclo de planificación.',
      evidence:
        'Múltiples casos de uso implantados con éxito en producción y reconocimiento formal por escrito del Enterprise Architect y Product Owner del cliente.'
    }
  },
  mobile: {
    en: {
      title: 'Mobile voice core service activation orchestration',
      client: 'Tier-1 Portuguese Mobile Operator, Current Engagement',
      context:
        'Mobile voice services across both consumer and enterprise segments required automated, consistent activation across core signaling and subscriber routing layers.',
      architecture:
        'End-to-end orchestration architecture on HCLTech Order Orchestrator integrating IMS, ENUM, and core activation workflows (CreateTerminal, UpdateUser, SwapTerminal) via JSON/XML execution models.',
      decisions:
        'Clarified and codified functional rules with client stakeholders around subscriber profiles, billing modes, diameter modes, and deterministic error recovery.',
      evidence:
        'Completed the initial mobile voice orchestration release on schedule as Principal Solution Architect and Technical Lead.'
    },
    es: {
      title: 'Orquestación de activación en core de voz móvil',
      client: 'Operador móvil tier-1 portugués, Proyecto actual',
      context:
        'Los servicios de telefonía móvil, tanto para clientes particulares como de empresa, requerían una activación automatizada y consistente sobre el núcleo de voz y enrutamiento de abonados.',
      architecture:
        'Arquitectura de extremo a extremo sobre HCLTech Order Orchestrator integrando configuraciones IMS/ENUM y operaciones de ciclo de vida mediante modelos de ejecución JSON y XML.',
      decisions:
        'Definición funcional conjunta con el cliente de perfiles de usuario, modos de tarificación, parámetros de señalización y tratamiento determinista de errores.',
      evidence:
        'Primera versión de la orquestación de voz móvil completada en plazo ejerciendo la arquitectura de plataforma de extremo a extremo y el liderazgo técnico.'
    }
  }
};

const ARCHITECTURE_LAYERS = {
  cognitive: {
    en: {
      title: 'Cognitive & Intent Layer',
      role: 'Reasoning and correlation plane',
      copy: 'Interprets operational objectives, correlates telemetry signals, and proposes remediation plans. Never issues raw vendor CLI commands directly to live infrastructure.',
      boundary: 'Architectural focus: scoping Level 4 autonomy guardrails, tool interfaces, and engineering AI workflows (GitHub Copilot, reusable skills, MCP).'
    },
    es: {
      title: 'Capa cognitiva y de intención',
      role: 'Plano de razonamiento y correlación',
      copy: 'Interpreta objetivos operativos, correlaciona señales de telemetría y propone planes de remediación. Nunca envía comandos directos sin validar a la red en producción.',
      boundary: 'Enfoque arquitectónico: definición de límites para Nivel 4, contratos de herramientas e ingeniería asistida por IA (GitHub Copilot, skills, MCP).'
    }
  },
  orchestration: {
    en: {
      title: 'Standardized OSS Orchestration',
      role: 'Service, resource, and inventory plane',
      copy: 'Decomposes service orders, validates feasibility, and abstracts multi-vendor diversity through TM Forum Open APIs (TMF641, TMF645, TMF638, TMF639, TMF653) and ETSI NFV MANO.',
      boundary: 'Core production expertise: HCLTech Service Orchestrator, HCLTech Order Orchestrator, HPE Service Director, and HPE NFV Director.'
    },
    es: {
      title: 'Orquestación OSS estandarizada',
      role: 'Plano de servicio, recursos e inventario',
      copy: 'Descompone órdenes de servicio, cualifica viabilidad y abstrae la diversidad multifabricante mediante TM Forum Open APIs (TMF641, TMF645, TMF638, TMF639, TMF653) y ETSI NFV MANO.',
      boundary: 'Experiencia directa en producción: HCLTech Service Orchestrator, HCLTech Order Orchestrator, HPE Service Director y HPE NFV Director.'
    }
  },
  deterministic: {
    en: {
      title: 'Deterministic Execution Controllers',
      role: 'Safety, validation, and audit plane',
      copy: 'Executes bounded state transitions with pre-change impact calculation, smartgroup safety checks, complete audit trails, and deterministic rollback paths.',
      boundary: 'Signature contribution: building the verified execution hands on which autonomous networks can operate without escalations.'
    },
    es: {
      title: 'Controladores de ejecución determinista',
      role: 'Plano de seguridad, validación y auditoría',
      copy: 'Ejecuta transiciones acotadas con cálculo previo de impacto, validaciones de seguridad, trazabilidad completa y mecanismos seguros de rollback.',
      boundary: 'Aportación diferencial: diseñar las manos fiables y auditables sobre las que pueden operar futuras capas autónomas sin escalados.'
    }
  },
  network: {
    en: {
      title: 'Multi-Vendor Network Infrastructure',
      role: 'Physical and virtualized telco domains',
      copy: 'Live multi-vendor FTTH/GPON optical line terminals, residential gateways, mobile IMS voice core nodes, and cloud-native or virtualized NFVI compute pools.',
      boundary: 'Operational scope: proven production integration across 11 countries without single-vendor lock-in.'
    },
    es: {
      title: 'Infraestructura de red multifabricante',
      role: 'Dominios físicos y virtualizados telco',
      copy: 'Nodos OLT FTTH/GPON de múltiples fabricantes, ONTs, elementos del core de voz móvil IMS/ENUM e infraestructura virtualizada NFVI.',
      boundary: 'Alcance operativo: integraciones reales en producción en 11 países sin dependencia de un único fabricante.'
    }
  }
};

const I18N = {
  en: {
    skip: 'Skip to main content',
    railRole: 'Principal Telco OSS Solution Architect',
    railThesis: 'Autonomous networks depend on deterministic engineering in production. AI reasons; validated controllers act.',
    railCity: 'Madrid, Spain',
    railReach: '11 Countries',
    navOverview: 'Overview',
    navWork: 'Production systems',
    navArchitecture: 'Autonomous architecture',
    navPatents: 'Patents',
    navTrajectory: 'Trajectory',
    navNotes: 'Architecture notes',
    navContact: 'Contact',
    cmdTrigger: 'Commands',
    overviewTitle: 'Autonomous networks depend on deterministic engineering',
    overviewP1: 'Across Tier-1 telecom operators, multi-vendor access and core networks fail when automation is built on fragile scripts or unverified assumptions. Over 20 continuous years in Telco OSS (HP, HPE, and HCLTech), I have specialized in one principle: technical solidity in live production without escalations.',
    overviewP2: 'Today, operators want Level 4 Autonomous Networks and agentic AI over their OSS/BSS stack. My work builds the deterministic orchestration, TM Forum Open APIs, and validated execution controllers that allow cognitive layers to operate safely without risking service continuity.',
    proof1Val: '20 years',
    proof1Lab: 'Continuous Telco OSS tenure since 2006',
    proof2Val: '11 countries',
    proof2Lab: 'Tier-1 delivery, PoCs, and enablement',
    proof3Val: '2 families',
    proof3Lab: 'Granted US and EP patents (6 publications)',
    overviewCta: 'Open Executive CV',
    workTitle: 'Production platforms built for Tier-1 scale',
    workIntro: 'Client names remain strictly confidential. Each engagement below represents live architectural ownership, multi-vendor integration, and escalation-free delivery. Select any card to inspect the full engineering blueprint.',
    caseFtthClient: 'Tier-1 Spanish Telecom Operator',
    caseFtthDate: '2024-2026',
    caseFtthTitle: 'Multi-vendor FTTH operations controller',
    caseFtthSummary: 'Architected from inception as a unified operational engine for multi-vendor OLT access. Converts high-risk manual field and network changes into repeatable, auditable execution, later designated as the deterministic execution layer for fixed-access autonomous operations.',
    caseB2bClient: 'Tier-1 Brazilian Telecom Operator',
    caseB2bDate: '2023-2026',
    caseB2bTitle: 'B2B internet orchestration and closed-loop diagnostics',
    caseB2bSummary: 'Reversed a complex delivery situation and stabilized B2B internet orchestration in production across a 9-person Spain/India team, adding service qualification and automated diagnostics.',
    caseFiberClient: 'Tier-1 Swiss Telecom Operator',
    caseFiberDate: 'SAFe Delivery',
    caseFiberTitle: 'Fiber network change and impact calculation',
    caseFiberSummary: 'Solution architecture and development leadership for a 5-person SAFe team delivering pre-intervention impact calculation across access fiber networks with formal client endorsement.',
    caseMobileClient: 'Tier-1 Portuguese Mobile Operator',
    caseMobileDate: 'Current Engagement',
    caseMobileTitle: 'Mobile voice core service activation orchestration',
    caseMobileSummary: 'End-to-end platform architecture and technical leadership on HCLTech Order Orchestrator to provision mobile voice services (consumer and enterprise) into the mobile voice core (IMS/ENUM profiles, lifecycle operations, and deterministic error handling).',
    inspectCase: 'Inspect blueprint',
    globalTitle: 'International PoCs, presales, and enablement',
    globalCopy: 'Beyond core production programs, I have led ETSI NFV MANO and edge orchestration PoCs, technical presales estimations, and architecture training across Spain, Portugal, Switzerland, Brazil, Mexico, Colombia, Canada, Australia, Russia, India, and the United States.',
    archTitle: 'How cognitive layers meet deterministic networks',
    archIntro: 'My architectural perspective starts from field reality rather than AI hype. My core focus is designing normalized inventories, standard APIs, and deterministic orchestration platforms that give autonomous agents a safe, auditable harness to operate live networks reliably.',
    step1Title: 'Model and standardize',
    step1Desc: 'Abstract vendor fragmentation through TM Forum Open APIs and ETSI NFV MANO descriptors backed by reliable service and resource inventories.',
    step2Title: 'Build deterministic execution',
    step2Desc: 'Enforce pre-change impact calculation, safety guardrails, auditable logging, and safe rollback before any network element changes state.',
    step3Title: 'Expose capabilities safely',
    step3Desc: 'Provide cognitive and intent layers with structured operational context and bounded tools under human-in-the-loop governance.',
    tabCognitive: '1. Cognitive & Intent',
    tabOrchestration: '2. OSS Orchestration',
    tabDeterministic: '3. Deterministic Control',
    tabNetwork: '4. Multi-Vendor Network',
    svgL1Title: 'Cognitive & Intent Layer (Reasoning)',
    svgL1Sub: 'Goal correlation, Diagnostics, HITL boundaries',
    svgL2Title: 'Standardized OSS Orchestration',
    svgL2Sub: 'TMF641 / 645 / 653, ETSI NFV MANO, Inventory',
    svgL3Title: 'Deterministic Execution Controllers',
    svgL3Sub: 'Impact validation, Audit trail, Safe rollback',
    svgL4Title: 'Multi-Vendor Network Infrastructure',
    svgL4Sub: 'FTTH/GPON OLTs, Mobile Voice Core, NFVI',
    patentsTitle: 'Patented NFV resource allocation algorithms',
    patentsIntro: 'Co-inventor of two granted patent families born from carrier-grade NFV MANO work in HPE NFV Director, resolving virtual-to-physical datacenter placement limitations of fixed IT schedulers.',
    patentRole: 'Co-inventor, Granted US Patent Family (Origin: HPE)',
    patent1Desc: 'Matches virtual network function demands with physical resource pools using configurable affinity, anti-affinity, labeling, and disaster-recovery rules beyond static IT schedulers.',
    patent1Meta: 'Co-inventors: Ignacio Aldama, Rubén Sevilla Girón, Javier García López. International filing PCT/EP2016/051266.',
    patent2Role: 'Co-inventor, Granted US & EP Patent Family (Origin: HPE)',
    patent2Desc: 'Optimizes VNF placement across telco datacenters by computing an extinction factor derived from live datacenter state and VNF catalog constraints.',
    patent2Meta: 'Co-inventors: Mario Garrido Gálvez, Ignacio Aldama Pérez, José María Álvarez Fernández, David Severiano Herbada, Jorge Menéndez López, Javier García López, Rubén Sevilla Girón',
    trajectoryTitle: 'Twenty years across the evolution of Telco OSS',
    trajectoryIntro: 'Continuous tenure since September 2006 from OSS fulfillment consulting and project management through ETSI NFV MANO, multi-domain orchestration, and deterministic closed-loop automation.',
    t1Period: '08/2026 to present',
    t2Period: '05/2018 to 08/2026',
    t3Period: '05/2015 to 05/2018',
    t4Period: '04/2014 to 05/2015',
    t5Period: '01/2012 to 04/2014',
    t6Period: '09/2006 to 12/2011',
    t1Role: 'Group Technical Specialist (Principal Solution Architect)',
    t1Desc: 'End-to-end delivery architecture on HCLTech Service Orchestrator and Order Orchestrator, mobile core voice activation, strategic presales estimations, technical training, and AI-assisted engineering workflows (GitHub Copilot, skills, MCP).',
    t2Role: 'Telco Orchestration Solution Architect',
    t2Desc: 'Service, resource, and edge orchestration across Tier-1 operators in Spain, Brazil, Switzerland, and Portugal, alongside international PoCs and engineering enablement in North America, LatAm, Europe, and APAC.',
    t3Role: 'NFV Director Solution Architect & Technical Lead',
    t3Desc: 'ETSI NFV MANO orchestration architecture, direct leadership of a multi-country development team partnering with a Swedish telecom equipment vendor, international agile delivery, and co-invention of two NFV patent families.',
    t4Role: 'POC Manager, NFV Director',
    t4Desc: 'Global Tier-1 operator PoCs covering VNF design, onboarding, VNFM integration, and live technical defense.',
    t5Role: 'Project Manager, OSS Fulfillment',
    t5Desc: 'Full project lifecycle, financials, client governance, and team delivery; contributed to securing a managed service that entered a Tier-1 Spanish operator select integrator group.',
    t6Role: 'Senior & Technical Consultant, OSS',
    t6Desc: 'Functional analysis, solution design, and production delivery for telecom provisioning and fulfillment platforms.',
    eduLabel: 'Education',
    eduValue: 'M.Sc. Computer Engineering (Ingeniería Superior en Informática), Universidad de León (2001-2006). Exchange at University of Gothenburg, Sweden (2004-2005).',
    langLabel: 'Languages',
    langValue: 'Spanish (Native), English (Full Professional Proficiency)',
    quote1: 'Recognized for end-to-end NFV MANO architecture, cross-domain mastery bridging telecom networks and IT, and direct leadership of a multi-country engineering team during an 18-month carrier-grade collaboration.',
    quote1Source: 'Section Manager, Swedish Telecom Equipment Vendor (2018)',
    quote2: 'Commended for solution architecture, joint design leadership, and collaborative delivery under SAFe across fiber network orchestration and impact analysis releases in production.',
    quote2Source: 'Enterprise Architect & Product Owner, Tier-1 Swiss Telecom Operator (2022)',
    notesTitle: 'Architecture notes on autonomous networks',
    notesIntro: 'Technical perspectives published on LinkedIn examining where agentic AI fits inside production Telco OSS architectures.',
    note1Meta: 'December 2026, LinkedIn Note #002',
    note1Title: 'Agentic AI and multi-vendor Tier-1 networks',
    note1Excerpt: 'Reflecting on the 50/50 TelecomTV debate split: autonomy in multi-vendor environments starts with normalized inventories, TM Forum Open APIs, and deterministic orchestration boundaries with safe rollback.',
    note2Meta: 'December 2026, LinkedIn Note #001',
    note2Title: 'Why OSS/BSS audit trails matter before autonomy',
    note2Excerpt: 'Autonomous networks are not solely an AI challenge; they are an OSS/BSS architecture challenge requiring operational context, accessible capabilities, and accountable execution traces.',
    readOnLinkedin: 'Read on LinkedIn',
    contactTitle: 'Open for architectural conversations',
    contactCopy: 'If you lead Telco OSS engineering, network automation, or Autonomous Networks architecture, I welcome technical exchanges on deterministic orchestration, multi-vendor delivery, and Principal Architect initiatives.',
    contactCta: 'Connect on LinkedIn',
    contactCv: 'Print / Save Executive CV',
    contactCmd: 'Open Command Palette (⌘K)',
    footerNote1: 'Static architecture',
    footerNote2: 'Zero external trackers',
    footerNote3: 'Strict client anonymization',
    cmdLabel: 'Command palette search',
    cmdPlaceholder: 'Jump to section, inspect case study, switch theme…',
    cmdHintNav: '↑↓ Navigate',
    cmdHintSelect: 'Enter Select',
    cmdHintClose: 'Esc Close',
    closeBtn: 'Close',
    cvModalTitle: 'Executive CV (ATS-Ready)',
    printCvBtn: 'Print / Save PDF',
    caseLabels: {
      context: 'Context & Constraints',
      architecture: 'Architecture & Standards',
      decisions: 'Deterministic Decisions & Leadership',
      evidence: 'Production Evidence'
    }
  },
  es: {
    skip: 'Saltar al contenido principal',
    railRole: 'Principal Telco OSS Solution Architect',
    railThesis: 'Las redes autónomas dependen de ingeniería determinista en producción. La IA razona; los controladores validados actúan.',
    railCity: 'Madrid, España',
    railReach: '11 países',
    navOverview: 'Resumen',
    navWork: 'Casos en producción',
    navArchitecture: 'Arquitectura autónoma',
    navPatents: 'Patentes',
    navTrajectory: 'Trayectoria',
    navNotes: 'Notas de arquitectura',
    navContact: 'Contacto',
    cmdTrigger: 'Comandos',
    overviewTitle: 'Las redes autónomas dependen de ingeniería determinista',
    overviewP1: 'En operadores tier-1, la automatización multifabricante falla cuando se apoya en scripts frágiles o supuestos sin verificar. Durante 20 años continuos en Telco OSS (HP, HPE y HCLTech), he trabajado bajo un principio claro: solidez técnica en producción sin escalados.',
    overviewP2: 'Hoy los operadores buscan redes autónomas de Nivel 4 e IA agéntica sobre sus plataformas OSS/BSS. Mi trabajo construye la orquestación determinista, las TM Forum Open APIs y los controladores validados que permiten operar de forma segura sin comprometer la continuidad del servicio.',
    proof1Val: '20 años',
    proof1Lab: 'Trayectoria continua en Telco OSS desde 2006',
    proof2Val: '11 países',
    proof2Lab: 'Delivery Tier-1, PoCs y formación internacional',
    proof3Val: '2 familias',
    proof3Lab: 'Patentes concedidas en EE. UU. y Europa (6 publicaciones)',
    overviewCta: 'Abrir CV Ejecutivo',
    workTitle: 'Plataformas en producción a escala Tier-1',
    workIntro: 'Los nombres reales de clientes se mantienen estrictamente confidenciales. Cada proyecto refleja arquitectura de extremo a extremo, integración multifabricante y entrega estable. Selecciona cualquier tarjeta para ver el detalle técnico.',
    caseFtthClient: 'Operador tier-1 español',
    caseFtthDate: '2024-2026',
    caseFtthTitle: 'Controlador de operaciones FTTH multifabricante',
    caseFtthSummary: 'Arquitecturado desde cero como motor operativo unificado sobre acceso FTTH multifabricante. Convierte tareas manuales críticas en ejecución repetible y auditable, designado como capa de ejecución determinista para operaciones autónomas en acceso fijo.',
    caseB2bClient: 'Operador tier-1 brasileño',
    caseB2bDate: '2023-2026',
    caseB2bTitle: 'Orquestación Internet B2B y diagnóstico automático',
    caseB2bSummary: 'Estabilización de entrega compleja en producción coordinando un equipo de 9 personas entre España e India, incorporando cualificación de servicio y diagnóstico automático bajo TM Forum Open APIs.',
    caseFiberClient: 'Operador tier-1 suizo',
    caseFiberDate: 'Entrega SAFe',
    caseFiberTitle: 'Gestión de cambios e impacto en red de fibra',
    caseFiberSummary: 'Arquitectura de solución y liderazgo de desarrollo con un equipo de 5 personas bajo SAFe para cálculo previo de impacto en red de fibra con reconocimiento formal del cliente.',
    caseMobileClient: 'Operador móvil tier-1 portugués',
    caseMobileDate: 'Proyecto actual',
    caseMobileTitle: 'Orquestación de activación en core de voz móvil',
    caseMobileSummary: 'Arquitectura de plataforma de extremo a extremo y liderazgo técnico sobre HCLTech Order Orchestrator para provisión de servicios de voz móvil (particulares y empresa) en el core de voz (perfiles IMS/ENUM y gestión determinista de errores).',
    inspectCase: 'Ver arquitectura',
    globalTitle: 'PoCs internacionales, preventa y capacitación',
    globalCopy: 'Además de los programas troncales en producción, he liderado pruebas de concepto de ETSI NFV MANO y edge orchestration, estimaciones técnicas de preventa y formación en España, Portugal, Suiza, Brasil, México, Colombia, Canadá, Australia, Rusia, India y EE. UU.',
    archTitle: 'Cómo conectan las capas cognitivas con la red real',
    archIntro: 'Mi criterio arquitectónico nace de la operación en campo y no del ruido comercial. Mi foco principal es diseñar inventarios normalizados, APIs estandarizadas y plataformas de orquestación determinista que proporcionen a los agentes autónomos un harness seguro y auditable para operar redes en producción.',
    step1Title: 'Modelar y estandarizar',
    step1Desc: 'Abstraer la heterogeneidad multifabricante mediante TM Forum Open APIs y descriptores ETSI NFV MANO respaldados por inventarios fiables.',
    step2Title: 'Construir ejecución determinista',
    step2Desc: 'Garantizar cálculo previo de impacto, validaciones de seguridad, registro auditable y rollback antes de modificar cualquier elemento de red.',
    step3Title: 'Exponer capacidades con control',
    step3Desc: 'Dotar a las capas de intención y razonamiento de contexto operativo estructurado y herramientas acotadas bajo supervisión humana (HITL).',
    tabCognitive: '1. Cognitiva e Intención',
    tabOrchestration: '2. Orquestación OSS',
    tabDeterministic: '3. Control Determinista',
    tabNetwork: '4. Red Multifabricante',
    svgL1Title: 'Capa cognitiva y de intención (Razonamiento)',
    svgL1Sub: 'Correlación de objetivos, Diagnóstico, Límites HITL',
    svgL2Title: 'Orquestación OSS estandarizada',
    svgL2Sub: 'TMF641 / 645 / 653, ETSI NFV MANO, Inventario',
    svgL3Title: 'Controladores de ejecución determinista',
    svgL3Sub: 'Validación de impacto, Trazabilidad, Rollback seguro',
    svgL4Title: 'Infraestructura de red multifabricante',
    svgL4Sub: 'OLTs FTTH/GPON, Core de voz móvil, NFVI',
    patentsTitle: 'Patentes en algoritmos de asignación de recursos NFV',
    patentsIntro: 'Coinventor de dos familias de patentes concedidas fruto del trabajo en arquitectura carrier-grade sobre HPE NFV Director, superando las limitaciones de planificadores IT estáticos.',
    patentRole: 'Coinventor, Familia concedida en EE. UU. (Origen: HPE)',
    patent1Desc: 'Asigna recursos físicos a funciones virtuales combinando requisitos de aplicación, pools de recursos y reglas configurables de afinidad, antiafinidad, etiquetas y recuperación ante desastres.',
    patent1Meta: 'Coinventores: Ignacio Aldama, Rubén Sevilla Girón, Javier García López. Solicitud internacional PCT/EP2016/051266.',
    patent2Role: 'Coinventor, Familia concedida en EE. UU. y Europa (Origen: HPE)',
    patent2Desc: 'Optimiza el emplazamiento de VNFs en centros de datos telco calculando un factor de extinción a partir del estado vivo del datacenter y restricciones de catálogo.',
    patent2Meta: 'Coinventores: Mario Garrido Gálvez, Ignacio Aldama Pérez, José María Álvarez Fernández, David Severiano Herbada, Jorge Menéndez López, Javier García López, Rubén Sevilla Girón',
    trajectoryTitle: 'Veinte años junto a la evolución del Telco OSS',
    trajectoryIntro: 'Trayectoria ininterrumpida desde septiembre de 2006, evolucionando desde consultoría OSS y gestión de proyectos hasta ETSI NFV MANO, orquestación multidominio y automatización determinista.',
    t1Period: '08/2026 hasta hoy',
    t2Period: '05/2018 a 08/2026',
    t3Period: '05/2015 a 05/2018',
    t4Period: '04/2014 a 05/2015',
    t5Period: '01/2012 a 04/2014',
    t6Period: '09/2006 a 12/2011',
    t1Role: 'Group Technical Specialist (Principal Solution Architect)',
    t1Desc: 'Arquitectura de extremo a extremo sobre HCLTech Service Orchestrator y Order Orchestrator, activación de core de voz móvil, estimaciones estratégicas de preventa, formación e ingeniería asistida por IA (GitHub Copilot, skills, MCP).',
    t2Role: 'Telco Orchestration Solution Architect',
    t2Desc: 'Orquestación de servicio, recursos y edge para operadores tier-1 en España, Brasil, Suiza y Portugal, además de PoCs internacionales y transferencia técnica en América, Europa y APAC.',
    t3Role: 'NFV Director Solution Architect y Technical Lead',
    t3Desc: 'Arquitectura de orquestación ETSI NFV MANO, liderazgo directo de equipo multipaís junto a fabricante sueco de telecomunicaciones y coinventor de dos familias de patentes NFV.',
    t4Role: 'POC Manager, NFV Director',
    t4Desc: 'Pruebas de concepto globales para operadores tier-1 cubriendo diseño de VNF, onboarding, integración VNFM y defensa técnica.',
    t5Role: 'Project Manager, OSS Fulfillment',
    t5Desc: 'Gestión integral de proyectos, alcance, presupuestos y entrega; contribución clave a un servicio gestionado que permitió entrar en el grupo selecto de integradores de un operador tier-1 español.',
    t6Role: 'Senior & Technical Consultant, OSS',
    t6Desc: 'Análisis funcional, diseño de soluciones e implantación en producción de plataformas de provisión y fulfillment telco.',
    eduLabel: 'Formación académica',
    eduValue: 'Ingeniería Superior en Informática, Universidad de León (2001-2006). Estancia internacional en University of Gothenburg, Suecia (2004-2005).',
    langLabel: 'Idiomas',
    langValue: 'Español (Nativo), Inglés (Competencia profesional completa)',
    quote1: 'Reconocido por la arquitectura integral en NFV MANO, el dominio conjunto de red e IT y el liderazgo directo de un equipo multipaís durante año y medio de colaboración.',
    quote1Source: 'Section Manager, Fabricante sueco de equipos de telecomunicaciones (2018)',
    quote2: 'Destacado por su arquitectura de solución, liderazgo conjunto de diseño y entrega colaborativa bajo SAFe en despliegues en producción de orquestación de fibra.',
    quote2Source: 'Enterprise Architect y Product Owner, Operador tier-1 suizo (2022)',
    notesTitle: 'Notas de arquitectura sobre redes autónomas',
    notesIntro: 'Análisis técnicos publicados en LinkedIn sobre el encaje real de la IA agéntica en arquitecturas Telco OSS en producción.',
    note1Meta: 'Diciembre 2026, Nota en LinkedIn #002',
    note1Title: 'IA agéntica y redes multifabricante Tier-1',
    note1Excerpt: 'Reflexión tras el empate 50/50 en The Great Telco Debate: la autonomía multifabricante exige inventarios normalizados, TM Forum Open APIs y capas deterministas con rollback seguro.',
    note2Meta: 'Diciembre 2026, Nota en LinkedIn #001',
    note2Title: 'Por qué la trazabilidad OSS/BSS precede a la autonomía',
    note2Excerpt: 'Las redes autónomas no son solo un reto de IA; son un reto de arquitectura OSS/BSS que requiere contexto operativo fiable y trazas auditables de ejecución.',
    readOnLinkedin: 'Leer en LinkedIn',
    contactTitle: 'Abierto a conversaciones de arquitectura',
    contactCopy: 'Si lideras ingeniería Telco OSS, automatización de red o arquitectura de redes autónomas, estaré encantado de intercambiar criterio técnico sobre orquestación determinista y entrega sin escalados.',
    contactCta: 'Conectar en LinkedIn',
    contactCv: 'Imprimir / Guardar CV Ejecutivo',
    contactCmd: 'Abrir paleta de comandos (⌘K)',
    footerNote1: 'Arquitectura estática',
    footerNote2: 'Sin rastreadores externos',
    footerNote3: 'Anonimización estricta de clientes',
    cmdLabel: 'Buscar en la paleta de comandos',
    cmdPlaceholder: 'Ir a sección, abrir caso de estudio, cambiar tema…',
    cmdHintNav: '↑↓ Navegar',
    cmdHintSelect: 'Enter Seleccionar',
    cmdHintClose: 'Esc Cerrar',
    closeBtn: 'Cerrar',
    cvModalTitle: 'CV Ejecutivo (Compatible ATS)',
    printCvBtn: 'Imprimir / Guardar PDF',
    caseLabels: {
      context: 'Contexto y restricciones',
      architecture: 'Arquitectura y estándares',
      decisions: 'Decisiones deterministas y liderazgo',
      evidence: 'Evidencia en producción'
    }
  }
};

const CV_CONTENT = {
  en: `
    <div>
      <p class="cv-header-name">JAVIER GARCÍA LÓPEZ</p>
      <p class="cv-header-sub">Principal Telco OSS Solution Architect | Service &amp; Network Orchestration, Autonomous Networks<br>Madrid / Illescas, Spain (International Delivery) | javier.garcia.lopez@gmail.com | linkedin.com/in/javier-garcia-lopez-58862624</p>
    </div>
    <div>
      <h3>EXECUTIVE SUMMARY</h3>
      <p>Principal Telco Solution Architect and Technical Lead with 20 years of continuous experience delivering production-grade OSS, fulfillment, NFV MANO, and service/resource orchestration platforms across Tier-1 operators in 11 countries. Proven track record turning complex multi-vendor network operations into deterministic, escalation-free production systems using ETSI NFV MANO and TM Forum Open APIs (TMF641, TMF645, TMF638, TMF639, TMF653, TMF685). Co-inventor of 2 granted US/EP patent families in NFV resource allocation.</p>
    </div>
    <div>
      <h3>CORE COMPETENCIES</h3>
      <p><strong>Architecture & Standards:</strong> Solution Architecture, End-to-End OSS Design, ETSI NFV MANO, TM Forum Open APIs, TM Forum ODA & Autonomous Networks (Conceptual / L4 Framework), Closed-Loop Automation.<br>
      <strong>Orchestration & Domains:</strong> HCLTech Service Orchestrator (HPE Service Director), HCLTech Order Orchestrator, HPE NFV Director, HPE Service Activator, FTTH/GPON Access (Multi-vendor OLT/ONT), Mobile Core Voice Activation (IMS/ENUM), B2B Service Fulfillment.<br>
      <strong>Engineering & Delivery:</strong> AI-Assisted Engineering (GitHub Copilot, Skills, MCP), REST APIs, SAFe Agile, International Team Leadership, Technical Presales & Estimation.</p>
    </div>
    <div>
      <h3>SELECTED EXPERIENCE</h3>
      <ul>
        <li><strong>08/2026 to present | HCLTech (Group Technical Specialist, Principal Solution Architect & Technical Lead):</strong> Architected end-to-end mobile voice core service activation on HCLTech Order Orchestrator for a Tier-1 Portuguese mobile operator; supported strategic Telco OSS presales RFIs/RFPs and L4 Autonomous Networks architectural frameworks; authored AI-assisted engineering workflows (GitHub Copilot, skills, MCP).</li>
        <li><strong>05/2018 to 08/2026 | Hewlett Packard Enterprise (Telco Orchestration Solution Architect):</strong> Architected a unified multi-vendor FTTH access operations controller from inception for a Tier-1 Spanish operator (HCLTech Service Orchestrator); stabilized B2B internet orchestration and automated TMF653 diagnostics for a Tier-1 Brazilian operator leading a 9-person Spain/India team; delivered fiber impact calculation under SAFe for a Tier-1 Swiss operator; led international PoCs and enablement across 11 countries.</li>
        <li><strong>05/2015 to 05/2018 | Hewlett Packard Enterprise (NFV Director Solution Architect & Technical Lead):</strong> Delivered ETSI NFV MANO integrations leading a multi-country development team with a Swedish telecom equipment vendor; co-invented two granted NFV resource allocation patent families.</li>
        <li><strong>09/2006 to 05/2015 | HP / Hewlett Packard Enterprise (POC Manager, Project Manager, Senior Technical Consultant):</strong> Led global NFV Director PoCs, managed OSS fulfillment projects end-to-end, and contributed to a managed service win entering a Tier-1 Spanish operator select integrator group.</li>
      </ul>
    </div>
    <div>
      <h3>PATENTS (CO-INVENTOR) & EDUCATION</h3>
      <ul>
        <li><strong>Allocating resources for network function virtualization:</strong> US 11,650,848 B2 (2023), US 11,915,051 B2 (2024), US 12,190,154 B2 (2025).</li>
        <li><strong>Virtual network functions allocation in a datacenter:</strong> US 10,768,963 B2 (2020), EP 3 438 826 B1 (2022), US 11,669,358 B2 (2023).</li>
        <li><strong>Education & Languages:</strong> M.Sc. Computer Engineering (Universidad de León, 2001-2006; exchange at University of Gothenburg, Sweden, 2004-2005). Spanish (Native), English (Full Professional).</li>
      </ul>
    </div>
  `,
  es: `
    <div>
      <p class="cv-header-name">JAVIER GARCÍA LÓPEZ</p>
      <p class="cv-header-sub">Principal Telco OSS Solution Architect | Orquestación de Servicios y Red, Autonomous Networks<br>Madrid / Illescas, España (Entrega Internacional) | javier.garcia.lopez@gmail.com | linkedin.com/in/javier-garcia-lopez-58862624</p>
    </div>
    <div>
      <h3>RESUMEN EJECUTIVO</h3>
      <p>Arquitecto Principal de Soluciones Telco y Líder Técnico con 20 años de trayectoria continuada en OSS, fulfillment, ETSI NFV MANO y orquestación de servicios y recursos para operadores tier-1 en 11 países. Especialista en transformar operaciones complejas y multifabricante en plataformas deterministas y robustas en producción sin escalados, apoyadas en TM Forum Open APIs y ETSI. Coinventor de 2 familias de patentes concedidas en EE. UU. y Europa.</p>
    </div>
    <div>
      <h3>COMPETENCIAS NUCLEARES</h3>
      <p><strong>Arquitectura y Estándares:</strong> Arquitectura de Soluciones, Diseño OSS End-to-End, ETSI NFV MANO, TM Forum Open APIs (TMF641, TMF645, TMF638, TMF639, TMF653, TMF685), TM Forum ODA & Autonomous Networks (Marco conceptual / L4), Automatización de bucle cerrado.<br>
      <strong>Orquestación y Dominios:</strong> HCLTech Service Orchestrator (HPE Service Director), HCLTech Order Orchestrator, HPE NFV Director, HPE Service Activator, Acceso FTTH/GPON multifabricante, Core de voz móvil (IMS/ENUM), Fulfillment B2B.<br>
      <strong>Ingeniería y Delivery:</strong> Ingeniería asistida por IA (GitHub Copilot, Skills, MCP), APIs REST, SAFe Agile, Liderazgo de equipos internacionales, Preventa y estimación técnica.</p>
    </div>
    <div>
      <h3>EXPERIENCIA DESTACADA</h3>
      <ul>
        <li><strong>08/2026 hasta hoy | HCLTech (Group Technical Specialist, Arquitecto Principal y Líder Técnico):</strong> Arquitectura de activación en core de voz móvil sobre HCLTech Order Orchestrator para operador móvil tier-1 portugués; soporte a preventa estratégica Telco OSS y estimaciones de marcos de redes autónomas Nivel 4; impulso de flujos de ingeniería asistida por IA (GitHub Copilot, skills, MCP).</li>
        <li><strong>05/2018 a 08/2026 | Hewlett Packard Enterprise (Telco Orchestration Solution Architect):</strong> Diseño integral desde cero de controlador FTTH multifabricante para operador tier-1 español (HCLTech Service Orchestrator); estabilización y diagnóstico automático TMF653 en orquestación B2B para operador tier-1 brasileño liderando equipo de 9 personas (España/India); cálculo de impacto en red de fibra bajo SAFe para operador tier-1 suizo; PoCs y formación internacional en 11 países.</li>
        <li><strong>05/2015 a 05/2018 | Hewlett Packard Enterprise (NFV Director Solution Architect y Technical Lead):</strong> Entregas ETSI NFV MANO liderando equipo multipaís junto a fabricante sueco de telecomunicaciones; coinventor de dos familias de patentes NFV concedidas.</li>
        <li><strong>09/2006 a 05/2015 | HP / Hewlett Packard Enterprise (POC Manager, Project Manager, Senior Technical Consultant):</strong> PoCs globales con operadores tier-1, gestión integral de proyectos OSS fulfillment y contribución a contrato clave en operador tier-1 español.</li>
      </ul>
    </div>
    <div>
      <h3>PATENTES (COINVENTOR) Y FORMACIÓN</h3>
      <ul>
        <li><strong>Allocating resources for network function virtualization:</strong> US 11,650,848 B2 (2023), US 11,915,051 B2 (2024), US 12,190,154 B2 (2025).</li>
        <li><strong>Virtual network functions allocation in a datacenter:</strong> US 10,768,963 B2 (2020), EP 3 438 826 B1 (2022), US 11,669,358 B2 (2023).</li>
        <li><strong>Formación e Idiomas:</strong> Ingeniería Superior en Informática, Universidad de León (2001-2006; estancia en University of Gothenburg, Suecia, 2004-2005). Español (nativo), Inglés (profesional completo).</li>
      </ul>
    </div>
  `
};

// State
let currentLang = document.documentElement.getAttribute('lang') === 'es' ? 'es' : 'en';
let currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
let currentLayer = 'cognitive';
let activeModal = null;
let lastFocusedEl = null;
let cmdSelectedIndex = 0;
let filteredCommands = [];

// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function announce(msg) {
  const region = $('#live-status');
  if (region) region.textContent = msg;
}

// --------------------------------------------------------------------------
// Theme Management
// --------------------------------------------------------------------------
function applyTheme(theme, persist = true) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(currentTheme);
  root.setAttribute('data-theme', currentTheme);
  const metaTheme = $('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', currentTheme === 'dark' ? '#12151C' : '#F4F6F7');
  }
  $$('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(currentTheme === 'light'));
    btn.setAttribute(
      'aria-label',
      currentLang === 'es'
        ? currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
        : currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  });
  if (persist) {
    try {
      localStorage.setItem('jgl_theme', currentTheme);
    } catch (e) {}
    announce(
      currentLang === 'es'
        ? `Tema cambiado a ${currentTheme === 'dark' ? 'oscuro' : 'claro'}`
        : `Theme switched to ${currentTheme}`
    );
  }
}

// --------------------------------------------------------------------------
// Language (i18n) Management
// --------------------------------------------------------------------------
function applyLang(lang, persist = true) {
  currentLang = lang === 'es' ? 'es' : 'en';
  document.documentElement.setAttribute('lang', currentLang);
  const dict = I18N[currentLang];

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  $$('[data-i18n-svg]').forEach((el) => {
    const key = el.getAttribute('data-i18n-svg');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  const cmdInput = $('#cmdk-input');
  if (cmdInput) cmdInput.setAttribute('placeholder', dict.cmdPlaceholder);

  $$('[data-lang]').forEach((btn) => {
    const isCurrent = btn.getAttribute('data-lang') === currentLang;
    btn.setAttribute('aria-pressed', String(isCurrent));
  });

  selectArchitectureLayer(currentLayer);
  const target = $('#cv-sheet-content');
  if (target) target.innerHTML = CV_CONTENT[currentLang];
  applyTheme(currentTheme, false);

  if (persist) {
    try {
      localStorage.setItem('jgl_lang', currentLang);
    } catch (e) {}
    announce(currentLang === 'es' ? 'Idioma cambiado a español' : 'Language switched to English');
  }
}

// --------------------------------------------------------------------------
// Interactive Architecture Blueprint
// --------------------------------------------------------------------------
function selectArchitectureLayer(layerId) {
  if (!ARCHITECTURE_LAYERS[layerId]) return;
  currentLayer = layerId;
  const layer = ARCHITECTURE_LAYERS[layerId][currentLang];

  $$('.blueprint-tab').forEach((tab) => {
    const selected = tab.getAttribute('data-layer') === layerId;
    tab.setAttribute('aria-selected', String(selected));
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });

  $$('.svg-layer-group').forEach((grp) => {
    grp.classList.toggle('is-active', grp.getAttribute('data-layer') === layerId);
  });

  const detail = $('#blueprint-detail');
  if (detail) detail.setAttribute('aria-labelledby', `tab-${layerId}`);
  const titleEl = $('#bp-title');
  const roleEl = $('#bp-role');
  const copyEl = $('#bp-copy');
  const boundaryEl = $('#bp-boundary');

  if (titleEl) titleEl.textContent = layer.title;
  if (roleEl) roleEl.textContent = layer.role;
  if (copyEl) copyEl.textContent = layer.copy;
  if (boundaryEl) boundaryEl.textContent = layer.boundary;
}

// --------------------------------------------------------------------------
// Accessible Modal & Focus-Trap Controller
// --------------------------------------------------------------------------
function getFocusable(container) {
  return $$(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    container
  ).filter((el) => el.offsetParent !== null);
}

function openModal(modalEl, initialFocusEl = null) {
  if (!modalEl) return;
  if (activeModal && activeModal !== modalEl) closeModal(activeModal, false);
  lastFocusedEl = document.activeElement;
  activeModal = modalEl;
  modalEl.hidden = false;
  requestAnimationFrame(() => {
    modalEl.classList.add('is-open');
    const target = initialFocusEl || getFocusable(modalEl)[0];
    if (target) target.focus();
  });
}

function closeModal(modalEl = activeModal, restoreFocus = true) {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  const closing = modalEl;
  setTimeout(() => {
    if (!closing.classList.contains('is-open')) closing.hidden = true;
  }, 170);
  if (activeModal === modalEl) activeModal = null;
  if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (activeModal && activeModal.id === 'cmdk-modal') {
      closeModal();
    } else {
      openCommandPalette();
    }
    return;
  }

  if (!activeModal) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
    return;
  }

  if (e.key === 'Tab') {
    const focusables = getFocusable(activeModal);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// --------------------------------------------------------------------------
// Case Study Deep-Dive Modal
// --------------------------------------------------------------------------
function openCaseModal(caseId) {
  const item = CASE_STUDIES[caseId]?.[currentLang];
  if (!item) return;
  const labels = I18N[currentLang].caseLabels;
  $('#case-modal-title').textContent = item.title;
  $('#case-modal-body').innerHTML = `
    <p class="case-modal-client">${item.client}</p>
    <div class="case-detail-grid">
      <div class="case-detail-block">
        <h3>${labels.context}</h3>
        <p>${item.context}</p>
      </div>
      <div class="case-detail-block">
        <h3>${labels.architecture}</h3>
        <p>${item.architecture}</p>
      </div>
      <div class="case-detail-block">
        <h3>${labels.decisions}</h3>
        <p>${item.decisions}</p>
      </div>
      <div class="case-detail-block">
        <h3>${labels.evidence}</h3>
        <p>${item.evidence}</p>
      </div>
    </div>
  `;
  openModal($('#case-modal'));
}

// --------------------------------------------------------------------------
// Command Palette (Fuzzy Search)
// --------------------------------------------------------------------------
function getCommands() {
  const isEs = currentLang === 'es';
  return [
    { label: isEs ? 'Ir a Resumen' : 'Jump to Overview', group: isEs ? 'Sección' : 'Section', keys: 'overview summary tesis', run: () => jumpTo('#overview') },
    { label: isEs ? 'Ir a Casos en producción' : 'Jump to Production systems', group: isEs ? 'Sección' : 'Section', keys: 'work projects cases casos', run: () => jumpTo('#work') },
    { label: isEs ? 'Ir a Arquitectura autónoma' : 'Jump to Autonomous architecture', group: isEs ? 'Sección' : 'Section', keys: 'architecture blueprint svg layer', run: () => jumpTo('#architecture') },
    { label: isEs ? 'Ir a Patentes' : 'Jump to Patents', group: isEs ? 'Sección' : 'Section', keys: 'patents nfv hpe ip', run: () => jumpTo('#patents') },
    { label: isEs ? 'Ir a Trayectoria' : 'Jump to Trajectory', group: isEs ? 'Sección' : 'Section', keys: 'trajectory experience timeline', run: () => jumpTo('#trajectory') },
    { label: isEs ? 'Ir a Notas de arquitectura' : 'Jump to Architecture notes', group: isEs ? 'Sección' : 'Section', keys: 'notes articles linkedin', run: () => jumpTo('#notes') },
    { label: isEs ? 'Ir a Contacto' : 'Jump to Contact', group: isEs ? 'Sección' : 'Section', keys: 'contact linkedin', run: () => jumpTo('#contact') },
    { label: isEs ? 'Caso: Controlador FTTH multifabricante' : 'Case: Multi-vendor FTTH controller', group: isEs ? 'Caso' : 'Blueprint', keys: 'ftth spain olt access controller', run: () => openCaseModal('ftth') },
    { label: isEs ? 'Caso: Orquestación Internet B2B' : 'Case: B2B internet orchestration', group: isEs ? 'Caso' : 'Blueprint', keys: 'b2b brazil tmf641 tmf653 diagnostics', run: () => openCaseModal('b2b') },
    { label: isEs ? 'Caso: Cambios e impacto en fibra' : 'Case: Fiber change & impact calculation', group: isEs ? 'Caso' : 'Blueprint', keys: 'fiber swiss safe impact', run: () => openCaseModal('fiber') },
    { label: isEs ? 'Caso: Activación en core de voz móvil' : 'Case: Mobile voice core activation', group: isEs ? 'Caso' : 'Blueprint', keys: 'mobile portugal ims enum voice', run: () => openCaseModal('mobile') },
    { label: isEs ? 'Abrir CV Ejecutivo (Imprimir / PDF)' : 'Open Executive CV (Print / PDF)', group: isEs ? 'Acción' : 'Action', keys: 'cv resume pdf print ats', run: () => openModal($('#cv-modal')) },
    { label: isEs ? 'Cambiar tema (Oscuro / Claro)' : 'Toggle color theme (Dark / Light)', group: isEs ? 'Preferencia' : 'Preference', keys: 'theme dark light mode tema', run: () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark') },
    { label: isEs ? 'Cambiar idioma (EN / ES)' : 'Switch language (EN / ES)', group: isEs ? 'Preferencia' : 'Preference', keys: 'language idioma english spanish', run: () => applyLang(currentLang === 'en' ? 'es' : 'en') },
    { label: isEs ? 'Abrir perfil de LinkedIn' : 'Open LinkedIn profile', group: isEs ? 'Externo' : 'External', keys: 'linkedin social profile', run: () => window.open('https://www.linkedin.com/in/javier-garc%C3%ADa-l%C3%B3pez-58862624/', '_blank', 'noopener,noreferrer') },
    { label: isEs ? 'Enviar correo (javier.garcia.lopez@gmail.com)' : 'Send email (javier.garcia.lopez@gmail.com)', group: isEs ? 'Contacto' : 'Contact', keys: 'email mail correo contact gmail', run: () => { window.location.href = 'mailto:javier.garcia.lopez@gmail.com'; } },
    { label: isEs ? 'Copiar correo electrónico' : 'Copy email address', group: isEs ? 'Acción' : 'Action', keys: 'copy email mail correo copiar', run: () => { if (navigator.clipboard) navigator.clipboard.writeText('javier.garcia.lopez@gmail.com').catch(() => {}); announce(isEs ? 'Correo copiado al portapapeles' : 'Email copied to clipboard'); } }
  ];
}

function fuzzyScore(query, text) {
  if (!query) return 1;
  const q = query.toLowerCase().trim();
  const target = text.toLowerCase();
  if (target.includes(q)) return 100 - target.indexOf(q);
  let qi = 0;
  let score = 0;
  for (let i = 0; i < target.length && qi < q.length; i++) {
    if (target[i] === q[qi]) {
      score += 2;
      qi++;
    }
  }
  return qi === q.length ? score : 0;
}

function jumpTo(hash) {
  closeModal();
  const target = $(hash);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderCommandList(query = '') {
  const listEl = $('#cmdk-results');
  if (!listEl) return;
  const all = getCommands();
  filteredCommands = all
    .map((cmd) => ({ cmd, score: fuzzyScore(query, `${cmd.label} ${cmd.group} ${cmd.keys}`) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.cmd);

  cmdSelectedIndex = 0;
  if (!filteredCommands.length) {
    listEl.innerHTML = `<li class="cmd-empty">${currentLang === 'es' ? 'Sin resultados coincidentes.' : 'No matching commands.'}</li>`;
    return;
  }

  listEl.innerHTML = filteredCommands
    .map(
      (cmd, idx) => `
        <li role="option" aria-selected="${idx === 0}">
          <button type="button" class="cmd-item-btn ${idx === 0 ? 'is-selected' : ''}" data-cmd-idx="${idx}">
            <span>${cmd.label}</span>
            <span class="cmd-item-group">${cmd.group}</span>
          </button>
        </li>`
    )
    .join('');

  $$('.cmd-item-btn', listEl).forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-cmd-idx'));
      executeCommand(idx);
    });
  });
}

function updateCmdSelection(nextIdx) {
  const buttons = $$('.cmd-item-btn', $('#cmdk-results'));
  if (!buttons.length) return;
  cmdSelectedIndex = (nextIdx + buttons.length) % buttons.length;
  buttons.forEach((btn, idx) => {
    btn.classList.toggle('is-selected', idx === cmdSelectedIndex);
    btn.parentElement.setAttribute('aria-selected', String(idx === cmdSelectedIndex));
  });
  buttons[cmdSelectedIndex].scrollIntoView({ block: 'nearest' });
}

function executeCommand(idx) {
  const cmd = filteredCommands[idx];
  if (!cmd) return;
  const isModalCmd = cmd.keys.includes('ftth') || cmd.keys.includes('b2b') || cmd.keys.includes('fiber') || cmd.keys.includes('mobile') || cmd.keys.includes('cv ');
  if (!isModalCmd) closeModal();
  cmd.run();
}

function openCommandPalette() {
  const input = $('#cmdk-input');
  if (input) input.value = '';
  renderCommandList('');
  openModal($('#cmdk-modal'), input);
}

// --------------------------------------------------------------------------
// Initialization & Event Wiring
// --------------------------------------------------------------------------
function init() {
  applyTheme(currentTheme, false);
  applyLang(currentLang, false);

  // Mobile bar scroll separation
  const mobileBar = $('#mobile-bar');
  const onScroll = () => {
    if (mobileBar) mobileBar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Theme & language buttons
  $$('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));
  });

  $$('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  // Case study cards
  $$('[data-case-id]').forEach((card) => {
    card.addEventListener('click', () => openCaseModal(card.getAttribute('data-case-id')));
  });

  // Architecture blueprint tabs & SVG groups
  const layerOrder = ['cognitive', 'orchestration', 'deterministic', 'network'];
  $$('.blueprint-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectArchitectureLayer(tab.getAttribute('data-layer')));
    tab.addEventListener('keydown', (e) => {
      const idx = layerOrder.indexOf(tab.getAttribute('data-layer'));
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = layerOrder[(idx + 1) % layerOrder.length];
        selectArchitectureLayer(next);
        $(`#tab-${next}`)?.focus();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = layerOrder[(idx - 1 + layerOrder.length) % layerOrder.length];
        selectArchitectureLayer(prev);
        $(`#tab-${prev}`)?.focus();
      }
    });
  });

  $$('.svg-layer-group').forEach((grp) => {
    grp.addEventListener('click', () => selectArchitectureLayer(grp.getAttribute('data-layer')));
    grp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectArchitectureLayer(grp.getAttribute('data-layer'));
      }
    });
  });

  // Modals: CV, Command Palette, Backdrop click & Close buttons
  $('#open-cv-btn')?.addEventListener('click', () => openModal($('#cv-modal')));
  $('#contact-cv-btn')?.addEventListener('click', () => openModal($('#cv-modal')));
  $('#print-cv-btn')?.addEventListener('click', () => window.print());
  $$('[data-cmd-open]').forEach((btn) => btn.addEventListener('click', openCommandPalette));

  $$('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-backdrop')));
  });

  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  const cmdInput = $('#cmdk-input');
  cmdInput?.addEventListener('input', (e) => renderCommandList(e.target.value));
  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateCmdSelection(cmdSelectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateCmdSelection(cmdSelectedIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(cmdSelectedIndex);
    }
  });

  // Mobile navigation drawer toggle
  const menuBtn = $('#mobile-menu-toggle');
  const drawer = $('#mobile-drawer');
  const closeDrawer = () => {
    if (!drawer || !menuBtn) return;
    drawer.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  $$('.mobile-drawer .nav-link, .mobile-drawer .mobile-drawer-cmd').forEach((item) => {
    item.addEventListener('click', closeDrawer);
  });

  // Scroll-Spy for Editorial Top Navigation (tracks highest visible section near top)
  const navLinks = $$('.top-nav .nav-link, .mobile-drawer .nav-link');
  const sections = $$('.section-block');
  if (sections.length) {
    const updateActiveNav = () => {
      const marker = window.scrollY + window.innerHeight * 0.28;
      let activeId = sections[0].getAttribute('id');
      for (const sec of sections) {
        if (sec.offsetTop <= marker) activeId = sec.getAttribute('id');
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        activeId = sections[sections.length - 1].getAttribute('id');
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
      });
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // Subtle Staggered Section Reveal (only below the fold; respects reduced motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealSections = sections.slice(1);
    revealSections.forEach((sec) => sec.classList.add('is-pending'));
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.05 }
    );
    revealSections.forEach((sec) => revealObserver.observe(sec));
  }
}

init();
