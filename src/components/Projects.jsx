import { projects } from "../data";

function ProjectCard({ project }) {
  return (
    <div className="overflow-hidden rounded-xl bg-black/50 shadow-lg shadow-black/30 transition-transform duration-300 hover:-translate-x-2">
      <div className="h-[200px] w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold text-accent">{project.title}</h3>
        <p className="mt-2 text-white/80">{project.description}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-md bg-accent px-6 py-3 font-bold text-accent-dark transition-colors duration-300 hover:bg-accent-dark hover:text-accent"
        >
          View Project
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="mx-auto w-[90%] max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-white">Projects</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
