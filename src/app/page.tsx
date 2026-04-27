"use client"

import React, { useState } from 'react';
import { IntakeForm } from '@/components/IntakeForm';
import { EmailPreview } from '@/components/EmailPreview';
import { IntakeFormData } from '@/lib/mailto-utils';
import { LayoutGrid, ClipboardCheck } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState<IntakeFormData>({
    requesterName: "",
    department: "",
    recipientEmail: "pmo@company.com",
    projectTitle: "",
    priority: "Medium",
    details: "",
  });

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <ClipboardCheck className="text-white h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-headline text-slate-900 leading-none">IntakeMailer</h1>
              <p className="text-xs text-slate-500 font-medium">Enterprise Project Request Portal</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <span className="text-sm font-medium text-slate-600 hover:text-primary transition-colors cursor-pointer">Guide</span>
            <span className="text-sm font-medium text-slate-600 hover:text-primary transition-colors cursor-pointer">Support</span>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary/5 border-b border-slate-200 py-10 mb-8">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-headline font-bold text-slate-900 mb-4 tracking-tight">
            Streamline Your Project Intake
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Enter your project requirements once. We'll format a professional email request for the PMO instantly.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 xl:col-span-8 animate-in fade-in slide-in-from-left-4 duration-500">
            <IntakeForm onDataChange={setFormData} />
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 animate-in fade-in slide-in-from-right-4 duration-500">
            <EmailPreview data={formData} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 mt-16 pt-8 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} IntakeMailer Enterprise. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
