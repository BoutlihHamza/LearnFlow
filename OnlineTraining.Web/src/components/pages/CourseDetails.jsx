import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {useParams} from "react-router-dom"
import Layout from '../../common/Layout';
import {CourseDetails}  from '../layouts/courseDetails/index';



const CourseDetails01 = () => {
     const {id}=useParams();
     const [course, setCourse]= useState(null);
  
     useEffect(()=>{

        const getSingleCourse=async ()=>{
            try{
                const res= await axios.get(`/get-formation/${id}`,{ withCredentials: true });
                if(res.status===200){
                    setCourse(res.data);
                    console.log("single course",res.data);
                }
            }catch(err){
                console.log("error to get single course",err);
            }
        };

        getSingleCourse();

     },[]);

    return (
        <div className="course-page">       
            <Layout>       
                <CourseDetails course={course} />
            </Layout>
        </div>
    );
}

export default CourseDetails01;