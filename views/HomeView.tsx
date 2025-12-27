
import React from 'react';
import { Course } from '../types';
import CourseCard from '../components/CourseCard';
import Button from '../components/Button';

interface HomeViewProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ courses, onSelectCourse }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Unlock Your Potential.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Discover expert-led courses on web development, design, and more. Start your learning journey with LearnSphere today.
          </p>
          <div className="mt-8">
            <Button variant="primary" className="text-lg px-8 py-4">
                Browse Courses
            </Button>
          </div>
        </div>
      </div>
      
      {/* Courses Section */}
      <div className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
