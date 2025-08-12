export default function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "A personal portfolio using Next.js & Tailwind." },
    { title: "E-commerce Store", desc: "A fully functional store with cart & payment." },
    { title: "Blog Platform", desc: "A blog site with markdown support." },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
