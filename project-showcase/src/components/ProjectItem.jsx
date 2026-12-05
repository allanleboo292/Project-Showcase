function ProjectItem({ project }) {
    return (
        <article className="project-item">
            <img 
            src={project.image} 
            alt={project.title} />

            <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
            </div>
        </article>
    );
}
export default ProjectItem;