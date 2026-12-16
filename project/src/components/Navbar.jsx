
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 md:px-20 py-6 bg-slate-900">
      <h1 className="text-2xl font-bold text-blue-400">
        Hamza Imran
      </h1>

      <div className="hidden md:flex gap-8">
        <a href="#home" className="hover:text-blue-400">Home</a>
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
      </div>

      <a href="#contact" className="bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600">
        Contact
      </a>
    </nav>
  );
}

export default Navbar;
