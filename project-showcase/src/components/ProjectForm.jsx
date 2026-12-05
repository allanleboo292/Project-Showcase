import { useState } from "react";
function ProjectForm ({onAddProject}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    
    function handleSubmit(event) {
        event.preventDefault();

        // Validate inpts

        if (!title.trim() || !description.trim()) {
            alert("Please enter both title and description.");
            return;
        }

        // Create new project object
        const newProject = {
            id: Date.now(), 
            title: title.trim(),
            description: description.trim(),
            image: "https://placehold.co/120x120" 
        };

        // send project to parent component
        onAddProject(newProject);

        // Clear the form
        setTitle("");
        setDescription("");
    }

    return (
        <section className="project-form-section">
            <h2>Add New project</h2>

            <form className="project-form" onsubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input 
                     type="text"
                     id="title"
                     name={title}
                     onChange ={(event) => setTitle(event.target.value)}
                     placeholder="Enter project title"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea 
                     id="description"
                     name="description"
                     value={description}
                     onChange={(event) => setDescription(event.target.value)}
                     placeholder="Enter project description"
                     />
                </div>
                <button type="submit">Add</button>
            </form>
        </section>
    )
}
export default ProjectForm;