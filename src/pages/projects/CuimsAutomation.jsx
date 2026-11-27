import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function CuimsAutomation() {
  const project = projects.find((p) => p.id === "cuims-automation");
  return <ProjectDetail project={project} />;
}
