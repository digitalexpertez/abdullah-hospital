import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock3,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { doctors } from "@/data/inner-pages";
import { services } from "@/data/homepage";
import {
  hospitalAddress,
  hospitalMapEmbedUrl,
  hospitalMobileOne,
  hospitalMobileTwo,
} from "@/data/contact";

export function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="site-shell hero-grid">
        <Reveal className="hero-copy">
          <span className="hero-kicker"><span /> Welcome to Abdullah Hospital</span>
          <h1>Care that puts <em>you first.</em></h1>
          <p className="hero-description">
            Trusted hospital care in Bulandshahr, available around the clock
            for emergencies, consultations and admissions.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" href="/contact">
              Book appointment <ArrowRight size={17} />
            </Link>
            <a className="button button-outline button-large" href="tel:+915732280786">
              <Phone size={16} /> Emergency call
            </a>
          </div>
          <div className="hero-assurance">
            <span><HeartPulse size={18} /></span>
            <p><strong>24×7 emergency support</strong><small>Emergency and ambulance services</small></p>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={0.08}>
          <div className="hero-image-wrap">
            <Image className="cover-image" src="/hero-hospital.png" alt="Exterior of Abdullah Hospital" fill sizes="(max-width: 760px) 100vw, 48vw" priority />
            <div className="hero-image-shade" />
            <span className="hero-image-label">Serving since 2006</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function QuickInfoSection() {
  const items = [
    { icon: Clock3, title: "Open 24×7", text: "Emergency & inpatient care" },
    { icon: Phone, title: hospitalMobileOne, text: hospitalMobileTwo },
    { icon: MapPin, title: "Bulandshahr", text: hospitalAddress },
  ];
  return (
    <section className="quick-section">
      <div className="site-shell quick-grid">
        {items.map(({ icon: Icon, title, text }, index) => (
          <Reveal className="quick-card" key={title} delay={index * 0.05}>
            <span className="quick-icon"><Icon size={21} /></span>
            <span><strong>{title}</strong><small>{text}</small></span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="about-section">
      <div className="site-shell about-grid">
        <Reveal className="about-visual">
          <div className="about-image-main">
            <Image className="cover-image" src="/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-fifvwkekln.jpg" alt="Exterior view of Abdullah Hospital" fill sizes="(max-width: 760px) 100vw, 45vw" />
          </div>
        </Reveal>
        <Reveal className="about-copy" delay={0.08}>
          <span className="eyebrow"><span /> About Abdullah Hospital</span>
          <h2>Care for every step of the <em>health journey.</em></h2>
          <p>Established in 2006, Abdullah Hospital provides medical care, emergency services and hospital support for families in Bulandshahr and nearby areas.</p>
          <Link className="button button-outline" href="/about">Discover our hospital <ArrowUpRight size={16} /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section">
      <div className="site-shell">
        <div className="section-heading">
          <div><span className="eyebrow"><span /> Our services</span><h2>Complete care, <em>close to you.</em></h2></div>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description, label }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <span className="service-icon"><Icon size={22} /></span>
              <small>{label}</small><h3>{title}</h3><p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DoctorsSection() {
  return (
    <section className="doctors-section">
      <div className="site-shell section-heading">
        <div><span className="eyebrow"><span /> Our doctors</span><h2>Meet the people behind <em>your care.</em></h2></div>
        <Link className="button button-outline" href="/doctors">View all doctors <ArrowUpRight size={16} /></Link>
      </div>
      <div className="site-shell doctors-grid">
        {doctors.map((doctor) => (
          <Link className="doctor-card" href={`/doctors/${doctor.slug}`} key={doctor.slug}>
            <div className="doctor-card-photo">
              {doctor.image ? (
                <Image src={doctor.image} alt={`Portrait of ${doctor.name}`} fill sizes="(max-width: 760px) 100vw, 33vw" />
              ) : (
                <UserRound size={42} aria-hidden="true" />
              )}
            </div>
            <div className="doctor-card-body">
              <span className="doctor-verified"><BadgeCheck size={14} /> Hospital verified</span>
              <h2>{doctor.name}</h2><p>{doctor.qualifications}</p><strong>{doctor.specialization}</strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FacilitiesSection() {
  return (
    <section className="facilities-section">
      <div className="site-shell facilities-grid">
        <Reveal className="facilities-copy">
          <span className="eyebrow"><span /> Hospital facilities</span>
          <h2>Support across every <em>stage of care.</em></h2>
          <p>Hospital services and essential facilities are available 24×7.</p>
          <ul className="facility-list">
            {[
              "Emergency care & ambulance",
              "ICU, NICU & ventilator support",
              "Operation theatre & labour room",
              "Pathology, X-ray, ultrasound & ECG",
              "General ward, private & deluxe rooms",
              "Nursing care, blood bank & pharmacy",
              "Parking & waiting area",
            ].map((facility) => (
              <li key={facility}>
                <span><Check size={14} aria-hidden="true" /></span>
                {facility}
              </li>
            ))}
          </ul>
          <Link className="button button-primary" href="/facilities">Explore facilities <ArrowUpRight size={16} /></Link>
        </Reveal>
        <Reveal className="facilities-image-wrap" delay={0.08}>
          <Image className="cover-image" src="/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-a7abfgea7k.jpg" alt="Abdullah Hospital reception and waiting area" fill sizes="(max-width: 760px) 100vw, 48vw" />
        </Reveal>
      </div>
    </section>
  );
}

export function GallerySection() {
  const images = [
    { src: "/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-3xswredwew.jpg", alt: "Exterior of Abdullah Hospital" },
    { src: "/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-a7abfgea7k.jpg", alt: "Hospital reception and waiting area" },
    { src: "/interior/abdullah-hospital-bhoor-bulandshahr-24-hours-dentists-gjxukm9vyj.jpg", alt: "Hospital operation theatre entrance" },
  ];
  return (
    <section className="gallery-section">
      <div className="site-shell gallery-inner">
        <div className="gallery-heading">
          <span className="eyebrow"><span /> Our hospital</span>
          <h2>A glimpse of <em>Abdullah Hospital.</em></h2>
          <p>Explore our hospital spaces, patient areas, and facilities designed to support comfortable care.</p>
          <div className="gallery-heading-actions">
            <Link className="button button-primary" href="/gallery">View gallery <ArrowUpRight size={16} /></Link>
            <Link className="button button-outline" href="/doctors">Our doctors <ArrowUpRight size={16} /></Link>
            <Link className="button button-outline" href="/contact">Contact us <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <Reveal className={`gallery-photo${index === 0 ? " gallery-photo-large" : " gallery-photo-small"}`} key={image.src} delay={index * 0.05}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="site-shell contact-card">
        <Reveal className="contact-copy">
          <span className="eyebrow"><span /> Get in touch</span>
          <h2>We are here <em>24×7.</em></h2>
          <p>Call, email or visit Abdullah Hospital in Bulandshahr.</p>
          <div className="contact-details">
            <a className="contact-detail contact-detail-link" href="tel:+919319519760"><span><Phone size={17} /></span><p><small>Phone</small><strong>{hospitalMobileOne}</strong></p></a>
            <a className="contact-detail contact-detail-link" href="mailto:abdullahhospitalbsr@gmail.com"><span><Mail size={17} /></span><p><small>Email</small><strong>abdullahhospitalbsr@gmail.com</strong></p></a>
            <Link className="contact-detail contact-detail-link" href="/contact"><span><MapPin size={17} /></span><p><small>Location</small><strong>{hospitalAddress}</strong></p></Link>
          </div>
        </Reveal>
        <Reveal className="contact-map" delay={0.08}>
          <div className="contact-map-heading"><h2>Find our <em>hospital.</em></h2></div>
          <div className="contact-map-frame">
            <iframe src={hospitalMapEmbedUrl} title="Abdullah Hospital location" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
