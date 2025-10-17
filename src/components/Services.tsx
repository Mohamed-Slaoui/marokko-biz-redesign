import { Building2, Code2, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: "Real Estate",
      description: "Comprehensive property management and lettings of land, buildings, and apartments across our portfolio.",
      image: "https://www.marokkobiz.com/img/estate2.jpg",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Code2,
      title: "IT Development",
      description: "Custom software development for Moroccan businesses, web services, and professional developer staffing solutions.",
      image: "https://www.marokkobiz.com/img/dev1.jpg",
      gradient: "from-secondary to-accent",
    },
    {
      icon: Users,
      title: "Recruitment",
      description: "Professional HR services and comprehensive labor rental solutions tailored to your business needs.",
      image: "https://www.marokkobiz.com/img/rh.jpg",
      gradient: "from-accent to-primary",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="bg-gradient-primary px-4 py-2 rounded-full text-white text-sm font-semibold">
            Our Network
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-6 mb-4">
            Affiliated Companies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our network of specialized companies delivering excellence across multiple industries
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-medium hover:shadow-large transition-smooth animate-fade-in-up bg-gradient-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 group-hover:opacity-40 transition-smooth`} />
                
                {/* Icon */}
                <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-large">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                  MarokkoBiz {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
