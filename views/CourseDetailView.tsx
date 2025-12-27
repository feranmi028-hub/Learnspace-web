
import React from 'react';
import { Course } from '../types';
import Button from '../components/Button';

interface CourseDetailViewProps {
  course: Course;
  onBack: () => void;
}

const ChevronLeftIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const BookOpenIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-sky-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
);

const ClockIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const CourseDetailView: React.FC<CourseDetailViewProps> = ({ course, onBack }) => {
    const handleBuyNow = () => {
        alert(`Thank you for purchasing "${course.title}"! (This is a simulation)`);
    };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-sky-600 mb-8 transition-colors">
        <ChevronLeftIcon />
        Back to Courses
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column (Content) */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{course.title}</h1>
          <p className="mt-4 text-xl text-slate-600">{course.tagline}</p>

          <div className="mt-6 flex items-center">
            <img className="w-12 h-12 rounded-full object-cover mr-4" src={course.tutor.avatarUrl} alt={course.tutor.name} />
            <div>
                <p className="font-semibold text-slate-800">Created by {course.tutor.name}</p>
                <p className="text-sm text-slate-500">Expert Tutor</p>
            </div>
          </div>
          
          <div className="mt-10 prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold">About this course</h2>
            <p>{course.description}</p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
            <div className="space-y-4">
              {course.lessons.map((lesson, index) => (
                <div key={lesson.id} className="bg-white p-5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center">
                    <BookOpenIcon />
                    <span className="ml-4 font-medium text-slate-800">{index + 1}. {lesson.title}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-500">
                    <ClockIcon />
                    <span className="ml-2">{lesson.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar Card) */}
        <div className="lg:col-span-1">
            <div className="sticky top-28">
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                    <img className="w-full h-56 object-cover" src={course.imageUrl} alt={course.title} />
                    <div className="p-6">
                        <div className="flex items-baseline justify-center">
                            <span className="text-4xl font-extrabold text-slate-900">${course.price}</span>
                        </div>
                        <p className="text-center text-sm text-slate-500 mt-1">One-time payment. Lifetime access.</p>
                        <Button 
                          variant="primary" 
                          className="w-full mt-6 text-lg"
                          onClick={handleBuyNow}
                        >
                          Buy Now
                        </Button>
                        <ul className="mt-6 text-sm text-slate-600 space-y-3">
                            <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>{course.lessons.length} lessons</li>
                            <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Full lifetime access</li>
                            <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Access on mobile and desktop</li>
                            <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Certificate of completion</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailView;
