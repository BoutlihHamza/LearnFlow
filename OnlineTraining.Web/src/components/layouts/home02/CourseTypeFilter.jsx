import { useEffect } from 'react';
import CourseTypeOne from '../home02/CourseTypeOne';
import axios from 'axios';
import { useAuth } from '../../Auth/AuthContext';

const CourseTypeFilter = ({ coursesCategory = [] }) => {

   const { setCoursesAuth, coursesAuth } = useAuth();
    
   useEffect(() => {
       const getCourses = async () => {
           try {
               const res = await axios.get("/api/Formation", { withCredentials: true });
               const courses = Array.isArray(res.data) ? res.data : res.data?.$values;
               if (!Array.isArray(courses)) {
                   throw new Error("Expected the courses API to return an array.");
               }
               setCoursesAuth(courses);
           } catch (err) {
               console.log("error to get courses", err);
           }
       };

       void getCourses();
   }, [setCoursesAuth]);

   const visibleCourses = Array.isArray(coursesCategory) && coursesCategory.length > 0
       ? coursesCategory
       : Array.isArray(coursesAuth) ? coursesAuth : [];

    return (
        <>
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-12">
                        <div className="heading text-center mb-40">
                            <span className="subheading">Course Trending</span>
                            <h2 className="font-lg">Explore popular courses</h2>
                        </div>                       
                    </div>
                </div>

                <div className="row">
                    {
                        visibleCourses.map((item) => (
                            <div className="col-lg-3 col-md-6 col-sm-6" key={ item.id }>
                                <CourseTypeOne data={item} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default CourseTypeFilter;