const ProgramPage = () => {
  const programs = [
    {
      name: "Mern Stack with AI",
      description: "Learn the Mern Stack with AI integration.",
    },
    {
      name: "Full Stack Development",
      description: "Master full stack development with modern technologies.",
    },
    {
      name: "Data Science",
      description: "Dive into the world of data analysis and visualization.",
    },
    {
      name: "Machine Learning",
      description:
        "Build intelligent systems with machine learning algorithms.",
    },
    {
      name: "Artificial Intelligence",
      description: "Explore the frontiers of artificial intelligence.",
    },
    {
      name: "AI Automation",
      description: "Automate tasks with the power of artificial intelligence.",
    },
    {
      name: "AI in Business",
      description: "Leverage AI for business growth and innovation.",
    },
    {
      name: "AI in Healthcare",
      description: "Transform healthcare with AI-driven solutions.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12 flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
        Programs We Offer
      </h2>

      {/* List Container */}
      <ul className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 space-y-4">
        {programs.map((program, index) => {
          return (
            <>
            <li
              key={index}
              className="p-3 rounded-md hover:bg-gray-100 transition cursor-pointer"
            >
              {program.name}
            </li>

            <p className="text-gray-600">{program.description}  </p>
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default ProgramPage;
