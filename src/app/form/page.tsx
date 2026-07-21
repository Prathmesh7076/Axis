'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import axisLogo from '../../../src/assets/AXISBANK.BO-8f59e95b.png';
import { saveFlowData } from '@/lib/flow-storage';

export default function FormPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    terms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      alert('Please agree to the Terms & Conditions');
      return;
    }
    
    if (formData.phone.trim().length !== 10) {
      alert('Mobile Number must be exactly 10 digits.');
      return;
    }

    setIsSubmitting(true);

    const submissionData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      dob: formData.dob,
      terms: formData.terms,
    };

    saveFlowData(submissionData);

    try {
      const response = await fetch('/api/save-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...submissionData, timestamp: new Date().toISOString() }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save data');
      }
      
      router.push('/card-details');
    } catch (error) {
      console.error('Error saving form data:', error);
      alert('Failed to connect securely. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value, type, checked } = e.target;
    
    if (name === 'phone') {
      value = value.replace(/\D/g, ''); // Only allow digits
    }

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const isFormValid = formData.fullName && formData.email && formData.phone && formData.dob && formData.terms;

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <header className="p-4 flex items-center">
        <button
          onClick={() => router.push('/')}
          className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-full"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </header>

      {/* Hero Section - Pink Header */}
      <section className="bg-pink-800 text-white rounded-b-[30px]">
        <div className="container mx-auto px-6 py-12 text-center">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Image 
              src={axisLogo} 
              alt="Axis Bank" 
              width={64} 
              height={64} 
              className="w-16 h-16" 
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Welcome to Axis Card Portal
          </h1>
          <p className="text-pink-200 text-lg">
            Your trusted partner for secure banking
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Applicant Details
          </h2>
          <p className="text-green-600 text-lg">
            Provide your information to proceed securely
            <br />
            with Deactivate Card Protection.
          </p>
        </div>

        {/* Personal Information Form */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-gray-100 px-6 py-4 flex items-center gap-3">
            <svg className="w-8 h-8 text-pink-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800">
              Personal Information
            </h3>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Full Name <span className="text-pink-800">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-pink-800 focus:ring-2 focus:ring-pink-100 transition-all"
                    placeholder="Enter Full Name *"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Email Address <span className="text-pink-800">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-pink-800 focus:ring-2 focus:ring-pink-100 transition-all"
                    placeholder="Enter Email Address *"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Mobile Number <span className="text-pink-800">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-pink-800 focus:ring-2 focus:ring-pink-100 transition-all"
                    placeholder="Enter Mobile Number *"
                  />
                </div>
              </div>

              {/* KYC Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4">
                <p className="text-blue-800 text-xs flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Your Date of Birth is required to verify your identity strictly as per KYC guidelines
                </p>
              </div>

              {/* DOB Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Date of Birth <span className="text-pink-800">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-pink-800 focus:ring-2 focus:ring-pink-100 transition-all"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 mt-4">
                <input
                  type="checkbox"
                  name="terms"
                  id="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                  className="mt-1 w-5 h-5 text-pink-800 border-gray-300 rounded focus:ring-pink-500"
                />
                <label htmlFor="terms" className="text-xs text-gray-600">
                  I agree to the <a href="#" className="text-pink-800 underline">Terms & Conditions</a> and authorise Axis Bank to process my application.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`w-full py-4 font-bold text-sm rounded-lg transition-all mt-4 ${
                  isFormValid && !isSubmitting
                    ? 'bg-pink-800 text-white hover:bg-pink-900 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Saving...' : 'Proceed to Verification'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
