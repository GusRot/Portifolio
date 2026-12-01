import React from "react";
import "./style.css";

export default function Header() {
    const info = ["Gustavo Lira Rotta", "Adobe Commerce Developer"];
    const socials = [
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/gustavo-rotta-6447b0163/",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
        },
        {
            name: "GitHub",
            href: "https://github.com/GusRot",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        },
    ];
    const certifications = [
        {
            name: "Adobe Certified Expert - Adobe Commerce Front-End Developer",
            href: "https://certification.adobe.com/credential/verify/9541bca3-b1f2-431a-8c9b-3bd92fa1984f",
        },
        {
            name: "Adobe Certified Professional - Adobe Commerce Developer",
            href: "https://certification.adobe.com/credential/verify/b201e6a2-673a-4bcb-b6dc-7f803c30f55f",
        },
    ];

    return (
        <header className="intro">
            <div className="perfil-container">
                <div className="perfil-animation"></div>
                <img
                    className="fotoPerfil"
                    src="https://github.com/GusRot.png"
                    alt="foto-de-perfil"
                />
            </div>

            <div className="info-container">
                <div>
                    <h1>{info[0]}</h1>
                    <p>{info[1]}</p>

                    {socials.map((social) => (
                        <p key={social.name}>
                            <a href={social.href} target="_blank" rel="noreferrer">
                                <img
                                    className="logo"
                                    src={social.src}
                                    alt={social.name}
                                />
                            </a>
                        </p>
                    ))}
                    {certifications.map((certification) => (
                        <p className="certification" key={certification.href}>
                            <a href={certification.href} target="_blank" rel="noreferrer">
                                {certification.name}
                            </a>
                        </p>
                    ))}
                </div>
                <div className="info-resume">
                    <p>
                        <a
                            href="https://gusrot.github.io/Curriculo-Interativo/pages/ingles.html"
                            target="_blank"
                            rel="noreferrer"
                        >
                            RESUME
                        </a>
                    </p>
                </div>
            </div>
        </header>
    );
}
