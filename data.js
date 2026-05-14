const portfolioData = {
  personal: {
    name: "Artur Gemaque",
    fullName: "Artur Gemaque Rezende da Silva",
    roles: ["AEROSPACE ENGINEERING", "INNOVATION ECOSYSTEMS"],
    email: "eng.arturgemaque@gmail.com",
    phone: "+55 (47) 99913-3946",
    location: "Joinville, SC - Brazil",
    links: {
      github: "https://github.com/ArturGRS",
      linkedin: "https://linkedin.com/in/artur-gemaque"
    },
    intro: "Hello, my name is Artur. I am an Aerospace Engineering student at UFSC with a background in the Brazilian innovation ecosystem. My experience ranges from mapping startup communities and organizing international robotics hackathons to implementing AI-powered automation in industrial environments."
  },
  experience: [
    {
      company: "Grupo Alltech",
      role: "Innovation & AI Development Intern",
      period: "Jul 2025 – Present",
      description: "AI SDR Automation: Built an AI-driven Sales Development Representative that handles initial client outreach, qualifies leads autonomously, and feeds only high-intent prospects to the human sales team — increasing conversion rates and freeing SDR capacity for higher-value interactions. Cross-Department RPA: Responsible for identifying and automating repetitive workflows across multiple business units using n8n, Python, and REST API integrations."
    },
    {
      company: "Fab Lab Joinville",
      role: "Operations & Projects Intern",
      period: "Dec 2024 – Jun 2025",
      description: "Managed the full event pipeline: venue, sponsorship coordination (including Grupo Alltech), participant onboarding, and technical mentorship on AI model training. Organised the Brazil edition of the global LeRobot hackathon."
    },
    {
      company: "Join.Valle",
      role: "Innovation Mapping & Community Intern",
      period: "Nov 2023 – Nov 2024",
      description: "Managed three simultaneous innovation projects with a team of only three people, including programmes to foster entrepreneurship and connect emerging founders with senior mentors. Represented the institute at the largest national innovation events, building an understanding of where Brazil’s deep-tech frontier was moving."
    },
    {
      company: "Kosmos Rocketry",
      role: "Commercial Manager & Structures Analyst",
      period: "Mar 2023 – Oct 2024",
      description: "Developed Python scripts for structural stability calculations, aerodynamic simulations, and automated flight data analysis. Participated in national aerospace industry fairs, building early exposure to the propulsion and space sector."
    }
  ],
  projects: [
    {
      title: "Minimalist Personal Portfolio",
      category: "Sites",
      description: "A highly minimalist, zero-dependency personal portfolio designed as an interactive technical article. Built entirely with semantic HTML, CSS, and Vanilla JavaScript, featuring a dynamic JSON-based architecture and system-aware dark/light modes.",
      doodles: [
        {
          url: "assets/SobreMin.svg",
          style: "top: -20px; right: -250px; width: 200px;"
        }
      ]
    },
    {
      title: "AllConnect — AI for CNC",
      category: "Sites", // Categorizing roughly based on the user's categories: Projetos de ML, Projetos Fisicos, Sites, Automações
      description: "Flagship product at Grupo Alltech. Connects a generative AI model to industrial CNC machines to interpret sensor and operational data in natural language. Current focus: predictive maintenance module using time-series data from the AllConnect platform — academic thesis in progress at UFSC."
    },
    {
      title: "AI SDR Agent",
      category: "Automações",
      description: "Autonomous sales agent deployed in production at Alltech. Uses large language models to conduct first-contact outreach, qualify prospects, and route high-intent leads to the human sales team. Built with Python, n8n, and REST API integrations."
    },
    {
      title: "Le Robot ARM Hackathon",
      category: "Projetos Fisicos",
      description: "Organised the Brazil edition of the global LeRobot hackathon (Hugging Face / Fab Lab network). 40 participants, open-source robotic arm assembly and on-device AI model training. One of the first editions held outside the US and Europe."
    },
    {
      title: "Kosmos Rocketry — Structures",
      category: "Projetos de ML", // Using ML as a catch-all for Python computation here, though it's structural
      description: "Automation of structural stability and aerodynamic calculations for a 3 km-apogee competition rocket at UFSC. Stack: Python, mathematical modelling, computational physics."
    }
  ],
  university: [
    {
      title: "Iniciação Científica — Laboratório de IA",
      description: "Atuando em projetos de pesquisa e desenvolvimento no laboratório de Inteligência Artificial da universidade."
    },
    {
      title: "Kosmos Rocketry",
      description: "Membro da equipe de competição aeroespacial da UFSC, trabalhando no desenvolvimento de foguetes de competição."
    },
    {
      title: "Etech Jr.",
      description: "Atuação na empresa júnior, participando de projetos reais e desenvolvendo habilidades de gestão e tecnologia."
    },
    {
      title: "Renault Transformation Day 2024",
      description: "1st Place — IS/IT & Digital category. National corporate innovation challenge promoted by Renault Group Brazil, evaluating AI and digital transformation solutions across hundreds of submissions. Recognised for the AI lead-qualification system."
    },
    {
      title: "Global Shapers — WEF",
      description: "Selected as Curator/Member of the Joinville Hub, part of the World Economic Forum’s Global Shapers Community — a network of young leaders from 160+ countries working on local and global challenges. One of fewer than 10,000 active Shapers worldwide."
    }
  ],
  education: [
    {
      institution: "UFSC — Joinville",
      degree: "B.Sc. in Aerospace Engineering",
      period: "Expected: Dec 2028",
      description: "Center of Mobility Engineering (CEM). Active in competition teams and research extension projects focused on propulsion and autonomous systems."
    },
    {
      institution: "Asimov Academy",
      degree: "Python for Data Science & AI",
      period: "2024 – Present",
      description: "Focus: core Python, data pipelines, LLM integration, and AI-driven process automation."
    }
  ],
  skills: {
    ai: ["Agno Framework", "LangChain", "Hugging Face Transformers", "OpenAI API", "LLM prompt engineering", "RAG pipelines"],
    automation: ["Python", "n8n", "REST API", "Webhooks", "RPA workflows", "Omie ERP integration", "Supabase"],
    data: ["Pandas", "NumPy", "Git", "Docker (basic)", "SQL", "JSON/YAML pipelines"],
    engineering: ["Structural analysis (Python)", "Aerodynamic simulation", "3D Modelling (CAD)"]
  },
  events: [
    "Artificial Intelligence Summit Brazil — Staff / Organiser (2x)",
    "Startup Weekend — (4x)",
    "Maratona Lab Code — (3x)",
    "Upgrade in Artificial Intelligence Program — (1x)",
    "Space Br — Representing Kosmos Rocketry (3x)",
    "SQL Saturday 2026 - Joinville/SC — (1x)",
    "AWS User Group Joinville - Participant",
    "Startup Summit - (2x)",
    "Google Develops Group - (1x)",
    "Codecon - (1x)",
    "CemCode - (1x)",
    "Latin American Space Challenge (LASC) - (2x)",
    "Social Projects for Joinville - (16x)",
    "Arduino Day -(2x)",
    "Expoinovação - (2x)"
  ]
};

// Exporting to the window object so it can be used easily without module setups for a static site
window.portfolioData = portfolioData;
