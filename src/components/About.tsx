import { CheckCircle2 } from "lucide-react";

const About = () => {
  const partners = [
    { name: "Attijari", logo: "https://www.marokkobiz.com/img/attijari.png", url: "https://attijarientreprises.com/fr" },
    { name: "CFG Bank", logo: "https://www.marokkobiz.com/img/Logo_CFG_BANK-.jpg", url: "https://www.cfgbank.com/particuliers/" },
    { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg", url: "https://www.paypal.com/ma/home" },
    { name: "Revolut", logo: "https://www.marokkobiz.com/img/Revolut-Logo.wine.png", url: "https://www.revolut.com/" },
  ];

  const highlights = [
    "30+ years of real estate investment experience",
    "Expert securities trading on NASDAQ",
    "Danish-owned with Moroccan presence",
    "Diverse portfolio across multiple sectors",
  ];

  return (
    <section className="py-24 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-primary rounded-3xl opacity-20" />
            <img
              src="https://www.marokkobiz.com/img/aboutinv.jpg"
              alt="About MarokkoBiz"
              className="relative rounded-3xl shadow-large w-full h-[500px] object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-block">
              <span className="bg-gradient-primary px-4 py-2 rounded-full text-white text-sm font-semibold">
                About Us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Welcome to <span className="">MarokkoBiz</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Marokko Biz of 31.01.12 S.A.R.L is a Danish-owned company behind a network of businesses across various sectors, including real estate, agriculture, and securities investment. With headquarters in <strong className="text-primary">Tangier</strong> and a satellite office in <strong className="text-primary">Kenitra</strong>, Morocco.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Our primary focus is on owning shares in other companies, managing a diverse property portfolio, and offering investment opportunities to fellow investors.
            </p>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Partners */}
            <div className="pt-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Trusted Partners</h3>
              <div className="flex flex-wrap gap-6 items-center">
                {partners.map((partner, index) => (
                  <a
                    key={index}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-smooth hover:scale-110"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-10 object-contain grayscale hover:grayscale-0 transition-smooth"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
