import { motion } from "motion/react";
import { Calendar, MapPin, Building, GraduationCap, Code } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Separator } from "@/app/components/ui/separator";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const experiences = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    period: "2021 - Present",
    location: "San Francisco, CA",
    description: "Leading the frontend team in developing scalable web applications using React and TypeScript. Improved performance by 40% and mentored junior developers.",
    skills: ["React", "TypeScript", "GraphQL", "AWS"]
  },
  {
    role: "Full Stack Developer",
    company: "StartUp Solutions",
    period: "2018 - 2021",
    location: "New York, NY",
    description: "Developed and maintained multiple client projects. Implemented backend services using Node.js and integrated third-party APIs.",
    skills: ["Node.js", "Express", "MongoDB", "Vue.js"]
  },
  {
    role: "Junior Web Developer",
    company: "Creative Agency",
    period: "2016 - 2018",
    location: "Remote",
    description: "Collaborated with designers to implement responsive UI components. optimizing images and scripts for faster load times.",
    skills: ["HTML", "CSS", "JavaScript", "jQuery"]
  }
];

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of Technology",
    period: "2012 - 2016",
    location: "Boston, MA"
  },
  {
    degree: "Certified Cloud Practitioner",
    school: "AWS Certification",
    period: "2020",
    location: "Online"
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center bg-muted/30">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1735639013995-086e648eaa38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmclMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzE4MDIzNzR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Workspace" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Me
          </motion.h1>
          <motion.p 
            className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Passionate about building software that improves people's lives.
          </motion.p>
        </div>
      </section>

      <div className="container px-4 py-20 mx-auto max-w-4xl space-y-20">
        {/* Bio Section */}
        <section>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold mb-4">Who I Am</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted-foreground">
              <p>
                Hello! I'm a software engineer with a passion for design and user experience. My journey began when I built my first website at the age of 15, and I've been hooked ever since.
              </p>
              <p>
                Over the years, I've had the privilege of working with diverse teams, from early-stage startups to established enterprises. I thrive in collaborative environments where I can learn from others and share my knowledge.
              </p>
              <p>
                When I'm not coding, you can find me exploring new hiking trails, reading sci-fi novels, or experimenting with new cooking recipes.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* Experience Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Building className="h-6 w-6" /> Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <CardTitle className="text-xl">{exp.role}</CardTitle>
                        <p className="text-muted-foreground font-medium">{exp.company}</p>
                      </div>
                      <div className="text-sm text-muted-foreground flex flex-col md:items-end gap-1">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {exp.period}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {exp.location}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-muted-foreground">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Education Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <GraduationCap className="h-6 w-6" /> Education
          </h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <CardTitle className="text-lg">{edu.school}</CardTitle>
                        <p className="text-muted-foreground">{edu.degree}</p>
                      </div>
                      <div className="text-sm text-muted-foreground flex flex-col md:items-end gap-1">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {edu.period}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {edu.location}</span>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
