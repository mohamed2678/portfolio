import { useMemo, useState } from "react";
import "./main.css";

const projects = [
  {
    id: 1, number: "01", title: "Kanban Board",
    description: "A task management experience with drag-and-drop interactions and a clear workflow for organizing work.",
    tags: ["React", "TypeScript"], category: "React",
    github: "https://github.com/mohamed2678/kanban-board",
    demo: "https://kanban-board-zeta-pink.vercel.app",
    type: "Productivity"
  },
  {
    id: 2, number: "02", title: "Ella E-Commerce",
    description: "An e-commerce storefront built around reusable UI, product browsing, and a smooth shopping experience.",
    tags: ["Vue.js", "Vuetify", "Pinia"], category: "Vue",
    github: "https://github.com/mohamed2678/ella-project",
    demo: "https://galal-ecommarce.web.app",
    type: "E-Commerce"
  },
  {
    id: 3, number: "03", title: "Admin Dashboard",
    description: "A dashboard interface for presenting operational information and managing data through a focused layout.",
    tags: ["JavaScript", "Dashboard"], category: "JavaScript",
    github: "https://github.com/mohamed2678/Admin-Dashboard",
    demo: "https://admin-dashboarrd.firebaseapp.com/",
    type: "Dashboard"
  },
  {
    id: 4, number: "04", title: "Weather App",
    description: "A weather application with city search and a simple interface for checking current conditions.",
    tags: ["Vue", "Vite", "Tailwind CSS"], category: "Vue",
    github: "https://github.com/mohamed2678/weather-app",
    demo: "https://weatherlygalal.netlify.app/",
    type: "Web App"
  },
  {
    id: 5, number: "05", title: "E-Commerce Platform",
    description: "A shopping application demonstrating product presentation, cart interactions, and front-end application structure.",
    tags: ["JavaScript", "E-Commerce"], category: "JavaScript",
    github: "https://github.com/mohamed2678/R-commarce",
    demo: "https://g-commarce.netlify.app/",
    type: "E-Commerce"
  },
  {
    id: 6, number: "06", title: "Prayer Times",
    description: "A location-aware prayer times interface designed to make daily information easy to find.",
    tags: ["JavaScript", "API"], category: "JavaScript",
    github: "https://github.com/mohamed2678/Prayer-times",
    demo: "https://prayertimees.netlify.app/",
    type: "Web App"
  },
  {
    id: 7, number: "07", title: "Kanban & Task UI",
    description: "A focused project exploring task organization, component structure, and interactive user interfaces.",
    tags: ["React", "TypeScript"], category: "React",
    github: "https://github.com/mohamed2678/kanban-board",
    demo: "https://kanban-board-zeta-pink.vercel.app",
    type: "Productivity"
  },
  {
    id: 8, number: "08", title: "OneOrder",
    description: "A Vue-based ordering interface with a product-focused shopping flow.",
    tags: ["Vue.js"], category: "Vue",
    github: "https://github.com/mohamed2678/oneOrder-projuct",
    type: "E-Commerce"
  }
];

const filters = ["All", "React", "Vue", "JavaScript"];

function Main() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = useMemo(
    () => activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">SELECTED WORK</p>
          <h2 id="projects-title">Projects I've <span>worked on.</span></h2>
          <p className="section-description">A selection of applications and experiments that reflect how I approach building for the web.</p>
        </div>
        <a className="all-projects-link" href="https://github.com/mohamed2678?tab=repositories" target="_blank" rel="noreferrer">All repositories <span aria-hidden="true">↗</span></a>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={activeFilter === filter ? "project-filter active" : "project-filter"}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-visual">
              <span className="project-number">{project.number}</span>
              <span className="project-type">{project.type}</span>
              <div className="project-monogram" aria-hidden="true">{project.title.slice(0, 2).toUpperCase()}</div>
              <span className="project-visual-caption">MOHAMED MOSTAFA / PROJECT</span>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Main;