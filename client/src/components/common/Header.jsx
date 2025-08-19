import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdowns, setDropdowns] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (key) => {
    setDropdowns(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const departments = [
    'Civil Engineering',
    'Computer Science Engineering',
    'CSE - Cyber Security',
    'CSE - AI & Machine Learning',
    'Electronics & Communication',
    'Electrical & Electronics',
    'Mechanical Engineering',
    'Agricultural Engineering',
    'AI & Data Science',
    'Bio Technology',
    'Chemical Engineering',
    'Information Technology',
    'MBA'
  ];

  const navigationItems = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    {
      name: 'DEPARTMENTS',
      href: '/departments',
      hasDropdown: true,
      dropdownItems: departments.map(dept => ({
        name: dept,
        href: `/department/${dept.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`
      }))
    },
    { name: 'ACADEMICS', href: '/academics' },
    { name: 'PLACEMENT', href: '/placement' },
    { name: 'RESEARCH', href: '/research' },
    { name: 'CAMPUS LIFE', href: '/campus-life' },
    {
      name: 'MORE',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
        { name: 'Accreditations', href: '/accreditations' },
        { name: 'IQAC', href: '/iqac' },
        { name: 'COE', href: '/coe' },
        { name: 'Conferences', href: '/conferences' }
      ]
    }
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91-4362-294444</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@arunai.org</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Thiruvannamalai, Tamil Nadu</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
            </div>
            <div className="flex space-x-2">
              <button className="bg-orange-500 hover:bg-orange-600 px-3 py-1 rounded text-xs font-semibold transition-colors">
                Help Desk
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-xs font-semibold transition-colors">
                Arunai ERP
              </button>
              <button className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-xs font-semibold transition-colors">
                Admission
              </button>
              <button className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-xs font-semibold transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg backdrop-blur-md' 
          : 'bg-white shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <span className="text-blue-900 font-bold text-lg">AEC</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent">
                  ARUNAI
                </h1>
                <div className="text-sm text-gray-600 font-medium">
                  ENGINEERING COLLEGE
                </div>
                <div className="text-xs text-red-600 font-semibold">
                  AUTONOMOUS
                </div>
                <div className="text-xs text-gray-500">
                  Thiruvannamalai, Tamil Nadu
                </div>
              </div>
            </div>

            {/* Accreditation Badge */}
            <div className="hidden lg:flex items-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg">
                <div className="text-lg font-bold">GRADE A</div>
                <div className="text-xs">Accredited By NAAC</div>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-blue-900 focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hidden md:flex items-center justify-between h-14">
              <div className="flex space-x-8">
                {navigationItems.map((item, index) => (
                  <div key={index} className="relative group">
                    <button
                      className="flex items-center space-x-1 hover:text-yellow-300 transition-colors duration-200 py-4 text-sm font-medium"
                      onClick={() => item.hasDropdown && toggleDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                    </button>
                    
                    {item.hasDropdown && (
                      <div className={`absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl py-2 z-50 transform transition-all duration-200 ${
                        dropdowns[item.name] || false 
                          ? 'opacity-100 visible translate-y-0' 
                          : 'opacity-0 invisible -translate-y-2'
                      } group-hover:opacity-100 group-hover:visible group-hover:translate-y-0`}>
                        {item.dropdownItems?.map((dropdownItem, idx) => (
                          <a
                            key={idx}
                            href={dropdownItem.href}
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-900 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                          >
                            {dropdownItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-6 py-2 rounded-full font-semibold transition-colors duration-200 shadow-lg">
                  ADMISSION 2024
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className={`md:hidden bg-white border-t transition-all duration-300 ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-4 py-4 space-y-2">
            {navigationItems.map((item, index) => (
              <div key={index}>
                <button
                  className="flex items-center justify-between w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                  onClick={() => item.hasDropdown && toggleDropdown(`mobile-${item.name}`)}
                >
                  <span className="font-medium">{item.name}</span>
                  {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </button>
                
                {item.hasDropdown && dropdowns[`mobile-${item.name}`] && (
                  <div className="pl-6 space-y-1">
                    {item.dropdownItems?.map((dropdownItem, idx) => (
                      <a
                        key={idx}
                        href={dropdownItem.href}
                        className="block py-2 text-sm text-gray-600 hover:text-blue-900 transition-colors"
                      >
                        {dropdownItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <button className="w-full bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-3 rounded-lg font-semibold">
                ADMISSION 2024
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;