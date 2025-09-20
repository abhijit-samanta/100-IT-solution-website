import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Cloud, 
  Smartphone, 
  Globe, 
  Search, 
  Brain, 
  Settings, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Palette,
  Blocks
} from 'lucide-react';
import heroImage from '../assets/hero-image.jpg';
import ContactModal from '../components/ui/ContactModal';

const Home = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [currentServiceSlide, setCurrentServiceSlide] = useState(0);
  const [currentTestimonialSlide, setCurrentTestimonialSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const services = [
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Enjoy our robust cloud solutions to scale, protect, and optimise your business processes! We provide cloud migration, maintenance, and optimization services that save expenses, increase flexibility, and guarantee that your data is secure and available from any location."
    },
    {
      icon: Search,
      title: "Digital Marketing",
      description: "Boost your online presence with our comprehensive digital marketing strategies. From SEO and social media to content marketing and PPC campaigns, we help your business reach the right audience and achieve measurable results."
    },
    {
      icon: Brain,
      title: "AI and ML Service",
      description: "Harness the power of artificial intelligence and machine learning to transform your business operations. Our expert team develops custom AI solutions that automate processes, predict trends, and provide intelligent insights."
    },
    {
      icon: Settings,
      title: "SAAS Application Service",
      description: "Build scalable Software-as-a-Service applications that grow with your business. Our experienced developers create robust, secure, and user-friendly SaaS platforms tailored to your specific industry needs."
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Create stunning, responsive websites that engage users and drive conversions. Our web development team uses the latest technologies and best practices to deliver fast, secure, and SEO-optimized websites."
    },
    {
      icon: Smartphone,
      title: "App Development",
      description: "Develop innovative mobile applications for iOS and Android platforms. From concept to deployment, we create user-centric mobile apps that provide exceptional user experiences and business value."
    },
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description: "Ensure your software products meet the highest quality standards with our comprehensive QA services. Our testing experts use automated and manual testing methodologies to deliver bug-free, reliable applications."
    },
    {
      icon: Palette,
      title: "UI/UX Design Service",
      description: "Create intuitive and engaging user experiences with our comprehensive UI/UX design services. Our design team crafts beautiful interfaces that enhance user satisfaction and drive business growth through thoughtful design solutions."
    },
    {
      icon: Blocks,
      title: "Blockchain Development",
      description: "Build secure and decentralized applications with our blockchain development expertise. We provide innovative blockchain solutions that ensure transparency, security, and efficiency for your business operations and digital transactions."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "CEO, InnovateTech",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=100&h=100&fit=crop&crop=face",
      content: "TechCorp transformed our business with their innovative cloud solutions. Their team's expertise and professionalism exceeded our expectations. We saw a 40% increase in efficiency within the first quarter.",
      rating: 5,
      company: "InnovateTech",
      gradientFrom: "from-blue-400",
      gradientTo: "to-cyan-400"
    },
    {
      name: "Michael Chen",
      position: "CTO, StartupFlow",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face", 
      content: "The mobile app they developed for us has been a game-changer. The user experience is exceptional, and the performance is outstanding. Our customer engagement increased by 250% after launch.",
      rating: 5,
      company: "StartupFlow",
      gradientFrom: "from-purple-400",
      gradientTo: "to-pink-400"
    },
    {
      name: "Emily Rodriguez",
      position: "Marketing Director, GrowthCo",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "Their digital marketing strategies helped us reach new markets and triple our online revenue. The team is responsive, creative, and delivers measurable results consistently.The team is responsive, creative,",
      rating: 5,
      company: "GrowthCo",
      gradientFrom: "from-emerald-400",
      gradientTo: "to-teal-400"
    }
  ];

  // Get cards per slide based on screen size
  const getCardsPerSlide = () => {
    return window.innerWidth >= 768 ? 3 : 1;
  };

  // Get total slides based on screen size
  const getTotalSlides = () => {
    return Math.ceil(services.length / getCardsPerSlide());
  };

  const nextServiceSlide = () => {
    const totalSlides = getTotalSlides();
    setCurrentServiceSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevServiceSlide = () => {
    const totalSlides = getTotalSlides();
    setCurrentServiceSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const nextTestimonial = () => {
    setCurrentTestimonialSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    // Check screen size on mount and resize
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      // Reset slide when screen size changes
      setCurrentServiceSlide(0);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    const serviceInterval = setInterval(nextServiceSlide, 5000);
    const testimonialInterval = setInterval(nextTestimonial, 4000);
    
    return () => {
      clearInterval(serviceInterval);
      clearInterval(testimonialInterval);
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden" style={{ backgroundColor: 'rgb(244,240,255)' }}>
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 transform transition-all duration-1000 ease-out">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Leading Software Development Company
              </div>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Transform Your Business with{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent animate-pulse">
                  Innovation
                </span>
              </h1>
              
              <p className="text-base md:text-lg text-gray-600 max-w-lg leading-relaxed">
                Nurture your business with our leading software and web development company. 
                Our team provides world-class solutions that drive growth and success in the digital landscape.
              </p>

              <div>
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 px-6 py-3 rounded-xl flex items-center font-medium"
                >
                  Book a Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative transform transition-all duration-1000 ease-out delay-300">
              <div className="relative">
                <img
                  src={heroImage}
                  alt="Professional software development team"
                  className="rounded-3xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-3xl"></div>
                
                {/* Floating cards */}
                <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg p-3 animate-bounce delay-1000">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-xs font-semibold">24/7 Support</span>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-3 animate-bounce delay-2000">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-xs font-semibold">5.0 Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
              Our Expertise
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Nurture your business with our leading software and web development company with the services. 
              Our team provides world-class solutions for various services.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentServiceSlide * 100}%)` }}
              >
                {Array.from({ length: getTotalSlides() }, (_, slideIndex) => {
                  const cardsPerSlide = getCardsPerSlide();
                  const startIndex = slideIndex * cardsPerSlide;
                  const endIndex = Math.min(startIndex + cardsPerSlide, services.length);
                  
                  return (
                    <div key={slideIndex} className="w-full flex-shrink-0">
                      <div className={`grid ${isMobile ? 'grid-cols-1' : 'md:grid-cols-3'} gap-8 px-4`}>
                        {services.slice(startIndex, endIndex).map((service, index) => {
                          const Icon = service.icon;
                          return (
                            <div key={startIndex + index} className="group hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-2xl bg-white rounded-2xl overflow-hidden">
                              <div className="p-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                  <Icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3">
                                  {service.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                  {service.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button
              onClick={prevServiceSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-white shadow-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextServiceSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-white shadow-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-12 space-x-3">
              {Array.from({ length: getTotalSlides() }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentServiceSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentServiceSlide 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modern Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-32 right-16 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-purple-700 font-medium text-sm mb-6">
              <Star className="w-4 h-4 mr-2 fill-current" />
              Client Success Stories
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Trusted by{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Innovators
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how we've helped businesses transform their digital presence and achieve remarkable growth
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="group relative"
              >
                {/* Main Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-white/50 relative overflow-hidden">
                  
                  {/* Gradient Background */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 -translate-y-16 translate-x-16`}></div>
                  
                  {/* Quote Icon */}
                  <div className="relative z-10">
                    <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Quote className="w-6 h-6 text-white" />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                      ))}
                      <span className="ml-2 text-gray-600 font-medium">5.0</span>
                    </div>

                    {/* Content */}
                    <blockquote className="text-gray-700 text-lg leading-relaxed mb-8 font-medium">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} rounded-full flex items-center justify-center`}>
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.position}</div>
                        <div className="text-sm font-medium text-gray-500">{testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className={`absolute -top-3 -right-3 w-24 h-24 bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} rounded-full opacity-20 group-hover:scale-125 transition-transform duration-500`}></div>
                <div className={`absolute -bottom-3 -left-3 w-16 h-16 bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} rounded-full opacity-10 group-hover:scale-110 transition-transform duration-700`}></div>
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/50">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">500+</div>
              <div className="text-gray-600 font-medium">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">1200+</div>
              <div className="text-gray-600 font-medium">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">99.9%</div>
              <div className="text-gray-600 font-medium">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">4.9★</div>
              <div className="text-gray-600 font-medium">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: 'rgb(244,240,255)' }}>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500 opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-purple-500 opacity-10 rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how our expert team can help you achieve your digital transformation goals.
          </p>
          
          <button 
            onClick={() => setIsContactModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 px-6 py-3 rounded-xl font-medium flex items-center mx-auto"
          >
            Get Started Today
            <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </section>

      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </>
  );
};

export default Home;
