import { Facebook } from "lucide-react";

const Footer = () => {
  const partners = [
    { name: "Attijari", logo: "https://www.marokkobiz.com/img/attijari.png", url: "https://attijarientreprises.com/fr" },
    { name: "CFG Bank", logo: "https://www.marokkobiz.com/img/Logo_CFG_BANK-.jpg", url: "https://www.cfgbank.com/particuliers/" },
    { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg", url: "https://www.paypal.com/ma/home" },
    { name: "Revolut", logo: "https://www.marokkobiz.com/img/Revolut-Logo.wine.png", url: "https://www.revolut.com/" },
  ];

  const testimonials = [
    { text: "J'ai testé à Kenitra et je vous le recommande", url: "https://web.facebook.com/profile.php?id=61576734321044&ref=embed_page#" },
    { text: "J'ai testé à Tanger et je vous le recommande", url: "https://web.facebook.com/profile.php?id=61579714982152&ref=embed_page#" },
    { text: "Marokko Biz Recruitment", url: "https://web.facebook.com/MarokkobizRecruitment/?ref=embed_page#" },
    { text: "Marokko Biz IT Development", url: "https://web.facebook.com/MarokkobizIT/?ref=embed_page#" },
  ];

  const legal = [
    { name: "Code of Conduct", url: "https://www.marokkobiz.com/docs/code-of-conduct.pdf" },
    { name: "Terms & Conditions", url: "https://www.marokkobiz.com/docs/termsand_conditions.pdf" },
    { name: "Privacy Policy", url: "https://www.marokkobiz.com/docs/privacy-policy.pdf" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="https://www.marokkobiz.com/img/Image1.jpg"
                alt="MarokkoBiz Logo"
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="text-2xl font-bold">MarokkoBiz</span>
            </div>
            <p className="text-background/70 leading-relaxed">
              Danish-owned network of companies in Morocco, specializing in real estate, IT development, and recruitment.
            </p>
          </div>

          {/* Partners */}
          <div>
            <h3 className="text-lg font-bold mb-6">Partners</h3>
            <div className="grid grid-cols-2 gap-4">
              {partners.map((partner, index) => (
                <a
                  key={index}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-smooth hover:opacity-70"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-8 object-contain brightness-0 invert"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h3 className="text-lg font-bold mb-6">Testimonials</h3>
            <ul className="space-y-3">
              {testimonials.map((testimonial, index) => (
                <li key={index}>
                  <a
                    href={testimonial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/70 hover:text-primary transition-smooth flex items-center group"
                  >
                    <Facebook className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-sm">{testimonial.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-lg font-bold mb-6">Legal</h3>
            <ul className="space-y-3 mb-6">
              {legal.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/70 hover:text-primary transition-smooth text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <div>
              <h4 className="font-semibold mb-3">Report Error</h4>
              <a
                href="mailto:it@marokkobiz.com?subject=%5BMarokkoBiz%5D%20Report%20error"
                className="inline-block transition-smooth hover:scale-105"
              >
                <img
                  src="https://www.marokkobiz.com/img/report-error.jpg"
                  alt="Report error"
                  className="h-16 rounded-lg"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Marokko Biz Of 31.01.12 Of S.A.R.L. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
