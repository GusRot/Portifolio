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
                name: "Mentalist",
                emoji: "🧠",
                class: "mentalist",
            },
            repository: "https://github.com/GusRot/Mentalist---Imersao-Dev",
            website: "https://gusrot.github.io/Mentalist---Imersao-Dev/",
        },
        {
            name: {
                name: "MyInstagram",
                emoji: "📷",
                class: "instagram",
            },
            repository: "https://github.com/GusRot/My-Instagram",
            website: "https://gusrot.github.io/My-Instagram/",
        },
        {
            name: {
                name: "Cracha de Identificação",
                emoji: "🖖🏻",
                class: "cracha",
            },
            repository: "https://github.com/GusRot/Cracha",
            website: "https://gusrot.github.io/Cracha/",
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
                </div>
                <span>pag 2 / 2</span>
            </div>
        </main>
    );
}
