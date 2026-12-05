
import Header from "../components/Header";
import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import ProjectList from "../components/ProjectList";
import { useState } from "react";

function Home() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project 1",
      description: "Description of the project",
      image: "https://placehold.co/120x120",
    },
    {
      id: 2,
      title: "Project 2",
      description: "Description of the project",
      image: "https://placehold.co/120x120",
    },
    {
      id: 3,
      title: "Project 3",
      description: "Description of the project",
      image: "https://placehold.co/120x120",
    },
  ]);

//   store search inpt
const [searchTerm, setSearchTerm] = useState("");

// Add a new project

function handleAddProject(newProject) {
    setProjects((prevProjects) => [...prevProjects, newProject]);
}

// filter projects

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
          <SearchBar searchTerm = {searchTerm}
          onSearchChange={setSearchTerm}/>
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </>
  );
}

export default Home;
