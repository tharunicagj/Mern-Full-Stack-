import React from 'react'

const StudentDetails = ({Name,email,age,course}) => {
  return (
    <div>
      <h3>{Name}</h3>
      <p>{email}</p>
      <p>"age":{age}</p>
      <p>"course":{course}</p>
    </div>
  )
}

export default StudentDetails;