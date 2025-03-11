
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { ChevronDown, ChevronRight, BookOpen, BookText, FilePlus2 } from "lucide-react";
import { courseData, Section, Subsection, Topic } from "../../data/courseData";
import TopicView from "../../components/TopicView";
import StudyResourcesSection from "../../components/StudyResourcesSection";

const CourseDirectory: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>("varc");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [expandedSubsections, setExpandedSubsections] = useState<Record<string, boolean>>({});
  const [showStudyResources, setShowStudyResources] = useState<boolean>(false);

  const toggleSubsection = (subsectionId: string) => {
    setExpandedSubsections(prev => ({
      ...prev,
      [subsectionId]: !prev[subsectionId]
    }));
  };

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
    setShowStudyResources(false);
    // Scroll to topic view on mobile
    setTimeout(() => {
      const topicView = document.getElementById("topic-view");
      if (window.innerWidth < 1024) { // Only scroll on mobile/tablet
        topicView?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const handleStudyResourcesClick = () => {
    setSelectedTopic(null);
    setShowStudyResources(true);
    // Scroll to topic view on mobile
    setTimeout(() => {
      const topicView = document.getElementById("topic-view");
      if (window.innerWidth < 1024) { // Only scroll on mobile/tablet
        topicView?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const renderTopicItem = (topic: Topic) => (
    <motion.div
      key={topic.id}
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`pl-12 py-3 pr-4 border-l-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
        selectedTopic?.id === topic.id 
          ? "border-l-cat-blue bg-gray-50 dark:bg-gray-800"
          : "border-l-transparent"
      }`}
      onClick={() => handleTopicClick(topic)}
    >
      <div className="flex items-center">
        <BookText className="mr-3 text-cat-lighter flex-shrink-0" size={18} />
        <span className="text-sm font-medium">{topic.title}</span>
      </div>
    </motion.div>
  );

  const renderSubsection = (subsection: Subsection) => {
    const isExpanded = expandedSubsections[subsection.id] ?? false;
    
    return (
      <div key={subsection.id} className="mb-2">
        <div
          className="py-3 px-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
          onClick={() => toggleSubsection(subsection.id)}
        >
          <div className="flex items-center">
            <BookOpen className="mr-3 text-cat-blue" size={20} />
            <span className="font-medium">{subsection.title}</span>
            <span className="ml-2 text-xs text-cat-lighter">
              ({subsection.topics.length} topics)
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown className="text-cat-lighter" size={20} />
          ) : (
            <ChevronRight className="text-cat-lighter" size={20} />
          )}
        </div>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              {subsection.topics.map(topic => renderTopicItem(topic))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Course Content Directory
        </h1>
        <p className="text-cat-lighter mb-10 text-center">
          Access all learning materials organized by section
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Directory Section */}
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <div className="glass rounded-xl p-5 h-full flex flex-col">
              <Tabs 
                defaultValue={selectedSection} 
                onValueChange={setSelectedSection}
                className="w-full"
              >
                <TabsList className="w-full grid grid-cols-3 mb-6">
                  <TabsTrigger value="varc">VARC</TabsTrigger>
                  <TabsTrigger value="dilr">DILR</TabsTrigger>
                  <TabsTrigger value="quants">Quants</TabsTrigger>
                </TabsList>
                
                {courseData.map(section => (
                  <TabsContent key={section.id} value={section.id} className="space-y-4">
                    {section.subsections.map(subsection => 
                      renderSubsection(subsection)
                    )}
                  </TabsContent>
                ))}
              </Tabs>
              
              {/* Study Resources Button - Separate from tabs */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div
                  className={`py-3 px-4 flex items-center justify-between cursor-pointer rounded-lg transition-colors ${
                    showStudyResources 
                      ? "bg-gray-50 dark:bg-gray-800" 
                      : "hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                  onClick={handleStudyResourcesClick}
                >
                  <div className="flex items-center">
                    <BookOpen className="mr-3 text-cat-blue" size={20} />
                    <span className="font-medium">More things to help you study</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Topic View Section */}
          <div className="lg:col-span-8">
            <div id="topic-view" className="glass rounded-xl p-6">
              {showStudyResources ? (
                <StudyResourcesSection />
              ) : selectedTopic ? (
                <TopicView topic={selectedTopic} />
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <FilePlus2 size={60} className="text-cat-lighter mb-4" />
                  <h3 className="text-xl font-medium mb-2">Select a topic to start learning</h3>
                  <p className="text-cat-lighter max-w-md">
                    Choose any topic from the directory to access the learning materials
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CourseDirectory;
