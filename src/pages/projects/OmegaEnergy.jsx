import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function OmegaEnergy() {
  const project = projects.find((p) => p.id === "omega-energy");
  return <ProjectDetail project={project} />;
}
