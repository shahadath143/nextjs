export default function ProjectCard({ title, description, link }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <a href={link} target="_blank" className="text-blue-600 font-semibold hover:underline">
        View Project →
      </a>
    </div>
  );
}
