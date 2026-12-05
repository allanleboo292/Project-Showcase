import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProject() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:3001/projects/${id}`
        );

        if (!response.ok) {
          throw new Error("Project not found.");
        }

        const data = await response.json();
        setProject(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProject();
  }, [id]);

  if (loading) return <p>Loading project...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <main className="project-details">
      <Link to="/">← Back to Projects</Link>

      <h1>{project.title}</h1>

      <img
        src={project.image || "https://placehold.co/400x250"}
        alt={project.title}
      />

      <p>{project.description}</p>
    </main>
  );
}

export default ProjectDetails;