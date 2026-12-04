import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FsLightbox from "fslightbox-react";
import axios from "axios";
import Layout from "../../common/Layout";

const SingleCoursePurchase = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [toggler, setToggler] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(""); // Track the current video being played
  const [imageLink, setImageLink]=useState("");
  const [completed, setCompleted]=useState(false);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    getCourse();
   
  }, []);

 


  useEffect(() => {
   
    if (course?.sections?.length > 0 && course.sections[0]?.videos?.length > 0) {
        setCurrentVideo(course?.sections.$values[0]?.videos.$values[0]?.link);
        setImageLink(course?.sections.$values[0]?.videos.$values[0]?.thumbnailLink);
    }
    console.log("image", course?.sections.$values[0]?.videos.$values[0]?.thumbnailLink);
    console.log("video", course?.sections.$values[0]?.videos.$values[0]?.link);
  }, [course]);

  const getCourse = async () => {
    try {
      const res = await axios.get(
        `/api/Formation/${id}`,
        { withCredentials: true }
      );
      if (res.status === 200) {
        setCourse(res.data);
       
        console.log("single formation",res.data);
      }
    } catch (err) {
      console.error("Failed to get course:", err);
    }
  };

  const handleVideoClick = (Video) => {
    setCurrentVideo(Video.link);
    setImageLink(Video.thumbnailLink);
    console.log("current video", currentVideo);
    setToggler(!toggler); // Open the lightbox
  };

   useEffect(()=>{
       getCompletedSections();
   },[]);

   const generateCertificate = async (id) => {
    
    try {
      const res = await axios.post(
        `/api/Certificates/Generate/${id}`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
  
      if (res.status === 200) {
        console.log("Certificate generated successfully:", res.data);
  
        const certificateId = res.data.certificateId; // Adjust based on the actual field in the response
        const downloadResponse = await axios.get(
          `/api/Certificates/download/${certificateId}`,
          {
            responseType: "blob", // Fetch the file as a blob
            withCredentials: true,
          }
        );
  
        if (downloadResponse.status === 200) {
          // Create a blob URL and initiate download
          const url = window.URL.createObjectURL(new Blob([downloadResponse.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", `certificate-${certificateId}.pdf`); // Set filename
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
  
          console.log("Certificate downloaded successfully");
        } else {
          console.error("Failed to download certificate");
        }
      }
    } catch (err) {
      console.error("Error generating certificate:", err);
    }
  };
  
    

   const getCompletedSections=async()=>{
    console.log("ccccccccccccccccc",course?.id)
    try{
        
        const res=  await axios.post("/api/Sections/completedsections",{FormationId:course?.id},{
            headers:{
                "Content-Type":"application/json"
            },
            withCredentials:true
        });

        if(res.status===200){
            console.log("idsssssssss:",res.data);
        }

      }catch(err){
        console.log("error to get ids sections completed", err)
      }
   }

  const handleSection=async(id)=>{
    console.log("id section: ", id)

      try{

        const res= await axios.post("/api/Sections/complte_section",{SectionId:id},{
            headers:{

                "Content-Type":"application/json"

            },
            withCredentials:true
        });

        if(res.status==200){
            setCompleted(true);
        }else{
            console.log("No status for add section id")
        }

      }catch(err){
        console.log("error to post id section", err);
      }

  }

  const handleAddReview=async()=>{
   
     const payload={
        FormationId:id,
        Rating:rating,
        Review:review
     }
      try{
        const res=await axios.post("/api/Evaluation/add-review",payload,{
            headers:{
                "Content-Type":"application/json"
            },
            withCredentials:true
        });
        
        if(res.status===200){
            setShowReviewForm(false);
            console.log("rating added successfuly");
        }
      }catch(err){
        console.log("error to add review ",err)
      }
  }

  
  return (
    <Layout>
        <div className="container mx-auto px-4 py-6">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{course?.title}</h1>
            <p className="text-sm text-gray-600 mt-2">
            Purchased on: {new Date(course?.purchaseDate).toLocaleDateString()}
            </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Section */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            {/* Thumbnail for the current video */}
            <img
                src={imageLink || course?.imageFormation}
                alt="Course Video Thumbnail"
                className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
                onClick={() => setToggler(!toggler)}
            />
            {/* FsLightbox */}
            <FsLightbox
                toggler={toggler}
                sources={[currentVideo]}
                
                />

            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Course Overview
            </h2>
            <p className="text-gray-700">{course?.description}</p>
            <p className="mt-4 text-sm text-gray-600">
                Instructor: <span className="font-medium">Assia el Khoubche</span>
            </p>
            </div>

            {/* Right Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Progress</h3>
            <div className="relative w-full bg-gray-200 rounded-full h-6">
                <div
                className="absolute top-0 left-0 h-6 bg-blue-500 rounded-full"
                style={{ width: `${course?.progress}%` }}
                ></div>
            </div>
            <p className="text-gray-600 mt-2">{course?.progress}% Complete</p>

            <div className="mt-6 space-y-4">
                <button
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                onClick={() => handleStartCourse(course?.id)}
                >
                {course?.progress === 0 ? "Start Course" : "Continue Course"}
                </button>
                <button
                className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
                onClick={() => generateCertificate(course?.id)}
                disabled={course?.progress < 100}
                >
                   Download Certificate
                </button>

                <button
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                    onClick={() => setShowReviewForm(true)}
                    >
                    Add Review
                </button>
                    
                    {/* Review Modal */}
        {showReviewForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-8 w-96">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">
                        Add a Review
                    </h2>
                    <textarea
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Write your review..."
                        className="w-full border rounded-md p-2 mb-4"
                    ></textarea>
                         <div className="flex items-center mb-4">
                                    <label className="mr-2">Rating:</label>
                                    <div className="flex space-x-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill={star <= rating ? "gold" : "gray"}
                                            className="w-6 h-6 cursor-pointer"
                                            onClick={() => setRating(star)}
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.1 3.386a1 1 0 00.95.69h3.59c.969 0 1.371 1.24.588 1.81l-2.897 2.106a1 1 0 00-.364 1.118l1.1 3.386c.3.921-.755 1.688-1.538 1.118L10 13.011l-2.897 2.106c-.783.57-1.838-.197-1.538-1.118l1.1-3.386a1 1 0 00-.364-1.118L3.404 8.813c-.783-.57-.381-1.81.588-1.81h3.59a1 1 0 00.95-.69l1.1-3.386z" />
                                        </svg>
                                        ))}
                                    </div>
                                    </div>

                        <div className="flex justify-end space-x-2">
                            <button
                            className="bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400 transition"
                            onClick={() => setShowReviewForm(false)}
                            >
                            Cancel
                            </button>
                            <button
                            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
                            onClick={handleAddReview}
                            >
                            Submit
                            </button>
                        </div>
                        </div>
                </div>
        )}

            </div>
            </div>
        </div>

        {/* Modules/Lessons Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Course Content
            </h2>
            {course?.sections?.length === 0 ? (
            <p className="text-gray-600">No modules available for this course.</p>
            ) : (
            <ul className="space-y-4">
                {course?.sections.$values.map((module, index) => (
                   

                        <li key={index} className="bg-gray-100 rounded-lg p-4">
                            <h3 className="text-lg font-medium text-gray-800">

                                 {module?.title}
                                 <button onClick={()=>handleSection(module.id)} className=""> {completed?"completed":"mark as complete"}</button>

                            </h3>
                            <p className="text-sm text-gray-600">{module?.description}</p>
                            <ul className="mt-2">
                            {module?.videos.$values.map((video, videoIndex) => (
                                <li
                                key={videoIndex}
                                className="text-blue-500 cursor-pointer hover:underline"
                                onClick={() => handleVideoClick(video)}
                                >
                                {video.name}
                                </li>
                            ))}
                            </ul>
                        </li>

                    
                ))}
            </ul>
            )}
        </div>
        </div>
    </Layout>

  );
};

const handleStartCourse = (id) => {
  console.log("Start/Continue course:", id);
};

const handleDownloadCertificate = (id) => {
  console.log("Download certificate for course:", id);
};

export default SingleCoursePurchase;
