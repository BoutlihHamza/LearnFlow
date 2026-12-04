
import { Banner, Counter, CourseCat01,Process,CourseGridPopular, Features ,About, Review, Cta}  from '../layouts/home02/index';
import FooterTwo from '../../common/footer/FooterTwo';
import axios from 'axios';
import React,{useState, useEffect} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Nav from '../../common/header/Nav';
import { FaUserCircle } from "react-icons/fa";

import { useAuth } from '../Auth/AuthContext';

const getCollection = (data) => Array.isArray(data) ? data : data?.$values;

const HomeTwo =() =>  {
    const [categories, setCategories]=useState([]);
    const [coursesCategory, setCoursesCategory]=useState([]);
     const navigate=useNavigate();
         const {user, isAuthenticated, logout}=useAuth();
         const handleLogout=async(e)=>{
            e.preventDefault();
            try{
    
               const res= await axios.post("/logout");
               logout();
               navigate("/");
    
            }catch(err){
                console.log("Failed to logout", err);
            }
         }
          
    
         useEffect(()=>{
           getCategories();
         },[]);
    
         const filterCourses=async(categoryId)=>{
            try{
                const res =await axios.get(`/api/Formation/Category/${categoryId}`);
                if(res.status===200){
                    const courses = getCollection(res.data);
                    if (!Array.isArray(courses)) {
                        throw new Error("Expected the category courses API to return an array.");
                    }
                    setCoursesCategory(courses);
                }

            }catch(err){
                console.log("error to get courses related to this category", err);
            }
         }
    
         const getCategories=async()=>{
            try{
               const res= await axios.get("/api/Category",{withCredentials:true});
               if(res.status===200){
                   const categoryList = getCollection(res.data);
                   if (!Array.isArray(categoryList)) {
                       throw new Error("Expected the categories API to return an array.");
                   }
                   setCategories(categoryList);
               }
            }catch(err){
               console.log("error to get Categories",err)
            }
         }

         
    return (
        <div className="home-page-2">       
                   {/* <HeaderTwo categories={categories||[]}/>        */}


                   <>
                        <header className="header-style-1"> 
                            <div className="header-topbar topbar-style-1">
                                <div className="container">
                                    <div className="row justify-content-between align-items-center">
                                        <div className="col-xl-8 col-lg-8 col-sm-6">
                                            <div className="header-contact text-center text-sm-start text-lg-start">
                                                <Link to="#">1010 Moon ave, New York, NY US</Link>
                                            </div>
                                        </div>

                                        <div className="col-xl-4 col-lg-4 col-sm-6">
                                            <div className="header-socials text-center text-lg-end">
                                                <ul className="list-inline">
                                                    <li className="list-inline-item"><Link to=""><i className="fab fa-facebook-f"></i></Link></li>
                                                    <li className="list-inline-item"><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                                    <li className="list-inline-item"><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                                    <li className="list-inline-item"><Link to="#"><i className="fab fa-pinterest"></i></Link></li>
                                                    <li className="list-inline-item"><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        <div className="header-navbar navbar-sticky">
                            <div className="container">
                                <div className="d-flex align-items-center justify-content-between">
                                    <div className="site-logo">
                                        <Link to="#">
                                            <img src={`${process.env.PUBLIC_URL}/assets/images/logo.png`} alt="Course Thumb" class="img-fluid"/>
                                        </Link>
                                    </div>                      
                                    <div className="offcanvas-icon d-block d-lg-none">
                                        <Link to="#" className="nav-toggler"><i className="fal fa-bars"></i></Link> 
                                    </div>
                        
                                    <div className="header-category-menu d-none d-xl-block">
                                        <ul>
                                            <li className="has-submenu">
                                                <Link to="#"><i className="fa fa-th me-2"></i>Categories</Link>
                                                <ul className="submenu">
                                                    { categories.length>0 &&
                                                        categories.map((category,index)=>(
                                                            <li key={index}>
                                                            <button onClick={()=>filterCourses(category.id)} >{category.name}</button>
                                                            
                                                            </li>
                                                        ))

                                                    }
                                                
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                        
                                    <nav className="site-navbar ms-auto">
                                        <Nav/>
                        
                                        <Link to="#" className="nav-close"><i className="fal fa-times"></i></Link>
                                    </nav>
                        
                                    <ul className="header-btn d-none d-xl-block">
                                    
                                        {
                                            isAuthenticated ?(
                                                <li className="current">
                                                            <Link to="/profile"><FaUserCircle size={30}  /> <p>@{user.name}</p></Link>
                                                            <ul className="submenu profile hidden">
                                                                <li><Link to="/">Setting</Link></li>
                                                                <li> <button className='logout-button' onClick={handleLogout}>Logout</button></li>
                                                                
                                                            </ul>
                                                </li>
                                                
                                            ):(
                                                <Link to="/register" className="btn btn-main-2 btn-sm-2 rounded">Sign up</Link>
                                            )
                                        }
                                    
                                                                
                                    </ul>
                                </div>
                            </div>
                        </div>
                        </header>
                    </>
                   
                  

                   {/* /////////////////////////////////////////////// */}
                    <Banner />                  
                    <Counter />
                    <CourseGridPopular coursesCategory={coursesCategory} />
                    <Cta />
                    <Process />
                    <Review />
                    <About />
            <FooterTwo />
        </div>
    );
}

export default HomeTwo;