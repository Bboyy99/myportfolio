import Image from "next/image";
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  projectUrl?: string;
  githubUrl: string;
  stars?: number;
  forks?: number;
  featured?: boolean;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  imageUrl,
  projectUrl,
  githubUrl,
  stars,
  forks,
  featured = false,
}: ProjectCardProps) {
  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ${
        featured ? "ring-2 ring-indigo-500/70" : ""
      }`}
    >
      <div
        className={`relative w-full ${
          featured ? "h-64 sm:h-72 md:h-[30rem] lg:h-[34rem]" : "h-48"
        }`}
      >
        {featured && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-md">
            Featured
          </span>
        )}
        <Image
          src={imageUrl}
          alt={title}
          fill
          className={`transition-transform duration-300 ${
            featured
              ? "object-contain bg-slate-950/70 p-2 md:p-3"
              : "object-cover group-hover:scale-105"
          }`}
        />
      </div>
      
      <div className={featured ? "p-4 sm:p-6" : "p-6"}>
        <h3 className={`font-semibold mb-2 ${featured ? "text-2xl" : "text-xl"}`}>{title}</h3>
        <p className={`text-gray-600 dark:text-gray-300 mb-4 ${featured ? "text-base" : ""}`}>{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className={`flex ${featured ? "flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" : "items-center justify-between"}`}>
          <div className="flex items-center gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              <FaGithub className="w-5 h-5" />
              {stars && (
                <span className="flex items-center gap-1">
                  <FaStar className="w-4 h-4" />
                  {stars}
                </span>
              )}
              {forks && (
                <span className="flex items-center gap-1">
                  <FaCodeBranch className="w-4 h-4" />
                  {forks}
                </span>
              )}
            </a>
          </div>
          
          {projectUrl && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
} 