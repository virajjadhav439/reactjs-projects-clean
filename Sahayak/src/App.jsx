import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

// --- 1. Import Your Layouts ---
// Using the new '@' alias which points to 'src'
import MainLayout from '@/components/MainLayout.jsx';

// --- 2. Import All Your Page Components ---
// Using the new '@' alias

// Public Pages (no layout)
// import LandingPage from '@/pages/LandingPage.jsx'; // Still commented out
import SignIn from '@/pages/SignIn.jsx';
import SignUp from '@/pages/SignUp.jsx';
import PageNotFoundError from '@/pages/PageNotFoundError.jsx';

// Special Page (has its OWN layout)
import ReadingAssessment from '@/pages/ReadingAssessment.jsx';

// Main App Pages (these will be wrapped by MainLayout)
import Dashboard from '@/pages/Dashboard.jsx';
import Generate from '@/pages/Generate.jsx';
import DifferentiatedLearning from '@/pages/DifferentiatedLearning.jsx';
import KnowledgeBase from '@/pages/KnowledgeBase.jsx';
import VisualAids from '@/pages/VisualAids.jsx';
import LessonPlanner from '@/pages/LessonPlanner.jsx';
import LandingPage from './pages/LandingPage.jsx';

// --- 3. Define Your Application Routes ---
const router = createBrowserRouter([
  {
    // GROUP 1: Main App Pages
    element: <MainLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/generate', element: <Generate /> },
      { path: '/differentiated-learning', element: <DifferentiatedLearning /> },
      { path: '/knowledge-base', element: <KnowledgeBase /> },
      { path: '/visual-aids', element: <VisualAids /> },
      { path: '/lesson-planner', element: <LessonPlanner /> },
    ]
  },
  {
    // GROUP 2: Special Standalone Page
    path: '/reading-assessment',
    element: <ReadingAssessment />
  },
  {
    // GROUP 3: Public & Auth Pages
    path: '/',
    // element: <LandingPage />
    element: <LandingPage /> // SignIn is the homepage for now
  },
  {
    path: '/signin',
    element: <SignIn />
  },
  {
    path: '/signup',
    element: <SignUp />
  },
  {
    // GROUP 4: Catch-All 404 Page
    path: '*',
    element: <PageNotFoundError />
  }
]);

// --- 4. The App Component ---
function App() {
  return <RouterProvider router={router} />;
}

export default App;