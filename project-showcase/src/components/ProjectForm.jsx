import { useState } from "react";
function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please enter both title and description.");
      return;
    }

    const newProject = {
      title: title.trim(),
      description: description.trim(),
      image: "https://placehold.co/120x120",
    };

    try {
      setSubmitting(true);

      const success = await onAddProject(newProject);

      if (success) {
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      console.error("Error adding project:", error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="project-form-section">
      <h2>Add Project</h2>

      <form className="project-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter project title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter project description"
          />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add"}
        </button>
      </form>
    </section>
  );
}

export default ProjectForm;
