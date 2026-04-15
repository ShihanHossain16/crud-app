import React, { useState } from 'react'
import {studentBaseUrl} from '../axiosInstance';


function Home() {

  const [studentForm, setStudentForm] = useState({
    name: "",
    email: "",
    gender: "",
    city: "",
  });

  const handleFormChange = (e) =>{
    const {name,value} = e.target;
    setStudentForm((prev)=>({
      ...prev,
      [name]:value
    }))
  };


  // const handleSubmit = async () => {
  //   try {
  //     const {studentData} = await studentBaseUrl.post("/add", studentForm);
  //     if(studentData?.success){
  //       alert(studentData?.message);
  //     }
  //     console.log(studentData)
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }

  const handleSubmit = async () => {
  try {
    const { data: studentData } = await studentBaseUrl.post("/add", studentForm);

    if (studentData?.success) {
      alert(studentData?.message);
    }

    console.log(studentData);
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};


 console.log('studentForm',studentForm)


  return (
  <div className="w-full px-5 my-6 min-h-[calc(100vh-60px)]">
  <div className="w-full grid grid-cols-4 gap-3">

    <div className="w-full flex flex-col gap-2 rounded">
      <label htmlFor="">Name</label>
      <input name='name' value={studentForm.name} onChange={handleFormChange} type="text" placeholder="name" className="w-full border border-gray-100 h-8 px-2"/>
    </div>

    <div className="w-full flex flex-col gap-2 rounded">
      <label htmlFor="">Email</label>
      <input name='email' value={studentForm.email} onChange={handleFormChange} type="email" placeholder="email" className="w-full border border-gray-100 h-8 px-2"/>
    </div>

    <div className="w-full flex flex-col gap-2 rounded">
      <label htmlFor="">Gender</label>
      <input name='gender' value={studentForm.gender} onChange={handleFormChange} type="text" placeholder="gender" className="w-full border border-gray-100 h-8 px-2"/>
    </div>

    <div className="w-full flex flex-col gap-2 rounded">
      <label htmlFor="">City</label>
      <input name='city' value={studentForm.city} onChange={handleFormChange} type="text" placeholder="city" className="w-full border border-gray-100 h-8 px-2"/>
    </div>
  </div>

  {/* button  */}

  <div className="w-full flex justify-end">
    <button onClick={handleSubmit} className="bg-green-900 text-white h-9 w-22 rounded cursor-pointer hover:bg-green-950 my-4">SUBMIT</button>
  </div>





  {/* table data  */}
  
  <div className='w-full mt-10'>
      <div className="w-full">
        <table className='w-full bg-white divide-y divide-gray-200'>

          <thead className='bg-gray-50'>
            <tr>
              <th className='tracking-wider px-6 py-3 text-left text-xs font-bold uppercase'>Name</th>
              <th className='tracking-wider px-6 py-3 text-left text-xs font-bold uppercase'>Email</th>
              <th className='tracking-wider px-6 py-3 text-left text-xs font-bold uppercase'>Gender</th>
              <th className='tracking-wider px-6 py-3 text-left text-xs font-bold uppercase'>City</th>
            </tr>
          </thead>

          <tbody className='bg-white divide-y divide-gray-200'>
            <tr className='hover:bg-gray-200'>
              <td className='px-6 py-3 whitespace-nowrap'>John Doe</td>
              <td className='px-6 py-3 whitespace-nowrap'>john@gmail.com</td>
              <td className='px-6 py-3 whitespace-nowrap'>Male</td>
              <td className='px-6 py-3 whitespace-nowrap'>Dhaka</td>
            </tr>
          </tbody>

        </table>
      </div>
    </div>

</div>

  )
}

export default Home