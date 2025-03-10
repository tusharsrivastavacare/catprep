
import React from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { ArrowRight } from "lucide-react";

interface ResourceItem {
  title: string;
  description: string;
  link: string;
}

interface TopicSection {
  title: string;
  resources: ResourceItem[];
}

const CourseDirectory: React.FC = () => {
  // Sample data - would be replaced with actual resource links
  const varcResources: TopicSection[] = [
    {
      title: "Verbal Ability",
      resources: [
        {
          title: "Vocabulary Building",
          description: "Learn essential words for CAT",
          link: "#",
        },
        {
          title: "Grammar Rules",
          description: "Master English grammar for verbal sections",
          link: "#",
        },
        {
          title: "Para Jumbles",
          description: "Practice arranging sentences in logical order",
          link: "#",
        },
      ],
    },
    {
      title: "Reading Comprehension",
      resources: [
        {
          title: "RC Strategy",
          description: "Effective approaches to tackle RC passages",
          link: "#",
        },
        {
          title: "Speed Reading",
          description: "Techniques to improve reading speed",
          link: "#",
        },
        {
          title: "Inference Practice",
          description: "Learn to draw correct inferences from passages",
          link: "#",
        },
      ],
    },
  ];

  const dilrResources: TopicSection[] = [
    {
      title: "Data Interpretation",
      resources: [
        {
          title: "Charts and Graphs",
          description: "Understanding different types of data visualization",
          link: "#",
        },
        {
          title: "Tables and Caselets",
          description: "Analyze complex data in tabular format",
          link: "#",
        },
        {
          title: "Calculation Shortcuts",
          description: "Quick math techniques for DI problems",
          link: "#",
        },
      ],
    },
    {
      title: "Logical Reasoning",
      resources: [
        {
          title: "Seating Arrangements",
          description: "Solve circular and linear arrangement problems",
          link: "#",
        },
        {
          title: "Blood Relations",
          description: "Decode family relationship puzzles",
          link: "#",
        },
        {
          title: "Syllogisms",
          description: "Master logical deductions and conclusions",
          link: "#",
        },
      ],
    },
  ];

  const quantsResources: TopicSection[] = [
    {
      title: "Arithmetic",
      resources: [
        {
          title: "Percentages",
          description: "Master percentage calculations and applications",
          link: "#",
        },
        {
          title: "Profit and Loss",
          description: "Understand business mathematics concepts",
          link: "#",
        },
        {
          title: "Time, Speed and Distance",
          description: "Solve complex motion problems",
          link: "#",
        },
      ],
    },
  ];

  const mockTestResources: TopicSection[] = [
    {
      title: "Mock Tests",
      resources: [
        {
          title: "Free Mock Test 1",
          description: "Full-length CAT mock with all sections",
          link: "#",
        },
        {
          title: "Sectional Tests",
          description: "Practice individual sections with timed tests",
          link: "#",
        },
        {
          title: "Previous Year Papers",
          description: "Analyze past CAT exam patterns",
          link: "#",
        },
      ],
    },
  ];

  const ResourceCard: React.FC<ResourceItem> = ({ title, description, link }) => (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="glass rounded-xl p-5 hover:shadow-md transition-all interactive group"
      whileHover={{ y: -4 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium mb-1">{title}</h3>
          <p className="text-sm text-cat-lighter">{description}</p>
        </div>
        <div className="text-cat-blue transition-all transform group-hover:translate-x-1">
          <ArrowRight size={20} />
        </div>
      </div>
    </motion.a>
  );

  const ResourceSection: React.FC<TopicSection> = ({ title, resources }) => (
    <div className="mb-8">
      <h2 className="text-xl font-medium mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((resource, index) => (
          <ResourceCard key={index} {...resource} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Course Content Directory
        </h1>
        <p className="text-cat-lighter mb-8 text-center">
          Access free resources to prepare for each section of the CAT exam
        </p>

        <Tabs defaultValue="varc" className="w-full">
          <TabsList className="w-full grid grid-cols-4 mb-8">
            <TabsTrigger value="varc">VARC</TabsTrigger>
            <TabsTrigger value="dilr">DILR</TabsTrigger>
            <TabsTrigger value="quants">Quants</TabsTrigger>
            <TabsTrigger value="mocks">Mock Tests</TabsTrigger>
          </TabsList>
          
          <TabsContent value="varc" className="space-y-4">
            {varcResources.map((section, index) => (
              <ResourceSection key={index} {...section} />
            ))}
          </TabsContent>
          
          <TabsContent value="dilr" className="space-y-4">
            {dilrResources.map((section, index) => (
              <ResourceSection key={index} {...section} />
            ))}
          </TabsContent>
          
          <TabsContent value="quants" className="space-y-4">
            {quantsResources.map((section, index) => (
              <ResourceSection key={index} {...section} />
            ))}
          </TabsContent>
          
          <TabsContent value="mocks" className="space-y-4">
            {mockTestResources.map((section, index) => (
              <ResourceSection key={index} {...section} />
            ))}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default CourseDirectory;
