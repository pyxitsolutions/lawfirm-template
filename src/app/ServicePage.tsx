import { useParams, Link, useNavigate } from 'react-router';
import { Scale, Phone, ArrowLeft, CheckCircle, ArrowRight, MapPin, Mail } from 'lucide-react';
import { services } from './services-data';

export default function ServicePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">Service not found.</p>
        <Link to="/" className="text-blue-700 underline">Back to Home</Link>
      </div>
    );
  }

  const Icon = service.icon;
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  function goToConsultation() {
    navigate('/');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/98 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-blue-900" strokeWidth={1.8} />
              <div>
                <div className="font-serif text-xl text-blue-900">Santos & Reyes Law Offices</div>
                <div className="text-xs text-blue-700 tracking-wide">Attorneys at Law</div>
              </div>
            </Link>
            <button
              onClick={goToConsultation}
              className="bg-blue-900 text-white px-6 py-2.5 hover:bg-blue-800 transition-all text-sm shadow-md flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Free Consultation
            </button>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-700 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/#services" className="hover:text-blue-700 transition-colors">Services</Link>
          <span>/</span>
          <span className="text-blue-900 font-medium">{service.title}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-950 py-20 mt-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors text-sm mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                <Icon className="w-10 h-10 text-white" strokeWidth={1.6} />
              </div>
              <div className="text-blue-300 font-medium mb-3 text-sm">Practice Area</div>
              <h1 className="font-serif text-5xl lg:text-6xl text-white mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-blue-100 text-lg leading-relaxed">{service.desc}</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-white font-semibold mb-2 text-lg">Kailangan ng tulong?</h3>
              <p className="text-blue-200 text-sm mb-6 leading-relaxed">
                Ang aming initial consultation ay libre. Kausapin ang aming experts ngayon at alamin kung paano namin matutulungan ang inyong kaso.
              </p>
              <button
                onClick={goToConsultation}
                className="w-full bg-white text-blue-900 py-4 rounded-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-3 font-semibold shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Book a Free Consultation
              </button>
              <p className="text-blue-400 text-xs text-center mt-3">Walang obligasyon · Confidential</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <div>
                <h2 className="font-serif text-3xl text-blue-950 mb-5">Overview</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{service.intro}</p>
              </div>

              {/* What we handle */}
              <div>
                <h2 className="font-serif text-3xl text-blue-950 mb-6">Ano ang Aming Hawak</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.handles.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-blue-50 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-800 text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why choose us */}
              <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-2xl p-8">
                <h2 className="font-serif text-2xl text-white mb-4">Bakit Kami?</h2>
                <p className="text-blue-100 leading-relaxed">{service.whyUs}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-semibold text-blue-950 mb-3">Libre ang Unang Consultation</h3>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                  Makipag-usap sa aming experienced na attorneys ngayon. Confidential at walang bayad ang unang pagkikita.
                </p>
                <button
                  onClick={goToConsultation}
                  className="w-full bg-blue-900 text-white py-3 rounded-xl hover:bg-blue-800 transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Book a Consultation
                </button>
              </div>

              {/* Contact Info */}
              <div className="border border-gray-200 rounded-2xl p-6 space-y-4">
                <h3 className="font-semibold text-blue-950 mb-1">Contact Us</h3>
                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
                  <div className="text-gray-600">
                    <div>(02) 8123-4567</div>
                    <div>0917-123-4567 (Globe)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Mail className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">info@santosreyes.ph</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Unit 2503, Makati Prime Tower, Makati City</span>
                </div>
              </div>

              {/* Other Services */}
              <div className="border border-gray-200 rounded-2xl p-6">
                <h3 className="font-semibold text-blue-950 mb-4">Other Services</h3>
                <ul className="space-y-3">
                  {otherServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-blue-700 transition-colors group"
                      >
                        <span>{s.title}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/"
                      className="text-sm text-blue-700 hover:underline font-medium"
                    >
                      View all services →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl text-blue-950 mb-4">Handa na ba kayong kumilos?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Huwag hayaang lumipas ang oras. Makipag-ugnayan sa amin ngayon para sa libreng konsultasyon.
          </p>
          <button
            onClick={goToConsultation}
            className="bg-blue-900 text-white px-10 py-4 rounded-xl hover:bg-blue-800 transition-all text-base font-medium shadow-lg inline-flex items-center gap-3"
          >
            <Phone className="w-5 h-5" />
            Book a Free Consultation Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-blue-300 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2026 Santos & Reyes Law Offices. All rights reserved.</p>
          <Link to="/" className="hover:text-white transition-colors">← Back to Home</Link>
        </div>
      </footer>
    </div>
  );
}
