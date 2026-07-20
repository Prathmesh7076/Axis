'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import axisLogo from '../../src/assets/AXISBANK.BO-8f59e95b.png';

// Hero cards data
const heroCards = [
  {
    title: "🎁 Reward Points",
    description: "Redeem points for gifts and offers.\nCheck your points balance regularly and get exclusive rewards.",
    icon: "🎁",
    gradient: "from-pink-800 to-yellow-500"
  },
  {
    title: "📊 Track Spending",
    description: "Monitor your transactions and manage budgets.\nView detailed reports of your spending to make smarter choices.",
    icon: "📊",
    gradient: "from-pink-800 to-purple-700"
  },
  {
    title: "🔒 Secure Transactions",
    description: "All payments are fully encrypted & safe.\nEnable two-factor authentication for maximum security.",
    icon: "🔒",
    gradient: "from-pink-800 to-teal-600"
  },
  {
    title: "📈 Increase Limit",
    description: "Request higher limits and enjoy more power.\nMaintain good credit to qualify for higher limits faster.",
    icon: "📈",
    gradient: "from-pink-800 to-orange-600"
  },
  {
    title: "💳 Activate Card",
    description: "Start using your new credit card instantly.\nEnsure your card is activated for online and offline transactions.",
    icon: "💳",
    gradient: "from-pink-800 to-blue-600"
  }
];

// Menu items data
const menuItems = [
  { id: "card-activation", label: "Card Activation", icon: "🔌" },
  { id: "card-deactivate", label: "Card Deactivate", icon: "🚫" },
  { id: "pay-bill", label: "Pay Bill", icon: "💸" },
  { id: "card-statements", label: "Card Statements", icon: "📄" },
  { id: "card-pin-generation", label: "Card PIN Generation", icon: "🔢" },
  { id: "track-application-status", label: "Track Application Status", icon: "📊" },
  { id: "card-limit-increase", label: "Card Limit Increase Application", icon: "📈" },
  { id: "card-reward-redeem", label: "Card Reward Redeem", icon: "🎁" },
  { id: "manage-international-usage", label: "Manage International Usage", icon: "🌍" },
  { id: "convert-to-emi", label: "Convert to EMI", icon: "💰" },
  { id: "loan-on-credit-card", label: "Loan on Credit Card", icon: "🏦" },
  { id: "balance-transfer", label: "Balance Transfer", icon: "↔️" },
  { id: "virtual-credit-card", label: "Virtual Credit Card", icon: "💳" },
  { id: "card-to-apply", label: "Card To Apply", icon: "📝" },
  { id: "card-separate-merged-card", label: "Card Separate Merged Card", icon: "🔗" },
  { id: "report-transaction", label: "Report Transaction", icon: "⚠️" },
  { id: "help-center", label: "Help Center", icon: "❓" },
  { id: "login", label: "Login", icon: "🔑" }
];

export default function Home() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Auto-scroll hero cards every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroCards.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Track scroll position for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTAClick = (path: string) => {
    router.push(path);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image 
              src={axisLogo} 
              alt="Axis Bank" 
              width={48} 
              height={48} 
              className="w-10 h-10 sm:w-12 sm:h-12" 
            />
            <span className="text-xl sm:text-2xl font-bold text-gray-800">AXIS BANK</span>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Hamburger Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-2xl overflow-y-auto">
            <div className="p-6 bg-gradient-to-br from-pink-800 to-purple-900 text-white">
            <div className="flex items-center gap-4 mb-2">
              <Image 
                src={axisLogo} 
                alt="Axis Bank" 
                width={48} 
                height={48} 
                className="w-12 h-12 bg-white rounded-full p-2" 
              />
              <div>
                <h3 className="text-xl font-bold">Axis Services</h3>
                <p className="text-sm opacity-90">Credit Card Management</p>
              </div>
            </div>
          </div>

            <div className="p-4 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMenuOpen(false);
                    handleCTAClick('/form');
                  }}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-pink-50 text-left transition-colors"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium text-gray-800">{item.label}</span>
                  <svg className="w-5 h-5 text-gray-400 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        {/* Secure Banking Session Banner */}
        <section className="bg-blue-100 py-2 px-4">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v3a4 4 0 008 0z" />
              </svg>
              <span className="text-blue-800 text-xs sm:text-sm font-medium">Secure Banking Session</span>
            </div>
            <span className="text-gray-600 text-xs">Last sync: Just now</span>
          </div>
        </section>

        {/* Welcome Section */}
        <section className="bg-gradient-to-r from-pink-50 to-pink-100 py-4 px-4">
          <div className="container mx-auto">
            <h1 className="text-lg sm:text-xl font-bold text-pink-900 mb-1">Welcome to Axis Credit Card Services</h1>
            <p className="text-gray-700 text-xs sm:text-sm">View account summary, check available credit, track rewards, and securely manage all your cards.</p>
          </div>
        </section>

        {/* Auto-Scrolling Hero Cards */}
        <section className="container mx-auto px-4 py-6">
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {heroCards.map((card, index) => (
                <div key={index} className="min-w-full p-4 sm:p-6">
                  <div className={`bg-gradient-to-r ${card.gradient} text-white rounded-2xl p-5 sm:p-6 shadow-xl`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-bold mb-2">{card.title}</h3>
                        <p className="text-pink-100 text-xs sm:text-sm whitespace-pre-line">{card.description}</p>
                      </div>
                      <div className="text-4xl sm:text-5xl ml-4 opacity-80 bg-white/20 rounded-full p-3">{card.icon}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {heroCards.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'bg-pink-800 w-6 rounded-full'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Axis Card App Section */}
        <section className="container mx-auto px-4 py-4">
          <button
            onClick={() => window.open('https://play.google.com/store/apps/details?id=com.axis.mobile&hl=en-US', '_blank')}
            className="w-full bg-white rounded-2xl shadow-md p-4 flex items-center justify-between hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3">
              <Image 
                src={axisLogo} 
                alt="Axis Bank" 
                width={48} 
                height={48} 
                className="w-10 h-10 sm:w-12 sm:h-12" 
              />
              <div className="text-left">
                <h3 className="font-bold text-gray-800 text-sm sm:text-base">Axis Card App</h3>
                <p className="text-gray-500 text-xs sm:text-sm">Access your credit card services instantly on mobile.</p>
              </div>
            </div>
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-pink-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </section>

        {/* Manage Your Cards Section */}
        <section className="container mx-auto px-4 py-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Manage Your Cards</h2>
          <p className="text-gray-500 text-xs sm:text-sm mb-6">Select a service below to proceed securely.</p>

          <div className="space-y-4">
            {[
              {
                id: "cpp",
                title: "Card Protection Plan (CPP)",
                description: "Activate or deactivate your Card Protection Plan to protect your credit card from unauthorized transactions, fraud risks, theft, and misuse with enhanced security coverage.",
                icon: "🛡️",
                bgColor: "bg-red-100",
                iconColor: "text-red-600",
                actions: [{ text: "Activate CPP", link: "/form" }, { text: "Deactivate CPP", link: "/form" }]
              },
              {
                id: "rewards",
                title: "Rewards & Cashback",
                description: "Redeem reward points, claim cashback benefits, explore merchant offers, and maximize savings on every purchase.",
                icon: "🎁",
                bgColor: "bg-orange-100",
                iconColor: "text-orange-600",
                actions: [{ text: "Redeem Rewards", link: "/form" }, { text: "View Offers", link: "/form" }]
              },
              {
                id: "limit",
                title: "Card Limit & Upgrade",
                description: "Request credit limit increases, upgrade your existing card, and unlock premium benefits with upgraded variants.",
                icon: "📈",
                bgColor: "bg-teal-100",
                iconColor: "text-teal-600",
                actions: [{ text: "Increase Limit", link: "/form" }, { text: "Upgrade Card", link: "/form" }]
              },
              {
                id: "apply",
                title: "Apply & Track Card",
                description: "Apply for a new credit card, upload required documents, and track your card application status in real-time.",
                icon: "📝",
                bgColor: "bg-purple-100",
                iconColor: "text-purple-600",
                actions: [{ text: "Apply Card", link: "/form" }, { text: "Track Status", link: "/form" }]
              },
              {
                id: "billing",
                title: "Billing & Payments",
                description: "Pay credit card bills instantly, check outstanding balances, download statements, and manage auto-payment services securely.",
                icon: "📄",
                bgColor: "bg-blue-100",
                iconColor: "text-blue-600",
                actions: [{ text: "Pay Bill", link: "/form" }, { text: "View Statements", link: "/form" }]
              },
              {
                id: "supplementary",
                title: "Supplementary & Add-on Cards",
                description: "Apply for add-on cards for family members, manage supplementary card limits, and monitor shared spending.",
                icon: "👥",
                bgColor: "bg-pink-100",
                iconColor: "text-pink-600",
                actions: [{ text: "Apply Add-on", link: "/form" }, { text: "Manage Add-on", link: "/form" }]
              },
              {
                id: "transactions",
                title: "Transaction Management",
                description: "Monitor recent transactions, track spending activity, report failed payments, and dispute suspicious transactions.",
                icon: "↔️",
                bgColor: "bg-orange-100",
                iconColor: "text-orange-600",
                actions: [{ text: "View Transactions", link: "/form" }, { text: "Report Transaction", link: "/form" }]
              },
              {
                id: "settings",
                title: "Card Settings & Controls",
                description: "Customize transaction limits, manage online payment permissions, contactless usage, and notification settings.",
                icon: "⚙️",
                bgColor: "bg-gray-100",
                iconColor: "text-gray-600",
                actions: [{ text: "Manage Settings", link: "/form" }, { text: "Set Limits", link: "/form" }]
              },
              {
                id: "emi",
                title: "EMI & Loan Services",
                description: "Convert transactions into easy EMIs, check eligibility, manage installment plans, and explore instant loan offers.",
                icon: "💳",
                bgColor: "bg-green-100",
                iconColor: "text-green-600",
                actions: [{ text: "Convert to EMI", link: "/form" }, { text: "Loan Offers", link: "/form" }]
              },
              {
                id: "international",
                title: "International Usage",
                description: "Enable or disable international transactions, manage overseas spending, and secure global card usage preferences.",
                icon: "🌍",
                bgColor: "bg-cyan-100",
                iconColor: "text-cyan-600",
                actions: [{ text: "Enable Intl.", link: "/form" }, { text: "Disable Intl.", link: "/form" }]
              },
              {
                id: "login",
                title: "Login & Authentication",
                description: "Securely access your account, generate or reset card PINs, verify transactions, and manage authentication settings.",
                icon: "🔑",
                bgColor: "bg-blue-100",
                iconColor: "text-blue-600",
                actions: [{ text: "Secure Login", link: "/form" }, { text: "Generate PIN", link: "/form" }]
              },
              {
                id: "support",
                title: "Customer Support & Help",
                description: "Get 24/7 assistance for card disputes, complaints, lost cards, emergency blocking, and service-related queries.",
                icon: "❓",
                bgColor: "bg-orange-100",
                iconColor: "text-orange-600",
                actions: [{ text: "Help Center", link: "/form" }, { text: "Contact Support", link: "/form" }]
              }
            ].map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-md p-4 sm:p-5 border border-gray-100">
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 ${service.bgColor} rounded-2xl flex items-center justify-center ${service.iconColor} text-xl sm:text-2xl`}>
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-sm sm:text-lg mb-1">{service.title}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {service.actions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleCTAClick(action.link)}
                      className="bg-pink-800 text-white text-xs sm:text-sm font-bold py-3 rounded-xl hover:bg-pink-900 transition-colors shadow-sm"
                    >
                      {action.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Features Section */}
        <section className="bg-white py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-200">
              <div className="text-center">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h4 className="text-xs sm:text-sm font-bold text-gray-700 mb-1">Secure</h4>
                <p className="text-xs text-gray-500">256-bit Encryption</p>
              </div>
              <div className="text-center">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <h4 className="text-xs sm:text-sm font-bold text-gray-700 mb-1">Fast</h4>
                <p className="text-xs text-gray-500">Instant Updates</p>
              </div>
              <div className="text-center">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h4 className="text-xs sm:text-sm font-bold text-gray-700 mb-1">24/7</h4>
                <p className="text-xs text-gray-500">Dedicated Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Footer */}
        <footer className="bg-white py-8">
          <div className="container mx-auto px-4 text-center">
            <Image 
              src={axisLogo} 
              alt="Axis Bank" 
              width={40} 
              height={40} 
              className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-4" 
            />
            <p className="text-pink-800 text-sm mb-6">Banking that is intuitive, secure, and rewarding.</p>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-6">
              <a href="#" className="text-pink-800 text-xs sm:text-sm font-medium">About Us</a>
              <a href="#" className="text-pink-800 text-xs sm:text-sm font-medium">Privacy Policy</a>
              <a href="#" className="text-pink-800 text-xs sm:text-sm font-medium">Terms of Use</a>
              <a href="#" className="text-pink-800 text-xs sm:text-sm font-medium">Contact Support</a>
            </div>

            <p className="text-pink-800 text-xs">© 2026 Axis Bank Limited. All rights reserved.</p>
          </div>
        </footer>
      </main>

      {/* Floating Back-to-Top Button */}
      {isScrolled && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-4 bg-pink-800 text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-pink-900 transition-all z-30"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
