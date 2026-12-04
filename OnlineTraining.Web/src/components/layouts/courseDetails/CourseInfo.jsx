import React, { useEffect, useState } from 'react';
import FsLightbox from 'fslightbox-react';
import {useNavigate} from "react-router-dom"
import axios from 'axios';

const CourseInfo = ( { data }) => {
    const [toggler, setToggler] = useState( false );
    const navigate=useNavigate();

    const [existInCart, setExistInCart]=useState(false);
    const [idCartItem, setIdCartItem]=useState("");
    
    useEffect(()=>{

        checkingCourse();

    },[]);

    const checkingCourse= async()=>{
          try{

            const res = await axios.get("/api/Panier", {
                withCredentials: true,
            });

            if(res.status===200){
                const PanierItems=res.data.panierItems.$values||[];

                const isCourseInCart = PanierItems?.some((item)=>item?.formation.id===data?.id)
                const matchingCartItem = PanierItems.find(
                    (item) => item?.formation.id === data?.id
                );
                if(matchingCartItem){
                    setIdCartItem(matchingCartItem.id); 
                    setExistInCart(true);
                }
                
                console.log("ssssss",PanierItems)
            }else{
                console.log("No status for cheking if the formation is in cart or not");
            }

          }catch(err){
            console.log("error checking course in cartItem",err);
          }
    }

    const RemoveCartItem= async(e)=>{
        e.preventDefault();
        try{
            const res= await axios.delete(`/api/Panier/removeItem/${idCartItem}`,{
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              withCredentials: true,
           });
           if(res.status===200 || res.status===204){

               setExistInCart(false)
           }else{
             console.log("No status for remove cartItem");
           }
        }catch(err){
            console.log("error to remove cartItem:",err)
        }
   }



    const addToCart=async (e)=>{
        e.preventDefault();        
        navigate("/cart");
        const payload={
            FormationId:data?.id,
            DiscountAmount:1.5
        }

        try{

            const res= await axios.post("/api/Panier/addItem",payload,{
                headers:{
                    "Content-Type":"application/json"
                },withCredentials:true
            });
            
            if(res.status===200){
                navigate("/Cart");
            }else{
                console.log("No Status fo add to cart");
            }

        }catch(err){
            console.log("error to ad to cart",err);
        }
    }

    return (

        <div className="course-sidebar course-sidebar-2 mt-5 mt-lg-0">
            <div className="course-widget course-details-info">
                <div className="video-area">
                    <div className="thumbnail video-popup-wrapper course-thumbnail">
                        <img className="radius-small w-100" src={data?.imageFormation||""} alt="Course Video Thumb" />
               
                        <button onClick={ () => setToggler( ! toggler ) } className="video-play-btn position-to-top video-popup-activation">
                            <span className="play-icon"></span>
                        </button>
                        <FsLightbox toggler={ toggler } sources={ [data?.sections[0]?.videos[0]?.link]} />
                    </div>
                </div>
               
                <div className="price-header">
                    <h2 className="course-price">{ data?.price ||"Free"} <span>{data?.oldPrice||''}</span></h2>
                    <span className="course-price-badge onsale">39% off</span>
                </div>

                <ul className="course-sidebar-list">
                    { data?.level &&
                        <li>
                            <div className="d-flex justify-content-between align-items-center">
                                <span><i className="ri-bar-chart-2-line"></i>Level</span>
                                {data?.level ||"No level"}
                            </div>
                        </li>
                    }

                    { data?.sections &&
                    <li>
                        <div className="d-flex justify-content-between align-items-center">
                            <span><i className="ri-draft-line"></i>Lectures</span>
                            {data?.sections[0]?.title}
                        </div>
                    </li>
                    }

                    <li>
                        <div className="d-flex justify-content-between align-items-center">
                            <span><i className="ri-user-2-line"></i>Students</span>
                             122
                        </div>
                    </li>
                    <li>
                        <div className="d-flex justify-content-between align-items-center">
                            <span><i className="ri-time-line"></i>Duration</span>
                            10h
                        </div>
                    </li>
                        <li>
                        <div className="d-flex justify-content-between align-items-center">
                            <span><i className="ri-translate"></i>Language</span>
                            {data?.language}
                        </div>
                    </li>

                </ul>
                <div className="buy-btn">
                    {existInCart ? (
                            <button
                                onClick={RemoveCartItem}
                                className="button button-remove-course btn btn-danger rounded"
                            >
                                <i className="ri-delete-bin-line me-2"></i> Remove from Cart
                            </button>
                        ) : (
                            <button
                                onClick={addToCart}
                                className="button button-enroll-course btn btn-main-2 rounded"
                            >
                                <i className="ri-shopping-cart-2-line me-2"></i> Enroll Course
                            </button>
                        )}
                </div>

                <div className="course-meterial">
                    <h4 className="mb-3">Material Includes</h4>
                    <ul className="course-meterial-list">
                        <li><i className="fal fa-long-arrow-right"></i>Videos</li>
                        <li><i className="fal fa-long-arrow-right"></i>Files For Development</li>
                        <li><i className="fal fa-long-arrow-right"></i>Documentation Files</li>
                    </ul>
                </div>
            </div>
        </div>
        
    )
}

export default CourseInfo;