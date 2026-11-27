import { projects } from "../../data/portfolio";
import ProjectDetail from "./ProjectDetail";

export default function AirQuality() {
  const project = projects.find((p) => p.id === "air-quality");
  return <ProjectDetail project={project} />;
}
