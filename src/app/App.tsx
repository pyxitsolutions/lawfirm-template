import { useState } from 'react';
import { Link } from 'react-router';
import { Scale, Award, Shield, Briefcase, Phone, Mail, MapPin, ArrowRight, Sparkles, Menu, X, Star, ChevronDown, Users, Clock, Trophy, CheckCircle } from 'lucide-react';
import { services } from './services-data';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const testimonials = [
    {
      name: "Maria Concepcion R.",
      case: "Annulment Case",
      rating: 5,
      text: "Sobrang helpful ng Santos & Reyes Law Offices! Ang kaso ko na annulment na akala ko ay imposible ay natapos na in less than 2 years. Professional, maasahan, at lagi silang available para sagutin ang aking mga katanungan. Highly recommended!",
    },
    {
      name: "Eduardo Santos Jr.",
      case: "Labor Dispute",
      rating: 5,
      text: "Illegally dismissed ako ng aking employer. Ang team ng Santos & Reyes ay nag-handle ng aking case sa NLRC at nanalo kami! Hindi lang basta abogado ang nakita ko sa kanila — nakita ko ang tunay na pakikipaglaban para sa aking karapatan.",
    },
    {
      name: "Ang Tian Kee Corporation",
      case: "Corporate Law",
      rating: 5,
      text: "We've been working with Santos & Reyes for our corporate legal needs for 5 years now. Their expertise in business law and their responsive service makes them our go-to law firm. Atty. Reyes is exceptional in handling complex corporate matters.",
    },
    {
      name: "Ligaya Fernandez",
      case: "Real Estate Dispute",
      rating: 5,
      text: "Nalutas nila ang aming property dispute na nagtagal ng maraming taon. Ang kanilang kaalaman sa real estate law ay kahanga-hanga. Transparent sila sa lahat ng proseso at laging updated kami sa status ng aming kaso.",
    },
  ];

  const faqs = [
    {
      question: "Magkano ang consultation fee?",
      answer: "Ang aming initial consultation ay LIBRE. Walang bayad ang unang pagkikita para mapag-usapan ang inyong legal na concern. Pagkatapos ng consultation, magbibigay kami ng transparent na breakdown ng fees.",
    },
    {
      question: "Gaano katagal ang isang legal case?",
      answer: "Depende ito sa uri ng kaso. Ang simpleng cases ay maaaring matapos sa ilang buwan, habang ang complex litigation ay maaaring tumagal ng ilang taon. Bibigyan namin kayo ng realistic na timeline pagkatapos ng aming initial assessment.",
    },
    {
      question: "Ano ang mga dokumento na kailangan para sa annulment?",
      answer: "Para sa annulment, kailangan ang: marriage certificate, birth certificates ng mga anak (kung mayroon), valid IDs ng magkabilang partido, at anumang supporting documents na nagpapatunay ng grounds for annulment. Makakatulong ang aming team sa pagkolekta ng lahat ng kinakailangang dokumento.",
    },
    {
      question: "Pwede ba kayong kumatawan sa lahat ng courts sa Pilipinas?",
      answer: "Oo, ang aming mga abogado ay licensed na kumatawan sa lahat ng courts sa buong Pilipinas — mula sa Municipal Trial Courts hanggang sa Supreme Court. Mayroon kaming mga kasosyo sa iba't ibang rehiyon para sa mga kaso sa labas ng Metro Manila.",
    },
    {
      question: "Paano ang payment terms para sa legal fees?",
      answer: "Nag-aalok kami ng flexible payment options. Depende sa uri ng kaso, maaaring mag-arrange ng installment payments. Para sa ibang cases, pwedeng contingency basis (bayad lang kapag nanalo). Lahat ng fee arrangements ay nakalagay sa aming engagement letter para sa transparency.",
    },
    {
      question: "Ano ang dapat kong gawin kung may warrant of arrest sa akin?",
      answer: "Huwag mag-panic. Makipag-ugnayan sa amin AGAD. Mayroon kaming 24/7 emergency line para sa criminal cases. Ang aming team ay kaagad na mag-aasess ng sitwasyon, mag-aayos ng bail kung applicable, at magbibigay ng legal guidance sa bawat hakbang.",
    },
  ];

  return (
    <div className="size-full overflow-auto bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/98 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-4">
              <Scale className="w-9 h-9 text-blue-900" strokeWidth={1.8} />
              <div>
                <div className="font-serif text-2xl text-blue-900">Santos & Reyes Law Offices</div>
                <div className="text-xs text-blue-700 tracking-wide">Attorneys at Law</div>
              </div>
            </div>
            <div className="hidden lg:flex gap-10 text-sm">
              <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-900 transition-colors">Services</a>
              <a href="#about" className="text-gray-700 hover:text-blue-900 transition-colors">About Us</a>
              <a href="#lawyers" className="text-gray-700 hover:text-blue-900 transition-colors">Our Lawyers</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-900 transition-colors">Testimonials</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollTo('contact')}
                className="hidden lg:block bg-blue-900 text-white px-8 py-3 hover:bg-blue-800 transition-all text-sm shadow-md"
              >
                Free Consultation
              </button>
              <button
                className="lg:hidden p-2 text-blue-900"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-1 shadow-lg">
            {[
              { href: '#home', label: 'Home' },
              { href: '#services', label: 'Services' },
              { href: '#about', label: 'About Us' },
              { href: '#lawyers', label: 'Our Lawyers' },
              { href: '#testimonials', label: 'Testimonials' },
              { href: '#contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-gray-700 hover:text-blue-900 py-3 border-b border-gray-100 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); scrollTo('contact'); }}
              className="w-full bg-blue-900 text-white px-8 py-3 hover:bg-blue-800 transition-all text-sm mt-4"
            >
              Free Consultation
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-blue-50 to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-6 bg-blue-100 px-4 py-2 rounded-full">
                <span className="text-blue-900 text-sm font-medium">Established since 1995</span>
              </div>

              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-blue-950 mb-6 leading-tight">
                Your Trusted<br />
                Legal Partner<br />
                <span className="text-blue-700">sa Pilipinas</span>
              </h1>

              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Providing quality legal services sa mga Pilipino for over 25 years. We're here para ipagtanggol ang inyong rights at protektahan ang inyong interests.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => scrollTo('contact')}
                  className="group bg-blue-900 text-white px-8 py-4 rounded-lg hover:bg-blue-800 transition-all flex items-center gap-3 shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>Free Consultation</span>
                </button>
                <button
                  onClick={() => scrollTo('services')}
                  className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-lg hover:bg-blue-900 hover:text-white transition-all"
                >
                  View Our Services
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-4xl font-serif text-blue-900 mb-1">3,000+</div>
                  <div className="text-gray-600 text-sm">Happy Clients</div>
                </div>
                <div>
                  <div className="text-4xl font-serif text-blue-900 mb-1">25+</div>
                  <div className="text-gray-600 text-sm">Years of Service</div>
                </div>
                <div>
                  <div className="text-4xl font-serif text-blue-900 mb-1">95%</div>
                  <div className="text-gray-600 text-sm">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-200 to-blue-100 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1758518730384-be3d205838e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3ODAxOTk4MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Legal consultation"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Award className="w-8 h-8 text-green-700" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">IBP Accredited</div>
                    <div className="font-semibold text-gray-900">Since 1995</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Banner */}
      <section className="py-16 bg-blue-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">Why Choose Santos & Reyes?</h2>
            <p className="text-blue-300 text-lg">Proven excellence sa bawat kaso</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, value: "3,000+", label: "Clients Served" },
              { icon: Trophy, value: "95%", label: "Success Rate" },
              { icon: Clock, value: "25+", label: "Years Experience" },
              { icon: Award, value: "50+", label: "Awards & Recognition" },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <div className="bg-blue-800 p-4 rounded-full">
                  <stat.icon className="w-8 h-8 text-blue-200" />
                </div>
                <div className="text-4xl font-serif text-white">{stat.value}</div>
                <div className="text-blue-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-700 font-medium mb-3 block">Our Services</span>
            <h2 className="font-serif text-4xl md:text-5xl text-blue-950 mb-4">Practice Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Comprehensive legal services para sa lahat ng inyong legal needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-blue-100">
                <div className="bg-blue-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-semibold text-blue-950 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">{service.desc}</p>
                <Link
                  to={`/services/${service.slug}`}
                  className="flex items-center gap-2 text-blue-700 font-medium text-sm group-hover:gap-4 transition-all"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-blue-200 rounded-full opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1571055931484-22dce9d6c510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXclMjBvZmZpY2UlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc4MDE5OTgyMXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Law office"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>

            <div>
              <span className="text-blue-700 font-medium mb-3 block">About Us</span>
              <h2 className="font-serif text-4xl md:text-5xl text-blue-950 mb-6 leading-tight">
                Dedicated to Serving Filipinos
              </h2>

              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Since 1995, Santos & Reyes Law Offices has been a trusted legal partner ng thousands of Filipinos sa kanilang legal needs.
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                We're known for our dedication, integrity, at genuine care para sa bawat client. Hindi lang kami lawyers - we're your partners in navigating the law at defending your rights.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Shield, title: "Reliable Service", desc: "Professional and careful handling ng bawat case" },
                  { icon: Award, title: "Proven Track Record", desc: "Over 3,000 successful cases and satisfied clients" },
                  { icon: Sparkles, title: "Affordable Rates", desc: "Flexible payment terms at free initial consultation" }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="bg-blue-900 p-3 rounded-lg flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-950 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lawyers Section */}
      <section id="lawyers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-700 font-medium mb-3 block">Our Team</span>
            <h2 className="font-serif text-4xl md:text-5xl text-blue-950 mb-4">Meet Our Lawyers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Experienced attorneys na ready to fight for your rights
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "Atty. Maria Victoria Santos", title: "Senior Partner", specialty: "Civil & Criminal Litigation", school: "UP College of Law, Cum Laude", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODAyMDAxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
              { name: "Atty. Roberto Reyes", title: "Senior Partner", specialty: "Corporate & Business Law", school: "Ateneo Law School", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODAyMDAxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
              { name: "Atty. Jose Miguel Cruz", title: "Associate Partner", specialty: "Family Law & Labor", school: "San Beda College of Law", image: "https://images.unsplash.com/photo-1676989880361-091e12efc056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODAyMDAxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080" }
            ].map((lawyer, index) => (
              <div key={index} className="group bg-gradient-to-b from-white to-blue-50 rounded-2xl overflow-hidden border border-blue-100 hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={lawyer.image}
                    alt={lawyer.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-blue-900 text-white px-4 py-2 rounded-full text-xs font-medium">
                    IBP Member
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-blue-700 text-sm font-medium mb-2">{lawyer.title}</div>
                  <h3 className="text-xl font-semibold text-blue-950 mb-2">{lawyer.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{lawyer.specialty}</p>
                  <p className="text-gray-500 text-xs mb-4">{lawyer.school}</p>
                  <button
                    onClick={() => scrollTo('contact')}
                    className="flex items-center gap-2 text-blue-700 font-medium text-sm group-hover:gap-4 transition-all"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-700 font-medium mb-3 block">Client Reviews</span>
            <h2 className="font-serif text-4xl md:text-5xl text-blue-950 mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Tunay na kwento mula sa aming mga naging kliyente
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-blue-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-blue-950">{testimonial.name}</div>
                    <div className="text-blue-700 text-sm">{testimonial.case}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-700 font-medium mb-3 block">FAQ</span>
            <h2 className="font-serif text-4xl md:text-5xl text-blue-950 mb-4">Mga Madalas na Tanong</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Sagot sa mga karaniwang katanungan tungkol sa aming serbisyo
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-blue-100 rounded-2xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-blue-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold text-blue-950 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-700 flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 border-t border-blue-50">
                    <p className="pt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 to-blue-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="text-white">
              <span className="text-blue-300 font-medium mb-3 block">Get in Touch</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
                Start Your Free<br />Consultation Today
              </h2>

              <p className="text-blue-100 text-lg mb-12 leading-relaxed">
                First consultation is FREE! Let's discuss your legal concerns without any obligation.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="bg-blue-800 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-200" />
                  </div>
                  <div>
                    <div className="text-blue-300 text-sm font-medium mb-1">Office Address</div>
                    <p className="text-white">
                      Unit 2503, Makati Prime Tower<br />
                      Ayala Avenue corner Paseo de Roxas<br />
                      Makati City, Metro Manila 1226
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-800 p-3 rounded-lg flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-200" />
                  </div>
                  <div>
                    <div className="text-blue-300 text-sm font-medium mb-1">Phone Numbers</div>
                    <p className="text-white">
                      (02) 8123-4567<br />
                      0917-123-4567 (Globe)<br />
                      0998-765-4321 (Smart)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-800 p-3 rounded-lg flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-200" />
                  </div>
                  <div>
                    <div className="text-blue-300 text-sm font-medium mb-1">Email</div>
                    <p className="text-white">info@santosreyes.ph</p>
                  </div>
                </div>

                <div className="bg-blue-800/50 p-6 rounded-xl">
                  <h4 className="text-white font-semibold mb-3">Office Hours</h4>
                  <p className="text-blue-100 text-sm">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 2:00 PM<br />
                    Sunday & Holidays: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-2xl">
              {formSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div className="bg-green-100 p-5 rounded-full mb-6">
                    <CheckCircle className="w-14 h-14 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-blue-950 mb-3">Message Sent!</h3>
                  <p className="text-gray-600 mb-2">Salamat sa inyong mensahe.</p>
                  <p className="text-gray-600 mb-8">Makikipag-ugnayan kami sa inyo within 24 hours.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-blue-700 font-medium text-sm underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-semibold text-blue-950 mb-2">Send Us a Message</h3>
                  <p className="text-gray-600 mb-8 text-sm">Fill out the form and we'll respond within 24 hours</p>

                  <form
                    className="space-y-5"
                    onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 text-sm mb-2">First Name</label>
                        <input
                          type="text"
                          required
                          className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors"
                          placeholder="Juan"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 text-sm mb-2">Last Name</label>
                        <input
                          type="text"
                          required
                          className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors"
                          placeholder="Dela Cruz"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 text-sm mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors"
                        placeholder="juan@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 text-sm mb-2">Contact Number</label>
                      <input
                        type="tel"
                        required
                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors"
                        placeholder="0917-123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 text-sm mb-2">Type of Service</label>
                      <select className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors">
                        <option>Civil Litigation</option>
                        <option>Corporate & Business</option>
                        <option>Family Law</option>
                        <option>Labor & Employment</option>
                        <option>Real Estate</option>
                        <option>Criminal Defense</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 text-sm mb-2">Message</label>
                      <textarea
                        rows={4}
                        required
                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-700 transition-colors resize-none"
                        placeholder="Tell us about your legal concern..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full bg-blue-900 text-white py-4 rounded-lg hover:bg-blue-800 transition-all flex items-center justify-center gap-3 shadow-lg"
                    >
                      <span className="font-medium">Send Message</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <p className="text-gray-500 text-xs text-center">
                      All information is confidential and protected by attorney-client privilege
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Google Maps */}
          <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl border border-blue-800">
            <iframe
              src="https://www.google.com/maps?q=Ayala+Avenue+corner+Paseo+de+Roxas+Makati+City+Philippines&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Santos & Reyes Law Offices Location"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-blue-200 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 mb-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-6">
                <Scale className="w-9 h-9 text-blue-400" strokeWidth={1.8} />
                <div>
                  <div className="font-serif text-xl text-white">Santos & Reyes Law Offices</div>
                  <div className="text-xs text-blue-400">Attorneys at Law</div>
                </div>
              </div>
              <p className="text-blue-300 leading-relaxed mb-6 text-sm">
                Established in 1995, we've been a trusted legal partner ng thousands of Filipinos nationwide.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <span className="text-sm">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <span className="text-sm">tw</span>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <span className="text-sm">in</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">Civil Litigation</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Corporate Law</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Family Law</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Labor Cases</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Real Estate</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Criminal Defense</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#lawyers" className="hover:text-white transition-colors">Our Team</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-white font-semibold mb-4 text-sm">Get Updates</h4>
              <p className="text-sm mb-4">Subscribe for legal tips and updates</p>
              {newsletterSubmitted ? (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <CheckCircle className="w-5 h-5" />
                  <span>Subscribed! Salamat.</span>
                </div>
              ) : (
                <form
                  className="flex gap-2 mb-4"
                  onSubmit={(e) => { e.preventDefault(); setNewsletterSubmitted(true); }}
                >
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    className="flex-1 bg-blue-900 border border-blue-800 rounded-lg px-4 py-2 text-white text-sm placeholder:text-blue-400 focus:outline-none focus:border-blue-600 transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              )}
              <p className="text-xs text-blue-400">Your privacy is protected</p>
            </div>
          </div>

          <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-blue-300">&copy; 2026 Santos & Reyes Law Offices. All rights reserved. IBP Member.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
