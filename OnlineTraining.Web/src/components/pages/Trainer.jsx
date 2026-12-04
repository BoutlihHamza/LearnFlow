import React, { useState, useEffect } from 'react';
import Layout from '../../common/Layout';
import AddFormation from '../AddFormationForm';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export const Trainer = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [formationToUpdate, setFormationToUpdate] = useState(null); // Store formation to be updated
  const [courses, setCourses] = useState([]);
  const navigate=useNavigate();

  const [formation, setFormation] = useState({
    title: "",
    imageFormation: "",
    description: "",
    level: "",
    language: "",
    price: "",
    oldPrice: "",
    student: 12,
    categoryId: "",
    sections: [
      {
        title: "",
        orderIndex: 1,
        isPreview: false,
        videos: [
          {
            name: "",
            link: "",
            thumbnailLink: "",
            duration: "",
          },
        ],
      },
    ],
  }); // To store formation data

  const [updatedFormation, setUpdatedFormation] = useState({
    title: '',
    imageFormation: '',
    description: '',
    level: '',
    language: '',
    price: '',
    oldPrice: '',
    student: 12,
    categoryId: '',
    sections: [
      {
        title: '',
        orderIndex: 1,
        isPreview: false,
        videos: [
          {
            name: '',
            link: '',
            thumbnailLink: '',
            duration: '',
          },
        ],
      },
    ],
  }); // To store updated formation data


  const handleSectionChange = (e, index) => {
    const { name, value, checked, type } = e.target;
    const updatedSections = [...updatedFormation.sections];
    
    if (type === 'checkbox') {
      updatedSections[index] = { ...updatedSections[index], [name]: checked };
    } else {
      updatedSections[index] = { ...updatedSections[index], [name]: value };
    }
    
    setUpdatedFormation({
      ...updatedFormation,
      sections: updatedSections,
    });
  };

  
  const handleVideoChange = (e, sectionIndex, videoIndex) => {
    const { name, value } = e.target;
    const updatedSections = [...updatedFormation.sections];
    
    const updatedVideos = [...updatedSections[sectionIndex].videos];
    updatedVideos[videoIndex] = { ...updatedVideos[videoIndex], [name]: value };
    
    updatedSections[sectionIndex] = { ...updatedSections[sectionIndex], videos: updatedVideos };
    
    setUpdatedFormation({
      ...updatedFormation,
      sections: updatedSections,
    });
  };
  



  useEffect(() => {
    getCourses();
  }, []);

  const getCourses = async () => {
    try {
      const res = await axios.get('/api/Formation/trainer', {
        headers: {
          'Content-Type': 'application/json',
          withCredentials: true,
        }
      });
      if (res.status === 200) {
        console.log('trainerCourses', res.data.$values);
        setCourses(res.data.$values);
      }
    } catch (err) {
      console.log('Error fetching courses related to this training');
    }
  }

  const handleDelete = async(id) => {
      try{
           
        const res = await axios.delete(`/api/Formation/${id}`);

        if(res.status===200){
          console.log("remove course succeed");
          const filterCourse=courses.filter((item)=>item.id !==id);
          setCourses(filterCourse);

        }

      }catch(err){
        console.log("Failed to remove course");
      }
  }

  // Toggle the Add Formation form
  const toggleAddForm = () => {
    setShowAddForm(!showAddForm);
  };

  // Toggle the Update Formation form
  const toggleUpdateForm = (formation) => {
    setFormationToUpdate(formation);
    setUpdatedFormation({
      title: formation.title,
      imageFormation: formation.imageFormation,
      description: formation.description,
      level: formation.level,
      language: formation.language,
      price: formation.price,
      oldPrice: formation.oldPrice,
      student: formation.student,
      categoryId: formation.categoryId,
      sections: formation.sections||[],
    });
    console.log(updatedFormation)
    setShowUpdateForm(!showUpdateForm);
  };

  // Handle form change for updated formation
  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdatedFormation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit for updating formation
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `/api/Formation/${formationToUpdate.id}`,
        updatedFormation,
        {
          headers: {
            'Content-Type': 'application/json',
            withCredentials: true,
          }
        }
      );
      if (res.status === 200) {
        console.log('Formation updated successfully');
        getCourses(); // Refresh the courses list
        closeUpdateForm();
      }
    } catch (err) {
      console.log('Error updating formation:', err);
    }
  };

  // Close the Update Form
  const closeUpdateForm = () => {
    setShowUpdateForm(false);
    setFormationToUpdate(null);
  };

  return (
    <div>
      <Layout>
        <div className="p-6 bg-gray-100 min-h-screen">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Trainer Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <h2 className="text-2xl font-semibold text-gray-700">Sessions</h2>
              <p className="text-lg text-gray-500 mt-2">12 This Month</p>
            </div>
            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <h2 className="text-2xl font-semibold text-gray-700">Trainees</h2>
              <p className="text-lg text-gray-500 mt-2">24 Enrolled</p>
            </div>
            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <h2 className="text-2xl font-semibold text-gray-700">Reviews</h2>
              <p className="text-lg text-gray-500 mt-2">4.5 Average Rating</p>
            </div>
          </div>

          <div className="bg-white shadow-md p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Manage Formations</h2>

            <button
              onClick={toggleAddForm}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-6"
            >
              {showAddForm ? 'Cancel' : 'Add Formation'}
            </button>

            {showAddForm && (
              <div className="bg-white p-6 rounded-lg max-w-lg w-full">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">Add Formation</h3>
                <AddFormation />

                <div className="flex justify-end mt-4">
                  <button
                    onClick={toggleAddForm}
                    className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Formations</h3>
              <div className="space-y-4">
                {courses.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Link to={`/course-details/${item.id}`}>
                        <img
                          src={item.imageFormation}
                          alt={item.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-lg text-gray-800">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.students} students</p>
                        </div>
                      </Link>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleUpdateForm(item)}
                        className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {showUpdateForm && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                  <div className="bg-white p-6 rounded-lg max-w-md w-full overflow-hidden">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Update Formation</h3>
                    <form onSubmit={handleUpdateSubmit} className="space-y-4">
                      
                      {/* Scrollable content area */}
                      <div className="max-h-[80vh] overflow-y-auto">
                        
                        {/* Formation Name */}
                        <div>
                          <label htmlFor="update-formation-name" className="block text-gray-700 font-medium mb-2">
                            Formation Name
                          </label>
                          <input
                            type="text"
                            id="update-formation-name"
                            name="title"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.title}
                            onChange={handleUpdateChange}
                            placeholder="Enter new formation name"
                          />
                        </div>
                        
                        {/* Formation Image */}
                        <div>
                          <label htmlFor="update-formation-image" className="block text-gray-700 font-medium mb-2">
                            Image
                          </label>
                          <input
                            type="text"
                            id="update-formation-image"
                            name="imageFormation"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.imageFormation}
                            onChange={handleUpdateChange}
                            placeholder="Enter formation image URL"
                          />
                        </div>
                        
                        {/* Description */}
                        <div>
                          <label htmlFor="update-formation-description" className="block text-gray-700 font-medium mb-2">
                            Description
                          </label>
                          <textarea
                            id="update-formation-description"
                            name="description"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.description}
                            onChange={handleUpdateChange}
                            placeholder="Enter new formation description"
                          ></textarea>
                        </div>
                        
                        {/* Level */}
                        <div>
                          <label htmlFor="update-formation-level" className="block text-gray-700 font-medium mb-2">
                            Level
                          </label>
                          <input
                            type="text"
                            id="update-formation-level"
                            name="level"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.level}
                            onChange={handleUpdateChange}
                            placeholder="Enter formation level"
                          />
                        </div>
                        
                        {/* Language */}
                        <div>
                          <label htmlFor="update-formation-language" className="block text-gray-700 font-medium mb-2">
                            Language
                          </label>
                          <input
                            type="text"
                            id="update-formation-language"
                            name="language"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.language}
                            onChange={handleUpdateChange}
                            placeholder="Enter formation language"
                          />
                        </div>
                        
                        {/* Price */}
                        <div>
                          <label htmlFor="update-formation-price" className="block text-gray-700 font-medium mb-2">
                            Price
                          </label>
                          <input
                            type="number"
                            id="update-formation-price"
                            name="price"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.price}
                            onChange={handleUpdateChange}
                            placeholder="Enter new formation price"
                          />
                        </div>
                        
                        {/* Old Price */}
                        <div>
                          <label htmlFor="update-formation-oldPrice" className="block text-gray-700 font-medium mb-2">
                            Old Price
                          </label>
                          <input
                            type="number"
                            id="update-formation-oldPrice"
                            name="oldPrice"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.oldPrice}
                            onChange={handleUpdateChange}
                            placeholder="Enter old formation price"
                          />
                        </div>
                        
                        {/* Students */}
                        <div>
                          <label htmlFor="update-formation-students" className="block text-gray-700 font-medium mb-2">
                            Students
                          </label>
                          <input
                            type="number"
                            id="update-formation-students"
                            name="student"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.student}
                            onChange={handleUpdateChange}
                            placeholder="Enter the number of students"
                          />
                        </div>
                        
                        {/* Category */}
                        <div>
                          <label htmlFor="update-formation-category" className="block text-gray-700 font-medium mb-2">
                            Category
                          </label>
                          <input
                            type="text"
                            id="update-formation-category"
                            name="categoryId"
                            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                            value={updatedFormation.categoryId}
                            onChange={handleUpdateChange}
                            placeholder="Enter category ID"
                          />
                        </div>
                        
                        {/* Sections */}
                        <div>
                          <label htmlFor="update-formation-sections" className="block text-gray-700 font-medium mb-2">
                            Sections
                          </label>
                          {updatedFormation.sections.map((section, index) => (
                            <div key={index} className="mb-4">
                              <input
                                type="text"
                                name={`sectionTitle_${index}`}
                                value={section.title}
                                onChange={(e) => handleSectionChange(e, index)}
                                placeholder="Section Title"
                                className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 mb-2"
                              />
                              <input
                                type="number"
                                name={`sectionOrder_${index}`}
                                value={section.orderIndex}
                                onChange={(e) => handleSectionChange(e, index)}
                                placeholder="Section Order"
                                className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 mb-2"
                              />
                              <input
                                type="checkbox"
                                name={`sectionIsPreview_${index}`}
                                checked={section.isPreview}
                                onChange={(e) => handleSectionChange(e, index)}
                                className="mr-2"
                              />
                              Preview
                              {/* Videos */}
                              {section.videos.map((video, videoIndex) => (
                                <div key={videoIndex} className="mt-2 mb-2">
                                  <input
                                    type="text"
                                    name={`videoName_${index}_${videoIndex}`}
                                    value={video.name}
                                    onChange={(e) => handleVideoChange(e, index, videoIndex)}
                                    placeholder="Video Name"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                                  />
                                  <input
                                    type="text"
                                    name={`videoLink_${index}_${videoIndex}`}
                                    value={video.link}
                                    onChange={(e) => handleVideoChange(e, index, videoIndex)}
                                    placeholder="Video Link"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                                  />
                                  <input
                                    type="text"
                                    name={`videoThumbnail_${index}_${videoIndex}`}
                                    value={video.thumbnailLink}
                                    onChange={(e) => handleVideoChange(e, index, videoIndex)}
                                    placeholder="Video Thumbnail Link"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                                  />
                                  <input
                                    type="text"
                                    name={`videoDuration_${index}_${videoIndex}`}
                                    value={video.duration}
                                    onChange={(e) => handleVideoChange(e, index, videoIndex)}
                                    placeholder="Video Duration"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                                  />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                        
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex justify-between mt-6">
                        <button
                          type="button"
                          onClick={closeUpdateForm}
                          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                
            
          )}
        </div>
      </Layout>
    </div>
  );
};
