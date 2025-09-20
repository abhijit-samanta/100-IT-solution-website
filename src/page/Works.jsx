import React, { useState } from 'react';
import { 
  Globe, 
  Smartphone, 
  Cloud, 
  Search, 
  Brain, 
  Settings, 
  ShieldCheck,
  ExternalLink,
  Filter,
  Eye
} from 'lucide-react';

const Works = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const serviceFilters = [
    { name: 'All', icon: Filter },
    { name: 'Web Development', icon: Globe },
    { name: 'App Development', icon: Smartphone },
    { name: 'Cloud Solutions', icon: Cloud },
    { name: 'Digital Marketing', icon: Search },
    { name: 'AI & ML', icon: Brain },
    { name: 'SAAS', icon: Settings },
    { name: 'Quality Assurance', icon: ShieldCheck }
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      client: "RetailCorp",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      description: "Modern, responsive e-commerce platform with advanced inventory management and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      results: "300% increase in online sales, 50% reduction in cart abandonment",
      link: "#"
    },
    {
      title: "Mobile Banking App",
      category: "App Development", 
      client: "FinanceBank",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      description: "Secure mobile banking application with biometric authentication and real-time transaction monitoring.",
      technologies: ["React Native", "Node.js", "PostgreSQL", "AWS"],
      results: "2M+ active users, 4.8★ app store rating, 99.9% uptime",
      link: "#"
    },
    {
      title: "Cloud Migration Project",
      category: "Cloud Solutions",
      client: "TechStartup Inc",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
      description: "Complete infrastructure migration to AWS with auto-scaling and disaster recovery implementation.",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      results: "60% cost reduction, 99.99% availability, 5x faster deployment",
      link: "#"
    },
    {
      title: "SEO Campaign Success",
      category: "Digital Marketing",
      client: "LocalBusiness",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      description: "Comprehensive SEO and digital marketing campaign resulting in significant organic traffic growth.",
      technologies: ["Google Analytics", "SEMrush", "Google Ads", "Social Media"],
      results: "400% organic traffic increase, #1 ranking for target keywords",
      link: "#"
    },
    {
      title: "AI Chatbot Platform",
      category: "AI & ML",
      client: "CustomerCorp",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=300&fit=crop",
      description: "Intelligent chatbot with natural language processing for automated customer support.",
      technologies: ["Python", "TensorFlow", "OpenAI", "React", "Node.js"],
      results: "80% reduction in support tickets, 24/7 customer service, 95% accuracy",
      link: "#"
    },
    {
      title: "SaaS Analytics Dashboard",
      category: "SAAS",
      client: "DataDriven Ltd",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      description: "Comprehensive analytics platform with real-time data visualization and reporting capabilities.",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL", "Redis"],
      results: "10,000+ active subscribers, real-time data processing, intuitive UX",
      link: "#"
    },
    {
      title: "Healthcare App Testing",
      category: "Quality Assurance",
      client: "MedTech Solutions",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
      description: "Comprehensive QA testing for HIPAA-compliant healthcare application with rigorous security testing.",
      technologies: ["Selenium", "Jest", "Cypress", "JMeter", "OWASP ZAP"],
      results: "99.9% bug-free deployment, HIPAA compliance certification, zero security vulnerabilities",
      link: "#"
    },
    {
      title: "Logistics Web Portal",
      category: "Web Development",
      client: "ShipFast Logistics",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      description: "Real-time logistics tracking portal with advanced route optimization and fleet management.",
      technologies: ["Vue.js", "Express.js", "MySQL", "Google Maps API"],
      results: "40% improvement in delivery efficiency, real-time tracking for customers",
      link: "#"
    },
    {
      title: "Fitness Tracking App",
      category: "App Development",
      client: "FitLife Studio",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      description: "Cross-platform fitness app with workout tracking, social features, and AI-powered recommendations.",
      technologies: ["Flutter", "Firebase", "Node.js", "TensorFlow Lite"],
      results: "500K+ downloads, 4.7★ rating, 85% user retention rate",
      link: "#"
    }
  ];

  const filteredProjects = selectedFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedFilter);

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
              Our Portfolio
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900 px-2">
              Successful Projects{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                We've Delivered
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
              Explore our diverse portfolio of successful projects across different industries and technologies. 
              Each project showcases our commitment to excellence and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-6 sm:py-8 bg-gray-50 sticky top-0 z-40 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            {serviceFilters.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.name}
                  className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-all duration-300 text-xs sm:text-sm ${
                    selectedFilter === filter.name 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105' 
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                  onClick={() => setSelectedFilter(filter.name)}
                >
                  <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{filter.name}</span>
                  <span className="sm:hidden">{filter.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-40 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2 sm:px-3 py-1 bg-white bg-opacity-90 backdrop-blur-sm text-blue-800 rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                    <div className="text-xs sm:text-sm opacity-90">{project.client}</div>
                  </div>
                </div>
                
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-xs sm:text-sm mb-2 text-gray-900">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-xs sm:text-sm mb-2 text-gray-900">Key Results:</h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{project.results}</p>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <button 
                        onClick={() => window.open(project.link, '_blank')}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2 sm:py-2.5 rounded-lg font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center text-xs sm:text-sm"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">View Case Study</span>
                        <span className="sm:hidden">View</span>
                      </button>
                      <button 
                        onClick={() => window.open(project.link, '_blank')}
                        className="px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 flex items-center justify-center"
                      >
                        <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-base sm:text-lg text-gray-600">
                No projects found for the selected category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Project Success Metrics</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-2">
              Our track record speaks for itself - here are some key metrics from our completed projects.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center space-y-2">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1200+</div>
              <div className="text-xs sm:text-sm text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">99.9%</div>
              <div className="text-xs sm:text-sm text-gray-600">On-Time Delivery</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">500+</div>
              <div className="text-xs sm:text-sm text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">4.9/5</div>
              <div className="text-xs sm:text-sm text-gray-600">Client Satisfaction</div>
            </div>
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
            Ready to Start Your Project?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
            Let's create something amazing together. Contact us to discuss your project requirements and see how we can help bring your vision to life.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium flex items-center mx-auto text-sm sm:text-base">
            Start Your Project
            <ExternalLink className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Works;
