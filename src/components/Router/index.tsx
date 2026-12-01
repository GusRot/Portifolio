import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Projects from "../Projects";
import Page404 from "../Projects/Page404";
import ProjectsReact from "../Projects/React";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<ProjectsReact />} />
            <Route path="/pag2" element={<Projects />} />
            <Route path="/pag3" element={<Navigate to="/pag2" replace />} />
            <Route path="*" element={<Page404 />} />
        </Routes>
    );
}
