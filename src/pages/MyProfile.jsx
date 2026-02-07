import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile, updateMyProfile } from "../redux/auth/authSlice";

const MyProfile = () => {
  const dispatch = useDispatch();
  const { instructor } = useSelector((state) => state.auth);

  const [edit, setEdit] = useState(false);

  const [formData, setFormData] = useState({
    bio: "",
    qualification: "",
    experience: 0,
    expertise: "",
  });

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (instructor) {
      setFormData({
        bio: instructor.bio || "",
        qualification: instructor.qualification || "",
        experience: instructor.experience || 0,
        expertise: instructor.expertise.join(", "),
      });
    }
  }, [instructor]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    dispatch(
      updateMyProfile({
        ...formData,
        expertise: formData.expertise.split(",").map(i => i.trim()),
      })
    );
    setEdit(false);
  };

  if (!instructor) return <p className="text-center">Loading profile...</p>;

  return (
    <div className="pt-20 flex justify-center items-center p-6">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl grid grid-cols-3 overflow-hidden">

        {/* LEFT PROFILE CARD */}
        <div className="bg-gradient-to-b from-yellow-500 to-red-600 text-white p-6 flex flex-col items-center">
          <img
            src={instructor.avatar}
            alt="Instructor Avatar"
            className="w-32 h-32 rounded-full border-4 border-white object-cover"
          />

          <h2 className="mt-4 text-xl font-semibold">
            {instructor.name}
          </h2>

          <p className="text-sm opacity-90">
            {instructor.email}
          </p>

          <span className="mt-3 text-xs px-3 py-1 rounded-full bg-white/20">
            {instructor.isApproved ? "Approved Instructor" : "Approval Pending"}
          </span>
        </div>

        {/* RIGHT DETAILS */}
        <div className="col-span-2 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-700">
              Profile Details
            </h3>

            <button
              onClick={() => setEdit(!edit)}
              className="text-sm text-indigo-600 font-medium"
            >
              {edit ? "Cancel" : "Edit"}
            </button>
          </div>

          {/* BIO */}
          <div>
            <label className="text-sm text-gray-500">Bio</label>
            {edit ? (
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            ) : (
              <p className="text-gray-700">{instructor.bio || "—"}</p>
            )}
          </div>

          {/* QUALIFICATION */}
          <div>
            <label className="text-sm text-gray-500">Qualification</label>
            {edit ? (
              <input
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            ) : (
              <p className="text-gray-700">{instructor.qualification}</p>
            )}
          </div>

          {/* EXPERIENCE */}
          <div>
            <label className="text-sm text-gray-500">Experience</label>
            {edit ? (
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            ) : (
              <p className="text-gray-700">
                {instructor.experience} years
              </p>
            )}
          </div>

          {/* EXPERTISE */}
          <div>
            <label className="text-sm text-gray-500">Expertise</label>
            {edit ? (
              <input
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            ) : (
              <div className="flex flex-wrap gap-2 mt-1">
                {instructor.expertise.length > 0 ? (
                  instructor.expertise.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm">No expertise added</span>
                )}
              </div>
            )}
          </div>

          {edit && (
            <button
              onClick={handleSave}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded"
            >
              Save Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
