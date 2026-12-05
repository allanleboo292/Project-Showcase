import { Link } from "react-router-dom";

function ProjectItem({ project }) {
  return (
    <article className="project-item">
      <img
        src={project.image || "https://placehold.co/120x120"}
        alt={project.title}
      />

      <div className="project-info">
        <h3>
          <Link to={`/projects/${project.id}`}>
            {project.title}
          </Link>
        </h3>

        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default ProjectItem;