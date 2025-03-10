
import React, { useRef } from "react";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import ActionButton from "./ActionButton";
import { ArrowRight, Video, FileText, Calendar, Clock } from "lucide-react";

interface TopicDetail {
  videoDuration: number;
  homeworkDuration: number;
  daysAllocated: number;
  hoursPerDay: number;
  topics: string[];
  title: string;
}

interface CalendarDay {
  day: number;
  items: Array<{
    subject: string;
    topic: string;
    isVideo: boolean;
  }>;
}

interface TimetableData {
  totalDays: number;
  restDays: number;
  availableDays: number;
  mockTestDays: number;
  contentDays: number;
  calendarSchedule: CalendarDay[];
  va: TopicDetail;
  rc: TopicDetail;
  di: TopicDetail;
  lr: TopicDetail;
  arithmetic: TopicDetail;
  algebra: TopicDetail;
  geometry: TopicDetail;
  modernMaths: TopicDetail;
  numberSystem: TopicDetail;
}

interface TimetableProps {
  data: TimetableData;
}

const Timetable: React.FC<TimetableProps> = ({ data }) => {
  const timetableRef = useRef<HTMLDivElement>(null);

  const saveAsImage = async () => {
    if (timetableRef.current) {
      const canvas = await html2canvas(timetableRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
      });
      canvas.toBlob((blob) => {
        if (blob) {
          saveAs(blob, "CAT-Preparation-Timetable.png");
        }
      });
    }
  };

  return (
    <div className="w-full">
      <div
        ref={timetableRef}
        className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6"
      >
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-cat-dark">
            Your Personalized CAT Preparation Timetable
          </h3>
          <p className="text-cat-lighter mt-1">
            Based on your comfort levels and time constraints
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-cat-lighter">Total Days Available</p>
            <p className="text-2xl font-medium">{data.totalDays} days</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-cat-lighter">Rest Days</p>
            <p className="text-2xl font-medium">{data.restDays} days</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-cat-lighter">Content Study</p>
            <p className="text-2xl font-medium">{data.contentDays} days</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-cat-lighter">Mock Tests & Revision</p>
            <p className="text-2xl font-medium">{data.mockTestDays} days</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-100 mb-6">
          <table className="w-full border-collapse">
            <thead className="bg-cat-gray">
              <tr>
                <th className="p-3 text-left font-medium text-sm">Section</th>
                <th className="p-3 text-center font-medium text-sm">Days</th>
                <th className="p-3 text-center font-medium text-sm">Video (hrs)</th>
                <th className="p-3 text-center font-medium text-sm">Practice (hrs)</th>
                <th className="p-3 text-center font-medium text-sm">Hrs/Day</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Verbal Ability (VA)</td>
                <td className="p-3 text-center">{data.va.daysAllocated}</td>
                <td className="p-3 text-center">{data.va.videoDuration}</td>
                <td className="p-3 text-center">{data.va.homeworkDuration}</td>
                <td className="p-3 text-center">{data.va.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Reading Comprehension (RC)</td>
                <td className="p-3 text-center">{data.rc.daysAllocated}</td>
                <td className="p-3 text-center">{data.rc.videoDuration}</td>
                <td className="p-3 text-center">{data.rc.homeworkDuration}</td>
                <td className="p-3 text-center">{data.rc.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Data Interpretation (DI)</td>
                <td className="p-3 text-center">{data.di.daysAllocated}</td>
                <td className="p-3 text-center">{data.di.videoDuration}</td>
                <td className="p-3 text-center">{data.di.homeworkDuration}</td>
                <td className="p-3 text-center">{data.di.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Logical Reasoning (LR)</td>
                <td className="p-3 text-center">{data.lr.daysAllocated}</td>
                <td className="p-3 text-center">{data.lr.videoDuration}</td>
                <td className="p-3 text-center">{data.lr.homeworkDuration}</td>
                <td className="p-3 text-center">{data.lr.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Arithmetic</td>
                <td className="p-3 text-center">{data.arithmetic.daysAllocated}</td>
                <td className="p-3 text-center">{data.arithmetic.videoDuration}</td>
                <td className="p-3 text-center">{data.arithmetic.homeworkDuration}</td>
                <td className="p-3 text-center">{data.arithmetic.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Algebra</td>
                <td className="p-3 text-center">{data.algebra.daysAllocated}</td>
                <td className="p-3 text-center">{data.algebra.videoDuration}</td>
                <td className="p-3 text-center">{data.algebra.homeworkDuration}</td>
                <td className="p-3 text-center">{data.algebra.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Geometry</td>
                <td className="p-3 text-center">{data.geometry.daysAllocated}</td>
                <td className="p-3 text-center">{data.geometry.videoDuration}</td>
                <td className="p-3 text-center">{data.geometry.homeworkDuration}</td>
                <td className="p-3 text-center">{data.geometry.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Modern Maths</td>
                <td className="p-3 text-center">{data.modernMaths.daysAllocated}</td>
                <td className="p-3 text-center">{data.modernMaths.videoDuration}</td>
                <td className="p-3 text-center">{data.modernMaths.homeworkDuration}</td>
                <td className="p-3 text-center">{data.modernMaths.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="p-3 font-medium">Number System</td>
                <td className="p-3 text-center">{data.numberSystem.daysAllocated}</td>
                <td className="p-3 text-center">{data.numberSystem.videoDuration}</td>
                <td className="p-3 text-center">{data.numberSystem.homeworkDuration}</td>
                <td className="p-3 text-center">{data.numberSystem.hoursPerDay}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-lg font-semibold mb-4 flex items-center">
          <Calendar className="mr-2" size={20} />
          Day-by-Day Calendar Schedule
        </h4>

        <div className="space-y-4 mb-6">
          {data.calendarSchedule.map((day) => (
            <div key={day.day} className="glass rounded-xl p-4">
              <h5 className="text-lg font-semibold mb-3">Day {day.day}</h5>
              
              {day.items.length > 0 ? (
                <ul className="space-y-3">
                  {day.items.map((item, i) => (
                    <li 
                      key={i} 
                      className="flex items-center p-2 rounded-lg bg-white shadow-sm"
                    >
                      {item.isVideo ? (
                        <Video size={18} className="mr-2 text-cat-blue flex-shrink-0" />
                      ) : (
                        <FileText size={18} className="mr-2 text-cat-blue flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{item.topic}</p>
                        <p className="text-xs text-cat-lighter">
                          {item.subject} - {item.isVideo ? "Video Lesson" : "Practice"}
                        </p>
                      </div>
                      <ArrowRight size={16} className="text-cat-lighter flex-shrink-0" />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-cat-lighter italic">Rest day or mock test preparation</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-sm text-cat-lighter">
          <p className="mb-1">
            <span className="font-medium text-cat-dark">Note:</span> This timetable is a
            recommendation based on your inputs. Adjust as needed for your
            personal schedule.
          </p>
          <p>
            We've reserved {data.mockTestDays} days for mock tests and revision
            toward the end of your preparation period.
          </p>
        </div>
      </div>

      <div className="text-center">
        <ActionButton
          label="Save Timetable as Image"
          onClick={saveAsImage}
          variant="secondary"
        />
      </div>
    </div>
  );
};

export default Timetable;
