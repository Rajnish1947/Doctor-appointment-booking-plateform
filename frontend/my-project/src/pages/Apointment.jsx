import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors } = useContext(AppContext);

  const [docInfo, setDocInfo] = useState(null);

  const fetchDocInfo = () => {
    const doc = doctors.find((doc) => doc._id === docId); // Corrected find method
    setDocInfo(doc);
    console.log(doc);
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  if (!docInfo) {
    return <div>Loading...</div>; // Show loading message if docInfo is not available yet
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4  ">
      {/* docters detailes */}

      <div>
        <img
          className="bg-primary w-full sm:max-w-72 rounded-lg"
          src={docInfo.image}
          alt={`Dr. ${docInfo.name}`}
        />
      </div>
      <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 ">
        {/* doc onformation */}
        <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
          {docInfo.name}
          <img className="w-5" src={assets.verified_icon} alt="" />
        </p>
     
        <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
          <p>
            {docInfo.degree}-{docInfo.speciality}
          </p>
          <button className="py-0.5 px-2 border text-xs rounded-full">{docInfo.experience}</button>
        </div>
        <div>
          {/* { docter about} */}
          <p className="flex items-center gap-1 text-sm font text-gray-900 mt-3">
            About <img src={assets.info_icon} alt="" />
          </p>
          <p className="text-sm text-gray-500 max-w-[700px] mt-1">{docInfo.about}</p>
        </div>
        <p className="text-gray-500 font-medium mt-4">Appointment fee: <span className="text-gray-600">${docInfo.fees}</span></p>
      </div>
    </div>
  );
};

export default Appointment;
