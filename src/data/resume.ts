export const profile = {
  name: "Mayank Bansal",
  role: "Senior Software Engineer",
  email: "mayankb2103@gmail.com",
  github: "https://github.com/mayankb2103",
  linkedin: "https://www.linkedin.com/in/mayankb2103/",
  site: "https://mayankb2103.github.io",
};

export const experience = [
  {
    company: "LinkedIn",
    location: "Remote, India",
    period: "Dec 2021 - Present",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Apr 2023 - Present",
        bullets: [
          "Spearheaded the India billing entity setup in LinkedIn Payments, coordinating product, design, QA, external partners, and a seven-member engineering team.",
          "Delivered UPI integration on LinkedIn's web platform with robust BillDesk connectivity and a seamless production rollout.",
          "Led the Tax Service migration from Oracle to MySQL with monitoring and failover mechanisms that enabled zero downtime.",
          "Owned third-party integration in ordering workflows to satisfy critical taxation compliance mandates.",
        ],
        skills: ["Java", "Workflow design", "REST APIs", "Technical leadership"],
      },
      {
        title: "Software Engineer",
        period: "Dec 2021 - Mar 2023",
        bullets: [
          "Designed a scalable rule engine for LinkedIn order receipts, codifying compliance requirements across tax jurisdictions.",
          "Created Python automation scripts and workflows that improved development and test productivity.",
        ],
        skills: ["Java", "Python", "Automation"],
      },
    ],
  },
  {
    company: "Samsung R&D Institute",
    location: "Delhi NCR, India",
    period: "Jul 2018 - Dec 2021",
    roles: [
      {
        title: "Lead Software Engineer",
        period: "Apr 2021 - Dec 2021",
        bullets: [
          "Designed an automated integration-test framework for a TV voice assistant using CI/CD systems, text-to-speech, GTest, and Selenium.",
          "Conceptualized and evaluated a WebAssembly-based far-field wake-word engine for Samsung TVs.",
        ],
        skills: ["C++", "CI/CD", "Selenium", "WebAssembly"],
      },
      {
        title: "Software Engineer",
        period: "Jul 2018 - Mar 2021",
        bullets: [
          "Integrated Google Assistant and Amazon Alexa SDKs into Samsung's C++-based Tizen TV framework for more than three million users.",
          "Developed Alexa Skills and Google Actions across client and AWS-backed services, including a seamless TV login flow.",
          "Launched named-entity recognition for media search from voice commands on AWS.",
        ],
        skills: ["C++", "AWS", "Python", "AI/ML"],
      },
    ],
  },
];

export const projects = [
  {
    slug: "myfinance",
    label: "Local-first product system",
    title: "myFinance",
    summary:
      "A private household-finance system of record built around source evidence, historical integrity, visible staleness, and safe release replay.",
    href: "/projects/myfinance/",
    tags: ["System design", "Reliability", "Privacy"],
  },
  {
    slug: "pedestrian-tracking",
    label: "Computer vision research",
    title: "Pedestrian Detection & Tracking",
    summary:
      "A team-led IIT Delhi project that created a real-road pedestrian dataset and optimized Faster R-CNN for Indian driving conditions.",
    href: "/projects/pedestrian-tracking/",
    tags: ["Deep learning", "Object detection", "Leadership"],
  },
  {
    slug: "matrixcaps-point",
    label: "Research prototype",
    title: "Matrix Capsules for Point Clouds",
    summary:
      "An open TensorFlow experiment applying capsule-network ideas to ModelNet40 point-cloud classification.",
    href: "/projects/matrixcaps-point/",
    tags: ["TensorFlow", "3D vision", "Experimentation"],
  },
];

export const education = {
  degree: "B.Tech in Electrical Engineering",
  school: "Indian Institute of Technology Delhi",
  period: "2014 - 2018",
  detail: "GPA: 7.53",
};

export const awards = [
  "LBP India AI Hackathon winner for a GitHub PR summary generator",
  "LinkedIn On-call Champion (2024)",
  "Employee of the Quarter (Q4 2022), LinkedIn",
  "Employee of the Quarter (Q2 2020), Samsung",
  "Best Project of the Year (2020), Samsung",
];

export const certifications = [
  "Deep Learning Specialization - Coursera",
  "Professional Software Certification - Samsung",
];
