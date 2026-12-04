import React from 'react';
import { Link } from 'react-router-dom';

const CourseTypeOne = ({ data }) => {
    // Provide a default value for rating if it's undefined or not a number
    const rating = typeof data.rating === 'number' ? data.rating : 0;

    // Function to render the stars based on the rating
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
    };
    
    

    return (
        <div className="course-item">
            <div className="course-style-5 bg-white">
                <div className="course-header">
                    <div className="course-thumb">
                        <img src={data.imageFormation} alt="Course Thumb" className="img-fluid"/>
                        <div className="course-price">
                            {
                                data.price === '0' ?
                                    <div className="price current-price">Free</div>
                                :
                                    <div className="price current-price">${data.price}</div>
                            }
                            { 
                                data.oldPrice && <div className="price old-price">${data.oldPrice}</div> 
                            }
                        </div>
                    </div>
                </div>

                <div className="course-content">
                    <div className="course-meta meta-style-1">
                        <span className="lessons"><i className="far fa-play-circle me-2"></i>{data.lesson} Lectures</span>
                        <span className="label">{data.level}</span>
                    </div>
                    <h4> 
                        <Link to={process.env.PUBLIC_URL + `/course-details/${data.id}`}>{data.title}</Link>
                    </h4>

                    <div className="rating flex items-center space-x-1">
                        {renderStars(rating)}
                    </div>

                    <div className="course-footer mt-20 d-flex align-items-center justify-content-between">
                        <span className="students"><i className="far fa-user-alt me-2"></i>{data.students} Students</span>
                        <Link to={`/course-details/${data.id}`} className="rounded-btn">
                            <i className="fa fa-long-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseTypeOne;
