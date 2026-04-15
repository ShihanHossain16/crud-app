
const Student = require("../model/student");

const addStudent = async (req,res)=>{
    const {name,email,gender,city} = req.body;
    const newStudent = new Student({
        name,email,gender,city
    })
    await newStudent.save();
    res.status(201).json({message:"student added successfully",student:newStudent})
    
}

const allStudent = async (req,res)=>{
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({message:'Error retrieving students',error})
    }
}


// find id 

const getStudentById = async (req,res)=>{
    const {id} = req.params;
    try {
        const student = await Student.findById(id);
        if(!student){
            throw Error("student not found");
        }
        res.status(200).json(student)
    } catch (error) {
        res.status(500).json({message:"Error retrieving student",error})
    }
}
// update 

const updateStudentById = async (req,res)=>{
    const {id} = req.params;
    const {name,email,gender,city} = req.body;
    try {
        const updateStudent = await Student.findByIdAndUpdate(id, {name,email,gender,city}, {new:true});
        if(!updateStudent){
            throw new Error("student not found")
        }
        res.status(200).json(updateStudent)
    } catch (error) {
        res.status(500).json({message:'Error updating student',error})
    }
}


// delete 

const deleteStudentById = async (req,res) => {
    const {id} = req.params;
    try {
        const deletedStudent = await Student.findByIdAndDelete(id);
        if(!deletedStudent){
            throw new Error("student not found")
        }
        res.status(200).json({message:'student deleted successfully'})
    } catch (error) {
        res.status(500).json({message:'Error deleting student',error})
    }
}

module.exports = {addStudent, allStudent,getStudentById,updateStudentById,deleteStudentById}