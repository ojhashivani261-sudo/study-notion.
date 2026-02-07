import React from 'react'
import Sidebar from './Sidebar'

const DashbordLayout = () => {

    const course = [
  {
    id: "c1",
    title: "React for Beginners",
    category: "Web Development",
    description: "Learn React from scratch with hands-on projects.",
    thumbnail:
      "https://img.youtube.com/vi/bMknfKXIFA8/maxresdefault.jpg",
    students: 320,
    videos: 24,
    status: "Published",
    instructor: "John Doe",
  },
  {
    id: "c2",
    title: "Full Stack MERN",
    category: "Full Stack Development",
    description: "Build complete web apps using MERN stack.",
    thumbnail:
      "https://img.youtube.com/vi/7CqJlxBYj-M/maxresdefault.jpg",
    students: 180,
    videos: 56,
    status: "Published",
    instructor: "Jane Smith",
  },
  {
    id: "c3",
    title: "JavaScript Mastery",
    category: "Programming",
    description: "Deep dive into JavaScript concepts and logic.",
    thumbnail:
      "https://img.youtube.com/vi/PkZNo7MFNFg/maxresdefault.jpg",
    students: 450,
    videos: 40,
    status: "Draft",
    instructor: "Alice Johnson",
  },
//   {
//     id: "c4",
//     title: "Data Structures & Algorithms",
//     category: "DSA",
//     description: "Crack interviews with DSA in JavaScript.",
//     thumbnail:
//       "https://img.youtube.com/vi/8hly31xKli0/maxresdefault.jpg",
//     students: 210,
//     videos: 60,
//     status: "Published",
//   },
];

    return (
    <div className=" text-black rounded-xl shadow hover:shadow-lg transition">
        <h2 className="text-2xl font-bold mb-4 text-white p-4">My Courses</h2>
        <div className="flex justify-between items-center p-4">
                
            {
                course.map((c) => (
                    <div key={c.id} className="w-1/4 p-4 border border-gray-700 rounded-lg bg-gray-950  text-white mx-2">
                        <img src={c.thumbnail} alt={c.title} className="w-full h-40 object-cover rounded-lg mb-4" />    
                        <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
                        <p className="text-sm text-white mb-1">Category: {c.category}</p>
                        <p className="text-sm text-white mb-1">Students Enrolled: {c.students}</p>
                        <p className="text-sm text-white mb-1">Videos: {c.videos}</p>
                        <p className="text-sm text-white">Status: {c.status}</p>
                        <p className="text-sm text-white">Instructor: {c.instructor}</p>
                    </div>
                ))
            }
            </div>
    </div>
  );
}

export default DashbordLayout