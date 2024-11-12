import React, { useState } from 'react';
import './App.css';

let sectionIdCounter = 35;
let courseIdCounter = 35;

function Section({ section, changeInstructor, handleDelete }) {
  const onInstructorChange = (e) => {
    const newInstructor = e.target.value;
    changeInstructor(section.id, newInstructor);
  };

  return (
    <div className="col-auto">
      <input type="text" className="form-control" value={section.instructor}
        onChange={onInstructorChange}
      />
      <button className="btn btn-danger ms-2" onClick={() => handleDelete(section.id)}>
        Delete
      </button>
    </div>
  );
}

function Course({ course, instructors }) {
  const [sections, setSections] = useState(course.sections);

  const changeInstructor = (sectionId, newInstructor) => {
    setSections((prevSections) =>
      prevSections.map((section) =>
        section.id === sectionId ? { ...section, instructor: newInstructor } : section
      )
    );
  };


  const deleteHandler = (sectionId) => {
    setSections((prevSections) => prevSections.filter((section) => section.id !== sectionId));
  };




  const addHandler = (e) => {
    const instructorName = e.target.value.trim();
    if (instructorName) {
      const newSection = { id: sectionIdCounter++, instructor: instructorName};
      setSections([...sections, newSection]);
      e.target.value = '';
    }
  };

  return (
    <tr>
      <th scope="row">{course.name}</th>
      <td>
        <div className="row g-2">
          {sections.map((section) => (
            <Section key={section.id} section={section} changeInstructor={changeInstructor} handleDelete={deleteHandler}/>
          ))}

        <div className="col-auto">
          <select className="form-select" onChange={addHandler} value="">
            <option value="" disabled>Add Section</option>
            {instructors.map((instructor) => (
              <option key={instructor.id} value={instructor.name}>
            {instructor.name}
            </option>
            ))}

            </select>
          </div>
        </div>
      </td>
    </tr>
  );
}

function App() {
  console.log("redrawing App...");
  const [courses, setCourses] = useState([
    {
      course_id: 1,
      name: '1370',
      sections: [
        { id: 1, instructor: 'Ayati' },
        { id: 2, instructor: 'Kim' },
      ],
    },
    {
      course_id: 2,
      name: '3329',
      sections: [
        { id: 3, instructor: 'Gao' },
        { id: 4, instructor: 'Tomai' },
        { id: 5, instructor: 'Tomai' },
      ],
    },
    {
      course_id: 3,
      name: '3340',
      sections: [
        { id: 6, instructor: 'Schweller' },
        { id: 7, instructor: 'Wylie' },
      ],
    },
  ]);

  const instructors = [
    { id: 12, name: 'Ayati' },
    { id: 7, name: 'Gao' },
    { id: 2, name: 'Kim' },
    { id: 23, name: 'Schweller' },
    { id: 31, name: 'Tomai' },
    { id: 3, name: 'Wylie' },
  ];

  const handleAddCourse = (e) => {
    e.preventDefault();
    const courseName = e.target.elements.courseName.value.trim();
    if (courseName) {
      const newCourse = {
        course_id: courseIdCounter++,
        name: courseName,
        sections: [],
      };
      setCourses([...courses, newCourse]);
      e.target.reset();
    }
  };

  return (
    <div className="container">
      <h1>Build-A-Schedule</h1>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Course</th>
            <th scope="col">Sections</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <Course key={course.course_id} course={course} instructors={instructors} />
          ))}
        </tbody>
      </table>

      <form onSubmit={handleAddCourse} className="mb-3">
        <input type="text" name="courseName" placeholder="New Course Name" className="form-control" required/>
        <button type="submit" className="btn" style={{border: 'solid 1px'}}>
          Add Course
        </button>
      </form>
    </div>
  );
}

export default App;
