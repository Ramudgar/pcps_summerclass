const ServicesPage = () => {
  const services = [
    {
      id: 1,
      name: "Web Development",
    },
    {
      id: 2,
      name: "Mobile App Development",
    },
    {
      id: 3,
      name: "UI/UX Design",
    },
    {
      id: 4,
      name: "Digital Marketing",
    },
    {
      id: 4,
      name: "Digital Marketing",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Services</h2>

      <ul className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-4">
        {services.map((service, index) => {
          return (
            <li
              key={index}
              className="py-2 px-4 rounded-md hover:bg-gray-100 transition cursor-pointer"
            >
              {service.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ServicesPage;
