import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel, Container } from 'react-bootstrap';
import StudentCard from './components/StudentCard';

function App() {
  const students = [
    {
      id: '122',
      name: 'ghina',
      image: '/img/ghina.png'
    },
    {
      id: '123',
      name: 'raghad',
      image: '/img/raghad.png'
    },
    {
      id: '124',
      name: 'wijdan',
      image: '/img/wijdan.png'
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Student Information</h1>
      <Carousel interval={null} className="bg-light p-5 rounded shadow">
        {students.map((student) => (
          <Carousel.Item key={student.id}>
            <StudentCard student={student} />
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}

export default App;
