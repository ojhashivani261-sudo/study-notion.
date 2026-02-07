import { useDispatch, useSelector } from "react-redux";
import { nextStep, prevStep } from "../../../redux/course/courseSlice";

const StepButtons = ({ onCreateCourse, onPublishCourse }) => {
  const dispatch = useDispatch();
  const step = useSelector((state) => state.courses.step);

  return (
    <div className="flex justify-between mt-8">

      {step > 1 && (
        <button
          onClick={() => dispatch(prevStep())}
          className="px-6 py-2 bg-gray-700 rounded"
        >
          Back
        </button>
      )}

      {step === 1 && (
        <button
          onClick={onCreateCourse}
          className="px-6 py-2 bg-teal-500 rounded"
        >
          Create Course
        </button>
      )}

      {step === 2 && (
        <button
          onClick={onPublishCourse}
          className="px-6 py-2 bg-green-500 rounded"
        >
          Publish Course
        </button>
      )}

    </div>
  );
};

export default StepButtons;
