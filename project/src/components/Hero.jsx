
function Hero() {
  return (
    <section id="home" className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 gap-12">

      <div className="max-w-xl text-center md:text-left">
        <p className="text-blue-400 tracking-widest mb-4">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mb-5">
          Hi, I'm <span className="text-blue-400">Hamza Imran</span>
        </h1>

        <h2 className="text-2xl text-gray-300 mb-6">
          Computer Science Student
        </h2>

        <p className="text-gray-400 leading-8 mb-8">
          I'm a passionate student interested in web development,
          programming and modern technologies.
        </p>

        <a href="#projects" className="bg-blue-500 px-8 py-3 rounded-lg hover:bg-blue-600">
          View My Work →
        </a>
      </div>

      <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-9xl shadow-2xl">
        H.I
      </div>

    </section>
  );
}

export default Hero;
