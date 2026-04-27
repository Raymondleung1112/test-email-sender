"use client"

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CalendarIcon, Mail, Info, ChevronDown, ExternalLink, Paperclip } from 'lucide-react';
import { format } from 'date-fns';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { IntakeFormData, triggerEmailDraft, EmailClient } from '@/lib/mailto-utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const formSchema = z.object({
  requesterName: z.string().min(2, { message: "Name is required." }),
  department: z.string().min(1, { message: "Please select a department." }),
  recipientEmail: z.string().email({ message: "Please enter a valid email address." }),
  projectTitle: z.string().min(5, { message: "Project title must be at least 5 characters." }),
  priority: z.enum(['Low', 'Medium', 'High']),
  completionDate: z.date({ required_error: "A completion date is required." }),
  details: z.string().max(1500, { message: "Details cannot exceed 1,500 characters." }).min(10, { message: "Please provide at least 10 characters of detail." }),
  attachment: z.any().optional(),
});

interface IntakeFormProps {
  onDataChange: (data: IntakeFormData) => void;
}

export function IntakeForm({ onDataChange }: IntakeFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      requesterName: "",
      department: "",
      recipientEmail: "pmo@company.com",
      projectTitle: "",
      priority: "Medium",
      details: "",
    },
  });

  const watchedDetails = form.watch("details") || "";
  const detailLength = watchedDetails.length;
  const isOverLimit = detailLength > 1500;

  useEffect(() => {
    const subscription = form.watch((value) => {
      const data: IntakeFormData = {
        requesterName: value.requesterName || "",
        department: value.department || "",
        recipientEmail: value.recipientEmail || "",
        projectTitle: value.projectTitle || "",
        priority: value.priority || "Medium",
        completionDate: value.completionDate,
        details: value.details || "",
        attachmentName: value.attachment instanceof FileList && value.attachment.length > 0 
          ? value.attachment[0].name 
          : value.attachment instanceof File ? value.attachment.name : undefined
      };
      onDataChange(data);
    });
    
    return () => subscription.unsubscribe();
  }, [form, onDataChange]);

  const handleDraftGeneration = (client: EmailClient) => {
    form.handleSubmit((values) => {
      const data: IntakeFormData = {
        ...values,
        attachmentName: values.attachment instanceof FileList && values.attachment.length > 0 
          ? values.attachment[0].name 
          : values.attachment instanceof File ? values.attachment.name : undefined
      };
      triggerEmailDraft(data, client);
    })();
  };

  return (
    <Card className="shadow-sm border-slate-200">
      <CardHeader className="border-b bg-slate-50/50">
        <CardTitle className="text-xl font-headline text-primary flex items-center gap-2">
          Project Request Details
        </CardTitle>
        <CardDescription>Fill out the form below to initiate your project intake request.</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Form {...form}>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="requesterName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requester Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="department"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Department</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="IT">IT</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="recipientEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-400" />
                    Recipient Email (PMO / Approver)
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="pmo@company.com" {...field} />
                  </FormControl>
                  <FormDescription>
                    The email address where this project request will be sent.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="projectTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Q3 Marketing Campaign Refresh" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Priority Level</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-row space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Low" />
                          </FormControl>
                          <FormLabel className="font-normal">Low</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Medium" />
                          </FormControl>
                          <FormLabel className="font-normal">Medium</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="High" />
                          </FormControl>
                          <FormLabel className="font-normal">High</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="completionDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Required Completion Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date()
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="attachment"
              render={({ field: { value, onChange, ...fieldProps } }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4 text-slate-400" />
                    Supporting Document (Optional)
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="file" 
                      className="cursor-pointer bg-white"
                      onChange={(e) => onChange(e.target.files)} 
                      {...fieldProps} 
                    />
                  </FormControl>
                  <FormDescription>
                    Note: Email clients don't support automatic attachments via links. You will need to attach this file manually in the draft.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel>Project Requirements & Details</FormLabel>
                    <span className={cn(
                      "text-xs font-medium",
                      isOverLimit ? "text-destructive" : detailLength > 1300 ? "text-orange-500" : "text-muted-foreground"
                    )}>
                      {detailLength} / 1,500
                    </span>
                  </div>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the project goals, scope, and key deliverables..."
                      className="min-h-[160px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    Ensure detail length is below 1,500 characters for optimal email formatting.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  type="button" 
                  className="w-full h-12 text-lg bg-primary hover:bg-primary/90 shadow-md transition-all group"
                  disabled={isOverLimit}
                >
                  <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Generate Email Draft
                  <ChevronDown className="ml-2 h-4 w-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[300px] md:w-[var(--radix-dropdown-menu-trigger-width)]" align="end">
                <DropdownMenuLabel>Choose your email client</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleDraftGeneration('default')} className="py-3 cursor-pointer">
                  <div className="flex flex-col">
                    <span className="font-medium">System Default App</span>
                    <span className="text-xs text-muted-foreground italic">Outlook Desktop, Apple Mail, etc.</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleDraftGeneration('gmail')} className="py-3 cursor-pointer">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-col">
                      <span className="font-medium">Gmail (Web)</span>
                      <span className="text-xs text-muted-foreground italic">Opens in a new browser tab</span>
                    </div>
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleDraftGeneration('outlook')} className="py-3 cursor-pointer">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-col">
                      <span className="font-medium">Outlook / Office 365 (Web)</span>
                      <span className="text-xs text-muted-foreground italic">Opens in a new browser tab</span>
                    </div>
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
