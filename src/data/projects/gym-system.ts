import type { Project } from '../../types/portfolio';

export const gymSystem: Project = {
  id: "gym-system",
  title: "Sistema de Gestión Integrada para Gimnasio",
  subtitle: "2026 · Proyecto de Cátedra (Desarrollo de Software - UTN)",
  description: "Aplicación web integral cliente-servidor para la administración operativa, control de membresías, asistencias y cobros de un centro deportivo. Desarrollado con estándares de alta disponibilidad y diseño modular.",
  category: "Full-Stack Web App",
  tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "MySQL", "API REST"],
  featured: true,
  image: "/projects/gym-system-preview.png",
  demoUrl: "https://gym-system.vercel.app/",
  githubUrl: "https://github.com/LucianoVillavicencio/UTN-DSW-Furrer-Lovato-Villavicencio",
  highlights: [
    "Diseñado e implementado con arquitectura cliente-servidor desacoplada.",
    "Interfaz intuitiva y adaptativa para recepción, entrenadores y usuarios.",
    "API REST estructurada con persistencia relacional en MySQL."
  ]
};
