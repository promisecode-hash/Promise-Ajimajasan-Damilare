/* DATA LAYER: all your content lives here. Edit this file only. */
window.App = window.App || {};
App.data = {
  profile: {
    name: "Promise Ajimajasan Damilare",
    initials: "PD",
    handle: "promisecode-hash",
    photo: "assets/images/profile.jpg",
    location: "Lagos, Nigeria",
    roles: ["Backend Developer", "C# / .NET Engineer", "Penetration Tester", "SOC Analyst", "Cybersecurity Professional", "Web Developer"],
    intro: "Backend developer in Lagos, Nigeria, building secure, scalable APIs with **C# and .NET**, and growing into **penetration testing, SOC analysis and cybersecurity**. I work with Clean Architecture, DDD, EF Core and JWT auth, and I run **Drey Digital Studio (TECHNERDOX)**, building websites for local businesses.",
    contactText: "Open to backend roles, cybersecurity opportunities and freelance projects."
  },
  links: {
    email: "promiseajiamajasandamilare@gmail.com",
    github: "https://github.com/promisecode-hash",
    linkedin: "https://www.linkedin.com/in/promise-ajimajasan-damilare-5499693b1",
    resume: "assets/resume.pdf"
  },
  skills: [
    "C#", ".NET", "ASP.NET Core", "EF Core", "Clean Architecture", "DDD", "JWT Auth", "Docker", "xUnit", "SQL", "Git", "REST APIs",
    "Pen Testing (Learning)", "Bug Bounty (Learning)", "SOC Analysis (Learning)", "OWASP Top 10 (Learning)", "Web Design"
  ],
  experience: [
    { org: "Drey Digital Studio (TECHNERDOX)", short: "DD", role: "Founder · Web Developer", when: "[Start year] – Present | Remote",
      points: ["Design and build websites for local businesses in Lagos.", "Handle client outreach, delivery and support end to end."] }
  ],
  projects: [
    { title: "TaskMaster API", text: "Task manager backend with authentication, clean layering and tests.", tags: ["C#", ".NET", "EF Core", "JWT"], url: "" },
    { title: "Ride Dispatch Platform", text: "Rider app, backend and admin dashboard for a dispatch business (in progress).", tags: [".NET", "Docker", "SQL"], url: "" }
  ],
  webPortfolio: [
    { title: "[Client Site 1]", text: "[Business type] — responsive website built for a Lagos business.", tags: ["Web Design", "Responsive"], url: "#" },
    { title: "[Client Site 2]", text: "[Business type] — landing page focused on calls, messages and bookings.", tags: ["Landing Page", "Frontend"], url: "#" },
    { title: "[Client Site 3]", text: "[Business type] — business site with services, gallery and contact.", tags: ["Business Site", "TECHNERDOX"], url: "#" },
    { title: "Honey Pen Portfolio", text: "Portfolio website built in Next.js for a content writer.", tags: ["Next.js", "Portfolio"], url: "#" }
  ],
  education: [
    { school: "Distinct Polytechnic", award: "National Diploma", note: "Also: Trade Test Certificate (NABTEB), Electrical & Electronics" }
  ],
  nav: [["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Web Portfolio", "#webportfolio"], ["Contact", "#contact"]]
};
