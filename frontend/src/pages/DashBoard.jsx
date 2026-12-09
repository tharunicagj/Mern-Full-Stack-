// import React from 'react'
import { Button } from "@/components/ui/button"
import Studentcard from "../components/StudentCard";
import StudentForm from "../components/StudentForm"
import StudentDetails from "@/components/StudentDetails"
import { useEffect, useState } from "react"
import socket from "../services/socket";

function Dashboard() {

    const [students, setStudents] = useState([]);

    // Update document title
    useEffect(() => {
        document.title = "Student count " + students.length;
    }, [students]);

    // Check Socket.IO connection
    useEffect(() => {

        const handleConnect = () => {
            console.log("Dashboard connected:", socket.id);
        };

        const handleError = (error) => {
            console.log("Socket error:", error.message);
        };

        socket.on("connect", handleConnect);
        socket.on("connect_error", handleError);

        if (socket.connected) {
            console.log("Dashboard connected:", socket.id);
        }

        return () => {
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleError);
        };

    }, []);

    // Add student
    const addStudent = (student) => {
        setStudents([...students, student]);
    };

    return (
        <div>
            <h1>Student Dashboard</h1>
            <p> Welcome to Student Management System!</p>

            <p>Check the browser console for Socket.IO connection status</p>
            </div>

        
    );
}

export default Dashboard;