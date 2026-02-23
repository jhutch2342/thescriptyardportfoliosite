import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const allProjects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers with real-time data visualization.",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMGRlc2lnbiUyMGRhc2hib2FyZCUyMG1vZGVybnxlbnwxfHx8fDE3NzE4MDIxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React", "Recharts", "Tailwind"],
    category: "web",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Travel App UI",
    description: "Mobile application design and prototype for a travel booking platform.",
    image: "https://images.unsplash.com/photo-1758876020201-4b370f020921?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBjb25jZXB0fGVufDF8fHx8MTc3MTc2MjU3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Figma", "Mobile", "UI/UX"],
    category: "mobile",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Abstract Art Generator",
    description: "Generative art platform using WebGL and Canvas API.",
    image: "https://images.unsplash.com/photo-1658052408504-2ce6a8b11d2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzcxODAyMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["WebGL", "Three.js", "Canvas"],
    category: "web",
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "Finance Tracker",
    description: "Personal finance tracking application with budget planning.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlfGVufDF8fHx8MTc3MTgwMjE5NXww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    category: "web",
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "Social Media App",
    description: "A social networking platform for connecting with friends and sharing updates.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYXxlbnwxfHx8fDE3NzE4MDIxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React Native", "Firebase", "Redux"],
    category: "mobile",
    link: "#",
    github: "#"
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "A modern portfolio website built with React and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW98ZW58MXx8fHwxNzcxODAyMTk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    category: "web",
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects = allProjects.filter(project => 
    filter === "all" ? true : project.category === filter
  );

  return (
    <div className="container py-20 px-4 md:px-6 mx-auto min-h-screen">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">My Projects</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Here are some of the projects I've worked on recently.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <Tabs defaultValue="all" className="w-[400px]" onValueChange={setFilter}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="web">Web</TabsTrigger>
            <TabsTrigger value="mobile">Mobile</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative overflow-hidden aspect-video group">
                  <ImageWithFallback 
                    src={project.image} 
                    alt={project.title} 
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Button variant="secondary" size="icon" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button variant="secondary" size="icon" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
