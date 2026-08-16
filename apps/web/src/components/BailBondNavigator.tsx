import { useState } from 'react';
import { ShieldCheck, FileCheck, ArrowRight, BookOpen, AlertCircle, Scale } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const BailBondNavigator: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      number: 1,
      title: 'Obtain Bail Order Copy',
      description: 'Collect certified copy of court bail order from Magistrate or Sessions Court.',
      requiredDocs: ['Court Certified Bail Order Copy', 'Advocate Remand Diary Extract'],
    },
    {
      number: 2,
      title: 'Identify Eligible Surety',
      description: 'Arrange one or two local sureties possessing valid ID, address proof, and solvency proof.',
      requiredDocs: ['Aadhaar Card / Voter ID of Surety', 'Patta / Property Tax Receipt / Salary Slip', 'Ration Card'],
    },
    {
      number: 3,
      title: 'Execute Bail Bond Form',
      description: 'Fill Form 45 BNSS (Bail Bond and Personal Bond) signed by undertrial and surety.',
      requiredDocs: ['Signed Form 45 BNSS', 'Two Passport Photographs of Surety'],
    },
    {
      number: 4,
      title: 'Police & Court Verification',
      description: 'Local police station verifies surety identity and property solvency before court acceptance.',
      requiredDocs: ['Village Administrative Officer (VAO) Verification Certificate', 'Police Verification Report'],
    },
    {
      number: 5,
      title: 'Release Warrant (Form 46)',
      description: 'Court issues Release Order (Form 46 BNSS) directly dispatched to Prison Superintendent.',
      requiredDocs: ['Court Release Order', 'Prison Gate Dispatch Memo'],
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
      <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
        <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Surety & Bail Bond Navigator</h3>
          <p className="text-xs text-slate-400">Step-by-step plain language guide for undertrial families</p>
        </div>
      </div>

      {/* Steps Navigation Bar */}
      <div className="grid grid-cols-5 gap-2 text-center text-xs font-bold">
        {steps.map((step) => (
          <button
            key={step.number}
            onClick={() => setActiveStep(step.number)}
            className={`p-2.5 rounded-xl border transition-all ${
              activeStep === step.number
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-lg'
                : activeStep > step.number
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Step {step.number}
          </button>
        ))}
      </div>

      {/* Active Step Details Card */}
      {steps.map(
        (step) =>
          step.number === activeStep && (
            <div key={step.number} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold rounded">
                  STAGE {step.number} OF 5
                </span>
                <span className="text-slate-400 font-medium flex items-center space-x-1">
                  <Scale className="w-3.5 h-3.5 text-amber-400" />
                  <span>BNSS 2023 Procedure</span>
                </span>
              </div>

              <h4 className="text-base font-bold text-white">{step.title}</h4>
              <p className="text-slate-300 leading-relaxed">{step.description}</p>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center space-x-1">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Required Documents Checklist:</span>
                </span>
                <ul className="space-y-1 text-slate-300">
                  {step.requiredDocs.map((doc, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
      )}

      {/* Next/Prev Step Controls */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          disabled={activeStep === 1}
          onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-300 font-semibold rounded-lg"
        >
          Previous Step
        </button>

        <button
          disabled={activeStep === 5}
          onClick={() => setActiveStep((prev) => Math.min(5, prev + 1))}
          className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-slate-950 font-bold rounded-lg flex items-center space-x-1"
        >
          <span>Next Step</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
