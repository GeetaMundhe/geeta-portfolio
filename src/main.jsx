import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Code2,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  MonitorSmartphone,
  Sparkles,
  Workflow
} from "lucide-react";
import "./styles.css";


const skills = [
  [
    "React & JavaScript",
    [
      "React.js",
      "JavaScript / ES6+",
      "React Hooks",
      "useState & useEffect",
      "useContext",
      "Context API",
      "Reusable Components",
      "React.lazy & Suspense",
      "useMemo & useCallback"
    ]
  ],
  [
    "API & Frontend Integration",
    [
      "REST API Integration",
      "AJAX",
      "JSON",
      "Dynamic Data Rendering",
      "API Error Handling",
      "HTML5",
      "CSS3 / SCSS",
      "Bootstrap 4 / 5",
      "jQuery"
    ]
  ],
  [
    "Responsive UI & Tools",
    [
      "Mobile-First Design",
      "Responsive Web Design",
      "Flexbox & CSS Grid",
      "Figma to HTML",
      "Cross-Browser Testing",
      "Chrome DevTools",
      "Git & GitHub",
      "WordPress",
      "SEO Fundamentals"
    ]
  ]
];





const experience = [
  {
    company: "The Alchemist Ark Pvt. Ltd.",
    date: "May 2025 – Present",
    role: "Frontend Developer",
    detail:
      "Developing responsive, data-driven interfaces for wealth-tech and financial-planning platforms, focusing on reusable components, performance, accessibility and modern frontend technologies.",

    projects: [
      {
        name: "MoneyWorks4Me",
        link: "https://www.moneyworks4me.com/",
        description:
          "Wealth research and investment platform offering stock and mutual fund research, screeners, portfolio tools, dashboards, reports and financial calculators.",

        contributions: [
          "Built reusable interfaces using React.js, JavaScript, TypeScript, HTML5, CSS3, SCSS and Bootstrap.",
          "Developed dynamic dashboards, screeners, listing pages, portfolio tools, reports and financial calculators.",
          "Led frontend development of Portfolio Verdict Reports with Puppeteer PDF exports.",
          "Built an auto-filled agreement workflow using PHPWord.",
          "Contributed to site-wide theme migration, responsive improvements, and React and Node.js upgrades.",
          "Improved accessibility, SEO and production quality through ARIA, keyboard navigation, Lighthouse audits, canonical URLs and debugging."
        ],

        modules: [
          "Stock Screener",
          "Company Detail Pages",
          "Mutual Fund Screener",
          "Investment Dashboard",
          "Portfolio Manager",
          "Watchlist",
          "Financial Planning",
          "Calculators",
          "Portfolio Verdict Report"
        ],

        technologies: [
          "React.js", "JavaScript", "TypeScript", "HTML5",
          "CSS3", "SCSS", "Bootstrap", "PHP", "Node.js", "Puppeteer"
        ]
      },

      {
        name: "Third Rock Wealth",
        link: "https://thirdrockwealth.com/",
        description:
          "Mutual fund distribution and financial-planning platform covering fund research, financial calculators, client onboarding, risk profiling, goal planning, KYC verification and investment workflows.",

        contributions: [
          "Built responsive interfaces using HTML5, CSS3, Vanilla JavaScript and reusable frontend patterns.",
          "Developed fund screeners, fund-detail pages, comparison tools, portfolio-overlap tools, watchlists and financial calculators.",
          "Integrated PHP JSON APIs using Fetch API to display dynamic fund, portfolio, session and customer information.",
          "Contributed to registration, risk profiling, financial goals, fund planning, KYC verification and investment workflows.",
          "Implemented validation, authentication-aware UI states, accessibility, SEO-friendly routing, error handling and cross-browser compatibility.",
          "Performed AI-assisted testing with manual verification."
        ],

        modules: [
          "Fund Screener",
          "Fund Detail Pages",
          "Fund Comparison",
          "Portfolio Overlap",
          "Watchlist",
          "Calculators",
          "Risk Profiling",
          "Goal Planning",
          "KYC Verification"
        ],

        technologies: [
          "HTML5", "CSS3", "JavaScript",
          "Bootstrap", "Fetch API", "PHP JSON API"
        ]
      }
    ]
  },

  {
    company: "HMX Media",
    date: "May 2021 – November 2023",
    role: "Frontend Developer",
    detail:
      "Developed interactive and responsive web experiences for global product visualization projects, collaborating with design, development and modeling teams.",

    projects: [
      {
        name: "Dell",
        description:
          "Worked on interactive product visualization experiences and frontend modules for Dell.",

        contributions: [
          "Developed responsive frontend interfaces and interactive product modules.",
          "Implemented UI interactions and worked on product visualization features.",
          "Collaborated with the modeling team to coordinate frontend and 3D product integration."
        ],

        modules: [
          "Product Visualization",
          "Interactive Modules",
          "Responsive UI"
        ],

        technologies: [
          "HTML5", "CSS3", "JavaScript", "jQuery"
        ]
      },

      {
        name: "Mizuro",
        description:
          "Contributed to interactive product visualization and frontend development.",

        contributions: [
          "Developed frontend interfaces and interactive product experiences.",
          "Worked with the RT team on modeling-related integration.",
          "Checked zoom-in and zoom-out interactions and investigated jerky transitions and product behavior issues."
        ],

        modules: [
          "Product Visualization",
          "Zoom Interactions",
          "Interactive UI"
        ],

        technologies: [
          "HTML5", "CSS3", "JavaScript", "jQuery"
        ]
      },

      {
        name: "Royal Enfield",
        description:
          "Contributed to frontend implementation for interactive product experiences.",

        contributions: [
          "Developed and maintained responsive frontend components.",
          "Implemented interactive UI elements and supported product visualization workflows.",
          "Collaborated with team members to maintain UI quality and functionality."
        ],

        modules: [
          "Product UI",
          "Interactive Modules",
          "Responsive Interfaces"
        ],

        technologies: [
          "HTML5", "CSS3", "JavaScript", "jQuery"
        ]
      }
    ]
  },

  {
    company: "The Alchemist Ark",
    date: "June 2017 – May 2021",
    role: "Frontend Developer",
    detail:
      "Built responsive websites and web interfaces using HTML5, CSS3, JavaScript, Bootstrap and jQuery. Worked on website development, reusable UI components, responsive layouts, email templates and WordPress websites, ensuring cross-browser compatibility and pixel-perfect implementation."
  }
];



const projects = [
  {name:"MoneyWorks4Me", type:"Finance platform · Front-end development", desc:"UI enhancements and responsive interface work across PHP/PHTML, JavaScript, HTML, CSS and Bootstrap.", tags:["PHP / PHTML","Reactjs","API","Redux"] , art:"finance"},
  {name:"Dell", type:"Product experience · HMX Media", desc:"Front-end module implementation and product interaction checks for a global technology brand.", tags:["HTML","CSS","JavaScript", "Ajax", "Jquery"], art:"dell"},
 {name:"Mizuno", type:"Digital product experience · HMX Media", desc:"Worked on module callouts and collaborated with the modelling team on product presentation and interactions.", tags:[" REST APIs","JavaScript","Photoshop"], art:"mizuno"},
  {name:"Royal Enfield", type:"Automotive · HMX Media", desc:"Contributed to product experience implementation and reviewed zoom-in / zoom-out behaviour.", tags:["Git & GitHub","Context API", "Postman"], art:"royal"},
  {name:"WS Bakers", type:"Independent website project", desc:"A cake-shop website concept with product browsing, ordering flow and WhatsApp-based order enquiries.", tags:["React","Vite","Responsive UI", "Figma"], art:"bakers"},
  {name:"WordPress & Email Templates", type:"Web publishing", desc:"Responsive website pages, WordPress implementations and email templates built with attention to layout and compatibility.", tags:["WordPress","HTML Email","SEO","SASS/ SCSS","Tailwind CSS"], art:"wordpress"}
];

function SectionTitle({eyebrow, children}) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{children}</h2><i /></div>;
}
function App() {
  

useEffect(() => {
  const blocks = document.querySelectorAll(
    ".section-title, .expertise-card, .skill-col, .timeline-item, .principle, .capability-card, .project-card, .wp-card, .education-item, .contact-details, .contact-copy"
  );

  blocks.forEach((block) => {
    block.classList.add("scroll-reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  blocks.forEach((block) => observer.observe(block));

  return () => observer.disconnect();
}, []);





  return <main>
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-inner reveal">
        
        <h1>Geeta <em>Nagargoje</em></h1>
        <p className="hero-role">Senior Front-End Developer <b>|</b> UI Developer <b>|</b> React.js Developer <b>|</b> Web Developer</p>
        <p className="intro">I build responsive, accessible and visually polished web experiences. With 7+ years of front-end development experience, I turn designs into clean, user-friendly interfaces using modern web technologies.</p>
        <div className="hero-actions">
          <a className="btn gold" href="./geeta_UI _dev_resume.pdf" target="_blank">  Download CV <ArrowUpRight size={15}/></a>
          <a className="btn outline" href="#projects">View Projects <ArrowUpRight size={15}/></a>
        </div>
        <div className="hero-meta"><span><MapPin size={13}/> Pune, India</span><span><Code2 size={13}/> 7+ Years Experience</span><span><Sparkles size={13}/> UI focused</span></div>
      </div>
      
    </section>

    <section className="expertise section-dark">
      <div className="container">
        <SectionTitle eyebrow="WHAT I DO">Professional Expertise</SectionTitle>
        <div className="expertise-grid">
          {[
            [Code2,"Front-End Development","Building responsive, pixel-accurate interfaces using HTML5, CSS3, JavaScript, Bootstrap and React."],
            [MonitorSmartphone,"Responsive UI Development","Creating mobile-first layouts and consistent experiences across browsers, screen sizes and devices."],
            [Layers3,"WordPress & Web Publishing","Developing and maintaining WordPress websites, custom pages, landing pages and HTML email templates."],
            [Workflow,"UI Implementation","Translating Figma designs into clean, accessible interfaces with attention to detail and usability."]
          ].map(([Icon,title,desc])=><article className="expertise-card" key={title}><div className="icon-orb"><Icon size={18}/></div><h3>{title}</h3><p>{desc}</p></article>)}
        </div>
      </div>
    </section>

    <section className="skills section-black">
      <div className="container">
        <SectionTitle eyebrow="MY TOOLKIT">Technical Skills</SectionTitle>
        <div className="skills-grid">{skills.map(([heading,items])=><div className="skill-col" key={heading}><h3>{heading}</h3><div className="skill-list">{items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div>
      </div>
    </section>

    
<section className="journey polygon-bg" id="experience">
  <div className="container narrow">
    <SectionTitle eyebrow="MY EXPERIENCE">Career Journey</SectionTitle>

    <div className="timeline">
      {experience.map((item, i) => (
        <article
          className="timeline-item"
          key={item.company + item.date}
        >
          <div className="timeline-marker">
            {String(i + 1).padStart(2, "0")}
          </div>

          <div className="timeline-content">
            <div className="timeline-top">
              <h3>{item.company}</h3>
              <span>{item.date}</span>
            </div>

            <h4>{item.role}</h4>
            <p>{item.detail}</p>

            {item.projects && (
              <div className="experience-projects">
                {item.projects.map((project) => (
                  <div className="experience-project" key={project.name}>
                    <div className="project-heading">
                      <h4>{project.name}</h4>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Website ↗
                      </a>
                    </div>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <h5>Key Contributions</h5>
                    <ul>
                      {project.contributions.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>

                    <h5>Key Modules</h5>
                    <div className="project-modules">
                      {project.modules.map((module) => (
                        <span key={module}>{module}</span>
                      ))}
                    </div>

                    <h5>Technologies</h5>
                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>


    <section className="philosophy section-dark">
      <div className="container">
        <SectionTitle eyebrow="HOW I WORK">Development Philosophy</SectionTitle>
        <div className="principles">
          {[["01","Pixel-Perfect Precision","I translate design files into accurate, consistent interfaces while keeping the code clean and maintainable."],["02","Responsive by Design","I build mobile-first experiences that adapt smoothly across devices, browsers and screen sizes."],["03","Performance & Usability","I care about accessible markup, SEO fundamentals, loading performance and intuitive interactions."]].map(([n,t,d])=><article className="principle" key={n}><div className="principle-number">{n}</div><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </div>
    </section>

    
<section className="capabilities section-black">
  <div className="container">
    <SectionTitle eyebrow="MY TECHNICAL STRENGTHS">
      Frontend Engineering Highlights
    </SectionTitle>

    <div className="capability-grid">
      {[
        {
          number: "01",
          title: "React.js Development",
          desc: "Building reusable, modular UI components using React Hooks, useState, useEffect, useContext and Context API."
        },
        {
          number: "02",
          title: "REST API Integration",
          desc: "Connecting frontend applications with REST APIs, handling JSON responses, dynamic data rendering and client-side error handling."
        },
        {
          number: "03",
          title: "Responsive UI Engineering",
          desc: "Creating mobile-first interfaces using Bootstrap 5, Flexbox and CSS Grid for consistent experiences across mobile, tablet and desktop."
        },
        {
          number: "04",
          title: "Performance Optimization",
          desc: "Improving React performance with React.lazy, Suspense, useMemo and useCallback to reduce unnecessary re-renders."
        },
        {
          number: "05",
          title: "Reusable UI Architecture",
          desc: "Developing maintainable components, interactive forms, navigation, data-driven layouts and consistent UI patterns."
        },
        {
          number: "06",
          title: "Cross-Browser Compatibility",
          desc: "Testing and refining interfaces across browsers and screen sizes using Chrome DevTools and responsive testing."
        },
        {
        number: "07",
        title: "Dynamic Data & API Handling",
        desc: "Working with API responses, JSON data, loading states, error handling and dynamic content updates to build interactive frontend experiences."
      }
      ].map((item) => (
        <article className="capability-card" key={item.number}>
          <span className="capability-number">{item.number}</span>
          <div className="capability-line" />
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </article>
      ))}
    </div>
  </div>
</section>


    
<section className="projects section-dark" id="projects">
  <div className="container">

    <SectionTitle eyebrow="SELECTED WORK">
      Featured Projects
    </SectionTitle>

    <div className="project-grid">
      {projects.map((p, i) => (
        <article className="project-card" key={p.name}>

          <div className={`project-art ${p.art}`}>
            <span className="project-index">
              PROJECT / 0{i + 1}
            </span>

            <div className="project-art-content">
              <span className="project-category">{p.type}</span>
              <strong>{p.name}</strong>
            </div>

            <span className="project-art-decoration" />
          </div>

          <div className="project-copy">
            <div className="project-heading">
              <h3>{p.name}</h3>
              <span className="project-arrow">↗</span>
            </div>

            <p>{p.desc}</p>

            <div className="tags">
              {p.tags.map(t => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

        </article>
      ))}
    </div>

    <p className="project-note">
      A selection of professional and independent work.
      Client project descriptions are kept high-level where
      implementation details are confidential.
    </p>

  </div>
</section>


    <section className="wordpress section-black">
      <div className="container">
        <SectionTitle eyebrow="CONTENT & WEB PUBLISHING">WordPress Specialization</SectionTitle>
        <div className="wp-grid">{[["Custom Theme & Page Development","Building responsive WordPress pages and layouts tailored to project requirements."],["HTML Email Templates","Creating structured email templates with responsive layouts and compatibility in mind."],["SEO-Friendly Implementation","Using semantic HTML, meaningful headings, metadata and performance-aware practices."]].map(([t,d],i)=><article className="wp-card" key={t}><div className="wp-pin"/><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>

    <section className="education polygon-bg">
      <div className="container">
        <SectionTitle eyebrow="BACKGROUND">Education & Languages</SectionTitle>
        <div className="education-grid"><div><h3>Academic Background</h3><div className="education-item"><b>BE — Computer Science</b><span>PK Technical Campus, Pune · 2017</span></div></div><div><h3>Language Proficiency</h3><div className="language"><span>English</span><i>Professional</i></div><div className="language"><span>Hindi</span><i>Fluent</i></div><div className="language"><span>Marathi</span><i>Fluent</i></div></div></div>
      </div>
    </section>

    <section className="contact-wrap polygon-bg" id="contact"><div className="contact-card"><SectionTitle eyebrow="HAVE A PROJECT IN MIND?">Let’s Build Something Amazing</SectionTitle><div className="contact-details"><a href="#contact"><Mail size={16}/><span><b>Email</b><small>gitanagargoje@gmail.com</small></span></a><div><MapPin size={16}/><span><b>Location</b><small>Pune, Maharashtra, India</small></span></div><a href="#projects"><Globe2 size={16}/><span><b>Portfolio</b><small>Explore selected work</small></span></a></div><p className="contact-copy">I’m interested in front-end and UI development opportunities where I can contribute thoughtful implementation, strong attention to detail and a user-first mindset.</p><a className="btn gold" href="mailto:gitanagargoje@gmail.com"><span>Start a Conversation</span> <ArrowUpRight size={15}/></a></div></section>
    <footer><span>© 2026 Geeta Mundhe</span><span>Designed with care · Built with React</span><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"})}}>BACK TO TOP ↑</a></footer>
  </main>;
}
createRoot(document.getElementById("root")).render(<App/>);