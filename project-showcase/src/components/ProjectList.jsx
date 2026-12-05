import ProjectItem from "./ProjectItem";

function ProjectList({ projects }) {
    return (
        <section className="project-list-section">
            <div className="project-list">
                {projects.map((project) => (
                    <ProjectItem key={project.id} 
                    project={project} />
                ))}
            </div>
        </section>
    );
}

export default ProjectList;