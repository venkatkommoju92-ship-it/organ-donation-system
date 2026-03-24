import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const DonorForm = ({ onRegister }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    id: `DN-${Math.floor(Math.random() * 9000 + 1000)}-X`,
    bloodGroup: 'O-',
    region: 'North-West',
    urgency: 5,
    medicalClearance: false
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
    setStep(3); // Success step
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-2xl mx-auto mt-8">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-100 -z-10"></div>
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? 'bg-primary-navy text-white' : 'bg-slate-100 text-slate-400'}`}>
              {s}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary-navy tracking-tight">Step 1: Clinical Profile</h2>
            <p className="text-slate-500 text-sm">Basic biological markers for initial compatibility screening.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-teal">
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Residence / Region</label>
                <select name="region" value={formData.region} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-teal">
                  <option value="North-West">North-West</option>
                  <option value="South-East">South-East</option>
                  <option value="Central">Central</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button type="button" onClick={handleNext} className="bg-primary-navy text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-slate-800 transition">
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary-navy tracking-tight">Step 2: Medical Attestation</h2>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input type="checkbox" name="medicalClearance" checked={formData.medicalClearance} onChange={handleChange} className="mt-1 w-5 h-5 text-primary-teal rounded focus:ring-primary-teal" />
                <div>
                  <span className="block font-medium text-slate-800">I have no history of chronic viral infections (HIV, Hepatitis B/C).</span>
                  <span className="block text-sm text-slate-500 mt-1">This medical history clearance is required for donation.</span>
                </div>
              </label>
            </div>

            <div className="flex justify-between pt-4">
              <button type="button" onClick={handleBack} className="text-slate-600 px-6 py-3 font-medium flex items-center space-x-2 hover:text-primary-navy">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button type="submit" disabled={!formData.medicalClearance} className="bg-primary-navy text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition disabled:opacity-50">
                Finalize Registration
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-4 py-8">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-primary-navy tracking-tight">Registration Complete</h2>
            <p className="text-slate-500 max-w-md mx-auto">Your profile has been securely entered into the bio-ethical registry. Thank you for your potentially life-saving decision.</p>
          </div>
        )}
      </form>
    </div>
  );
}
