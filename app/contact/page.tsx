/* oxlint-disable react/only-export-components */
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/inner-page-ui";
import { Reveal } from "@/components/reveal";
import {
  hospitalAddress,
  hospitalEmail,
  hospitalLandline,
  hospitalMapEmbedUrl,
  hospitalMapsUrl,
  hospitalMobileOne,
  hospitalMobileTwo,
} from "@/data/contact";

export const metadata = {
  title: "Contact Us | Abdullah Hospital",
  description:
    "Contact Abdullah Hospital. Address, phone, email, opening hours and map details are placeholders awaiting confirmation.",
  keywords: [
    "contact Abdullah Hospital",
    "Abdullah Hospital phone number",
    "Abdullah Hospital Bulandshahr address",
    "hospital emergency contact Bulandshahr",
    "hospital in Bulandshahr",
  ],
};

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: hospitalAddress,
    href: hospitalMapsUrl,
  },
  {
    icon: Phone,
    label: "Phone",
    value: `${hospitalLandline} | ${hospitalMobileOne} | ${hospitalMobileTwo}`,
    href: "tel:+915732280786",
  },
  {
    icon: Mail,
    label: "Email",
    value: hospitalEmail,
    href: `mailto:${hospitalEmail}`,
  },
  {
    icon: Clock3,
    label: "Opening hours",
    value: "Open 24×7",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact Abdullah Hospital"
        title={
          <>
            We’re here to help you <em>connect.</em>
          </>
        }
        description="Find the contact information you need. Hospital address, phone, email and operating hours will be updated when confirmed."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="inner-section">
        <div className="site-shell contact-page-grid">
          <div className="contact-info-column">
            <div className="contact-page-heading">
              <span className="eyebrow">
                <span />
                Get in touch
              </span>
              <h2>
                Let’s find the <em>right way forward.</em>
              </h2>
              <p>
                For accurate information, use the hospital’s confirmed contact
                details. All details below remain placeholders.
              </p>
            </div>
            <div className="contact-info-list">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="contact-info-icon">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </span>
                  </>
                );

                if (href) {
                  const linkProps =
                    label === "Phone"
                      ? { target: undefined, rel: undefined }
                      : { target: "_blank", rel: "noreferrer" };

                  return (
                    <Reveal className="contact-info-item" key={label}>
                      <a
                        className="contact-info-link"
                        href={href}
                        aria-label={
                          label === "Phone"
                            ? `Call ${value}`
                            : `Open ${label} location`
                        }
                        {...linkProps}
                      >
                        {content}
                      </a>
                    </Reveal>
                  );
                }

                return (
                  <Reveal className="contact-info-item" key={label}>
                    {content}
                  </Reveal>
                );
              })}
            </div>
            <div className="contact-action-row">
              <a className="button button-primary" href="tel:+915732280786">
                <Phone size={16} aria-hidden="true" /> Call now
              </a>
              <a
                className="button button-outline"
                href={hospitalMapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" /> Get directions
              </a>
            </div>
            <p className="editorial-note">
              Use the direct phone and map links for a quick connection.
            </p>
          </div>
          <Reveal className="contact-map-frame">
            <iframe
              src={hospitalMapEmbedUrl}
              title="Google Maps location for Abdullah Hospital in Bulandshahr"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Reveal>
        </div>
      </section>
      <section className="inner-section inner-section-mist">
        <div className="site-shell contact-form-shell">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
