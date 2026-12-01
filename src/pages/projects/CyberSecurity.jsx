import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function CyberSecurity() {
  const project = projects.find((p) => p.id === "cyber-security");
  return <ProjectDetail project={project} />;
}
