import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function HairDetection() {
  const project = projects.find((p) => p.id === "hair-detection");
  return <ProjectDetail project={project} />;
}
