import React, { useState, useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Accordion } from 'react-bootstrap';
import { useAccordionButton } from 'react-bootstrap/AccordionButton';
import AccordionContext from 'react-bootstrap/AccordionContext';

import CurriculumTabContent from '../../../data/course/CurriculumTabContent.json';

import RelatedCourses from '../courseDetails/RelatedCourses';
import CourseInfo from '../courseDetails/CourseInfo';
import axios from 'axios';




const CustomToggle = ({ children, eventKey }) => {
    const { activeEventKey } = useContext(AccordionContext);
    const decoratedOnClick = useAccordionButton( eventKey );
    const isCurrentEventKey = activeEventKey === eventKey;
    return <button type="button" onClick={decoratedOnClick} aria-expanded={ isCurrentEventKey ? true : false } className="edu-accordion-button">{children}</button>
}

const CurriculumContent = () => {
    const [activeId, setActiveId] = useState( '0' );

    function toggleActive( id ) {
        if (activeId === id) {
            setActiveId(null);
        } else {
            setActiveId(id);
        }
    }

  

    return (
        <Accordion bsPrefix="edu-accordion-02" defaultActiveKey={activeId} flush>
            {
                CurriculumTabContent.map( ( accordion, i ) => (
                    <Accordion.Item eventKey={i.toString()} key={i} onClick={() => toggleActive(i.toString())} bsPrefix={`edu-accordion-item ${activeId === i.toString() ? 'bg-active' : ''}`}>
                        <div className="edu-accordion-header">
                            <CustomToggle eventKey={i.toString()}>{accordion.title}</CustomToggle>
                        </div>
                        <Accordion.Body bsPrefix="edu-accordion-body">
                            <ul>
                                { 
                                   accordion.content.map((item, index) => (
    <li key={index}>
        <div className="text"><i className="ri-draft-line"></i>{item.title || "No title"}</div>
        <div className="icon"><i className="ri-lock-password-line"></i></div>
    </li>
))

                                
                                }
                            </ul>
                        </Accordion.Body>
                    </Accordion.Item>
                ) )
            }
        </Accordion>
    )
}


const CourseDetails = ({course}) => {
     
      const [Trainer, setTrainer]=useState(null);
      const trainerId=course?.trainerId||"";


      const [reviews, setReviews]=useState([]);
    const {id}=useParams();

    useEffect(()=>{
        getReviews();
    },[]);


    const getReviews=async()=>{
          try{
             const res=await axios.get(`/api/Evaluation/${id}`,{withCredentials:true});
                if(res.status===200){
                    setReviews(res.data.$values);
                    console.log("revies: ",res.data.$values);
                }
                
             
          }catch(err){
            console.log("error to get reviews");
          }
    }


    const renderStars = (rating) => {
        const numericRating = typeof rating === 'number' ? rating : parseFloat(rating); 
        const fullStars = Math.floor(numericRating); 
        const halfStars = numericRating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStars; 
    
        console.log('Rendering stars for rating:', rating); // Log the input rating
        console.log('fullStars:', fullStars, 'halfStars:', halfStars, 'emptyStars:', emptyStars);
    
        return (
            <>
                {[...Array(fullStars)].map((_, index) => (
                    <i key={index} className="fas fa-star text-yellow-500"></i>
                ))}
                {/* {halfStars > 0 && <i className="fas fa-star-half-alt text-yellow-500"></i>}
                {[...Array(emptyStars)].map((_, index) => (
                    <i key={fullStars + halfStars + index} className="fas fa-star text-gray-300"></i>
                ))} */}
            </>
        );
    }

      useEffect(()=>{
          if(course){
            getTrainerInfo();
          }     
            
      },[trainerId]);

      const getTrainerInfo=async()=>{
            try{
                
                const res= await axios.get(`/get-trainer/${trainerId}`,{withCredentials:true});
                if(res.status===200){
                    setTrainer(res.data); 
                    console.log("Trainer info", res.data);                  
                }else{
                    console.log("No trainer found");
                }

            }catch(err){
                console.log("failed to get trainer info", err);
            }
      }
   

    const [contentTab, setContentTab] = useState( 'overview' );
    const handleTab = ( content ) => {
        if ( content === 'overview' ) {
            setContentTab( 'overview' );
        } else if ( content === 'curriculum' ) {
            setContentTab( 'curriculum' );
        } else if ( content === 'instructor' ) {
            setContentTab( 'instructor' );
        } else if ( content === 'reviews' ) {
            setContentTab( 'reviews' );
        }
    }
    if (!course) {
        return <p>Loading course details...</p>;
      }

    return (
        <>
            <section className="page-wrapper">
                <div className="tutori-course-content tab-style-1">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 col-xl-8">   
                                <div className="course-details-header mb-5 ">

                                    <div className="course-meta-info mb-4">
                                        <div className="d-flex align-items-center">
                                            <div className="author me-4">
                                                <img src={Trainer?.pictureUrl||""} alt="picture trainer" className="img-fluid"/>
                                                By {Trainer?.userName ||"No user"}
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center">
                                                <span><i className="ri-bar-chart-2-line me-2"></i></span>
                                                course level
                                            </div>

                                            <div className="rating review-stars-rated ms-4">
                                                <i className="ri-star-fill"></i>
                                                <i className="ri-star-fill"></i>
                                                <i className="ri-star-fill"></i>
                                                <i className="ri-star-fill"></i>
                                                <i className="ri-star-half-line"></i>
                                                <span className="ms-2"> course Reviews</span>
                                            </div>
                                        </div>
                                    </div>

                                    <h1 className="course-title">{course?.title|| "No title"}</h1>
                                </div>

                                <nav className="course-single-tabs learn-press-nav-tabs">

                                    <ul className="nav nav-tabs course-nav" role="tablist">
                                        <li className="nav-item">
                                            <a className={contentTab === 'overview' ? 'nav-link active' : 'nav-link'}
                                                type="button"
                                                aria-label="Overview"
                                                onClick={() => handleTab('overview')}
                                            >
                                                Overview
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a  
                                                className={contentTab === 'curriculum' ? 'nav-link active' : 'nav-link'}
                                                type="button"
                                                aria-label="Curriculum"
                                                onClick={() => handleTab('curriculum')}
                                            >
                                                Curriculum
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a  
                                                className={contentTab === 'instructor' ? 'nav-link active' : 'nav-link'}
                                                type="button"
                                                aria-label="Instructor"
                                                onClick={() => handleTab('instructor')}
                                            >
                                                Instructor
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a  className={contentTab === 'reviews' ? 'nav-link active' : 'nav-link'}
                                                type="button"
                                                aria-label="Reviews"
                                                onClick={() => handleTab('reviews')}
                                            >
                                                Reviews
                                            </a>
                                        </li>
                                    </ul>
                                </nav>

                                <div className="tab-content tutori-course-content">
                                    {/* Overview Tab */}
                                    { contentTab === 'overview' && 
                                        <div className={`tab-pane fade show ${contentTab === 'overview' ? 'active' : '' } `}>
                                            <div className="single-course-details ">
                                                <div className="course-tab-content" dangerouslySetInnerHTML={{__html: course?.description||"No description"}} />
                                            </div>
                                        </div>
                                    }

                                    {/*  Curiculam Tab */}
                                    { contentTab === 'curriculum' && 
                                        <div className={`tab-pane fade show ${contentTab === 'curriculum' ? 'active' : '' } `}>
                                            <div className="course-tab-content">
                                                <CurriculumContent />
                                            </div>
                                        </div>
                                    }
                                    
                                    {/*  INstructor Tab */}
                                    { contentTab === 'instructor' && 
                                        <div className={`tab-pane fade show ${contentTab === 'instructor' ? 'active' : '' } `}>
                                            <div className="course-tab-content">
                                                <div className="courses-instructor">
                                                    <div className="single-instructor-box">
                                                        <div className="row align-items-center">
                                                            <div className="col-lg-4 col-md-4">
                                                            
                                                                        <img
                                                                            src={Trainer?.pictureUrl ||""}
                                                                            alt="Trainer"
                                                                            className="img-fluid"
                                                                        />
                                                                        By {Trainer?.userName || "No user"}
                                                                  
                                                            </div>

                                                            <div className="col-lg-8 col-md-8">
                                                                <div className="instructor-content">
                                                                    <h4>
                                                                        <Link to="/">{Trainer?.userName || "No user"}</Link>
                                                                    </h4>
                                                                    <span className="sub-title">Traner designation</span>
                                                                    
                                                                    <p> instructorExcerpt</p>
                                                                    
                                                                    <div className="intructor-social-links">
                                                                        <span className="me-2">Follow Me: </span>
                                                                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                                                        <a href="#"><i className="fab fa-pinterest"></i></a>
                                                                        <a href="#"><i className="fab fa-twitter"></i></a>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* COURSE AUTHOR END */}
                                            </div>
                                        </div>
                                    }

                                    {/*  Review TAb */}

                                    { contentTab === 'reviews' && 
                                        reviews && reviews.length > 0 ? (
                                            reviews.map((rev, index) => (
                                            <div
                                                className={`tab-pane fade show ${contentTab === 'reviews' ? 'active' : ''}`}
                                                key={rev.id || index}
                                            >
                                                <div className="course-tab-content">
                                                <div id="course-reviews">
                                                    <ul className="course-reviews-list">
                                                    <li>
                                                        <div className="course-review">
                                                        <div className="course-single-review">
                                                            <div className="user-image">
                                                            <img
                                                                src={rev?.imageUrl || 'default.jpg'}
                                                                alt="Review User"
                                                                className="img-fluid"
                                                            />
                                                            </div>
                                                            <div className="user-content user-review-content">
                                                            <div className="review-header mb-10">
                                                                <h4 className="user-name">{rev?.participantName || 'Anonymous'}</h4>
                                                                <div className="rating review-stars-rated">
                                                                {/* Render stars based on rev.rating */}
                                                                 {renderStars(rev.rating)}
                                                                </div>
                                                            </div>
                                                            <div className="review-text">
                                                                <div className="review-content">
                                                                {rev?.review || 'No review text provided.'}
                                                                </div>
                                                            </div>
                                                            </div>
                                                        </div>
                                                        </div>
                                                    </li>
                                                    </ul>
                                                </div>
                                                </div>
                                            </div>
                                            ))
                                        ) : (
                                            <div className={`tab-pane fade show ${contentTab === 'reviews' ? 'active' : ''}`}>
                                            <div className="course-tab-content">
                                                <p>No reviews available.</p>
                                            </div>
                                            </div>
                                        )
                                        }
                                </div>
                            </div>

                            <div className="col-lg-5 col-xl-4">
                               <CourseInfo data={course}/>
                            </div>
                        </div>
                    </div>
                </div>

               
               {/*  Related course */}
                {/* <RelatedCourses courseID={ course?.id ||"No id"} /> */}
                   
            </section>

        </>
        
    )
}
export default CourseDetails;