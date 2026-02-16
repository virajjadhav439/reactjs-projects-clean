import React, { useState, useEffect } from 'react';

const mockWeeklyPlan = {
  days: [
    { day: 'Monday', activities: [{ time: '9:00 - 9:45', name: 'Introduction to Topic' }, { time: '10:00 - 10:45', name: 'Practice exercises' }] },
    { day: 'Tuesday', activities: [{ time: '9:00 - 9:45', name: 'Group Activity' }, { time: '10:00 - 10:45', name: 'Review and Q&A' }] },
    { day: 'Wednesday', activities: [{ time: '9:00 - 9:45', name: 'New Concept' }, { time: '10:00 - 10:45', name: 'Workbook Practice' }] },
    { day: 'Thursday', activities: [{ time: '9:00 - 9:45', name: 'Hands-on Lab' }, { time: '10:00 - 10:45', name: 'Partner Project' }] },
    { day: 'Friday', activities: [{ time: '9:00 - 9:45', name: 'Weekly Review' }, { time: '10:00 - 10:45', name: 'Assessment/Quiz' }] },
  ],
};

const LessonPlanner = () => {
  const [numSubjects, setNumSubjects] = useState('1');
  const [subject, setSubject] = useState('math');
  const [grade, setGrade] = useState('1');
  const [topic, setTopic] = useState('');
  const [dynamicSubjects, setDynamicSubjects] = useState(['']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState(null); 

  useEffect(() => {
    const count = parseInt(numSubjects, 10);
    setDynamicSubjects(currentSubjects => {
      const newSubjects = [...currentSubjects];
      if (newSubjects.length < count) {
        return [...newSubjects, ...Array(count - newSubjects.length).fill('')];
      } else if (newSubjects.length > count) {
        return newSubjects.slice(0, count);
      }
      return newSubjects;
    });
  }, [numSubjects]);

  const handleDynamicSubjectChange = (index, value) => {
    setDynamicSubjects(currentSubjects => 
      currentSubjects.map((item, i) => (i === index ? value : item))
    );
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter a topic/unit.');
      return;
    }
    setIsLoading(true);
    setError('');
    setGeneratedPlan(null); 
    
    console.log('Generating plan for:', { numSubjects, subject, grade, topic, dynamicSubjects });
    setTimeout(() => {
      setGeneratedPlan(mockWeeklyPlan);
      setIsLoading(false);
    }, 1500);
  };
  
  const handleExportPDF = () => alert('PDF export feature coming soon!');
  const handleExportCalendar = () => alert('Calendar export feature coming soon!');

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold text-[#1f2937] mb-6">
        Weekly Lesson Planner
      </h1>

      {/* Replaced custom classes with hardcoded styles */}
      <form onSubmit={handleGenerate} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col">
            <label htmlFor="numSubjects" className="block mb-2 font-medium text-[#1f2937]">How many subjects?</label>
            <select
              id="numSubjects" value={numSubjects} onChange={(e) => setNumSubjects(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            >
              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
            </select>
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="grade" className="block mb-2 font-medium text-[#1f2937]">Grade Level:</label>
            <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]">
              <option value="1">Grade 1</option><option value="2">Grade 2</option><option value="3">Grade 3</option><option value="4">Grade 4</option><option value="5">Grade 5</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="topic" className="block mb-2 font-medium text-[#1f2937]">Topic/Unit:</label>
            <input
              type="text" id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}
              className="w-full p-4 border border-gray-400 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#60a5fa]" 
              placeholder="e.g., Addition and Subtraction"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {dynamicSubjects.map((subjectName, index) => (
            <div key={index} className="flex flex-col">
              <label htmlFor={`subjectName${index}`} className="block mb-2 font-medium text-[#1f2937]">
                {index === 0 ? 'Primary Subject:' : `Subject ${index + 1} Name:`}
              </label>
              {index === 0 ? (
                <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]">
                  <option value="math">Mathematics</option><option value="science">Science</option><option value="english">English</option><option value="social">Social Studies</option>
                </select>
              ) : (
                <input
                  type="text" id={`subjectName${index}`} value={subjectName}
                  onChange={(e) => handleDynamicSubjectChange(index, e.target.value)}
                  className="w-full p-4 border border-gray-400 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
                  placeholder="Enter subject name"
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col mb-6">
          <label className="block mb-2 font-medium text-[#1f2937]">Learning Objectives:</label>
          <div className="mt-2 p-4 bg-[#f3f4f6] rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-[#6b7280]">
              <span className="material-icons text-[#059669] text-lg">check_circle</span>
              <span>Students will understand key concepts</span>
            </div>
            <div className="flex items-center gap-2 text-[#6b7280]">
              <span className="material-icons text-[#059669] text-lg">check_circle</span>
              <span>Students will practice through hands-on activities</span>
            </div>
          </div>
        </div>

        <button
          type="submit" disabled={isLoading}
          className="w-full py-3 bg-[#2563eb] text-white rounded-lg font-semibold 
                     flex items-center justify-center gap-2
                     transition-colors duration-300 hover:bg-[#1e40af]
                     disabled:bg-[#6b7280] disabled:cursor-not-allowed"
        >
          <span className="material-icons">calendar_today</span>
          {isLoading ? 'Generating Plan...' : 'Generate Weekly Plan'}
        </button>
        
        {error && (
          <div className="text-center text-[rgb(255,79,48)] font-medium mt-4">{error}</div>
        )}
      </form>

      {generatedPlan && !isLoading && (
        <section>
          <h2 className="text-2xl font-semibold text-[#1f2937] mb-4">
            Weekly Schedule for: {topic}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
            {generatedPlan.days.map((day) => (
              <div key={day.day} className="bg-[#f3f4f6] p-4 rounded-lg border border-gray-200">
                <div className="font-semibold text-[#1f2937] mb-3 pb-2 border-b border-gray-300">{day.day}</div>
                <ul className="list-none space-y-2">
                  {day.activities.map((activity, index) => (
                    <li key={index} className="p-3 bg-white rounded-md shadow-sm text-sm text-[#1f2937]">
                      <div className="text-xs font-semibold text-[#6b7280] mb-1">{activity.time}</div>
                      {activity.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={handleExportPDF} className="px-5 py-3 border-none rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold bg-[#60a5fa] text-white transition-colors hover:bg-[#2563eb]">
              <span className="material-icons">picture_as_pdf</span>
              Export as PDF
            </button>
            <button onClick={handleExportCalendar} className="px-5 py-3 border-none rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold bg-[#60a5fa] text-white transition-colors hover:bg-[#2563eb]">
              <span className="material-icons">event</span>
              Add to Calendar
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default LessonPlanner;