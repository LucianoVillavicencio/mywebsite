# 📁 Guía para Gestionar Proyectos (`src/data/projects/`)

Esta carpeta contiene la información de todos los proyectos que se muestran en el Portfolio.

---

## ➕ ¿Cómo agregar un nuevo proyecto?

1. **Crea un archivo nuevo** en esta carpeta, por ejemplo `mi-nuevo-proyecto.ts`:

```typescript
import { Project } from '../../types/portfolio';

export const miNuevoProyecto: Project = {
  id: "mi-nuevo-proyecto",
  title: "Nombre del Proyecto",
  subtitle: "Subtítulo descriptivo o año",
  description: "Descripción detallada del proyecto...",
  category: "Frontend / Full-Stack / Mobile",
  tags: ["React", "TypeScript", "Node.js"],
  featured: true,
  image: "/projects/mi-proyecto-preview.jpg", // Opcional (guarda la imagen en /public/projects/)
  demoUrl: "https://mi-demo.vercel.app", // Opcional
  githubUrl: "https://github.com/LucianoVillavicencio/mi-repo", // Opcional
  highlights: [
    "Característica destacada 1",
    "Característica destacada 2",
    "Característica destacada 3"
  ]
};
```

2. **Regístralo en `index.ts`**:
   Importa tu nuevo proyecto y agrégalo a la lista `projects`:

```typescript
import { miNuevoProyecto } from './mi-nuevo-proyecto';

export const projects: Project[] = [
  miNuevoProyecto,
  alejoPianista,
  gymSystem,
];
```

¡Listo! Tu nuevo proyecto aparecerá automáticamente en la web con todo su diseño, enlaces y etiquetas.

---

## 🖼️ Imágenes de Proyectos

Si deseas agregar imágenes o capturas de pantalla de tus proyectos:
- Guarda la imagen dentro de la carpeta `public/projects/` (por ejemplo: `public/projects/alejo-pianista-preview.jpg`).
- En la propiedad `image` del proyecto, escribe la ruta relativa: `image: "/projects/alejo-pianista-preview.jpg"`.
