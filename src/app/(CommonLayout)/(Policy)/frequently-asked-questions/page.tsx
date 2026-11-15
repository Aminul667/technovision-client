import { Clock, HelpCircle, Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";
import { siteFaqGroups } from "@/constants/content/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to the questions we get asked most often, covering our products, ordering, delivery, returns, warranty and payments.",
};

const contactRows: ContactRow[] = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email.value,
    note: "fastest response",
    href: CONTACT.email.href,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsapp.value,
    href: CONTACT.whatsapp.href,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phone.value,
    href: CONTACT.phone.href,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Monday to Friday 10am to 5pm. Saturday 10am to 2pm.",
  },
];

const FAQPage = () => {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/10 via-primary/5 to-background">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HelpCircle className="size-7" />
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Got a Question?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Here are answers to the questions we get asked most often, covering
            our products, ordering, delivery, returns, warranty and payments. If
            you cannot find what you are looking for, contact us directly and we
            will be happy to help.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-14 px-4 py-16 sm:px-6 lg:py-20">
        {siteFaqGroups.map(({ category, icon: Icon, items }) => (
          <section key={category}>
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {category}
              </h2>
            </div>
            <Faq items={items} className="mt-5" />
          </section>
        ))}

        {/* Still Have a Question? */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Still Have a Question?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              If you cannot find the answer you are looking for, get in touch and
              we will be happy to help.
            </p>
            <p className="mt-6 text-sm font-semibold text-foreground">
              Contact Techno Vision
            </p>
          </div>

          <ContactList
            rows={contactRows}
            variant="cards"
            className="mx-auto mt-6 max-w-md"
          />
        </section>
      </div>
    </div>
  );
};

export default FAQPage;