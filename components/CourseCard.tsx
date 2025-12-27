
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
}

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
    </svg>
);


const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col group"
      onClick={() => onSelectCourse(course)}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={course.imageUrl} alt={course.title} />
        <div className="absolute top-0 right-0 bg-sky-500 text-white text-xs font-bold px-3 py-1 m-3 rounded-full">NEW</div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 group-hover:text-sky-600 transition-colors duration-200">{course.title}</h3>
        <p className="mt-2 text-sm text-slate-600 flex-grow">{course.tagline}</p>
        <div className="mt-4 flex items-center">
            <img className="w-8 h-8 rounded-full object-cover mr-3" src={course.tutor.avatarUrl} alt={course.tutor.name} />
            <span className="text-sm font-medium text-slate-700">{course.tutor.name}</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center">
                <StarIcon className="w-5 h-5 text-amber-400" />
                <span className="ml-1 text-slate-600 font-bold">{course.rating}</span>
                <span className="ml-1 text-sm text-slate-500">({course.reviewCount})</span>
            </div>
            <span className="text-xl font-extrabold text-slate-800">${course.price}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
