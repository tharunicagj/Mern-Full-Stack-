import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema=z.object({
Name:z
.string()
.min(4,"must be 4 characters")
.max(20,"must be 20 characters")
.trim()
.regex(/^[a-zA-Z\s]+$/,"invalid name")
.transform(clean),

email:z
.string()
.trim()
.email("enter valid email")
.toLowerCase(),

age: z.coerce
.number({message:"Age must be a number"})
.int("Age must be a whole number")
.min(18,"Minimum age is 18")
.max(60,"Maximum age is 60"),

course: z.enum(["CSE","ECE", "CSBS","MECH"],{
    message:"Select a course",
  })
});
export default studentSchema;


