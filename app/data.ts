export const social = {
  email: "madinakbari@gmail.com",
  github: "https://github.com/Madina220041162",
  linkedin: "",
};
export const intro =
  "Computer Science & Engineering undergraduate exploring artificial intelligence, cybersecurity, and the intersection of technology and human-centered innovation.";
export const bio = [
  "I am a Computer Science and Engineering undergraduate at the Islamic University of Technology in Bangladesh, with interests in artificial intelligence, machine learning, cybersecurity, and software engineering.",
  "My experience spans academic research, full-stack development, networking, and university leadership. I am particularly interested in developing intelligent, secure, and human-centered technological solutions.",
  "Through research, practical projects, and collaborative initiatives, I aim to contribute to meaningful technological innovation while pursuing advanced academic studies.",
];
export type Work = {
  name: string;
  type: string;
  role: string;
  summary: string;
  stack: string;
  categories: string[];
  image?: string;
  repo?: string;
  demo?: string;
};
export const research: Work[] = [
  {
    name: "A Multilingual Approach to Personalized Story Generation for Children Using Large Language Models",
    type: "Undergraduate thesis",
    role: "Ongoing undergraduate research",
    summary:
      "A parent-mediated personalized story generation system that explores multilingual large language models and child-centered storytelling. The project focuses on age-appropriate content, personalization, parent feedback, and interactive storytelling.",
    stack:
      "React Native, Expo, FastAPI, SQLite, Python, Large Language Models, Qwen",
    categories: ["AI & Research"],
  },
  {
    name: "Bird Species Classification Using Machine Learning",
    type: "Islamic University of Technology · 2026",
    role: "Manuscript submitted to ICCIT 2026, unpublished",
    summary:
      "Compared five classification approaches on CUB-200-2011 using HOG, LBP, color histograms, and ResNet-18 embeddings.",
    stack: "CUB-200-2011, HOG, LBP, ResNet-18",
    categories: ["AI & Research"],
  },
];
export const accuracy = [36.36, 79.55];
export const projects: Work[] = [
  {
    name: "BookMySeat",
    type: "Reservation Application",
    role: "Full-Stack Developer",
    summary:
      "Developed the React frontend and Spring Boot backend for a seat reservation application.",
    stack: "Spring Boot, React, PostgreSQL, Google OAuth",
    categories: ["Full-Stack", "Backend"],
  },
  {
    name: "Weavora",
    type: "Academic Platform",
    role: "Backend Developer",
    summary:
      "Contributed to a Google Classroom-inspired academic course platform.",
    stack: "TypeScript, React, Tailwind CSS",
    categories: ["Backend"],
  },
  {
    name: "StackShare",
    type: "Device Lending Platform",
    role: "Database and Frontend Developer",
    summary:
      "Developed the SQL database and frontend for borrower and owner dashboards.",
    stack: "SQL, React, Node.js, Express",
    categories: ["Full-Stack"],
  },
  {
    name: "CoWork",
    type: "Booking API",
    role: "ICT Fest Hackathon",
    summary:
      "Developed shared workspace booking functionality with scheduling overlap checks and hourly pricing.",
    stack: "FastAPI, SQLite, Docker",
    categories: ["Backend"],
  },
  {
    name: "PookiePing",
    type: "Web Security Lab",
    role: "Cybersecurity",
    summary:
      "Evaluated HTML sanitization, password hashing, and JWT middleware in a web application.",
    stack: "React, Node.js, MongoDB",
    categories: ["Cybersecurity"],
  },
  {
    name: "InkVault Wiki",
    type: "Collaborative team wiki",
    role: "Backend Developer · Collaboration",
    summary:
      "Contributed to the C#/.NET backend architecture and APIs for a collaborative team wiki.",
    stack: "C#, .NET",
    categories: ["Backend"],
  },
];
export const skills = [
  [
    "AI & Machine Learning",
    "Python, PyTorch, scikit-learn, LLMs, computer vision",
  ],
  ["Networking & Security", "Cisco IOS, IPv4, VLANs, RIP, OSPF, ACLs, JWT"],
  [
    "Software Engineering",
    "HTML, CSS, JavaScript, TypeScript, React, React Native, C, C++, C#, .NET, Java, FastAPI",
  ],
  ["Tools & Databases", "SQL, PostgreSQL, SQLite, Docker, Git, LaTeX"],
];
export const experience = [
  [
    "Networking Intern — CCNA Training",
    "Infosoft Valley Ltd., Dhaka · 15 September – 9 October 2026",
    "Configured Cisco routers and switches, IPv4 addressing and subnets, VLAN trunks and RIP/OSPF routing. Set up DHCP, DNS and ACLs. Troubleshot networks using Cisco Packet Tracer.",
  ],
  [
    "Backend Developer",
    "InkVault Wiki",
    "Contributed to C#/.NET backend architecture and collaborated on API development.",
  ],
  ["Teaching Assistant", "Asian University for Women · November–December 2022"],
  ["Instructor and Civic Work", "Mazar-e-Sharif and online · 2019–2021"],
  ["University Librarian", "Jawzjan University · January–September 2019"],
];
export const leadership = [
  [
    "IUT Robotics Society",
    "Head of Digital Media — Executive Committee, 2026–2027",
  ],
  [
    "International Students Club — IUT",
    "Vice President, August 2026–Present",
    "Director of Welfare & Wellbeing, January–December 2026",
    "Represented international students and coordinated welfare and cross-cultural initiatives.",
  ],
  [
    "Model of Islamic Cooperation — IUT",
    "Vice President, January–December 2026",
    "General Member, January–December 2024",
    "Led committee governance, diplomatic simulations and academic debate.",
  ],
];
export const education = [
  [
    "B.Sc. in Computer Science and Engineering",
    "Islamic University of Technology, Bangladesh",
    "2023–September 2027 (expected)",
  ],
  [
    "Pre-University Studies",
    "Asian University for Women, Chittagong, Bangladesh",
    "February 2022–August 2023",
  ],
  [
    "Secondary School Diploma",
    "Maqsad Allah High School, Mazar-e-Sharif, Afghanistan",
    "2019",
  ],
];
export const honors = [
  ["Best Speaker in Technology", "IUT International Event, October 2024"],
  [
    "Best Delegate",
    "Model United Nations, Asian University for Women, July 2022",
  ],
];
export const languages = [
  "Dari — Native",
  "Pashto — Fluent",
  "English — Advanced",
  "Bengali — Beginner",
  "French — Beginner",
];

export const portrait: string = "";
