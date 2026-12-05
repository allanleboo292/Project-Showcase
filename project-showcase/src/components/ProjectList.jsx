
import ProjectItem from "./ProjectItem";

function ProjectList({ projects }) {
  return (
    <section className="project-list-section">
      {projects.length > 0 ? (
        <div className="project-list">
          {projects.map((project) => (
            <ProjectItem
              key={project.id}
              project={project}
            />
          ))}
        </div>
      ) : (
        <p className="no-projects">
          No projects found.
        </p>
      )}
    </section>
  );
}

export default ProjectList;
