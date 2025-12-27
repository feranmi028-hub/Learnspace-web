
import React from 'react';
import { Tutor } from '../types';
import { COURSES } from '../constants'; // Use existing courses for "My Courses" demo
import Button from '../components/Button';

interface DashboardViewProps {
  tutor: Tutor;
}

const DashboardView: React.FC<DashboardViewProps> = ({ tutor }) => {
  // Demo data: Filter courses to show some as "owned" by this tutor
  const myCourses = COURSES.slice(0, 2); 

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome, {tutor.name}!</h1>
        <p className="text-slate-600">This is your tutor dashboard.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Profile & Analytics */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Your Profile</h2>
            <div className="space-y-3 text-sm">
                <p><span className="font-semibold">Name:</span> {tutor.name}</p>
                <p><span className="font-semibold">Email:</span> {tutor.email}</p>
                <p><span className="font-semibold">Expertise:</span> {tutor.expertise}</p>
                <p className="pt-2"><span className="font-semibold">Bio:</span> {tutor.bio}</p>
            </div>
             <Button variant="secondary" className="w-full mt-6 text-sm">Edit Profile</Button>
          </div>
           <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Student Analytics (Placeholder)</h2>
            <p className="text-slate-500 text-sm">Analytics about your course performance will be shown here.</p>
             {/* Placeholder Graph */}
             <div className="mt-4 bg-slate-100 h-40 rounded-md flex items-center justify-center">
                <span className="text-slate-400">Chart will be here</span>
             </div>
          </div>
        </div>

        {/* Right column: My Courses */}
        <div className="lg:col-span-2">
           <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">My Courses</h2>
                <Button variant="primary" className="text-sm">Create New Course</Button>
            </div>
            <div className="space-y-4">
                {myCourses.map(course => (
                    <div key={course.id} className="border border-slate-200 rounded-lg p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div>
                            <p className="font-semibold text-slate-800">{course.title}</p>
                            <p className="text-sm text-slate-500">${course.price} - {course.reviewCount} reviews</p>
                        </div>
                        <div className="text-sm">
                            <a href="#" className="font-medium text-sky-600 hover:text-sky-500">Manage</a>
                        </div>
                    </div>
                ))}
            </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
