import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AcademicSettings = ({ user, onUpdateAcademic }) => {
  const [courseEnrollments, setCourseEnrollments] = useState([
    { id: 1, code: "CS301", name: "Data Structures & Algorithms", credits: 4, enrolled: true },
    { id: 2, code: "CS302", name: "Database Management Systems", credits: 3, enrolled: true },
    { id: 3, code: "CS303", name: "Computer Networks", credits: 3, enrolled: true },
    { id: 4, code: "CS304", name: "Software Engineering", credits: 4, enrolled: false },
    { id: 5, code: "CS305", name: "Machine Learning", credits: 3, enrolled: false },
    { id: 6, code: "CS306", name: "Web Development", credits: 3, enrolled: true }
  ]);

  const [teachingSubjects, setTeachingSubjects] = useState([
    { id: 1, code: "CS101", name: "Introduction to Programming", section: "A", students: 45 },
    { id: 2, code: "CS201", name: "Object Oriented Programming", section: "B", students: 38 },
    { id: 3, code: "CS301", name: "Data Structures & Algorithms", section: "A", students: 42 }
  ]);

  const [academicYear, setAcademicYear] = useState("2024-25");
  const [semester, setSemester] = useState("fall-2024");
  const [graduationYear, setGraduationYear] = useState("2025");

  const academicYearOptions = [
    { value: "2024-25", label: "2024-25" },
    { value: "2023-24", label: "2023-24" },
    { value: "2022-23", label: "2022-23" }
  ];

  const semesterOptions = [
    { value: "fall-2024", label: "Fall 2024" },
    { value: "spring-2024", label: "Spring 2024" },
    { value: "summer-2024", label: "Summer 2024" }
  ];

  const graduationYearOptions = [
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
    { value: "2028", label: "2028" }
  ];

  const availableCourses = [
    { value: "cs304", label: "CS304 - Software Engineering (4 credits)" },
    { value: "cs305", label: "CS305 - Machine Learning (3 credits)" },
    { value: "cs307", label: "CS307 - Mobile App Development (3 credits)" },
    { value: "cs308", label: "CS308 - Cybersecurity (4 credits)" },
    { value: "cs309", label: "CS309 - Cloud Computing (3 credits)" }
  ];

  const handleCourseEnrollmentChange = (courseId, enrolled) => {
    setCourseEnrollments(prev => 
      prev?.map(course => 
        course?.id === courseId ? { ...course, enrolled } : course
      )
    );
  };

  const handleAddCourse = (courseValue) => {
    // Mock adding a new course
    const courseMap = {
      "cs304": { id: 7, code: "CS304", name: "Software Engineering", credits: 4, enrolled: true },
      "cs305": { id: 8, code: "CS305", name: "Machine Learning", credits: 3, enrolled: true },
      "cs307": { id: 9, code: "CS307", name: "Mobile App Development", credits: 3, enrolled: true },
      "cs308": { id: 10, code: "CS308", name: "Cybersecurity", credits: 4, enrolled: true },
      "cs309": { id: 11, code: "CS309", name: "Cloud Computing", credits: 3, enrolled: true }
    };

    const newCourse = courseMap?.[courseValue];
    if (newCourse && !courseEnrollments?.find(c => c?.code === newCourse?.code)) {
      setCourseEnrollments(prev => [...prev, newCourse]);
    }
  };

  const handleDropCourse = (courseId) => {
    setCourseEnrollments(prev => prev?.filter(course => course?.id !== courseId));
  };

  const handleSaveAcademicInfo = () => {
    const academicData = {
      academicYear,
      semester,
      graduationYear,
      courseEnrollments: courseEnrollments?.filter(c => c?.enrolled),
      teachingSubjects: user?.role === 'faculty' ? teachingSubjects : []
    };
    onUpdateAcademic(academicData);
  };

  const getTotalCredits = () => {
    return courseEnrollments?.filter(course => course?.enrolled)?.reduce((total, course) => total + course?.credits, 0);
  };

  return (
    <div className="space-y-6">
      {/* Academic Information */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Icon name="GraduationCap" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Academic Information</h3>
            <p className="text-sm text-muted-foreground">Update your academic details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Select
            label="Academic Year"
            options={academicYearOptions}
            value={academicYear}
            onChange={setAcademicYear}
          />
          
          <Select
            label="Current Semester"
            options={semesterOptions}
            value={semester}
            onChange={setSemester}
          />
          
          {user?.role === 'student' && (
            <Select
              label="Expected Graduation"
              options={graduationYearOptions}
              value={graduationYear}
              onChange={setGraduationYear}
            />
          )}
        </div>

        <Button
          variant="outline"
          iconName="Save"
          iconPosition="left"
          onClick={handleSaveAcademicInfo}
        >
          Save Academic Information
        </Button>
      </div>
      {/* Course Enrollments (Students) */}
      {user?.role === 'student' && (
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-success/10 p-2 rounded-lg">
                <Icon name="BookOpen" size={20} className="text-success" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">Course Enrollments</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your course registrations • Total Credits: {getTotalCredits()}
                </p>
              </div>
            </div>
            
            <Select
              placeholder="Add a course"
              options={availableCourses}
              value=""
              onChange={handleAddCourse}
              className="w-64"
            />
          </div>

          <div className="space-y-3">
            {courseEnrollments?.map((course) => (
              <div key={course?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <Checkbox
                    checked={course?.enrolled}
                    onChange={(e) => handleCourseEnrollmentChange(course?.id, e?.target?.checked)}
                  />
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      {course?.code} - {course?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {course?.credits} credits
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {course?.enrolled && (
                    <span className="bg-success text-success-foreground text-xs px-2 py-1 rounded-full">
                      Enrolled
                    </span>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDropCourse(course?.id)}
                    className="text-error hover:text-error hover:bg-error/10"
                  >
                    <Icon name="X" size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {courseEnrollments?.filter(c => c?.enrolled)?.length === 0 && (
            <div className="text-center py-8">
              <Icon name="BookOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h4 className="font-medium text-card-foreground mb-2">No Courses Enrolled</h4>
              <p className="text-sm text-muted-foreground">
                Add courses from the dropdown above to start your enrollment
              </p>
            </div>
          )}
        </div>
      )}
      {/* Teaching Subjects (Faculty) */}
      {user?.role === 'faculty' && (
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-accent/10 p-2 rounded-lg">
                <Icon name="Users" size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">Teaching Assignments</h3>
                <p className="text-sm text-muted-foreground">Courses you are currently teaching</p>
              </div>
            </div>
            
            <Button
              variant="outline"
              iconName="Plus"
              iconPosition="left"
            >
              Add Subject
            </Button>
          </div>

          <div className="space-y-3">
            {teachingSubjects?.map((subject) => (
              <div key={subject?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-lg flex items-center justify-center font-bold">
                    {subject?.code?.slice(-2)}
                  </div>
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      {subject?.code} - {subject?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Section {subject?.section} • {subject?.students} students
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Users"
                    iconPosition="left"
                  >
                    Manage Students
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-error hover:bg-error/10"
                  >
                    <Icon name="MoreVertical" size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Academic Preferences */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-warning/10 p-2 rounded-lg">
            <Icon name="Settings" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Academic Preferences</h3>
            <p className="text-sm text-muted-foreground">Customize your academic experience</p>
          </div>
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Email Notifications for Grade Updates"
            description="Receive email when grades are posted"
            checked
            onChange={() => {}}
          />
          
          <Checkbox
            label="Assignment Deadline Reminders"
            description="Get notified 24 hours before assignment deadlines"
            checked
            onChange={() => {}}
          />
          
          <Checkbox
            label="Class Schedule Changes"
            description="Immediate notifications for timetable updates"
           
            onChange={() => {}}
          />
          
          {user?.role === 'student' && (
            <Checkbox
              label="Study Group Recommendations"
              description="Suggest study groups based on your enrolled courses"
              checked
              onChange={() => {}}
            />
          )}
          
          {user?.role === 'faculty' && (
            <Checkbox
              label="Student Attendance Alerts"
              description="Notify when student attendance drops below threshold"
             
              onChange={() => {}}
            />
          )}
        </div>

        <Button
          variant="outline"
          iconName="Save"
          iconPosition="left"
          className="mt-6"
        >
          Save Preferences
        </Button>
      </div>
      {/* Academic Statistics */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-error/10 p-2 rounded-lg">
            <Icon name="BarChart3" size={20} className="text-error" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Academic Overview</h3>
            <p className="text-sm text-muted-foreground">Your academic statistics</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user?.role === 'student' ? (
            <>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-primary">{getTotalCredits()}</h4>
                <p className="text-sm text-muted-foreground">Total Credits</p>
              </div>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-success">3.7</h4>
                <p className="text-sm text-muted-foreground">Current GPA</p>
              </div>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-accent">{courseEnrollments?.filter(c => c?.enrolled)?.length}</h4>
                <p className="text-sm text-muted-foreground">Enrolled Courses</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-primary">{teachingSubjects?.length}</h4>
                <p className="text-sm text-muted-foreground">Teaching Subjects</p>
              </div>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-success">
                  {teachingSubjects?.reduce((total, subject) => total + subject?.students, 0)}
                </h4>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
              <div className="bg-muted p-4 rounded-lg text-center">
                <h4 className="text-2xl font-bold text-accent">4.2</h4>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicSettings;