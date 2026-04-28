export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow">
      <h1 className="text-xl font-bold">Accredian</h1>

      <div className="hidden md:flex gap-6">
        <a href="#home">Home</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Contact
      </button>
    </nav>
  );
}