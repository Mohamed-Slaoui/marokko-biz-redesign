import { Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Team = () => {
  const team = [
    {
      name: "Klaus Kristoffersen",
      role: "CEO",
      email: "kkr@marokkobiz.com",
      image: "https://www.marokkobiz.com/img/team1.png",
      languages: [
        { name: "Danish", flag: "https://www.marokkobiz.com/img/flags/den.png" },
        { name: "English", flag: "https://www.marokkobiz.com/img/flags/eng.png" },
        { name: "German", flag: "https://www.marokkobiz.com/img/flags/germany.png" },
        { name: "Norwegian", flag: "https://www.marokkobiz.com/img/flags/norway.png" },
        { name: "Swedish", flag: "https://www.marokkobiz.com/img/flags/sweden2.png" },
      ],
    },
    {
      name: "Asmae",
      role: "IT Developer MA",
      email: "aea@marokkobiz.com",
      image: "https://www.marokkobiz.com/img/team5.png",
      languages: [
        { name: "Arabic", flag: "https://www.marokkobiz.com/img/flags/mar.png" },
        { name: "English", flag: "https://www.marokkobiz.com/img/flags/eng.png" },
      ],
    },
    {
      name: "Ayoub",
      role: "IT Developer Junior",
      email: "agr@marokkobiz.com",
      image: "https://www.marokkobiz.com/img/team6.jpg",
      languages: [
        { name: "Arabic", flag: "https://www.marokkobiz.com/img/flags/mar.png" },
        { name: "English", flag: "https://www.marokkobiz.com/img/flags/eng.png" },
      ],
    },
  ];

  return (
    <section id="team" className="py-24 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="bg-gradient-primary px-4 py-2 rounded-full text-white text-sm font-semibold">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-6 mb-4">
            Meet The Experts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dedicated professionals bringing expertise and passion to every project
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-medium hover:shadow-large transition-smooth animate-fade-in-up bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                {/* Profile Image */}
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-smooth" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="relative w-32 h-32 rounded-full object-cover border-4 border-background shadow-medium"
                  />
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>

                {/* Email */}
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-smooth mb-6"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  {member.email}
                </a>

                {/* Languages */}
                <div className="flex justify-center gap-2 flex-wrap">
                  {member.languages.map((lang, idx) => (
                    <img
                      key={idx}
                      src={lang.flag}
                      alt={lang.name}
                      title={lang.name}
                      className="h-5 object-contain transition-smooth hover:scale-125"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
