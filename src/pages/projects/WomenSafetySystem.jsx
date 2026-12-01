import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function WomenSafetySystem() {
  const project = projects.find((p) => p.id === "women-safety");
  return <ProjectDetail project={project} />;
}
