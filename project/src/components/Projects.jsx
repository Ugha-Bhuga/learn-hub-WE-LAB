
function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio built with React.",
      icon: "🌐"
    },
    {
      title: "Student Management",
      description: "A system for managing student records.",
      icon: "🎓"
    },
    {
      title: "Weather App",
      description: "A weather application displaying weather information.",
      icon: "🌤️"
    }
  ];

  return (
    <section id="projects" className="py-20 px-8 md:px-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-400">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (
          <div key={project.title} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-blue-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">{project.icon}</div>

            <h3 className="text-xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 leading-7">
              {project.description}
            </p>

          </div>
        ))}

      </div>

      <div id="contact" className="text-center mt-20 bg-slate-900 p-10 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">
          Let's Work Together!
        </h2>

        <p className="text-gray-400 mb-6">
          Feel free to contact me for projects and collaborations.
        </p>

        <a href="mailto:hamzaimran@example.com" className="bg-blue-500 px-8 py-3 rounded-lg hover:bg-blue-600">
          Contact Me
        </a>
      </div>

    </section>
  );
}

export default Projects;
