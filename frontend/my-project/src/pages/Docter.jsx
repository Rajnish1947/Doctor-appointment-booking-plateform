// import React, { useContext, useEffect, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext'

// const Docter = () => {
//   const {speciality}=useParams()
//   const nevigate=useNavigate()
//  const {doctors}=useContext(AppContext)
//  const [filterDoc,SetfilterDoc]=useState([]);
//  const applyFilter=()=>{
//   if(speciality){
//     SetfilterDoc(doctors.filter(doc=>doc.speciality===speciality))
//   } else{
//     SetfilterDoc(doctors)
//   }
//  }
//  useEffect(()=>{
// applyFilter()
//  },[doctors,speciality])
//   return (
//     <div>
//  <p className='text-gray-600'>Browse through the doctors specialist.</p>
//  <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
//   <div className='flex flex-col gap-4 text-sm text-gray-600'> <p>General physician</p>
//   <p className={`w-[94vw] sm:w-auto pl-3  py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Gynecologist</p>
//   <p className={`w-[94vw] sm:w-auto pl-3  py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Dermatologist</p>
//   <p className={`w-[94vw] sm:w-auto pl-3  py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Pediatricians</p>
//   <p className={`w-[94vw] sm:w-auto pl-3  py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Neurologist</p>
//   <p className={`w-[94vw] sm:w-auto pl-3  py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Gastroenterologist</p></div>

//  </div>
//  <div className='w-full grid grid-cols-auto gap-4 gap-y-6 mt-6'>
// {
//   filterDoc.map((item, index) => (
//     <div onClick={()=>nevigate(`/docter/${item._id}`)} className='border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
//       <img className='bg-blue-50 w-full h-auto' src={item.image} alt={item.name} />
//       <div className='p-4'>
//         <div className='flex items-center gap-2 text-sm text-center text-green-500'>
//           <p className='w-2 h-2 bg-green-500 rounded-full'></p>
//           <p>Available</p>
//         </div>
//         <p className='font-bold'>{item.name}</p>
//         <p className='text-gray-700'>{item.speciality}</p>
//       </div>
//     </div>
//   ))
// }
//  </div>
//     </div>
//   )
// }

// export default Docter

import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctor = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div>
      <p className="text-gray-600">Browse through the doctors specialist.</p>
      <div className="flex flex-col sm:flex-row gap-5 mt-5">
        {/* Sidebar */}
        <div className="flex flex-col gap-4 text-sm text-gray-600 w-full sm:w-1/4">
          <p
            onClick={() =>
              speciality === "General physician"
                ? navigate("/docter")
                : navigate(`/docter/General physician`)
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            General physician
          </p>
          <p
            onClick={() =>
              speciality === "Gynecologist"
                ? navigate("/docter")
                : navigate("/docter/Gynecologist")
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            Gynecologist
          </p>
          <p
            onClick={() =>
              speciality === "Dermatologist"
                ? navigate("/docter")
                : navigate("/docter/Dermatologist")
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            Dermatologist
          </p>
          <p
            onClick={() =>
              speciality === "Pediatricians"
                ? navigate("/docter")
                : navigate(`/docter/Pediatricians`)
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            Pediatricians
          </p>
          <p
            onClick={() =>
              speciality === "Neurologist"
                ? navigate("/docter")
                : navigate("/docter/Neurologist")
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            Neurologist
          </p>
          <p
            onClick={() =>
              speciality === "Gastroenterologist"
                ? navigate("/docter")
                : navigate("/docter/Gastroenterologist")
            }
            className="pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer hover:bg-gray-200"
          >
            Gastroenterologist
          </p>
        </div>

        {/* Image Group */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full sm:w-3/4">
          {filterDoc.map((item, index) => (
            <div
            onClick={() => navigate(`/appointment/${item._id}`)}
              className="border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:transform hover:-translate-y-2 transition-transform duration-500"
              key={index}
            >
              <img
                className="w-full h-55 object-cover"
                src={item.image}
                alt={item.name}
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-green-500">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Available</span>
                </div>
                <p className="font-bold">{item.name}</p>
                <p className="text-gray-700">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctor;
