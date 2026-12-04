import React, { useEffect, useState } from "react";
import Layout from "../../common/Layout";
import axios from "axios";
import {useNavigate} from 'react-router-dom'

const PurchasedFormationsList = () => {
   

   const [formations, setFormation]=useState([]);
   const navigate=useNavigate();

  useEffect(()=>{
    getPurchasedCourses();
  },[]);


  const getPurchasedCourses=async()=>{
    try{
      
      const res= await axios.get("/api/ParticipantFormations",{withCredentials:true});
      if(res.status===200){
        console.log("purchased courses: ",res.data.$values);
        setFormation(res.data.$values);
      }else{
        console.log("No status");
      }

    }catch(err){
      console.log("error to get purchased courses related to this user ",err);
    }
  }
  
  const handleGoToCourse=(id)=>{
    navigate(`/list-formations/${id}`);
  }

  return (
    <Layout>
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Your Purchased Formations</h2>
      {formations.length === 0 ? (
        <p className="text-gray-500">You haven't purchased any formations yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formations.map((formation) => (
            <div
              key={formation.id}
              className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
            >
              <img
                src={formation.imageFormation || "https://via.placeholder.com/150"}
                alt={formation.title}
                className="w-full h-40 object-cover rounded-md"
              />
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {formation.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Instructor: {formation.instructor || "N/A"}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Purchased on: {new Date(formation.purchasedOn).toLocaleDateString()}
                </p>
                <div className="mt-3">
                  <p className="text-sm text-gray-600">Progress</p>
                  <div className="relative w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="absolute top-0 left-0 h-4 bg-blue-500 rounded-full"
                      style={{ width: `${formation.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {formation.progress}% Complete
                  </p>
                </div>
              </div>
              <button
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                onClick={() => handleGoToCourse(formation.formationId)}
              >
                 Go to Course
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </Layout>
  );
};

const handleGoToCourse = (id) => {
  // Navigate to the course page
  console.log("Navigate to course:", id);
};

export default PurchasedFormationsList;
