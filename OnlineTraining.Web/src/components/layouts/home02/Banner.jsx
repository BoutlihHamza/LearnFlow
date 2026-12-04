import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../Auth/AuthContext';

const Banner = () => {
  const { coursesAuth } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Function to filter courses based on search term
  const filterCourses = () => {
    const filtered = coursesAuth.filter((course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(filtered);
  };

  // Debounce the search to improve performance
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      filterCourses();
    }, 300); // Adjust debounce time as needed

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  return (
    <section className="banner banner-style-1">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-12 col-xl-6 col-lg-6">
            <div className="banner-content">
              <h1>Distant learning for further expansion</h1>
              <p>
                The ultimate planning solution for people who want to reach their personal goals. Effortless and comfortable.
              </p>

              <div className="banner-form me-5">
                <form action="#" className="form">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="What do you want to learn?"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Link to="#">
                    Search<i className="far fa-search"></i>
                  </Link>
                </form>
              </div>

              {/* Display search results */}
              {searchTerm && (
                <div className="search-results">
                  {searchResults.length > 0 ? (
                    <ul>
                      {searchResults.map((course) => (
                        <li key={course.id}>
                          <Link to={`/course-details/${course.id}`}>{course.title}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No results found</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="col-md-12 col-xl-6 col-lg-6">
            <div className="banner-img-round mt-5 mt-lg-0">
              <img
                src="assets/images/banner/banner_img.png"
                alt="Banner"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
