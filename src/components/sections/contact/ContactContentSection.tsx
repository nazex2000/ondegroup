"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, Phone, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CONTACT_PAGE, CONTACT_INFO } from "@/lib/constants";
import { ContactMap } from "./ContactMap";

const contactSchema = z.object({
  name: z.string().min(2, { message: "At least 2 characters." }).max(100),
  email: z.string().email({ message: "Invalid email." }),
  phone: z
    .string()
    .min(9, { message: "At least 9 digits." })
    .regex(/^[+]?[\d\s-]+$/, { message: "Invalid phone." }),
  message: z.string().min(10, { message: "At least 10 characters." }).max(1000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactContentSection() {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await new Promise((r) => setTimeout(r, 1000));
      toast.success(CONTACT_PAGE.success);
      form.reset();
    } catch {
      toast.error(CONTACT_PAGE.error);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#0D1117]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form — lg: 3 cols */}
          <ScrollAnimate variant="fade-up" className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {CONTACT_PAGE.formTitle}
              </span>
              <p className="text-white/60 mt-2 mb-8 text-sm">
                {CONTACT_PAGE.formSubtitle}
              </p>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">{CONTACT_PAGE.fields.name}</FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-indigo-500"
                              placeholder="Your name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400/90" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">{CONTACT_PAGE.fields.email}</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-indigo-500"
                              placeholder="you@company.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400/90" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">{CONTACT_PAGE.fields.phone}</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-indigo-500"
                            placeholder="+258 84 000 0000"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-400/90" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">{CONTACT_PAGE.fields.message}</FormLabel>
                        <FormControl>
                          <Textarea
                            className="min-h-[140px] resize-none bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-indigo-500"
                            placeholder="Tell us about your project or question..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-400/90" />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? (
                      CONTACT_PAGE.submitting
                    ) : (
                      <>
                        {CONTACT_PAGE.submit}
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </ScrollAnimate>

          {/* Info + Map — lg: 2 cols */}
          <div className="lg:col-span-2 space-y-10">
            <ScrollAnimate variant="fade-up" delay={100}>
              <h3
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-6"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {CONTACT_PAGE.infoTitle}
              </h3>
              <div className="space-y-5">
                <ContactInfoItem
                  icon={MapPin}
                  label="Address"
                  value={`${CONTACT_INFO.address}, ${CONTACT_INFO.city}, ${CONTACT_INFO.country}`}
                />
                <ContactInfoItem
                  icon={Phone}
                  label="Phone"
                  value={CONTACT_INFO.phone}
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                />
                <ContactInfoItem
                  icon={Mail}
                  label="Email"
                  value={CONTACT_INFO.email}
                  href={`mailto:${CONTACT_INFO.email}`}
                />
                <ContactInfoItem
                  icon={Clock}
                  label="Hours"
                  value={CONTACT_INFO.hours}
                />
              </div>
            </ScrollAnimate>

            <ScrollAnimate variant="fade-up" delay={200}>
              <h3
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-4"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {CONTACT_PAGE.mapTitle}
              </h3>
              <ContactMap />
            </ScrollAnimate>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Wrapper = href ? "a" : "div";
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-white/50 uppercase tracking-wider mb-1">{label}</p>
        <Wrapper
          {...(href ? { href } : {})}
          className={href ? "text-white/90 hover:text-indigo-300 transition-colors" : "text-white/90"}
        >
          {value}
        </Wrapper>
      </div>
    </div>
  );
}
