import { useState } from "react";
import "./main.css";

function Main() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Kanban Board",
      description: "Task management app with drag & drop functionality",
      tags: ["React", "TypeScript"],
      github: "https://github.com/mohamed2678/kanban-board",
      demo: "https://kanban-board-zeta-pink.vercel.app",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3"
    },
    {
      id: 2,
      title: "Weather App",
      description: "Real-time weather data with city search and local tracking",
      tags: ["Vue", "Vite", "Tailwind CSS"],
      github: "https://github.com/mohamed2678/weather-app",
      demo: "https://weatherlygalal.netlify.app/",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3"
    },
    {
      id: 3,
      title: "Todo List",
      description: "Feature-rich task management application",
      tags: ["JavaScript"],
      github: "https://github.com/mohamed2678/todo-list",
      demo: "https://todo-list128.netlify.app/",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3"
    },
    {
      id: 4,
      title: "Tic Tac Toe",
      description: "Classic game with AI opponent",
      tags: ["React", "TypeScript"],
      github: "https://github.com/mohamed2678/tic-tac-toe",
      demo: "https://tic2-tac-toe.netlify.app/",
      image: "https://images.unsplash.com/photo-1535655519581-aa971a5c9bb0?ixlib=rb-4.0.3"
    },
    {
      id: 5,
      title: "Admin Dashboard",
      description: "Comprehensive admin panel with analytics",
      tags: ["JavaScript"],
      github: "https://github.com/mohamed2678/Admin-Dashboard",
      demo: "https://admin-dashboarrd.firebaseapp.com/",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3"
    },
    {
      id: 6,
      title: "Prayer Times",
      description: "Islamic prayer times tracker for any location",
      tags: ["JavaScript"],
      github: "https://github.com/mohamed2678/Prayer-times",
      demo: "https://prayertimees.netlify.app/",
      image: "https://images.unsplash.com/photo-1551632440-48eaeb3ccbf3?ixlib=rb-4.0.3"
    },
    {
      id: 7,
      title: "E-Commerce Store",
      description: "Full-featured e-commerce platform",
      tags: ["JavaScript"],
      github: "https://github.com/mohamed2678/R-commarce",
      demo: "https://g-commarce.netlify.app/",
      image: "https://images.unsplash.com/photo-1563013544-824cb338d4bb?ixlib=rb-4.0.3"
    },
    {
      id: 8,
      title: "OneOrder App",
      description: "Vue.js e-commerce with shopping cart",
      tags: ["Vue.js"],
      github: "https://github.com/mohamed2678/oneOrder-projuct",
      image: "https://images.unsplash.com/photo-1523664537313-3e7f7c0bbdc0?ixlib=rb-4.0.3"
    }
  ];

  const filterCategories = [
    { label: "All Projects", value: "all" },
    { label: "React", value: "React" },
    { label: "Vue.js", value: "Vue" },
    { label: "TypeScript", value: "TypeScript" },
    { label: "JavaScript", value: "JavaScript" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.tags.some(tag => tag.includes(activeFilter)));

  return (
    <main id="projects" className="flex">
      <section className="left-section flex">
        {filterCategories.map((category) => (
          <button
            key={category.value}
            className={activeFilter === category.value ? "active" : ""}
            onClick={() => setActiveFilter(category.value)}
          >
            {category.label}
          </button>
        ))}
      </section>

      <section className="right-section flex">
        {filteredProjects.map((project) => (
          <article key={project.id} className="card">
            <img width={255} src={project.image} alt={project.title} />
            <div style={{ width: 255 }} className="box">
              <h1 className="title">{project.title}</h1>
              <p className="subTitle">{project.description}</p>
              <div className="tags">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
              <div className="flex icons">
                <div style={{ gap: "11px" }} className="flex">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" title="View Demo">
                      <div className="icon-link"></div>
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" title="View Code">
                    <div className="icon-github"></div>
                  </a>
                </div>
                <a href={project.github} target="_blank" rel="noreferrer" className="link flex">
                  View{" "}
                  <span
                    style={{ alignSelf: "end" }}
                    className="icon-long-arrow-right"
                  ></span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Main;
