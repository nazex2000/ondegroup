"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, Phone, MapPin } from "lucide-react";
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
import { CONTACT_FORM, CONTACT_INFO } from "@/lib/constants";

// Schema de validação
const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: "O nome deve ter pelo menos 2 caracteres." })
    .max(100, { message: "O nome não pode exceder 100 caracteres." }),
  email: z
    .string()
    .email({ message: "Por favor, insira um e-mail válido." }),
  phone: z
    .string()
    .min(9, { message: "O telefone deve ter pelo menos 9 dígitos." })
    .regex(/^[+]?[\d\s-]+$/, {
      message: "Por favor, insira um número de telefone válido.",
    }),
  message: z
    .string()
    .min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." })
    .max(1000, { message: "A mensagem não pode exceder 1000 caracteres." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactFormSection() {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Simular envio (substituir por API real)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log("Form data:", data);
      toast.success(CONTACT_FORM.success);
      form.reset();
    } catch (error) {
      toast.error(CONTACT_FORM.error);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-advalue-50/50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              Contacte-nos
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-6">
              {CONTACT_FORM.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg text-muted-foreground">
              {CONTACT_FORM.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollAnimate variant="fade-right">
                <div>
                  <h3 className="font-heading font-semibold text-xl text-advalue-800 mb-6">
                    Informações de Contacto
                  </h3>
                  <div className="space-y-4">
                    <ContactInfoItem
                      icon={MapPin}
                      title="Morada"
                      content={`${CONTACT_INFO.address}, ${CONTACT_INFO.city}, ${CONTACT_INFO.country}`}
                    />
                    <ContactInfoItem
                      icon={Phone}
                      title="Telefone"
                      content={CONTACT_INFO.phone}
                      href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                    />
                    <ContactInfoItem
                      icon={Mail}
                      title="E-mail"
                      content={CONTACT_INFO.email}
                      href={`mailto:${CONTACT_INFO.email}`}
                    />
                  </div>
                </div>
              </ScrollAnimate>

              {/* Google Maps */}
              <ScrollAnimate variant="fade-right" delay={200}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4002.7520053331573!2d32.591839199999995!3d-25.965953100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee69b006699cf95%3A0x9c5e11e5ca4640e7!2sAd%20Value!5e1!3m2!1spt-PT!2smz!4v1767966127669!5m2!1spt-PT!2smz"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização Onde Group no Google Maps"
                    className="w-full h-full"
                  />
                </div>
              </ScrollAnimate>
            </div>

            {/* Form */}
            <ScrollAnimate variant="fade-left" delay={100} className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-border/50">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{CONTACT_FORM.fields.name}</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="O seu nome"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{CONTACT_FORM.fields.email}</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="seu.email@exemplo.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{CONTACT_FORM.fields.phone}</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+258 84 000 0000"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{CONTACT_FORM.fields.message}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Descreva o seu projecto ou dúvida..."
                              className="min-h-[140px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={form.formState.isSubmitting}
                    >
                      {form.formState.isSubmitting ? (
                        "A enviar..."
                      ) : (
                        <>
                          {CONTACT_FORM.submit}
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactInfoItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
  href?: string;
}

function ContactInfoItem({
  icon: Icon,
  title,
  content,
  href,
}: ContactInfoItemProps) {
  const ContentWrapper = href ? "a" : "span";
  const contentClassName = href
    ? "text-advalue-800 font-medium hover:text-gold-600 transition-colors"
    : "text-advalue-800 font-medium";

  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-advalue-100 to-advalue-200 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-advalue-600" />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          {title}
        </p>
        <ContentWrapper
          {...(href ? { href } : {})}
          className={contentClassName}
        >
          {content}
        </ContentWrapper>
      </div>
    </div>
  );
}
