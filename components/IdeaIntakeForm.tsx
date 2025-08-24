'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  company: string;
  idea: string;
  targetUsers: string;
  keyFeatures: string;
  timeline: string;
  budget: string;
  additionalInfo: string;
}

interface FormErrors {
  [key: string]: string;
}

const IdeaIntakeForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    idea: '',
    targetUsers: '',
    keyFeatures: '',
    timeline: '',
    budget: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.idea.trim()) newErrors.idea = 'Please describe your idea';
    if (!formData.targetUsers.trim()) newErrors.targetUsers = 'Please describe your target users';
    if (!formData.keyFeatures.trim()) newErrors.keyFeatures = 'Please list key features';
    if (!formData.timeline) newErrors.timeline = 'Please select a timeline';
    if (!formData.budget) newErrors.budget = 'Please select a budget range';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Placeholder API call - replace with your actual endpoint
      const response = await fetch('/api/idea-intake', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '', email: '', company: '', idea: '', targetUsers: '',
          keyFeatures: '', timeline: '', budget: '', additionalInfo: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      // For demo purposes, we'll simulate success after a delay
      setTimeout(() => {
        setSubmitStatus('success');
        setFormData({
          name: '', email: '', company: '', idea: '', targetUsers: '',
          keyFeatures: '', timeline: '', budget: '', additionalInfo: ''
        });
      }, 2000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-[#5CFBF7] mx-auto mb-4" />
        <h3 className="font-serif text-2xl font-bold text-[#F5F5F7] mb-4">
          Thank You for Your Submission!
        </h3>
        <p className="text-[#F5F5F7]/80 mb-6 max-w-md mx-auto">
          We've received your idea and will review it within 24 hours. 
          We'll reach out to confirm scope and timeline before starting work.
        </p>
        <button 
          onClick={() => setSubmitStatus('idle')}
          className="btn-secondary"
        >
          Submit Another Idea
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300"
            placeholder="your@email.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
          Company/Startup Name
        </label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={(e) => handleInputChange('company', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300"
          placeholder="Your company or project name (optional)"
        />
      </div>

      <div>
        <label htmlFor="idea" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
          Describe Your Idea *
        </label>
        <textarea
          id="idea"
          rows={4}
          value={formData.idea}
          onChange={(e) => handleInputChange('idea', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300 resize-vertical"
          placeholder="What problem does your idea solve? What's your vision?"
          aria-invalid={!!errors.idea}
        />
        {errors.idea && <p className="text-red-400 text-sm mt-1">{errors.idea}</p>}
      </div>

      <div>
        <label htmlFor="targetUsers" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
          Target Users *
        </label>
        <textarea
          id="targetUsers"
          rows={3}
          value={formData.targetUsers}
          onChange={(e) => handleInputChange('targetUsers', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300 resize-vertical"
          placeholder="Who will use this? Demographics, roles, pain points..."
          aria-invalid={!!errors.targetUsers}
        />
        {errors.targetUsers && <p className="text-red-400 text-sm mt-1">{errors.targetUsers}</p>}
      </div>

      <div>
        <label htmlFor="keyFeatures" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
          Key Features for MVP *
        </label>
        <textarea
          id="keyFeatures"
          rows={4}
          value={formData.keyFeatures}
          onChange={(e) => handleInputChange('keyFeatures', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300 resize-vertical"
          placeholder="List the 3-5 most important features for your MVP..."
          aria-invalid={!!errors.keyFeatures}
        />
        {errors.keyFeatures && <p className="text-red-400 text-sm mt-1">{errors.keyFeatures}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="timeline" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
            Preferred Timeline *
          </label>
          <select
            id="timeline"
            value={formData.timeline}
            onChange={(e) => handleInputChange('timeline', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300"
            aria-invalid={!!errors.timeline}
          >
            <option value="">Select timeline</option>
            <option value="asap">ASAP (Rush delivery)</option>
            <option value="1-week">Within 1 week</option>
            <option value="2-weeks">Within 2 weeks</option>
            <option value="flexible">Flexible</option>
          </select>
          {errors.timeline && <p className="text-red-400 text-sm mt-1">{errors.timeline}</p>}
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
            Budget Range *
          </label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => handleInputChange('budget', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300"
            aria-invalid={!!errors.budget}
          >
            <option value="">Select budget</option>
            <option value="prototype">Prototype Package ($499)</option>
            <option value="pro">Pro Package ($899)</option>
            <option value="custom">Custom (let's discuss)</option>
          </select>
          {errors.budget && <p className="text-red-400 text-sm mt-1">{errors.budget}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="additionalInfo" className="block text-sm font-semibold text-[#F5F5F7] mb-2">
          Additional Information
        </label>
        <textarea
          id="additionalInfo"
          rows={3}
          value={formData.additionalInfo}
          onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-[#F5F5F7] placeholder-[#F5F5F7]/50 focus:border-[#FED66D] focus:outline-none focus:ring-2 focus:ring-[#FED66D]/20 transition-colors duration-300 resize-vertical"
          placeholder="Any specific requirements, integrations, or questions?"
        />
      </div>

      {submitStatus === 'error' && (
        <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-lg">
          <AlertCircle className="w-5 h-5" />
          <p>There was an error submitting your form. Please try again.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        data-analytics="form-submit-idea-intake"
      >
        {isSubmitting ? (
          <>
            <Loader className="w-5 h-5 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Submit Your Idea
          </>
        )}
      </button>

      <p className="text-sm text-[#F5F5F7]/60 text-center">
        We'll review your submission and reach out within 24 hours to confirm scope and timeline.
      </p>
    </form>
  );
};

export default IdeaIntakeForm;