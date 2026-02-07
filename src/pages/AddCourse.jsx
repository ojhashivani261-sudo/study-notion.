import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Stepper from "../components/Instructor/Course/Stepper";
import StepButtons from "../components/Instructor/Course/StepButtons";
import PreviewCourse from "../components/Instructor/Course/PreviewCourse";

import {
  updateCourse,
  updatePricing,
  nextStep,
  addSection,
} from "../redux/course/courseSlice";

const AddCourse = () => {
  const dispatch = useDispatch();

  // redux
  const course = useSelector((state) => state.courses.course);
  const pricing = useSelector((state) => state.courses.pricing);
  const sections = useSelector((state) => state.courses.sections);
  const step = useSelector((state) => state.courses.step);

  // local
  const [thumbnail, setThumbnail] = useState(null);
  const [courseId, setCourseId] = useState(null);
  const [sectionTitle, setSectionTitle] = useState("");

  // STEP 1
  const handleCreateCourse = async () => {
    if (!thumbnail) {
      alert("Please upload thumbnail");
      return;
    }

    const formData = new FormData();
    formData.append("Course_Title", course.title);
    formData.append("Select_Category", course.category);
    formData.append("Course_Overview", course.overview);
    formData.append("Course_Price", pricing.price);
    formData.append("Course_Thumbnail", thumbnail);

    const res = await fetch("http://localhost:5000/api/courses/create", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setCourseId(data.course._id);
    dispatch(nextStep());
  };

  // STEP 2
  const handlePublishCourse = async () => {
    if (!courseId) return alert("Create course first");

    await fetch(`http://localhost:5000/api/course/publish/${courseId}`, {
      method: "PUT",
    });

    alert("Course Published 🚀");
  };

  return (
    <div className="bg-black pb-20">
      <div className="text-white max-w-4xl mx-auto my-8">
        <h1 className="text-2xl font-bold mb-4">Create New Course</h1>

        <Stepper />

        {/* COURSE INFO */}
        <input
          placeholder="Course Title"
          value={course.title}
          onChange={(e) =>
            dispatch(updateCourse({ title: e.target.value }))
          }
          className="w-full p-2 mb-3 rounded bg-gray-800"
        />

        <select
          value={course.category}
          onChange={(e) =>
            dispatch(updateCourse({ category: e.target.value }))
          }
          className="w-full p-2 mb-3 rounded bg-gray-800"
        >
          <option value="">Select Category</option>
          <option value="web">Web Development</option>
          <option value="ml">Machine Learning</option>
        </select>

        <textarea
          placeholder="Course Overview"
          value={course.overview}
          onChange={(e) =>
            dispatch(updateCourse({ overview: e.target.value }))
          }
          className="w-full p-2 rounded bg-gray-800"
        />

        {/* THUMBNAIL */}
        <input
          type="file"
          onChange={(e) => setThumbnail(e.target.files[0])}
          className="w-full p-2 my-4 bg-gray-800"
        />

        {/* SECTION */}
        <h2 className="font-semibold mt-6">Course Sections</h2>
        <div className="flex gap-2">
          <input
          name="Section_Title"
            placeholder="Section title"
            value={sectionTitle}
            onChange={(e) => setSectionTitle(e.target.value)}
            className="flex-1 p-2 bg-gray-800 rounded"
          />
          <button
            onClick={() => {
              dispatch(addSection(sectionTitle));
              setSectionTitle("");
            }}
            className="px-4 bg-teal-500 rounded"
          >
            Add
          </button>
        </div>

        {/* SHOW SECTIONS */}
        {sections.map((sec, i) => (
          <p key={i} className="text-sm text-gray-300 mt-2">
            • {sec.title}
          </p>
        ))}

        {/* PRICING */}
        <input
          type="number"
          placeholder="Price"
          value={pricing.price}
          onChange={(e) =>
            dispatch(updatePricing({ price: e.target.value }))
          }
          className="w-full p-2 mt-4 bg-gray-800"
        />

        {step === 2 && <PreviewCourse />}

        <StepButtons
          onCreateCourse={handleCreateCourse}
          onPublishCourse={handlePublishCourse}
        />
      </div>
    </div>
  );
};

export default AddCourse;
