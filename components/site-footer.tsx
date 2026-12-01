import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/data/homepage";
import {
  hospitalAddress,
  hospitalLandline,
  hospitalMapsUrl,
  hospitalMobileOne,
  hospitalMobileTwo,
} from "@/data/contact";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-main">
        <div className="footer-about">
          <Link
            className="brand footer-brand"
            href="/"
            aria-label="Abdullah Hospital home"
          >
            <Image
              className="brand-logo"
              src="/logos/01_primary_horizontal_white.png"
              alt=""
              width={190}
              height={55}
            />
          </Link>
          <p>
            Serving the community from Bulandshahr with 24×7 emergency,
            diagnostic and inpatient care.
          </p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          {navigation.slice(0, 5).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
              <ArrowUpRight size={13} />
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          <a
            href={hospitalMapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            {hospitalAddress}
          </a>
          <a href="tel:+915732280786">{hospitalLandline}</a>
          <a href="tel:+919319519760">{hospitalMobileOne}</a>
          <a href="tel:+919758978507">{hospitalMobileTwo}</a>
          <Link href="/contact">
            Get in touch <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
      <div className="site-shell footer-bottom">
        <p>© Abdullah Hospital. All rights reserved.</p>
        <p>Open 24×7 · {hospitalMobileOne} · {hospitalMobileTwo}</p>
        <Link href="/#home">
          Back to top <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  );
}
