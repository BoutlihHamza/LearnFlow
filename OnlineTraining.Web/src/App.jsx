import logo from './logo.svg';

import './index.css';  // or './styles.css'
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CheckOut } from './components/pages/CheckOut';
import './App.css';


import React from 'react';
import { Route, BrowserRouter,Routes, Navigate} from 'react-router-dom';

import HomeOne from './components/pages/Home01';
import HomeTwo from './components/pages/Home02';
import AboutMain from './components/pages/About';
import CourseOne from './components/pages/CourseOne';
import CourseTwo from './components/pages/CourseTwo';
import CourseThree from './components/pages/CourseThree';
import CourseFour from './components/pages/CourseFour';
import CourseList from './components/pages/CourseList';

import CourseDetails from './components/pages/CourseDetails';
import CourseDetailsTwo from './components/pages/CourseDetailsTwo';

import InstructorOne from './components/pages/InstructorPage';


import Login from './components/pages/Login';
import Register from './components/pages/Register';

import ContactPage from './components/pages/ContactPage';
import BlogPageOne from './components/pages/BlogPageOne';
import { Trainer } from './components/pages/Trainer';
import { Admin } from './components/pages/Admin';
import Profile from './components/pages/Profile';

import { useAuth } from './components/Auth/AuthContext';
import EditeProfile from './components/pages/EditeProfile';
import { Cart } from './components/pages/Cart';

import PurchasedFormationsList from './components/pages/PurchasedFormationsList';
import SingleCoursePurchase from './components/pages/SingleCoursePurchase';


const Authenticated = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const stripePromise = loadStripe('pk_test_51QeNCLAcg8BB0gVPAWOwXvRd3klafUqbnOquH5FTJ1IVizOCPjyMNQw2wHWtyfErASg66KsWL7ZoSW2iliI6GYAv00v7j7unG5');

function App() {

  const mockCourse = {
    id: 1,
    title: "React for Beginners",
    imageUrl: "https://via.placeholder.com/600x300",
    description:
      "Learn the basics of React, including components, state, and props, in this beginner-friendly course.",
    instructor: "John Doe",
    purchaseDate: "2024-01-05",
    progress: 75,
    modules: [
      {
        title: "Introduction to React",
        description: "Understanding the fundamentals of React.js.",
        completed: true,
      },
      {
        title: "React Components",
        description: "Learn how to create and use components effectively.",
        completed: true,
      },
      {
        title: "State and Props",
        description: "Manage state and pass data using props.",
        completed: false,
      },
    ],
  };

  const mockFormations = [
    {
      id: 1,
      title: "React for Beginners",
      imageUrl: "https://blog.udemy.com/wp-content/uploads/2013/06/image00.png",
      instructor: "John Doe",
      purchaseDate: "2024-01-05",
      progress: 60,
    },
    {
      id: 2,
      title: "Advanced Python Programming",
      imageUrl: "https://lh3.googleusercontent.com/-rZr1LNMPUDY/YskkDkIUfLI/AAAAAAAABL4/zLXqoBdKbi4upraEhEErhyOd2DHbKl9fQCNcBGAsYHQ/s1600/1657349130503880-0.png",
      instructor: "Jane Smith",
      purchaseDate: "2024-01-02",
      progress: 30,
    },
  ];
  

  return (
      <BrowserRouter>
          <Routes>                         
                <Route path="/trainer-dashboard" element={<Trainer />} />
                <Route path="/admin-dashboard" element={<Admin />} />
                <Route path="/profile" element={<Profile />} />
                <Route exact path="/cart" element={<Cart/>}/>
                <Route path="/edite-profile" element={<EditeProfile />} />             
                <Route exact path="/" element={<HomeTwo/>}/>
                <Route exact path="/course-details/:id" element={<CourseDetails/>}/>

                <Route exact path="/list-formations" element={<PurchasedFormationsList />}/>
                <Route exact path="/list-formations/:id" element={<SingleCoursePurchase />}/>


                <Route exact path="/checkout" element={<Elements stripe={stripePromise}>
                                                                          <CheckOut />
                                                        </Elements>}/>
                                                                                                                       
              <Route exact path={`${process.env.PUBLIC_URL + '/about'}`} element={<AboutMain/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/course-1'}`} element={<CourseOne/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/course-2'}`} element={<CourseTwo/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/course-3'}`} element={<CourseThree/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/course-4'}`} element={<CourseFour/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/course-list'}`} element={<CourseList/>}/>
              
             

              <Route exact path={`${process.env.PUBLIC_URL + '/course-details-two/:id'}`} element={<CourseDetailsTwo/>}/>

              <Route exact path={`${process.env.PUBLIC_URL + '/instructors'}`} element={<InstructorOne/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/login'}`} element={<Login/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/register'}`} element={<Register/>}/>

              <Route exact path={`${process.env.PUBLIC_URL + '/contact'}`} element={<ContactPage/>}/>
              <Route exact path={`${process.env.PUBLIC_URL + '/blog'}`} element={<BlogPageOne/>}/>

           </Routes>

      </BrowserRouter>
  );
}

export default App;





// function App() {
//   return (
//     <div className="App">
//       <h1>Test Payment</h1>
//       <Elements stripe={stripePromise}>
//         <CheckOut />
//       </Elements>
//     </div>
//   );
// }
// export default App;
