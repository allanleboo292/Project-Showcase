
import Header from "../components/Header";
import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import ProjectList from "../components/ProjectList";

function Home() {
  const projects = [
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
  ];

  return (
    <>
      <Header />

      <main className="container">
        <ProjectForm />

        <section className="project-list-wrapper">
          <SearchBar />
          <ProjectList projects={projects} />
        </section>
      </main>
    </>
  );
}

export default Home;
