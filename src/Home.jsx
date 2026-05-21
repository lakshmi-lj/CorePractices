import { useNavigate } from "react-router-dom";
import "./App.css";

const Home = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "Validate Email",
      description: "React form validation using hooks",
      route: "/validate-email",
      buttonText: "Validate Email",
    },
    {
      title: "Portfolio Website",
      description:
        "Explore my React developer portfolio with projects and skills",
      route: "https://lakshmi-portafolio.vercel.app/",
      external: true,
      buttonText: "View Portfolio",
    },
    {
      title: "LeetCode Profile",
      description:
        "Check my coding practice, DSA solutions, and problem-solving journey",
      route: "https://leetcode.com/u/fpc3dMU9hf/",
      external: true,
      buttonText: "Visit LeetCode",
    },
  ];

  const handleNavigation = (project) => {
    if (project.external) {
      window.open(project.route, "_blank");
    } else {
      navigate(project.route);
    }
  };

  return (
    <div className="container">
      <div className="header-section">
        <h1 className="main-title">Core Practices</h1><br></br>

        <p className="sub-title">
          Showcasing React JS Projects, Frontend Practices, Portfolio, and
          Coding Profiles
        </p>
      </div>

      <div className="card-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <button onClick={() => handleNavigation(project)}>
              {project.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
