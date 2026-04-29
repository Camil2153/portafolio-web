import { services } from "../projects/Projects";

const cleanText = (text = "") =>
  text.replace(/<br\/><br\/>/g, " ").replace(/\s+/g, " ").trim();

const firstSentence = (text = "") => {
  const cleaned = cleanText(text);
  const match = cleaned.match(/.*?[.!?](\s|$)/);
  return match ? match[0].trim() : cleaned;
};

const listTechnologies = (project) =>
  (project.details?.technologies || []).slice(0, 5).join(" · ");

export const recruiterProjects = services.map((project) => ({
  id: project.id,
  title: project.title,
  tag: project.tag,
  link: project.link,
  image: project.image,
  problem: firstSentence(project.description),
  technicalSolution: firstSentence(project.details?.introduction),
  technologies: listTechnologies(project),
  challenge: firstSentence(project.details?.challenges),
}));

export const clientProjects = services.map((project) => ({
  id: project.id,
  title: project.title,
  tag: project.tag,
  link: project.link,
  image: project.image,
  clientProblem: firstSentence(project.description),
  solution: firstSentence(project.details?.introduction),
  benefit:
    project.stats?.map((stat) => `${stat.value} ${stat.label}`).join(" · ") ||
    firstSentence(project.details?.results),
}));
