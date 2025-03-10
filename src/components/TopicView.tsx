
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, FileText, BookOpen } from "lucide-react";
import { Topic } from "../data/courseData";
import PDFViewer from "./PDFViewer";
import ActionButton from "./ActionButton";

interface TopicViewProps {
  topic: Topic;
}

const TopicView: React.FC<TopicViewProps> = ({ topic }) => {
  const [viewQuestionPdf, setViewQuestionPdf] = useState(false);
  const [viewSolutionPdf, setViewSolutionPdf] = useState(false);

  const openVideoInNewTab = () => {
    if (topic.videoUrl) {
      window.open(topic.videoUrl, "_blank");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full flex flex-col gap-6"
    >
      <h2 className="text-2xl font-bold">{topic.title}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topic.videoUrl && (
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ActionButton
              label="Play Video Lecture"
              onClick={openVideoInNewTab}
              variant="primary"
              fullWidth
              className="h-full py-6"
              showArrow={false}
            >
              <div className="flex items-center justify-center gap-3">
                <ExternalLink className="w-5 h-5" />
                <span>Play Video Lecture</span>
              </div>
            </ActionButton>
          </motion.div>
        )}

        {topic.questionPdfUrl && (
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ActionButton
              label="Question Paper"
              onClick={() => setViewQuestionPdf(true)}
              variant="secondary"
              fullWidth
              className="h-full py-6"
              showArrow={false}
            >
              <div className="flex items-center justify-center gap-3">
                <FileText className="w-5 h-5" />
                <span>Question Paper</span>
              </div>
            </ActionButton>
          </motion.div>
        )}

        {topic.solutionPdfUrl && (
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ActionButton
              label="Question Paper Solutions"
              onClick={() => setViewSolutionPdf(true)}
              variant="secondary"
              fullWidth
              className="h-full py-6"
              showArrow={false}
            >
              <div className="flex items-center justify-center gap-3">
                <BookOpen className="w-5 h-5" />
                <span>Question Paper Solutions</span>
              </div>
            </ActionButton>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {viewQuestionPdf && topic.questionPdfUrl && (
          <PDFViewer 
            pdfUrl={topic.questionPdfUrl}
            onClose={() => setViewQuestionPdf(false)}
            title={`${topic.title} - Question Paper`}
          />
        )}

        {viewSolutionPdf && topic.solutionPdfUrl && (
          <PDFViewer 
            pdfUrl={topic.solutionPdfUrl}
            onClose={() => setViewSolutionPdf(false)}
            title={`${topic.title} - Solutions`}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TopicView;
