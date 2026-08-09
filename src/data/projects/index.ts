import type { Project } from '../../types/portfolio';
import { gymSystem } from './gym-system';
import { alejoPianista } from './alejo-pianista';

// Lista principal de proyectos. Para agregar o modificar proyectos, edita los archivos en esta carpeta.
export const projects: Project[] = [
  alejoPianista,
  gymSystem,
];

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(p => p.featured);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(p => p.id === id);
};

export default projects;
