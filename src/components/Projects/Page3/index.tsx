import React from "react";
import { Link } from "react-router-dom";
import Project from "../Project";
import "../Project/style.css";
import { Fade } from "react-awesome-reveal";

export default function Page3() {
    const projectPag2 = [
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
        {
            name: {
                name: "Barbearia",
                emoji: "🧔",
                class: "barbearia",
            },
            repository: "https://github.com/GusRot/HelloWorld---Barbearia",
            website:
                "https://gusrot.github.io/HelloWorld---Barbearia/index.html",
        },
    ];

    return (
        <main className="projetos">
            <h2>My Projects</h2>
            <ul id="style">
                {projectPag2.map((proj, index) => (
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
                    <Link to="/pag2">
                        <button>Previous page</button>
                    </Link>
                </div>
                <span>pag 3 / 3</span>
            </div>
        </main>
    );
}
