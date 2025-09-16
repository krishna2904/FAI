import React, { useState, useEffect } from 'react';

const ROICalculator = () => {
  const [formData, setFormData] = useState({
    companySize: 'small',
    industry: 'technology',
    efficiency: 'medium',
    aiReadiness: 'intermediate'
  });
  
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateROI = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const baseValues = {
        small: { employees: 25, baseCost: 40000 },
        medium: { employees: 125, baseCost: 80000 },
        large: { employees: 500, baseCost: 200000 }
      };
      
      const multipliers = {
        efficiency: { low: 1.5, medium: 1.2, high: 0.8 },
        industry: { technology: 1.3, healthcare: 1.1, finance: 1.4, retail: 1.0, manufacturing: 1.2 },
        aiReadiness: { beginner: 0.7, intermediate: 1.0, advanced: 1.3 }
      };
      
      const base = baseValues[formData.companySize];
      const totalMultiplier = multipliers.efficiency[formData.efficiency] * 
                             multipliers.industry[formData.industry] * 
                             multipliers.aiReadiness[formData.aiReadiness];
      
      const annualSavings = Math.round(base.baseCost * totalMultiplier);
      const aiCost = Math.round(annualSavings * 0.35);
      const netSavings = annualSavings - aiCost;
      const roi = Math.round((netSavings / aiCost) * 100);
      const paybackMonths = Math.round((aiCost / (netSavings / 12)) * 10) / 10;
      
      setResults({
        roi,
        paybackMonths,
        annualSavings,
        aiCost,
        netSavings,
        efficiencyGains: Math.round(annualSavings * 0.4),
        errorReduction: Math.round(annualSavings * 0.25),
        revenueGrowth: Math.round(annualSavings * 0.35),
        year1: netSavings,
        year2: Math.round(netSavings * 1.3),
        year3: Math.round(netSavings * 1.5),
        threeYearTotal: Math.round(netSavings * 3.8)
      });
      
      setIsCalculating(false);
    }, 1500);
  };

  useEffect(() => {
    calculateROI();
  }, [formData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span>⚡</span> Instant Results
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI ROI Calculator
          </h1>
          <p className="text-xl text-gray-600">See your potential savings in 30 seconds</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about your business</h2>
            
            {/* Company Size */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Company Size</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'small', label: 'Small', desc: '1-50 employees' },
                  { value: 'medium', label: 'Medium', desc: '51-200 employees' },
                  { value: 'large', label: 'Large', desc: '200+ employees' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({...formData, companySize: option.value})}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.companySize === option.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Industry */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Industry</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'technology', icon: '💻', label: 'Technology' },
                  { value: 'healthcare', icon: '🏥', label: 'Healthcare' },
                  { value: 'finance', icon: '💰', label: 'Finance' },
                  { value: 'retail', icon: '🛍️', label: 'Retail' },
                  { value: 'manufacturing', icon: '🏭', label: 'Manufacturing' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({...formData, industry: option.value})}
                    className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                      formData.industry === option.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <span className="font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Efficiency & AI Readiness */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Current Efficiency</label>
                <div className="space-y-2">
                  {[
                    { value: 'low', label: 'Low', desc: 'Manual processes' },
                    { value: 'medium', label: 'Medium', desc: 'Some automation' },
                    { value: 'high', label: 'High', desc: 'Well optimized' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => setFormData({...formData, efficiency: option.value})}
                      className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                        formData.efficiency === option.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs text-gray-500">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">AI Readiness</label>
                <div className="space-y-2">
                  {[
                    { value: 'beginner', icon: '🌱', label: 'Beginner' },
                    { value: 'intermediate', icon: '🚀', label: 'Intermediate' },
                    { value: 'advanced', icon: '⚡', label: 'Advanced' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => setFormData({...formData, aiReadiness: option.value})}
                      className={`w-full p-3 rounded-lg border-2 transition-all text-left flex items-center gap-2 ${
                        formData.aiReadiness === option.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span>{option.icon}</span>
                      <span className="font-medium">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* ROI Card */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-lg font-semibold mb-4">Your AI ROI</h3>
              {isCalculating ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                </div>
              ) : results && (
                <>
                  <div className="text-5xl font-bold mb-2">{results.roi}%</div>
                  <div className="text-blue-100 mb-4">Return on Investment</div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-sm text-blue-100">Payback Period</div>
                    <div className="text-2xl font-bold">{results.paybackMonths} months</div>
                  </div>
                </>
              )}
            </div>

            {/* Annual Impact */}
            {results && !isCalculating && (
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Annual Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Efficiency Gains</span>
                    <span className="font-bold text-green-600">${results.efficiencyGains.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Error Reduction</span>
                    <span className="font-bold text-blue-600">${results.errorReduction.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Revenue Growth</span>
                    <span className="font-bold text-purple-600">${results.revenueGrowth.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">Net Annual Savings</span>
                      <span className="text-2xl font-bold text-green-600">${results.netSavings.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3-Year Projection */}
            {results && !isCalculating && (
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">3-Year Projection</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Year 1</span>
                    <span className="font-semibold">${results.year1.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Year 2</span>
                    <span className="font-semibold">${results.year2.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Year 3</span>
                    <span className="font-semibold">${results.year3.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-900">Total 3-Year Value</span>
                      <span className="text-xl font-bold text-green-600">${results.threeYearTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="bg-gray-900 rounded-2xl shadow-xl p-8 text-white text-center">
              <h3 className="text-xl font-bold mb-2">Ready to Transform?</h3>
              <p className="text-gray-300 mb-6">Join 500+ companies already saving with AI</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
                Get Started Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;