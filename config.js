/**
 * PORTFOLIO CONFIGURATION
 * Edit the values below to personalize your entire portfolio.
 */
const PORTFOLIO_CONFIG = {
  profile: {
    name: "Alfred Ace Bagangan",
    handle: "alfredace",
    role: "Computer Engineer & Systems Specialist",
    photo: "assets/profile.jpg",
    birthday: "March 13, 1999",
    degree: "Bachelor of Science in Computer Engineering",
    school: "International School of Asia and the Pacific",
    certification: "TESDA CSS NC II — Computer Hardware & Software Technician",
    tagline: "Specializing in LAN-based systems, Cloudflared reverse tunneling, Kubernetes (k3s) clustering, cloud administration, and end-to-end hardware & CCTV infrastructure.",
    bio: [
      "I'm Alfred Ace Bagangan, a Bachelor of Science in Computer Engineering graduate from the International School of Asia and the Pacific and a TESDA CSS NC II certified Computer Hardware and Software Technician & Troubleshooter.",
      "I specialize in LAN-based systems, Cloudflared reverse tunneling, and Kubernetes (k3s) clustering, alongside hands-on administration in Google Workspace and Microsoft Azure. Beyond servers and networks, I have supervised and operated CCTV systems from installation to daily operation, and I also work with Adobe Photoshop, Premiere Pro, and InDesign."
    ],
    location: "Philippines",
    status: "Available for new opportunities",
    email: "baganganace@gmail.com",
    resumeUrl: "#",
    stats: [
      { value: "BS CpE", label: "Computer Engineering (ISAP)" },
      { value: "CSS NC II", label: "TESDA Certified Technician" },
      { value: "k3s & LAN", label: "Clustering & Tunneling" }
    ],
    socials: [
      { name: "GitHub", url: "https://github.com/baganganacedev", icon: "github" },
      { name: "Instagram (@engr.dazeee)", url: "https://instagram.com/engr.dazeee", icon: "instagram" },
      { name: "baganganace@gmail.com", url: "https://mail.google.com/mail/?view=cm&fs=1&to=baganganace@gmail.com", icon: "mail" }
    ]
  },

  terminalLines: [
    { cmd: "whoami", out: "Alfred Ace Bagangan — Computer Engineer" },
    { cmd: "cat specialization.txt", out: "LAN Systems | Cloudflared Reverse Tunneling | Kubernetes (k3s)" },
    { cmd: "cat certs.txt", out: "BS CpE (ISAP) • TESDA CSS NC II Certified" }
  ],

  skills: [
    {
      category: "Systems Development & Databases",
      items: [
        "Laravel (PHP MVC)",
        "ReactJS",
        "SQL / MariaDB",
        "Docker Desktop",
        "Traefik Reverse Proxy"
      ]
    },
    {
      category: "Networking & Infrastructure",
      items: [
        "LAN-Based Systems",
        "Cloudflared Reverse Tunneling",
        "Kubernetes (k3s) Clustering",
        "Network Setup & Troubleshooting"
      ]
    },
    {
      category: "Cloud & Enterprise Platforms",
      items: [
        "Microsoft Azure",
        "Google Workspace",
        "System Administration"
      ]
    },
    {
      category: "Hardware, CCTV & Servicing",
      items: [
        "TESDA CSS NC II Certified",
        "Computer Hardware & Software Troubleshooting",
        "CCTV Installation & Deployment",
        "CCTV Supervision & Operation"
      ]
    },
    {
      category: "AI & Developer Tools",
      items: [
        "Gemini 4 NEON",
        "Antigravity CLI"
      ]
    },
    {
      category: "Creative, Media & Field Ops",
      items: [
        "Adobe Photoshop",
        "Adobe Premiere Pro",
        "Adobe InDesign",
        "Drone Piloting (DJI Mavic Pro, DJI Mini 3)",
        "Photography & Event Sound Operations"
      ]
    }
  ],

  projects: [
    {
      id: "isap-htm-engine",
      title: "ISAP HTM Engine — Hotel & Restaurant Management System",
      category: "web",
      year: "2026",
      featured: true,
      image: "assets/project-htm.jpg",
      summary: "LAN-deployed Laravel MVC management platform built for the Hospitality and Tourism Management department to handle inventory, simulation hotel rooms, dining labs, and facility scheduling.",
      details: "Developed and deployed on the campus LAN using the Laravel MVC framework and MariaDB for the Hospitality and Tourism Management (HTM) department. Features real-time room status analytics, simulation hotel room reservations, culinary & dining laboratory venue scheduling, laboratory equipment inventory & health tracking, and role-based user access control.",
      tech: ["Laravel", "PHP MVC", "MariaDB", "LAN Deployment", "Inventory & Facility Mgmt"],
      liveUrl: "",
      repoUrl: "",
      metrics: "LAN • Hospitality & Tourism Dept."
    },
    {
      id: "grms-v2",
      title: "GRMS v2.1 — Guidance Record Management System",
      category: "web",
      year: "2026",
      featured: true,
      image: "assets/project-grms.jpg",
      summary: "LAN-deployed guidance office management platform built with ReactJS and routed via Traefik for student records, counseling sessions, appointments, and announcements.",
      details: "Built with ReactJS and deployed on the local area network (LAN) behind Traefik reverse proxy for reliable internal service routing and data privacy. Includes a centralized admin dashboard, student records management, counseling appointment scheduling, digital forms, internal messaging, announcements, reporting, and role-based access control.",
      tech: ["ReactJS", "Traefik", "LAN Deployment", "RBAC", "Records Management"],
      liveUrl: "",
      repoUrl: "",
      metrics: "LAN • Guidance & Counseling"
    }
  ],

  experience: [
    {
      role: "ICT Staff — Systems Developer & CCTV Operator",
      company: "Medical Colleges of Northern Philippines, Inc. — International School of Asia and the Pacific, Inc.",
      period: "2025 — Present",
      location: "MCNP-ISAP",
      highlights: [
        "Specialize in institutional Systems Development and Operations across web applications and internal platforms.",
        "Perform Systems Administration, LAN-based systems management, and Network Troubleshooting.",
        "Supervise and operate campus CCTV systems end-to-end, from physical installation and configuration to daily monitoring and maintenance.",
        "Operate drones (DJI Mavic Pro, DJI Mini 3) for institutional aerial coverage and documentation."
      ]
    },
    {
      role: "ICT & Office of Student Services Intern",
      company: "MCNP-ISAP",
      period: "July 2024 — September 2024",
      location: "ICT Office & The Quill Publication",
      highlights: [
        "Supported technical teams in the ICT Office, operating live sound systems and audio-visual setups for campus events.",
        "Interned in the Office of Student Services and served as Primary Photographer for the school's official publication, \"The Quill\"."
      ]
    }
  ]
};
