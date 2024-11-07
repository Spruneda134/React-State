import logo from './logo.svg';
import './App.css';

function Course(props) {
  return (
    <tr key={props.course.course_id}>
      <th scope="row">{props.course.name}</th>
        <td>
        <div className="row g-2">

        {props.course.sections.map(section => {
          return (
            <div className="col-auto" key={section.id}>
            { props.instructors.find(instructor => instructor.id === section.instructor).name }
            </div>
          );
        })}

        </div>
      </td>
    </tr>
  );
}

function App() {

  const instructors = [
    {id: 12, name: 'Ayati'},
    {id: 7, name: 'Gao'},
    {id: 2, name: 'Kim'},
    {id: 23, name: 'Schweller'},
    {id: 31, name: 'Tomai'},
    {id: 3, name: 'Wylie'}
  ];

  const courses = [
    {course_id: 1, name: "1370", sections: [
      {id: 1, instructor: 12},
      {id: 2, instructor: 2}
    ]},
    {course_id: 2, name: "3329", sections: [
      {id: 3, instructor: 7},
      {id: 4, instructor: 31},
      {id: 5, instructor: 31}
    ]},
    {course_id: 3, name: "3340", sections: [
      {id: 6, instructor: 23},
      {id: 7, instructor: 3}
    ]}
  ];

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

        {courses.map(course => 
          <Course key={course.course_id} course={course} instructors={instructors}/>
        )}
        </tbody>
    </table>

    </div>
  );
}

export default App;
