import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
    throw new Error("VITE_API_URL is missing. Check your Vercel environment variables.");
}

const API_URL = `${BASE_URL.replace(/\/$/, "")}/api/students`;

// GET - Get all students
export const getStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add student
export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student, {
        withCredentials: true
    });
    return response.data;
};

// PUT - Update student
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student, {
        withCredentials: true
    });
    return response.data;
};

// DELETE - Delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        withCredentials: true
    });
    return response.data;
};

// POST - Register student
export const registerStudent = async (student) => {
    const response = await axios.post(`${API_URL}/register`, student, {
        withCredentials: true
    });
    return response.data;
};

// POST - Login student
export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,
        {
            withCredentials: true
        }
    );

    return response.data;
};

// GET - Student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, {
        withCredentials: true
    });
    return response.data;
};