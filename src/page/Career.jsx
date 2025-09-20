import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp, 
  ArrowRight,
  Building,
  Heart,
  Coffee,
  GraduationCap
} from 'lucide-react';
import RecruitmentModal from '../components/ui/RecruitmentModal';

const Career = () => {
  const [isRecruitmentModalOpen, setIsRecruitmentModalOpen] = useState(false);

  const jobOpenings = [
    {
      title: "Full Stack Developer",
      department: "Engineering",
      location: "New York, NY",
      type: "Full-time",
      experience: "3-5 years",
      description: "We're looking for a passionate full stack developer to join our engineering team and help build scalable web applications."
    },
    {
      title: "Frontend Developer",
      department: "Engineering", 
      location: "San Francisco, CA",
      type: "Full-time",
      experience: "2-4 years",
      description: "Join our frontend team to create beautiful, responsive user interfaces using React and modern web technologies."
    },
    {
      title: "Web Developer Intern",
      department: "Engineering",
      location: "Remote",
      type: "Internship",
      experience: "0-1 years",
      description: "Perfect opportunity for students or new graduates to gain hands-on experience in web development with mentorship from senior developers."
    },
    {
      title: "App Developer Intern",
      department: "Mobile",
      location: "Austin, TX",
      type: "Internship", 
      experience: "0-1 years",
      description: "Learn mobile app development for iOS and Android platforms while working on real projects with our experienced mobile team."
    },
    {
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Seattle, WA",
      type: "Full-time",
      experience: "4-6 years",
      description: "Help us build and maintain scalable cloud infrastructure while implementing CI/CD pipelines and automation tools."
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "Los Angeles, CA",
      type: "Full-time",
      experience: "3-5 years",
      description: "Create intuitive and engaging user experiences for our web and mobile applications with a focus on user-centered design."
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, dental, vision, and mental wellness support."
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Professional development opportunities, training programs, and clear career progression paths."
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description: "Flexible working hours, remote work options, and generous paid time off policies."
    },
    {
      icon: GraduationCap,
      title: "Learning & Development",
      description: "Annual learning budget, conference attendance, and access to online learning platforms."
    }
  ];

  const culture = [
    {
      title: "Innovation First",
      description: "We encourage creative thinking and provide the resources to turn innovative ideas into reality."
    },
    {
      title: "Collaborative Environment",
      description: "Work with talented professionals in a supportive, team-oriented atmosphere."
    },
    {
      title: "Diversity & Inclusion",
      description: "We celebrate diversity and create an inclusive workplace where everyone can thrive."
    },
    {
      title: "Global Impact",
      description: "Work on projects that serve millions of users worldwide and make a real difference."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: 'rgb(244,240,255)' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-32 h-32 sm:w-72 sm:h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-32 h-32 sm:w-72 sm:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 sm:space-y-6">
            <div className="inline-block px-3 sm:px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium">
              Join Our Team
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900 px-2">
              Build Your Career with{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                Innovation
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
              Join a world-class team of talented professionals who are passionate about technology 
              and committed to creating solutions that make a difference.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => setIsRecruitmentModalOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium flex items-center mx-auto text-sm sm:text-base"
              >
                Apply Now
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Our Culture</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              Discover what makes TechCorp an exceptional place to work and grow your career.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {culture.map((item, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 text-center p-4 sm:p-6 border border-gray-100">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Why Work With Us</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              We invest in our people because we believe great employees create great products.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center space-y-3 sm:space-y-4 group">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed px-2">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Current Openings</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              Explore exciting career opportunities and find the perfect role for your skills and interests.
            </p>
          </div>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
            {jobOpenings.map((job, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                        {job.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {job.description}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium flex-shrink-0">
                      {job.department}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-gray-600 truncate">{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-gray-600">{job.type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-gray-600">{job.experience}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Building className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-gray-600">{job.department}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setIsRecruitmentModalOpen(true)}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center text-sm sm:text-base"
                    >
                      View Details & Apply
                      <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: 'rgb(244,240,255)' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 sm:top-10 left-5 sm:left-10 w-20 h-20 sm:w-40 sm:h-40 bg-blue-500 rounded-full animate-pulse"></div>
          <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-10 w-30 h-30 sm:w-60 sm:h-60 bg-purple-500 rounded-full animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-900">
            Don't See the Right Role?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
            We're always looking for talented individuals who share our passion for innovation. 
            Send us your resume and let's explore opportunities together.
          </p>
          <button 
            onClick={() => setIsRecruitmentModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium flex items-center mx-auto text-sm sm:text-base"
          >
            Submit Your Application
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </section>

      <RecruitmentModal 
        isOpen={isRecruitmentModalOpen} 
        onClose={() => setIsRecruitmentModalOpen(false)} 
      />
    </div>
  );
};

export default Career;
