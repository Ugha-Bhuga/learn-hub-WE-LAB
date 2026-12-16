
function About() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Python"];

  return (
    <section id="about" className="bg-slate-900 py-20 px-8 md:px-20 text-center">

      <h2 className="text-4xl font-bold mb-8">
        About <span className="text-blue-400">Me</span>
      </h2>

      <p className="max-w-2xl mx-auto text-gray-400 leading-8 mb-10">
        I am a dedicated computer science student who loves
        technology and innovation. My goal is to become a
        professional web developer and build creative projects.
      </p>

      <h3 className="text-2xl font-semibold mb-6">My Skills</h3>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span key={skill} className="bg-slate-800 text-blue-300 px-6 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition">
            {skill}
          </span>
        ))}
      </div>

    </section>
  );
}

export default About;
