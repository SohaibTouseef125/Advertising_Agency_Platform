import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRightIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  DocumentArrowDownIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import Step1ClientDetails from '../components/CreativeBrief/Step1ClientDetails';
import Step2CampaignInfo from '../components/CreativeBrief/Step2CampaignInfo';
import Step3Preferences from '../components/CreativeBrief/Step3Preferences';
import Step4Review from '../components/CreativeBrief/Step4Review';
import AIOutput from '../components/CreativeBrief/AIOutput';

const steps = [
  { number: 1, title: 'Client Details', description: 'Basic information about the client' },
  { number: 2, title: 'Campaign Info', description: 'Objectives and target audience' },
  { number: 3, title: 'Preferences', description: 'Creative direction and guidelines' },
  { number: 4, title: 'Review & Submit', description: 'Review and generate with AI' },
];

export default function CreativeBrief() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    clientName: '',
    industry: '',
    website: '',
    competitors: [],
    // Step 2
    objective: '',
    targetAudience: '',
    budget: '',
    // Step 3
    tone: '',
    imagery: '',
    colors: '',
    dos: [],
    donts: [],
    // Step 4
    notes: '',
  });
  const [aiOutput, setAiOutput] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errors, setErrors] = useState({});

  const updateFormData = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
      if (!formData.industry.trim()) newErrors.industry = 'Industry is required';
    } else if (step === 2) {
      if (!formData.objective.trim()) newErrors.objective = 'Objective is required';
      if (!formData.targetAudience.trim()) newErrors.targetAudience = 'Target audience is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(Math.min(currentStep + 1, 4));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(Math.max(currentStep - 1, 1));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // Call AI service in backend
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const baseUrl = apiUrl.replace('/api', '');
      
      const response = await fetch(`${baseUrl}/generate/brief`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to generate brief');

      const data = await response.json();
      setAiOutput(data);
    } catch (error) {
      console.error('Error generating brief:', error);
      // Mock output for demo
      setAiOutput({
        brief: `# Creative Brief: ${formData.clientName}

## Campaign Title Suggestion
"${formData.industry} Excellence Campaign 2024"

## Headline Options
1. "Transform Your Vision Into Reality"
2. "Where Innovation Meets Excellence"  
3. "Redefining ${formData.industry} Standards"

## Tone of Voice Guide
Professional yet approachable, authoritative but not condescending. Use clear, concise language that speaks to ${formData.targetAudience}.

## Recommended Channels + Budget Split
- Digital/Social Media: 40%
- Search/SEM: 25%
- Content Marketing: 20%
- Traditional/Print: 15%

## Visual Direction
Clean, modern aesthetic with emphasis on authenticity. Use ${formData.colors || 'brand colors'} consistently. Focus on real-world applications and customer success stories.

## Key Messaging Pillars
1. Innovation and forward-thinking approach
2. Customer-centric solutions
3. Proven results and credibility

## Call-to-Action Recommendations
- Primary: "Get Started Today"
- Secondary: "Learn More About Our Solutions"
- Urgency-driven: "Limited Time Offer - Act Now"`,
        metadata: {
          clientName: formData.clientName,
          industry: formData.industry,
          objective: formData.objective,
          generatedAt: new Date().toISOString(),
        },
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('Creative Brief', 20, 20);

    doc.setFontSize(12);
    doc.text(`Client: ${formData.clientName}`, 20, 40);
    doc.text(`Industry: ${formData.industry}`, 20, 50);
    doc.text(`Objective: ${formData.objective}`, 20, 60);
    doc.text(`Target Audience: ${formData.targetAudience}`, 20, 70);
    doc.text(`Budget: $${parseInt(formData.budget || 0).toLocaleString()}`, 20, 80);

    if (aiOutput?.brief) {
      doc.setFontSize(14);
      doc.text('AI-Generated Brief', 20, 100);
      
      doc.setFontSize(10);
      const splitText = doc.splitTextToSize(aiOutput.brief, 170);
      doc.text(splitText, 20, 110);
    }

    doc.save(`creative-brief-${formData.clientName.replace(/\s+/g, '-').toLowerCase()}.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100">
          Creative Brief Builder
        </h1>
        <p className="text-surface-600 dark:text-surface-400 mt-1">
          Create comprehensive campaign briefs with AI assistance
          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
            ⚡ Powered by OpenRouter (FREE)
          </span>
        </p>
      </div>

      {/* Progress Steps */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex-1">
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    currentStep > step.number
                      ? 'bg-green-500 text-white'
                      : currentStep === step.number
                      ? 'bg-primary-600 text-white'
                      : 'bg-surface-200 dark:bg-surface-700 text-surface-500 dark:text-surface-400'
                  }`}
                >
                  {currentStep > step.number ? (
                    <CheckCircleIcon className="w-6 h-6" />
                  ) : (
                    step.number
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded ${
                      currentStep > step.number
                        ? 'bg-green-500'
                        : 'bg-surface-200 dark:bg-surface-700'
                    }`}
                  />
                )}
              </div>
              <div className="mt-2 hidden sm:block">
                <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                  {step.title}
                </p>
                <p className="text-xs text-surface-500 dark:text-surface-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <div className="glass-card p-6">
            {currentStep === 1 && (
              <Step1ClientDetails data={formData} onChange={updateFormData} errors={errors} />
            )}
            {currentStep === 2 && (
              <Step2CampaignInfo data={formData} onChange={updateFormData} errors={errors} />
            )}
            {currentStep === 3 && (
              <Step3Preferences data={formData} onChange={updateFormData} />
            )}
            {currentStep === 4 && (
              <Step4Review
                data={formData}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Previous
        </button>

        {currentStep < 4 ? (
          <button onClick={handleNext} className="btn-primary">
            Next
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </button>
        ) : (
          aiOutput && (
            <button onClick={handleExportPDF} className="btn-primary">
              <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
              Export PDF
            </button>
          )
        )}
      </div>

      {/* AI Output */}
      {aiOutput && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AIOutput output={aiOutput} onExportPDF={handleExportPDF} />
        </motion.div>
      )}
    </div>
  );
}
