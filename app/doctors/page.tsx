/* oxlint-disable react/only-export-components */
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";
import { AppointmentCTA, PageHero } from "@/components/inner-page-ui";
import { Reveal } from "@/components/reveal";
import { doctors } from "@/data/inner-pages";

export const metadata = {
  title: "Our Doctors | Abdullah Hospital",
  description:
    "Meet the verified doctor profiles at Abdullah Hospital.",
  keywords: [
    "Abdullah Hospital doctors",
    "doctor in Bulandshahr",
    "Dr. Mohd. Yunus",
    "hospital doctor Bulandshahr",
    "doctor appointments Bulandshahr",
  ],
};

export default function DoctorsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our doctors"
        title={
          <>
            Meet the people behind <em>your care.</em>
          </>
        }
        description="View the verified medical team profiles and contact the hospital for confirmed appointments."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our doctors" }]}
      />
      <section className="inner-section">
        <div className="site-shell">
          <div className="directory-heading">
            <div>
              <span className="eyebrow">
                <span />
                The care team
              </span>
              <h2>
                Our verified <em>medical team.</em>
              </h2>
              <p>
                Doctor information shown here is supplied and approved by
                the hospital.
              </p>
            </div>
            <Link className="button button-outline" href="/contact">
              Ask about appointments{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {doctors.length > 0 ? (
            <div className="inner-card-grid doctor-directory-grid">
              {doctors.flatMap((doctor) =>
                (doctor.photos ?? [doctor.image]).filter(Boolean).map((photo, index) => (
                <article className="doctor-card" key={`${doctor.slug}-${photo}`}>
                  <div className="doctor-card-photo">
                    {photo ? (
                      <Image
                        src={photo}
                        alt={`Doctor portrait ${index + 1}`}
                        fill
                        sizes="(max-width: 760px) 100vw, 280px"
                      />
                    ) : (
                      <UserRound size={42} aria-hidden="true" />
                    )}
                  </div>
                  <div className="doctor-card-body">
                    <h2>{doctor.name}</h2>
                    <p>{doctor.qualifications}</p>
                    <strong>{doctor.specialization}</strong>
                    <Link
                      className="department-card-link-label"
                      href={`/doctors/${doctor.slug}`}
                    >
                      View profile <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
                )),
              )}
            </div>
          ) : (
            <Reveal className="empty-profile-state">
              <span className="empty-profile-icon">
                <UserRound size={27} aria-hidden="true" />
              </span>
              <span className="eyebrow">
                <span />
                Profiles in preparation
              </span>
              <h2>No doctor profiles are published yet.</h2>
              <p>
                Doctor names, photographs, qualifications, specialties and
                availability will appear after the hospital verifies and
                approves them. No profile details have been invented.
              </p>
              <Link className="button button-primary" href="/contact">
                Contact the hospital{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </section>
      <AppointmentCTA
        title="Need help with appointment information?"
        description="Contact Abdullah Hospital directly for confirmed doctor and appointment details."
      />
    </main>
  );
}
