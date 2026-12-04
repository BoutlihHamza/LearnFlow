import React from 'react';
import CourseTypeFilter from './CourseTypeFilter';

const CourseGridPopular = ({coursesCategory}) => {
   
    return (
        <section className="section-padding course-filter-section">
            <CourseTypeFilter coursesCategory={coursesCategory} />
           
        </section>
    );
}

export default CourseGridPopular;
