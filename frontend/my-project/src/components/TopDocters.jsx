// import React from 'react'
// import { doctors } from '../assets/assets';

// const TopDocters = () => {
//   return (
//     <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10 '>
//       <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
//       <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
//    <div className='w-full grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 '>
//     {/* slice is method jitana chahiye utana ko number lata hai */}
//     {doctors.slice(0,10).map((item,index)=>(
//         <div className='border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}> 
//             <img className='bg-blue-50' src={item.image} alt="" />
//             <div className='p-4'>
//                 <div className='flex items-center gap-2 text-sm text-center text-green-500'> 
//                     <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
//                 </div>
//                 <p>{item.name}</p>
//                 <p>{item.speciality}</p>
//             </div>
//         </div>
        

//     ))}
//    </div>
//     </div>
//   )
// }

// export default TopDocters;
import React from 'react';
// import { doctors } from '../assets/assets';
import { useNavigate} from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from "../context/AppContext";
const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium text-center'>Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
      <div  className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {doctors.slice(0, 10).map((item, index) => (
          <div 
          onClick={() => navigate(`/appointment/${item._id}`)}
          
          className='border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
            <img className='bg-blue-50' src={item.image} alt={item.name} />
            <div className='p-4'>
              <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                <p className='w-2 h-2 bg-green-500 rounded-full'></p>
                <p>Available</p>
              </div>
              <p className='font-bold'>{item.name}</p>
              <p className='text-gray-700'>{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopDoctors;

// import React, { useContext } from 'react';

// import { Navigate, useNavigate } from 'react-router-dom';
// import { AppContext}  from '../context/AppContext';
// const TopDoctors = () => {
//   const nevigate=useNavigate()
//   // yaha pe ham docter ko use context ke help se la rahe hai
//   const {doctors}=useContext(AppContext)
//   return (
//     <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
//       <h1 className='text-3xl font-medium text-center'>Top Doctors to Book</h1>
//       <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
//       <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
//         {doctors.slice(0, 8).map((item, index) => (
//           <div onClick={()=>nevigate(`/apointment/${item._id}`)} className='border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
//             <img className='bg-blue-50 w-full h-auto' src={item.image} alt={item.name} />
//             <div className='p-4'>
//               <div className='flex items-center gap-2 text-sm text-center text-green-500'>
//                 <p className='w-2 h-2 bg-green-500 rounded-full'></p>
//                 <p>Available</p>
//               </div>
//               <p className='font-bold'>{item.name}</p>
//               <p className='text-gray-700'>{item.speciality}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       <button onClick={()=> {nevigate('/docter');scrollTo(0,0)}} className='bg-blue-50 text-gray-500 px-12 py-2 rounded-full mt-10'>more</button>
//     </div>
//   );
// };

// export default TopDoctors;

