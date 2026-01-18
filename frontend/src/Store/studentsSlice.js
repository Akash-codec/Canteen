import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:8000/api/students";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

export const fetchStudentById = createAsyncThunk(
  "students/fetchStudentById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data; // Expected { student, orders }
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

export const addStudent = createAsyncThunk(
  "students/addStudent",
  async (studentData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, studentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

const studentsSlice = createSlice({
  name: "students",
  initialState: {
    items: [],
    currentStudent: null, // includes orders for that student
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch All Students
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        toast.error(action.payload?.message || "Failed to fetch students");
      })
      // Fetch Student By ID
      .addCase(fetchStudentById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudentById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentStudent = action.payload;
      })
      .addCase(fetchStudentById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        toast.error(action.payload?.message || "Failed to fetch student details");
      })
      // Add Student
      .addCase(addStudent.fulfilled, (state, action) => {
        state.items.push(action.payload);
        toast.success("Student added successfully!");
      })
      .addCase(addStudent.rejected, (state, action) => {
        toast.error(action.payload?.message || "Failed to add student");
      });
  },
});

export default studentsSlice.reducer;
