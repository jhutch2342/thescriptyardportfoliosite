import { motion } from "motion/react";
import { ArrowRight, Code, Layout, Smartphone, Globe, Briefcase, Mail, User } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const skills = [
  "React", "TypeScript", "Tailwind CSS", "Node.js", "Next.js", "GraphQL", "Figma", "AWS"
];

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers with real-time data visualization.",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMGRlc2lnbiUyMGRhc2hib2FyZCUyMG1vZGVybnxlbnwxfHx8fDE3NzE4MDIxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React", "Recharts", "Tailwind"],
    link: "/projects"
  },
  {
    title: "Travel App UI",
    description: "Mobile application design and prototype for a travel booking platform.",
    image: "https://images.unsplash.com/photo-1758876020201-4b370f020921?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBjb25jZXB0fGVufDF8fHx8MTc3MTc2MjU3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Figma", "Mobile", "UI/UX"],
    link: "/projects"
  },
  {
    title: "Abstract Art Generator",
    description: "Generative art platform using WebGL and Canvas API.",
    image: "https://images.unsplash.com/photo-1658052408504-2ce6a8b11d2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzcxODAyMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["WebGL", "Three.js", "Canvas"],
    link: "/projects"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 opacity-10">
           <ImageWithFallback 
            src="https://images.unsplash.com/photo-1760536928911-40831dacdbc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2UlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3MTgwMjE5NXww&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-1 text-sm">
              Available for Freelance
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Building Digital Experiences That Matter
          </motion.h1>
          
          <motion.p 
            className="text-xl text-muted-foreground max-w-[700px] md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            I'm a Full Stack Developer & UI Designer focused on creating intuitive and performant web applications.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button size="lg" className="gap-2" asChild>
              <Link to="/projects">
                View My Work <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">
                Contact Me
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Skills & Expertise</h2>
            <p className="mt-4 text-muted-foreground text-lg">Tools and technologies I use to bring ideas to life.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-2 p-6 bg-background rounded-lg shadow-sm border">
              <Code className="h-10 w-10 text-primary mb-2" />
              <h3 className="font-semibold text-lg">Web Development</h3>
              <p className="text-sm text-center text-muted-foreground">React, Next.js, Node.js</p>
            </div>
            <div className="flex flex-col items-center space-y-2 p-6 bg-background rounded-lg shadow-sm border">
              <Layout className="h-10 w-10 text-primary mb-2" />
              <h3 className="font-semibold text-lg">UI/UX Design</h3>
              <p className="text-sm text-center text-muted-foreground">Figma, Tailwind, Framer</p>
            </div>
            <div className="flex flex-col items-center space-y-2 p-6 bg-background rounded-lg shadow-sm border">
              <Smartphone className="h-10 w-10 text-primary mb-2" />
              <h3 className="font-semibold text-lg">Mobile First</h3>
              <p className="text-sm text-center text-muted-foreground">Responsive, PWA, Native</p>
            </div>
            <div className="flex flex-col items-center space-y-2 p-6 bg-background rounded-lg shadow-sm border">
              <Globe className="h-10 w-10 text-primary mb-2" />
              <h3 className="font-semibold text-lg">SEO & Performance</h3>
              <p className="text-sm text-center text-muted-foreground">Vitals, Analytics, Speed</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
              <p className="mt-4 text-muted-foreground text-lg">A selection of my recent work.</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/projects" className="gap-2">
                View All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full flex flex-col overflow-hidden group">
                  <div className="relative overflow-hidden aspect-video">
                    <ImageWithFallback 
                      src={project.image} 
                      alt={project.title} 
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" variant="secondary" asChild>
                      <Link to={project.link}>View Details</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 scale-95 translate-x-4 translate-y-4"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NzE4MDIxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profile" 
                className="rounded-2xl shadow-xl relative z-10 w-full object-cover aspect-[3/4]"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
              <p className="text-lg text-muted-foreground">
                I have over 5 years of experience in building digital products. I specialize in React, TypeScript, and modern UI libraries. My passion is to build performant and accessible web applications that solve real-world problems.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">5+ Years Experience</h4>
                    <p className="text-sm text-muted-foreground">Working with startups & enterprises</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Dedicated Professional</h4>
                    <p className="text-sm text-muted-foreground">Focused on quality and delivery</p>
                  </div>
                </div>
              </div>
              <Button size="lg" asChild>
                <Link to="/about">More About Me</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to start a project?</h2>
          <p className="text-xl max-w-[600px] mx-auto text-primary-foreground/90">
            Let's collaborate and bring your vision to life. Reach out to discuss your next big idea.
          </p>
          <Button size="lg" variant="secondary" className="gap-2" asChild>
            <Link to="/contact">
              <Mail className="h-4 w-4" /> Get In Touch
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
