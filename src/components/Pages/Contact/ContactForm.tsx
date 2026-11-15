"use client";

import { useCallback, useRef } from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { Send, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { submitContactForm } from "@/actions/meta.action";
import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactTopics } from "@/constants/content/contact";
import { contactSchema, TContactFormValue } from "@/schema";

const defaultValues: TContactFormValue = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  // Captured so we can reset the form after a successful submit without
  // calling setState during render (which upsets the controlled Select).
  const methodsRef = useRef<UseFormReturn<TContactFormValue> | null>(null);

  const handleMethods = useCallback(
    (methods: UseFormReturn<TContactFormValue>) => {
      methodsRef.current = methods;
    },
    [],
  );

  const onSubmit = async (values: TContactFormValue) => {
    const toastId = toast.loading("Sending your message…");
    try {
      const { error } = await submitContactForm(values);

      if (error) {
        toast.error(error.message ?? "Something went wrong. Please try again.", {
          id: toastId,
        });
        return;
      }

      toast.success("Thanks, we'll be in touch shortly.", { id: toastId });
      methodsRef.current?.reset(defaultValues);
    } catch {
      toast.error("Something went wrong. Please try again.", { id: toastId });
    }
  };

  return (
    <AppForm<TContactFormValue>
      schema={contactSchema}
      onSubmit={onSubmit}
      defaultValues={defaultValues}
      onMethods={handleMethods}
      className="space-y-5"
    >
      {({ register, control, formState: { errors, isSubmitting } }) => (
        <>
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Controller
                control={control}
                name="subject"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id="subject"
                      aria-invalid={!!errors.subject}
                      className="w-full"
                    >
                      <SelectValue placeholder="What can we help with?" />
                    </SelectTrigger>
                    <SelectContent>
                      {contactTopics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                          {topic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.subject && (
                <p className="text-sm text-destructive">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={10}
                placeholder="Type your message here…"
                aria-invalid={!!errors.message}
                className="min-h-56"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-sm text-destructive">
                  {errors.message.message}
                </p>
              )}
            </div>

            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              We respect your privacy. Your information will not be shared.
            </p>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-primary text-white hover:bg-primary/90"
            >
              {isSubmitting ? "Sending…" : "Send message"}
              <Send />
            </Button>
          </>
      )}
    </AppForm>
  );
};

export default ContactForm;