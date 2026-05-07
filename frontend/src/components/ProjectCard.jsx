export default function ProjectCard({project,onClick}){
  return(
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:-translate-y-1 hover:border-blue-200 transition-all group"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
        {project.name}
      </h3>
      <p className="text-gray-500 text-sm line-clamp-2">
        {project.description}
      </p>
    </div>
  );
}