import { Users, Award, Zap, Heart, ArrowRight } from 'lucide-react'

const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '50,000+', icon: '😊' },
    { label: 'Products Sold', value: '200,000+', icon: '📦' },
    { label: 'Years of Experience', value: '10+', icon: '⭐' },
    { label: 'Team Members', value: '150+', icon: '👥' }
  ]

  const values = [
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We stay ahead of technology trends to bring you the latest and greatest products.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We provide exceptional support and service.',
      color: 'from-pink-400 to-red-500'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We only sell products that meet our high standards for performance and reliability.',
      color: 'from-blue-400 to-purple-500'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with customers, partners, and our team.',
      color: 'from-green-400 to-teal-500'
    }
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: '👩‍💼',
      bio: 'Tech entrepreneur with 15+ years in consumer electronics.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: '👨‍💻',
      bio: 'Former Apple engineer passionate about cutting-edge technology.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Customer Experience',
      image: '👩‍🎓',
      bio: 'Customer service expert dedicated to exceptional experiences.'
    },
    {
      name: 'David Kim',
      role: 'Head of Product',
      image: '👨‍🔬',
      bio: 'Product strategist with expertise in consumer technology trends.'
    }
  ]

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            data-aos="fade-up"
          >
            About TechStore
          </h1>
          <p 
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            We're passionate about bringing you the latest technology products at unbeatable prices. 
            Since 2014, we've been your trusted partner in the digital world.
          </p>
          <div 
            className="text-8xl mb-8"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            🚀
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  TechStore was founded in 2014 with a simple mission: make cutting-edge technology 
                  accessible to everyone. What started as a small online store has grown into one of 
                  the most trusted tech retailers.
                </p>
                <p>
                  We believe that great technology should enhance your life, not complicate it. 
                  That's why we carefully curate our product selection, ensuring every item meets 
                  our high standards for quality, innovation, and value.
                </p>
                <p>
                  Today, we serve over 50,000 happy customers worldwide, offering everything from 
                  the latest smartphones to powerful laptops and innovative accessories.
                </p>
              </div>
            </div>
            <div className="relative" data-aos="fade-left">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-9xl">
                💻
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl">
                📱
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <value.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind TechStore
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="text-center group"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="w-32 h-32 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience the Future?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of satisfied customers and discover your next favorite tech product.
            </p>
            <button className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 inline-flex items-center gap-2 group">
              <span>Start Shopping</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About