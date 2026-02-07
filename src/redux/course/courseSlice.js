// src/redux/course/courseSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

export const publishCourse = createAsyncThunk(
  "course/publishCourse",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { courses } = getState();

      const response = await axios.post(
        "http://localhost:5000/api/courses/create",
        courses
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  step: 1,
  loading: false,
  published: false,
  error: null,

  course: {
    title: "",
    category: "",
    level: "",
    language: "",
    thumbnail: null,
    overview: "",
  },

  sections: [
    // {
    //   title: "Introduction",
    //   lectures: [{ title: "Welcome", video: null }]
    // }
  ],

  pricing: {
    price: "",
    discount: "",
  },
};

// slice +Reducer
const courseSlice = createSlice({
  name: "course",
  initialState,

  reducers: {
    // 🔸 step control
    nextStep(state) {
      state.step += 1;
    },

    prevStep(state) {
      state.step -= 1;
    },

    // 🔸 course basic info
    updateCourse(state, action) {
      state.course = {
        ...state.course,
        ...action.payload,
      };
    },

    // 🔸 section handling
    addSection(state, action) {
      state.sections.push({
        title: action.payload,
        lectures: [],
      });
    },

    addLecture(state, action) {
      const { sectionIndex, lecture } = action.payload;
      state.sections[sectionIndex].lectures.push(lecture);
    },

    // 🔸 pricing
    updatePricing(state, action) {
      state.pricing = {
        ...state.pricing,
        ...action.payload,
      };
    },

    // 🔸 reset after publish
    resetCourse() {
      return initialState;
    },
  },



   // 👇 THIS IS NEW (add only)
  extraReducers: (builder) => {
    builder
      .addCase(publishCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(publishCourse.fulfilled, (state) => {
        state.loading = false;
        state.published = true;
      })
      .addCase(publishCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});


export const {
  nextStep,
  prevStep,
  updateCourse,
  addSection,
  addLecture,
  updatePricing,
  resetCourse,
} = courseSlice.actions;

export default courseSlice.reducer;


