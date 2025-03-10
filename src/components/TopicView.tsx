
import React from "react";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";
import VideoPlayer from "./VideoPlayer";
import { Topic } from "../data/courseData";

interface TopicViewProps {
  topic: Topic;
}

const TopicView: React.FC<TopicViewProps> = ({ topic }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <h2 className="text-2xl font-bold mb-4">{topic.title}</h2>
      
      {/* Video Player */}
      <div className="mb-6">
        <VideoPlayer videoUrl={topic.videoUrl} videoId={topic.id} />
      </div>
      
      {/* PDF Download Section */}
      <div className="flex justify-center">
        <motion.a
          href={topic.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-cat-blue text-white py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText className="mr-2" size={20} />
          <span className="mr-1">Download PDF for this Topic</span>
          <Download size={16} />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default TopicView;
