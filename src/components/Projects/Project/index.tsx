import React from "react";
import { ProjectProps } from "../../Types";
import "./style.css";

export default function Project({ name, repository, website }: ProjectProps) {
    return (
        <li className={`li-${name.class}`}>
            <p className="inline">
                <a className={name.class} href={website} target="_blank" rel="noreferrer">
                    <u>{name.name}</u>
                    {name.emoji}
                </a>
            </p>{" "}
            <p className="inline2">
                <a href={repository} target="_blank" rel="noreferrer">
                    Description
                </a>
            </p>
            <iframe title={name.name} src={website} loading="lazy"></iframe>
        </li>
    );
}
