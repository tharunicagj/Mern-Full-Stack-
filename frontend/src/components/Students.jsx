import React, { useState, useEffect } from 'react'
//import axios from'axios'
//const allowedDomain = "https://jsonplaceholder.typicode.com";

/*const api=axios.create({
  baseURL:allowedDomain
})
api.interceptors.request.use((config)=>{
   const url=new URL(config.url,config.baseURL);
   if(url.origin!==allowedDomain)
   {
    throw new Error("Request to unallowed Domain");
   } 
   return config;
});*/
import{
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from '../services/StudentApi.jsx';

function Student() {
  const [students,setStudents]=useState([]);
  const[formData,setFormData]=useState({name:"",email:"",department:"",age:""});

  const[editId,setEditId]=useState(null);

  //GET -fetch all students
  const fetchStudents=async()=>{
    try{
      const data=await getStudents();
      setStudents(data);
    }catch(error){
      console.error("Error fetching students:",error);
    }
  };

useEffect(()=>{
  fetchStudents();
},[]);

//handle input changes

const handleChange =(e)=>{
  setFormData({
    ...formData,
    [e.target.name]:e.target.value

  });
}

const handleSubmit=async(e)=>{
  e.preventDefault();
  try {
    const studentData={
      ...formData,
      age:Number(formData.age)
    };
    if(editId){
      await updateStudent(editId,studentData);
      alert("Student updated successfully");
    }else{
      await addStudent(studentData);
      alert("Student added successfully");
    }
    setFormData({name:"",email:"",department:"",age:""});
    setEditId(null);
    await fetchStudents();
  }catch(error){
    console.error(error);
    alert(error.response?.data?.message || "Something Went Wrong");
  }
};

const handleEdit = (student) => {
  setFormData({
    name: student.name,
    email: student.email,
    department: student.department,
    age: student.age
  });
  setEditId(student._id);
};

const handleDelete = async (id) => {
  try {
    await deleteStudent(id);
    alert("Student deleted successfully");
    await fetchStudents();
  } catch (error) {
    console.error(error);
    alert("Error deleting student");
  }
};

const handleCancel=()=>{
  setEditId(null);
  setFormData({name:"",email:"",department:"",age:""});
};


return(
  <div style={{padding:"30px"}}>
    <h1> Student Management System</h1>
    <h2> {editId ? "Update Student" :"Add Student" }
    </h2>
    <form onSubmit={handleSubmit}>
      <input
      type="text"
      name="name"
      placeholder="Enter name"
      value={formData.name}
      onChange={handleChange}
      required/>
      <br></br>

      <input type="email"
       name="email"
       placeholder="Enter email" 
       value={formData.email

       }onChange={handleChange}required/>
      <br></br>
      <input type="text"name="department"placeholder="Enter department"value={formData.department}onChange={handleChange}required/>
      <br></br>
      <input type="number"name="age"placeholder="Enter age"value={formData.age}onChange={handleChange}min="18" max="50"required/>
      <br></br>
      <button type="submit">{editId ? "Update Student" :"Add Student"}</button>
      {/* This button is shown only while editing. */}
      {editId && (<button type="button" onClick={handleCancel}>Cancle</button>)}

     </form>
     <hr />
     <h2>Students List</h2>
     <table border="1" cellPadding="10">
      
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>
        <tbody>
          {students.map((student)=>(
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.age}</td>
              <td>
                <button onClick={()=>handleEdit(student)}>Edit</button>
                <button onClick={()=>handleDelete(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
  </div>
  );
}
export default Student;



/*const Students = () => {
  const [students,setStudents]=useState([]);
  const[name,setname]=useState("");
  const[email,setemail]=useState("")
  const getstudents=async()=>{
    try{
      const response=await api.get("/users");
      setStudents(response.data);
    }catch(error){
      console.error("Error fetching students : ",error);
    }
  };
  
  //add students

  const addstudents=async()=>{
    try{
      const response = await api.post("/users",{name:name,email:email});
      setStudents([...students,response.data]);
      setname("")
      setemail("")
    }catch(error){
      console.error("Error adding student: ",error);
    }
   
  }

  //edit student


  //update students
   const updateStudent=async(id)=>
  {
    try{
      const response=await api.put(`/users/${id}`,{name:name,email:email});
      setStudents(
      students.map((student)=>
        student.id===id ? response.data:student
    ))
  }
    catch(error){
      console.error("Error updating student:",error);
    }
  };
  return (
    <div>
      <p>Students data</p><br></br>
      <button className="bg-orange-200 text-black" onClick={getstudents} >Get Students</button><br></br>
      <br></br> 
      <input
      type="text" placeholder='enter name' value={name} onChange={(e)=>setname(e.target.value)} /><br></br>
      <input
      type="text" placeholder='enter email' value={email} onChange={(e)=>setemail(e.target.value)} />
      <button className="bg-orange-200 text-black" onClick={addstudents}>Add Students</button>
        
      <ul>
        <br></br>
        {students.map((student)=>(
          <li key={student.id}>  {student.id} -- {student.name} -- {student.email} <br></br>
          <button onClick={()=>setname(student.name )& setemail(student.email)} >  edit</button> <br></br>
          <button onClick={()=>updateStudent(student.id)}>  Update</button>
          </li>
          
        ))}
      </ul>
    </div>
  )
}*/

