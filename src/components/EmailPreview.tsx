"use client"

import React from 'react';
import { IntakeFormData, generateEmailBody } from '@/lib/mailto-utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Eye } from 'lucide-react';

interface EmailPreviewProps {
  data: IntakeFormData;
}

export function EmailPreview({ data }: EmailPreviewProps) {
  const previewText = generateEmailBody(data);

  return (
    <Card className="h-full shadow-sm border-slate-200 bg-slate-50/30">
      <CardHeader className="border-b bg-slate-50/50">
        <CardTitle className="text-xl font-headline text-slate-700 flex items-center gap-2">
          <Eye className="h-5 w-5" />
          Email Body Preview
        </CardTitle>
        <CardDescription>This is how your request will appear in your email client.</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-slate-200/20 rounded-md pointer-events-none group-hover:bg-slate-200/40 transition-colors" />
          <pre className="relative z-10 p-4 font-mono text-sm text-slate-800 bg-white border border-slate-200 rounded-md whitespace-pre-wrap min-h-[400px]">
            {previewText}
          </pre>
        </div>
        <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-md flex items-start gap-2">
          <div className="p-1 bg-blue-500 rounded-full shrink-0 mt-0.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <p className="text-xs text-blue-700 leading-relaxed">
            Clicking <strong>Generate Email Draft</strong> will open your default email application (Outlook, Mail, etc.) with the recipient, subject, and this body pre-filled.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
