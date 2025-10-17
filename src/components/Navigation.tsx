import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="https://www.marokkobiz.com/img/Image1.jpg"
              alt="MarokkoBiz Logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-xl text-black font-bold">
              MarokkoBiz
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Button variant="ghost" onClick={() => scrollToSection("home")}>
              Home
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  Network <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card/95 backdrop-blur-sm">
                <DropdownMenuItem onClick={() => scrollToSection("services")}>
                  Real Estate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => scrollToSection("services")}>
                  IT Development
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => scrollToSection("services")}>
                  Recruitment
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" onClick={() => scrollToSection("team")}>
              Team
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  Jobs <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card/95 backdrop-blur-sm">
                <DropdownMenuItem asChild>
                  <a href="https://www.marokkobiz.com/docs/office_assistant_job.pdf">
                    Office Assistant
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="https://www.marokkobiz.com/docs/BtBSalesConsultant.pdf">
                    Sales Consultant
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => scrollToSection("jobs")}>
                  View All Openings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" onClick={() => scrollToSection("contact")}>
              Contact
            </Button>

            <Button variant="gradient" size="sm" className="ml-4">
              Login
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col space-y-4 mt-8">
                <Button variant="ghost" onClick={() => scrollToSection("home")} className="justify-start">
                  Home
                </Button>
                <Button variant="ghost" onClick={() => scrollToSection("services")} className="justify-start">
                  Network
                </Button>
                <Button variant="ghost" onClick={() => scrollToSection("team")} className="justify-start">
                  Team
                </Button>
                <Button variant="ghost" onClick={() => scrollToSection("jobs")} className="justify-start">
                  Jobs
                </Button>
                <Button variant="ghost" onClick={() => scrollToSection("contact")} className="justify-start">
                  Contact
                </Button>
                <Button variant="gradient" size="sm" className="justify-start">
                  Login
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
