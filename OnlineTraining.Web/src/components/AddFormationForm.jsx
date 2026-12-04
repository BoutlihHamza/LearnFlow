import React, { useState, useEffect } from "react";
import axios from "axios";

function AddFormation() {
  const [formation, setFormation] = useState({
    title: "",
    imageFormation: "",
    description: "",
    level: "",
    language: "",
    price: "",
    oldPrice: "",
    student: 12, // Default value
    categoryId: "", // Default empty category selection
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
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch categories from the backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("/api/Category");
        console.log(response.data.$values);
        setCategories(response.data.$values); // Assuming the response contains an array of categories
      } catch (err) {
        setError("Failed to load categories.");
      }
    };

    fetchCategories();
  }, []);

  // Handle Section Input Changes
  const handleSectionChange = (index, field, value) => {
    const updatedSections = [...formation.sections];
    updatedSections[index][field] = value;
    setFormation({ ...formation, sections: updatedSections });
  };

  // Handle Video Input Changes
  const handleVideoChange = (sectionIndex, videoIndex, field, value) => {
    const updatedSections = [...formation.sections];
    updatedSections[sectionIndex].videos[videoIndex][field] = value;
    setFormation({ ...formation, sections: updatedSections });
  };

  // Add a New Section
  const addSection = () => {
    setFormation({
      ...formation,
      sections: [
        ...formation.sections,
        {
          title: "",
          orderIndex: formation.sections.length + 1,
          isPreview: false,
          videos: [
            {
              link: "",
              thumbnailLink: "",
              duration: "",
            },
          ],
        },
      ],
    });
  };

  // Add a New Video to a Section
  const addVideo = (sectionIndex) => {
    const updatedSections = [...formation.sections];
    updatedSections[sectionIndex].videos.push({
      Name: "",
      link: "",
      thumbnailLink: "",
      duration: "",
    });
    setFormation({ ...formation, sections: updatedSections });
  };

  // Submit the Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "/api/Formation",
        formation,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );
      setSuccess("Formation added successfully!");
      setFormation({
        title: "",
        imageFormation: "",
        description: "",
        level: "",
        language: "",
        price: "",
        oldPrice: "",
        student: 12,
        categoryId: "", // Reset category selection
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
      });
    } catch (err) {
      setError("Failed to add formation. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Add New Formation</h2>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-500">{success}</p>}
      <form onSubmit={handleSubmit}>
        {/* Formation Fields */}
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 font-medium">Formation Title</label>
          <input
            type="text"
            id="title"
            value={formation.title}
            onChange={(e) => setFormation({ ...formation, title: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="imageFormation" className="block text-gray-700 font-medium">Image Course</label>
          <input
            type="text"
            id="imageFormation"
            value={formation.imageFormation}
            onChange={(e) => setFormation({ ...formation, imageFormation: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 font-medium">Description</label>
          <textarea
            id="description"
            value={formation.description}
            onChange={(e) => setFormation({ ...formation, description: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          ></textarea>
        </div>

        <div className="mb-4">
          <label htmlFor="level" className="block text-gray-700 font-medium">Level</label>
          <input
            type="text"
            id="level"
            value={formation.level}
            onChange={(e) => setFormation({ ...formation, level: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="language" className="block text-gray-700 font-medium">Language</label>
          <input
            type="text"
            id="language"
            value={formation.language}
            onChange={(e) => setFormation({ ...formation, language: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="price" className="block text-gray-700 font-medium">Price</label>
          <input
            type="number"
            id="price"
            value={formation.price}
            onChange={(e) => setFormation({ ...formation, price: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="oldPrice" className="block text-gray-700 font-medium">Old Price</label>
          <input
            type="number"
            id="oldPrice"
            value={formation.oldPrice}
            onChange={(e) => setFormation({ ...formation, oldPrice: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="student" className="block text-gray-700 font-medium">Number of Students</label>
          <input
            type="number"
            id="student"
            value={formation.student}
            onChange={(e) => setFormation({ ...formation, student: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          />
        </div>

        {/* Category Dropdown */}
        <div className="mb-4">
          <label htmlFor="categoryId" className="block text-gray-700 font-medium">Category</label>
          <select
            id="categoryId"
            value={formation.categoryId}
            onChange={(e) => setFormation({ ...formation, categoryId: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            required
          >
            <option value="">Select a Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Loop Through Sections */}
        {formation.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-4">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Section {sectionIndex + 1}</h3>

            {/* Section Title */}
            <div className="mb-4">
              <label htmlFor={`section-${sectionIndex}-title`} className="block text-gray-700 font-medium">
                Section Title
              </label>
              <input
                type="text"
                id={`section-${sectionIndex}-title`}
                value={section.title}
                onChange={(e) => handleSectionChange(sectionIndex, "title", e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                required
              />
            </div>

            {/* Loop Through Videos */}
            {section.videos.map((video, videoIndex) => (
              <div key={videoIndex} className="mb-4">
                <h4 className="text-lg font-semibold text-gray-700 mb-2">Video {videoIndex + 1}</h4>
                <div className="mb-4">
                  <label htmlFor={`video-${sectionIndex}-${videoIndex}-name`} className="block text-gray-700 font-medium">Video Name</label>
                  <input
                    type="text"
                    id={`video-${sectionIndex}-${videoIndex}-name`}
                    value={video.name}
                    onChange={(e) => handleVideoChange(sectionIndex, videoIndex, "name", e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor={`video-${sectionIndex}-${videoIndex}-link`} className="block text-gray-700 font-medium">Video Link</label>
                  <input
                    type="text"
                    id={`video-${sectionIndex}-${videoIndex}-link`}
                    value={video.link}
                    onChange={(e) => handleVideoChange(sectionIndex, videoIndex, "link", e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor={`video-${sectionIndex}-${videoIndex}-thumbnailLink`} className="block text-gray-700 font-medium">Video Thumbnail</label>
                  <input
                    type="text"
                    id={`video-${sectionIndex}-${videoIndex}-thumbnailLink`}
                    value={video.thumbnailLink}
                    onChange={(e) => handleVideoChange(sectionIndex, videoIndex, "thumbnailLink", e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor={`video-${sectionIndex}-${videoIndex}-duration`} className="block text-gray-700 font-medium">Video Duration</label>
                  <input
                    type="text"
                    id={`video-${sectionIndex}-${videoIndex}-duration`}
                    value={video.duration}
                    onChange={(e) => handleVideoChange(sectionIndex, videoIndex, "duration", e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                    required
                  />
                </div>
              </div>
            ))}
            {/* Add Video Button */}
            <button
              type="button"
              onClick={() => addVideo(sectionIndex)}
              className="bg-blue-500 text-white py-2 px-4 rounded-md"
            >
              Add Video
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addSection}
          className="bg-green-500 text-white py-2 px-4 rounded-md"
        >
          Add Section
        </button>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded-md w-full"
          >
            Add Formation
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddFormation;
