import React from "react";
import { ProjectProps } from "../../Types";

interface ProjectVideosProps extends ProjectProps {
    videos: { title: string; src: string }[];
}

export default function ProjectVideos({
    name,
    repository,
    website,
    videos,
}: ProjectVideosProps) {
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
            <div className="video-grid">
                {videos.map((video) => (
                    <iframe
                        key={video.src}
                        src={video.src}
                        title={video.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ))}
            </div>
        </li>
    );
}
