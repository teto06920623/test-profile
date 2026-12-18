const PORTFOLIO_CONFIG = {
  profile: {
    name: "Teto",
    role: "Cloud & DevOps Student",
    university: "Horus University (HUE)",
    location: "Egypt",
    initials: "TE",
    bio: "Building automated cloud workflows, static web portfolios on GitHub Pages, and CI/CD pipelines using GitHub Actions."
  },

  contact: {
    email: "teto@example.com",
    github: "https://github.com/teto06920623",
    linkedin: "https://linkedin.com/in/teto06920623",
    repoUrl: "https://github.com/teto06920623/test-profile"
  },

  skills: [
    "Git & GitHub",
    "GitHub Actions (CI/CD)",
    "GitHub Pages",
    "HTML / CSS / JavaScript",
    "Cloud Fundamentals",
    "Automation"
  ],

  // أي مشروع تضيفه أو تعدّله هنا سيقرأه الـ Workflow تلقائياً عند كل push
  projects: [
    {
      id: "project_1_web",
      title: "Example Web App",
      description: "Live web link captured automatically as a screenshot in data/files/web/.",
      url: "https://example.com",
      tags: ["Web", "Auto Screenshot"]
    },
    {
      id: "project_2_pdf",
      title: "Sample PDF Document",
      description: "Direct PDF downloaded automatically to data/files/pdf/.",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      tags: ["PDF", "Auto Fetch"]
    },
    {
      id: "project_3_portfolio",
      title: "My Cloud Portfolio",
      description: "This portfolio itself, automatically deployed via GitHub Actions on push to main.",
      url: "https://teto06920623.github.io/test-profile/",
      tags: ["GitHub Pages", "CI/CD"]
    }
  ],

  // لتغطية متطلبات المشروع النهائي (بنود 5 و 6 في السلايد)
  cloudNotes: {
    architectureLines: [
      "GitHub Pages is free for public repositories and requires zero server maintenance.",
      "A VM runs continuously, needs OS patching and firewall setup, and costs money over time.",
      "For a static HTML/CSS/JS portfolio, GitHub Actions + GitHub Pages is faster, safer, and simpler."
    ],
    costAndCleanup: "Cost: $0/month using GitHub Pages and GitHub Actions free tier on a public repository. Clean-up: No VMs, storage disks, or public IPs created."
  },

  paths: {
    wordDir: "data/files/wored",
    pdfDir: "data/files/pdf",
    webDir: "data/files/web"
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_CONFIG;
} else {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
