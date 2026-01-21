"use client";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-responsive py-responsive">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Education Times Abroad Logo"
                width={120}
                height={120}
                className="object-contain w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32"
              />
              <div>
                <span className="text-lg sm:text-xl font-bold text-foreground">
                  Education Times Abroad
                </span>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Your Global Study Partner</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-6">
              Your gateway to global education. Discover top universities worldwide,
              explore study abroad opportunities, and get expert guidance for your
              international education journey.
            </p>

            <div className="flex gap-3">
              {[
                { icon: "📘", label: "Facebook" },
                { icon: "🐦", label: "Twitter" },
                { icon: "💼", label: "LinkedIn" },
                { icon: "📷", label: "Instagram" }
              ].map((social) => (
                <button
                  key={social.label}
                  className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer text-base sm:text-sm touch-target focus-ring"
                  title={social.label}
                  aria-label={social.label}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Home", href: "/" },
                { name: "Colleges", href: "/college" },
                { name: "Exams", href: "/exam" },
                { name: "Countries", href: "/country" },
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Study Abroad Counseling",
                "University Admissions",
                "Visa Guidance",
                "Exam Preparation",
                "Career Counseling",
                "Student Accommodation"
              ].map((service) => (
                <li key={service} className="text-muted-foreground">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Stay Connected
            </h4>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Get the latest updates on global education opportunities,
              university admissions, and study abroad news.
            </p>

            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-input rounded-lg text-base sm:text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all touch-target"
              />

              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg text-base sm:text-sm font-semibold hover:bg-primary/90 hover:shadow-lg transition-all duration-200 touch-target">
                Subscribe Now
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h5 className="text-sm font-semibold text-foreground mb-2">Contact Info</h5>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>📧 info@keytoglobal.com</p>
                <p>📞 +1 (555) 123-K2G</p>
                <p>🕒 Mon-Fri: 9AM-6PM EST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Education Times Abroad. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-4 md:gap-6">
            {[
              "Privacy Policy",
              "Terms of Service",
              "Cookie Policy",
              "Disclaimer"
            ].map((policy) => (
              <span
                key={policy}
                className="text-muted-foreground hover:text-primary cursor-pointer transition-colors"
              >
                {policy}
              </span>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Education Times Abroad is committed to providing comprehensive education consulting services
            to help students achieve their dreams of studying abroad. Our expert counselors guide
            you through every step of your international education journey.
          </p>
        </div>
      </div>
    </footer>
  );
}
