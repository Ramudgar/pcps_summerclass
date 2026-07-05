// CourseCard.jsx
import { Star, Clock, BookOpen, Users } from "lucide-react";

export default function CourseCard() {
const courses = [{
  id: 1,
  title: "Complete React & Tailwind CSS Bootcamp",
  instructor: "John Anderson",
  description: "Learn modern React, Tailwind CSS, reusable components, hooks, and build production-ready projects.",
  duration: "10 Weeks",
  lessons: "45 Lessons",
  rating: 4.9,
  students: "1,250 Students",
  price: "$49"
},
{
    id: 2,
  title: "Advanced JavaScript & ES6 Mastery",
  instructor: "Jane Smith",
  description: "Master advanced JavaScript concepts, ES6 features, and build complex applications with modern JavaScript.",
  duration: "8 Weeks",
  lessons: "30 Lessons",
  rating: 4.8,
  students: "900 Students",
  price: "$39"
},
{
    id: 3,
  title: "Python for Data Science",
  instructor: "Alice Johnson",
  description: "Learn Python for data analysis, visualization, and machine learning.",
  duration: "12 Weeks",
  lessons: "60 Lessons",
  rating: 4.7,
  students: "1,500 Students",
  price: "$59"
}
];

  return (

   courses.map((course)=>{

    return (

        <div className="flex flex-row flex-wrap justify-center gap-6">
        <div className="max-w-sm overflow-hidden rounded-3xl bg-white shadow-md border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Course Image */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
          alt="React Course"
          className="h-56 w-full object-cover"
        />

        <span className="absolute top-4 left-4 rounded-full bg-blue-600 px-4 py-1 text-sm font-medium text-white">
          {course.title}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Instructor */}
        <div className="mb-4 flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
            alt="Instructor"
            className="h-10 w-10 rounded-full object-cover"
          />

          <div>
            <p className="text-sm text-gray-500">Instructor</p>
            <h4 className="font-semibold text-gray-800">
              John Anderson
            </h4>
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-xl font-bold text-gray-900">
        {course.title}
        </h2>

        <p className="mb-5 text-sm text-gray-500">
          Learn modern React, Tailwind CSS, reusable components,
          hooks, and build production-ready projects.
        </p>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>10 Weeks</span>
          </div>

          <div className="flex items-center gap-2">
            <BookOpen size={16} />
            <span>45 Lessons</span>
          </div>

          <div className="flex items-center gap-2">
            <Star
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
            <span>4.9 Rating</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={16} />
            <span>1,250 Students</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-5">
          <div>
            <p className="text-sm text-gray-500">Course Price</p>
            <h3 className="text-2xl font-bold text-blue-600">
              $49
            </h3>
          </div>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
    </div>

    ) })

    
  );
}