import { useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { LoginModal } from './components/LoginModal'
import { UserProfile } from './components/UserProfile'
import BookingCalendar from './components/BookingCalendar'
import BookingSuccessModal from './components/BookingSuccessModal'
import ScrollToTopButton from './components/ScrollToTopButton'

interface BookingData {
  id: string
  userId: string
  userName: string
  date: string
  timeSlot: string
  courtNumber: number
  duration: number
  price: number
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
}

function App() {
  const { user } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isBookingSuccessModalOpen, setIsBookingSuccessModalOpen] = useState(false)
  const [completedBooking, setCompletedBooking] = useState<BookingData | null>(null)

  useEffect(() => {
    // Component initialization
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBookingComplete = (booking: BookingData) => {
    setCompletedBooking(booking)
    setIsBookingSuccessModalOpen(true)
  }

  const features = [
    {
      icon: '🎯',
      title: 'Smart Court Management',
      description: 'AI-powered scheduling system that optimizes court availability and reduces booking conflicts by 95%.',
      highlight: 'Enterprise-grade'
    },
    {
      icon: '⚡',
      title: 'Instant Confirmations',
      description: 'Real-time booking confirmations with SMS and email notifications. Average confirmation time: 0.3 seconds.',
      highlight: 'Lightning-fast'
    },
    {
      icon: '📱',
      title: 'Mobile-First Design',
      description: 'Responsive platform optimized for all devices. 85% of our bookings happen on mobile.',
      highlight: 'Award-winning UX'
    },
    {
      icon: '�',
      title: 'Secure Payments',
      description: 'Bank-grade security with PCI DSS compliance. Multiple payment methods including Apple Pay and Google Pay.',
      highlight: 'Bank-grade security'
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Comprehensive booking analytics and performance insights for facility managers and players.',
      highlight: 'Data-driven insights'
    },
    {
      icon: '🏆',
      title: 'Tournament Integration',
      description: 'Seamlessly organize and manage tournaments with automated bracket generation and scoring.',
      highlight: 'Professional tournaments'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Club Manager, Elite Sports Complex',
      content: 'PickleBook transformed our operations. Booking efficiency increased by 200% and customer satisfaction scores are at an all-time high.',
      avatar: '👩‍💼',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Professional Player',
      content: 'The best booking platform I\'ve used. The mobile app is incredibly smooth and the court quality information helps me choose the perfect venue.',
      avatar: '🏆',
      rating: 5
    },
    {
      name: 'Jennifer Chen',
      role: 'Facility Director',
      content: 'Revenue increased by 35% within 3 months of implementing PickleBook. The analytics dashboard is phenomenal.',
      avatar: '📈',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-700">
      {/* Professional Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-96 h-96 bg-sky-400 opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-bounce" style={{animationDuration: '8s'}}></div>
        <div className="absolute -bottom-8 -left-4 w-96 h-96 bg-blue-400 opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400 opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-ping" style={{animationDelay: '4s', animationDuration: '6s'}}></div>
      </div>

      {/* Professional Navigation Header */}
      <header className="relative z-50 px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-3 hover:scale-105 transition-transform duration-300"
          >
            <div className="w-10 h-10 bg-linear-to-r from-sky-500 to-blue-500 rounded-xl shadow-lg flex items-center justify-center animate-pulse">
              <span className="text-white font-bold text-lg">🏓</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-white">PickleBook</span>
              <div className="text-xs text-white/60 font-medium">PROFESSIONAL</div>
            </div>
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('booking')} className="text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all">Book Now</button>
            <button onClick={() => scrollToSection('features')} className="text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all">Features</button>
            <button onClick={() => scrollToSection('pricing')} className="text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all">Pricing</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all">Contact</button>
            <div className="flex items-center space-x-4 ml-8">
              {user ? (
                <UserProfile />
              ) : (
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium px-6 py-2 rounded-lg transition-all hover:transform hover:-translate-y-1"
                >
                  Sign In
                </button>
              )}
              <button 
                onClick={() => scrollToSection('booking')}
                className="btn-primary"
              >
                {user ? 'Book Now' : 'Get Started'}
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg"
          >
            ☰
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl mt-2 mx-6 rounded-2xl p-6">
            <div className="space-y-4">
              <button onClick={() => scrollToSection('booking')} className="block text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all w-full text-left">Book Now</button>
              <button onClick={() => scrollToSection('features')} className="block text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all w-full text-left">Features</button>
              <button onClick={() => scrollToSection('pricing')} className="block text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all w-full text-left">Pricing</button>
              <button onClick={() => scrollToSection('testimonials')} className="block text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all w-full text-left">Reviews</button>
              <button onClick={() => scrollToSection('contact')} className="block text-white/80 hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-sky-500/20 transition-all w-full text-left">Contact</button>
              <div className="pt-4 space-y-3">
                {user ? (
                  <div className="text-center text-white/80 text-sm">
                    Welcome, {user.displayName}!
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsLoginModalOpen(true)}
                    className="btn-secondary w-full text-sm"
                  >
                    Sign In
                  </button>
                )}
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="btn-primary w-full text-sm"
                >
                  {user ? 'Book Now' : 'Get Started'}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Booking Section - Primary Focus */}
      <main className="relative z-10 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section - Compact */}
          <div className="text-center py-12 lg:py-16">
            <div className="animate-fade-in-up">
              <div className="glass inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-white/90 mb-6">
                <span className="status-dot status-available"></span>
                {user ? `Welcome back, ${user.displayName?.split(' ')[0]}!` : 'Professional Court Booking'}
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              {user ? 'Book Your Court' : 'Sign In to Book Courts'}
            </h1>
            
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              {user 
                ? 'Choose your preferred date, time, and court. Real-time availability with dynamic pricing.'
                : 'Professional pickleball court management system with instant booking confirmations.'
              }
            </p>
          </div>

          {/* Booking Calendar - Main Feature */}
          <section id="booking" className="mb-24">
            <div className="max-w-5xl mx-auto">
              <BookingCalendar 
                onBookingComplete={handleBookingComplete} 
                onSignInClick={() => setIsLoginModalOpen(true)}
              />
            </div>
          </section>

          {/* Features Section */}
          <section id="features" className="mb-24">
            <div className="text-center mb-16">
              <h2 className="heading-lg text-white mb-6">Enterprise-Grade Features</h2>
              <p className="text-professional max-w-3xl mx-auto">
                Built for scale with enterprise security, advanced analytics, and seamless integrations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="feature-card group"
                >
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-linear-to-r from-purple-500/20 to-blue-500/20 rounded-full text-xs font-medium text-purple-200 mb-3">
                      {feature.highlight}
                    </span>
                    <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="mb-24">
            <div className="text-center mb-16">
              <h2 className="heading-lg text-white mb-6">Trusted by Industry Leaders</h2>
              <p className="text-professional max-w-2xl mx-auto">
                Join hundreds of facilities that have transformed their operations with PickleBook.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="glass-card p-8 text-center">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-white/90 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div className="text-left">
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-white/70">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Partner Logos */}
          <section className="mb-24">
            <div className="text-center mb-12">
              <h3 className="text-white/70 font-medium mb-8">Trusted by Leading Organizations</h3>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
                <div className="text-2xl font-bold text-white">🏢 Elite Sports</div>
                <div className="text-2xl font-bold text-white">🏆 ProCourt Systems</div>
                <div className="text-2xl font-bold text-white">⚡ SportsTech Inc</div>
                <div className="text-2xl font-bold text-white">🎯 CourtMaster Pro</div>
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="pricing" className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-6">Choose Your Plan</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Flexible pricing designed to scale with your facility's needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Starter Plan */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
                  <div className="text-4xl font-bold text-sky-400 mb-2">$29<span className="text-lg font-normal text-white/70">/month</span></div>
                  <p className="text-white/70">Perfect for small facilities</p>
                </div>
                <ul className="space-y-4 mb-8 text-left">
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Up to 5 courts
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Basic booking system
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Email notifications
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Mobile app access
                  </li>
                </ul>
                <button className="btn-secondary w-full">Get Started</button>
              </div>

              {/* Professional Plan */}
              <div className="bg-linear-to-b from-sky-500/20 to-blue-500/20 backdrop-blur-xl border border-sky-400/30 rounded-2xl p-8 text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-sky-400 text-slate-900 px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
                <div className="mb-8 mt-4">
                  <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                  <div className="text-4xl font-bold text-sky-400 mb-2">$89<span className="text-lg font-normal text-white/70">/month</span></div>
                  <p className="text-white/70">Best for growing facilities</p>
                </div>
                <ul className="space-y-4 mb-8 text-left">
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Up to 20 courts
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Advanced analytics
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    SMS + Email notifications
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Tournament management
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Priority support
                  </li>
                </ul>
                <button className="btn-primary w-full">Choose Professional</button>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                  <div className="text-4xl font-bold text-sky-400 mb-2">$199<span className="text-lg font-normal text-white/70">/month</span></div>
                  <p className="text-white/70">For large operations</p>
                </div>
                <ul className="space-y-4 mb-8 text-left">
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Unlimited courts
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Custom integrations
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    White-label solution
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    Dedicated support
                  </li>
                  <li className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    SLA guarantee
                  </li>
                </ul>
                <button className="btn-secondary w-full">Contact Sales</button>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-6">Get in Touch</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Ready to transform your facility? Contact our team for a personalized demo
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center mr-4">
                      <span className="text-sky-400 text-xl">📧</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Email Us</h3>
                      <p className="text-white/70">sales@picklebook.com</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center mr-4">
                      <span className="text-sky-400 text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Call Us</h3>
                      <p className="text-white/70">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center mr-4">
                      <span className="text-sky-400 text-xl">💬</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Live Chat</h3>
                      <p className="text-white/70">Available 9 AM - 6 PM PST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="form-input"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="form-input"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="form-input w-full"
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="form-input w-full"
                  />
                  <textarea
                    placeholder="Tell us about your facility and needs..."
                    rows={4}
                    className="form-input w-full resize-none"
                  ></textarea>
                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Professional Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-linear-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🏓</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-white">PickleBook</span>
                  <div className="text-xs text-white/60 font-medium">PROFESSIONAL</div>
                </div>
              </div>
              <p className="text-white/70 mb-4 leading-relaxed">
                The world's most advanced pickleball court management platform.
              </p>
              <div className="flex space-x-4">
                <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white hover:glass-strong transition-all">
                  📘
                </button>
                <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white hover:glass-strong transition-all">
                  🐦
                </button>
                <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white hover:glass-strong transition-all">
                  📸
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Newsletter</h4>
              <p className="text-white/70 mb-4">Get the latest updates and features.</p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="form-input w-full"
                />
                <button className="btn-primary w-full text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              © 2026 PickleBook Professional. All rights reserved.
            </p>
            <div className="flex space-x-6 text-white/60 text-sm mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Login Modal */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      
      {/* Booking Success Modal */}
      <BookingSuccessModal 
        isOpen={isBookingSuccessModalOpen} 
        onClose={() => setIsBookingSuccessModalOpen(false)} 
        booking={completedBooking} 
      />
      
      {/* Scroll to Top Button */}
      <ScrollToTopButton />
    </div>
  )
}

export default App
