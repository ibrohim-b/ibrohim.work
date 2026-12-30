/**
 * Interactive Object-Frame Portfolio — Ibrohim Bahritidinov (ibrohim.work)
 * -----------------------------------------------------------------------
 * Migrated to the framed.bio template using portfolio & CV data.
 * Coordinates are percentages relative to assets/scene.png.
 */
window.SITE_DATA = {
  profile: {
    name: "Ibrohim Bahritidinov",
    domain: "ibrohim.work",
    role: "Software Developer & Robotics Engineer",
    tagline: "Building deterministic optimization systems, storage engines, Rust CLIs, and competition robotics.",
    links: [
      { label: "GitHub", url: "https://github.com/ibrohim-b" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/bahritidinov-ibrohim/" },
      { label: "Telegram", url: "https://t.me/what_a_view" },
      { label: "Email", url: "mailto:ibo.bahritidinov@gmail.com" },
      { label: "CV.pdf", url: "https://ibrohim.work/CV" }
    ]
  },

  boxes: [
    {
      id: "awards",
      label: "Awards",
      // Trophy on the left side of the shelf
      coords: { left: 23.5, top: 28.6, width: 11.4, height: 11.2 },
      eyebrow: "RECOGNITION // TROPHY_01",
      title: "Awards & Honors",
      summary: "Hackathons, solution labs, and international engineering competitions.",
      entries: [
        {
          title: "3rd / 60 Teams — National AI Hackathon (Tashkent)",
          meta: "2026 · IT Park × AI Alliance",
          description: "Built LAGRANGE Rx, a regulatory-aware pharma profit decision system with a multi-period MILP + CVaR core and non-hallucinating solver Copilot.",
          tags: ["LAGRANGE Rx", "MILP / CVaR", "AI"]
        },
        {
          title: "1st Place — Oogway Lab Hackathon",
          meta: "2026",
          description: "Won 1st place for MediaGit, a content-addressed VCS for heavy .psd and .blend assets built with FastCDC, SHA-256, and Zstd.",
          tags: ["MediaGit", "FastCDC", "1st Place"]
        },
        {
          title: "1st Place (Sole Winner) — Farovon × Accelerate Prosperity Solution Lab",
          meta: "2025",
          description: "Selected as the sole winning solution at the Farovon × Accelerate Prosperity Solution Lab.",
          tags: ["Solution Lab", "1st Place"]
        },
        {
          title: "2nd Place (Tajikistan) & Global Nominee — NASA Space Apps Challenge",
          meta: "2025 · Senior Software Engineer",
          description: "Engineered EMBER, an evidence map comparing proposed spacecraft fire conditions against 1,678 normalized NASA PSI records.",
          tags: ["NASA Space Apps", "Global Nominee"]
        },
        {
          title: "Team Leader & Senior Engineer — FIRST Global Robotics Challenge",
          meta: "2024 · Tajikistan National Robotics Team",
          description: "Led Tajikistan's national robotics team at the FIRST Global Challenge as Team Leader and Senior Engineer.",
          tags: ["FIRST Global", "Robotics", "Leadership"]
        },
        {
          title: "6th Place & Global Nominee — NASA Space Apps Challenge",
          meta: "2024",
          description: "Earned Global Nominee honors at the 2024 NASA Space Apps Challenge.",
          tags: ["NASA Space Apps", "Global Nominee"]
        }
      ]
    },
    {
      id: "certificates",
      label: "Certificates",
      // Framed certificate in the middle of the shelf
      coords: { left: 41.0, top: 32.6, width: 14.3, height: 7.4 },
      eyebrow: "CREDENTIALS // CERT_02",
      title: "Certificates & Trainings",
      summary: "Verified mentorship awards, international credentials, and technical trainings.",
      entries: [
        {
          title: "FIRST Global Robotics Challenge — Mentor & Team Lead",
          meta: "2024 · International",
          description: "Team Leader and Senior Engineer in Tajikistan's National Robotics Team; Mentor of Volunteers and Social Project Awardee.",
          tags: ["FIRST Global", "Robotics", "Social Project Awardee"]
        },
        {
          title: "Technovation Girls — Idea & IT Mentor",
          meta: "2024 – 2026 · Volunteering",
          description: "Mentored student teams through product ideation, software architecture, and technical implementation.",
          tags: ["Technovation", "IT Mentor", "Volunteering"]
        },
        {
          title: "NASA Space Apps Challenge — 2x Global Nominee",
          meta: "2024 & 2025 · NASA",
          description: "Twice recognized as a Global Nominee for scientific data and space engineering solutions.",
          tags: ["NASA", "Global Nominee"]
        },
        {
          title: "REV Robotics Engineering",
          meta: "2024 · Competition Robotics",
          description: "Hands-on training in REV Robotics hardware, drivetrain systems, and competition robot control.",
          tags: ["REV Robotics", "Hardware", "Control"]
        },
        {
          title: "Android from Scratch — IT-Run Android Course",
          meta: "2022 · IT-Run",
          description: "Structured Android development course covering core mobile architecture and app engineering.",
          tags: ["Android", "IT-Run", "Mobile"]
        },
        {
          title: "Self-Taught Systems & Web Trainings",
          meta: "2017 – 2026",
          description: "Python Programming (2017), Flutter Development (2025), React + TypeScript (2025), and Rust & Systems CLI/storage tools (2025–2026).",
          tags: ["Python", "Flutter", "React + TS", "Rust"]
        }
      ]
    },
    {
      id: "education",
      label: "Education",
      // Books on the right side of the shelf
      coords: { left: 57.2, top: 30.7, width: 9.2, height: 9.2 },
      eyebrow: "ACADEMICS // EDU_03",
      title: "Education",
      summary: "University studies, high school honors, and robotics mentorship.",
      entries: [
        {
          title: "B.Sc. in Computer Science — INHA University in Tashkent",
          meta: "2026 – Present · SOCIE School · International Student",
          description: "1st-year Computer Science undergraduate in the School of Computer and Information Engineering (SOCIE) in Tashkent, Uzbekistan.",
          tags: ["B.Sc. CS", "SOCIE", "INHA Tashkent"]
        },
        {
          title: "High School Diploma — Silver Medal (4.88 / 5.00 GPA)",
          meta: "2023 – 2026 · Russian-Tajik School named after A.P. Chekhov",
          description: "Graduated with Silver Medal honors while competing internationally in robotics and hackathons.",
          tags: ["Silver Medal", "4.88 / 5.00 GPA"]
        },
        {
          title: "Mentor of Robotics Club — American Space Khujand",
          meta: "Summer 2022 & 2024 – 2026",
          description: "Taught and mentored students in robotics engineering, problem solving, and team competition readiness.",
          tags: ["Robotics Club", "American Space Khujand"]
        }
      ]
    },
    {
      id: "about",
      label: "About me",
      // Subject's face / portrait
      coords: { left: 47.6, top: 43.2, width: 10.6, height: 9.0 },
      eyebrow: "SUBJECT // PERSON_00",
      title: "Ibrohim Bahritidinov",
      summary: "Software Developer & Robotics Engineer based in Tashkent, Uzbekistan (B.Sc. CS @ INHA).",
      entries: [
        {
          title: "What I Build",
          meta: "Tashkent, UZ · React · TypeScript · Python · Rust",
          description: "Building deterministic optimization systems, content-addressed storage engines, zero-bloat Rust CLI tools, and competition robotics.",
          tags: ["Rust", "Python", "TypeScript", "React", "Robotics"]
        },
        {
          title: "Engineering Focus & Freelance",
          meta: "2023 – Present · Systems & Applied AI",
          description: "Multi-period MILP + CVaR decision cores with verifiable copilots, FastCDC + Zstd storage pipelines, and freelance automation/mobile systems (Roller co., Donbass Konditer LLC).",
          tags: ["MILP / CVaR", "FastCDC", "Flutter", "Automation"]
        }
      ],
      showProfileLinks: true
    },
    {
      id: "projects",
      label: "Projects",
      // MacBook on the desk
      coords: { left: 44.5, top: 54.2, width: 15.6, height: 7.7 },
      eyebrow: "WORK // LAPTOP_04",
      title: "Projects",
      summary: "Selected optimization engines, storage systems, and CLI tools.",
      entries: [
        {
          title: "LAGRANGE Rx",
          meta: "2026 · 3rd / 60 Teams · Team 423IN (Private)",
          description: "Regulatory-aware pharma profit decision system: multi-period MILP + CVaR core (Rules-as-Code), Document AI, and non-hallucinating solver Copilot.",
          tags: ["Python", "MILP / CVaR", "Document AI"]
        },
        {
          title: "MediaGit // FastCDC",
          meta: "2026 · 1st Place · Oogway Lab",
          description: "VCS for heavy .psd and .blend assets. Rebuilt with FastCDC content-defined chunking, SHA-256 addressing, and Zstd compression.",
          tags: ["FastCDC", "SHA-256", "Zstd"],
          link: { label: "GitHub Repo", url: "https://github.com/ibrohim-b/cdc" }
        },
        {
          title: "EMBER",
          meta: "2025 · NASA Space Apps Global Nominee",
          description: "Evidence map comparing proposed spacecraft fire conditions against 1,678 normalized NASA PSI records across 261 solid-material flight tests.",
          tags: ["NASA PSI", "Data Mapping", "Space Apps"],
          link: { label: "GitHub Repo", url: "https://github.com/itsamirkhon/EMBER" }
        },
        {
          title: "minesweeper-cli",
          meta: "Rust · Open Source",
          description: "Fast, zero-bloat terminal Minesweeper written in Rust with customizable grids and WASD/arrow keyboard navigation.",
          tags: ["Rust", "CLI", "Terminal"],
          link: { label: "GitHub Repo", url: "https://github.com/ibrohim-b/minesweeper-cli" }
        },
        {
          title: "Freelance Automation & Mobile Systems",
          meta: "2024 – 2025 · Local Freelance",
          description: "Automation bot for routine work processes at Roller co. (2024) and mobile User Account Management System for Donbass Konditer LLC (2024–2025).",
          tags: ["Automation", "Flutter", "Mobile"]
        }
      ]
    }
  ]
};
