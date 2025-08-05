import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import NoticesManagement from './pages/notices-management';
import LoginScreen from './pages/login-screen';
import UserProfileSettings from './pages/user-profile-settings';
import AcademicMaterialsRepository from './pages/academic-materials-repository';
import StudentDashboard from './pages/student-dashboard';
import TimetableCalendar from './pages/timetable-calendar';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<StudentDashboard />} />
        <Route path="/notices-management" element={<NoticesManagement />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/user-profile-settings" element={<UserProfileSettings />} />
        <Route path="/academic-materials-repository" element={<AcademicMaterialsRepository />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/timetable-calendar" element={<TimetableCalendar />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
