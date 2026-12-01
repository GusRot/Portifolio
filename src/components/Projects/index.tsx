import React from "react";
import Project from "./Project";
import "./Project/style.css";
import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";

export default function Projects() {
    const project = [
        {
            name: {
                name: "Memory Game",
                emoji: "🙈",
                class: "memory-game",
            },
            repository: "https://github.com/GusRot/Memory-Game",
            website: "https://gusrot.github.io/Memory-Game/",
        },
        {
            name: {
                name: "Curriculo Interativo",
                emoji: "📑",
                class: "curriculo",
            },
            repository: "https://github.com/GusRot/Curriculo-Interativo",
            website: "https://gusrot.github.io/Curriculo-Interativo/",
        },
        {
            name: {
                name: "RottaFlix",
                emoji: "🎬",
                class: "rottaflix",
            },
            repository: "https://github.com/GusRot/RottaFlix---Alura-Challenge",
            website: "https://gusrot.github.io/RottaFlix---Alura-Challenge/",
        },
    ];

    return (
        <main className="projetos">
            <h2>My Projects</h2>
            <ul id="style">
                {project.map((proj, index) => (
                    <Fade
                        direction={index % 2 === 0 ? "left" : "right"}
                        damping={0.15}
                        duration={250}
                        key={proj.website}
                    >
                        <Project
                            name={proj.name}
                            repository={proj.repository}
                            website={proj.website}
                        />
                    </Fade>
                ))}
            </ul>

            <div className="paginations">
                <div className="pagination">
                    <Link to="/">
                        <button>Back to start</button>
                    </Link>
                    <Link to="/pag3">
                        <button>Next Page</button>
                    </Link>
                </div>
                <span>pag 2 / 3</span>
            </div>
        </main>
    );
}
