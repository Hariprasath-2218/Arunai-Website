import React, { useState, useEffect } from 'react';
import { ChevronRight, Download, ExternalLink, Calendar, MapPin, Users, Award, BookOpen, GraduationCap, Building, Microscope, FileText, Camera, MessageSquare, Star, ArrowRight, Clock } from 'lucide-react';

const DepartmentDetail = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [departmentData, setDepartmentData] = useState(null);

  // Mock data - In real app, this would come from API
  const mockData = {
    name: "Civil Engineering",
    established: "2008",
    head: "Dr. R. Rajesh Kumar",
    image: "/images/civil-dept.jpg",
    description: "The Department of Civil Engineering at Arunai Engineering College stands as a pillar of excellence in engineering education since 2008.",
    vision: "We shape and transform youth with utmost care, innovative and dedicated service for the cause of morals and education.",
    mission: "We will bring out and enlighten the hidden technical skills and abilities of youth with highest quality technical education and proper discipline.",
    objective: "To produce most talented and skilled Engineers.",
    qualityPolicy: "To impact engineering education to the students from rural area and urban area and to create more knowledgeable engineers.",
    programs: [
      {
        level: "UG",
        name: "B.E. Civil Engineering",
        duration: "4 years",
        intake: "60 students",
        eligibility: "10+2 with Physics, Chemistry, Mathematics"
      }
    ],
    facilities: {
      classrooms: 8,
      tutorialHalls: 2,
      seminarHalls: 1,
      laboratories: 12,
      facultyCabins: 15
    },
    faculty: [
      {
        name: "Dr. R. Rajesh Kumar",
        designation: "Professor & Head",
        qualification: "Ph.D in Structural Engineering",
        experience: "18 years",
        specialization: "Structural Engineering, Earthquake Engineering"
      },
      {
        name: "Dr. S. Priya",
        designation: "Associate Professor",
        qualification: "Ph.D in Environmental Engineering",
        experience: "12 years",
        specialization: "Water Treatment, Environmental Impact Assessment"
      }
    ],
    achievements: [
      "NAAC Accredited Department with Grade A",
      "Best Department Award 2023",
      "100% Placement Record for 3 consecutive years"
    ],
    alumniTestimonials: [
      {
        name: "Jayaprakash",
        company: "BIM Modeler, Duncan & Ross Middle East, Doha Qatar",
        feedback: "Arunai provides right path towards industrial expectations.",
        image: "/images/alumni/jayaprakash.jpg"
      }
    ]
  };

  useEffect(() => {
    // Simulate API call
    setDepartmentData(mockData);
  }, []);

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'course', label: 'Course', icon: GraduationCap },
    { id: 'curriculum', label: 'Curriculum & Syllabus', icon: FileText },
    { id: 'peo-pso-po', label: "PEO's, PSO's and PO's", icon: Award },
    { id: 'faculty', label: 'Faculty', icon: Users },
    { id: 'facilities', label: 'Facilities', icon: Building },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'research', label: 'Research', icon: Microscope },
    { id: 'placement', label: 'Placement', icon: ExternalLink },
    { id: 'newsletter', label: 'Newsletter', icon: FileText },
    { id: 'activities', label: 'Activities', icon: Users },
    { id: 'associations', label: 'Associations', icon: Award },
    { id: 'course-outcomes', label: 'Course Outcomes', icon: GraduationCap },
    { id: 'gallery', label: 'Gallery', icon: Camera },
    { id: 'alumni-feedback', label: "Alumni's Feedback", icon: MessageSquare }
  ];

  if (!departmentData) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-900"></div>
    </div>;
  }

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Department Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-2xl p-8 text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-4">Department of {departmentData.name}</h1>
            <p className="text-blue-100 text-lg leading-relaxed mb-6">{departmentData.description}</p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-sm">Established: {departmentData.established}</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-sm">Head: {departmentData.head}</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={departmentData.image} 
              alt={departmentData.name}
              className="rounded-xl shadow-2xl w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
          </div>
        </div>
      </div>

      {/* Programs Offered */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <GraduationCap className="w-6 h-6 mr-3 text-blue-600" />
          Programmes Offered
        </h2>
        <div className="grid gap-6">
          {departmentData.programs.map((program, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{program.level} - {program.name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-blue-500" />
                      Duration: {program.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-green-500" />
                      Intake: {program.intake}
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-purple-500" />
                      {program.eligibility}
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  {program.level}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vision, Mission, Objective */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Vision</h3>
            <p className="text-gray-700 leading-relaxed">{departmentData.vision}</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
            <h3 className="text-xl font-bold text-green-900 mb-4">Objective</h3>
            <p className="text-gray-700 leading-relaxed">{departmentData.objective}</p>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
            <h3 className="text-xl font-bold text-purple-900 mb-4">Mission</h3>
            <p className="text-gray-700 leading-relaxed">{departmentData.mission}</p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
            <h3 className="text-xl font-bold text-orange-900 mb-4">Quality Policy</h3>
            <p className="text-gray-700 leading-relaxed">{departmentData.qualityPolicy}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFaculty = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
          <Users className="w-6 h-6 mr-3 text-blue-600" />
          Faculty Members
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {departmentData.faculty.map((member, index) => (
            <div key={index} className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.designation}</p>
                  <p className="text-sm text-gray-600 mt-2">{member.qualification}</p>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <Award className="w-4 h-4 mr-1" />
                    {member.experience} experience
                  </div>
                  <p className="text-sm text-gray-600 mt-2 italic">{member.specialization}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFacilities = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
          <Building className="w-6 h-6 mr-3 text-blue-600" />
          Department Facilities
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-blue-900">{departmentData.facilities.classrooms}</div>
            <div className="text-sm text-gray-600">Classrooms</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-green-900">{departmentData.facilities.tutorialHalls}</div>
            <div className="text-sm text-gray-600">Tutorial Halls</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-purple-900">{departmentData.facilities.seminarHalls}</div>
            <div className="text-sm text-gray-600">Seminar Hall</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border border-orange-100">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-orange-900">{departmentData.facilities.laboratories}</div>
            <div className="text-sm text-gray-600">Laboratories</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-teal-900">{departmentData.facilities.facultyCabins}</div>
            <div className="text-sm text-gray-600">Faculty Cabins</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAlumniFeedback = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
          <MessageSquare className="w-6 h-6 mr-3 text-blue-600" />
          Alumni's Feedback
        </h2>
        <div className="grid gap-8">
          {departmentData.alumniTestimonials.map((alumni, index) => (
            <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                  {alumni.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{alumni.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{alumni.company}</p>
                  <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                    "{alumni.feedback}"
                  </blockquote>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSectionContent = () => {
    switch(activeSection) {
      case 'overview': return renderOverview();
      case 'faculty': return renderFaculty();
      case 'facilities': return renderFacilities();
      case 'alumni-feedback': return renderAlumniFeedback();
      default: 
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-gray-400 mb-4">
              <FileText className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Content Coming Soon</h3>
            <p className="text-gray-500">This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 py-4 text-sm text-gray-500">
            <a href="/" className="hover:text-blue-600">Home</a>
            <ChevronRight className="w-4 h-4" />
            <a href="/departments" className="hover:text-blue-600">Departments</a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{departmentData.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Department Navigation</h3>
              <nav className="space-y-2">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeSection === item.id
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.label}</span>
                      {activeSection === item.id && (
                        <ArrowRight className="w-4 h-4 ml-auto" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderSectionContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetail;