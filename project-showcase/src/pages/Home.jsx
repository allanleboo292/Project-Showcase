
import { useState, useEffect } from "react";

import Header from "../components/Header";
import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import ProjectList from "../components/ProjectList";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import {
  getProjects,
  createProject,
} from "../services/projectService";

function Home() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects when Home loads
  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        setError("");

        const data = await getProjects();

        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  // Add a project through the API
  async function handleAddProject(newProject) {
    try {
      setError("");

      const savedProject = await createProject(newProject);

      setProjects((previousProjects) => [
        ...previousProjects,
        savedProject,
      ]);

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Search projects
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />

      <main className="container">
        <ProjectForm onAddProject={handleAddProject} />

        <section className="project-list-wrapper">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ErrorMessage message={error} />

          {loading ? (
            <Loading />
          ) : (
            <ProjectList projects={filteredProjects} />
          )}
        </section>
      </main>
    </>
  );
}

export default Home;
