"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// Animated Language Text Component
function AnimatedLanguageText() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const languages = [
    { text: "सरकारी सेवाएं", lang: "Hindi" },
    { text: "সरকারি সেবা", lang: "Bengali" },
    { text: "அரசு சேவைகள்", lang: "Tamil" },
    { text: "ప్రభుత్వ సేవలు", lang: "Telugu" },
    { text: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು", lang: "Kannada" },
    { text: "സർಕ്കाार्सేవనङൾ", lang: "Malayalam" },
    { text: "સરકારી સેવાઓ", lang: "Gujarati" },
    { text: "ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ", lang: "Punjabi" },
    { text: "सरकारी सेवा", lang: "Marathi" },
    { text: "ସରକାରୀ ସେବା", lang: "Odia" },
    { text: "চৰকাৰী সেৱা", lang: "Assamese" },
    { text: "حکومتی خدمات", lang: "Urdu" },
    { text: "सरकारी सेवाहरू", lang: "Nepali" },
    { text: "सर्कारी सेवा", lang: "Maithili" },
    { text: "राजकीय सेवा", lang: "Sanskrit" },
    { text: "सरकारी सेवाएं", lang: "Bodo" },
    { text: "ꯁꯔꯀꯥꯔꯒꯤ ꯁꯔꯕꯤꯁ", lang: "Manipuri" },
    { text: "सरकारी सेवा", lang: "Konkani" },
    { text: "ସର୍କାର ସେବା", lang: "Santali" },
    { text: "सरकारी सेवाएं", lang: "Dogri" },
    { text: "سرڪاري خدمتون", lang: "Sindhi" },
    { text: "سرکاری خدمات", lang: "Kashmiri" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % languages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="text-3xl font-bold text-gray-800 min-h-[3rem] flex items-center justify-center transition-all duration-500">
        {languages[currentIndex].text}
      </div>
      <div className="text-sm text-gray-500 mt-2 transition-opacity duration-500">
        {languages[currentIndex].lang}
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-white"
      style={{
        fontFamily:
          'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg" />
              <h1 className="text-xl font-bold text-gray-900">UX4G</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/docs"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                Docs
              </Link>
              <Link
                href="/docs/components"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                Components
              </Link>
              <Link
                href="/docs/colors"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                Colors
              </Link>
              <Link
                href="https://github.com/ux4g-ui/ui"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                GitHub
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-blue-100">
            <span>🇮🇳</span>
            For Indian Government Digital Services
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-[1.1]">
            Build accessible government services{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              faster
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Beautifully designed components built with accessibility in mind.
            Copy, paste, and customize to build inclusive digital experiences
            for Indian citizens.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/docs"
              className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Get Started
            </Link>
            <Link
              href="/docs/components"
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Browse Components
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why UX4G?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Built for the unique needs of Indian government services with
              accessibility and multilingual support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                WCAG Compliant
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All components meet WCAG 2.1 Level AA standards for
                accessibility
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 0a9 9 0 01-9-9m9 9a9 9 0 00-9 9m9-9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Multilingual Ready
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Supports Noto Sans for comprehensive Indic script coverage
                across 1000+ languages
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Copy & Paste
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Not a package. Copy the code you need and customize it for your
                project
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Component Showcase */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Component Preview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our comprehensive collection of accessible components
              designed for government services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Multilingual Animation Showcase */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Multilingual Support
              </h3>
              <div className="bg-gradient-to-r from-orange-50 to-green-50 rounded-xl p-8 text-center">
                <div className="mb-4">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">
                    Government Services
                  </h4>
                  <div className="h-16 flex items-center justify-center">
                    <AnimatedLanguageText />
                  </div>
                </div>
                <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                  Supporting all 22 official languages of India with proper
                  typography and script rendering
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {[
                    "हिंदी",
                    "বাংলা",
                    "தமிழ்",
                    "తెలుగు",
                    "ಕನ್ನಡ",
                    "മലയാളം",
                    "ગુજરાતી",
                    "ਪੰਜਾਬੀ",
                    "मराठी",
                    "ଓଡ଼ିଆ",
                    "অসমীয়া",
                    "اردو",
                  ].map((script) => (
                    <span
                      key={script}
                      className="bg-white px-3 py-1 rounded-full text-sm font-medium border border-gray-200"
                    >
                      {script}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons & Interactions */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Buttons & Actions
              </h3>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
                    Primary
                  </button>
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium border-2 border-gray-300 hover:border-gray-400 transition-colors duration-200">
                    Secondary
                  </button>
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200">
                    Success
                  </button>
                  <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200">
                    Danger
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-200">
                    Badge
                  </button>
                  <button className="bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium border border-green-200">
                    Active
                  </button>
                  <button className="bg-orange-50 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200">
                    Pending
                  </button>
                </div>
              </div>
            </div>

            {/* Form Elements */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Form Elements
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name / पूरा नाम
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Document Type / दस्तावेज़ प्रकार
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200">
                    <option>Aadhaar Card</option>
                    <option>PAN Card</option>
                    <option>Passport</option>
                    <option>Driving License</option>
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-700">
                    I agree to the terms and conditions / मैं नियम और शर्तों से
                    सहमत हूं
                  </label>
                </div>
              </div>
            </div>

            {/* Cards & Content */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Cards & Content
              </h3>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-medium text-gray-900">
                      Service Application
                    </h4>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      Approved
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Your passport application has been processed successfully.
                  </p>
                  <div className="text-xs text-gray-500">
                    Application ID: #GOV2024001
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-medium text-gray-900">
                      Document Verification
                    </h4>
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                      In Progress
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Your documents are being verified by our team.
                  </p>
                  <div className="text-xs text-gray-500">
                    Reference: #VER2024002
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts & Notifications */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Alerts & Notifications
              </h3>
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-blue-600 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">
                      Information
                    </h4>
                    <p className="text-sm text-blue-800">
                      Your application is being processed and will be reviewed
                      within 3-5 business days.
                    </p>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-600 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h4 className="font-medium text-green-900 mb-1">Success</h4>
                    <p className="text-sm text-green-800">
                      Your document has been successfully uploaded and verified.
                    </p>
                  </div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-red-600 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h4 className="font-medium text-red-900 mb-1">Error</h4>
                    <p className="text-sm text-red-800">
                      Please check your document format and try uploading again.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="/docs/components"
              className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] inline-block"
            >
              View All Components
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Start building accessible government services with our comprehensive
            component library
          </p>
          <a
            href="/docs"
            className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] inline-block"
          >
            View Documentation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left text-gray-600">
            <div className="mb-4 sm:mb-0">
              <p>
                Built by{" "}
                <a
                  href="https://github.com/yashng7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 transition-colors duration-200 underline"
                >
                  @yashng7
                </a>
              </p>
            </div>
            <div>
              <p>
                Based on the UX4G Design System. For more information, visit{" "}
                <a
                  href="https://ux4g.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 transition-colors duration-200 underline"
                >
                  ux4g.gov.in
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      {isScrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:scale-[0.95] z-40"
          aria-label="Scroll to top"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </div>
  );
}