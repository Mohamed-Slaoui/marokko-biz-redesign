import { Download, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Jobs = () => {
  const jobs = [
    {
      title: "Office Assistant",
      type: "Permanent",
      image: "https://www.marokkobiz.com/img/office-assistant.png",
      pdfUrl: "https://www.marokkobiz.com/docs/office_assistant_job.pdf",
    },
    {
      title: "Office Assistant",
      type: "Internship",
      image: "https://www.marokkobiz.com/img/team-assistant.jpg",
      applyUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=officeassistant@marokkobiz.com&su=Application%20for%20IT%20OfficeAssistant%20Internship&body=%0D%0A%0D%0AKind%20Regards,",
    },
    {
      title: "Sales Consultant",
      type: "Full Time",
      image: "https://www.marokkobiz.com/img/sales1.jpg",
      pdfUrl: "https://www.marokkobiz.com/docs/BtBSalesConsultant.pdf",
    },
    {
      title: "IT Developer",
      type: "Internship",
      image: "https://www.marokkobiz.com/img/team-vacant.jpg",
      applyUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=officeassistant@marokkobiz.com&su=Application%20for%20IT%20Developer%20Internship&body=%0D%0A%0D%0AKind%20Regards,",
    },
  ];

  return (
    <section id="jobs" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="bg-gradient-primary px-4 py-2 rounded-full text-white text-sm font-semibold">
            Careers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-6 mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore exciting opportunities to grow your career with us
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {jobs.map((job, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-medium hover:shadow-large transition-smooth animate-fade-in-up bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={job.image}
                  alt={job.title}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {job.type}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  {job.title}
                </h3>

                {job.pdfUrl ? (
                  <Button
                    variant="outline"
                    className="w-full group/btn"
                    asChild
                  >
                    <a href={job.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4 group-hover/btn:animate-bounce" />
                      Download PDF
                    </a>
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    className="w-full group/btn"
                    asChild
                  >
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-smooth" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Jobs;
