export default function TechIcons() {
  const tech = [
    { name: "HTML", logo: "/icons/html.png" },
    { name: "CSS", logo: "/icons/css.png" },
    { name: "JavaScript", logo: "/icons/javascript.png" },
    { name: "React", logo: "/icons/react.png" },
    { name: "Next.js", logo: "/icons/next.png" },
    { name: "Node.js", logo: "/icons/node.png" },
    { name: "Express", logo: "/icons/express.png" },
    { name: "MongoDB", logo: "/icons/mongodb.png" },
    { name: "Git", logo: "/icons/git.png" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mt-6">
      {tech.map((item) => (
        <div
          key={item.name}
          className="bg-neutral-800 rounded-lg p-4 flex flex-col items-center text-white"
        >
          <img src={item.logo} alt={item.name} className="w-10 h-10 mb-2" />
          <p className="text-sm">{item.name}</p>
        </div>
      ))}
    </div>
  );
}
