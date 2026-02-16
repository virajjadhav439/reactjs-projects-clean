import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BsChevronLeft } from 'react-icons/bs';
import { BsChevronRight } from 'react-icons/bs';
const passages = {
  1: "The cat sat on the mat. It was a sunny day. The cat was happy.",
  2: "Tom and Sara went to the park. They saw many birds flying in the sky. The birds were singing sweet songs.",
  3: "The old library was full of interesting books. Many students came there to read and learn new things every day.",
  4: "During the summer vacation, Maria decided to start a small garden in her backyard. She planted different types of flowers and vegetables.",
  5: "The ancient civilization of Egypt built magnificent pyramids along the Nile River. These structures have survived for thousands of years."
};
const gradesAndSections = [
  { grade: 1, sections: ['A', 'B', 'C'] }, { grade: 2, sections: ['A', 'B', 'C'] },
  { grade: 3, sections: ['A', 'B', 'C'] }, { grade: 4, sections: ['A', 'B', 'C'] },
  { grade: 5, sections: ['A', 'B', 'C'] },
];

const ReadingAssessment = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeGrade, setActiveGrade] = useState(null); 
  const [studentName, setStudentName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('1'); 
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlobUrl, setAudioBlobUrl] = useState(null);
  const [statusText, setStatusText] = useState('Ready to record');
  const [results, setResults] = useState(null); 
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioPlayerRef = useRef(null);
  
  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/signin');
  };
  const handleGradeClick = (grade) => {
    setActiveGrade(prevGrade => (prevGrade === grade ? null : grade));
  };
  const handleSectionClick = (grade, section) => {
    alert(`Selected Grade ${grade}, Section ${section}`);
  };
  
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = []; 
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioBlobUrl(audioUrl); 
        setStatusText('Recording complete');
        setIsRecording(false);
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setStatusText('Recording...');
      setAudioBlobUrl(null); 
      setResults(null); 
    } catch (err) {
      console.error('Error accessing microphone:', err);
      setError('Microphone access denied. Please grant permission.');
    }
  };
  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };
  const handleRecordClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  const handlePlayClick = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.play();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setError('Please enter a student name.');
      return;
    }
    if (!audioBlobUrl) {
      setError('Please record audio before submitting.');
      return;
    }
    setIsLoading(true);
    setError('');
    
    console.log('Submitting assessment for:', { studentName, gradeLevel });
    setTimeout(() => {
      setResults({
        readingSpeed: '85 WPM',
        accuracy: '92%',
        fluencyScore: '4.2/5.0',
        feedback: `${studentName} demonstrates good reading skills with room for improvement in pacing and expression. Continue practicing.`
      });
      setIsLoading(false);
    }, 1500);
  };
  
  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      {/* --- Header --- */}
      <header className="bg-white shadow-md sticky top-0 z-20">
        <div className="flex justify-between items-center max-w-full mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="text-2xl font-bold text-[#2563eb] no-underline">
            Sahayak
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-[#1f2937] font-medium">Guest User</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-[#2563eb] text-white rounded-md cursor-pointer
                         transition-colors duration-300 hover:bg-[#1e40af]"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* --- Sidebar (Replaced custom classes) --- */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`fixed top-20 left-4 bg-white rounded-md shadow-lg z-30 p-2 cursor-pointer transition-all duration-300 ease-in-out ${isSidebarOpen ? 'left-60' : 'left-4'}`} 
      >
        <span className="material-icons">
          {isSidebarOpen ? <BsChevronLeft/> : <BsChevronRight/>}
        </span>
      </button>

      <div className={`fixed top-0 left-0 h-screen w-60 bg-white shadow-lg z-10 p-4 pt-20 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <h2 className="text-xl font-bold text-[#2563eb] mb-6 text-center">Grades & Sections</h2>
        <ul className="list-none space-y-2">
          {gradesAndSections.map((grade) => (
            <li key={grade.grade} className="grade-item">
              <button
                onClick={() => handleGradeClick(grade.grade)}
                className={`w-full border-none rounded-md p-3 cursor-pointer text-left font-semibold transition-colors ${activeGrade === grade.grade ? 'bg-[#2563eb] text-white' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
              >
                Grade {grade.grade}
              </button>
              {activeGrade === grade.grade && (
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {grade.sections.map(section => (
                    <button
                      key={section}
                      onClick={() => handleSectionClick(grade.grade, section)}
                      className="w-full bg-gray-200 text-gray-800 border-none rounded-md p-2 cursor-pointer text-left text-sm transition-colors hover:bg-gray-300"
                    >
                      Section {section}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* --- Main Content (Replaced custom classes) --- */}
      <div className={`p-8 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:ml-60' : 'ml-0'}`}>
        <h1 className="text-3xl font-semibold text-[#1f2937] mb-6">Reading Assessment</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <div className="mb-4">
              <label htmlFor="studentName" className="block mb-2 font-medium text-[#1f2937]">Student Name:</label>
              <input
                type="text" id="studentName" value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full p-4 border border-gray-400 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
                placeholder="Enter student's name"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="gradeLevel" className="block mb-2 font-medium text-[#1f2937]">Grade Level:</label>
              <select
                id="gradeLevel" value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
              >
                <option value="1">Grade 1</option><option value="2">Grade 2</option><option value="3">Grade 3</option><option value="4">Grade 4</option><option value="5">Grade 5</option>
              </select>
            </div>
          </div>

          <div className="p-6 bg-[#f3f4f6] border border-gray-200 rounded-lg text-lg leading-relaxed text-[#1f2937] my-6">
            {passages[gradeLevel] || 'Select a grade level'}
          </div>

          <div className={`flex items-center gap-2 p-3 rounded-md ${isRecording ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
            <span className="material-icons">{isRecording ? 'mic' : 'mic_off'}</span>
            <span>{statusText}</span>
          </div>
          
          <div className="flex flex-wrap gap-4 my-6">
            <button
              type="button"
              onClick={handleRecordClick}
              className={`px-5 py-3 border-none rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold transition-all duration-200 text-white ${isRecording ? 'bg-[#059669] hover:bg-green-700' : 'bg-[rgb(255,79,48)] hover:bg-red-600'}`}
            >
              <span className="material-icons">mic</span>
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </button>

            <button
              type="button"
              onClick={handlePlayClick}
              disabled={!audioBlobUrl || isRecording}
              className="px-5 py-3 border-none rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold transition-all duration-200 bg-[#60a5fa] text-white hover:bg-[#2563eb] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              <span className="material-icons">play_arrow</span>
              Play
            </button>

            <button
              type="submit"
              disabled={!audioBlobUrl || isRecording || isLoading}
              className="px-5 py-3 border-none rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold transition-all duration-200 bg-[#2563eb] text-white hover:bg-[#1e40af] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              <span className="material-icons">{isLoading ? 'hourglass_top' : 'check'}</span>
              {isLoading ? 'Submitting...' : 'Submit Assessment'}
            </button>
          </div>
          
          {error && (
            <div className="text-center text-[rgb(255,79,48)] font-medium my-4">{error}</div>
          )}

          {audioBlobUrl && (
            <audio
              ref={audioPlayerRef}
              src={audioBlobUrl}
              controls
              className="w-full mt-4"
            />
          )}
        </form>

        {results && !isLoading && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-[#1f2937] mb-6">Assessment Results</h2>
            <div className="p-6 border border-gray-300 rounded-lg bg-white shadow-sm">
              <div className="mb-4">
                <div className="font-semibold text-[#1f2937] mb-1">Reading Speed (Words per Minute)</div>
                <div className="text-2xl font-bold text-[#2563eb]">{results.readingSpeed}</div>
              </div>
              <div className="mb-4">
                <div className="font-semibold text-[#1f2937] mb-1">Accuracy</div>
                <div className="text-2xl font-bold text-[#2563eb]">{results.accuracy}</div>
              </div>
              <div className="mb-4">
                <div className="font-semibold text-[#1f2937] mb-1">Fluency Score</div>
                <div className="text-2xl font-bold text-[#2563eb]">{results.fluencyScore}</div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-[#1f2937] mb-2">Feedback</h3>
                <p className="text-[#1f2937] leading-relaxed">{results.feedback}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingAssessment;