import React, { useState, useEffect } from 'react';
import './ROICalculator.css';

const ROICalculator = () => {
  const [inputs, setInputs] = useState({
    companySize: 'medium',
    currentEfficiency: 30,
    aiReadiness: 50
  });

  const [results, setResults] = useState({});

  const companySizeMultipliers = {
    startup: 1.6,
    medium: 1.6,
    large: 1.6
  };

  const calculateROI = () => {
    const sizeMultiplier = companySizeMultipliers[inputs.companySize];
    const efficiencyGap = (100 - inputs.currentEfficiency) / 100;
    const readinessBonus = inputs.aiReadiness / 100;
    
    const baseGrowth = 10; // Minimum 10X
    const growth = Math.round(baseGrowth + (sizeMultiplier * efficiencyGap * readinessBonus * 12.5));
    const productivityGain = Math.round(40 + (efficiencyGap * 35) + (readinessBonus * 25));
    const timeReduction = Math.round(30 + (efficiencyGap * 40) + (sizeMultiplier * 15));
    const errorReduction = Math.round(50 + (readinessBonus * 30) + (sizeMultiplier * 20));

    setResults({
      growth: Math.max(Math.min(growth, 20), 10), // Ensure minimum 10X, maximum 20X
      productivityGain: Math.min(productivityGain, 95),
      timeReduction: Math.min(timeReduction, 80),
      errorReduction: Math.min(errorReduction, 95)
    });
  };

  useEffect(() => {
    calculateROI();
  }, [inputs]);

  const handleSliderChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: parseInt(value) }));
  };

  const handleSizeChange = (size) => {
    setInputs(prev => ({ ...prev, companySize: size }));
  };

  return (
    <div style={{
      background: '#F8F8F8',
      padding: '60px 20px',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            color: 'black',
            marginBottom: '16px'
          }}>
            AI Growth Tracker
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: 'black',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Calculate your AI-powered business growth
          </p>
        </div>

        {/* Main Container */}
        <div className="responsive-grid">
          {/* Input Section */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '30px',
            border: '1px solid #E1EAF8',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{
              fontSize: '1.4rem',
              fontWeight: '700',
              color: 'black',
              marginBottom: '30px',
              textAlign: 'center'
            }}>Business Profile</h3>
            
            {/* Company Size */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: 'black',
                marginBottom: '12px'
              }}>Company Size</label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px'
              }}>
                {[
                  { value: 'startup', label: 'Startup' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'large', label: 'Large' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSizeChange(option.value)}
                    style={{
                      padding: '12px',
                      borderRadius: '10px',
                      border: '2px solid',
                      borderColor: inputs.companySize === option.value ? '#126DFB' : '#E1EAF8',
                      backgroundColor: inputs.companySize === option.value ? '#E1EAF8' : '#FFFFFF',
                      color: 'black',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      transform: inputs.companySize === option.value ? 'scale(1.02)' : 'scale(1)'
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Efficiency Slider */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: 'black',
                marginBottom: '12px'
              }}>Current Efficiency: {inputs.currentEfficiency}%</label>
              <input
                type="range"
                min="10"
                max="90"
                step="10"
                value={inputs.currentEfficiency}
                onChange={(e) => handleSliderChange('currentEfficiency', e.target.value)}
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  background: '#126DFB',
                  outline: 'none',
                  cursor: 'grab'
                }}
              />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                color: 'black',
                marginTop: '4px'
              }}>
                <span>Needs Work</span>
                <span>Optimized</span>
              </div>
            </div>

            {/* Growth Potential Slider */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: 'black',
                marginBottom: '12px'
              }}>Growth Potential: {inputs.aiReadiness}%</label>
              <input
                type="range"
                min="10"
                max="90"
                step="10"
                value={inputs.aiReadiness}
                onChange={(e) => handleSliderChange('aiReadiness', e.target.value)}
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  background: '#126DFB',
                  outline: 'none',
                  cursor: 'grab'
                }}
              />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                color: 'black',
                marginTop: '4px'
              }}>
                <span>Limited</span>
                <span>High</span>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Main Growth Card */}
            <div style={{
              background: '#126DFB',
              borderRadius: '20px',
              padding: '30px',
              color: 'white',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(18, 109, 251, 0.3)'
            }}>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                marginBottom: '10px'
              }}>Your AI Growth</h3>
              <div style={{
                fontSize: '4rem',
                fontWeight: '900',
                marginBottom: '10px',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)'
              }}>
                {results.growth || 10}X
              </div>
              <p style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: '1rem',
                marginBottom: '15px'
              }}>Growth Multiplier</p>
            </div>

            {/* Impact Metrics */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '25px',
              border: '1px solid #E1EAF8',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '700',
                color: 'black',
                marginBottom: '20px',
                textAlign: 'center'
              }}>Expected Improvements</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {/* Productivity Gain */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: '#FFFFFF',
                  border: '1px solid #E1EAF8',
                  borderRadius: '12px'
                }}>
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'black'
                  }}>Productivity Boost</span>
                  <span style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#126DFB'
                  }}>
                    +{results.productivityGain || 0}%
                  </span>
                </div>

                {/* Time Reduction */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: '#FFFFFF',
                  border: '1px solid #E1EAF8',
                  borderRadius: '12px'
                }}>
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'black'
                  }}>Time Saved</span>
                  <span style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#126DFB'
                  }}>
                    -{results.timeReduction || 0}%
                  </span>
                </div>

                {/* Error Reduction */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: '#FFFFFF',
                  border: '1px solid #E1EAF8',
                  borderRadius: '12px'
                }}>
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'black'
                  }}>Error Reduction</span>
                  <span style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#126DFB'
                  }}>
                    -{results.errorReduction || 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: '#126DFB',
              borderRadius: '20px',
              padding: '25px',
              color: 'white',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(18, 109, 251, 0.3)'
            }}>
              <h4 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                marginBottom: '8px'
              }}>Ready to Transform?</h4>
              <p style={{
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '20px',
                fontSize: '0.95rem'
              }}>Start your AI journey today</p>
              <button style={{
                backgroundColor: 'white',
                color: '#126DFB',
                fontWeight: '700',
                padding: '14px 28px',
                borderRadius: '25px',
                border: 'none',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
              }}>
                Get Started →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;