function ProjectForm () {
    return (
        <section className="project-form-section">
            <h2>Add New project</h2>

            <form className="project-form">
                <div>
                    <label htmlFor="title">Title</label>
                    <input 
                     type="text"
                     id="title"
                     name="title"
                     placeholder="Enter project title"
                    />
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <textarea 
                     id="description"
                     name="description"
                     placeholder="Enter project description"
                     />
                </div>
                <button type="submit">Add Project</button>
            </form>
        </section>
    )
}
export default ProjectForm;